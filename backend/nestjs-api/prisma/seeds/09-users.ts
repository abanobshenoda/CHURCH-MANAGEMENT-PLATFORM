import { randomBytes, scryptSync } from 'node:crypto';
import type { PrismaClient } from '@prisma/client';

function hashSeedPassword(password: string) {
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, 64);
  return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`;
}

export async function seedUsers(prisma: PrismaClient, churchId: string) {
  if (process.env.NODE_ENV !== 'development') {
    console.info('Skipped development user seed outside NODE_ENV=development.');
    return null;
  }

  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (!email || !password || password.length < 12) {
    throw new Error(
      'Set SEED_ADMIN_EMAIL and a SEED_ADMIN_PASSWORD of at least 12 characters in main-app/.env.',
    );
  }

  const role = await prisma.role.findUnique({ where: { name: 'SUPER_ADMIN' } });
  if (!role) {
    throw new Error('SUPER_ADMIN role is missing. Run 02-roles.ts before 09-users.ts.');
  }

  const passwordHash = hashSeedPassword(password);
  const user = await prisma.user.upsert({
    where: { email },
    create: {
      churchId,
      email,
      passwordHash,
      firstName: 'مدير',
      lastName: 'التطوير',
      emailVerified: true,
      isActive: true,
    },
    update: {
      churchId,
      passwordHash,
      firstName: 'مدير',
      lastName: 'التطوير',
      emailVerified: true,
      isActive: true,
      deletedAt: null,
      isArchived: false,
    },
  });

  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: user.id, roleId: role.id } },
    create: { userId: user.id, roleId: role.id },
    update: { deletedAt: null, isArchived: false },
  });

  return user;
}
