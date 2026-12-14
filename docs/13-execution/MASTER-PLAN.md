# MASTER PLAN — من إنشاء المستودع حتى النشر

> **التاريخ**: 2026-12-01
> **النطاق**: كل شيء محلي (localhost) ومجاني. لا خدمات مدفوعة في أي مرحلة.
> **الواقع الحالي على القرص**: `Assets/`, `Church websites.docx`, `Stitch Designs/`, `docs/` — **لا كود، لا `.git`، لا حزم مثبتة**.

---

## 1. الصورة الكاملة

```mermaid
graph TD
    subgraph T[مرحلة التأسيس — مرة واحدة]
        P00[P00: تجهيز الجهاز<br/>Bun · Docker Desktop · Git · VS Code]
        P01[P01: إنشاء المستودع<br/>git init + GitHub + .gitignore]
        P02[P02: هيكل الـ Monorepo<br/>apps · packages · backend + turbo]
        P03[P03: قواعد الكود<br/>TS strict · ESLint · Prettier · Husky]
        P04[P04: Docker — Postgres + Redis]
        P05[P05: Prisma — schema كامل + migration + seed]
        P06[P06: NestJS scaffold + Swagger]
        P07[P07: رؤية الـ APIs<br/>Swagger UI · Scalar · Postman]
        P08[P08: Next.js Controller scaffold<br/>+ RTL + Theming + Design tokens]
        P09[P09: ربط Frontend ↔ Backend<br/>api-client + types + end-to-end hello]
        P10[P10: تطبيقات scaffold للباقي<br/>liturgy · synaxarion · deacons]
        P00-->P01-->P02-->P03-->P04-->P05-->P06-->P07-->P08-->P09-->P10
    end

    subgraph M[مرحلة الميزات — 36 ميزة بالتبويب المغلق]
        SH[Shared 1-6<br/>coptic-calendar · auth · utilities<br/>theming · ui · api-client]
        C0[Controller L0 7-10<br/>academic-years · settings<br/>activity-logs · users-roles]
        C1[Controller L1 11-13<br/>members · classes · events]
        C2[Controller L2 14-15<br/>attendance · exams]
        C3[Controller L3 16-19<br/>grades · results · correction<br/>missing-students]
        C4[Controller L4 20-23<br/>notifications · calendar<br/>import-export · reports]
        L[Liturgy 24-28<br/>content · offline · presentation<br/>multi-screen · remote]
        S[Synaxarion 29-33<br/>calendar · daily · search<br/>saints · converter]
        D[Deacons 34-36<br/>CMS · multi-lang · public pages]
        SH-->C0-->C1-->C2-->C3-->C4
        SH-->L
        SH-->S
        SH-->D
    end

    subgraph Q[مرحلة الجودة]
        Q1[اختبارات تكامل شاملة]
        Q2[مراجعة أمنية]
        Q3[تحسين أداء]
        Q1-->Q2-->Q3
    end

    subgraph R[النشر — مجاني/محلي]
        R1[محلي: Docker Compose على جهازك]
        R2[VPS مجاني/رخيص + Docker + Nginx + Let's Encrypt]
        R3[Backup مجدول + استرجاع مُختبَر]
        R1-->R2-->R3
    end

    P10-->SH
    C4-->Q1
    L-->Q1
    S-->Q1
    D-->Q1
    Q3-->R1
```

---

## 2. المسار الحرج

```
Bun+Docker → git → monorepo → Postgres → Prisma schema → NestJS+Swagger
→ auth → members → events → attendance → grades → results → reports
```

أي تأخير في `Prisma schema` أو `auth` يتضاعف على 36 ميزة. لذلك:
- **P05 (قاعدة البيانات) لا يُعلَّم مكتملًا حتى تُراجع كل العلاقات يدويًا.**
- **الميزة 02 (Authentication) هي بوابة كل شيء** — لا ميزة بعدها تبدأ قبل اعتمادها.

---

## 3. مراحل التأسيس — التفاصيل في `foundation/`

