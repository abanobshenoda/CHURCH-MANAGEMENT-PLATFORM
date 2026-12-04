import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { seedCalendarTypes } from './05-calendar-types';
import { seedChurch } from './01-church';
import { seedCopticCalendar } from './07-coptic-calendar';
import { seedLiturgicalSeasons } from './06-liturgical-seasons';
import { seedPermissions } from './03-permissions';
import { seedRolePermissions } from './04-role-permissions';
import { seedRoles } from './02-roles';
import { seedSettings } from './08-settings';
import { seedUsers } from './09-users';
import { seedDemoData } from './10-demo-data';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL must be set before running Prisma seeds.');
}

if (process.env.NODE_ENV === 'development') {
  const seedAdminEmail = process.env.SEED_ADMIN_EMAIL?.trim();
  const seedAdminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (!seedAdminEmail || !seedAdminPassword || seedAdminPassword.trim().length < 12) {
    throw new Error(
      'Set SEED_ADMIN_EMAIL and a SEED_ADMIN_PASSWORD of at least 12 non-whitespace characters in main-app/.env.',
    );
  }
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

async function main() {
  try {
    const church = await seedChurch(prisma);
    await seedRoles(prisma);
    await seedPermissions(prisma);
    await seedRolePermissions(prisma);
    await seedCalendarTypes(prisma);
    await seedLiturgicalSeasons(prisma);
    await seedCopticCalendar();
    await seedSettings(prisma, church.id);
    const adminUser = await seedUsers(prisma, church.id);
    await seedDemoData(prisma, church.id, adminUser?.id);
    console.info('Prisma seed completed.');
  } catch (error) {
    console.error('Prisma seed failed:', error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

await main();
