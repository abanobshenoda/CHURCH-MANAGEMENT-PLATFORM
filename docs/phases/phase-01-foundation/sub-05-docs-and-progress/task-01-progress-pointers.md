# Task 01: pointer من ملفات التقدم القديمة لـ`docs/PROGRESS.md`
Depends on: [../sub-01-repo-and-git-rules/task-02-branch-and-merge-target.md](../sub-01-repo-and-git-rules/task-02-branch-and-merge-target.md)
Goal: مصدر واحد للتقدم، من غير حذف أي محتوى موجود.

## الحقيقة المثبتة الآن
`EXECUTION-TRACKER.md` (2026-12-03) بيقول «المرحلة الحالية P04» وكل الصناديق ⬜، بينما `PROJECT_PROGRESS.md` (2026-12-04) بيقول **P00–P02 مكتمل، P03/P04 جزئي، 7 معلّق، والميزات 0 من 36**. والـgit بيقول `abe1556 feat(db)...` و`cd868f1 feat(api)...` — أي شغل `P05` و`P06` اتعمل فعلاً والتتبع بيقول لم يبدأ.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-01/sub-05/task-01-progress-pointers` from the up-to-date main.
- [ ] 2. أضف في أول `docs/12-project-management/PROJECT_PROGRESS.md` سطر: «Progress is tracked in [`docs/PROGRESS.md`](../../PROGRESS.md). This file is kept as history.» — من غير حذف محتوى.
- [ ] 3. نفس السطر في أول `docs/13-execution/EXECUTION-TRACKER.md`.
- [ ] 4. سجّل في `docs/PROGRESS.md` حالة الأساس بالحقيقة من القرص (مش من التتبع القديم): `main-app` repo بـ6 commits على `main`، Prisma 39 model، `migrations/` فاضي، `apps/*` فاضي، backend scaffold موجود مع 7 ملفات صفر بايت.
- [ ] 5. **لا تحذف** `docs/13-execution/FEATURES/` (324 ملف): تبقى جنب الجديد كما اختار Abanob، وسجّل في `docs/gaps.md` (G-004) إن خطوتها `08-commit-pr.md` بتهدف لـ`develop` وده متعارض مع قرار الـmerge في `main`.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
