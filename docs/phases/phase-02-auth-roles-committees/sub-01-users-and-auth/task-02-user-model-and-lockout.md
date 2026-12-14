# Task 02: موديل المستخدم وحقول القفل
Depends on: [./task-01-hash-algorithm-decision.md](./task-01-hash-algorithm-decision.md)
Goal: نتأكد إن `User` موجود فعليًا وكامل، ونضيف الناقص من غير ما نغيّر حاجة شغالة.

## الحقيقة المثبتة الآن
`prisma/models/user.prisma` موجود وفيه فعلًا: `churchId`, `email @unique`, `passwordHash`, `firstName`, `lastName`, `phone?`, `avatarUrl?`, `isActive`, `emailVerified`, `lastLoginAt?`, `failedAttempts @default(0)`, `lockedUntil?`, `deletedAt?`, `version`, `isArchived`. وعلاقات: `userRoles`, `permissionOverrides`, `refreshTokens`, `ownedClasses`, `taughtClasses`, `classes`, `controlledClasses`, `assignedMissingTasks`, `activityLogs`, `createdEvents`, `classTeachers`.

**الناقص مقابل `BR-AUTH-04`** (قفل 15 دقيقة بعد 5 محاولات فاشلة): مفيش ثابت للعدد 5 ولا مدة القفل في أي موديل أو إعداد. و`USER_ROLES.md` فيه أدوار مش مزروعة (G-019).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-02/sub-01/task-02-user-model-and-lockout` from the up-to-date main.
- [ ] 2. شغّل `bun run db:validate` من جذر المستودع وسجّل أي خطأ (بعد migration اللي اتعملت في `phase-01/sub-04/task-02`).
- [ ] 3. **اسأل Abanob عن `version`**: الحقل موجود (`@default(1)`) — استخدامه optimistic locking ولا رقم إصدار عرض؟ متغيّرش دلالته من نفسك.
- [ ] 4. حدّد مكان تخزين常数 الـ5 محاولات و15 دقيقة: إعداد في `Settings` (الموديل موجود) ولا ثابت إعداد في `src/config/app.config.ts`. لو `Settings`: **اسأل** عن الـgroup والـkey المتاحين في `docs/04-features/controller/settings/GENERAL_SETTINGS.md`.
- [ ] 5. نفّذ منطق القفل في خدمة المستخدم (زيادة `failedAttempts`، ضبط `lockedUntil`، إعادة الضبط عند نجاح) — السلوك من `docs/04-features/shared/authentication/OVERVIEW.md`.
- [ ] 6. سجّل قرار `Content Editor` و`Liturgy Operator` (G-019) في `gaps.md`، ومتزرعش دور من غير موافقة.
- [ ] 7. **متعملش** `prisma db push` ولا `migrate reset` — أي تغيير موديل يمر عبر `bun run db:migrate --name <اسم وصفي>`.
- [ ] 8. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 9. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 10. Tick this task in docs/PROGRESS.md.
