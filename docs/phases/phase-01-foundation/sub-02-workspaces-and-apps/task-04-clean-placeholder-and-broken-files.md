# Task 04: تنظيف الملفات البايب والـplaceholders
Depends on: [./task-02-app-count-and-names.md](./task-02-app-count-and-names.md)
Goal: المستودع ما يحملش ملفات أو أسماء بتوحي ب功能 موجودة وهي مش موجودة.

## الحقيقة المثبتة الآن (2026-12-05، تم الفحص)
7 ملفات **حجمها 0 بايت** في `backend/nestjs-api/`:
```
src/config/app.config.ts
src/config/database.config.ts
src/config/env.validation.ts
src/common/filters/global-exception.filter.ts
src/common/middleware/request-id.middleware.ts
src/common/pipes/zod-validation.pipe.ts
src/common/interceptors/{logging,transform}.interceptor.ts   ← اسم ملف حرفي بأكواع (brace expansion اتكتب كاسم)
```
باقي مشاكل الاسم/المكان:
- `t.txt` في جذر المستودع بسطر `test`.
- `apps/package.json` اسمه `@church/utilities` (نفس اسم `packages/utilities`) — تعارض اسم في الـworkspaces.
- **`packages/` مفيهوش `package.json` خالص** في 5 مجلدات (`api-client`, `api-types`, `liturgical-theming`, `ui-components`, `utilities`) — يعني الـglob `packages/*` مش لاقي باكجات فعلية، وسكربت `generate:types` (`bun run --cwd packages/api-types generate`) **لازم يفشل**.

## Steps
- [x] 1. Create branch: `git checkout -b phase-01/sub-02/task-04-clean-placeholder-and-broken-files` from the up-to-date main.
- [x] 2. اصنع الملفين الصح مكان الـinterceptor المكسور: `src/common/interceptors/logging.interceptor.ts` و`src/common/interceptors/transform.interceptor.ts` — واحذف الملف ذي الأكواع. (المحتوى: تنفيذ فعلي مش placeholder — راجع `docs/01-architecture/SYSTEM_ARCHITECTURE.md` للسلوك المطلوب؛ لو السلوك مش محدد، **اسأل Abanob** عن شكل الـresponse envelope.)
  - اعتمد Abanob `{ data, meta: { timestamp, requestId } }` في `DEC-043`؛ interceptor يولد/يتحقق من request ID، يعيده في response header، ويسجل method/path/status/duration دون body/query.
- [x] 3. الـ6 ملفات الصفرية التانية: اختار واحدة من اتنين **وسجّلها قرار** — (أ) تنفيذ فعلي دلوقتي، أو (ب) حذفها لحد ما المرحلة اللي محتاجاها تطلبها (وهي: `phase-02` للـpipes، `phase-13` للـmiddleware). **متسابهاش صفرية** — الاختيار (أ) ولا (ب) بعد سؤال Abanob.
  - اختار Abanob حذفها الآن وإعادة إنشائها عند تنفيذ المرحلة المطلوبة؛ `DEC-044`.
- [x] 4. احذف `t.txt`.
- [x] 5. احذف `apps/package.json` المكرر، أو أعد تسميته لاسم واضح لو Abanob عايزه (اسأل قبل الحذف؛ الاسم المكرر دلوقتي ممكن يلخبط الـworkspace resolution).
  - حُذف `apps/package.json` و`packages/package.json` (اكتُشف أنه مكرر بنفس `@church/utilities` وخارج globs) بموافقة Abanob.
- [x] 6. أنشئ `package.json` لكل مجلد في `packages/` بالاسم الصح (`@church/api-client`, `@church/api-types`, `@church/liturgical-theming`, `@church/ui-components`, `@church/utilities`) مع `main` و`typecheck` script — استخرج الأسماء من `docs/01-architecture/PROJECT_STRUCTURE.md`.
  - أُضيف لكل حزمة `tsconfig.json` يرث من `tsconfig.base.json` كي يعمل typecheck؛ أُزيل `__placeholder` من entrypoints.
- [x] 7. شغّل `bun install` من جذر المستودع وتأكد إن `bun.lock` اتحدّث من غير أخطاء، وشغّل `bun run generate:types` وسجّل النتيجة (سكربت `generate` مش موجود في `packages/api-types` — متتنفّزش على الفاضي).
  - `bun install` ناجح وتعرّف على الحزم الستة (5 packages + backend). لم يُنفَّذ `bun run generate:types` لأن `packages/api-types` لا يحتوي `generate` script؛ لا يوجد generator حقيقي، وسُجل ذلك في `DEC-044`.
- [x] 8. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
  - `bunx turbo run lint --force`: ناجح (backend workspace؛ packages لا تحتوي lint scripts بعد).
  - `bunx turbo run typecheck --force`: **6/6 workspaces ناجحة**.
  - `bun run build`: ناجح.
  - `bun run test`: لا توجد test tasks مسجلة؛ صفر tasks، مسجل في `G-033`.
- [x] 9. Commit with a clear message, merge into main, delete the branch locally and remotely.
  - commit: `4cf64c6 fix(api): clean placeholders and register response interceptors`; merge: `1211700`; branch deleted locally and remotely.
- [x] 10. Tick this task in docs/PROGRESS.md.
