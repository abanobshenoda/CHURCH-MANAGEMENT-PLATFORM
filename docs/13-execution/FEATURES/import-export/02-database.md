# 02 — قاعدة البيانات

> ميزة: **الاستيراد والتصدير و QR** · فرع: `feat/controller-import-export`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `Member`, `Grade`, `Event`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name controller_import-export

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*controller_import-export)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `Member` | `members` | موجود في `DATABASE_SCHEMA.md` |
| `Grade` | `grades` | موجود في `DATABASE_SCHEMA.md` |
| `Event` | `events` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: ينقص من الـ schema: ImportJob وExportJob لتتبع الحالات الكبيرة كـ background job.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

