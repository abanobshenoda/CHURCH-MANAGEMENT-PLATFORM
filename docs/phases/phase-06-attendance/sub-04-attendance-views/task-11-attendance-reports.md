# Task 11: تقارير الحضور (5 أنواع + Export)
Depends on: [../sub-03-absence-percentage/task-10-absence-committee-followup.md](../sub-03-absence-percentage/task-10-absence-committee-followup.md)
Goal: 5 أنواع تقارير + Export Excel/PDF — كما في `ATTENDANCE_REPORTS.md`.

## الحقيقة المثبّتة الآن
`ATTENDANCE_REPORTS.md` موثق:
| Report | Description |
|---|---|
| Session Report | حضور جلسة واحدة: Present/Absent، نسب، قائمة |
| Event Report | جميع جلسات فعالية، اتجاهات الحضور |
| Member Report | حضور عضو محدد عبر الوقت |
| Class Report | حضور فصل، معدلات، غيابات متكررة |
| Trend Report | اتجاهات الحضور عبر الوقت (أسبوعي/شهري) |

**Features**: Filters (Date Range، Event، Class، Member)، Visualizations (Bar/Line/Pie Charts)، Export (Excel، PDF)، Scheduled Reports (يومي/أسبوعي/شهري بالإيميل).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-06/sub-04/task-11-attendance-reports` from the up-to-date main.
- [ ] 2. ثبّت `exceljs` (Excel) و`pdfkit` أو `@react-pdf/renderer` (PDF) و`recharts` (Charts) في `apps/controller`.
- [ ] 3. ابنِ `AttendanceReportService` في `src/attendance/services/attendance-report.service.ts`:
   - `generateSessionReport(sessionId)` — Present/Absent/Rate + List.
   - `generateEventReport(eventId)` — جميع الجلسات + اتجاهات.
   - `generateMemberReport(memberId, filters)` — تاريخ العضو + Stats + Patterns.
   - `generateClassReport(classId, termId)` — معدلات الفصل + غيابات متكررة.
   - `generateTrendReport(filters)` — بيانات عبر الوقت لـCharts.
- [ ] 4. Export: `toExcel(reportData)`، `toPDF(reportData)` — باستخدام `exceljs` و`pdfkit`.
- [ ] 5. **Scheduled Reports**: Cron job (BullMQ) يرسل بالإيميل (SendGrid من `phase-05`) — **اسأل Abanob** الجدولة (يومي/أسبوعي/شهري) والمستلمين.
- [ ] 6. Frontend في `apps/controller`: Reports Page مع Filters، Charts (recharts)، Export Buttons.
- [ ] 7. **اسأل Abanob**: هل `Trend Report` بالتيرم أم بالسنة؟ وما أنواع الـCharts المفضلة؟
- [ ] 8. اختبر: Session Report → Export Excel/PDF → يفتح صحيح؛ Trend Report → Chart يظهر.
- [ ] 9. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 10. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 11. Tick this task in docs/PROGRESS.md.
