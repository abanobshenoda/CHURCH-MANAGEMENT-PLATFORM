# Task 13: شاشة اللجان والعضوية في الـController
Depends on: [./task-12-committee-permissions-matrix.md](./task-12-committee-permissions-matrix.md)
Goal: إدارة اللجان وأعضائها من الواجهة، لأن كل مرحلة بعد كده (تعيين خدام، حضور، امتحانات) بتبدأ من هنا.

## المرجع
مفيش تصميم Stitch للجان — `Stitch Designs/Controller/` فيه 33 شاشة منها Users & Roles، **ومفيش شاشة لجان**. هتحتاج تصميم جديد أو موافقة Abanob على استخدام نمط شاشات Users & Roles.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-02/sub-03/task-13-committees-ui` from the up-to-date main.
- [ ] 2. **اسأل Abanob عن التخطيط**: قائمة اللجان الـ11 على الشمال وأعضاؤها على اليمين، ولا جدول واحد؟ ده اختيار شكل، ومتاخدهوش من نفسك — استعمل نمط `Modal (Desktop) / Sheet (Mobile)` (DEC-022 في سجل قراراته).
- [ ] 3. ابنِ نقاط نهاية اللجان (**create**/read/update/deactivate) والعضوية (add/remove/set-head) محميّة بالمصفوفة من [task-12](./task-12-committee-permissions-matrix.md). **زر «لجنة جديدة» مطلوب** لأن Abanob عايز يقدر يعمل لجنة بنفسه بعد كده — والـcreate يعمل صف جديد في الجدول من غير أي تغيير في الكود.
- [ ] 4. ابنِ شاشة العضوية: إضافة خادم للجنة، تحديد مسؤول اللجنة، وتاريخ بداية ونهاية (من نموذج [task-10](./task-10-committee-and-membership-model.md)).
- [ ] 5. ابنِ شاشة «صلاحياتي» أو ملخص قصير للصلاحية في الهيدر، عشان كل خادم يعرف هو مسموحله بإيه — **اسأله** لو مطلوب.
- [ ] 6. كل تغيير في العضوية أو المصفوفة يسجّل في `ActivityLog` حسب متطلبات التدقيق في `USER_ROLES.md` §287.
- [ ] 7. اختبر UI على الموبايل (375px): الشيت، الفلترة، وقائمة الأعضاء — وتأكد إن الـRTL مظبوط في جدول الأعضاء.
- [ ] 8. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 9. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 10. Tick this task in docs/PROGRESS.md.
