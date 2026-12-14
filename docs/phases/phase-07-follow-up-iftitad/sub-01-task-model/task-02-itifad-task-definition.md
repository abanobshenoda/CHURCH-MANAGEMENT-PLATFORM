# Task 02: Itifad task definition
Depends on: [./task-01-task-model-definition.md](../../phase-07-follow-up-iftitad/sub-01-task-model/task-01-task-model-definition.md)
Goal: Define itifad task types and their relationship to the 13-stage examination lifecycle.

## Task types needed (from Abanob's 13-stage lifecycle):
1. **ABSENCE** — Member missed sessions, need to follow up on absence reasons
2. **GRADE** — Grade-related follow-up (low grades, make-up exams)
3. **LITURGY** — Liturgy attendance follow-up
4. **COMMITTEE** — Committee-related follow-up (AbsenceCommittee, etc.)

## Itifad workflow stages (from Abanob's 13-stage lifecycle):
1. Task creation after session ends
2. Committee assignment
3. Member notification
4. Follow-up actions
5. Completion or escalation

## Steps
- [ ] 1. Create branch: `git checkout -b phase-07/sub-01/task-02-itifad-task-definition` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: What task types are needed? (4 types above minimum) — **متفرضش**, والتوصية: 4 types minimum.
- [ ] 3. **اسأله عن حالة المهمة**: progression PENDING → IN_PROGRESS → COMPLETED → ESCALATED؟ **التوصية**: الحالة تتدرج.
- [ ] 4. **اسأله عن الأولوية**: HIGH/Medium/LOW — وهل ترتبط بمستوى العضو أو اللجنة؟ **التوصية**: HIGH للمهام المتأخرة.
- [ ] 5. Add taskType and status fields to ItifadTask model (task-01).
- [ ] 5. Add seed data for task types in `phase-07/sub-01`.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
