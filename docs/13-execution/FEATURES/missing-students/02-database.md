# 02 — قاعدة البيانات

> ميزة: **إدارة الطلاب الغائبين** · فرع: `feat/controller-missing-students`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `MissingTask`, `MissingAssignee`, `MissingTaskMember`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name controller_missing-students

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*controller_missing-students)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `MissingTask` | `missing_tasks` | موجود في `DATABASE_SCHEMA.md` |
| `MissingAssignee` | `missing_assignees` | موجود في `DATABASE_SCHEMA.md` |
| `MissingTaskMember` | `missing_task_members` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: احسم الأسماء أولاً: MissingAssignee (as in DATABASE_SCHEMA.md) أو MissingTaskAssignee (as in the feature OVERVIEW.md)، ثم اكتب الـ migration على الاسم الحسم.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

