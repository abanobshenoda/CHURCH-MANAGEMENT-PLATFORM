# Task 12: تاريخ الحضور + فلترة
Depends on: [./task-11-attendance-reports.md](./task-11-attendance-reports.md)
Goal: صفحة تاريخ حضور العضو: آخر حضور، عدد الحضور في فترة، غيابات متكررة، تصفية وتصدير — كما في `ATTENDANCE_HISTORY.md`.

## الحقيقة المثبّتة الآن
`ATTENDANCE_HISTORY.md` موثق:
- **Member View**: تاريخ الحضور لعضو محدد.
- **Filters**: Date Range، Event، Class، Status (Present/Absent).
- **Stats**: Total Sessions، Attended، Absent، Attendance Rate %.
- **Patterns**: Consecutive Absences، Frequent Absence Days.
- **Export**: Excel، PDF.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-06/sub-04/task-12-attendance-history` from the up-to-date main.
- [ ] 2. ابنِ `AttendanceHistoryService.getMemberHistory(memberId, filters)` في `src/attendance/services/attendance-history.service.ts` — يرجع `{ records, stats, patterns }` كما في `ATTENDANCE_HISTORY.md` §4.
- [ ] 3. `stats`: Total Sessions، Attended، Absent، Rate %.
- [ ] 4. `patterns`: `detectConsecutiveAbsences(records)`، `detectFrequentAbsenceDays(records)`.
- [ ] 5. Frontend في `apps/controller`: Member Selector (Searchable) + Date Range + Filters (Event، Class، Status) + Table (Date، Event، Session، Status، Marked By) + Summary Cards + Export Buttons.
- [ ] 6. **اسأل Abanob**: هل `Frequent Absence Days` بيحسب يوم الأسبوع (مثلاً كل اثنين) أم تاريخ محدد؟ (التوصية: يوم الأسبوع).
- [ ] 7. اختبر: عضو بتاريخ حضور 6 شهور → Stats صحيح → Patterns يكشف غياب كل اثنين → Export Excel يفتح.
- [ ] 8. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 9. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 10. Tick this task in docs/PROGRESS.md.
