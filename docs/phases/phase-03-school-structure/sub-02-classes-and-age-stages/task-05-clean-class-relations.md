# Task 05: تنظيف علاقات `Class` (teacherId / studentId)
Depends on: [../sub-01-levels/task-01-level-model.md](../sub-01-levels/task-01-level-model.md)
Goal: الفصل ليه **طريق واحد** للتعليم وطريق واحد للطلاب — قبل ما نضيف مستوى ومرحلة.

## المشكلة المثبّتة (G-021 / C-06 / C-18) — فحص `prisma/models/` حرفيًا
في `class.prisma`:
```prisma
teachers    ClassTeacher[]   // الطريق الصح (junction)
memberClasses MemberClass[]  // الطريق الصح (junction)
examClasses ExamClass[]

teacherId String? @db.Uuid
teacher   User?   @relation("ClassTeacher", fields: [teacherId], references: [id])   ← مفتاح أجنبي طالب واحد على جدول الفصول
studentId String? @db.Uuid
student   User?   @relation("ClassStudents", fields: [studentId], references: [id])  ← مفتاح أجنبي طالب واحد
```
وفي `user.prisma` نفس اسم العلاقة مستعمل في مكان تاني:
```prisma
classes Class[] @relation("ClassStudents")
classTeachers ClassTeacher[]
```
أي `ClassTeachers` اسم علاقة **مستخدم في جهتين** ببنيتين مختلفتين. و`DATA_INTEGRITY.md` §3.6 بيعتمد على جدول `member_class_transfers` **غير موجود**.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-02/task-05-clean-class-relations` from the up-to-date main.
- [ ] 2. **اسأل Abanob قبل أي حذف**: `Class.studentId` و`Class.teacherId` ليهم قصد مقصود (مثلاً «مسؤول الفصل» و«طالب نموذجي») ولا بقايا scaffold؟ حذف عمود قرار schema — **متعملوش لوحدك**.
- [ ] 3. لو الاتنين بقايا: احذف العمودين من `class.prisma` وحدّث `user.prisma`، وسمّي العلاقات بشكل واضح ومختلف. لو ليهم قصد: ثبّت القصد في تعليق وفي `docs/02-database/RELATIONSHIPS.md` بملاحظة فوق الملف.
- [ ] 4. سجّل القرار برقم جديد في `docs/12-project-management/PROJECT_DECISIONS.md` (بعد حسم G-010 للترقيم).
- [ ] 5. تأكد بعد التنظيف إن `ClassTeacher` (`@@unique([classId, userId])`) و`MemberClass` (`@@unique([memberId, classId])`) **هما الطريقين الوحيدين**.
- [ ] 6. **متعملش** `prisma db push` — الـmigration بـ`bun run db:migrate --name clean_class_relations`. لو فيه بيانات في قاعدة التطوير، **اسأل** قبل حذف عمود.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
