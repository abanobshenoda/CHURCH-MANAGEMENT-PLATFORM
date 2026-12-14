# PROJECT DECISIONS — سجل القرارات المعمارية

> **القاعدة**: لا تُغيّر قراراً مسجلاً دون مناقشة وتسجيل قرار جديد يلغيه.
> **التنسيق**: DEC-XXX | التاريخ | السياق | الخيارات | القرار | السبب | العواقب

---

## 🔴 تعارض ترقيم مكتشف (2026-12-04) — يحتاج حسمًا

يوجد في المشروع **جدولا قرارات مستقلان بنفس الترقيم** وبمعانٍ مختلفة:

| الجدول | المدى | أمثلة على نفس الرقم بمعنى مختلف |
|---|---|---|
| `docs/01-architecture/SYSTEM_ARCHITECTURE.md` §16 | DEC-001 → DEC-023 | DEC-017 = خوارزمية التقويم القبطي المشتركة · DEC-019 = Multi-language per App · DEC-011 = سياسة JWT |
| هذا الملف (`PROJECT_DECISIONS.md`) | DEC-001 → DEC-026 | DEC-017 = CSP headers · DEC-011 = حزمة Egyptian National ID |

المشكلة ليست شكلية: ستة ملفات ميزات ومطلبان من `00-overview` يشير إلى `DEC-017` بالمعنى «خوارزمية التقويم القبطي المشتركة»، بينما `DEC-017` هنا يعني CSP headers. أي مطور يفتح الرقم في الملف الخاطئ سيحصل على قرار مختلف تمامًا، وقد يثبّت حزمة خاطئة أو يطبّق سياسة أمنية في غير موضعها.

**ما فُعل عند إضافة قرارات قاعدة البيانات**: استُخدم `DEC-024 / DEC-025 / DEC-026` لأنها الوحيدة الخالية في الجدولين معًا (أعلى مستخدم في المعمارية 023، وفي هذا السجل 021). استُخدم لاحقًا `DEC-027` و`DEC-028`؛ القرار التالي يبدأ من **DEC-029**.

**القرار المطلوب منك** (لا أطبّقه تلقائيًا لأنه يمسّ 20+ ملفًا):
1. **إما** اعتماد هذا الملف مرجعًا وحيدًا للقرارات، ونقل جدول `SYSTEM_ARCHITECTURE.md` §16 إلى هنا بإعادة ترقيم كاملة وتحديث كل الإشارات.
2. **وإما** تقسيم المساحة: قرارات التصميم/المعمارية الأولية تبقى `ADR-xxx` في ملف المعمارية، وقرارات التنفيذ المتراكمة تبقى `DEC-xxx` هنا — وهو الأرخص ويمنع التصادم مستقبلًا.

**الخيار الموصى به: 2 (`ADR-` لجدول المعمارية)** — لأنه لا يعيد ترقيم 23 قرارًا موجودًا، ولا يغيّر أي إشارة قائمة، ويترك مساحة DEC مفتوحة بلا حدود.

---

## DEC-001 | 2026-12-01 | مجلد المشروع
**السياق**: المجلد الحالي `D:\websites\CHURCH MANAGEMENT PLATFORM` يحتوي على مسافات.
**الخيارات**: 
1. الإبقاء كما هو
2. إعادة تسمية إلى `church-management-platform` (بدون مسافات)
**القرار**: الخيار 2 — أعد التسمية قبل `git init`.
**السبب**: مسافات في المسار تكسر أدوات Next.js، Turborepo، Docker، PostgreSQL scripts على Windows.
**العواقب**: تغيير واحد الآن مجاني، لاحقاً يتطلب تعديل كل المسارات في التوثيق و CI.

---

## DEC-002 | 2026-12-01 | Soft Delete Pattern
**السياق**: كيفية التعامل مع الحذف في بيانات تاريخية (حضور، درجات، مهام غياب).
**الخيارات**:
1. Hard delete مع `onDelete: Cascade`
2. Soft delete: `deletedAt DateTime?` + `isArchived Boolean @default(false)`، لا cascade على تاريخية
3. Hard delete مع أرشفة منفصلة
**القرار**: الخيار 2.
**السبب**: `docs/02-database/DATA_INTEGRITY.md` يفرض الحفاظ على التاريخ التعليمي. الحذف الحقيقي ممنوع في الميزات التعليمية.
**العواقب**: كل استعلام افتراضي يجب أن يستثني `deletedAt` غير null. Prisma middleware أو explicit `where`.

---

## DEC-003 | 2026-12-01 | FamilyMember vs MemberFamily
**السياق**: `DATABASE_SCHEMA.md` يستخدم `FamilyMember`، `DATABASE_OVERVIEW.md` §3.2 يذكر `MemberFamily`.
**الخيارات**: `FamilyMember` | `MemberFamily`
**القرار**: `FamilyMember` (مكتوب في الـ schema الحالي، اسم Prisma صحيح، جدول `family_members`).
**السبب**: التوافق مع الـ schema الموجود وتجنب migration rename.
**العواقب**: تحديث `DATABASE_OVERVIEW.md` وكل مرجع لـ `MemberFamily`.

---

## DEC-004 | 2026-12-01 | MissingAssignee vs MissingTaskAssignee
**السياق**: `DATABASE_SCHEMA.md` يستخدم `MissingAssignee`، ميزة `missing-students/OVERVIEW.md` تستخدم `MissingTaskAssignee`.
**الخيارات**: `MissingAssignee` | `MissingTaskAssignee`
**القرار**: `MissingTaskAssignee` — أوضح دلالياً (مسند لمهمة غياب).
**السبب**: नाम الـ schema يجب أن يعكس الـ domain بدقة. `MissingAssignee` غامض.
**العواقب**: تعديل `schema.prisma` قبل أول migration، وتحديث كل كود يشير للاسم القديم.

---

