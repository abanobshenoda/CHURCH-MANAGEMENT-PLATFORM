import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service.js';

interface AuthLockoutConfig {
  maxFailedAttempts: number;
  lockoutDurationMinutes: number;
}

export interface AttemptResult {
  locked: boolean;
  remainingAttempts: number;
  lockedUntil: Date | null;
}

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  private lockoutConfig(): AuthLockoutConfig {
    return this.config.getOrThrow<AuthLockoutConfig>('app.auth');
  }

  private async findLockoutState(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, failedAttempts: true, lockedUntil: true, version: true },
    });

    if (!user) {
      throw new NotFoundException(`User ${userId} not found`);
    }

    return user;
  }

  async assertNotLocked(userId: string): Promise<void> {
    const user = await this.findLockoutState(userId);

    if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
      const remainingMinutes = Math.ceil((user.lockedUntil.getTime() - Date.now()) / 60_000);
      throw new ForbiddenException(
        `Account is locked after repeated failed sign-ins. Try again in ${remainingMinutes} minute(s).`,
      );
    }
  }

  async registerFailedAttempt(userId: string): Promise<AttemptResult> {
    const { maxFailedAttempts, lockoutDurationMinutes } = this.lockoutConfig();
    const user = await this.findLockoutState(userId);

    const lockExpired = user.lockedUntil !== null && user.lockedUntil.getTime() <= Date.now();
    const previousAttempts = lockExpired ? 0 : user.failedAttempts;
    const failedAttempts = previousAttempts + 1;
    const locked = failedAttempts >= maxFailedAttempts;
    const lockedUntil = locked ? new Date(Date.now() + lockoutDurationMinutes * 60_000) : null;

    const updated = await this.prisma.user.updateMany({
      where: { id: userId, version: user.version },
      data: {
        failedAttempts,
        lockedUntil,
        version: { increment: 1 },
      },
    });

    if (updated.count === 0) {
      throw new ConflictException(
        `Concurrent update on user ${userId}; the sign-in attempt was not recorded`,
      );
    }

    return {
      locked,
      remainingAttempts: Math.max(maxFailedAttempts - failedAttempts, 0),
      lockedUntil,
    };
  }

  async registerSuccessfulAttempt(userId: string): Promise<void> {
    const user = await this.findLockoutState(userId);

    const updated = await this.prisma.user.updateMany({
      where: { id: userId, version: user.version },
      data: {
        failedAttempts: 0,
        lockedUntil: null,
        lastLoginAt: new Date(),
        version: { increment: 1 },
      },
    });

    if (updated.count === 0) {
      throw new ConflictException(
        `Concurrent update on user ${userId}; the sign-in state was not recorded`,
      );
    }
  }
}
