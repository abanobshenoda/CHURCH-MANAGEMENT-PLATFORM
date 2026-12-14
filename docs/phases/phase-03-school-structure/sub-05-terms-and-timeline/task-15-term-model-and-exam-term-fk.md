# Task 15: موديل التيرمات الأربعة وربط `Exam.term`
Depends on: [./task-14-academic-year-two-calendar-years.md](./task-14-academic-year-two-calendar-years.md)
Goal: التيرم يبقى صف في جدول ببداية ونهاية — و`Exam.term` النص الحر يتحول لـFK.

## الحقيقة المثبّتة الآن (2026-12-06)
| المكان | الواقع |
|---|---|
| `prisma/models/exam.prisma` | `term String @db.VarChar(50) // FIRST_TERM, SECOND_TERM, FINAL, etc.` — **نص حر** (G-024) |
| `prisma/models/` | **مفيش `Term` موديل** |
| `FR-RES-02` | «اختيار الفصل: **Term 1/2/3**/All» — **تلاتة مش أربعة** |
| `BR-ACA-02` | تسلسل الفترات `Study → Review → Exams → Break` و«No Overlap» — **ده الفترات مش التيرمات** |
| وصف Abanob | «4 تيرمات. كل تيرم = نص سنة تقويمية ببداية ونهاية» |

## النموذج المقترح (الأسماء موقوفة على G-029)
```prisma
model Term {
  id             String       @id @default(uuid()) @db.Uuid
  academicYearId String       @db.Uuid
  academicYear   AcademicYear @relation(fields: [academicYearId], references: [id], onDelete: Cascade)
  orderIndex     Int                              // 1..4
  slug           String       @db.VarChar(60)     // كود-اسم، من جدول مش enum
  nameAr         String       @db.VarChar(150)    // كما يقوله Abanob
  startDate      DateTime     @db.Date
  endDate        DateTime     @db.Date
  isActive       Boolean      @default(true)
  @@unique([academicYearId, orderIndex])
  @@index([academicYearId, startDate, endDate])
}
```

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-05/task-15-term-model-and-exam-term-fk` from the up-to-date main.
- [ ] 2. اقفل **G-029**: أسماء التيرمات، وهل «نص سنة» ثابت ولا أطوال مختلفة، والفواصل بينها. **متزرعش تيرمات من غير أسماء منه.**
- [ ] 3. **اسأله**: التيرمات 4 دايمًا ولا الجدول يقبل عدد مختلف كل سنة (زي اللجان — قرار G-005)؟ التوصية: **قابل للتعديل**، لأن «4» ممكن تتغير مع منهج سنة معينة.
- [ ] 4. **قبل تحويل `Exam.term` لـFK**: افحص القيم الموجودة فعليًا في قاعدة التطوير (`SELECT DISTINCT term FROM exams`) وسجّلها. **لو فيه بيانات، متعملش التحويل من غير ما يوافق Abanob** — تحويل عمود لـFK معناه قرار نقل بيانات.
- [ ] 5. اعمل الـmigration على مرحلتين منفصلتين: (1) إضافة `Term`؛ (2) `Exam.term` → `termId` FK. كل واحدة commit لوحدها عشان الرجوع يكون سهل.
- [ ] 6. **متشيلش** `Exam.maxScore/minScore/weight` هنا — دول بيتكلم عليهم في `phase-08` و`phase-09`.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