## DEC-005 | 2026-12-01 | bcrypt فقط، لا argon2
**السياق**: `PACKAGE_LIST.md` يضع `bcrypt` و `argon2` معاً.
**الخيارات**: كلاهما | bcrypt فقط | argon2 فقط
**القرار**: bcrypt فقط.
**السبب**: argon2 يحتاج native bindings وتعقيد build على Windows/Docker. bcrypt كافٍ وآمن وموحد.
**العواقب**: إزالة `argon2` من كل package.json، توحيد `PasswordService` على bcrypt.

---

## DEC-006 | 2026-12-01 | ky فقط، لا axios
**السياق**: `PROJECT_STRUCTURE.md` §3.3 يذكر `axios-client.ts`، `PACKAGE_LIST.md` يضع `ky` في `@church/api-client`.
**الخيارات**: كلاهما | ky فقط | axios فقط
**القرار**: ky فقط.
**السبب**: ky أخف، يدعم hooks/interceptors أصلياً، يعمل مع TanStack Query بسلاسة. axios يضيف وزن مكرر.
**العواقب**: إزالة أي import لـ axios، لا `axios-client.ts` في الـ packages.

---

## DEC-007 | 2026-12-01 | مكتبة التقويم القبطي
**السياق**: `PACKAGE_LIST.md` يضع `coptic-calendar` (اسم حزمة غير موجود/وهمي).
**الخيارات**: `coptic-calendar` | `@kbwood/world-calendars` | `@coptic/core` | خوارزمية خاصة
**القرار**: `@kbwood/world-calendars` — صفر dependencies، TypeScript، يدعم قبطي + هجري + ميلادي + آخرون.
**السبب**: حزمة واحدة موثوقة بدلاً من كتابة خوارزمية خاصة (مخاطرة) أو حزمة غير موجودة.
**العواقب**: `packages/liturgical-theming` و `packages/utilities` يستخدمانها. لا `coptic-calendar` في أي package.json.

---

## DEC-008 | 2026-12-01 | Wake Lock
**السياق**: `PACKAGE_LIST.md` يضع `wake-lock` (حزمة macOS قديمة، ليست للمتصفح).
**الخيارات**: `wake-lock` | `react-screen-wake-lock` | `react-use-wake-lock` | Native API
**القرار**: `react-screen-wake-lock` — صفر dependencies، <650B، TypeScript، auto-reacquire، Jest mocks.
**السبب**: API المتصفح أصلي (`navigator.wakeLock`) لكن wrapper صغير يتولى إعادة القفل عند `visibilitychange`.
**العواقب**: تثبيت في `apps/liturgy-presentation` فقط. لا `wake-lock`.

---

## DEC-009 | 2026-12-01 | Tailwind v4 CSS-first
**السياق**: `CLAUDE.md` يرفض `tailwind.config.js`، لكن `PACKAGE_LIST.md` يضع إضافات v3 (`@tailwindcss/forms`, `aspect-ratio`, `tailwindcss-animate`) و `PROJECT_STRUCTURE.md` يذكر `tailwind.config.ts`.
**الخيارات**: v3 مع config | v4 CSS-first مع `@theme`
**القرار**: v4 CSS-first فقط. لا `tailwind.config.js`، لا إضافات v3.
**السبب**: التعليمات صريحة. v4 يستخدم `@theme` في CSS، الإضافات v3 لا تعمل.
**العواقب**: كل الألوان والخطوط والمسافات في `globals.css` بـ `@theme`. إزالة الحزم الثلاث من devDeps.

---

## DEC-010 | 2026-12-01 | بحث السينكسار — PostgreSQL FTS
**السياق**: `PACKAGE_LIST.md` يضع 4 بدائل: `flexsearch` + `lunr` + `fuse.js` + Postgres FTS.
**الخيارات**: مكتبة خارجية | PostgreSQL built-in FTS
**القرار**: PostgreSQL FTS (`pg_trgm` + `tsvector` + GIN index) — مجاني، لا dependency، يعمل عربي/إنجليزي.
**السبب**: صفر تكلفة، صفر dependency، يتوسع مع البيانات. مكتبات خارجية تضيف وزن وصيانة.
**العواقب**: إضافة `pg_trgm` في `docker/postgres/init/01-extensions.sql`. نموذج `SaintProfile` يأخذ `searchVector Unsupported @db.Tsvector`. migration يدوي لتعبئة الـ vector.

---

## DEC-011 | 2026-12-01 | National ID Package
**السياق**: `PACKAGE_LIST.md` يضع `egyptian-national-id` (اسم مكتبة Python).
**الخيارات**: `egyptian-national-id` | `egyptian-nationalid` | `egypt-natid` | `egyid`
**القرار**: `egyptian-nationalid` (v1.1.0، TypeScript، CLI، validation صارم) — أو `egypt-natid` كبديل.
**السبب**: الحزمة موجودة على npm وتدعم TypeScript. الاسم الدقيق مهم.
**العواقب**: تثبيت `egyptian-nationalid` في frontend shared + `@church/utilities`.

---

## DEC-012 | 2026-12-01 | Media Session API
**السياق**: `PACKAGE_LIST.md` يضع `media-session` كحزمة.
**الخيارات**: حزمة npm | Native Browser API
**القرار**: لا حزمة — `navigator.mediaSession` أصلي في المتصفح (MDN Baseline since Sep 2021).
**السبب**: صفر dependency، صفر وزن. استخدم `if ('mediaSession' in navigator)` guard.
**العواقب**: إزالة `media-session` من كل package.json.

---

## DEC-013 | 2026-12-01 | Turborepo v2 `tasks`
**السياق**: `PROJECT_STRUCTURE.md` يستخدم `"pipeline"` في `turbo.json`.
**الخيارات**: `pipeline` (v1) | `tasks` (v2)
**القرار**: `tasks` — Turborepo v2 الحالي.
**السبب**: `"pipeline"` مهجور، v2 لا يتعرف عليه.
**العواقب**: `turbo.json` بصيغة v2 الصحيحة.

---

