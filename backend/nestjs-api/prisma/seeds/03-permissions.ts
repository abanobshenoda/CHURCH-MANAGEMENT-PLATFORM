import type { PrismaClient } from '@prisma/client';

const PERMISSION_GROUPS = {
  members: [
    'create',
    'read',
    'update',
    'delete',
    'export',
    'import',
    'bulk_action',
    'merge',
    'view_grades',
    'manage_family',
  ],
  classes: ['create', 'read', 'update', 'delete', 'transfer', 'communicate', 'export'],
  events: ['create', 'read', 'update', 'delete', 'manage_attendance', 'view_reports'],
  attendance: ['create_session', 'mark', 'kiosk_mode', 'view_reports', 'export', 'read'],
  exams: [
    'create',
    'read',
    'update',
    'delete',
    'enter_grades',
    'bulk_grades',
    'import_grades',
    'export_grades',
  ],
  results: ['read', 'export', 'manage_settings', 'request_correction', 'approve_correction'],
  missing_students: ['create', 'read', 'update', 'delete', 'assign', 'complete', 'view_reports'],
  users: ['create', 'read', 'update', 'delete'],
  roles: ['create', 'read', 'update', 'delete'],
  permissions: ['manage'],
  settings: ['read', 'update'],
  reports: ['read', 'create', 'schedule', 'export'],
  liturgy: ['create', 'read', 'update', 'delete', 'manage_presentation', 'remote_control'],
  synaxarion: ['create', 'read', 'update', 'delete'],
  deacons_website: ['create', 'read', 'update', 'delete', 'publish'],
  notifications: ['send', 'manage_templates'],
  import_export: ['import', 'export', 'generate_qr'],
  activity_logs: ['read', 'export'],
} as const;

export const PERMISSIONS = Object.entries(PERMISSION_GROUPS).flatMap(([resource, actions]) =>
  actions.map((action) => ({
    resource,
    action,
    key: `${resource}:${action}`,
  })),
);

export async function seedPermissions(prisma: PrismaClient) {
  for (const permission of PERMISSIONS) {
    await prisma.permission.upsert({
      where: {
        resource_action: {
          resource: permission.resource,
          action: permission.action,
        },
      },
      create: {
        resource: permission.resource,
        action: permission.action,
        displayName: `${permission.resource}: ${permission.action}`,
        description: `Allows ${permission.action} on ${permission.resource}.`,
      },
      update: {
        displayName: `${permission.resource}: ${permission.action}`,
        description: `Allows ${permission.action} on ${permission.resource}.`,
        deletedAt: null,
        isArchived: false,
      },
    });
  }
}
