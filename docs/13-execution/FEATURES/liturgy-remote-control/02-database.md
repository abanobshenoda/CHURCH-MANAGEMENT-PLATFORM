# 02 — قاعدة البيانات

> ميزة: **التحكم عن بُعد من الموبايل** · فرع: `feat/liturgy-remote-control`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: لا نماذج جديدة

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name liturgy_liturgy-remote-control

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*liturgy_liturgy-remote-control)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

لا نماذج جديدة لهذه الميزة — تُبنى فوق نماذج موجودة أو كطبقة حساب/مكتبة.

**ملاحظة**: لا جداول جديدة.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

