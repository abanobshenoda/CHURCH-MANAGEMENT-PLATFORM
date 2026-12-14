# PROJECT PROGRESS — تتبع تقدم المشروع

> **محدّث تلقائيًا من `EXECUTION-TRACKER.md`** — لا تحرر يدويًا إلا للمراحل العليا.
> **Progress is tracked in [`docs/PROGRESS.md`](../../PROGRESS.md). This file is kept as history.**

---

## نظرة عامة

| الفئة | الإجمالي | مكتمل | قيد التنفيذ | معلق | محظور |
|---|---|---|---|---|---|
| مراحل التأسيس (P00–P11) | 12 | 3 (P00–P02) | 2 (P03 جزئي، P04) | 7 (P05–P11) | 0 |
| الميزات (36) | 36 | 0 | 0 | 36 | 0 |
| **المجموع** | **48** | **3** | **2** | **43** | **0** |

> محظور التقدّم إلى P05 قبل نجاح migration الأول على PostgreSQL 18 المحلي — `LOCAL_POSTGRES_SETUP.md`.

---

## المراحل الحالية

**المرحلة الحالية**: التأسيس (P00–P11) — منفّذة جزئيًا. P04 هي نقطة التوقف الحالية.
**الميزة الحالية**: —
**الفرع الحالي**: `main` (لا `develop` — انظر ملاحظة الفروع أدناه)

### حالة التأسيس الفعلية (من فحص المستودع، لا من الخطة)

| المرحلة | الحالة | الدليل على القرص |
|---|---|---|
| P00 Environment | ✅ غالبًا مكتمل | Bun 1.4.5، Node works، `node_modules` مثبّت |
| P01 Repository | ✅ مكتمل | git init، remote `github.com/abanobshenoda/CHURCH-MANAGEMENT-PLATFORM`، `main` + `develop` مدفوعان |
| P02 Monorepo | ✅ مكتمل | `apps/{controller,deacons-website,liturgy-presentation,synaxarion-website}`، `packages/{api-client,api-types,liturgical-theming,ui-components,utilities}`، `turbo.json` بصيغة v2 (`tasks`) حسب DEC-013، `tsconfig.base.json` مع `@church/*` paths |
| P03 Code Standards | 🟨 جزئي | `eslint.config.js`، Prettier، `lint-staged`، husky + `pre-commit → bunx lint-staged`. **ناقص**: `@commitlint/cli` مثبّت لكن **لا يوجد ملف `commitlint.config.js` ولا hook `commit-msg`** — أي أن قواعد Commit لا تُطبّق فعليًا رغم أنها مكتوبة في `COMMIT_CONVENTIONS.md` |
| P04 قاعدة البيانات | 🟦 قيد التنفيذ | Redis حاوية تعمل `healthy`. PostgreSQL: **تحوّل معماري — DEC-024** (محلي 18 بدل الحاوية). migration الأول لم ينجح بعد |
| P05–P11 | ⬜ لم تبدأ | `prisma/migrations/` فارغ، `apps/*` مجلدات فارغة، `backend/nestjs-api` فيه prisma فقط |

### ملاحظة على الفروع

`PROJECT_PROGRESS.md` كان يقول «الفرع الحالي: `develop`» لكن المستودع على `main` والـ commits الأربعة كلها على `main`. قبل بدء التطوير الجدي يجب حسم أي الفرع هو الافتراضي وأيها للتطوير، تطبيقًا لـ `BRANCH_STRATEGY.md` — وإلا ستدخل الميزات مباشرة إلى `main`.

---

## إنجازات 2026-12-03

- **حُلّ لغز `P1000` بالكامل**: `C:\Program Files\PostgreSQL\18` على الجهاز يستولي على `5432`، فحاوية Docker لم تستطع نشره. التشخيص موثّق في `DEC-024`.
- ثلاثة قرارات معمارية مسجّلة: `DEC-024` (تطوير على PostgreSQL 18 محلي)، `DEC-025` (توحيد النسخ على 18 في كل البيئات، إلغاءً لكل `postgres:15`)، `DEC-026` (حاوية PostgreSQL للاختبارات فقط على `127.0.0.1:5433`).
- `main-app/docker/docker-compose.yml` أصبح **Redis فقط**. أُنشئ `main-app/docker/docker-compose.test.yml`.
- تحديث 18 مرجعًا من `postgres:15` إلى `postgres:18` في 12 ملف توثيق. لا مرجع 15 متبقٍ خارج سجل القرارات.
- دليل جديد: `docs/08-devops/LOCAL_POSTGRES_SETUP.md`. `DOCKER_GUIDE.md` و `ENVIRONMENT_VARIABLES.md` حُمِلا بتنبيه يمنع إعادة نفس الخطأ.
- `docker/postgres/backup/backup.sh` أُعيدت كتابته: نسخة محلية عبر `pg_dump.exe` + قراءة كلمة السر من `.env` + **فشل صريح** عند ملف فارغ (بدل النجاح الصامت الذي خدعنا سابقًا).

