# Task 16: الفترات جوه كل تيرم
Depends on: [./task-15-term-model-and-exam-term-fk.md](./task-15-term-model-and-exam-term-fk.md)
Goal: `AcademicPeriod` يبقى موجود تحت التيرم — حسب قرار Abanob: «الفترات دي تبقى جوه كل تيرم».

## الحقيقة المثبّتة الآن (2026-12-06)
| المكان | الواقع |
|---|---|
| `prisma/models/academicPeriod.prisma` | مربوط بـ`academicYearId` مباشرة — **مفيش `termId`** (G-025) |
| نفس الملف | `name String @db.VarChar(100) // STUDY, REVIEW, EXAMS, BREAK, etc.` — **نص حر، من غير `periodType`** |
| `ACADEMIC_PERIODS.md` §2 | 5 أنواع بألوان: STUDY (أخضر)، REVIEW (برتقالي)، EXAMS (أحمر)، BREAK (أزرق)، CUSTOM (بنفسجي) — **الألوان مش مخزّنة في الموديل** |
| `ACADEMIC_PERIODS.md` §3 | «لا تداخل في التواريخ بين فترات نفس السنة» + «End Date فترة N + 1 Day = Start Date فترة N+1» — **ولا تحقق منفّذ** |

**قرار Abanob (2026-12-05) يلغي الترتيب القديم**: الفترات ما تبقىوش تحت السنة مباشرة، تبقى داخل تيرم. يعني `academicPeriod.academicYearId` ممكن يفضل للتوافق، والصحيح `termId` هو المرجع. **متشيلش العمود من غير ما يقوله** (راجع task-15 خطوة 4 عن تغيير موديلات فيها بيانات).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-05/task-16-periods-inside-each-term` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: كل تيرم ليه نفس مجموعة الفترات (دراسة/مراجعة/امتحانات/عطلة)؟ ولا في تيرم من غير فترة امتحانات؟ ومتى «BREAK» تبقى جوه التيرم ولا بينهم؟ ده يحدد هل `termId` إجباري ولا اختياري.
- [ ] 3. **اسأله عن الـ5 أنواع**: هل تبقى ثابتة (`CUSTOM` محتاجها فعلًا؟) ولا تبقى جدول `period_types` زي اللجان؟ **التوصية حسب قراره G-005: جدول**، لأنه قال الأسماء تبقى قابلة للتوسّع. **متعملش enum من نفسك.**
- [ ] 4. **اسأله عن الألوان**: `ACADEMIC_PERIODS.md` مطلوبة ألوان ثابتة لكل نوع — تتحفظ فين (جدول الأنواع؟ الإعدادات؟ `Setting` group = ACADEMIC موجود)؟ **متحوّلش الألوان hardcoded في الـUI** من غير مكان تخزين متفق عليه.
- [ ] 5. نفّذ التحققين المطلوبين في `ACADEMIC_PERIODS.md` §3 (عدم التداخل + تتابع الأيام) **داخل التيرم الواحد**، باختبارات على حاوية الاختبار (DEC-015: لا mock).
- [ ] 6. **اسأله**: لو فترة اتداخلت، الواجهة تمنع الحفظ ولا تحفظ مع تنبيه؟ ده سلوك UX — متفرضش.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