## DEC-014 | 2026-12-01 | Postman vs Bruno
**السياق**: طلب المستخدم "Postman أو أي API interface"، التوثيق يذكر Postman سطراً واحداً.
**الخيارات**: Postman (سحابي، محدود مجاني) | Bruno (مفتوح، ملفات نصية في Git) | Swagger فقط
**القرار**: **Bruno** أساسي، Swagger للتوليد، Postman احتياطي.
**السبب**: Bruno يخزّن الـ requests كملفات `.yml` في المستودع — تُراجع، تُشارك، تدخل CI. Postman يخزن في سحابته.
**العواقب**: `apis/` مجلد في الجذر، `bru import` من `http://localhost:3001/api/docs-json`.

---

## DEC-015 | 2026-12-01 | اختبارات قاعدة البيانات — لا Mock
**السياق**: `BRANCH_STRATEGY.md` يشترط تغطية اختبارات، لكن لا يحدد كيف تُختبر DB.
**الخيارات**: Mock Prisma | Testcontainers | حاوية Postgres منفصلة (`tmpfs`)
**القرار**: حاوية Postgres منفصلة مع `tmpfs` (في الذاكرة، سريعة، تختفي).
**السبب**: اختبارات مع قاعدة حقيقية تكشف أخطاء constraints/relations/indexes التي الـ mock لا تكشفها. `tmpfs` يجعلها سريعة مثل الـ mock.
**العواقب**: `docker/docker-compose.test.yml`، `DATABASE_URL` موجه للمنفذ 5433 في CI والمحلي.

---

## DEC-016 | 2026-12-01 | تغطية الكود — Gates
**السياق**: `BRANCH_STRATEGY.md` يذكر "تغطية >80%".
**الخيارات**: رقم واحد للجميع | متدرج حسب الطبقة
**القرار**: متدرج — Backend Unit 80%، Integration 70% (حرجة 100%)، Frontend Unit 70%، E2E مسارات حرجة 100%.
**السبب**: Integration tests أصعب وأبطأ، فرض 80% عليها يبطئ التطوير دون فائدة متناسبة.
**العواقب**: `vitest.config.ts` و `playwright.config.ts` مع thresholds مختلفة.

---

## DEC-017 | 2026-12-01 | CSP و Security Headers
**السياق**: NestJS `helmet` مضبوط، لكن Next.js يحتاج CSP خاص للـ inline scripts/styles في Tailwind/Shadcn.
**الخيارات**: `next.config.js` headers | Middleware | `vercel/next-csp`
**القرار**: Middleware مع `Content-Security-Policy` header يسمح `unsafe-inline` للـ styles فقط (Tailwind v4 يحتاجها)، و nonce للـ scripts.
**السبب**: أمان معقول بدون كسر Tailwind/Shadcn.
**العواقب**: `apps/*/src/middleware.ts` يضيف CSP header.

---

## DEC-018 | 2026-12-01 | Seed Data — Development Only
**السياق**: `DATABASE_MIGRATIONS.md` يوثق `10-demo-data.ts` ببيانات أطفال تجريبية.
**الخيارات**: seed واحد لكل البيئات | seed محمي بـ `NODE_ENV === 'development'`
**القرار**: `10-demo-data.ts` (وأي seed فيها بيانات شخصية) محمية:
```ts
if (process.env.NODE_ENV !== 'development') { console.log('Skipped demo seed'); return; }
```
**السبب**: بيانات أطفال في production = انتهاك خصوصية وقانوني.
**العواقب**: Seed الإنتاجي (`01-church` إلى `09-users`) يعمل في كل البيئات. `10-demo-data` فقط في development.

---

## DEC-024 | 2026-12-03 | قاعدة بيانات التطوير — PostgreSQL 18 محلي بدل حاوية Docker
**السياق**: أول `bun run db:migrate` فشل بـ `P1000: Authentication failed ... church_user`. الفحص كشف أن `C:\Program Files\PostgreSQL\18` مثبّت على الجهاز وعملية `postgres` تستمع على `5432` على `0.0.0.0` و `::` معًا. حاوية `church_postgres` سليمة تمامًا (`docker inspect` يؤكد أن `POSTGRES_PASSWORD` المطبّق = القيمة نفسها المكتوبة في `main-app/.env`، و `initdb` تم، والامتدادات مثبتة، والاتصال داخل الحاوية عبر TCP ينجح) لكنها لا تستطيع نشر `5432` لأن التثبيت المحلي سبقها. أي أن `DATABASE_URL` كان يشير دائمًا إلى خادم لا يعرف `church_user` إطلاقًا. `docs/13-execution/foundation/P04-docker-database.md` §أخطاء متوقعة تنبأت بهذا الخطأ نصًا.

> لا تُكتب كلمات سر التطوير في أي ملف توثيق — حتى لو كان التوثيق خارج مستودع Git. راجع `docs/10-security/DATA_PROTECTION.md`.
**الخيارات**:
1. إبقاء حاوية PG15 على `5432` وإيقاف خدمة PostgreSQL 18 المحلية.
2. إبقاء PG18 المحلي يعملًا ونقل الحاوية إلى `5433`.
3. استخدام PostgreSQL 18 المحلي مصدرًا للحقيقة في التطوير، والتخلي عن حاوية postgres development.
**القرار**: الخيار 3 — **التطوير المحلي على PostgreSQL 18 المثبّت على الجهاز**. حاوية `postgres` تُزال من `docker/docker-compose.yml` وتتخصص للاختبارات فقط (انظر DEC-026). `redis` يبقى حاوية بلا تغيير.
**السبب**: التثبيت المحلي موجود ولن يتوقف؛ مقاومته تكسر المنفذ يوميًا. PG18 أحدث وأداءً أفضل، والمهاجرة الأولى لم تُنفَّذ بعد (`prisma/migrations/` فارغ) فتكلفة القرار صفر الآن. البيئة المحلية أسرع في التطوير على Windows وأبسط في الاستكشاف اليدوي بـ `psql`.
**العواقب**:
- `DATABASE_URL` يبقى `localhost:5432` بلا تغيير — لكنه الآن يشير فعليًا إلى PG18 المحلي.
- يلزم إنشاء الدور `church_user` وقاعدة `church_db` والامتدادات يدويًا مرة واحدة: `docs/08-devops/LOCAL_POSTGRES_SETUP.md`.
- بيئة التطوير لم تعد قابلة للتكرار بحاوية؛ أي مطور جديد يحتاج الدليل أعلاه بدل `docker compose up`.
- `P04-docker-database.md` يُعدَّل ليصبح Redis فقط للتطوير، مع تحويل قسم postgres إلى ملف الاختبارات.
- المخاطرة المقابلة يجب مراقبتها: سلوك SQL في التطوير يجب أن يبقى متوافقًا مع نسخة الإنتاج (محسوم في DEC-025).

