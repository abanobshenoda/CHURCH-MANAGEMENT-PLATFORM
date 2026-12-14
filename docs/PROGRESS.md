# PROGRESS.md — المصدر الوحيد للتقدم

آخر تحديث: **2026-12-14**

## موقعي دلوقتي
| | |
|---|---|
| **المرحلة الحالية** | `phase-01-foundation` |
| **الـsub-phase الحالية** | `sub-04-database-and-backend-running` |
| **الـtask الحالية** | مكتملة — `phase-01/sub-04/task-03-smoke-seed` |
| **آخر commit** | `01724db chore(db): merge phase-01/sub-04/task-03-smoke-seed` — `main` ومزامن مع `origin/main` |
| **الخطوة التالية** | نفّذ [task-04-backend-running](phases/phase-01-foundation/sub-04-database-and-backend-running/task-04-backend-running.md) |

## حسم هدف الـmerge (task-02 — 2026-12-06)
| | |
|---|---|
| هدف الـmerge | **`main`** — `DEC-031` |
| تسمية الفرع | `phase-NN/sub-NN/task-NN-<short-name>` من `main` المحدث |
| الفرع `develop` | **يبقى على الـremote وغير مستخدم** (قرار Abanob 2026-12-06) — متشالش |
| حقيقة `develop` | واقف عند `6e7856a` · **7 commits خلف `main` و0 أمامه** · متزامن مع الـremote |
| المستودع | **مفيش ملف tracked واحد بيستخدم فرع `develop`** (`git grep develop` = `NODE_ENV=development` بس) · مفيش `.github/` |
| الملفات القديمة | `DEFINITION_OF_DONE.md` و`BRANCH_STRATEGY.md` في أول كل واحد بلوك **Superseded by DEC-031** · الـ36 `08-commit-pr.md` **متعدّلتش** · مسجّل في `G-004` (DECIDED) و`C-25` |
| gates | `turbo run lint typecheck --force` = **2/2 ناجح، 21.8s** — بس على `@church/nestjs-api` وحده (G-008/G-009) · `bun run test` = **0 tasks** (G-033) |

## Canonical paths (قرار G-001)
- `REPO_ROOT` = `D:/websites/CHURCH MANAGEMENT PLATFORM/main-app` ← هنا كل `git` و`bun`
- `DOCS_ROOT` = `D:/websites/CHURCH MANAGEMENT PLATFORM/docs` ← بره المستودع، تعديل ملفات من غير commit
- فرع الشغل: `git checkout -b phase-NN/sub-NN/task-NN-<short-name>` من `main` المحدث، والدمج في **`main`** (قرار Abanob 2026-12-05).
- المسار المعتمد نهائيًا بتثبيت Abanob في `DEC-039` (2026-12-06): لا إعادة تسمية لمجلد `CHURCH MANAGEMENT PLATFORM`.

## حسم التطبيقات (task-02 — 2026-12-06)
| التطبيق | المسار | الحالة |
|---|---|---|
| Controller | `apps/controller` | نشط في النطاق |
| الموقع العام | `apps/my-church-portal-website` | نشط، بلا login، أقسام المدرسة وأماكن المكتبات والإحصاءات |
| Liturgy Presentation | `apps/liturgy-presentation` | مؤجل، المجلد محفوظ |
| Synaxarion | `apps/synaxarion-website` | مؤجل، المجلد محفوظ |

أدوات اللجان الإعلامية الأربع جزء من الـController، وليست تطبيقًا مستقلًا. القرار المسجل: `DEC-041`.

## حالة المراحل
| # | المرحلة | الحالة |
|---|---|---|
| 01 | `phase-01-foundation` | 🟡 **جارية** — 18 task file مكتوبة، **12/18 مكتملة** (sub-01 3/3 · sub-02 5/5 · sub-03 3/3 · sub-04 2/5 · sub-05 0/2) |
| 02 | `phase-02-auth-roles-committees` | 🟡 **task files مكتوبة (16)** — مستنية موافقة Abanob على قرارات قبل التنفيذ |
| 03 | `phase-03-school-structure` | 🟡 **task files مكتوبة (17)** — مستنية موافقة Abanob على 11 قرار قبل التنفيذ |
| 04 | `phase-04-members-families` | 🟡 **task files مكتوبة (14)** — مستنية موافقة Abanob على 5 قرارات قبل التنفيذ |
| 05 | `phase-05-notifications` | 🟡 **task files مكتوبة (12)** — مستنية موافقة Abanob على 6 قرارات قبل التنفيذ |
| 06 | `phase-06-attendance` | 🟡 **task files مكتوبة (12)** — مستنية موافقة Abanob على 7 قرارات قبل التنفيذ |
| 07 | `phase-07-follow-up-iftitad` | 🟡 **task files مكتوبة (9)** — مستنية موافقة Abanob على قرارات قبل التنفيذ |
| 08 | `phase-08-exams-grading-control` | ⬜ لم تبدأ |
| 09 | `phase-09-qualification-promotion` | ⬜ لم تبدأ — **BLOCKED** على G-003 (قواعد Abanob) |
| 10 | `phase-10-reports` | ⬜ لم تبدأ |
| 11 | `phase-11-public-website` | ⬜ لم تبدأ — نطاق: المدرسة فقط + فراغات المكتبات |
| 12 | `phase-12-media-committee-tools` | ⬜ لم تبدأ — **داخل الـController** (قرار Abanob) |
| 13 | `phase-13-deployment` | ⬜ لم تبدأ |
| — | `phase-14-deferred-libraries` (Liturgy Presentation + Synaxarion + المكتبات الرقمية) | 🔵 **مؤجلة** بقرار Abanob 2026-12-05 |

