# Phase 03: School Structure

## Goal
المستويات الأربعة، الفصول مقسّمة بالمرحلة الدراسية، المواد الأربعة، منهج لكل فصل لكل مادة، وسنة دراسية بتعدّي سنتين تقويمية و4 تيرمات — كل واحد جدول قابل للضبط من الواجهة.

## ليه المرحلة دي تالت مرحلة
`phase-04` بتحط العضو في فصل داخل مستوى داخل تيرم. من غير الهيكل ده إضافة طفل هتبقى تسجيل بيانات بس، وكل مراحل الامتحان والأهلية (08، 09) هتفضل شغالة على جدول `Class` عام مالوش مستوى ولا منهج.

## الحقيقة المثبّتة الآن (2026-12-06، فحص `prisma/models/` مباشرة)
| العنصر | الواقع في الكود |
|---|---|
| المستويات | **مفيش `Level` موديل خالص** — ولا في `prisma/models/`، ولا في `enums.prisma` |
| `Class` | موجود: `churchId`, `name`, `description`, `imageUrl`, `ownerId`, `controllerId`, `isActive`, وعلاقات `memberClasses`, `teachers`, `examClasses`. **بلا `levelId`، بلا مرحلة دراسية، بلا منهج** |
| عيب في `Class` | فيه `teacherId`/`teacher` (relation `ClassTeacher`) **و** `teachers ClassTeacher[]` **و** `studentId`/`student` (relation `ClassStudents`) — أي مفتاح أجنبي **طالب واحد مكتوب على جدول الفصل نفسه**، وبجانبه `MemberClass`. راجع G-021 / C-06 |
| `Subject` | موجود: `name`, `code?`, `description?` وعلاقة `exams` بس. **بلا `churchId`** (مش مقيّد بكنيسة) وبلا مستوى وبلا علاقة بالفصول → G-023 |
| المناهج | **مفيش `Curriculum`، مفيش `Lesson`، مفيش `Hymn`** — صفر |
| `AcademicYear` | موجود: `name` (مثال "2026-2027")، `startDate`, `endDate`, `isCurrent` — تمام كأساس |
| `AcademicPeriod` | موجود: `name` (تعليق: STUDY, REVIEW, EXAMS, BREAK)، `startDate`, `endDate`, `displayOrder` — **بلا `periodType` enum** → G-025 |
| 4 تيرمات | **مش موجودين**. الأقرب: `Exam.term` = `String @db.VarChar(50)` بتعليق `FIRST_TERM, SECOND_TERM, FINAL, etc.` — **نص حر، من غير FK لجدول** → G-024 |
| `MemberClass` | `(memberId, classId, joinedAt)` بـ`@@unique([memberId, classId])` — **بلا تيرم/سنة دراسية وبلا تاريخ خروج**، فـ«فصل واحد في نفس السنة» (BR-CLS-02) غير قابلة للتطبيق → C-24 |
| `Setting` | `(churchId, key)` فريد، و`group` = GENERAL / ACADEMIC / NOTIFICATION / APPEARANCE — مكان طبيعي لإعدادات المدرسة |
| `enums.prisma` | `UserRoleType` (8 قيم) **معرّف ومستخدمش في أي مكان** — متوازي مع جدول `Role` الحقيقي → G-022 |

## معايير الخروج
- [ ] `Level` موديل + **4 مستويات** مزروعة بأسماء قالها Abanob (متختراش أسماء المستويات).
- [ ] `SchoolStage` موديل (مرحلة دراسية) والفصل مربوط بمرحلة، ومثال «فصل الشهيد أبانوب = حضانة» شغال فعليًا.
- [ ] `Class` مقيّم بمستوى ومرحلة، والفصل ليه servant واحد على الأقل لكل مادة.
- [ ] المواد الأربعة موجودة بحروفها: **طقس، قبطي، عقيدة، ألحان** (مش `COPT-101` ولا `MATH-201`).
- [ ] `Curriculum` مرتبط بـ(فصل + مادة)، ويقبل نسخ حسب التيرم إذا Abanob اختار التحريك بالتيرم.
- [ ] قائمة ألحان لكل فصل مستقلة — ألحان فصل ≠ ألحان فصل تاني.
- [ ] `AcademicYear` = فترة تمتد على **سنتين تقويميتين**، و**4 تيرمات** لكل سنة لكل واحد بداية ونهاية.
- [ ] الفترات (Study/Review/Exams/Break…) تبقى **جوه التيرم** كما قرر Abanob.
- [ ] `Exam.term` بقى FK لتيرم فعلي — مفيش نص حر.
- [ ] **مفيش قاعدة أهلية اتنفذت في المرحلة دي** — مكانها `phase-09` ومستنية قواعد Abanob (G-003).
- [ ] اللجان ما تستخدمش في هذه المرحلة كأسماء مكتوبة جوه الكود — جدول فقط (قرار 2026-12-05).
- [ ] `docs/PROGRESS.md` محدّث و`gaps.md` مقفولة أو محوّلة لقرارات.