---

## DEC-025 | 2026-12-03 | توحيد نسخة PostgreSQL على 18 (يلغي `postgres:15` في DEC-015 و P04 و DEPLOYMENT)
**السياق**: بعد DEC-024 أصبح التطوير على PG18 بينما كل الوثائق والإنتاج والـ CI تفترض `postgres:15` / `PostgreSQL 15+` (18 مرجعًا في 12 ملفًا). فجوة ثلاثة إصدارات بين جهاز التطوير والإنتاج هي أخطر ما في قرار DEC-024: خطط التنفيذ، سلوك `tsvector`، و `pg_trgm`، وأنواعDDL تختلف بين 15 و 18، والأخطاء تظهر في الإنتاج لا في التطوير.
**الخيارات**:
1. توحيد الجميع على 18 (التطوير + الاختبارات + الإنتاج + CI).
2. إبقاء الإنتاج على 15 مع استثناء التطوير.
**القرار**: الخيار 1 — **PostgreSQL 18 مصدرًا موحدًا لكل البيئات**. كل `image: postgres:15-alpine` → `postgres:18-alpine`، وكل `postgres:15` → `postgres:18`، وكل `PostgreSQL 15+` → `PostgreSQL 18`.
**السبب**: لا توجد بيانات حقيقية ولا migration منفذة بعد، فتغيير الرقم الآن بلا أي تكلفة. التوحيد الكامل يزيل طبقة "يعمل عندي ولا يعمل في الإنتاج" قبل أن تبدأ الميزات. PG18 مستقر ومتوفر رسميًا كصورة `postgres:18-alpine`.
**العواقب**:
- تحديث 18 مرجعًا في: `00-overview/SCOPE_AND_REQUIREMENTS.md`, `01-architecture/SYSTEM_ARCHITECTURE.md`, `02-database/DATABASE_SCHEMA.md`, `02-database/DATABASE_MIGRATIONS.md`, `08-devops/{BACKUP_RESTORE,BUN_SETUP,CI_CD,DEPLOYMENT,DOCKER_GUIDE}.md`, `09-testing/TESTING_STRATEGY.md`, `13-execution/foundation/{P04-docker-database,P11-deployment}.md`.
- عند اختيار مزوّد استضافة الإنتاج يجب التأكد من توفر PG18؛ إن وفّر مزوّد مجاني نسخة أقدم فقط، يُسجَّل قرار جديد يلغي هذا — لا يُطبَّق صامتًا.
- امتداد `uuid-ossp` مهجور تدريجيًا؛ Prisma يولّد UUID من جهة التطبيق عبر `@default(uuid())` في 38 نموذجًا، فلا اعتماد على `gen_random_uuid()` في الـ schema. يبقى الامتداد مثبتًا للتوافق.

---

## DEC-026 | 2026-12-03 | حاوية PostgreSQL مخصصة لبيئة الاختبارات فقط على 5433
**السياق**: DEC-015 قرّر اختبارات DB بحاوية Postgres منفصلة بـ `tmpfs` على المنفذ `5433`. بعد DEC-024 أصبح `5432` محليًا، فالتناقض الوحيد المتبقي هو وجود `postgres` في `docker/docker-compose.yml` التطويري بلا وظيفة.
**الخيارات**:
1. إبقاء خدمة `postgres` في compose التطويري بلا نشر على منفذ، وتخصيص compose مستقل للاختبارات.
2. حذف خدمة `postgres` نهائيًا.
3. نشرها عند الحاجة عبر `docker-compose.override.yml`.
**القرار**: الخيار 1 — `docker/docker-compose.yml` يصبح **Redis للتطوير فقط**. حاوية PostgreSQL للتطوير تُزال، والحاوية المعتمدة للاختبارات تعيش في `docker/docker-compose.test.yml` بصيغة `postgres:18-alpine` على `127.0.0.1:5433:5432` بـ `tmpfs`.
**السبب**: لا سبب لإبقاء حاوية بلا وظيفة في ملف التطوير — تركها يعني أن شخصًا سيشغّلها ويسرق منفذًا أو يربك تشخيصًا مستقبلًا. ملف اختبارات منفصل يجعل `DATABASE_URL` للاختبارات صريحًا ولا يخلطه بالتطوير، وهو ما يفترضه DEC-015 أصلًا. `redis` يبقى حاوية لأنه مطلوب لـ BullMQ ولا ينافس شيئًا محليًا.
**العواقب**:
- `docker/docker-compose.yml`: خدمة `redis` فقط؛ حجم `postgres_data` وحجم init ينتقلان لملف الاختبارات.
- `docker/docker-compose.test.yml` يُنشأ، ويُوثَّق في `09-testing/TESTING_STRATEGY.md`.
- `docker/postgres/backup/backup.sh` يجب أن يستهدف النسخة المحلية (pg_dump من `C:\Program Files\PostgreSQL\18\bin`) لا الحاوية — محسوم في `LOCAL_POSTGRES_SETUP.md`.
- حجم `docker_postgres_data` الموجود على القرص يُعتبر قابلًا للحذف بعد التحقق، مع أحجام مشاريع قديمة (`church-system-portal_postgres_data`, `controller_postgres_data`, `deacons-church-portal_postgres_data`) — جلسة تنظيف مقصودة، لا تلقائية.
- تحذير تشغيلي يبقى صالحًا: `5433` للاختبارات يجب أن يكون `127.0.0.1` فقط لا `0.0.0.0`.

