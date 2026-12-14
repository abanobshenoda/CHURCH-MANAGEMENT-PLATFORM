# 02 — قاعدة البيانات

> ميزة: **إدارة الفصول** · فرع: `feat/controller-classes`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `Class`, `ClassTeacher`, `MemberClass`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name controller_classes

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*controller_classes)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `Class` | `class` | موجود في `DATABASE_SCHEMA.md` |
| `ClassTeacher` | `class_teachers` | موجود في `DATABASE_SCHEMA.md` |
| `MemberClass` | `member_class` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: MemberClass dated (validFrom/validTo) حتى تبقى عضوية الطالب في الفصل تاريخية.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

