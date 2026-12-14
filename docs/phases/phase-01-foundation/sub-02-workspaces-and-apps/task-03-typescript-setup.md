# Task 03: حسم إعداد TypeScript
Depends on: [./task-01-bun-vs-turborepo.md](./task-01-bun-vs-turborepo.md)
Goal: حزمة TypeScript واحدة واضحة، والـtypecheck في كل workspace ينادي عليها بنفس الطريقة.

## الحقيقة المثبتة الآن
في `package.json` الجذر، TypeScript مركّب بطريقتين في نفس الوقت:
```json
"@typescript/native": "npm:typescript@^7.0.2",
"typescript": "npm:@typescript/typescript6@^6.0.2",
```
وفي `backend/nestjs-api/package.json` الـtypecheck بياادي `tsc6 --noEmit --project tsconfig.json` (مش `tsc`). يعني `typescript` مش الحزمة الرسمية، فيه alias، والـ`tsconfig.base.json` مش متأكد مين بيقرأه.

## Steps
- [x] 1. Create branch: `git checkout -b phase-01/sub-02/task-03-typescript-setup` from the up-to-date main.
- [x] 2. شغّل `bun run typecheck` من جذر المستودع وسجّل الخرج بالحرف في `docs/gaps.md` (G-007) — متصحّحش قبل ما تعرف رسالة الغلط.
- [x] 3. حدّد مين بيستقبل الـ`tsc6` ومين بيستقبل `tsc`: `bunx tsc --version` و`bunx tsc6 --version` وسجّل الرقمين.
- [x] 4. **اسأل Abanob** قبل أي تغيير: نسخة TypeScript الرسمية واحدة امتى؟ (نسخة 6 ولا 7 ولا الرجوع لـ`typescript` الرسمية برقم مستقر). ده قرار تبعيات — **ممنوع降级 لحزمة من غير موافقة صريحة**.
  - وافق Abanob صراحة على `typescript@5.9.3` الرسمي، بما يشمل downgrade من إصدار 6 لتوافق `typescript-eslint@8.74.0`.
- [x] 5. بعد القرار: وحّد سكربت الـ`typecheck` في كل workspace (حالياً `backend/nestjs-api` هو **الوحيد** اللي فيه سكربت `typecheck` — الـ`apps/*` فاضية والـ`packages/*` مفيهاش `package.json` خالص، راجع [task-04](./task-04-clean-placeholder-and-broken-files.md)).
  - أزيلت alias packages من الجذر، ويستخدم backend الأمر `tsc --noEmit --project tsconfig.json`. لا توجد workspaces أخرى لديها `package.json` أو typecheck scripts بعد.
- [x] 6. تأكد إن `tsconfig.base.json` مرجع فعلي: كل `tsconfig.json` موجود يوريث منه بـ`extends`.
  - `backend/nestjs-api/tsconfig.json` يورث من `../../tsconfig.base.json`، و`tsconfig.build.json` يورث من `./tsconfig.json`.
- [x] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
  - `bunx turbo run lint --force` ناجح.
  - `bunx turbo run typecheck --force` ناجح بعد `bun run db:generate` (التوليد مطلوب لأن Prisma Client لم يكن متولدًا قبل الاختبار).
  - `bun run test` خرج بنجاح لكنه لم ينفّذ أي test tasks؛ لا توجد scripts اختبارات في workspace الحالي (G-033).
- [x] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
  - commit: `4cea1d2 build(types): standardize TypeScript compiler`; merge: `b385f90`; branch deleted locally and remotely.
- [x] 9. Tick this task in docs/PROGRESS.md.