---

## DEC-027 | 2026-12-04 | مرجع وحيد لاستراتيجية الـ Seed — `docs/02-database/SEEDS.md`
**السياق**: استراتيجية الـ seed كانت موثّقة في مكانين متعارضين: `DATABASE_MIGRATIONS.md` §5.2 و `P05-database-schema.md` §5. الاختلافات ليست شكلية: نقطة دخول مختلفة (`prisma/seed.ts` مقابل `prisma/seeds/index.ts`)، وقائمة ملفات مختلفة — القائمة الأولى فيها `04-academic` و`05-subjects-grades` و`07-feasts-fasts` وتفتقد `09-users`، والثانية فيها `09-users` وتفتقد الثلاثة الأولى. تنفيذ أي منهما يترك بيانات مطلوبة غير مُدخَلة: بلا سنة دراسية، بلا أعياد وأصوام، أو بلا مستخدم أصلًا.
**الخيارات**:
1. إنشاء `docs/02-database/SEEDS.md` مرجعًا وحيدًا وتحويل §5 في الملفين إلى pointer.
2. توحيد المحتوى داخل `DATABASE_MIGRATIONS.md` وإصلاح قائمة P05 فقط.
**القرار**: الخيار 1 — `SEEDS.md` هو المرجع الوحيد. القائمة الموحّدة 12 ملفًا (`01-church` … `12-demo-data`) تجمع الأفضل من القائمتين: تفصل `02-roles` / `03-permissions` / `04-role-permissions`، وتُبقي الأكاديمية والمواد والأعياد، وتُبقي `11-users`، وتُنشئ `index.ts` نقطة دخول وحيدة.
**السبب**: `DATABASE_MIGRATIONS.md` عن الترحيلات؛ الخلط بين migration و seed هو سبب التعارض أصلًا. ملف مستقل يمنع تكراره، ويترك مساحة للتحذيرات التشغيلية (idempotency، gate بيانات الأطفال، قرار التقويم القبطي) التي لا محل لها في ملف الترحيلات.
**العواقب**:
- `DATABASE_MIGRATIONS.md` §5 يصبح pointer، ومصفوفة الأدوار المنقولة فيه تبقى مرجعًا لكنها تُشار من `SEEDS.md §6`.
- الترتيب إلزامي (foreign keys) — §2.
- كل seed يجب أن يكون idempotent (`upsert` / `skipDuplicates`) ويُختبر بتشغيله مرتين — §4.
- **كشف أثناء الكتابة**: خوارزمية التقويم القبطي المكتوبة في `DATABASE_MIGRATIONS.md` §5.4 **خاطئة** — تعطي 11 سبتمبر 2025 = 1740/3/11 بدل 1742/1/1 (خطأ سنتين وشهرين، تراكمي). `@kbwood/world-calendars` هو المرجع حسب DEC-007. راجع `SEEDS.md §7`.
- **كشف أثناء الكتابة**: `prisma.copticDateMapping.createMany` مُستخدم في الوثيقة لكن لا يوجد نموذج `CopticDateMapping` في الـ schema — قرار معلّق: نضيف النموذج أم نحسب ديناميكيًا.

---

## DEC-028 | 2026-12-04 | Smoke seed صغير وتقويم قبطي ديناميكي
**السياق**: عند تنفيذ seed لاختبار المشروع، القائمة المعتمدة في DEC-027 كانت أكبر من النطاق المطلوب، كما أن schema لا يحتوي `LiturgicalSeason` أو `CopticDateMapping`. تخزين خريطة 1900–2100 يعني نحو 73 ألف صف، رغم أن التحويل يمكن حسابه ديناميكيًا.
**القرار**:
- اعتماد ملفات smoke seed العشرة في `SEEDS.md` بدلًا من تنفيذ بذور الأكاديمية والمواد والأعياد والأصوام ضمن هذه المهمة.
- إضافة `LiturgicalSeason` لتخزين بيانات المواسم وألوانها، دون تواريخ ثابتة للمواسم المتحركة.
- عدم إضافة `CopticDateMapping`; يتحقق seed من دعم `Intl` للنطاق 1900–2100 ويحسب التواريخ وقت الحاجة.
- استخدام 86 صلاحية `resource:action` الموجودة فعلًا في مصفوفة المشروع، وعدم اختراع صلاحيات للوصول إلى رقم ~200 المذكور خطأً في وثائق سابقة.
- إنشاء مستخدم وبيانات تجريبية فقط في `NODE_ENV=development`; كلمة مرور المستخدم تأتي من متغير بيئة وتُخزَّن بصيغة salted scrypt.
**العواقب**:
- يلزم مزامنة schema بعد إضافة `LiturgicalSeason` وقيد uniqueness على `CalendarType.name` قبل تشغيل seed.
- بذور الأكاديمية والمواد والأعياد والأصوام تبقى خارج smoke seed وتحتاج مهمة مستقلة.
- `DEC-027` يظل سجلًا تاريخيًا لاستراتيجية الـ seed الكاملة؛ هذا القرار يحدد نطاق smoke seed الحالي.

---

## DEC-029 | 2026-12-05 | جذر المستودع
**السياق**: ملفات المشروع قد تتطلب نقل الجذر أو فصل كود التطبيق عن التوثيق.
**الخيارات**:
1. نقل المستودع إلى جذر جديد أو نقل `docs/` إلى داخله.
2. الإبقاء على `main-app/` كجذر للمستودع.
**القرار**: الخيار 2 — يبقى جذر Git هو `main-app/`.
**السبب**: قرار الموقع السابق ومصفوفة Monorepo الحالية مبنية على هذا المسار؛ النقل يضاعف تغييرات المسارات بلا حاجة وظيفية.
**العواقب**: جميع أوامر Git وBun تعمل داخل `main-app/`، ولا تُنقل ملفات المستودع.

