# Task 15: حارس مستوى الفصل
Depends on: [./task-14-scope-model.md](./task-14-scope-model.md)
Goal: خادم فصل يشوف فصوله هو، ومش فصول غيره — وده الشرط اللي كل لجان الامتحانات والحضور محتاجاه.

## ليه المهمة في `phase-02` ومتأجلة لمرحلة تانية
`USER_ROLES.md` نفسه بيقول `Teacher → Class-scoped`، ولجنة الغياب في وصف Abanob شغالة **«لفصول مُعيّنة»**، ولجان المواد بتراجع امتحانات فصول، وتقرير نهاية الترم **«لكل فصل»**. من غير الحارس ده كل مرحلة من دول هتتكتب على صلاحية عامة.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-02/sub-04/task-15-class-scope-guard` from the up-to-date main.
- [ ] 2. اقرأ `docs/04-features/controller/classes/CLASS_TEACHER.md` و`DATABASE_SCHEMA.md` لعلاقة `ClassTeacher`، وسجّل ازدواج `User.taughtClasses` مع `ClassTeacher` (C-06) **كمشكل لازم يحسم قبل الحارس**: مين المرجع؟ (التوصية: `ClassTeacher` Junction، والـrelation على `User` يتشال — قرار schema، محتاج قوله.)
- [ ] 3. ابنِ `ClassScopeGuard` في `src/common/guards/` بيقرأ `classId` من الطلب أو من مورد موجود ويحسم الصلاحية حسب نموذج [task-14](./task-14-scope-model.md).
- [ ] 4. **اسأل Abanob عن المسؤول عن الفصل**: `USER_ROLES.md` §22 و`CLASS_TEACHER.md` — هل «Owner» و«Controller» و«Teacher» ثلاثة أدوار على الفصل ولا الاتنين الأول نفس الحاجة؟ دلوقتي `Class` معاه `ClassOwner` و`ClassController` و`ClassTeacher` و`ClassStudents` — أربع علاقات على `User`. **متفرضش معنى أي واحدة.**
- [ ] 5. غطّي نقاط نهاية الفصول والأعضاء والدرجات — والاختبار يكون على حاوية الاختبار: خادم فصل (أ) يوصل أعضاء فصله، **يرفض** أعضاء فصل (ب)، و`Controller` يوصل الاتنين.
- [ ] 6. **ممنوع** استخدام `as any` أو تجاوز الحارس في أي endpoint. الحارس طبقة تانية فوق `PermissionsGuard` من [sub-02/task-07](../sub-02-permissions-core/task-07-decorators-and-guard.md) — مش بديل عنه.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
