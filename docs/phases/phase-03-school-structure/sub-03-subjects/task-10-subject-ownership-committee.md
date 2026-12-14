# Task 10: لجنة المادة مالكة المنهج
Depends on: [./task-09-four-subjects-and-church-scope.md](./task-09-four-subjects-and-church-scope.md)
Goal: كل مادة مربوط بلجنة المادة المالها — بدون ما نكتب اسم اللجنة في الكود.

## ليه المهمة دي ضرورية
وصف Abanob للـworkflow بيعتمد على ده بالحرف:
- «تجهيز المناهج والزمن قبل التيرم بأسبوعين‑3 **بالمسؤولين عن المناهج**»
- «تقديم للمراجعة **بلجان المواد** (لجنة الألحان بتكتب بتاعتها)»
- «التصحيح **بلجان المواد** وإدخال الدرجات **بالكنترول**»
- «ألحان **دايمًا شفهي**، ولجنة الألحان بتحدّد درجات كل لحن لكل فصل»

كل جملة من دول محتاجة نجيب «لجنة المادة دي» من القاعدة. دلوقتي مستحيل: لا نموذج لجنة في الكود (`phase-02/sub-03`)، ومفيش ربط بين `Subject` وأي لجنة.

## المقصود في الـschema
```prisma
model SubjectCommittee {
  id          String     @id @default(uuid()) @db.Uuid
  subjectId   String     @db.Uuid
  subject     Subject    @relation(fields: [subjectId], references: [id])
  committeeId String     @db.Uuid
  committee   Committee  @relation(fields: [committeeId], references: [id])
  role        String     // e.g. 'owner' | 'reviewer' — من جدول، مش enum
  @@unique([subjectId, committeeId, role])
}
```

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-03/task-10-subject-ownership-committee` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: «المسؤول عن المناهج» في تجهيز التيرم — هو لجنة المادة ولا خادم المادة في الفصل؟ دول اتنين مختلفين والجملة بتاعته تحتمل الاتنين. **متفرضش**.
- [ ] 3. **اسأله**: هل مادة واحدة ليها أكتر من لجنة (مثلاً عقيدة بتراجعها لجنة عقيدة + الكنترول)؟ والفرق بين «مالك» و«مراجع» بيتسجل إزاي؟
- [ ] 4. **متعملش `role` كـenum** — قراره (G-005): الأسماء جداول. لو `role` ثابت لازم يكون، اسأله يفضّل جدول `committee_roles` ولا صف في `permissions`.
- [ ] 5. **اسأله عن ألحان تحديدًا**: «لجنة الألحان بتكتب امتحانها بنفسها» معناه لجنة `alhan` بتتخطى مرحلة المراجعة؟ ولا هي المراجع؟ ده بيحدد `phase-08/sub-05`.
- [ ] 6. اعمل الـmigration بعد موافقته، وربط المهمة بمصفوفة صلاحيات اللجان في [phase-02/sub-03/task-12](../../phase-02-auth-roles-committees/sub-03-committees/task-12-committee-permissions-matrix.md).
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