| المرحلة | الملف | المخرج الملموس | بوابة الإنهاء |
|---|---|---|---|
| P00 | `P00-environment.md` | Bun + Docker Desktop + Git + VS Code مثبتة ومُتحقَّق منها | `bun --version` · `docker compose version` ينجحان |
| P01 | `P01-repository.md` | مستودع Git محلي + GitHub خاص + `.gitignore` + frعان `main`/`develop` | أول commit موجود، `git log` يُظهره |
| P02 | `P02-monorepo.md` | `apps/` `packages/` `backend/` + `package.json` workspaces + `turbo.json` + `tsconfig.base.json` | `bun install` ينجح و`bun run dev` لا يكسر |
| P03 | `P03-code-standards.md` | TS strict + ESLint + Prettier + Husky + commitlint | commit بكلمة خاطئة يُرفض فعليًا |
| P04 | `P04-docker-database.md` | Postgres 15 + Redis 7 في حاويات تشتغل | `docker compose ps` healthy، اتصال psql ناجح |
| P05 | `P05-database-schema.md` | `schema.prisma` كامل (38+ نموذج) + أول migration + seed | `migrate dev` ينجح، `db:studio` يُظهر البيانات |
| P06 | `P06-nestjs-scaffold.md` | NestJS يعمل على :3001 مع health + Swagger | `http://localhost:3001/api/docs` يفتح |
| P07 | `P07-api-viewer.md` | Swagger + Scalar + **Postman collection** مستورَدة | كل endpoint قابل للتنفيذ من Postman |
| P08 | `P08-nextjs-scaffold.md` | `apps/controller` يعمل على :3000 مع RTL + Dark/Light + tokens من Stitch | الصفحة تُفتح بالعربي RTL وفي الوضعين |
| P09 | `P09-frontend-backend-link.md` | `@church/api-client` + types مولّدة من OpenAPI + أول request حقيقي | Controller يعرض بيانات من Postgres عبر الـ API |
| P10 | `P10-other-apps-scaffold.md` | liturgy :3003 · synaxarion :3004 · deacons :3002 تعمل فارغة | الأربعة تعمل معًا بـ `bun run dev` |

**التقدير الواقعي للتأسيس لمطور واحد بدوام جزئي منتظم: 3–4 أسابيع.** هذا ليس إبطاءً — التأسيس غير المستقر هو ما يجعل الميزات لاحقًا تُعاد من الصفر.

---

## 4. ترتيب الميزات (36)

التتابع مأخوذ من `docs/04-features/FEATURE_DEPENDENCY_MAP.md` مع تعديل واحد: `activity-logs` مقدّمة للمجموعة L0 لأنها تُبنى كـ Interceptor وتخدم كل الميزات بعدها.

| # | المعرّف | الميزة | التطبيق | الفرع |
|---|---|---|---|---|
| 1 | `coptic-calendar` | خوارزمية التقويم القبطي | shared | `feat/shared-coptic-calendar` |
| 2 | `authentication` | المصادقة + RBAC | shared | `feat/shared-authentication` |
| 3 | `utilities` | الأدوات المشتركة | shared | `feat/shared-utilities` |
| 4 | `liturgical-theming` | الثيم الطقسي | shared | `feat/shared-liturgical-theming` |
| 5 | `ui-components` | مكتبة المكونات | shared | `feat/shared-ui-components` |
| 6 | `api-client` | عميل الـ API | shared | `feat/shared-api-client` |
| 7 | `academic-years` | السنوات والفترات الدراسية | controller | `feat/controller-academic-years` |
| 8 | `settings` | الإعدادات | controller | `feat/controller-settings` |
| 9 | `activity-logs` | سجل النشاط | controller | `feat/controller-activity-logs` |
| 10 | `users-roles` | إدارة المستخدمين والأدوار | controller | `feat/controller-users-roles` |
| 11 | `members` | إدارة الأعضاء والأسر | controller | `feat/controller-members` |
| 12 | `classes` | الفصول | controller | `feat/controller-classes` |
| 13 | `events` | الفعاليات | controller | `feat/controller-events` |
| 14 | `attendance` | الحضور (Kiosk+QR) | controller | `feat/controller-attendance` |
| 15 | `exams` | الامتحانات والمواد | controller | `feat/controller-exams` |
| 16 | `grades` | الدرجات | controller | `feat/controller-grades` |
| 17 | `results` | النتائج | controller | `feat/controller-results` |
| 18 | `results-correction` | تصحيح النتائج | controller | `feat/controller-results-correction` |
| 19 | `missing-students` | الطلاب الغائبون | controller | `feat/controller-missing-students` |
| 20 | `notifications` | الإشعارات | controller | `feat/controller-notifications` |
| 21 | `calendar` | التقويم | controller | `feat/controller-calendar` |
| 22 | `import-export` | الاستيراد والتصدير | controller | `feat/controller-import-export` |
| 23 | `reports` | التقارير | controller | `feat/controller-reports` |
| 24 | `liturgy-content-management` | محتوى الليتورجيا | liturgy | `feat/liturgy-content-management` |
| 25 | `liturgy-offline-sync` | التزامن دون اتصال | liturgy | `feat/liturgy-offline-sync` |
| 26 | `liturgy-presentation-mode` | وضع العرض | liturgy | `feat/liturgy-presentation-mode` |
| 27 | `liturgy-multi-screen` | تعدد الشاشات | liturgy | `feat/liturgy-multi-screen` |
| 28 | `liturgy-remote-control` | التحكم عن بُعد | liturgy | `feat/liturgy-remote-control` |
| 29 | `synaxarion-coptic-calendar` | تقويم السينكسار | synaxarion | `feat/synaxarion-coptic-calendar` |
| 30 | `synaxarion-daily-readings` | قراءات اليوم | synaxarion | `feat/synaxarion-daily-readings` |
| 31 | `synaxarion-advanced-search` | البحث المتقدم | synaxarion | `feat/synaxarion-advanced-search` |
| 32 | `synaxarion-saint-profiles` | ملفات القديسين | synaxarion | `feat/synaxarion-saint-profiles` |
| 33 | `synaxarion-date-converter` | محوّل التواريخ | synaxarion | `feat/synaxarion-date-converter` |
| 34 | `deacons-cms` | نظام محتوى موقع الشمامسة | deacons | `feat/deacons-cms` |
| 35 | `deacons-multi-lang` | عربي/إنجليزي | deacons | `feat/deacons-multi-lang` |
| 36 | `deacons-public-pages` | الصفحات العامة | deacons | `feat/deacons-public-pages` |

