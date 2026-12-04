import type { PrismaClient } from '@prisma/client';

export async function seedChurch(prisma: PrismaClient) {
  const isDevelopment = process.env.NODE_ENV === 'development';
  const code = process.env.SEED_CHURCH_CODE?.trim() || (isDevelopment ? 'local-demo-church' : '');
  const name = process.env.SEED_CHURCH_NAME?.trim() || (isDevelopment ? 'كنيسة تجريبية' : '');

  if (!code || !name) {
    throw new Error('SEED_CHURCH_CODE and SEED_CHURCH_NAME must be set outside development.');
  }

  return prisma.church.upsert({
    where: { code },
    create: { code, name },
    update: { name, isActive: true, isArchived: false, deletedAt: null },
  });
}
