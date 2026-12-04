import type { PrismaClient } from '@prisma/client';

export const CALENDAR_TYPES = [
  {
    name: 'Divine Liturgy',
    color: '#6A1B9A',
    description: 'Divine liturgy and Eucharistic services.',
  },
  { name: 'Vespers', color: '#3949AB', description: 'Vespers prayer services.' },
  { name: 'Matins', color: '#00897B', description: 'Matins and morning prayer services.' },
  { name: 'Bible Study', color: '#43A047', description: 'Bible study meetings.' },
  { name: 'Meeting', color: '#039BE5', description: 'Church meetings and gatherings.' },
  { name: 'Event', color: '#FB8C00', description: 'General church events.' },
  { name: 'Feast', color: '#FDD835', description: 'Feast-day events.' },
  { name: 'Fast', color: '#8D6E63', description: 'Fast-period events.' },
] as const;

export async function seedCalendarTypes(prisma: PrismaClient) {
  for (const calendarType of CALENDAR_TYPES) {
    await prisma.calendarType.upsert({
      where: { name: calendarType.name },
      create: calendarType,
      update: {
        color: calendarType.color,
        description: calendarType.description,
        deletedAt: null,
        isArchived: false,
      },
    });
  }
}
