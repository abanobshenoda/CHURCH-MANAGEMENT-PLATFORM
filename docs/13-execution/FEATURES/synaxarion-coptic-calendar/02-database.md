# 02 — قاعدة البيانات

> ميزة: **تقويم السينكسار القبطي** · فرع: `feat/synaxarion-coptic-calendar`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `Feast`, `Fast`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name synaxarion_synaxarion-coptic-calendar

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*synaxarion_synaxarion-coptic-calendar)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `Feast` | `feasts` | موجود في `DATABASE_SCHEMA.md` |
| `Fast` | `fasts` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: ينقص من الـ schema: CopticDayMapping لتثبيت تطابق اليوم القبطي بالميلادي.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

