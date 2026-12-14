# Task 07: الـdecorators والـguard
Depends on: [./task-06-permission-catalog.md](./task-06-permission-catalog.md)
Goal: `src/common/decorators/` و`src/common/guards/` (الاتنين فاضيين دلوقتي) فيهم تنفيذ فعلي، وكل endpoint محمي.

## الحقيقة المثبّتة الآن (تم الفحص)
```
src/common/decorators/   → (فاضي)
src/common/guards/       → (فاضي)
```
و`src/main.ts` (1323 بايت) مفيش فيه أي global guard. يعني كل endpoint حاليًا مكشوف.

## المبدأ المطبّق
`Deny by Default` + Explicit Allow — من `docs/04-features/BUSINESS_RULES.md`. ومعناه: نقطة النهاية اللي مالهاش صلاحية مسماة **مرفوضة**، مش مسموحة.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-02/sub-02/task-07-decorators-and-guard` from the up-to-date main.
- [ ] 2. ابنِ `PermissionsGuard` في `src/common/guards/permissions.guard.ts` يسأل: المستخدم → أدواره → صلاحيات أدواره → الـoverrides الخاصة بيه.
- [ ] 3. ابنِ `@Permissions(...)` في `src/common/decorators/permissions.decorator.ts` (bصmetadata)، و`@Public()` للنقاط اللي بلا مصادقة (لو فيها — **اسأل**؛ التوثيق ما بيقولش إن في endpoint عام في الـController).
- [ ] 4. سجّل `PermissionsGuard` كـ**global guard** في `app.module.ts` — عشان النسيان ما ينتهزش صلاحية.
- [ ] 5. **متكتبش رقم أو اسم صلاحية حرفي في منطق الـguard** — القبول بيتم من الكتالوج في قاعدة البيانات (قاعدة Abanob: الصلاحيات configurable).
- [ ] 6. غطّي نقاط نهاية المصادقة من [sub-01/task-04](../sub-01-users-and-auth/task-04-auth-endpoints.md) واختبر: بدون token → 401؛ بصلاحية ناقصة → 403.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
