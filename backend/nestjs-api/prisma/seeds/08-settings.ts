import type { PrismaClient } from '@prisma/client';

const DEFAULT_SETTINGS = [
  { key: 'locale', value: 'ar', group: 'GENERAL' },
  { key: 'timezone', value: 'Africa/Cairo', group: 'GENERAL' },
  { key: 'academic.passing_grade', value: '50', group: 'ACADEMIC' },
  { key: 'notifications.email_enabled', value: 'false', group: 'NOTIFICATION' },
  { key: 'theme', value: 'light', group: 'APPEARANCE' },
] as const;

export async function seedSettings(prisma: PrismaClient, churchId: string) {
  for (const setting of DEFAULT_SETTINGS) {
    await prisma.setting.upsert({
      where: { churchId_key: { churchId, key: setting.key } },
      create: { churchId, ...setting },
      update: { value: setting.value, group: setting.group },
    });
  }
}