---

## DEC-030 | 2026-12-05 | موقع التوثيق
**السياق**: `docs/` جزء من مساحة العمل لكنه غير موجود حاليًا داخل مستودع Git.
**الخيارات**:
1. نقل `docs/` داخل `main-app/`.
2. الإبقاء على `docs/` جذرًا مستقلًا خارج المستودع.
**القرار**: الخيار 2 — `docs/` يبقى خارج المستودع.
**السبب**: فصل التوثيق عن شجرة الكود محفوظًا كقرار تنفيذي حاليًا ويمنع الالتزامات التوثيقية من خلط تغييرات الكود.
**العواقب**: تعديل ملفات `docs/` لا يتضمنه Git status داخل `main-app/`، وكل التغييرات التوثيقية تُراجَع وتُحفظ مستقلة.

---

## DEC-031 | 2026-12-05 | هدف الدمج
**السياق**: التوثيق القديم يختلف حول دمج feature branches في `develop` مقابل الدمج في `main`.
**الخيارات**:
1. Squash Merge في `develop`.
2. الدمج المباشر أو عبر PR في `main`.
**القرار**: الخيار 2 — هدف الدمج هو `main`.
**السبب**: Abanob حسم أن دورة العمل تعتمد على `main` كفرع دمج نهائي.
**العواقب**: يلغي تعليمات Squash Merge في `develop` في `docs/12-project-management/DEFINITION_OF_DONE.md` وفي كل ملفات `docs/13-execution/FEATURES/*/08-commit-pr.md`؛ لا تُطبَّق تعليمات develop العكسية كمرجع رئيسي.

---

## DEC-032 | 2026-12-05 | ترقيم الأدلة والمهام
**السياق**: يلزم مسار ثابت لتتبع المراحل والتفريعات والمهام.
**الخيارات**:
1. ترقيم عالمي متواصل عبر كل التطبيق.
2. ترقيم هرمي يعاد من 01 في كل مستوى.
**القرار**: الخيار 2 — المسار `docs/phases/phase-NN-name/sub-NN-name/task-NN-name.md`، والأرقام تعاد من أول واحد داخل كل sub-phase.
**السبب**: المسار يوضح مكان كل مهمة ويمنع ازدحام الأرقام عبر المشروع كله.
**العواقب**: كل phase وsub-phase تبدأ من 01؛ لا تُستخدم أرقام DEC القديمة لتسمية المهام.

---

## DEC-033 | 2026-12-05 | مصدر التقدم الوحيد
**السياق**: كان التقدم ممكنًا يُستنتج من ملفات المهام القديمة أو عدادات الملفات.
**القرار**: `docs/PROGRESS.md` هو المصدر الوحيد لحالة التنفيذ والتقدم.
**السبب**: توحيد المصدر يمنع تعارض حالة المهام والملفات والأوامر بين الخطة القديمة والجديدة.
**العواقب**: تحديث `PROGRESS.md` بعد كل task، ولا يُعد تتقدم task مكتملًا إلا بعد تسجيله فيه.

---

## DEC-034 | 2026-12-05 | النطاق المؤجل
**السياق**: المشروع يحتوي تطبيقات ومكتبات تتجاوز نطاق التنفيذ الحالي.
**القرار**: مؤجلًا خارج النطاق الحالي: Liturgy Presentation وSynaxarion، ومكتبات الألحان والتسابيح، ومنصة اللغة القبطية، والإنجيل والقطمارس، والكتب، والتقويم الليتورجي.
**السبب**: هذه المكونات لم تُعد ضمن التنفيذ الأساسي الحالي ويجب تجنب فتح مسارات بناء غير مطلوبة.
**العواقب**: ملفاتها وتصميماتها تبقى محفوظة كمراجع، ولا تُنفَّذ ضمن المهام الجارية حتى قرار إلغاء التأجيل.

---

## DEC-035 | 2026-12-05 | أسماء أكواد اللجان
**السياق**: اللجان كيانات قابلة للتوسع في جدول بيانات، وليست enums ثابتة.
**القرار**: يعتمد Abanob أسماء الأكواد المقترحة نهائيًا: `alhan, qebty, taqs, aqida, iftitad, birthdays, absence, program, behaviour, printing, control`. تُحفظ هذه القيم في حقل `slug`، بينما يبقى إنشاء اللجان مستقبلًا عبر واجرة المستخدم دون migration.
**السبب**: المستخدم وافق صراحة على القائمة المقترحة؛ والـslugs الإنجليزية تمنح مطابقة مستقرة مع seed والبيانات المرجعية.
**العواقب**: الـ11 صفًا الحالية مزروعة من القيم أعلاه، ولا تُصبح أسماء اللجان enums أو شروطًا ثابتة في الكود.

---

## DEC-036 | 2026-12-05 | نطاق الموقع العام
**السياق**: يتضمن وصف المشروع عدة أقسام عامة ومكتبات وخدمات.
**القرار**: نطاق الموقع العام في التنفيذ الحالي يقتصر على أقسام المدرسة، مع أماكن فارغة محجوزة للمكتبات والإحصاءات.
**السبب**: توحيد النطاق مع القرار التنفيذي الحالي وتقليل بناء أقسام مؤجلة أو غير مؤكدة.
**العواقب**: تصميمات المكتبات والإحصاءات لا تُنفَّذ حاليًا، وتبقى مساحة واجهة مخصصة أو placeholder جاهزًا للتوسع.

---

## DEC-037 | 2026-12-05 | نطاق تعدد الكنائس
**السياق**: قد يدعم النظام عدة كنائس مستقبلاً، لكنه غير مطلوب في النطاق الحالي.
**القرار**: النطاق الحالي كنيسة واحدة فقط.
**السبب**: الحسم يزيل التعقيد المبكر لـtenancy ويطابق قرار Abanob 2026-12-05.
**العواقب**: لا يتطلب النظام حاليًا فصلًا إلزاميًا بـchurch/tenant ID في جميع النماذج؛ أي توسع متعدد الكنائس يحتاج قرارًا جديدًا يلغي هذا القرار.

