import type { PrismaClient } from '@prisma/client';
import { PERMISSIONS } from './03-permissions';

const ROLE_PERMISSION_KEYS = {
  CONTROLLER: [
    'members:create',
    'members:read',
    'members:update',
    'members:export',
    'members:bulk_action',
    'members:view_grades',
    'members:manage_family',
    'classes:create',
    'classes:read',
    'classes:update',
    'classes:transfer',
    'classes:communicate',
    'events:create',
    'events:read',
    'events:update',
    'events:manage_attendance',
    'events:view_reports',
    'attendance:create_session',
    'attendance:mark',
    'attendance:kiosk_mode',
    'attendance:view_reports',
    'exams:create',
    'exams:read',
    'exams:update',
    'exams:enter_grades',
    'exams:bulk_grades',
    'results:read',
    'results:export',
    'results:approve_correction',
    'missing_students:create',
    'missing_students:read',
    'missing_students:update',
    'missing_students:assign',
    'missing_students:complete',
    'missing_students:view_reports',
    'reports:read',
    'reports:create',
    'reports:export',
    'settings:read',
    'settings:update',
    'notifications:send',
    'notifications:manage_templates',
    'import_export:import',
    'import_export:export',
    'import_export:generate_qr',
    'activity_logs:read',
  ],
  TEACHER: [
    'members:read',
    'members:view_grades',
    'classes:read',
    'classes:communicate',
    'attendance:create_session',
    'attendance:mark',
    'attendance:view_reports',
    'exams:read',
    'exams:enter_grades',
    'exams:bulk_grades',
    'results:read',
    'missing_students:read',
    'missing_students:complete',
  ],
  DEACON: [
    'members:read',
    'events:read',
    'events:manage_attendance',
    'attendance:mark',
    'liturgy:read',
    'synaxarion:read',
  ],
  STUDENT: ['members:read', 'classes:read', 'attendance:read', 'exams:read', 'results:read'],
  PARENT: ['members:read', 'attendance:read', 'exams:read', 'results:read'],
  VIEWER: [
    'members:read',
    'classes:read',
    'events:read',
    'attendance:read',
    'exams:read',
    'results:read',
    'reports:read',
    'liturgy:read',
    'synaxarion:read',
  ],
} as const;

export async function seedRolePermissions(prisma: PrismaClient) {
  const permissionsByKey = new Map(PERMISSIONS.map((permission) => [permission.key, permission]));
  const roles = await prisma.role.findMany({ select: { id: true, name: true } });
  const roleIds = new Map(roles.map((role) => [role.name, role.id]));
  const permissionRows = await prisma.permission.findMany({
    select: { id: true, resource: true, action: true },
  });
  const permissionIds = new Map(
    permissionRows.map((permission) => [
      `${permission.resource}:${permission.action}`,
      permission.id,
    ]),
  );
  const allKeys = PERMISSIONS.map((permission) => permission.key);
  const adminKeys = PERMISSIONS.filter(
    ({ resource, action }) =>
      !['roles', 'permissions', 'users'].includes(resource) || action === 'read',
  ).map((permission) => permission.key);
  const assignments: Record<string, readonly string[]> = {
    SUPER_ADMIN: allKeys,
    ADMIN: adminKeys,
    ...ROLE_PERMISSION_KEYS,
  };

  for (const [roleName, permissionKeys] of Object.entries(assignments)) {
    const roleId = roleIds.get(roleName);
    if (!roleId) {
      throw new Error(
        `Seed role "${roleName}" is missing. Run 02-roles.ts before 04-role-permissions.ts.`,
      );
    }

    for (const key of permissionKeys) {
      if (!permissionsByKey.has(key)) {
        throw new Error(`Role "${roleName}" references undefined permission "${key}".`);
      }

      const permissionId = permissionIds.get(key);
      if (!permissionId) {
        throw new Error(
          `Seed permission "${key}" is missing. Run 03-permissions.ts before 04-role-permissions.ts.`,
        );
      }

      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId, permissionId } },
        create: { roleId, permissionId },
        update: { deletedAt: null, isArchived: false },
      });
    }
  }
}
