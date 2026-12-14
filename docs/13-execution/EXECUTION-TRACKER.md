# EXECUTION TRACKER — حالة التنفيذ اليومية

> **حدّث هذا الملف كل جلسة عمل.** هو المرجع الوحيد لمعرفة أين وصلت.
> **التاريخ**: 2026-12-01 (بداية)
> **Progress is tracked in [`docs/PROGRESS.md`](../../PROGRESS.md). This file is kept as history.**

---

## مراحل التأسيس (P00–P11)

| المرحلة | الملف | الحالة | تاريخ البدء | تاريخ الإنهاء | ملاحظات |
|---|---|---|---|---|---|
| P00 | Environment | ⬜ | | | |
| P01 | Repository | ⬜ | | | |
| P02 | Monorepo | ⬜ | | | |
| P03 | Code Standards | ⬜ | | | |
| P04 | قاعدة البيانات (Redis حاوية + PostgreSQL 18 محلي) | ⬜ | 2026-12-01 | | Redis يعمل ✅. Migration محظور حتى تنفيذ `LOCAL_POSTGRES_SETUP.md` §§3–6 على PG18 المحلي — DEC-024 |
| P05 | Database Schema | ⬜ | | | **أهم مرحلة** |
| P06 | NestJS Scaffold | ⬜ | | | |
| P07 | API Viewer | ⬜ | | | |
| P08 | Next.js Controller | ⬜ | | | |
| P09 | Frontend↔Backend | ⬜ | | | |
| P10 | Other Apps | ⬜ | | | |
| P11 | Deployment | ⬜ | | | |

---

## الميزات (36) — بالترتيب من `MASTER-PLAN.md`

| # | الميزة | الفرع | التبويبات (01–08) | الحالة | اختبار DB | اختبار API | اختبار UI | PR |
|---|---|---|---|---|---|---|---|---|
| 1 | `coptic-calendar` | `feat/shared-coptic-calendar` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 2 | `authentication` | `feat/shared-authentication` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 3 | `utilities` | `feat/shared-utilities` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 4 | `liturgical-theming` | `feat/shared-liturgical-theming` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 5 | `ui-components` | `feat/shared-ui-components` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 6 | `api-client` | `feat/shared-api-client` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 7 | `academic-years` | `feat/controller-academic-years` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 8 | `settings` | `feat/controller-settings` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 9 | `activity-logs` | `feat/controller-activity-logs` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 10 | `users-roles` | `feat/controller-users-roles` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 11 | `members` | `feat/controller-members` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 12 | `classes` | `feat/controller-classes` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 13 | `events` | `feat/controller-events` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 14 | `attendance` | `feat/controller-attendance` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 15 | `exams` | `feat/controller-exams` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 16 | `grades` | `feat/controller-grades` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 17 | `results` | `feat/controller-results` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 18 | `results-correction` | `feat/controller-results-correction` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 19 | `missing-students` | `feat/controller-missing-students` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 20 | `notifications` | `feat/controller-notifications` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 21 | `calendar` | `feat/controller-calendar` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 22 | `import-export` | `feat/controller-import-export` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 23 | `reports` | `feat/controller-reports` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 24 | `liturgy-content-management` | `feat/liturgy-content-management` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 25 | `liturgy-offline-sync` | `feat/liturgy-offline-sync` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 26 | `liturgy-presentation-mode` | `feat/liturgy-presentation-mode` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 27 | `liturgy-multi-screen` | `feat/liturgy-multi-screen` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 28 | `liturgy-remote-control` | `feat/liturgy-remote-control` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 29 | `synaxarion-coptic-calendar` | `feat/synaxarion-coptic-calendar` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 30 | `synaxarion-daily-readings` | `feat/synaxarion-daily-readings` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 31 | `synaxarion-advanced-search` | `feat/synaxarion-advanced-search` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 32 | `synaxarion-saint-profiles` | `feat/synaxarion-saint-profiles` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 33 | `synaxarion-date-converter` | `feat/synaxarion-date-converter` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 34 | `deacons-cms` | `feat/deacons-cms` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 35 | `deacons-multi-lang` | `feat/deacons-multi-lang` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |
| 36 | `deacons-public-pages` | `feat/deacons-public-pages` | ⬜⬜⬜⬜⬜⬜⬜⬜ | | | | | |

### ترميز التبويبات
- **01** = branch created
- **02** = database (schema + migration + seed)
- **03** = db-test (constraints, relations, indexes)
- **04** = api (NestJS module + endpoints)
- **05** = api-test (Swagger/Postman + integration tests)
- **06** = ui (from Stitch design)
- **07** = ui-test (E2E + manual checklist)
- **08** = commit + PR merged