---

## DEC-038 | 2026-12-05 | قرار مفتوح لقواعد التأهيل والحضور
**السياق**: توجد قواعد قديمة في التوثيق، لكن Abanob لم يحدد بعد القواعد النهائية أو نطاق تطبيقها.
**القرار**: قواعد التأهيل والحضور يحددها Abanob لاحقًا لكل مستوى ولكل فصول محددة. لم يعتمد حاليًا أي نسبة حضور أو غياب أو حد علامات أو نطاق فصل من التوثيق القديم.
**السبب**: تمنع غياب القرار فرض سياسة اعتباطية أو تنفيذ قواعد غير معتمدة.
**العواقب**: `G-003` و`G-007` في التوثيق يحيلان هذا القرار؛ و`phase-09` يبقى Blocked حتى توفر القواعد النهائية لكل مستوى والفصول المستهدفة.

---

## DEC-039 | 2026-12-06 | تثبيت مسار مجلد المشروع (يلغي DEC-001)
**السياق**: `DEC-001` اختار إعادة تسمية مجلد المشروع إلى اسم بدون مسافات، ولم تُنفَّذ إعادة التسمية. المسار الفعلي هو `D:\websites\CHURCH MANAGEMENT PLATFORM`، مع جذر المستودع داخل `main-app/`.
**الخيارات**:
1. إعادة تسمية المجلد الفعلي إلى `church-management-platform`.
2. الإبقاء على المسار الحالي مع المسافات.
**القرار**: الخيار 2 — يبقى المسار الفعلي `D:\websites\CHURCH MANAGEMENT PLATFORM`، ويُلغى تنفيذ خيار إعادة التسمية في `DEC-001`.
**السبب**: Abanob اختار صراحةً تثبيت المسار الحالي بدلاً من إعادة التسمية. النقل قد يكسر shortcuts ومسارات خارجية مثبتة دون فائدة تنفيذية حالية.
**العواقب**:
- `REPO_ROOT` = `D:/websites/CHURCH MANAGEMENT PLATFORM/main-app`
- `DOCS_ROOT` = `D:/websites/CHURCH MANAGEMENT PLATFORM/docs`
- لا تُستخدم أوامر المسار القديمة التي تبدأ بـ`D:/websites/church-management-platform`.
- أي مسار جديد يقتبس المسارات الفعلية أعلاه.

---

## DEC-040 | 2026-12-06 | Turborepo يشغل scripts عبر Bun workspaces
**السياق**: يحتاج المشروع حسمًا لمنظومة التشغيل بين Turborepo وBun Workspaces. الفعلي مثبت حاليًا: `packageManager: bun@1.4.5`، الجذر يستخدم `workspaces` لـBun، وسكربتات الجذر تشغّل Turborepo 2.11.13 عبر `turbo run`.
**الخيارات**:
1. الاعتماد على Bun Workspaces وحدها لتشغيل scripts وحذف Turborepo.
2. الاعتماد على Bun لإدارة الـruntime والـworkspaces والتثبيت، وعلى Turborepo لتنسيق وتنفيذ scripts عبر الـworkspaces.
**القرار**: الخيار 2 — يبقى Turborepo 2.x هو orchestrator للـscripts، ويظل Bun هو package manager/runtime.
**السبب**: Turborepo مثبت حاليًا، `turbo.json` بصيغة 2.x الصحيحة، وسكربتات الجذر تعمل عليه. التحويل لـBun Workspaces وحدها كان سيحذف cache والتبعيات والتوزيع الحالي من غير مكسب مثبت يبرر الترحيل.
**العواقب**:
- أوامر الجذر تستمر: `bun run dev/build/test/lint/typecheck/clean`.
- الجذر يستمر بتعريف `workspaces` بينما التنفيذ الفعلي لعمليات Turbo يكون عبر `turbo run`.
- يعتمد التنفيذ على `turbo.json` ووجود task matching في الـworkspaces.
- لا يلزم تعديل scripts الجذر أو حذف `turbo.json`.
- التوصية القديمة «Bun Workspaces بدل Turborepo» في وثائق الخطة القديمة غير معتمدة ويجب قراءتها كمرجع superseded بقرار جديد.

---

## DEC-041 | 2026-12-06 | أسماء التطبيقات ومصير المجلدات الفاضية
**السياق**: `apps/` يحتوي `controller`, `deacons-website`, `liturgy-presentation`, و`synaxarion-website`; ومنه المصير غير محسوم لتطبيق الموقع العام والمجلدات المؤجلة.
**القرار**:
- التطبيق الداخلي يبقى باسم `controller`.
- الموقع العام يُسمى `my-church-portal-website` ويعيش داخل `apps/my-church-portal-website`.
- أدوات اللجان الإعلامية الأربع داخل الـController، وليست تطبيقًا مستقلة.
- `apps/liturgy-presentation` و`apps/synaxarion-website` مؤجلان ويُفضلان موجودين، دون حذف أو افتراض التنفيذ الفوري.
- نطاق الموقع العام يقتصر على أقسام المدرسة مع أماكن محجوزة للمكتبات والإحصاءات.
**السبب**: اسم الموقع العام يؤكد أنه بوابة عامة للكنيسة والمدرسة، مع فصل الـController الداخلي عن الواجهة العامة، وعدم فقد مرجعيات Stitch للمجلدين المؤجلين.
**العواقب**:
- غير مرخص حذف مجلدات Liturgy وSynaxarion حاليًا.
- أي رابط أو package name مرتبط بالموقع العام يستخدم المجلد والاسم الجديد.
- نطاق workspaces الجذر يبقى كما هو حاليًا: `["apps/*", "packages/*", "backend/nestjs-api"]`.

