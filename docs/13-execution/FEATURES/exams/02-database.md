# 02 — قاعدة البيانات

> ميزة: **إدارة الامتحانات والمواد** · فرع: `feat/controller-exams`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `Subject`, `Exam`, `ExamClass`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name controller_exams

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*controller_exams)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `Subject` | `subjects` | موجود في `DATABASE_SCHEMA.md` |
| `Exam` | `exams` | موجود في `DATABASE_SCHEMA.md` |
| `ExamClass` | `exam_class` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: ExamClass يربط الامتحان بالفصول المطبقة عليه. Subject له max score.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

