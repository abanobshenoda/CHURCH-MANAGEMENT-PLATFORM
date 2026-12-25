import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { randomBytes, createHash } from 'crypto';

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  accessExpiresIn: number;
  refreshExpiresIn: number;
}

type DbClient = Prisma.TransactionClient;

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

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  private refreshExpirySeconds(rememberMe: boolean): number {
    return rememberMe ? this.refreshExpiryLong : this.refreshExpiryShort;
  }

  async generateTokens(
    userId: string,
    deviceInfo?: string,
    ipAddress?: string,
    rememberMe = false,
    client: DbClient = this.prisma,
  ): Promise<TokenPair> {
    const accessToken = this.jwtService.sign({ sub: userId }, { expiresIn: this.accessExpiry });

    const rawRefreshToken = randomBytes(32).toString('hex');
    const refreshExpiresIn = this.refreshExpirySeconds(rememberMe);

    await client.refreshToken.create({
      data: {
        userId,
        tokenHash: this.hashToken(rawRefreshToken),
        deviceInfo,
        ipAddress,
        expiresAt: new Date(Date.now() + refreshExpiresIn * 1000),
      },
    });

    return {
      accessToken,
      refreshToken: rawRefreshToken,
      accessExpiresIn: this.accessExpiry,
      refreshExpiresIn,
    };
  }

  async revokeAllUserTokens(userId: string): Promise<void> {
    await this.prisma.refreshToken.updateMany({
      where: { userId },
      data: { isRevoked: true },
    });
  }

  async revokeAllUserTokensByToken(token: string): Promise<void> {
    const tokenHash = this.hashToken(token);
    const existing = await this.prisma.refreshToken.findFirst({
      where: { tokenHash },
    });

    if (existing) {
      await this.revokeAllUserTokens(existing.userId);
    }
  }

  async revokeRefreshToken(token: string): Promise<void> {
    await this.prisma.refreshToken.updateMany({
      where: { tokenHash: this.hashToken(token) },
      data: { isRevoked: true },
    });
  }

  async rotateRefreshToken(
    oldToken: string,
    deviceInfo?: string,
    ipAddress?: string,
  ): Promise<TokenPair> {
    const tokenHash = this.hashToken(oldToken);

    return this.prisma.$transaction(async (tx) => {
      const existing = await tx.refreshToken.findFirst({ where: { tokenHash } });

      if (!existing || existing.isRevoked || existing.expiresAt.getTime() <= Date.now()) {
        if (existing) {
          await tx.refreshToken.updateMany({
            where: { userId: existing.userId },
            data: { isRevoked: true },
          });
        }
        throw new UnauthorizedException('Invalid refresh token');
      }

      const guard = await tx.refreshToken.updateMany({
        where: { tokenHash, isRevoked: false, expiresAt: { gt: new Date() } },
        data: { isRevoked: true },
      });

      if (guard.count === 0) {
        await tx.refreshToken.updateMany({
          where: { userId: existing.userId },
          data: { isRevoked: true },
        });
        throw new UnauthorizedException('Invalid refresh token');
      }

      const lifespanMs = existing.expiresAt.getTime() - existing.createdAt.getTime();
      const rememberMe = lifespanMs > this.refreshExpiryShort * 1000;

      return this.generateTokens(existing.userId, deviceInfo, ipAddress, rememberMe, tx);
    });
  }
}
