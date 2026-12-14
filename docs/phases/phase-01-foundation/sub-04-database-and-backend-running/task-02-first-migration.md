# Task 02: عمل أول migration حقيقي
Depends on: [./task-01-local-postgres-18.md](./task-01-local-postgres-18.md)
Goal: `prisma/migrations/` يبقى فيه migration أول واحد متأكد منه، و`db:migrate` بينجح.

## الحقيقة المثبتة الآن
- `prisma/schema.prisma` (160 بايت) فيه `generator client { provider = "prisma-client-js"; previewFeatures = ["fullTextSearchPostgres"] }` و`datasource db { provider = "postgresql" }` — **بلا `url`**، والـurl جاي من `prisma.config.ts` بـ`env('DATABASE_URL')`.
- الموديلات في `prisma/models/` (39 ملف) + `prisma/enums.prisma`.
- الـseed معرّف في `prisma.config.ts` → `migrations.seed = 'bun prisma/seeds/index.ts'`.

## Steps
- [x] 1. الفرع `phase-01/sub-04/task-02-first-migration` متشال من `main` المحدث (`654214e`) وموجود من جلسة 2026-12-11.
- [x] 2. `bun run db:validate` = `The schemas at prisma are valid 🚀`؛ `bun run db:format` = `Formatted prisma in 410ms 🚀`. التحذير الوحيد: Prisma بيعرض banner تحديث نسخة (major update) — **ماتنُفذش** (G-006: لا تغيير نسخة من غير موافقة صريحة).
- [x] 3. `bun run db:migrate` خرج: `Already in sync, no schema change or pending migration was found.` (exit 0) — الـmigration `20261211130710_init_full_schema` كانت اتعملت فعليًا في 2026-12-11 وفضلت **غير committed**؛ العائق المسجَّل في `EXECUTION-TRACKER.md` (migrations مش موجودة في المستودع) اتحسم بإضافتها للـgit.
- [x] 4. مفيش خطأ preview feature ولا في `prisma.config.ts`، فمفيش إصلاح مطلوب. نسخة Prisma اتسابَت زي ما هي: `prisma 7.10.1` و`@prisma/client ^7.10.1`.
- [x] 5. `bun run db:status` = `1 migration found in prisma/migrations` و`Database schema is up to date!`. عدد الجداول الفعلية في `public` = **39** (الاستعلام بـ`psql`؛ 40 مع `_prisma_migrations`) مقابل **39 model** و**39 `@@map`** في `prisma/models/` — مطابق بالحرف. `db:studio` مش اتشغّل لأن المقارنة تمّت بالاستعلام المباشر.
- [x] 6. `bun run lint` = 7/7 ناجح · `bun run typecheck` = 7/7 ناجح · `bun run test` = `No tasks were executed` / 0 tasks (لا يوجد test runner — G-033).
- [x] 7. Commit `eba8466` (`feat(db): add initial Prisma migration for full schema`) — ملفّين: `migration.sql` (1015 سطر) و`migration_lock.toml`. الدمج في `main` بـmerge commit `3af3c5e` (`chore(db): merge initial Prisma migration (phase-01/sub-04/task-02)`) — رسالة `merge:` الخام اترفضت من commitlint فاستُخدمت `chore(db):`. الفرع اتحذف محليًا؛ الفرع ما كانش مدفوع عن بُعد أصلًا. `main` مدفوع إلى `origin/main`.
- [x] 8. `docs/PROGRESS.md` اتحدّث.

## ملاحظات محققة
- 41 ملف `.prisma` بيظهروا as `M` في `git status` بسبب `core.autocrlf=true` مع عدم وجود rule لـ`*.prisma` في `.gitattributes`؛ `git diff --quiet` = exit 0 و`git diff --ignore-cr-at-eol` = 0 ملفات، يعني **مفيش تغيير محتوى** — مسجّل في `G-052`.
