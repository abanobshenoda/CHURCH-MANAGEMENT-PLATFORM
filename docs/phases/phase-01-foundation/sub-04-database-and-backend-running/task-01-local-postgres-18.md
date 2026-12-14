# Task 01: تشغيل PostgreSQL 18 المحلي للتطوير
Depends on: [../sub-01-repo-and-git-rules/task-03-project-folder-path.md](../sub-01-repo-and-git-rules/task-03-project-folder-path.md)
Goal: تجهيز اتصال قاعدة التطوير المحلية تمهيدًا لتشغيل migration في task-02.

## الحقيقة المثبتة الآن
- خدمة `postgresql-x64-18` تعمل تلقائيًا، و`psql` من `C:\Program Files\PostgreSQL\18\bin\psql.exe` إصدار `18.3`.
- `DATABASE_URL` يستهدف `church_db` على `localhost:5432`؛ الدور `church_user` موجود وهو مالك القاعدة. لم تُعرض أو تُنسخ أي قيمة سرية من `.env`.
- `church_user` لديه `CREATEDB=true` خلافًا لتوقع دليل الإعداد. بقرار Abanob (2026-12-11) تُترك الصلاحية الحالية وتُسجل كاختلاف؛ `SUPERUSER=false` و`CREATEROLE=false`.
- تم تفعيل `pg_trgm` إصدار `1.6` و`uuid-ossp` إصدار `1.1`. اختبار التشابه العربي أعاد `0.5` بعد استخدام Unicode escapes لتجاوز ترميز وسيطة PowerShell.
- `prisma/migrations/` فارغ؛ `bun run db:status` يذكر عدم وجود migrations ويخرج بـ1. إنشاء أول migration هو task-02.

## Steps
- [x] 1. إنشاء الفرع `phase-01/sub-04/task-01-local-postgres-18` من `main` المحدث.
- [x] 2. تنفيذ تحقق إعداد PostgreSQL المحلي §§2–6. الخدمة `Running/Auto` وتستمع على 5432؛ الدور والقاعدة كانا موجودين بالفعل ومالك القاعدة صحيح. اختلاف `CREATEDB=true` مسجل أعلاه بقرار Abanob.
- [x] 3. التحقق من نسخة العميل والخادم: `psql` وPostgreSQL server كلاهما `18.3`.
- [x] 4. تنفيذ `docker/postgres/init/01-extensions.sql` على قاعدة التطوير والتحقق من `pg_trgm` و`uuid-ossp` واختبار `similarity(...)` بنجاح.
- [x] 5. تشغيل `bun run db:status` وتسجيل الخرج:
  ```text
  $ bun run --cwd backend/nestjs-api prisma migrate status
  ◇ injected env (15) from ..\..\.env
  Loaded Prisma config from prisma.config.ts.

  Prisma schema loaded from prisma.
  Datasource "db": PostgreSQL database "church_db", schema "public" at "localhost:5432"

  No migration found in prisma/migrations
  The current database is not managed by Prisma Migrate.

  Read more about how to baseline an existing production database:
  https://pris.ly/d/migrate-baseline
  error: script "db:status" exited with code 1
  ```
  لا توجد migrations بعد، وهذا متوقع قبل task-02؛ رمز الخروج 1 بسبب غيابها.
- [x] 6. لم يتم تشغيل `db:reset` أو `db:push`، ولم تُحذف أو تُعدّل بيانات القاعدة.
- [x] 7. التحقق: `bun run lint` = 7/7؛ `bunx turbo run typecheck --force` = 7/7؛ `bun run test` لا ينفّذ tasks (G-033).
- [x] 8. Commit marker `654214e` (`chore(db): verify local PostgreSQL 18 setup`)، دُفع ودُمج إلى `main`، وحُذف فرع المهمة محليًا وعن بُعد.
- [x] 9. تحديث `docs/PROGRESS.md`.
