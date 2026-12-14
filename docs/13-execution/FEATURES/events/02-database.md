# 02 — قاعدة البيانات

> ميزة: **إدارة الفعاليات والتقويم** · فرع: `feat/controller-events`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `CalendarType`, `Event`, `EventOccurrence`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name controller_events

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*controller_events)/migration.sql"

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

**ملاحظة**: Event = القالب، EventOccurrence = occurrence بتاريخ فعلي. لا تحذف occurrence تم حضوره.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

