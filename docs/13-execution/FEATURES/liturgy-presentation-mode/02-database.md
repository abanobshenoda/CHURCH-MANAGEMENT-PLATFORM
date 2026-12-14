# 02 — قاعدة البيانات

> ميزة: **وضع العرض (شاشة/بروجيكتور)** · فرع: `feat/liturgy-presentation-mode`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `LiturgyContent`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name liturgy_liturgy-presentation-mode

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*liturgy_liturgy-presentation-mode)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `LiturgyContent` | `liturgy_contents` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: ينقص من الـ schema: LiturgyPresentation.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

