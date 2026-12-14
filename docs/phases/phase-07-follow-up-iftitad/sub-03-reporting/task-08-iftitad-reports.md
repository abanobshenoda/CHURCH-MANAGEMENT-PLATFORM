# Task 08: Itifad reports
Depends on: [../sub-02-workflow/task-06-committee-oversight.md](../sub-02-workflow/task-06-committee-oversight.md)
Goal: تقارير الافتقاد للجنة والإدارة: حالة المهام، الغيابات المتكررة، نسبة الإكمال، وExport.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-07/sub-03/task-08-iftitad-reports` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: أنواع تقارير الافتقاد المطلوبة؟ (التوصية: 4 — حالة المهام، الغيابات المتكررة، نسبة إكمال اللجنة، مهام متأخرة). **متحسمش لوحدك**.
- [ ] 3. **اسأله عن الجمهور**: مين يقراها؟ (اللجنة؟ الكنترول؟ مسؤول الخدمة؟) — ده بيحدد الفلاتر والصلاحيات.
- [ ] 4. نفّذ `ItifadReportService`:
   - `getTaskStatusReport(committeeId, filters)` — المهام حسب الحالة/الأولوية.
   - `getRepeatedAbsenceReport(termId, threshold)` — أعضاء غابوا ≥ threshold جلسة.
   - `getCommitteeCompletionRate(committeeId, termId)` — نسبة المهام المكتملة.
   - `getOverdueTasks(committeeId)` — مهام فات موعدها.
- [ ] 5. Export: Excel + PDF (من مكتبات `phase-06/sub-04/task-11` — `exceljs` و`pdfkit`).
- [ ] 6. UI في `apps/controller`: صفحة تقارير الافتقاد مع الفلاتر (لجنة/تيرم/حالة/مدى) + أزرار تصدير.
- [ ] 7. اختبر: لجنة بتقارير صحيحة → Export Excel يفتح.
- [ ] 8. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 9. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 10. Tick this task in docs/PROGRESS.md.
