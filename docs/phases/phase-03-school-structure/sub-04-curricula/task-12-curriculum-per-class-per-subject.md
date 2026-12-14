# Task 12: منهج لكل فصل لكل مادة
Depends on: [./task-11-curriculum-model.md](./task-11-curriculum-model.md), [../sub-03-subjects/task-10-subject-ownership-committee.md](../sub-03-subjects/task-10-subject-ownership-committee.md)
Goal: الاستعلام المرجعي: «منهج الفصل X في المادة Y في التيرم Z».

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-04/task-12-curriculum-per-class-per-subject` from the up-to-date main.
- [ ] 2. نفّذ القيد اللي يضمن إن **فصل + مادة** ليهم منهج واحد فعّال في وقت واحد (بعد الشكل اللي اختاره Abanob في [task-11](./task-11-curriculum-model.md)). **اسأله** عن شكل التعارض: لو فصل مالوش منهج لمادة — الخطأ يظهر فين ومين يُبلغ؟
- [ ] 3. ابنِ خدمة `getCurriculum(classId, subjectId, termId?)` مصدر وحيد، وكل مكان تاني (كتابة الامتحان، الطباعة، تقرير نهاية التيرم) يستعملها.
- [ ] 4. ابنِ شاشة قراءة فقط في `apps/controller`: فلترة بالمستوى/الفصل/المادة، وعرض المنهج ونسخه القديمة. **متعملش شاشة تحرير محتوى** قبل ما Abanob يحدد شكل المحتوى (task-11 خطوة 4).
- [ ] 5. **اسأله مين يعدّل المنهج**: لجنة المادة (task-10) ولا خادم الفصل ولا لجنة الطباعة بتطبع بس؟ ده قرار صلاحية — متفرضش.
- [ ] 6. اختبر على حاوية الاختبار: فصلين في نفس المستوى لنفس المادة → منهجين مختلفين؛ ومنهج تيرم سابق يفضل مقروء.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
