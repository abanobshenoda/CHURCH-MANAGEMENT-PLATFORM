# 02 — قاعدة البيانات

> ميزة: **إدارة المستخدمين والأدوار والصلاحيات** · فرع: `feat/controller-users-roles`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `User`, `Role`, `Permission`, `UserRole`, `RolePermission`, `UserPermissionOverride`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name controller_users-roles

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*controller_users-roles)/migration.sql"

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

**ملاحظة**: UserPermissionOverride يتجاوز الدور لمورد محدد (مثلاً فصل معين).

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