## حالة التأسيس (من القرص، مش من التتبع القديم — 2026-12-06)
| البند | الواقع المثبّت 2026-12-05 |
|---|---|
| المستودع | `main-app/` · origin `github.com/abanobshenoda/CHURCH-MANAGEMENT-PLATFORM` · `main` + `develop` · **6 commits** · working tree نظيف |
| `docs/` | **بره المستودع** — `git ls-files` مفيهوش أي ملف docs |
| Orchestration | Turborepo 2.11 (`turbo.json` بمفتاح `tasks`) + `packageManager: bun@1.4.5` |
| Backend | NestJS `^11.0.1`، Swagger `^12.1.3`، terminus، throttler، helmet، pino، zod 4 |
| Database layer | Prisma **7.10.1** + `@prisma/adapter-pg`، `pg` 8، url من `prisma.config.ts` بـ`env('DATABASE_URL')` |
| Models | `prisma/models/` = **39 ملف** + `enums.prisma` (commit بيقول 56 — مش مطابق) |
| Migrations | **`prisma/migrations/` فاضي** — العائق المسجل من 2026-12-03 |
| Seeds | 11 ملف في `prisma/seeds/`، معرّف في `prisma.config.ts` |
| Docker | `docker/docker-compose.yml` = **Redis فقط** · `docker-compose.test.yml` = Postgres 18 على `127.0.0.1:5433` بـtmpfs · `docker/postgres/init/01-extensions.sql` · نسختين `.sql` backup بتاريخ 2026-12-01 |
| `apps/` | `controller` scaffold لتطبيق Next.js 16.5.0 (`DEC-045`) · `my-church-portal-website` بانتظار scaffold · `liturgy-presentation` و`synaxarion-website` مجلدان مؤجلان ومحفوظان · لا يوجد manifest أبوي مكرر |
| `packages/` | 5 workspaces معرفة بأسمائها الصحيحة، لكل منها `package.json` و`src/index.ts` و`tsconfig.json` · `api-types` لا يزال بلا generator، لذلك `generate:types` غير متاح |
| Backend placeholders | الستة ملفات الفارغة والاسم المعطوب أزيلت؛ interceptors فعلية مسجلة عالميًا مع envelope `DEC-043` |
| Quality gates | ESLint 10 + Prettier + lint-staged؛ Husky `pre-commit` يشغّل lint-staged و`commit-msg` يشغّل commitlint وفق الـConventional Commits والـscopes الموثقة |
| TypeScript | `typescript@5.9.3` الرسمي · typecheck في 7 workspaces ناجح (`DEC-042` و`DEC-045`) |
| `.env` | 15 متغير (`POSTGRES_*`, `DATABASE_URL`, `REDIS_URL`, `NODE_ENV`, `NEXT_PUBLIC_API_URL`, `API_PORT`, `JWT_*`, `SEED_ADMIN_*`) · **مش tracked** · لا تنسخ أي قيمة منه في ملف أو تقرير |

### تصحيح بتاريخ 2026-12-13 (جدول 2026-12-05 يفضل زي ما هو فوق)
| البند | الواقع المثبّت 2026-12-13 |
|---|---|
| Migrations | `prisma/migrations/` **مفيهوش migration واحد**: `20261211130710_init_full_schema` (39 جدول، 12 enum) + `migration_lock.toml` — tracked من commit `eba8466` · `bun run db:status` = `Database schema is up to date!` |
| المستودع | **22 commits** على `main` · `main` = `origin/main` = `3af3c5e` |
| Models ↔ الجداول | **39 model / 39 `@@map` / 39 جدول** في `public` (40 مع `_prisma_migrations`) — مطابق، وده يخدم [task-05](phases/phase-01-foundation/sub-04-database-and-backend-running/task-05-model-count-and-missing-models.md) |
| working tree | 41 ملف `.prisma` بيظهروا ` M` من غير تغيير محتوى (`core.autocrlf=true` + `.gitattributes` بلا سطر `*.prisma`) — `G-052`، محتاج قرار |

