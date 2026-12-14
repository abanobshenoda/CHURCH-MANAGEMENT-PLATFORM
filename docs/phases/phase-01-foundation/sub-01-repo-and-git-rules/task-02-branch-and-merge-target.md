# Task 02: حسم هدف الـmerge (main مقابل develop)
Depends on: [task-01-record-foundation-decisions.md](./task-01-record-foundation-decisions.md)
Goal: كل ملف بيحدد دورة العمل يبقى متفق مع إن الـmerge بيتم في `main` من فرع `phase-NN/sub-NN/task-NN-*`.

## الحقيقة المثبتة الآن
- الفرع الحالي في `main-app/` هو `main` وكل الـ6 commits عليه، ومع ذلك فيه `develop` محليًا وعلى الـremote.
- `docs/08-devops/BRANCH_STRATEGY.md` و`DEFINITION_OF_DONE.md` وكل `08-commit-pr.md` (36 ملف) بيقولوا Squash Merge في `develop`.

## Steps
- [x] 1. Create branch: `git checkout -b phase-01/sub-01/task-02-branch-and-merge-target` from the up-to-date main.
  - `git checkout main && git pull --ff-only` (كان up to date مع `origin/main`) ثم الفرع.
- [x] 2. اقرأ `docs/08-devops/BRANCH_STRATEGY.md` و`docs/12-project-management/DEFINITION_OF_DONE.md` واستخرج كل الأماكن اللي بيشترطوا `develop` أو `feature/*` naming.
  - **العد بالحرف (تم التحقق 2026-12-06):** `BRANCH_STRATEGY.md` = 75 ذكر `develop` + 30 بادئة `feature/` · `GIT_WORKFLOW.md` = 46 + 12 · `GIT_COMMANDS_REFERENCE.md` = 53 + 22 · `DEPLOYMENT.md` = 12 · `DEVELOPMENT_SETUP.md` = 9 · `CI_CD.md` = 6 · `DEFINITION_OF_DONE.md` = 5 ذكر `develop` (سطر «الفرع محدث من `develop`» + «Squash Merge إلى `develop`» + `git pull origin develop`) · 36 ملف `08-commit-pr.md` كل واحد فيه سطر `… → develop · Squash Merge`.
  - **في المستودع نفسه:** `git grep develop` في `main-app/` بيرجع بس `NODE_ENV=development` في `.env.example` والـseeds — **مفيش أي ملف tracked بيستخدم فرع `develop`**، ومفيش `.github/` ولا workflow file خالص. يعني التعارض توثيقي 100% ومش مؤثر على البناء.
- [x] 3. **اسأل Abanob**: الفرع `develop` يفضل موجود (مش مربوط بالـmerge) ولا يتشال من الـremote؟ متشيلش فرع من غير موافقة صريحة.
  - **قرار Abanob (2026-12-06): `develop` يفضل موجودًا على الـremote وغير مستخدم.** متشالش محليًا ولا من `origin`.
  - الحقيقة اللي اتعرضت عليه: `develop` واقف عند `6e7856a` (أول commit)، **7 commits خلف `main` و0 أمامه** — مفيش عليه شغل ناقص `main`. متزامنين مع الـremote الاتنين.
- [x] 4. أضف في أول `DEFINITION_OF_DONE.md` و`BRANCH_STRATEGY.md` بلوك «Superseded by DEC-031 (2026-12-05): merge target = `main`، branch naming = `phase-NN/sub-NN/task-NN-<short-name>`» — **بلوك إضافي فوق الملف، من غير حذف أو إعادة كتابة محتوى قائم** (قاعدة 5).
  - اتعمل الاتنين. بلوك `DEFINITION_OF_DONE.md` فوق العنوان، وبلوك `BRANCH_STRATEGY.md` بعد رأس «المرحلة/التاريخ/الحالة» وقبل §1. **ولا سطر قائم اتحذف أو اتعدّل.**
- [x] 5. متعدّلش الـ36 ملف `08-commit-pr.md` واحدًا واحدًا؛ بدل كده سجل في `docs/gaps.md` إن الخطة القديمة (`docs/13-execution/FEATURES/`) محفوظة جنب الجديد وخطواتها بتتعارض مع `main` (G-004).
  - `G-004` اتقفل **DECIDED (2026-12-06)** وفيه قائمة الملفات المُعلَّمة اللي متعدّلتش.
  - اتسجل سطر تعارض **`C-25`** في جدول التعارضات يربط الملفات كلها. (رقم `C-24` كان لازم يتفادى: `G-032` بيشير لـ`C-24` وده **سطر غير موجود في الجدول** — تعارض مرجع مسجّل، مش من الشغل ده.)
- [x] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
  - `bun run turbo run lint typecheck --force` (بypass للـcache عشان تكون نتيجة حقيقية): **2 successful / 2 total، 21.8s**.
  - ⚠️ ملاحظة مش محسومة: الـ`lint` والـ`typecheck` **بيتشغّلوش على `@church/nestjs-api` بس** — `apps/` فاضي و`packages/` من غير `package.json` → «Packages in scope: 1». مسجّل قبل كده في `G-008` و`G-009`.
  - ⚠️ `bun run test` بيرجع **«No tasks were executed»** (0 tasks) — **مفيش أي test script في أي workspace**. «اختبارات خضراء» في قاعدة 6 دلوقتي **غير قابلة للتحقق**، ومفيش test عشان يفشل. مسجّل في `G-033`.
  - مفيش تعديل كود: المهمة توثيقية بالكامل (`docs/` بره المستودع — قرار G-001)، فالـcommit في `main-app/` على حالة المستودع بس.
- [x] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
  - **`develop` متشالش** بقرار Abanob.
  - **قرار Abanob (2026-12-06) لخطوة 7 في مهام docs بس: تخطي الـcommit والـmerge والـpush.** `main` يفضل `8e23b15`، والفرع المؤقت `phase-01/sub-01/task-02-branch-and-merge-target` اتحذف محليًا (`git branch -D`) ومكنش اتدفع أصلًا. السبب: كل تعديل في المهمة كان في `docs/` وهي بره المستودع (G-001 / DEC-030) — المستودع نظيف ومفيش حاجة تتعملها commit. ملاحظة `G-035` اتسجلت، بس الحسم بقى: **مهام docs بس = من غير commit**، وده لازم يتثبت في باقي Task files (مش متنفَّذ دلوقتي — محتاج موافقة على تعديل 18 ملف task في `phase-01`).
- [x] 8. Tick this task in docs/PROGRESS.md.

## نتيجتها
| القرار | القيمة المعتمدة |
|---|---|
| هدف الـmerge | **`main`** (`DEC-031`) |
| مصدر الفرع | `main` المحدث |
| تسمية الفرع | `phase-NN/sub-NN/task-NN-<short-name>` |
| حالة `develop` | **موجود على الـremote، غير مستخدم** (Abanob 2026-12-06) |
| الملفات القديمة اللي بتقول `develop` | **محفوظة كما هي**، معلَّمة ببلوك Superseded + `G-004` + `C-25` |
