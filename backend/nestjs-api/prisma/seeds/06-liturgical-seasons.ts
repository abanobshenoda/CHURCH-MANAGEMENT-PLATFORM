import type { PrismaClient } from '@prisma/client';

export const LITURGICAL_SEASONS = [
  {
    name: 'ANNUNCIATION',
    nameArabic: 'البشارة',
    nameEnglish: 'Annunciation',
    color: '#FFD700',
    description: 'The Feast of the Annunciation.',
    isMovable: false,
  },
  {
    name: 'NATIVITY_FAST',
    nameArabic: 'صوم الميلاد',
    nameEnglish: 'Nativity Fast',
    color: '#8B4513',
    description: 'The fast preceding the Feast of the Nativity.',
    isMovable: false,
  },
  {
    name: 'NATIVITY',
    nameArabic: 'الميلاد',
    nameEnglish: 'Nativity',
    color: '#FFD700',
    description: 'The Feast of the Nativity.',
    isMovable: false,
  },
  {
    name: 'EPIPHANY',
    nameArabic: 'الغطاس',
    nameEnglish: 'Epiphany',
    color: '#00BFFF',
    description: 'The Feast of the Epiphany.',
    isMovable: false,
  },
  {
    name: 'GREAT_LENT',
    nameArabic: 'الصوم الكبير',
    nameEnglish: 'Great Lent',
    color: '#800020',
    description: 'The Great Lent period; dates vary by year.',
    isMovable: true,
  },
  {
    name: 'PALM_SUNDAY',
    nameArabic: 'أحد الشعانين',
    nameEnglish: 'Palm Sunday',
    color: '#FF6347',
    description: 'Palm Sunday; date varies by year.',
    isMovable: true,
  },
  {
    name: 'HOLY_WEEK',
    nameArabic: 'أسبوع الآلام',
    nameEnglish: 'Holy Week',
    color: '#8B0000',
    description: 'Holy Week; dates vary by year.',
    isMovable: true,
  },
  {
    name: 'RESURRECTION',
    nameArabic: 'القيامة',
    nameEnglish: 'Resurrection',
    color: '#FFD700',
    description: 'The Feast of the Resurrection; date varies by year.',
    isMovable: true,
  },
  {
    name: 'PENTECOST',
    nameArabic: 'الخمسين',
    nameEnglish: 'Pentecost',
    color: '#FF4500',
    description: 'The Pentecost period; dates vary by year.',
    isMovable: true,
  },
  {
    name: 'APOSTLES_FAST',
    nameArabic: 'صوم الرسل',
    nameEnglish: 'Apostles Fast',
    color: '#228B22',
    description: 'The Fast of the Apostles; dates vary by year.',
    isMovable: true,
  },
] as const;

export async function seedLiturgicalSeasons(prisma: PrismaClient) {
  for (const season of LITURGICAL_SEASONS) {
    await prisma.liturgicalSeason.upsert({
      where: { name: season.name },
      create: season,
      update: {
        nameArabic: season.nameArabic,
        nameEnglish: season.nameEnglish,
        color: season.color,
        description: season.description,
        isMovable: season.isMovable,
        isActive: true,
      },
    });
  }
}
