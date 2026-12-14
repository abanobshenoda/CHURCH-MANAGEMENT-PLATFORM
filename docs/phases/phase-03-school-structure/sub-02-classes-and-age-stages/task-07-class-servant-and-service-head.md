# Task 07: خادم الفصل والمسؤول — حسم أدوار الفصل
Depends on: [./task-06-link-class-to-level-and-stage.md](./task-06-link-class-to-level-and-stage.md)
Goal: مكان واحد نجيب منه «خادم الفصل ده لمادة كذا»، وحسم «مسؤول الخدمة».

## المشكلة (G-030) — مثبّتة 2026-12-06
| المصدر | التمثيل |
|---|---|
| `CLASS_TEACHERS.md` §4 / `CLASS_CRUD.md` §7 | `ClassUser` + `enum ClassUserRole { OWNER, CONTROLLER, TEACHER }` — **توثيق بس، مفيش في الكود** |
| `prisma/models/class.prisma` | `ownerId`, `controllerId` على جدول الفصول + `teachers ClassTeacher[]` |
| `prisma/models/classTeacher.prisma` | `@@unique([classId, userId])` — **بلا `role`** |

وطرح Abanob (2026-12-05) أدوار **مش موجودة في أي مكان**:
- **«مسؤول الخدمة»**: بيكلّف الخدام بالفصول لكل مادة قبل التيرم بأسبوع، وبيوافق على أعذار التخلفات.
- **«خادم الفصل»**: بيتبلغ بمن لم يؤدّ الامتحان، وبيحدّد السلوك مع لجنة المتابعة.

## قرار لازم يخرج (اسأله — متفرضش)
1. `ClassTeacher` بحقل `role` (OWNER/CONTROLLER/TEACHER)؟ ولا `ClassUser` كما يقترح التوثيق؟ التوصية: **`ClassTeacher` + `role`** لأنه موجود فعلًا في الكود والـmigration أرخص.
2. **التعيين يبقى لكل مادة** — وده الأهم: «تكليف الخدام بالفصول **لكل مادة**» معناه إن `ClassTeacher` محتاج `subjectId`، لأن خادم ألحان ≠ خادم عقيدة في نفس الفصل. **متخليش** التعيين على مستوى الفصل بس.
3. «مسؤول الخدمة» و«خادم الفصل»: **صلاحية في جدول الصلاحيات** (صف `permission`) ولا مستوى الفصل ولا مستوى كل الفصول؟ التوصية حسب قراره G-005: **صف في جدول** — مش enum، مش hardcoded.
4. فصل ليه خادم واحد لكل مادة ولا أكتر؟ (BR-CLS-04: «معلم في أكتر من فصل» مسموح — بس العكس مش مكتوب.)

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-02/task-07-class-servant-and-service-head` from the up-to-date main.
- [ ] 2. اقفل النقط الأربع مع Abanob، وسجّل القرار برقم جديد في `PROJECT_DECISIONS.md`.
- [ ] 3. اعمل الـmigration: إضافة `role` و`subjectId` على `ClassTeacher` (بعد [sub-03/task-09](../sub-03-subjects/task-09-four-subjects-and-church-scope.md) يبقى المواد موجودة) — **اسأله**: المهمة دي بعد المواد ولا قبلها؟ لو المواد لسه متعملتش، `subjectId` مؤقتًا nullable ومطلوب ملؤه في `sub-03`.
- [ ] 4. نفّذ الاستعلام المرجعي `getClassServants(classId, subjectId)` في خدمة واحدة، وكل الكود بعدين يستعملها.
- [ ] 5. **متعملش** شاشة تعيين الخدام هنا — دي `phase-08/sub-02` (تعيين الخدام قبل التيرم بأسبوع). المرحلة دي بتجهّز البنية.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
