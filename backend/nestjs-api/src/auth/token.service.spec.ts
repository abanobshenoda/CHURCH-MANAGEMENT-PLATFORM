import { describe, it, expect, jest } from '@jest/globals';
import { UnauthorizedException } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import type { JwtService } from '@nestjs/jwt';
import type { PrismaService } from '../prisma/prisma.service.js';
import { TokenService } from './token.service.js';
import { createHash } from 'crypto';

type RefreshTokenRow = {
  id: string;
  userId: string;
  tokenHash: string;
  deviceInfo: string | null;
  ipAddress: string | null;
  expiresAt: Date;
  isRevoked: boolean;
  createdAt: Date;
};

function createTokenServiceMock() {
  const rows = new Map<string, RefreshTokenRow>();
  let idCounter = 1;

  const jwtService = {
    sign: jest.fn(() => 'mock-jwt-access-token'),
  } as unknown as JwtService;

  const config = {
    get: jest.fn((key: string) => {
      switch (key) {
        case 'JWT_ACCESS_EXPIRY':
          return '15m';
        case 'JWT_REFRESH_EXPIRY_LONG':
          return '30d';
        case 'JWT_REFRESH_EXPIRY_SHORT':
          return '1d';
        default:
          return undefined;
      }
    }),
  } as unknown as ConfigService;

  const txClient = {
    refreshToken: {
      findFirst: jest.fn(async (args: { where: { tokenHash?: string } }) => {
        const hash = args.where.tokenHash;
        if (!hash) return null;
        for (const row of rows.values()) {
          if (row.tokenHash === hash) return row;
        }
        return null;
      }),
      updateMany: jest.fn(
        async (args: {
          where: { tokenHash?: string; userId?: string };
          data: { isRevoked?: boolean };
        }) => {
          if (args.where.userId) {
            let count = 0;
            for (const r of rows.values()) {
              if (r.userId === args.where.userId) {
                if (args.data.isRevoked !== undefined) r.isRevoked = args.data.isRevoked;
                count++;
              }
            }
            return { count };
          }
          if (args.where.tokenHash) {
            let count = 0;
            for (const r of rows.values()) {
              if (r.tokenHash === args.where.tokenHash) {
                if (args.data.isRevoked !== undefined && !r.isRevoked) {
                  r.isRevoked = args.data.isRevoked;
                  count++;
                }
              }
            }
            return { count };
          }
          return { count: 0 };
        },
      ),
      create: jest.fn(
        async (args: {
          data: {
            userId: string;
            tokenHash: string;
            deviceInfo?: string | null;
            ipAddress?: string | null;
            expiresAt: Date;
          };
        }) => {
          const newRow: RefreshTokenRow = {
            id: `rt-${idCounter++}`,
            userId: args.data.userId,
            tokenHash: args.data.tokenHash,
            deviceInfo: args.data.deviceInfo ?? null,
            ipAddress: args.data.ipAddress ?? null,
            expiresAt: args.data.expiresAt,
            isRevoked: false,
            createdAt: new Date(),
          };
          rows.set(newRow.id, newRow);
          return newRow;
        },
      ),
    },
  };

  const prisma = {
    refreshToken: txClient.refreshToken,
    $transaction: jest.fn(async (cb: (tx: typeof txClient) => Promise<unknown>) => {
      return cb(txClient);
    }),
  } as unknown as PrismaService;

  const service = new TokenService(jwtService, prisma, config);

  return { service, rows, prisma };
}

describe('TokenService (issuance, rotation, and replay detection)', () => {
  it('generates a token pair and stores hashed refresh token', async () => {
    const { service, rows } = createTokenServiceMock();
    const pair = await service.generateTokens('user-1', 'Chrome', '127.0.0.1', false);

    expect(pair.accessToken).toBe('mock-jwt-access-token');
    expect(pair.refreshToken).toBeDefined();
    expect(rows.size).toBe(1);

    const stored = Array.from(rows.values())[0];
    const expectedHash = createHash('sha256').update(pair.refreshToken).digest('hex');
    expect(stored?.tokenHash).toBe(expectedHash);
    expect(stored?.isRevoked).toBe(false);
    expect(stored?.userId).toBe('user-1');
  });

  it('rotates a valid refresh token successfully', async () => {
    const { service, rows } = createTokenServiceMock();
    const first = await service.generateTokens('user-1', 'DeviceA', '10.0.0.1', false);

    const second = await service.rotateRefreshToken(first.refreshToken, 'DeviceB', '10.0.0.2');

    expect(second.accessToken).toBe('mock-jwt-access-token');
    expect(second.refreshToken).toBeDefined();
    expect(second.refreshToken).not.toBe(first.refreshToken);

    // Old token should now be revoked; new token should be active
    const allRows = Array.from(rows.values());
    const oldRow = allRows.find(
      (r) => r.tokenHash === createHash('sha256').update(first.refreshToken).digest('hex'),
    );
    const newRow = allRows.find(
      (r) => r.tokenHash === createHash('sha256').update(second.refreshToken).digest('hex'),
    );

    expect(oldRow?.isRevoked).toBe(true);
    expect(newRow?.isRevoked).toBe(false);
  });

  it('rejects rotation on replay (using the same refresh token twice) and revokes family', async () => {
    const { service, rows } = createTokenServiceMock();
    const first = await service.generateTokens('user-1', 'DeviceA', '10.0.0.1', false);

    // First rotation succeeds
    await service.rotateRefreshToken(first.refreshToken, 'DeviceB', '10.0.0.2');

    // Replay the old token a second time -> must throw UnauthorizedException
    await expect(
      service.rotateRefreshToken(first.refreshToken, 'DeviceC', '10.0.0.3'),
    ).rejects.toThrow(UnauthorizedException);

    // All user tokens should be revoked (family-wide security action on replay)
    for (const r of rows.values()) {
      expect(r.isRevoked).toBe(true);
    }
  });
});