---

## DEC-042 | 2026-12-06 | اعتماد TypeScript الرسمي 5.9.3
**السياق**: الجذر كان يحتوي aliasين للـcompiler: TypeScript 6.0.3 عبر `tsc6` وTypeScript 7.0.2 عبر `@typescript/native`. في المقابل، `typescript-eslint` 8.74.0 يعلن دعم `typescript >=4.8.4 <6.1.0`.
**الخيارات**:
1. TypeScript الرسمي 5.9.3، المتوافق مع نطاق `typescript-eslint` الحالي.
2. TypeScript الرسمي 7.0.2، مع peer mismatch معلن في `typescript-eslint`.
3. الإبقاء مؤقتًا على alias TypeScript 6.
**القرار**: الخيار 1 — اعتماد حزمة npm الرسمية `typescript@5.9.3` كنسخة compiler واحدة، بموافقة Abanob الصريحة على النزول من إصدار 6 الحالي.
**السبب**: إصدار 5.9.3 مستقر ومتوافق مع lint/parser الحالي، ويزيل الـaliases وسلوك `tsc6` غير المعتاد. خيار 7.0.2 غير متوافق مع peer range المعلن للأداة الحالية.
**العواقب**:
- `tsc` الرسمي هو الأمر الموحد؛ سكربت backend يستخدم `tsc --noEmit --project tsconfig.json`.
- تُحذف اعتمادات `@typescript/native` وalias `typescript: npm:@typescript/typescript6...`.
- `tsconfig.json` و`tsconfig.build.json` في backend يرثان من `tsconfig.base.json` بالفعل.
- أي ترقية مستقبلية لنسخة TypeScript تتم بقرار جديد بعد تحقق توافق `typescript-eslint`.

---

## DEC-043 | 2026-12-06 | غلاف استجابات النجاح
**السياق**: معمارية API تحدد RFC 7807 للأخطاء، لكنها لا تحدد شكل موحد لاستجابات النجاح.
**القرار**: يستجيب `TransformInterceptor` بغلاف نجاح بالشكل `{ data, meta: { timestamp, requestId } }`. `timestamp` بصيغة ISO 8601، و`requestId` قيمة UUID مولدة من الخادم أو قيمة `X-Request-ID` واردة إذا كانت مطابقة لصيغة آمنة.
**السبب**: توحيد شكل بيانات النجاح وإتاحة معرف زمني ومرجعي لكل استجابة.
**العواقب**: يُضاف `X-Request-ID` كرأس استجابة، ويسجل `LoggingInterceptor` المعرف مع method/path/status/duration دون تسجيل body أو query string. الأخطاء لا تُلف بهذا الغلاف، وتبقى صيغة أخطائها حسب RFC 7807 عند تنفيذ exception filter.

---

## DEC-044 | 2026-12-06 | إزالة placeholders وم manifests الآباء
**السياق**: ملفات فارغة وملفات تصدّر `__placeholder` وملفا `apps/package.json` و`packages/package.json` يوحون بمكونات أو workspaces غير موجودة؛ كلا manifest الأبويْن يحمل الاسم نفسه `@church/utilities` وخارج نمط `apps/*` و`packages/*`.
**القرار**: حذف الملفات الفارغة أو المكسورة غير المستخدمة وملفي manifests الأبويْن، وإزالة قيم `__placeholder`. تعريف الحزم المشتركة يكون داخل مجلد كل حزمة من الخمس (`@church/api-client`, `@church/api-types`, `@church/liturgical-theming`, `@church/ui-components`, `@church/utilities`) مع entrypoint وtypecheck script وtsconfig يرث من `tsconfig.base.json`.
**السبب**: لا تُعلن الشجرة عن حزم أو أدوات غير قابلة للاستخدام؛ الملفات المؤجلة يعاد إنشاؤها عند تنفيذ نطاقها بدل حفظ ملفات صفرية.
**العواقب**:
- الملفات الستة غير المستخدمة والملف ذو اسم الأقواس و`t.txt` محذوفة.
- لا يوجد manifest في جذر `apps/` أو `packages/`؛ نطاقات Bun تلتقط manifests الحزم الفرعية فقط.
- `packages/api-types` لا يملك generator بعد؛ لا يُنفذ `generate:types` حتى تُضاف خطوة توليد فعلية.

---

## DEC-045 | 2026-12-06 | Scaffold تطبيق Controller
**السياق**: `apps/controller` هو أول تطبيق واجهة في نطاق المستودع، ويحتاج اختيار إطار العمل والمجمّع والمنفذ قبل إضافة scaffold.
**الخيارات**: Next.js 14 كما في مرجع الحزم القديم أو إصدار Next.js أحدث متوافق؛ Turbopack أو Webpack؛ المنفذ 3000 أو منفذ بديل.
**القرار**: Next.js 16.5.0 مع React وReact DOM 19.3.1، وTurbopack للتطوير، والمنفذ 3000. يُستخدم Tailwind CSS v4 بأسلوب CSS-first.
**السبب**: موافقة Abanob على الإصدارات الحديثة المتوافقة مع Node 22 وعلى Turbopack والمنفذ 3000، مع الالتزام بقرار Tailwind v4 السابق.
**العواقب**:
- اسم workspace هو `@church/controller`، ويُبنى كتطبيق Next.js باستخدام App Router وTypeScript.
- يحمّل Next في التطوير `NEXT_PUBLIC_API_URL` من `.env` الجذري عند الحاجة، ويمرر هذا المتغير العام وحده للتطبيق؛ تُمرر قيم البيئة المصرح بها عبر إعداد Turbo.
- تعرض صفحة `/health-check` حالة اتصال API بوضوح.
- لا تُضاف قيم بيئية سرية أو ملفات `.env` إلى المستودع.

*أضف قرارات جديدة بالتنسيق أعلاه. لا تحذف أو تعدل قرارات سابقة — أضف قراراً جديداً يلغي السابق إن لزم.*
