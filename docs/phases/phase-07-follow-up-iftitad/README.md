# Phase 07: Follow-up and Itifad

## Goal
تابع-up operations for absent members, committee oversight, and communication — including the 13-stage examination lifecycle, complaint resolution, and the 4 May celebrations (birthday greetings via WhatsApp).

## Why phase 07 is sixth
`phase-06` built the attendance system. `phase-07` follows because:
- `phase-08` (exams/grading) needs attendance data to mark non-attenders
- `phase-09` (qualification/promotion) calculates eligibility from attendance + grades + behavior
- `phase-10` (reports) summarizes everything from previous phases

## Reality Check (2026-12-06)
| Element | Status |
|---|---|
| `MissingTask` model | Present in `prisma/models/` (11 seed files) |
| `MissingTaskMember` | Present in `prisma/models/` |
| `AbsenceCommittee` | **Not yet** — G-042 |
| `AbsenceFollowupService` | **Not yet** — G-042 |
| Committee structure | **11 Committees** — `phase-02/sub-03/task-11` will seed them |
| `phase-07` workflows | **Not yet** — G-045+ |
| Birthday Committee UI | **Not yet** — `phase-05/sub-03/task-12` |

## Sub-phases
| Sub-phase | عنايتها |
|---|---|
| `sub-01-task-model` | Task model + itifad workflow |
| `sub-02-workflow` | Itifad task workflow + notification methods |
| `sub-03-reporting` | Itifad reports + notifications |

## Task index (title — depends on)
### sub-01-task-model
- Task 01: Task model definition — `../../phase-05-notifications/sub-02-templates-preferences/task-09-notification-preference.md`
- Task 02: Itifad task definition — dependent on `phase-03/sub-05/task-17` timeline template
- Task 03: Committee assignment model — `sub-02/task-03`

### sub-02-workflow
- Task 04: Itifad task workflow — `../sub-01/task-03`
- Task 05: Notification delivery (In-app/Email/WhatsApp) — `sub-02/task-06`
- Task 06: Committee oversight tasks — `sub-03/task-09`

### sub-03-reporting
- Task 07: Itifad report generation — `../sub-02/task-07`
- Task 08: Notification delivery workflow — `sub-02/task-08`
- Task 09: Itifad completion + fallback — `sub-03/task-10`

## Questions needing Abanob's decision (G-045+):
- Committee structure for itifad
- Notification delivery methods and templates
- Itifad completion criteria and fallback procedures

## Notes:
- `phase-07` depends on `phase-06` attendance system
- `phase-09` qualification depends on `phase-07` itifad data
- `phase-08` exams depends on `phase-06` attendance data
- Birthday Committee (`phase-05/sub-03/task-12`) overlaps with itifad workflow
- 13-stage examination lifecycle detailed in `phase-08`
- G-045+: Specific details on itifad workflow

## Task index (title — depends on)

### sub-01-task-model
- Task 01: Task model definition
- Task 02: Itifad task definition  
- Task 03: Committee assignment model

### sub-02-workflow
- Task 04: Itifad task workflow
- Task 05: Notification delivery
- Task 06: Committee oversight tasks

### sub-03-reporting
- Task 07: Itifad report generation
- Task 08: Notification delivery workflow
- Task 09: Itifad completion + fallback

Continue writing more phase-07 tasks.