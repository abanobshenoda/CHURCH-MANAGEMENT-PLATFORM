# Task 04: نقاط نهاية login / logout / refresh / me
Depends on: [./task-03-token-issuance-and-rotation.md](./task-03-token-issuance-and-rotation.md)
Goal: أربع نقاط نهاية شغالة ومختبَرة على حاوية الاختبار، وشكل الاستجابة ثابت.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-02/sub-01/task-04-auth-endpoints` from the up-to-date main.
- [ ] 2. اقرأ `docs/01-architecture/SYSTEM_ARCHITECTURE.md` و`docs/04-features/shared/authentication/OVERVIEW.md` واستخرج المسارات والأسماء المكتوبة — **متخترعش مسارات من عندك**؛ لو مش مكتوبة، اقترح واسأل.
- [ ] 3. ابنِ `AuthController` بالنقاط الأربع، والـDTOs بـzod (المسار المرجعي: `src/common/pipes/zod-validation.pipe.ts` اللي قرار [phase-01/sub-02/task-04](../../phase-01-foundation/sub-02-workspaces-and-apps/task-04-clean-placeholder-and-broken-files.md) حدّد مصيرها).
- [ ] 4. افصل رسائل الخطأ: بيانات غلط، حساب مقفل (`lockedUntil`)، حساب غير نشط (`isActive`), refresh ملغي (`isRevoked`). **متقولش** للمستخدم أيه اللي صح بالظبط في بيانات الدخول.
- [ ] 5. `logout` يبطل الـrefresh الحالي (مش كل tokens المستخدم) — **اسأل Abanob**: هل الخروج يسحب كل أجهزة المستخدم؟ ده سلوك أمان مختلف.
- [ ] 6. `me` يرجع المستخدم + أدواره + صلاحياته المحسومة (بعد [sub-02/task-08](../sub-02-permissions-core/task-08-role-aggregation-and-override.md) يبقى الحساب كامل).
- [ ] 7. شغّل حاوية الاختبار `docker compose -f docker/docker-compose.test.yml up -d` (من قرار DEC-026) وشغّل الاختبارات عليها — **لا mock للقاعدة** (DEC-015).
- [ ] 8. اختبر سيناريو القفل: 5 محاولات فاشلة ثم محاولة صح → مرفوضة حتى انتهاء المدة.
- [ ] 9. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 10. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 11. Tick this task in docs/PROGRESS.md.
