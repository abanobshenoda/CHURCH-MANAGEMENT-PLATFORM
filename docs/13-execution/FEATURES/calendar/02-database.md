# 02 — قاعدة البيانات

> ميزة: **التقويم (درسي / فعاليات / شخصي)** · فرع: `feat/controller-calendar`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `CalendarType`, `Event`, `EventOccurrence`, `AcademicPeriod`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name controller_calendar

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*controller_calendar)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `CalendarType` | `calendar_types` | موجود في `DATABASE_SCHEMA.md` |
| `Event` | `events` | موجود في `DATABASE_SCHEMA.md` |
| `EventOccurrence` | `event_occurrences` | موجود في `DATABASE_SCHEMA.md` |
| `AcademicPeriod` | `academic_periods` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: لا جداول جديدة — يقرأ من EventOccurrence وAcademicPeriod.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

