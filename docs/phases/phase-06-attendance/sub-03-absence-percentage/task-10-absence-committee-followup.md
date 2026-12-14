# Task 10: لجنة الغياب تتابع (Tasks + إشعارات)
Depends on: [./task-09-liturgy-count-per-term.md](./task-09-liturgy-count-per-term.md)
Goal: لجنة الغياب تتابع الغيابات المتكررة وتنشئ مهام `MissingTask` وترسل إشعارات — كما في وصفك («الغياب: تسجل الحضور فقط... للافتقاد»).

## الحقيقة المثبّتة الآن
- `MissingTask` و`MissingAssignee` موجودين في الموديلات.
- `phase-05` الإشعارات جاهزة (In-app، Email، WhatsApp).
- `phase-07` (الافتقاد) محتاجة قائمة غير الحاضرين من الحضور.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-06/sub-03/task-10-absence-committee-followup` from the up-to-date main.
- [ ] 2. ابنِ `AbsenceFollowupService` في `src/attendance/services/absence-followup.service.ts`:
   - `detectRepeatedAbsence(memberId, termId, threshold = 3)` → يرجع أعضاء غابوا ≥ threshold جلسات متتالية أو في التيرم.
   - `createMissingTasks(absentMembers[])` → لكل عضو: `MissingTask` بـ`type = ATTENDANCE`، `assignedTo = AbsenceCommittee members`، `priority = HIGH`.
   - `notifyCommittee(absentMembers[])` → إشعار In-app + WhatsApp (لو Opt-in) لأعضاء لجنة الغياب.
- [ ] 3. **Scheduler**: Cron يومي (أو بعد كل جلسة) يفحص الغيابات المتكررة — **اسأل Abanob** التوقيت.
- [ ] 4. لوحة لجنة الغياب في `apps/controller`: قائمة الغيابات المتكررة، إنشاء مهمة، إرسال إشعار، متابعة.
- [ ] 5. **اسأل Abanob**: حد التكرار (3 جلسات متتالية؟ 3 في التيرم؟) — **متحسمش لوحدك**.
- [ ] 6. اختبر: عضو غاب 3 جلسات متتالية → Task تنشأ → إشعار لجنة الغياب → متابعة.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
