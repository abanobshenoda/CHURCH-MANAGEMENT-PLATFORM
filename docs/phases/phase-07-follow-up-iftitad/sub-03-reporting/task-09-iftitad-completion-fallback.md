# Task 09: Itifad completion + fallback
Depends on: [./task-08-iftitad-reports.md](./task-08-iftitad-reports.md)
Goal: معايير إغلاق مهمة الافتقاد + خط الرجوع لو ما اكتملتش — وكل ده قابل للضبط من الإعدادات مش في الكود.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-07/sub-03/task-09-iftad-completion-fallback` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: المهمة «اكتملت» يعني إيه بالظبط؟ (الخيارات: العضو رجع وحضر جلسة؟ تواصلنا مع الأب؟ سبب الغياب اتسجل؟) — **متحسمش لوحدك**.
- [ ] 3. **اسأله**: لو المهمة ما اكتملتش بعد فترة — بيتعمل إيه؟ (تصعيد؟ إغلاق بـ"لم يتواصل"؟ إحالة للكنترول؟).
- [ ] 4. نفّذ منطق الإغلاق/الرجوع في `ItifadOversightService` حسب القرارات — والحدود (مثلاً أيام قبل الرجوع) من `Setting` (`group = ACADEMIC` أو جديد) مش ثابت في الكود (قرار G-005).
- [ ] 5. سجّل كل حالة في `ActivityLog` + `Notification` (للعضو/الأب عند الإغلاق).
- [ ] 6. UI: حالة المهمة تعرض «مغلق: لم يتواصل» أو «مغلق: عاد وحضر» — حسب السبب.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