---

## قرارات مسجلة (من `PROJECT_DECISIONS.md`)

| ID | القرار | التاريخ | 상태 |
|---|---|---|---|
| DEC-001 | رename folder to `church-management-platform` (no spaces) | | ⬜ |
| DEC-002 | Soft delete pattern: `deletedAt` + `isArchived`, no Cascade on historical | | ⬜ |
| DEC-003 | `FamilyMember` not `MemberFamily` | | ⬜ |
| DEC-004 | `MissingTaskAssignee` not `MissingAssignee` | | ⬜ |
| DEC-005 | bcrypt only, no argon2 | | ⬜ |
| DEC-006 | ky only, no axios | | ⬜ |
| DEC-007 | `@kbwood/world-calendars` for Coptic, not `coptic-calendar` | | ⬜ |
| DEC-008 | `react-screen-wake-lock` not `wake-lock` | | ⬜ |
| DEC-009 | Tailwind v4 CSS-first, no tailwind.config.js, no v3 plugins | | ⬜ |
| DEC-010 | Postgres FTS for Synaxarion search, no external search lib | | ⬜ |
| DEC-011 | `egyptian-nationalid` for National ID validation, not `egyptian-national-id` | 2026-12-01 | ⬜ |
| DEC-012 | No `media-session` package — native `navigator.mediaSession` | 2026-12-01 | ⬜ |
| DEC-013 | Turborepo v2 `tasks`, not `pipeline` | 2026-12-01 | ⬜ |
| DEC-014 | Bruno as primary API client, Swagger for generation | 2026-12-01 | ⬜ |
| DEC-015 | DB tests on a separate Postgres container with `tmpfs` (no mock) | 2026-12-01 | ⬜ |
| DEC-016 | Graduated coverage gates: backend unit 80%, integration 70%, frontend 70% | 2026-12-01 | ⬜ |
| DEC-017 | CSP via middleware — `unsafe-inline` for styles only, nonce for scripts | 2026-12-01 | ⬜ |
| DEC-018 | Demo seed guarded by `NODE_ENV === 'development'` | 2026-12-01 | ⬜ |
| DEC-024 | Development DB = local PostgreSQL 18 (not a container); redis-only dev compose | 2026-12-03 | ✅ |
| DEC-025 | PostgreSQL **18** unified across dev/test/staging/production (replaces 15) | 2026-12-03 | ✅ |
| DEC-026 | Postgres container reserved for tests only — `docker-compose.test.yml`, `127.0.0.1:5433` | 2026-12-03 | ✅ |
| DEC-027 | Single seed reference: `docs/02-database/SEEDS.md` (12 files, `seeds/index.ts`) | 2026-12-04 | ✅ |

---

## جلسة العمل الحالية

**التاريخ**: 2026-12-03
**المرحلة/الميزة الحالية**: P04 — قاعدة بيانات التطوير
**ما تم إنجازه**:
- تشخيص كامل لخطأ `P1000`: المنفذ `5432` owned by PostgreSQL 18 المثبّت على الجهاز، لا حاوية Docker. التشخيص موثّق في `DEC-024`.
- قرار معماري: التطوير على PostgreSQL 18 المحلي (`DEC-024`)، توحيد النسخ على 18 لكل البيئات (`DEC-025`)، حاوية PostgreSQL للاختبارات فقط (`DEC-026`).
- `docker/docker-compose.yml` أصبح Redis فقط. أُنشئ `docker/docker-compose.test.yml` (postgres:18-alpine, tmpfs, `127.0.0.1:5433`).
- تحديث 18 مرجعًا من `postgres:15` إلى `postgres:18` في 12 ملف توثيق.
- دليل جديد كامل: `docs/08-devops/LOCAL_POSTGRES_SETUP.md`.
- `docker/postgres/backup/backup.sh` أُعيدت كتابته للنسخة المحلية مع فحص إلزامي لملف النسخ.
**العوائق**: `bun run db:migrate` لا يعمل بعد — لأن الدور `church_user` وقاعدة `church_db` والامتدادات لم تُنشأ بعد داخل PostgreSQL 18 المحلي. هذا تنفيذ يدوي مطلوب منك (لا أستطيع الوصول إلى خدمة Windows من هنا).
**الخطوة التالية**: تنفيذ `docs/08-devops/LOCAL_POSTGRES_SETUP.md` §§2–6 ثم `bun run db:migrate --name init_full_schema`، ثم إغلاق بوابة P04 والانتقال إلى P05.

---

*حدّث هذا الملف في بداية ونهاية كل جلسة.*