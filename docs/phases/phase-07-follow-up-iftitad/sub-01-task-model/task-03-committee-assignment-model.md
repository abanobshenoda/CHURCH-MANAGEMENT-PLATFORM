# Task 03: Committee assignment model
Depends on: [../task-01-task-model-definition.md](../../phase-07-follow-up-iftitad/sub-01-task-model/task-01-task-model-definition.md)
Goal: Assign tasks to committees — AbsenceCommittee, GradingCommittee, etc.

## Committee assignment structure (Mحتاج موافقة Abanob)
```prisma
model ItifadTaskAssignment {
  id          String   @id @default(uuid()) @db.Uuid
  taskId      String   @db.Uuid
  task        ItifadTask @relation(fields: [taskId], references: [id], onDelete: Cascade)
  committeeId String   @db.Uuid
  committee   Committee @relation(fields: [committeeId], references: [id], onDelete: Cascade)
  assignedBy  String   @db.Uuid // User who assigned
  assignedAt  DateTime @default(now()) @db.Timestamptz(6)
  completedAt DateTime?
  notes       String?
  @@unique([taskId, committeeId])
}
```

## Steps
- [ ] 1. Create branch: `git checkout -b phase-07/sub-01/task-03-committee-assignment-model` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: What committees are needed? (AbsenceCommittee, GradingCommittee, etc.) — **التوصية**: 3 committees minimum.
- [ ] 2. **اسأله عن CommitteeMembership relation**: هل ينضم ل `CommitteeMembership` الموجودة؟ أم جدول جديد؟ (التوصية: جدول `ItifadTaskAssignment` جديد).
- [ ] 3. اعمل migration بعد الموافقة.
- [ ] 3. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 4. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 5. Tick this task in docs/PROGRESS.md.