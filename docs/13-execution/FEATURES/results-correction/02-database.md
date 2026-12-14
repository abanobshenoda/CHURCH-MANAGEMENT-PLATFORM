# 02 — قاعدة البيانات

> ميزة: **تصحيح النتائج** · فرع: `feat/controller-results-correction`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `CorrectionRequest`, `Grade`, `ActivityLog`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name controller_results-correction

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*controller_results-correction)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `CorrectionRequest` | `correction_requests` | موجود في `DATABASE_SCHEMA.md` |
| `Grade` | `grades` | موجود في `DATABASE_SCHEMA.md` |
| `ActivityLog` | `activity_logs` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: CorrectionRequest: gradeId, requestedBy, status, reason, resolvedBy, resolvedAt. التعديل الفعلي يمر عبر ActivityLog.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

