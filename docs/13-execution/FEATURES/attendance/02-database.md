# 02 — قاعدة البيانات

> ميزة: **إدارة الحضور (كيوسك + QR + يدوي)** · فرع: `feat/controller-attendance`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `AttendanceSession`, `AttendanceRecord`

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name controller_attendance

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*controller_attendance)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `AttendanceSession` | `attendance_sessions` | موجود في `DATABASE_SCHEMA.md` |
| `AttendanceRecord` | `attendance_records` | موجود في `DATABASE_SCHEMA.md` |

**ملاحظة**: unique constraint على (session_id, member_id) يمنع التسجيل المكرر نهائياً.

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `docs/02-database/INDEXING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

