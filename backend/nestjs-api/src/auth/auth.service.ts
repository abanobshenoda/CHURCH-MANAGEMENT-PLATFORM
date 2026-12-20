import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { PasswordService } from './password.service.js';
import { TokenService, TokenPair } from './token.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

export interface LoginResult {
  accessToken: string;
  refreshToken: string;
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

    const isValid = await this.passwordService.verify(user.passwordHash, password);
    if (!isValid) {
      const result = await this.usersService.registerFailedAttempt(user.id);
      if (result.locked) {
        throw new UnauthorizedException(`Account is locked after repeated failed sign-ins`);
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
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    };
  }

  async refresh(
    refreshToken: string,
    deviceInfo?: string,
    ipAddress?: string,
    rememberMe = false,
  ): Promise<TokenPair> {
    return this.tokenService.rotateRefreshToken(refreshToken, deviceInfo, ipAddress, rememberMe);
  }

  async logout(refreshToken: string): Promise<void> {
    await this.tokenService.revokeRefreshToken(refreshToken);
  }
}