## Sub-phases
| Sub-phase | عنايتها |
|---|---|
| `sub-01-levels` | المستويات الأربعة والانتقال بينها (placeholder، من غير حساب أهلية) |
| `sub-02-classes-and-age-stages` | المرحلة الدراسية + ربط الفصل بالمستوى + تنظيف علاقات `Class` |
| `sub-03-subjects` | المواد الأربعة وربطها باللجنة المالها |
| `sub-04-curricula` | منهج لكل فصل لكل مادة + قائمة الألحان |
| `sub-05-terms-and-timeline` | السنة السنتان + 4 تيرمات + الفترات جوه كل تيرم + قالب زمن دورة التيرم |

## Task index (title — depends on)
### sub-01-levels
- Task 01: موديل المستوى — `../../phase-02-auth-roles-committees/sub-03-committees/task-11-seed-eleven-committees.md`
- Task 02: زراعة المستويات الأربعة — `./task-01-level-model.md`
- Task 03: placeholder الانتقال بين المستويات (من غير حساب أهلية) — `sub-01/task-02`

### sub-02-classes-and-age-stages
- Task 04: موديل المرحلة الدراسية — `../sub-01-levels/task-02-seed-four-levels.md`
- Task 05: تنظيف علاقات `Class` (teacherId / studentId) — `../sub-01-levels/task-01-level-model.md`
- Task 06: ربط الفصل بالمستوى والمرحلة — `sub-02/task-04`, `sub-02/task-05`
- Task 07: خادم الفصل والمسؤول — حسم الأدوار على الفصل — `sub-02/task-06`
- Task 08: زراعة فصول نموذجية — `sub-02/task-07`

### sub-03-subjects
- Task 09: المواد الأربعة وحسم `churchId` — `../sub-02-classes-and-age-stages/task-06-link-class-to-level-and-stage.md`
- Task 10: لجنة المادة مالكة المنهج — `sub-03/task-09`

### sub-04-curricula
- Task 11: موديل المنهج — `../sub-03-subjects/task-09-four-subjects-and-church-scope.md`
- Task 12: منهج لكل فصل لكل مادة — `sub-04/task-11`
- Task 13: قائمة الألحان لكل فصل — `sub-04/task-12`

### sub-05-terms-and-timeline
- Task 14: سنة دراسية تمتد على سنتين تقويميتين — `../sub-02-classes-and-age-stages/task-06-link-class-to-level-and-stage.md`
- Task 15: موديل التيرمات الأربعة وربط `Exam.term` — `sub-05/task-14`
- Task 16: الفترات جوه كل تيرم — `sub-05/task-15`
- Task 17: قالب زمن دورة التيرم (2–3 أسابيع مناهج، أسبوع تعيين…) — `sub-05/task-16`

## أسئلة لازم تتقفل قبل التنفيذ
1. **أسماء المستويات الأربعة** وحروفها بالعربي — متختراش. (G-026)
2. **المرحلة الدراسية**: مستقلة عن سنة تعليم العضو (`BR-MEM-09`: Pre-Kindergarten → الجامعة) ولا مستخرجة منها؟ ومين اللي بيحدد مرحلة طفل جديد؟ (G-027)
3. المنهج بيتحرّك **بالسنة** ولا **بالتيرم**؟ (G-028)
4. التيرمات أسماؤها إيه بالظبط؟ والفترة «نص سنة تقويمية» ثابتة ولا كل تيرم ليه طول مختلف؟ (G-029)
5. `Class.studentId` المفتاح الأجنبي اللي على جدول الفصل — يتشال ولا ليه معنى قصده؟ (G-021)
