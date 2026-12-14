# Task 01: Task model definition
Depends on: [../../phase-06-attendance/sub-03-absence-percentage/task-08-absence-rate-service.md](../../phase-06-attendance/sub-03-absence-percentage/task-08-absence-rate-service.md)
Goal: Define the task model for itifad (follow-up) operations — what constitutes a "task" in the follow-up system, its lifecycle, and its relationship to members and committees.

## The task model (proposed structure)
```prisma
model ItifadTask {
  id            String   @id @default(uuid()) @db.Uuid
  churchId      String   @db.Uuid
  church        Church   @relation(fields: [churchId], references: [id], onDelete: Cascade)
  memberId      String   @db.Uuid
  member        Member   @relation(fields: [memberId], references: [id], onDelete: Cascade)
  committeeId   String   @db.Uuid
  committee     Committee @relation(fields: [committeeId], references: [id], onDelete: SetNull)
  taskType      String   // ABSENCE, GRADE, LITURGY, etc.
  title         String
  description   String?
  status        String   // PENDING, IN_PROGRESS, COMPLETED, ESCALATED
  priority      String   // HIGH, MEDIUM, LOW
  dueDate       DateTime?
  completedAt   DateTime?
  completedBy   String?
  createdAt     DateTime @default(now()) @db.Timestamptz(6)
  updatedAt     DateTime @updatedAt @db.Timestamptz(6)
  deletedAt     DateTime?
  isArchived    Boolean  @default(false)

  @@index([churchId, memberId, status])
  @@map("itifad_tasks")
}
```

## Key relationships:
- **Member**: The member who needs follow-up
- **Committee**: The committee assigned (AbsenceCommittee, GradingCommittee, etc.)
- **TaskType**: Categorizes the type of follow-up needed
- **Status**: Workflow state (PENDING → IN_PROGRESS → COMPLETED → ESCALATED)

## Steps
- [ ] 1. Create branch: `git checkout -b phase-07/sub-01/task-01-task-model-definition` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: What task types are needed? (ABSENCE for missed sessions, GRADE for grades, LITURGY for liturgy attendance, etc.) **التوصية**: 4 task types minimum.
- [ ] 3. **اسأله عن الحالة (status) progression**: PENDING → IN_PROGRESS → COMPLETED → ESCALATED؟ أم حالة أبسط؟
- [ ] 4. **اسأله عن الأولوية**: HIGH/Medium/LOW — هل ترتبط بمستوى العضو أو اللجنة؟ **التوصية**: HIGH للمهام المتأخرة، MEDIUM للمهام الروتينية.
- [ ] 4. اعمل migration: `bun run db:migrate --name add_itifad_task_model`.
- [ ] 5. **اسأله**: هل المهام ترتبط بجلسة واحدة، أم بفاعلية كاملة، أم ب نطاق العضو؟ (التوصية: عضو + جلسة + نوع المهمة).
- [ ] 5. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 6. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 7. Tick this task in docs/PROGRESS.md.
