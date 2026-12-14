# 02 — قاعدة البيانات

> ميزة: **المصادقة والأدوار والصلاحيات** · فرع: `feat/shared-authentication`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `User`, `Role`, `Permission`, `UserRole`, `RolePermission`, `UserPermissionOverride`, `RefreshToken`, `Church`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name shared_authentication

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*shared_authentication)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `User` | `users` | موجود في `DATABASE_SCHEMA.md` |
| `Role` | `roles` | موجود في `DATABASE_SCHEMA.md` |
| `Permission` | `permissions` | موجود في `DATABASE_SCHEMA.md` |
| `UserRole` | `user_roles` | موجود في `DATABASE_SCHEMA.md` |
| `RolePermission` | `role_permissions` | موجود في `DATABASE_SCHEMA.md` |
| `UserPermissionOverride` | `user_permission_overrides` | موجود في `DATABASE_SCHEMA.md` |
| `RefreshToken` | `refresh_tokens` | موجود في `DATABASE_SCHEMA.md` |
| `Church` | `churches` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: 8 نماذج. RefreshToken يجب أن يخزن familyId لتكتشف إعادة استخدام التوكن.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

