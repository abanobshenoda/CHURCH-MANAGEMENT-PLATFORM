# Phase 01: Foundation

## Goal

نخلّي الأساس شغال فعليًا: قواعد git محسومة، الـmonorepo نظيف، الـgates (lint/typecheck) بتشتغل، Postgres المحلي والـmigration والـseed شغالين، والـbackend بيقلع. من غير المرحلة دي كل مرحلة تانية هتشتغل على أساس مش متأكد منه.

## Exit criteria

- [x] قرارات الأساس مسجّلة في `docs/12-project-management/PROJECT_DECISIONS.md` برقم `DEC-` جديد (ملغي، مش معدَّل).
- [x] هدف الـmerge (main) محسوم ومسجَّل، وملفات `DEFINITION_OF_DONE.md` و`08-commit-pr.md` محدّسة بإشارة للقرار الجديد (من غير حذف محتوى).
- [x] مفيش ملف بايب أو placeholder غلط في المستودع (`t.txt`، `apps/package.json` المكرر، `{logging,transform}.interceptor.ts`).
- [x] عدد التطبيقات وأسمائها محسوم ومكتوب في `docs/PROGRESS.md`.
- [x] `bun run lint` و`bun run typecheck` بينجحوا على مستوى الـroot.
- [x] Husky يشغّل `lint-staged` قبل commit وcommitlint يتحقق من Conventional Commits عند commit-msg.
- [x] `bun run db:migrate --name init_full_schema` بينجح (مسار `prisma/migrations/` مش فاضي).
- [x] الـsmoke seed بيتنفّذ من `docs/02-database/SEEDS.md` من غير ما يلمس قاعدة بيانات حقيقية.
- [x] الـbackend بيقلع و`/health` بيرد وSwagger ظاهر.
- [x] عدد الـmodels الحقيقي مكتوب (مو `56` اللي في نص الـcommit).
- [x] `docs/PROGRESS.md` هو مصدر التقدم الوحيد، والملفين القدام عليهما pointer.

## Sub-phases

| Sub-phase                             | عنايته                                                    |
| ------------------------------------- | --------------------------------------------------------- |
| `sub-01-repo-and-git-rules`           | حسم git: الجذر، الـmerge target، مسار المشروع             |
| `sub-02-workspaces-and-apps`          | حسم الـorchestration وعدد التطبيقات وتنظيف الملفات البايب |
| `sub-03-code-quality-gates`           | التأكد إن lint / typecheck / husky شغالين فعلاً           |
| `sub-04-database-and-backend-running` | Postgres 18 محلي → migration → seed → backend يقلع        |
| `sub-05-docs-and-progress`            | مصادر التقدم تبقى واحدة                                   |

## Task index (title — depends on)

### sub-01-repo-and-git-rules

- Task 01: تسجيل قرارات الأساس — none
- Task 02: حسم هدف الـmerge (main مقابل develop) — `sub-01/task-01`
- Task 03: حسم مسار المشروع (DEC-001 غير منفَّذ) — `sub-01/task-01`

### sub-02-workspaces-and-apps

- Task 01: حسم Bun workspaces مقابل Turborepo — `../sub-01-repo-and-git-rules/task-01-record-foundation-decisions.md`
- Task 02: حسم عدد التطبيقات وأسمائها ومصير المجلدات الفاضية — `../sub-01-repo-and-git-rules/task-01-record-foundation-decisions.md`
- Task 03: حسم إعداد TypeScript (حزمتين TypeScript في نفس الـpackage.json) — `sub-02/task-01`
- Task 04: تنظيف الملفات البايب والـplaceholders — `sub-02/task-02`
- Task 05: عمل scaffold لتطبيق `apps/controller` — `sub-02/task-02` _(أُضيفت بعد الموافقة على الشجرة: أول UI في `phase-02` محتاج تطبيق موجود)_

### sub-03-code-quality-gates

- Task 01: تشغيل ESLint وPrettier على مستوى الـroot — `../sub-02-workspaces-and-apps/task-04-clean-placeholder-and-broken-files.md`
- Task 02: تشغيل typecheck على كل الـworkspaces — `sub-03/task-01`
- Task 03: التأكد من husky وcommitlint — `sub-03/task-01`

### sub-04-database-and-backend-running

- Task 01: تشغيل PostgreSQL 18 المحلي للتطوير — `../sub-01-repo-and-git-rules/task-03-project-folder-path.md`
- Task 02: عمل أول migration حقيقي — `sub-04/task-01`
- Task 03: تشغيل الـsmoke seed — `sub-04/task-02`
- Task 04: إقلاع الـbackend مع /health وSwagger — `sub-04/task-02`
- Task 05: حسم عدد الـmodels الحقيقي والموديلات الناقصة — `sub-04/task-02`

### sub-05-docs-and-progress

- Task 01: pointer من `PROJECT_PROGRESS.md` و`EXECUTION-TRACKER.md` لـ`docs/PROGRESS.md` — `../sub-01-repo-and-git-rules/task-02-branch-and-merge-target.md`
- Task 02: تحديث الحقائق القديمة في `PROJECT_AUDIT.md` و`EXISTING_FEATURES.md` و`MASTER-PLAN.md` — `sub-05/task-01`