## قرارات Abanob في 2026-12-05
1. قواعد الحضور والتأهيل **يحددها هو** — لكل مستوى ولكل فصول محددة (G-003).
2. **Liturgy Presentation وSynaxarion مؤجلين**.
3. أدوات اللجان الإعلامية (photos / videos / writing / PowerPoint) **جزء جوه الـController**.
4. **git زي ما هو** — `main-app/` جذر المستودع.
5. **الـmerge على `main`**.
6. الخطة القديمة (`docs/13-execution/`) **تفضل جنب الجديدة**.
7. **الفترات** (Study/Review/Exams/Break) تبقى **جوه كل تيرم**.
8. **كنيسة واحدة** في النطاق الحالي.
9. **كود-أسماء إنجليزي** للّجان (القائمة المقترحة في G-005 محتاجة موافقة).
10. الموقع العام: **أقسام المدرسة فقط** مع أماكن محجوزة للمكتبات.

## الملفات المرجعية
- الفجوات والأسئلة: [gaps.md](./gaps.md)
- ذاكرة الجلسات: [CLAUDE_MEMORY.md](./CLAUDE_MEMORY.md)
- سجل القرارات: `docs/12-project-management/PROJECT_DECISIONS.md` — آخر قرار `DEC-045` لتطبيق Controller.
- الخطة القديمة (36 ميزة × 8 تبويبات): `docs/13-execution/FEATURES/` — محفوظة، **وليس** مصدر التقدم
- فهرس المراحل: [phases/README.md](./phases/README.md)

## اللوج
| التاريخ | المرحلة / sub / task | آخر commit | الخطوة التالية |
|---|---|---|---|
| 2026-12-06 | phase-01 / sub-01 / task-01 | مكتمل بعد merge | حسم هدف merge في task-02 |
| 2026-12-06 | phase-01 / sub-01 / **task-02** | **مفيش commit جديد** — `main` لسه `8e23b15` (كل الشغل على `docs/` بره المستودع، راجع G-035) · الفرع `phase-01/sub-01/task-02-branch-and-merge-target` اتحذف · `develop` **متشالش** بقرار Abanob | `phase-01/sub-01/task-03-project-folder-path` |
| 2026-12-06 | phase-01 / sub-02 / **task-05** | مكتمل بعد merge — scaffold `fbb5c1b` وenv fix `3d7806f` على `main` · فرعا المهمة حُذفا محليًا وعن بُعد | `phase-01/sub-03/task-01-eslint-prettier-root` |
| 2026-12-11 | phase-01 / sub-03 / **task-01** | مكتمل ومندمج/مدفوع إلى `main` — `1a977de` · فرع المهمة حُذف محليًا وعن بُعد · lint/Prettier/typecheck ناجحة | `phase-01/sub-03/task-02-typecheck-all-workspaces` |
| 2026-12-11 | phase-01 / sub-03 / **task-02** | مكتمل بعد تحقق 7/7 للـtypecheck؛ لا تغييرات كود أو commit (docs خارج المستودع، حسب G-035) | `phase-01/sub-03/task-03-husky-commitlint` |
| 2026-12-11 | phase-01 / sub-03 / **task-03** | مكتمل ومندمج/مدفوع إلى `main` — `7d503c1` + follow-up `dbf513e` لتثبيت LF لملف JS · رسائل مخالفة رُفضت ورسالة صحيحة قُبلت · الفروع حُذفت محليًا وعن بُعد | `phase-01/sub-04/task-01-local-postgres-18` |
| 2026-12-11 | phase-01 / sub-04 / **task-01** | مكتمل — PostgreSQL `18.3` والامتدادات مفعّلة، `db:status` أكد أن migrations غير موجودة؛ `CREATEDB` محفوظ حسب قرار Abanob · marker `654214e` على `main` والفرع محذوف | `phase-01/sub-04/task-02-first-migration` |
| 2026-12-13 | phase-01 / sub-04 / **task-02** | مكتمل — الـmigration `20261211130710_init_full_schema` (متطبقة على القاعدة من 2026-12-11) اتعملها commit `eba8466` ودمجت في `main` بـ`3af3c5e` ودُفع `main`؛ فرع المهمة اتحذف محليًا (ما كانش مدفوع عن بُعد) · `db:status` = up to date · 39 جدول = 39 model · lint 7/7 وtypecheck 7/7 و`test` = 0 tasks (G-033) · رسالة `merge:` الخام اترفضت من commitlint فاستُخدمت `chore(db):` · 41 ملف `.prisma` as modified من غير تغيير محتوى = `G-052` (محتاج قرار) | `phase-01/sub-04/task-03-smoke-seed` |
| 2026-12-14 | phase-01 / sub-04 / **task-03** | مكتمل ومندمج/مدفوع إلى `main` — `01724db` · فرع المهمة حُذف محليًا وعن بُعد · smoke seed على حاوية اختبار (`postgres:18-alpine` على 5433) نجح وتم التحقق من الـidempotency (تشغيل مرتين بلا تكرار) · الـcoptic calendar ديناميكي عبر `Intl` (73,414 يوم، 1900–2100) بلا خريطة ثابتة · lint 7/7 وtypecheck 7/7 · `test` = 0 tasks (G-033) · G-011 مُحدّث: اللجان في `phase-02` · أصلح `tmpfs` mount لـ`postgres:18` في `docker-compose.test.yml` | `phase-01/sub-04/task-04-backend-running` |
