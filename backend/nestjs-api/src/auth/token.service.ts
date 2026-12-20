import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service.js';
import { randomBytes, createHash } from 'crypto';

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class TokenService {
  private readonly accessExpiry: number;
  private readonly refreshExpiryLong: number;
  private readonly refreshExpiryShort: number;

  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {
    this.accessExpiry = this.parseExpiry(this.config.get<string>('JWT_ACCESS_EXPIRY') ?? '15m');
    this.refreshExpiryLong = this.parseExpiry(
      this.config.get<string>('JWT_REFRESH_EXPIRY_LONG') ?? '30d',
    );
    this.refreshExpiryShort = this.parseExpiry(
      this.config.get<string>('JWT_REFRESH_EXPIRY_SHORT') ?? '1d',
    );
  }

  private parseExpiry(expiry: string): number {
    const match = expiry.match(/^(\d+)([smhd])$/);
    if (!match || !match[1] || !match[2]) return 900;

    const value = parseInt(match[1], 10);
    const unit = match[2];

    switch (unit) {
      case 's':
        return value;
      case 'm':
        return value * 60;
      case 'h':
        return value * 3600;
      case 'd':
        return value * 86400;
      default:
        return 900;
    }
  }

  async generateTokens(
    userId: string,
    deviceInfo?: string,
    ipAddress?: string,
    rememberMe = false,
  ): Promise<TokenPair> {
    const accessToken = this.jwtService.sign({ sub: userId }, { expiresIn: this.accessExpiry });

    const rawRefreshToken = randomBytes(32).toString('hex');
    const refreshToken = this.hashToken(rawRefreshToken);
    const expiresAt = new Date(
      Date.now() + (rememberMe ? this.refreshExpiryLong : this.refreshExpiryShort) * 1000,
    );

    await this.prisma.refreshToken.create({
      data: {
        userId,
        tokenHash: refreshToken,
        deviceInfo,
        ipAddress,
        expiresAt,
      },
    });

    return { accessToken, refreshToken: rawRefreshToken };
  }

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  async validateRefreshToken(token: string): Promise<string> {
    const refreshToken = await this.prisma.refreshToken.findFirst({
      where: {
        tokenHash: this.hashToken(token),
        isRevoked: false,
        expiresAt: { gt: new Date() },
      },
    });

    if (!refreshToken) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    return refreshToken.userId;
  }

  async revokeRefreshToken(token: string): Promise<void> {
    const hashedToken = this.hashToken(token);

    await this.prisma.refreshToken.updateMany({
      where: { tokenHash: hashedToken },
      data: { isRevoked: true },
    });
  }

  async rotateRefreshToken(
    oldToken: string,
    deviceInfo?: string,
    ipAddress?: string,
    rememberMe = false,
  ): Promise<TokenPair> {
    const userId = await this.validateRefreshToken(oldToken);

    await this.prisma.$transaction([
      this.prisma.refreshToken.updateMany({
        where: { tokenHash: this.hashToken(oldToken) },
        data: { isRevoked: true },
      }),
    ]);

    return this.generateTokens(userId, deviceInfo, ipAddress, rememberMe);
  }
}
