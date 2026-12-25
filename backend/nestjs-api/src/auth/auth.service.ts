import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { PasswordService } from './password.service.js';
import { TokenService, TokenPair } from './token.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

export interface LoginResult extends TokenPair {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  };
}

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly passwordService: PasswordService,
    private readonly tokenService: TokenService,
    private readonly prisma: PrismaService,
  ) {}

  async login(
    email: string,
    password: string,
    deviceInfo?: string,
    ipAddress?: string,
    rememberMe = false,
  ): Promise<LoginResult> {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Account is inactive');
    }

    await this.usersService.assertNotLocked(user.id);

    const isValid = await this.passwordService.verify(user.passwordHash, password);
    if (!isValid) {
      const result = await this.usersService.registerFailedAttempt(user.id);
      if (result.locked) {
        throw new UnauthorizedException('Account is locked after repeated failed sign-ins');
      }
      throw new UnauthorizedException('Invalid credentials');
    }

    await this.usersService.registerSuccessfulAttempt(user.id);

    const tokens = await this.tokenService.generateTokens(
      user.id,
      deviceInfo,
      ipAddress,
      rememberMe,
    );

    return {
      ...tokens,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    };
  }

  async refresh(refreshToken: string, deviceInfo?: string, ipAddress?: string): Promise<TokenPair> {
    return this.tokenService.rotateRefreshToken(refreshToken, deviceInfo, ipAddress);
  }

  async logout(refreshToken: string): Promise<void> {
    await this.tokenService.revokeAllUserTokensByToken(refreshToken);
  }

  async getMe(userId: string): Promise<{
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    isActive: boolean;
  }> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Account is inactive');
    }

    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      isActive: user.isActive,
    };
  }
}
