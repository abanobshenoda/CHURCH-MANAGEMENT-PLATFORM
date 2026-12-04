import { createHash } from 'node:crypto';
import type { PrismaClient } from '@prisma/client';

const DEMO_FAMILY_ID = 'a1000000-0000-4000-8000-000000000001';
const DEMO_CLASS_ID = 'a1000000-0000-4000-8000-000000000002';
const DEMO_EVENT_ID = 'a1000000-0000-4000-8000-000000000003';
const DEMO_MEMBER_HASH = createHash('sha256')
  .update('church-platform-demo-member-001')
  .digest('hex');

export async function seedDemoData(prisma: PrismaClient, churchId: string, adminUserId?: string) {
  if (process.env.NODE_ENV !== 'development') {
    console.info('Skipped demo data seed outside NODE_ENV=development.');
    return;
  }
  if (!adminUserId) {
    throw new Error('The development admin user is required before demo data can be seeded.');
  }

  const family = await prisma.family.upsert({
    where: { id: DEMO_FAMILY_ID },
    create: {
      id: DEMO_FAMILY_ID,
      churchId,
      familyName: 'عائلة تجريبية',
      notes: 'Synthetic development-only seed data.',
    },
    update: {
      churchId,
      familyName: 'عائلة تجريبية',
      notes: 'Synthetic development-only seed data.',
      deletedAt: null,
      isArchived: false,
    },
  });

  const member = await prisma.member.upsert({
    where: { churchId_nationalIdHash: { churchId, nationalIdHash: DEMO_MEMBER_HASH } },
    create: {
      churchId,
      firstName: 'عضو',
      secondName: 'تجريبي',
      thirdName: 'للفحص',
      fourthName: '001',
      fullName: 'عضو تجريبي للفحص 001',
      nationalIdHash: DEMO_MEMBER_HASH,
      gender: 'MALE',
      otherPhones: [],
      isActive: true,
    },
    update: {
      firstName: 'عضو',
      secondName: 'تجريبي',
      thirdName: 'للفحص',
      fourthName: '001',
      fullName: 'عضو تجريبي للفحص 001',
      gender: 'MALE',
      otherPhones: [],
      isActive: true,
      isArchived: false,
      deletedAt: null,
    },
  });

  await prisma.familyMember.upsert({
    where: { memberId: member.id },
    create: { familyId: family.id, memberId: member.id, roleInFamily: 'OTHER' },
    update: { familyId: family.id, roleInFamily: 'OTHER', deletedAt: null, isArchived: false },
  });

  await prisma.class.upsert({
    where: { id: DEMO_CLASS_ID },
    create: {
      id: DEMO_CLASS_ID,
      churchId,
      name: 'فصل تجريبي',
      description: 'Synthetic development-only seed data.',
      ownerId: adminUserId,
      teacherId: adminUserId,
    },
    update: {
      churchId,
      name: 'فصل تجريبي',
      description: 'Synthetic development-only seed data.',
      ownerId: adminUserId,
      teacherId: adminUserId,
      isActive: true,
      isArchived: false,
      deletedAt: null,
    },
  });

  const liturgyType = await prisma.calendarType.findUnique({ where: { name: 'Divine Liturgy' } });
  if (!liturgyType) {
    throw new Error(
      'Divine Liturgy calendar type is missing. Run 05-calendar-types.ts before 10-demo-data.ts.',
    );
  }

  await prisma.event.upsert({
    where: { id: DEMO_EVENT_ID },
    create: {
      id: DEMO_EVENT_ID,
      churchId,
      title: 'قداس تجريبي',
      description: 'Synthetic development-only seed data.',
      calendarTypeId: liturgyType.id,
      startDate: new Date('2030-01-01T00:00:00.000Z'),
      isAllDay: true,
      attendanceMode: 'ALL',
      repeatDays: [],
      targetClassIds: [],
      createdById: adminUserId,
      residentUserIds: [],
    },
    update: {
      churchId,
      title: 'قداس تجريبي',
      description: 'Synthetic development-only seed data.',
      calendarTypeId: liturgyType.id,
      startDate: new Date('2030-01-01T00:00:00.000Z'),
      isAllDay: true,
      attendanceMode: 'ALL',
      repeatDays: [],
      targetClassIds: [],
      createdById: adminUserId,
      residentUserIds: [],
      isActive: true,
      isArchived: false,
      deletedAt: null,
    },
  });
}
