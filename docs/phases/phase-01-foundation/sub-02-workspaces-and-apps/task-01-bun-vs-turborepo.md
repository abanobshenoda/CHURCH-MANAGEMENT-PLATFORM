# Task 01: حسم Bun workspaces مقابل Turborepo
Depends on: [../sub-01-repo-and-git-rules/task-01-record-foundation-decisions.md](../sub-01-repo-and-git-rules/task-01-record-foundation-decisions.md)
Goal: نخرج بقرار واحد مكتوب: من يشغّل الـscripts عبر الـworkspaces.

## الحقيقة المثبتة الآن
- **سجلان مستقلان بأرقام `DEC-`:** `docs/12-project-management/PROJECT_DECISIONS.md` فيه `DEC-013 = Turborepo v2 \`tasks\``، بينما `docs/01-architecture/SYSTEM_ARCHITECTURE.md` §16 فيه `DEC-005 = Bun Workspaces`. نفس الرقم، معنيان مختلفان — راجع `docs/gaps.md` G-010.
- الفعلي على القرص: `turbo.json` بمفتاح `tasks` (تنسيق Turbo 2.x، مطابق لـDEC-013 الحقيقي)، وسكربتات الجذر `dev/build/test/lint/typecheck` كلها `turbo run ...`، و`turbo ^2.11.13` في devDependencies.
- `packageManager: bun@1.4.5`، و`engines.bun: ">=1.1.0"` — أي Bun **runtime**، ده محسوم ومش موضع النقاش.
- `docs/00-overview/TECHNICAL_DEBT.md` لسه بيسمّي Bun Workspaces «توصية غير محسومة» — يعني التوثيق مش متسق مع الفعلي.

## Steps
- [x] 1. Create branch: `git checkout -b phase-01/sub-02/task-01-bun-vs-turborepo` from the up-to-date main.
- [x] 2. قارن الاختيارين على 3 نقاط فقط: (أ) تشغيل الـscripts عبر الـworkspaces، (ب) الـcaching وتكرار البناء، (ج) التعاون مع `bun.lock` والملفات الحالية.
- [x] 3. **اسأل Abanob يقرر** واعرض عليه التوصية: نفضل على **Turbo 2.x كما هو مثبّت وشغال** (مطابق لـ`DEC-013` في سجل القرارات) و`TECHNICAL_DEBT.md` يتحدّث، لأن التحويل لـBun workspaces وحده يعني حذف `turbo.json` وتغيير سكربتات الجذر من غير مكسب واضح.
  - اختار Abanob صراحةً **Turborepo**.
- [x] 4. سجّل القرار في `docs/12-project-management/PROJECT_DECISIONS.md` بالترقيم الذي يختاره Abanob في [task-01 (sub-01)](../sub-01-repo-and-git-rules/task-01-record-foundation-decisions.md)، و**اذكر صراحة ما يُلغيه** — قاعدة الملف: «أضف قرارًا يلغيه».
  - أُضيف `DEC-040 | 2026-12-06`.
- [x] 5. لو الاختيار خرج بـBun workspaces: عدّل سكربتات الجذر في `package.json` وحذف `turbo.json` خطوة واحدة لكل أمر، وحدّث `docs/13-execution/PACKAGES.md` و`docs/08-devops/BUN_SETUP.md`.
  - لم يُنفَّذ: الاختيار خرج بـTurborepo، والمنظومة الحالية تبقى بلا حذف أو تعديل سلوك.
- [x] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
  - `bunx turbo run lint --force` و`bunx turbo run typecheck --force`: ناجحان.
  - `bun run test`: لا توجد test tasks مسجلة حاليًا، فـTurbo نفّذ 0 tasks وخرج بنجاح. مسجل في `G-033`.
- [x] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
  - المهمة توثيقية بالكامل (`docs/` خارج المستودع)، لذلك لم يُنشأ commit داخل `main-app/` وفق قرار مهام docs المسجل في task-02.
- [x] 8. Tick this task in docs/PROGRESS.md.