---

## مخطط الأسابيع القادمة (تقريبي)

| الأسبوع | التركيز | المخرج المتوقع |
|---|---|---|
| 1 | P00–P04 | بيئة + Git + Monorepo + Docker DB + Code Standards |
| 2 | P05 | Schema كامل + Migration + Seed (أهم أسبوع) |
| 3 | P06–P09 | NestJS + Swagger + Next.js Controller + ربط حقيقي |
| 4 | P10–P11 | التطبيقات الثلاثة + نشر مجاني |
| 5 | Feature #1 | `coptic-calendar` (shared) |
| 6 | Feature #2 | `authentication` (shared) — بوابة كل شيء |
| 7–8 | Features #3–6 | `utilities` `theming` `ui-components` `api-client` |
| 9–12 | Features #7–23 | Controller L0–L4 (17 ميزة) |
| 13–15 | Features #24–28 | Liturgy (5 ميزات) |
| 16–17 | Features #29–33 | Synaxarion (5 ميزات) |
| 18–19 | Features #34–36 | Deacons (3 ميزات) |
| 20 | Quality | اختبارات شاملة + أمان + أداء + توثيق نهائي |

> هذا تقديري لمطور واحد بدوام جزئي منتظم (15–20 ساعة/أسبوع). بدوام كامل يمكن ضغط النصف الأول لـ 2–3 أسابيع.

---

## المخاطر المفتوحة

| المخاطر | المستوى | التخفيف |
|---|---|---|
| Migration الأول لم يُنفَّذ — الـ schema (38 نموذجًا + 11 enum) لم يُختبر على قاعدة حقيقية إطلاقًا | 🔴 Critical | نفّذ `LOCAL_POSTGRES_SETUP.md` §§3–6 ثم `bun run db:migrate --name init_full_schema` قبل أي ميزة |
| بيئة التطوير لم تعد حاوية → غير قابلة للتكرار لمطور جديد | 🟡 High | `LOCAL_POSTGRES_SETUP.md` إلزامي لأي جهاز جديد؛ حاوية الاختبارات تحفظ التوحيد على 18 |
| فجوة نسخة PostgreSQL (التطوير 18 مقابل 15 في الإنتاج) | ✅ أُغلقت | `DEC-025` وحّد الجميع على 18. راقب توفر PG18 عند اختيار مزوّد الاستضافة |
| قاعدة البيانات غير مستكملة (18 نموذج ناقص) | 🔴 Critical | P05 مخصص بالكامل لهذا — لا تستعجل |
| تضارب أسماء النماذج (FamilyMember, MissingTaskAssignee) | 🔴 Critical | محسوم في DEC-003, DEC-004 — **لم يُطبَّق بعد**: `models/missingAssignee.prisma` ما زال بالاسم القديم |
| لا تصميم Stitch لتطبيق Deacons | 🟡 High | توليد من prompts الموجودة قبل ميزة #34 |
| 14 ميزة بوثائق stub | 🟡 High | توسيع OVERVIEW.md قبل التنفيذ (انظر README.md §تحذيرات) |
| اختبارات معدومة — CI سيفشل | 🟡 High | `TESTING_STRATEGY.md` مكتوب — طبق في P03/P09 |
| Commit conventions غير مطبّقة: لا `commitlint.config.js` ولا hook `commit-msg` رغم تثبيت `@commitlint/cli` | 🟡 Medium | أضف الملف والـ hook في P03، وإلا القواعد حبر على ورق |
| **تعارض ترقيم القرارات**: جدولان مستقلان `DEC-001…` بمعنى مختلف (`SYSTEM_ARCHITECTURE.md` §16 مقابل `PROJECT_DECISIONS.md`) — `DEC-017` يعني التقويم القبطي في الأول و CSP في الثاني، و6 ملفات ميزات تشير إليه | 🔴 Critical | حسم قبل P05. التفاصيل والخيار الموصى به (`ADR-` لجدول المعمارية) في مقدمة `PROJECT_DECISIONS.md`. أي قرار جديد يبدأ من **DEC-027** |
| **خوارزمية التقويم القبطي في `DATABASE_MIGRATIONS.md` §5.4 خاطئة** — أعطت 11 سبتمبر 2025 = 1740/3/11 بدل 1742/1/1، والخطأ تراكمي | 🔴 Critical | استُبدلت تحذيرًا صريحًا في المكان، والمرجع الصحيح `SEEDS.md §7` = `@kbwood/world-calendars` (DEC-007). الأخطر: بحث السينكسار وتذكارات الأعياد ستُظهر تواريخ خاطئة بعد سنوات |
| **تعارض قائمة ملفات الـ seed** بين `DATABASE_MIGRATIONS.md` §5.2 و `P05` §5 — إحداها يفتقد السنة الدراسية والأعياد، والأخرى تفتقد المستخدم | ✅ أُغلقت | `docs/02-database/SEEDS.md` مرجع وحيد (DEC-027)، والملفان أصبحا pointer إليه |
| `bun run db:seed` غير موصول (لا `prisma.seed` في `package.json` ولا في `prisma.config.ts`) | 🟡 Medium | `SEEDS.md §8` يعرض الخيارين. بلا تعديل بطلبك — يلزم قبل P05 |
| العمل على `main` لا `develop` رغم وجود `develop` مرفوع | 🟡 Medium | احسم الفروع قبل ميزة #1 — راجع `BRANCH_STRATEGY.md` |
| بقايا أحجام Docker من مشاريع سابقة على الجهاز | 🟢 Low | جلسة تنظيف مقصودة بعد نجاح migration — `LOCAL_POSTGRES_SETUP.md §9` |
| Tailwind v4 + الإضافات v3 | 🟡 Medium | DEC-009 محسوم — لا تثبّت الإضافات الثلاث |

