# Phase 04: Members and Families

## Goal
نحن نكمل بيانات العضو والعائلة: الـ14 خطوة إضافة عضو، ربط الطفل بالولي، ضبط السلوك، وفلترة الأعضاء — وبناءً على الهيكل المدرسي اللي اتعمل في `phase-03` (مستويات، فصول، مراحل، مواد، تيرمات).

## ليه المرحلة دي رابعة
`phase-03` عملت الفصول والمستويات والمواد والتيرمات. العضو بيتحط في **فصل** داخل **مستوى** داخل **تيرم**، والعائلة بتيجي معاه. `phase-05` (الإشعارات) و`phase-06` (الحضور) و`phase-07` (الافتقاد) كلها بتقرأ العضو وعائلته. ومن غير بيانات العضو والفصل متكاملة، مفيش حد يكتب حضور ولا امتحان.

## الحقيقة المثبّتة الآن (2026-12-06، فحص `prisma/models/` + التوثيق)
| العنصر | الواقع في الكود |
|---|---|
| `Member` | موجود بالكامل: 4 أسماء، `nationalId` + `nationalIdHash`، العنوان، التعليم، العمل، المعلومات الروحية (رتبة شماس، `behaviorDegree @default(10)`)، `memberClasses`، `familyMembers`، `attendanceRecords`، `grades` — **بلا `userId`** (G-018) |
| `Family` | موجود: `headId`، `address`، `phone`، `familyMembers` |
| `FamilyMember` | موجود: `memberId @unique`، `roleInFamily` (FATHER/MOTHER/SON/DAUGHTER/OTHER) — **بلا `userId` على الأب/الأم** |
| `MemberClass` | `(memberId, classId, joinedAt)` بـ`@@unique([memberId, classId])` — **بلا `termId` / `academicYearId` / `endsAt`** (C-24) |
| National ID | منطق التحقق والاستخراج موثّق في `MEMBER_ADD_TIMELINE.md` Step 3 — **مفيش كود منفّذ** |
| الـ14 خطوة | موثّقة تفصيليًا في `MEMBER_ADD_TIMELINE.md` — **مفيش أي component منفّذ** |
| Family Tree | موثق في `MEMBER_FAMILY.md` مع Headship Transfer — **مفيش React Flow component** |
| Filter/Search | `MEMBER_FILTERS.md` فيه 16+ فلتر — **مفيش UI** |
| سلوك | `behaviorDegree` موجود، ومطلوب في الأهلية (G-003) — **مفيش شاشة تعيين سلوك** |

## معايير الخروج
- [ ] الـ14 خطوة إضافة عضو شغالة (Validation + Draft + National ID auto-extract + Father auto-add children).
- [ ] Family Tree شغال: عرض الشجرة، إضافة/حذف عضو، نقل رئاسة العائلة (Headship Transfer) مع Sync العنوان/التليفون + Audit Log.
- [ ] `MemberClass` يقبل `academicYearId` + `termId` + `endsAt` — وترحيل البيانات القديمة لو وجدت.
- [ ] فلترة الأعضاء بـ16+ معيار شغالة + Search.
- [ ] `behaviorDegree` شاشة تعيين من خادم الفصل + لجنة السلوك، والقيمة بتتكتب في `Member`.
- [ ] ربط `Member.userId` محسوم (G-018) — لو Abanob اختار الحساب المستقل للطفل.
- [ ] كل تغيير على عضو/عائلة يسجل في `ActivityLog` (الموديل موجود).
- [ ] `docs/PROGRESS.md` محدّث، و`gaps.md` مقفولة أو محوّلة لقرارات.

## Sub-phases
| Sub-phase | عنايتها |
|---|---|
| `sub-01-member-model` | تنظيف موديل العضو: `userId` (G-018)، `behaviorDegree` مصدره، الترحيل لو فيه بيانات |
| `sub-02-families` | تنظيف عائلة: `headId` على `Family`، `FamilyMember.userId` للأب/الأم، نقل presidency |
| `sub-03-add-member-flow` | الـ14 خطوة: Stepper + Validation + Draft + National ID + Father auto-add children |
| `sub-04-class-placement` | ربط العضو بالفصل عبر `MemberClass` مع `academicYearId`/`termId`/`endsAt`، فلترة الأعضاء |

## Task index (title — depends on)
### sub-01-member-model
- Task 01: حسم `Member.userId` وحساب الطفل — `../../phase-02-auth-roles-committees/sub-04-resource-scope/task-16-parent-children-scope.md`
- Task 02: `behaviorDegree` — مين يعيّنه، نطاقه، وشاشة التعيين — `../sub-01-member-model/task-01-member-userid-decision.md`
- Task 03: ترحيل `nationalId`/`nationalIdHash` لو فيه بيانات — `../sub-01-member-model/task-02-behavior-degree-decision.md`

### sub-02-families
- Task 04: `Family.headId` و`FamilyMember.userId` للأب/الأم — `../sub-01-member-model/task-01-member-userid-decision.md`
- Task 05: Headship Transfer + Sync + Audit — `sub-02/task-04`
- Task 06: عائلة الأرملة / الطلاق / تقسيم العائلة — `sub-02/task-05`

### sub-03-add-member-flow
- Task 07: Stepper container + 14 step components — `../sub-02-families/task-05-headship-transfer.md`
- Task 08: Step 3 National ID validation + auto-extract — `sub-03/task-07`
- Task 09: Step 12/13 Father Role + Auto-add children — `sub-03/task-08`
- Task 10: Step 14 Review + Draft (localStorage + Server) — `sub-03/task-09`
- Task 11: Step 4 Address Map tab — `sub-03/task-10`

### sub-04-class-placement
- Task 12: `MemberClass` migration: إضافة `academicYearId`, `termId`, `endsAt` — `../../phase-03-school-structure/sub-05-terms-and-timeline/task-15-term-model-and-exam-term-fk.md`
- Task 13: وضع عضو في فصل + Transfer + History — `sub-04/task-12`
- Task 14: فلترة الأعضاء (16+ معيار + Search) — `sub-04/task-13`

## أسئلة لازم تتقفل قبل التنفيذ
1. **G-018**: `Member.userId` — الطفل ليه حساب مستقل، ولا الوصي هو الحساب؟
2. **G-003 / السلوك**: `behaviorDegree` مين يعيّنه (خادم الفصل + لجنة السلوك؟)، و«ممتاز» = كام؟ وأين تكتب في `phase-09`؟
3. **G-024 / C-24**: `MemberClass` ترحيل البيانات القديمة — هل فيه عضويات حالية في قاعدة التطوير؟
4. **National ID package**: `egyptian-nationalid` (DEC-011) — هو المرجع، ولا نكتب تحقق من الصفر؟
5. **Family edge cases**: طلاق → تقسيم عائلة؟ أرملة → نقل رئاسة؟ (MEMBER_FAMILY.md §11 بيقترح Archive Old + Create New).
