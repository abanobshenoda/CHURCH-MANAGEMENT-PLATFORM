# 02 — قاعدة البيانات

> ميزة: **خوارزمية التقويم القبطي** · فرع: `feat/shared-coptic-calendar`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `Setting`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name shared_coptic-calendar

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*shared_coptic-calendar)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `Setting` | `settings` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: لا جداول جديدة. يعمل كخوارزمية في packages/utilities مع جدول مساعد اختياري CopticDayMapping لاحقاً.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

