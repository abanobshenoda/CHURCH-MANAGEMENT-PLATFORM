# Task 07: Itifad report generation
Depends on: [../sub-02-workflow/task-06-committee-oversight.md](../sub-02-workflow/task-06-committee-oversight.md)
Goal: مولّد تقارير الافتقاد: يجمع البيانات من المهام والحضور وينتج تقارير للجنة والإدارة — وبيغذي `phase-10` (التقارير النهائية).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-07/sub-03/task-07-iftitad-report-generation` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: أنواع التقارير المطلوبة؟ (التوصية: حالة المهام، الغيابات المتكررة، نسبة إكمال اللجنة، المهام المتأخرة). **متحسمش لوحدك**.
- [ ] 3. **اسأله عن الجمهور**: مين يقراها (اللجنة / الكنترول / مسؤول الخدمة)؟ — بيحدد الفلاتر والصلاحيات.
- [ ] 4. نفّذ `ItifadReportService` في `src/iftitad/services/iftitad-report.service.ts`:
   - `getTaskStatusReport(committeeId, filters)` — حسب الحالة/الأولوية.
   - `getRepeatedAbsenceReport(termId, threshold)` — أعضاء غابوا ≥ threshold.
   - `getCommitteeCompletionRate(committeeId, termId)`.
   - `getOverdueTasks(committeeId)`.
- [ ] 5. Export: Excel + PDF (استخدم مكتبات `phase-06/sub-04/task-11` — `exceljs` و`pdfkit`).
- [ ] 6. UI في `apps/controller`: صفحة تقارير الافتقاد + فلاتر (لجنة/تيرم/حالة/مدى) + أزرار تصدير.
- [ ] 7. اختبر على حاوية الاختبار: لجنة بمهام متنوعة → تقرير صحيح → Export يفتح.
- [ ] 8. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 9. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 10. Tick this task in docs/PROGRESS.md.
