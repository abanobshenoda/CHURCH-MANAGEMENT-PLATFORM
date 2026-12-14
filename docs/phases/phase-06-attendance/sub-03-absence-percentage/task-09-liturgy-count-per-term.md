# Task 09: عدد القداسات لكل تيرم
Depends on: [./task-08-absence-rate-service.md](./task-08-absence-rate-service.md)
Goal: حساب `liturgiesAttended` لكل عضو في التيرم — لحد «4 قداسات» في الأهلية (G-003/G-043).

## الحقيقة المثبّتة الآن
- `AttendanceSession` مربوط بـ`eventId` nullable، ومش مربوط بـ`termId` مباشرة — محتاج `phase-03` migration للـ`Term` وربط `SessionType = DIVINE_LITURGY`.
- `AttendanceRecord` فيه `status` — فلترة `PRESENT` + `SessionType = DIVINE_LITURGY`.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-06/sub-03/task-09-liturgy-count-per-term` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: الحد «4 قداسات» — **لكل تيرم** أم **لكل سنة دراسية**؟ (الأهلية بالتيرم، فالأرجح بالتيرم). **متحسمش لوحدك**.
- [ ] 3. في `AbsenceRateService` (task-08): أضف `liturgiesAttended` — فلترة `SessionType.slug = 'divine_liturgy'` + `status = PRESENT` + `termId`.
- [ ] 4. **اسأل Abanob**: القداس الفطري / قداس العيد — يحسب؟ (التوصية: أي جلسة `SessionType = DIVINE_LITURGY` تحسب، ما لم تستثني أنواعًا).
- [ ] 4. اختبر: عضو حضر 3 قداسات، عضو حضر 5 — وتأكد العداد.
- [ ] 5. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 6. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 7. Tick this task in docs/PROGRESS.md.
