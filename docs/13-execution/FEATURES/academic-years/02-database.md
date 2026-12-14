# 02 — قاعدة البيانات

> ميزة: **السنوات والفترات الدراسية** · فرع: `feat/controller-academic-years`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `AcademicYear`, `AcademicPeriod`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name controller_academic-years

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*controller_academic-years)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `AcademicYear` | `academic_years` | موجود في `DATABASE_SCHEMA.md` |
| `AcademicPeriod` | `academic_periods` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: AcademicYear له start/end. AcademicPeriod (term) مرتبط به. منعه من الحذف إذا موجودة بيانات مرتبطة.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

