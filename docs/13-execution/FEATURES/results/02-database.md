# 02 — قاعدة البيانات

> ميزة: **إدارة النتائج والنسب** · فرع: `feat/controller-results`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `Grade`, `AcademicPeriod`, `Exam`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name controller_results

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*controller_results)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `Grade` | `grades` | موجود في `DATABASE_SCHEMA.md` |
| `AcademicPeriod` | `academic_periods` | موجود في `DATABASE_SCHEMA.md` |
| `Exam` | `exams` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: لا جدول نتائج مستقل بالضرورة — احسب من Grade. خزن snapshots لو مطلوب تثبيت النتيجة وقت الإعلان.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

