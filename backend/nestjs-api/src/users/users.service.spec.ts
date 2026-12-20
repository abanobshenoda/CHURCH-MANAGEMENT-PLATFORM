import { describe, it, expect, jest } from '@jest/globals';
import { ConflictException, ForbiddenException, NotFoundException } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import type { PrismaService } from '../prisma/prisma.service.js';
import { UsersService } from './users.service.js';

type LockoutRow = {
  id: string;
  failedAttempts: number;
  lockedUntil: Date | null;
  version: number;
};

type UpdateManyCall = {
  where: { id: string; version: number };
  data: {
    failedAttempts: number;
    lockedUntil: Date | null;
    lastLoginAt?: Date;
    version: { increment: number };
  };
};

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MINUTES = 15;

function createService(row: LockoutRow | null, updateCount = 1) {
  const calls: UpdateManyCall[] = [];
  const findUnique = jest.fn(async () => row);
  const updateMany = jest.fn(async (args: UpdateManyCall) => {
    calls.push(args);
    return { count: updateCount };
  });

  const prisma = { user: { findUnique, updateMany } } as unknown as PrismaService;
  const config = {
    getOrThrow: () => ({
      maxFailedAttempts: MAX_FAILED_ATTEMPTS,
      lockoutDurationMinutes: LOCKOUT_DURATION_MINUTES,
    }),
  } as unknown as ConfigService;

  return { service: new UsersService(prisma, config), calls, findUnique, updateMany };
}

describe('UsersService (account lockout + optimistic locking)', () => {
  describe('registerFailedAttempt', () => {
    it('increments failedAttempts and does not lock below the threshold', async () => {
      const { service, calls } = createService({
        id: 'user-1',
        failedAttempts: 2,
        lockedUntil: null,
        version: 1,
      });

      const result = await service.registerFailedAttempt('user-1');

      expect(result.locked).toBe(false);
      expect(result.remainingAttempts).toBe(2);
      expect(result.lockedUntil).toBeNull();
      expect(calls[0]?.data.failedAttempts).toBe(3);
      expect(calls[0]?.data.lockedUntil).toBeNull();
    });

    it('locks the account for 15 minutes once the 5th attempt fails', async () => {
      const { service, calls } = createService({
        id: 'user-1',
        failedAttempts: 4,
        lockedUntil: null,
        version: 2,
      });

      const before = Date.now();
      const result = await service.registerFailedAttempt('user-1');
      const expectedMin = before + LOCKOUT_DURATION_MINUTES * 60_000;
      const expectedMax = Date.now() + LOCKOUT_DURATION_MINUTES * 60_000;

      expect(result.locked).toBe(true);
      expect(result.remainingAttempts).toBe(0);
      expect(result.lockedUntil?.getTime()).toBeGreaterThanOrEqual(expectedMin);
      expect(result.lockedUntil?.getTime()).toBeLessThanOrEqual(expectedMax);
      expect(calls[0]?.data.failedAttempts).toBe(MAX_FAILED_ATTEMPTS);
      expect(calls[0]?.data.lockedUntil).toEqual(result.lockedUntil);
    });

    it('restarts the attempt window once a previous lock has expired', async () => {
      const { service } = createService({
        id: 'user-1',
        failedAttempts: MAX_FAILED_ATTEMPTS,
        lockedUntil: new Date(Date.now() - 60_000),
        version: 3,
      });

      const result = await service.registerFailedAttempt('user-1');

      expect(result.locked).toBe(false);
      expect(result.remainingAttempts).toBe(MAX_FAILED_ATTEMPTS - 1);
      expect(result.lockedUntil).toBeNull();
    });

    it('throws NotFoundException for an unknown user', async () => {
      const { service } = createService(null);

      await expect(service.registerFailedAttempt('missing')).rejects.toThrow(NotFoundException);
    });

    it('throws ConflictException when the version no longer matches', async () => {
      const { service, calls } = createService(
        { id: 'user-1', failedAttempts: 0, lockedUntil: null, version: 7 },
        0,
      );

      await expect(service.registerFailedAttempt('user-1')).rejects.toThrow(ConflictException);
      expect(calls[0]?.where).toEqual({ id: 'user-1', version: 7 });
      expect(calls[0]?.data.version).toEqual({ increment: 1 });
    });
  });

  describe('registerSuccessfulAttempt', () => {
    it('resets failedAttempts, clears lockedUntil and stamps lastLoginAt', async () => {
      const { service, calls } = createService({
        id: 'user-1',
        failedAttempts: 3,
        lockedUntil: null,
        version: 4,
      });

      await service.registerSuccessfulAttempt('user-1');

      expect(calls[0]?.data.failedAttempts).toBe(0);
      expect(calls[0]?.data.lockedUntil).toBeNull();
      expect(calls[0]?.data.lastLoginAt).toBeInstanceOf(Date);
      expect(calls[0]?.data.version).toEqual({ increment: 1 });
      expect(calls[0]?.where).toEqual({ id: 'user-1', version: 4 });
    });

    it('throws ConflictException when the version no longer matches', async () => {
      const { service } = createService(
        { id: 'user-1', failedAttempts: 0, lockedUntil: null, version: 9 },
        0,
      );

      await expect(service.registerSuccessfulAttempt('user-1')).rejects.toThrow(ConflictException);
    });
  });

  describe('assertNotLocked', () => {
    it('allows sign-in when no lock is set', async () => {
      const { service } = createService({
        id: 'user-1',
        failedAttempts: 1,
        lockedUntil: null,
        version: 1,
      });

      await expect(service.assertNotLocked('user-1')).resolves.toBeUndefined();
    });

    it('allows sign-in when the lock has expired', async () => {
      const { service } = createService({
        id: 'user-1',
        failedAttempts: MAX_FAILED_ATTEMPTS,
        lockedUntil: new Date(Date.now() - 1_000),
        version: 1,
      });

      await expect(service.assertNotLocked('user-1')).resolves.toBeUndefined();
    });

    it('rejects sign-in while the lock is still active', async () => {
      const { service } = createService({
        id: 'user-1',
        failedAttempts: MAX_FAILED_ATTEMPTS,
        lockedUntil: new Date(Date.now() + 10 * 60_000),
        version: 1,
      });

      await expect(service.assertNotLocked('user-1')).rejects.toThrow(ForbiddenException);
    });
  });
});
