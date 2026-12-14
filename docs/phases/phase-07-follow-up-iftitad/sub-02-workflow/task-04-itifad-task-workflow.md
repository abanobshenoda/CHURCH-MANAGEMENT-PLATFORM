# Task 04: Itifad task workflow
Depends on: [../task-01-task-model-definition.md](../../phase-07-follow-up-iftitad/sub-01-task-model/task-01-task-model-definition.md)
Goal: Define the workflow for itifad tasks from creation to completion.

## Workflow stages (from Abanob):
1. Task creation after session ends → Task assigned to committee
2. Committee reviews task → Notification sent to member
3. Member completes task → Task marked COMPLETED
4. Committee reviews completion → Task escalated if needed
5. Final closure → Audit log

## Steps
- [ ] 1. Create branch: `git checkout -b phase-07/sub-02/task-04-itifad-task-workflow` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: What are the exact workflow stages? (4 stages minimum) — **التوصية**: 4 stages as above.
- [ ] 2. Define `ItifadTaskWorkflow` model with stages and transitions.
- [ ] 3. Implement `ItifadTaskService` with workflow methods: `start()`, `complete()`, `escalate()`, `close()`.
- [ ] 4. Implement notification delivery at each stage (In-app/Email/WhatsApp).
- [ ] 5. **اسأل Abanob**: What is the default duration for each stage? (التوصية: 3 days per stage, escalate after 7 days).
- [ ] 5. Implement `ItifadTaskService.startTimer(taskId)` for stage transitions.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 7. Tick this task in docs/PROGRESS.md.
