# Task 01: تشغيل ESLint وPrettier على مستوى الـroot
Depends on: [../sub-02-workspaces-and-apps/task-04-clean-placeholder-and-broken-files.md](../sub-02-workspaces-and-apps/task-04-clean-placeholder-and-broken-files.md)
Goal: `bun run lint` يبقى gate حقيقي بيغطي كل الـworkspaces.

## الحقيقة المثبتة الآن
- إعداد ESLint في الجذر هو `eslint.config.mjs`، والـroot scripts تشغّل lint عبر Turbo.
- كل الـ7 workspaces (`backend/`, `apps/`, و`packages/`) لديها `lint` script.
- `tsconfig.base.json` يفعّل `strict` و`noUncheckedIndexedAccess`؛ استثناء `strictPropertyInitialization: false` في backend لم يتغير.
- `.prettierignore` يستثني `docs/`، و`.gitattributes` يثبت LF لملفات `.mjs` و`.yml`.
- بقرار Abanob (2026-12-11)، تبقى قواعد ESLint الحالية كما هي؛ type-aware linting وAirbnb وتغيير استثناء backend مؤجلة لمهمة/قرار مستقل.

## Steps
- [x] 1. إنشاء الفرع `phase-01/sub-03/task-01-eslint-prettier-root` من `main` المحدث.
- [x] 2. تشغيل `bun run lint` وتسجيل النتيجة الحالية بالحرف في `docs/gaps.md` (G-008).
- [x] 3. التحقق من تطبيق إعداد ESLint على كل الـworkspaces، ومن إعدادات TypeScript strict في `tsconfig.base.json`. سياسة القواعد الإضافية مسجلة في G-049.
- [x] 4. إضافة `lint` scripts إلى الـ5 packages التي أنشأها task-04.
- [x] 5. تشغيل `bunx prettier --check .` بنجاح؛ وبقرار Abanob، `docs/` مستثناة وملفات `.mjs` و`.yml` تستخدم LF (G-050).
- [x] 6. التحقق: `bun run lint` = 7/7، و`bun run typecheck` = 7/7. `bun run test` لا يشغّل أي tasks لعدم وجود test scripts، ومسجل في G-033.
- [x] 7. Commit `1a977de` (`build(lint): run root quality gates across workspaces`)، دمجه ودفعه إلى `main`، وحذف فرع المهمة محليًا وعن بُعد.
- [x] 8. تحديث `docs/PROGRESS.md`.