---

## قرارات معلقة (تحتاج حسم قبل P05)

- [ ] DEC-001: إعادة تسمية المجلد (مسافات) — **لم يُنفَّذ**: المسار ما زال `D:\websites\CHURCH MANAGEMENT PLATFORM`
- [ ] DEC-003: FamilyMember final — **منطبق**: `models/familyMember.prisma`
- [ ] DEC-004: MissingTaskAssignee final — **غير منطبق**: `models/missingAssignee.prisma` ما زال `model MissingAssignee` ويُشار إليه في `missingTask.prisma` و `user.prisma`، والجدول `@@map("missing_assignees")`. التكلفة صفر الآن لأن الـ migration الأول لم يُنفَّذ.
- [ ] **تعارض ترقيم القرارات** (`DEC-001…` في ملفين بمعنى مختلف) — التفاصيل في مقدمة `PROJECT_DECISIONS.md`. الموصى به: `ADR-` لجدول `SYSTEM_ARCHITECTURE.md` §16
- [ ] **نموذج مواعيد قبطية مفقود**: الوثيقة تستخدم `prisma.copticDateMapping` وهو غير موجود في الـ schema. نضيفه؟ أم نحسب التواريخ ديناميكيًا من `@kbwood/world-calendars`؟ — `SEEDS.md §7.3`
- [ ] اسم الحزمة `backend/nestjs-api/package.json` = `@church/utilities` (مكرر مع `packages/utilities`) — **مسجَّل بلا تعديل بطلبك 2026-12-04**. الصحيح: `@church/nestjs-api`
- [ ] ربط `prisma.seed` ليعمل `bun run db:seed` — **مسجَّل بلا تعديل بطلبك**. Details: `SEEDS.md §8`
- [ ] مراجعة كنسية: DeaconRank، المواسم، الأعياد
- [ ] حسم الفرع الافتراضي: المستودع على `main` والـ commits كلها على `main` رغم وجود `develop`

---

## التالي

1. **الفوري**: تنفيذ `docs/08-devops/LOCAL_POSTGRES_SETUP.md` §§2–6 على PostgreSQL 18 المحلي (إنشاء الدور، القاعدة، الامتدادات) — هذا يدوي ولا يمكن تنفيذه من عندي.
2. `bun run db:migrate --name init_full_schema` ثم إغلاق بوابة P04.
3. `bash docker/postgres/backup/backup.sh` واختبار الاسترجاع مرة واحدة، الآن قبل أي بيانات.
4. حذف `main-app/docker/.env` (بقي من مرحلة التشخيص ولا وظيفة له).
5. إكمال P03: `commitlint.config.js` + hook `commit-msg`.
6. **P05** — أهم مرحلة: حسم النماذج الـ 18 الناقصة، تطبيق DEC-003/DEC-004، ثم تنفيذ الـ 12 ملف seed حسب `docs/02-database/SEEDS.md`.

---

*آخر تحديث*: 2026-12-04 — تشخيص قاعدة البيانات (DEC-024/025/026)، كشف تعارض ترقيم القرارات، وإنشاء `SEEDS.md` مرجعًا وحيدًا (DEC-027)