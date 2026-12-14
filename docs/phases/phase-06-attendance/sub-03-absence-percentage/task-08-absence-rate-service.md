# Task 08: خدمة حساب نسبة الغياب
Depends on: [../sub-02-recording/task-07-one-record-per-session.md](../sub-02-recording/task-07-one-record-per-session.md)
Goal: خدمة تحسب `absenceRate(memberId, termId, sessionTypeId?)` — питается للـ`phase-09` (الأهلية) و`phase-07` (الافتقاد).

## الحقيقة المثبّتة الآن (G-003 / G-043)
- **مفيش منطق حساب نسبة الغياب/الحضور** في أي ملف.
- وصفك: «حضور > 50%»، «أقل من 4 قداسات» — **الحد لحضور القداس فقط؟ أم لكل الأنواع؟**
- `AttendanceRecord` فيه `status` (PRESENT/ABSENT/EXCUSED/LATE) — `EXCUSED` مش غيبة.
- `AttendanceSession` مربوط بـ`eventId` nullable، ومش مربوط بـ`termId` مباشرة — محتاج `sessionTypeId` + `termId` (راجع `phase-03` migration).

## النموذج المقترح (محتاج موافقة Abanob — G-043)
```typescript
interface AbsenceRateResult {
  totalSessions: number;        // الجلسات اللي العضو مفروض يحضرها (في التيرم/النوع)
  attendedSessions: number;     // PRESENT
  excusedSessions: number;      // EXCUSED
  absentSessions: number;       // ABSENT + LATE
  attendanceRate: number;       // attended / totalSessions * 100
  absenceRate: number;          // absent / totalSessions * 100
  liturgiesAttended: number;    // عدد القداسات (SessionType = DIVINE_LITURGY)
}
```

**أسئلة لازم تتقفل (G-043):**
1. النسبة تحسب على **كل أنواع الجلسات** أم **نوع معين**؟ (الحد «4 قداسات» بيعني القداس بس).
2. `EXCUSED` يدخل في الحضور أم يستثنى من القسمة؟ (التوصية: يستثنى من `totalSessions`).
3. `LATE` يحسب حضور أم غيبة؟ (التوصية: حضور مع تنبيه).
4. النسبة بتحسب **لكل تيرم** أم **لكل سنة دراسية**؟ (الأهلية بالتيرم).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-06/sub-03/task-08-absence-rate-service` from the up-to-date main.
- [ ] 2. **اسأل Abanob الأسئلة الأربع فوق** — متحسمش لوحدك.
- [ ] 3. بعد الموافقة: ابنِ `AbsenceRateService.calculate(memberId, termId, sessionTypeId?)` في `src/attendance/services/absence-rate.service.ts`.
- [ ] 3. الاستعلام: كل `AttendanceSession` في التيرم (via `event.termId` أو `AcademicPeriod`) + نوع الجلسة (via `SessionType`) → لكل جلسة، هل العضو فيه `AttendanceRecord`؟
- [ ] 4. Cache: نتيجة الحساب تتخزن في `MemberAbsenceSnapshot` (جدول جديد) أو في Redis مع TTL يوم — **اسأل Abanob** هل محتاج snapshot محفوظ للتاريخ (للتقرير في `phase-10`)؟
- [ ] 4. endpoint: `GET /attendance/absence-rate/:memberId?termId=&sessionTypeId=` — محمي بـ`@Permissions('attendance:view')`.
- [ ] 5. اختبر على حاوية الاختبار: عضو بحضور 80%، عضو بغياب 60%، عضو بـ4 قداسات — وتأكد الأرقام.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
