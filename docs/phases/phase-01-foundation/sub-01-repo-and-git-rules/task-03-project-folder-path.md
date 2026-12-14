# Task 03: حسم مسار المشروع
Depends on: [task-01-record-foundation-decisions.md](./task-01-record-foundation-decisions.md)
Goal: إلغاء أو تثبيت `DEC-001` (إعادة تسمية المجلد) عشان أوامر التوثيق تبقى صحيحة على أرض الواقع.

## الحقيقة المثبتة الآن
- المسار الفعلي: `D:\websites\CHURCH MANAGEMENT PLATFORM` وبجوه `main-app/` اللي فيه الـrepo.
- `DEC-001` (2026-12-01) اختار إعادة التسمية لمسار بدون مسافات، **ولم يُنفَّذ**.
- لذلك أوامر مثل `cd "D:/websites/church-management-platform"` في `docs/13-execution/foundation/P01-repository.md` و`P02-monorepo.md` **غلط**، وكل أمر في كل task لازم يكتب المسار الحقيقي:
  `cd "D:/websites/CHURCH MANAGEMENT PLATFORM/main-app"`

## Steps
- [x] 1. Create branch: `git checkout -b phase-01/sub-01/task-03-project-folder-path` from the up-to-date main.
- [x] 2. **اسأل Abanob** (مش تقرّر لوحدك):
  - (أ) يفضل المسار زي ما هو ويضاف قرار `DEC-0xx` **يلغي** `DEC-001`، ولا
  - (ب) يتنفَّذ `DEC-001` فعلًا (إعادة تسمية `CHURCH MANAGEMENT PLATFORM` → `church-management-platform`)؟ إعادة التسمية دي اختيار **مش قابل للعكس بسهولة** لأنها تكسر أي shortcut أو path مثبّت بره المستودع — لازم موافقة صريحة.
- [x] 3. سجّل القرار المختار في `docs/12-project-management/PROJECT_DECISIONS.md` (تاريخ 2026-12-06).
- [x] 4. اكتب السطر الرسمي للمسار في `docs/PROGRESS.md` تحت عنوان `## Canonical paths` مستقبليًا: `REPO_ROOT` = `D:/websites/CHURCH MANAGEMENT PLATFORM/main-app` و`DOCS_ROOT` = `D:/websites/CHURCH MANAGEMENT PLATFORM/docs` (المسار النهائي حسب الخطوة 2).
- [x] 5. أضف ملاحظة في أول `docs/13-execution/foundation/P01-repository.md` و`P02-monorepo.md` إن أوامر الـpath فيهم `cd` غلط وتُقرأ من `docs/PROGRESS.md` (ملاحظة فوق الملف، من غير حذف).
- [x] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
  - `bun run lint` ناجح و`bun run typecheck` ناجح. `bun run test` مرَّر دون تنفيذ أي task؛ لا توجد حاليًا اختبارات مسجلة في workspaces.
- [x] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
  - المهمة توثيقية بالكامل (`docs/` خارج المستودع)، لذلك لم يُنشأ commit داخل `main-app/` وفق قرار Abanob في task-02. يُحذف الفرع المؤقت محليًا ولا يوجد remote branch له.
- [x] 8. Tick this task in docs/PROGRESS.md.
