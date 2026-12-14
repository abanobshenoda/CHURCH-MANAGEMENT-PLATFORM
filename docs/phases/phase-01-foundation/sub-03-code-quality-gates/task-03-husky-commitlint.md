# Task 03: التأكد من husky وcommitlint
Depends on: [./task-01-eslint-prettier-root.md](./task-01-eslint-prettier-root.md)
Goal: أي commit في `main` يلتزم بـConventional Commits ويعدي على lint-staged.

## الحقيقة المثبتة الآن
- `.husky/pre-commit` يشغّل `bunx lint-staged`، و`.husky/commit-msg` يشغّل `bunx commitlint --edit $1`.
- `commitlint.config.js` يمدد `@commitlint/config-conventional` ويستخدم الـscopes المحددة في `docs/08-devops/COMMIT_CONVENTIONS.md` §9.1.
- `.gitattributes` يثبت LF لملفات `.js` كي يظل فحص Prettier ثابتًا على Windows.
- `.env` غير tracked؛ الملف الظاهر في Git هو `.env.example` فقط.

## Steps
- [x] 1. إنشاء الفرع `phase-01/sub-03/task-03-husky-commitlint` من `main` المحدث.
- [x] 2. إنشاء `commitlint.config.js` وربط القواعد بقائمة الـscopes الموثقة.
- [x] 3. إضافة `.husky/commit-msg` لتشغيل commitlint على رسالة كل commit.
- [x] 4. اختبار hook: رسالة `bad message` رُفضت؛ scope غير مسموح رُفض؛ scope `config` قُبل؛ والـcommit الفعلي `build(config): enforce commit message conventions` مرّ عبر hook بنجاح.
- [x] 5. فحص `git ls-files`؛ النتيجة `.env.example` فقط، ولم تتم قراءة أو نسخ قيم `.env`.
- [x] 6. Verify: `bun run lint` = 7/7؛ `bunx turbo run typecheck --force` = 7/7؛ `bun run test` لا ينفّذ tasks (G-033)؛ و`bunx prettier --check .` ناجح.
- [x] 7. Commit `7d503c1` (`build(config): enforce commit message conventions`) وfollow-up `dbf513e` لتثبيت LF في `.js`؛ دُفعا إلى `main` وحُذفت الفروع محليًا وعن بُعد.
- [x] 8. تحديث `docs/PROGRESS.md`.
