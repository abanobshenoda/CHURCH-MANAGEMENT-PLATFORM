import type { PrismaClient } from '@prisma/client';

export const SYSTEM_ROLES = [
  {
    name: 'SUPER_ADMIN',
    displayName: 'مدير النظام',
    description: 'Full access to all application permissions.',
  },
  {
    name: 'ADMIN',
    displayName: 'مدير الكنيسة',
    description: 'Church administration without system-level user and role management.',
  },
  {
    name: 'CONTROLLER',
    displayName: 'المشرف',
    description: 'Manages members, classes, attendance, events, and reports.',
  },
  {
    name: 'TEACHER',
    displayName: 'المعلم',
    description: 'Manages assigned classes, attendance, and grades.',
  },
  {
    name: 'DEACON',
    displayName: 'الشماس',
    description: 'Reads member, event, liturgy, and synaxarion information.',
  },
  {
    name: 'STUDENT',
    displayName: 'الطالب',
    description: 'Reads their own classes, attendance, exams, and results.',
  },
  {
    name: 'PARENT',
    displayName: 'ولي الأمر',
    description: 'Reads information for their children.',
  },
  {
    name: 'VIEWER',
    displayName: 'قارئ',
    description: 'Read-only access to general church information.',
  },
] as const;

export async function seedRoles(prisma: PrismaClient) {
  for (const role of SYSTEM_ROLES) {
    await prisma.role.upsert({
      where: { name: role.name },
      create: { ...role, isSystem: true },
      update: {
        displayName: role.displayName,
        description: role.description,
        isSystem: true,
        deletedAt: null,
        isArchived: false,
      },
    });
  }
}
