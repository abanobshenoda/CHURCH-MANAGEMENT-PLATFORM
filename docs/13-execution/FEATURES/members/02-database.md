# 02 — قاعدة البيانات

> ميزة: **إدارة الأعضاء (الطلاب والأسر)** · فرع: `feat/controller-members`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `Member`, `Family`, `FamilyMember`, `Church`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name controller_members

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*controller_members)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `Member` | `members` | موجود في `DATABASE_SCHEMA.md` |
| `Family` | `families` | موجود في `DATABASE_SCHEMA.md` |
| `FamilyMember` | `family_members` | موجود في `DATABASE_SCHEMA.md` |
| `Church` | `churches` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: Member soft delete. FamilyMember يربط الأسرة بالأعضاء. الرقم القومي اختياري للبالغين فقط.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

