# Task 14: سنة دراسية تمتد على سنتين تقويميتين
Depends on: [../sub-02-classes-and-age-stages/task-06-link-class-to-level-and-stage.md](../sub-02-classes-and-age-stages/task-06-link-class-to-level-and-stage.md)
Goal: `AcademicYear` موجود وكفاية كأساس — المهمة تتأكد من التسمية والمدى من غير ما تعيد اختراع حاجة شغالة.

## الحقيقة المثبّتة الآن (2026-12-06)
`prisma/models/academicYear.prisma` فيه: `churchId`, `name` (تعليق: `"2026-2027"`), `startDate @db.Date`, `endDate @db.Date`, `isCurrent`, `isArchived`، وعلاقات `periods`, `exams`. **هذا جيد** ويغطي «سنة تمتد على سنتين تقويميتين» لو الاسم والمدى مظبوطين.

`BR-ACA-01`: «سنة نشطة واحدة» — `isCurrent Boolean` بس **مش قيد فريد**، يعني نظريًا ممكن سنتين `isCurrent = true`. مفيش قيد في الـschema بيمنع ده.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-05/task-14-academic-year-two-calendar-years` from the up-to-date main.
- [ ] 2. **اسأل Abanob عن نمط الاسم**: `"2026-2027"` كما في تعليق الكود؟ ولا عنده تسمية كنسية/مدرسية تانية للسنة؟ متفرضش.
- [ ] 3. **اسأله عن بداية السنة**: السنة الدراسية بتبدأ فين حرفيًا (سبتمبر؟ توت/التقويم القبطي؟ شهر تاني؟) — ده لازم منه لأن التيرمات «نص سنة تقويمية» وكل جدول زمني في `phase-08` بيعتمد على أول تيرم. **متحطش تاريخ من عندك.**
- [ ] 4. **اسأله**: `BR-ACA-01` (سنة نشطة واحدة) تتنفّذ بقيد `@@unique` جزئي في PostgreSQL ولا في طبقة الخدمة؟ التوصية: **طبقة الخدمة + اختبار**، لأن القيد الجزئي صعب في Prisma. **قراره، مش قرارنا** — ده تغيير سلوك.
- [ ] 5. **متعملش** `Term` هنا — [task-15](./task-15-term-model-and-exam-term-fk.md).
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
