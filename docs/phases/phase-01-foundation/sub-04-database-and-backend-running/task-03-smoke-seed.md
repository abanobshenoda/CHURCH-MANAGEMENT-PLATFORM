# Task 03: تشغيل الـsmoke seed

Depends on: [./task-02-first-migration.md](./task-02-first-migration.md)
Goal: الـseed بيتنفّذ على قاعدة نظيفة ومن غير ما يلمس قاعدة التطوير الحقيقية.

## المرجع الوحيد

`docs/02-database/SEEDS.md` هو المرجع الوحيد للـseed (DEC-027). `docs/02-database/DATABASE_OVERVIEW.md` §11.2 موصوم مهجور، و`DATABASE_MIGRATIONS.md` §5 بقى pointer.

## الحقيقة المثبتة الآن

`prisma/seeds/` فيه 11 ملف: `01-church.ts`, `02-roles.ts`, `03-permissions.ts`, `04-role-permissions.ts`, `05-calendar-types.ts`, `06-liturgical-seasons.ts`, `07-coptic-calendar.ts`, `08-settings.ts`, `09-users.ts`, `10-demo-data.ts`, `index.ts`.

## Steps

- [x] 1. Create branch: `git checkout -b phase-01/sub-04/task-03-smoke-seed` from the up-to-date main.
- [x] 2. شغّل حاوية الاختبار فقط: `docker compose -f docker/docker-compose.test.yml up -d` (على `127.0.0.1:5433`).
- [x] 3. نفّذ الـseed على حاوية الاختبار من خلال `DATABASE_URL` مخصص للـtest **كمتغير بيئة في الجلسة، مش بتعديل ملف `.env`**. **متحطش كلمة سر في أي ملف أو تقرير** — `docs/08-devops/ENVIRONMENT_VARIABLES.md` هو المرجع.
- [x] 4. نفّذ `docs/12-project-management/PROJECT_DECISIONS.md` DEC-028 (smoke seed + تقويم قبطي ديناميكي): تأكد إن `07-coptic-calendar.ts` بيحسب التقويم ديناميكيًا **مش** بالخوارزمية الموسومة 🔴 خاطئة في `docs/02-database/DATABASE_MIGRATIONS.md` §5.4.
- [x] 5. سجّل في `docs/gaps.md` (G-011): الـseed بيعمل أدوار وصلاحيات عامة بس — **لجان مفيش**. متنفّزش seed للّجان هنا؛ ده `phase-02`.
- [x] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [x] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [x] 8. Tick this task in docs/PROGRESS.md.
