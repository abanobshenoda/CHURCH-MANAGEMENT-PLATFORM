# Task 10: Step 14 Review + Draft (localStorage + Server)
Depends on: [./task-09-step12-13-father-auto-children.md](./task-09-step12-13-father-auto-children.md)
Goal: ملخص شامل + Edit buttons ترجع للخطوة + Save Draft (localStorage + Server) + Submit — كما في `MEMBER_ADD_TIMELINE.md` Step 14.

## الحقيقة المثبّتة الآن
- Step 14: Collapsible Summary لكل قسم، Edit Button يرجع للخطوة المقابلة.
- Actions: «Save Draft» (localStorage + Server API)، «Save & Continue» (Submit)، «Cancel» (Confirm لو فيه Unsaved).
- `BR-TIMELINE-02`: Auto-save Draft كل 30 ثانية + عند تغيير الخطوة.
- `BR-TIMELINE-05`: Draft على السيرفر للاستئناف من أي جهاز.
- `BR-TIMELINE-07`: Draft يمسح تلقائيًا بعد Submit ناجح.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-04/sub-03/task-10-step14-review-draft` from the up-to-date main.
- [ ] 2. ابنِ `Step14_Review`: Accordion لكل خطوة (1–13) مع Edit Button → `goToStep(stepNumber)`.
- [ ] 3. نفّذ `useDraft` hook: localStorage (key: `addMemberDraft`) + Server API endpoints (save/get/clear) — الـbackend endpoints في `MEMBER_ADD_TIMELINE.md` §7.1.
- [ ] 4. Auto-save: `setInterval(saveDraft, 30000)` + `onStepChange` → `saveDraft()`.
- [ ] 6. Submit: `validateAll()` → لو true: POST `/members` → clear draft → redirect to Member Details.
- [ ] 7. **اسأل Abanob**: هل الـDraft يرتبط بالمستخدم (`userId`) أم بالجلسة؟ (التوصية: `userId`، عشان الاستئناف من جهاز تاني — `BR-TIMELINE-06`).
- [ ] 8. اختبر: Full 14-step flow → Draft saved → close browser → reopen → resume from same step → Submit → draft cleared.
- [ ] 9. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 10. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 11. Tick this task in docs/PROGRESS.md.
