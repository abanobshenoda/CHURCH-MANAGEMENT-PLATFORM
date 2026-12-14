# 02 — قاعدة البيانات

> ميزة: **البحث المتقدم في السينكسار** · فرع: `feat/synaxarion-advanced-search`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `SaintProfile`, `Feast`, `Fast`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name synaxarion_synaxarion-advanced-search

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*synaxarion_synaxarion-advanced-search)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `SaintProfile` | `saint_profiles` | موجود في `DATABASE_SCHEMA.md` |
| `Feast` | `feasts` | موجود في `DATABASE_SCHEMA.md` |
| `Fast` | `fasts` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: أعمدة tsvector + فهرس GIN على أسماء القديسين والمحتوى.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

