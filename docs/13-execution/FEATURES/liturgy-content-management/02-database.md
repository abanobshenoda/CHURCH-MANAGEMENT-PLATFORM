# 02 — قاعدة البيانات

> ميزة: **إدارة محتوى الليتورجيا** · فرع: `feat/liturgy-content-management`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `LiturgyContent`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name liturgy_liturgy-content-management

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*liturgy_liturgy-content-management)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `LiturgyContent` | `liturgy_contents` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: LiturgyContent: type, title, body JSONB, season, order.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

