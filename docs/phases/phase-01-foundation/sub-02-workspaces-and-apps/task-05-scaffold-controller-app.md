# Task 05: عمل scaffold لتطبيق `apps/controller`
Depends on: [./task-02-app-count-and-names.md](./task-02-app-count-and-names.md)
Goal: أول تطبيق Next.js حيّ في `apps/` — من غيره مفيش مكان نحط فيه شاشة دخول أو أي UI في كل المراحل اللي بعد كده.

> **لماذا هذه المهمة أُضيفت بعد كتابة الشجرة:** `phase-01` كانت بتحسم عدد التطبيقات بس، و`apps/controller` فاضي تمامًا (مفيش `package.json` ولا `src` ولا `next.config`). أول UI مطلوب في `phase-02/sub-01/task-05`. الخطة القديمة فيها `foundation/P08-nextjs-scaffold.md` و`P09-frontend-backend-link.md` — دي المرجع، بس أرقامها وتواريخها قديمة (راجع G-014).

## الحقيقة المثبّتة الآن
- `apps/controller/` و`apps/deacons-website/` **مجلدات فاضية تمامًا** (تم الفحص).
- `docs/13-execution/PACKAGES.md` مثبّت على `next@^14.2` مع `create-next-app --no-turbopack` **وبجانبه Tailwind v4** (C-14) — محتاج تأكيد توافق قبل التثبيت.
- `turbo.json` فيه `"dev": { "cache": false, "persistent": true }` و`outputs` لـ`.next/**` في build.
- الـ5 حزم المشتركة لسه اتعملها `package.json` في [task-04](./task-04-clean-placeholder-and-broken-files.md).

## Steps
- [x] 1. Create branch: `git checkout -b phase-01/sub-02/task-05-scaffold-controller-app` from the up-to-date main.
- [x] 2. **اسأل Abanob قبل التثبيت**: نسخة Next.js الرسمية (14.x كما في `PACKAGES.md` ولا أحدث) وسياسة Turbopack. ده قرار تبعيات — **متثبتش نسخة تعارض التوثيق من نفسك**، وسجّل القرار برقم جديد في `PROJECT_DECISIONS.md`.
- [x] 3. أنشئ التطبيق في `apps/controller/` بالـTypeScript وApp Router، و`package.json` باسم `@church/controller` مع سكربتات `dev`, `build`, `lint`, `typecheck` عشان Turbo يشوفها.
- [x] 4. اضبط `next.config` بمنفذ تطوير مختلف عن `3000` لو Abanob اختار توزيعًا تاني — المرجع `docs/01-architecture/PROJECT_STRUCTURE.md` (بيحدد `controller` على 3000، بس بلا منافذ لباقي التطبيقات).
- [x] 5. اربط Tailwind v4 و`@church/ui-components` و`@church/liturgical-theming`، وفعّل RTL كلغة افتراضية حسب `docs/05-design-system/RTL_LTR.md`.
- [x] 6. اضبط `NEXT_PUBLIC_API_URL` ليشير للـbackend على 3001 (المتغير موجود في `.env.example`) — **متحطش قيمة في ملف `.env` من غير موافقة**.
- [x] 7. أضف `src/app/layout.tsx` و`src/app/page.tsx` وصفحة `/health-check` بسيطة بتعرض إن الاتصال بالـbackend نجح (المرجع `docs/13-execution/foundation/P09-frontend-backend-link.md`).
- [x] 8. شغّل `bun run dev` من الجذر وتأكد إن التطبيقين (backend + controller) بيقلعوا مع بعض.
- [x] 9. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [x] 10. Commit with a clear message, merge into main, delete the branch locally and remotely (`fbb5c1b`; env follow-up `3d7806f`).
- [x] 11. Tick this task in docs/PROGRESS.md.