**فرص التوازي الحقيقية** (لمطور واحد، تعمل كأخذ راحة من سلسلة طويلة):
- 3 (`utilities`) بالتوازي مع 2
- 24 (`liturgy-content-management`) بعد Shared قبل Controller L2
- 29 (`synaxarion-coptic-calendar`) مباشرة بعد 1
- 35 (`deacons-multi-lang`) بعد 5

**لا توازي** بين ميزتين تعتمد إحداهما على الأخرى — التوازي مع مطور واحد يعني تبديل سياق متكرر وهو أبطأ عادةً.

---

## 5. دورة حياة كل ميزة (التبويبات المغلقة)

```
01-branch   →  02-database  →  03-db-test  →  04-api  →  05-api-test
                                                              ↓
        08-commit-pr  ←  07-ui-test  ←  06-ui  ←──────────────┘
```

**القاعدة الصارمة**: لا تنتقل لتبويب قبل اجتياز السابق باختباره.
السبب: قاعدة بيانات خاطئة تظهر أعراضها بعد 3 أسابيع في واجهة مبنية عليها.

| التبويب | المخرج | الاختبار الذي يُغلقه |
|---|---|---|
| 01 | فرع | — |
| 02 | `schema.prisma` + migration | `bunx prisma validate` |
| 03 | اختبارات DB خضراء | Vitest على constraints/relations |
| 04 | NestJS module | Swagger يعرض كل endpoint |
| 05 | اختبارات API خضراء | supertest + Postman لكل حالة خطأ |
| 06 | الصفحة تعمل | مطابقة `screen.png` |
| 07 | E2E + checklist يدوي | قائمة RTL/Dark/Mobile/Reachability |
| 08 | PR مدموج | `DEFINITION_OF_DONE.md` |

---

## 6. النشر — كلها مجانية أو محلية

| المرحلة | البيئة | الأداة | التكلفة |
|---|---|---|---|
| تطوير | جهازك | Docker Compose + Bun | 0 |
| مراجعة داخلية | جهازك، compose profile `demo` | Docker Compose | 0 |
| نشر حقيقي صغير | VPS (Hetzner/Oracle Free/Railway مجاني) | Docker + Nginx + Let's Encrypt | 0–4$/شهر |
| قاعدة بيانات | حاوية Postgres + `pg_dump` مجدول | cron / GitHub Actions | 0 |
| مراقبة | Uptime Kuma (self-hosted) | Docker | 0 |
| تتبّع أخطاء | Sentry free tier (اختياري) | — | 0 |

**`docs/08-devops/DEPLOYMENT.md` الحالي يفترض بنية إنتاج ثقيلة (Blue-Green، Route53، Prometheus) غير مناسبة لمشروع محلي.** الخطة العملية للنشر المحلي في `docs/13-execution/foundation/P11-deployment.md`.

---

## 7. المراجع العليا التي تُبنى عليها هذه الخطة

| الحاجة | اذهب إلى |
|---|---|
| الهيكل المطلوب | `docs/01-architecture/PROJECT_STRUCTURE.md` |
| المعمارية العامة | `docs/01-architecture/SYSTEM_ARCHITECTURE.md` |
| قواعد العمل لكل ميزة | `docs/04-features/BUSINESS_RULES.md` |
| النماذج | `docs/02-database/DATABASE_SCHEMA.md` (38 نموذجًا Prisma فعليًا) |
| العلاقات و ERD | `docs/02-database/RELATIONSHIPS.md` · `ERD.md` |
| سياسات الترحيل و الـ seed | `docs/02-database/DATABASE_MIGRATIONS.md` |
| الأسماء والـ commits | `docs/08-devops/COMMIT_CONVENTIONS.md` · `BRANCH_STRATEGY.md` |
| أوامر Docker | `docs/08-devops/DOCKER_COMMANDS.md` · `DOCKER_GUIDE.md` |
| متغيرات البيئة | `docs/08-devops/ENVIRONMENT_VARIABLES.md` |
| الهوية التصميمية | `docs/05-design-system/DESIGN_SYSTEM.md` · `STITCH_PROMPTS/GLOBAL_DESIGN_PROMPT.md` |
| RTL/LTR | `docs/05-design-system/RTL_LTR.md` |
| إمكانية الوصول | `docs/05-design-system/ACCESSIBILITY.md` |
