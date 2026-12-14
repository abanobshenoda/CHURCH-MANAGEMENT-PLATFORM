# 02 — قاعدة البيانات

> ميزة: **نظام إدارة محتوى موقع الشمامسة** · فرع: `feat/deacons-cms`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `Page`, `News`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name deacons_deacons-cms

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*deacons_deacons-cms)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `Page` | `pages` | موجود في `DATABASE_SCHEMA.md` |
| `News` | `news` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: Page وNews موجودان. ينقص: MediaFile وقوائم التنقل.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

