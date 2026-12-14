# Task 13: وضع عضو في فصل + Transfer + History
Depends on: [./task-12-memberclass-migration.md](./task-12-memberclass-migration.md)
Goal: واجهة وضع عضو في فصل (مع `academicYearId` + `termId`)، نقل، وتاريخ عضويات — كما في `MEMBER_CRUD.md` و`CLASS_TRANSFER.md`.

## الحقيقة المثبّتة الآن
- `MEMBER_CRUD.md` §4.1: Classes Step 6 في الـWizard — Multi-select مع Search، يعرض Class Name، Teacher، Students Count.
- `CLASS_TRANSFER.md`: Transfer Modal — From (Class أو "Not in Any Class")، To (Target Class)، Preview، Execute → Progress → Audit Log.
- `BR-CLS-03`: لا حذف لفصل فيه طلاب (Archive فقط) — بس `onDelete: Cascade` على `MemberClass.class` (G-031).
- `CLASS_CRUD.md` §6 `transferStudents` بيمحي التاريخ — `deleteMany` ثم `createMany` من غير سجل نقل (G-032).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-04/sub-04/task-13-member-class-placement` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: هل الطالب يقدر يكون في أكتر من فصل في نفس التيرم؟ (`CLASS_CRUD.md` §8 `max 10 classes` — بس `BR-CLS-02` بيقول «فصل واحد في نفس السنة»). **التوصية: فصل واحد لكل تيرم، أكتر من تيرم في نفس السنة = عضويات متعددة.**
- [ ] 3. نفّذ `MemberClassService.placeMember(memberId, classId, academicYearId, termId)` مع التحقق: نفس العضو مش موجود في فصل تاني لنفس التيرم.
- [ ] 4. نفّذ `transferMember(memberId, fromClassId, toClassId, academicYearId, termId)` — بيعمل `endsAt = now()` على القديمة و`create` على الجديدة، و`ActivityLog` بكل التفاصيل.
- [ ] 5. شاشة Transfer في `apps/controller`: Modal فيه From/To/Preview — المرجع `CLASS_TRANSFER.md` §4 UI.
- [ ] 6. **متحذفش** عضوية أصلًا — Soft Delete (DEC-002) أو Archive.
- [ ] 7. اختبر: وضع عضو، نقل لنفس التيرم (يرفض)، نقل لتيرم تاني (يقبل)، History يعرض الاتنين مع تواريخ.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
