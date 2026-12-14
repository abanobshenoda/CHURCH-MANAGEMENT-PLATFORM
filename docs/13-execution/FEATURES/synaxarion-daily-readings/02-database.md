# 02 — قاعدة البيانات

> ميزة: **قراءات اليوم في السينكسار** · فرع: `feat/synaxarion-daily-readings`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `Feast`, `Fast`, `SaintProfile`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name synaxarion_synaxarion-daily-readings

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*synaxarion_synaxarion-daily-readings)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `Feast` | `feasts` | موجود في `DATABASE_SCHEMA.md` |
| `Fast` | `fasts` | موجود في `DATABASE_SCHEMA.md` |
| `SaintProfile` | `saint_profiles` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: Feast/Fast موجودان في الـ schema.SaintProfile موجود لكنه غير مكتمل.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

