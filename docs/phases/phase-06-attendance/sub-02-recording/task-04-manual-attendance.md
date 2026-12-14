# Task 04: يدوي (3 Tabs + Search + Bulk + Add Missing Task)
Depends on: [../sub-01-session-types/task-03-absence-committee.md](../sub-01-session-types/task-03-absence-committee.md)
Goal: واجهة تسجيل الحضور اليدوية بـ3 Tabs (Absents/Attends/All) + Search + Bulk Mark + Add Missing Task — كما في `ATTENDANCE_MANUAL.md`.

## الحقيقة المثبّتة الآن
`ATTENDANCE_MANUAL.md` موثق تفصيليًا:
- **3 Tabs**: Absents (Mark Present, Contact, Add Missing Task) / Attends (Undo) / All (Filter + Export).
- Search: Name / Mobile / National ID.
- Add Member Not in Event: يفتح Member Search → يضاف للحدث + يسجل حضور.
- Bulk Mark: Select Multiple → "Mark All Present".
- Filter: Class، Gender، Search.
- Export: Present/Absent مع Classes Filter.

**مفيش كود منفّذ** — `AttendanceRecord` و`AttendanceSession` موجودين في DB، بس مفيش Service/UI.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-06/sub-02/task-04-manual-attendance` from the up-to-date main.
- [ ] 2. ابنِ `AttendanceService.markManual(sessionId, memberId, status, markedBy, notes)` — يتحقق من `unique([sessionId, memberId])`، يخلّق `AttendanceRecord`.
- [ ] 3. ابنِ `AttendanceService.bulkMark(sessionId, memberIds[], status, markedBy)` — transaction لكل عضو.
- [ ] 4. ابنِ `AttendanceService.addMissingTaskFromAttendance(sessionId, memberId, markedBy)` — يخلق `MissingTask` للعضو الغايب (يربط بـ`phase-07`).
- [ ] 4. ابنِ Backend endpoints: `POST /attendance/sessions/:id/manual` (single)، `POST /attendance/sessions/:id/manual/bulk`، `GET /attendance/sessions/:id/records` مع الفلاتر.
- [ ] 5. ابنِ Frontend في `apps/controller`: Modal بـ3 Tabs (Absents/Attends/All) كما في `ATTENDANCE_MANUAL.md` §2 — Search، Bulk Select، Add Missing Task button.
- [ ] 6. **اسأل Abanob**: «Add Member Not in Event» — يفتح Member Search Modal أم Member Add Timeline؟ (التوصية: Search بس، لأن الإضافة بتاعة `phase-04`).
- [ ] 7. اختبر: Session مفتوحة → Mark Present/Absent → Bulk Mark 10 أعضاء → Add Missing Task لغياب → تحقق `AttendanceRecord` في DB.
- [ ] 8. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 9. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 10. Tick this task in docs/PROGRESS.md.
