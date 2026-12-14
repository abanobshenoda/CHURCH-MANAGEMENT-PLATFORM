# Task 04: إقلاع الـbackend مع /health وSwagger

Depends on: [./task-02-first-migration.md](./task-02-first-migration.md)
Goal: `bun run dev` في `backend/nestjs-api` يطلّع API حيّ على المنفذ 3001 مع `/health` وSwagger ظاهرين.

## الحقيقة المثبتة الآن

- `src/main.ts` (1323 بايت) و`src/app.module.ts` (486 بايت) و`src/health/health.controller.ts` (708 بايت) موجودين، و`dist/` مبني.
- `src/config/app.config.ts` و`database.config.ts` و`env.validation.ts` **صفر بايت** — يعني الـconfig module فعلي ناقص.
- الـdeps حقيقية (مش زي `docs/06-packages/PACKAGE_LIST.md` القديم): NestJS `^11.0.1`، `@nestjs/swagger ^12.1.3`، `@nestjs/terminus ^12.2.0`، `@nestjs/throttler ^6.8.0`، `@prisma/adapter-pg 7.10.1`، `helmet ^8.3.0`، `pino ^10.4.0`، `zod ^4.6.7`.

## Steps

- [x] 1. Create branch: `git checkout -b phase-01/sub-04/task-04-backend-boot-health-swagger` from the up-to-date main.
- [x] 2. نفّذ `src/config/env.validation.ts` فعليًا بالـzod على أسماء المتغيرات الموجودة في `.env.example` (15 متغير: `POSTGRES_*`, `DATABASE_URL`, `REDIS_URL`, `NODE_ENV`, `NEXT_PUBLIC_API_URL`, `API_PORT`, `JWT_*`, `SEED_ADMIN_*`) — استخرج القواعد من `docs/08-devops/ENVIRONMENT_VARIABLES.md`. **متنسخش أي قيمة فعلية من `.env`**.
- [x] 3. نفّذ `app.config.ts` (قراءة `API_PORT` والـenv) و`database.config.ts` حسب `docs/01-architecture/SYSTEM_ARCHITECTURE.md`.
- [x] 4. شغّل `cd backend/nestjs-api && bun run dev` وسجّل الخرج. لو الـmain.ts بيرجع ملفات `common/` الناقصة، ارجع لقرار [task-04 (sub-02)](../sub-02-workspaces-and-apps/task-04-clean-placeholder-and-broken-files.md).
- [x] 5. اختبر `curl http://localhost:3001/health` وسجّل الـJSON.
- [x] 6. تأكد إن Swagger URL ظاهر (المسار من `docs/01-architecture/SYSTEM_ARCHITECTURE.md`)، وسجّله في `docs/PROGRESS.md`.
- [x] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [x] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [x] 9. Tick this task in docs/PROGRESS.md.
