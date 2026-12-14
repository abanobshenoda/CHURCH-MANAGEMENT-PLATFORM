# Task 16: تقييد الوالد بسجل أبناءه
Depends on: [./task-14-scope-model.md](./task-14-scope-model.md)
Goal: ولي الأمر يقرأ أبناءه هو بالظبط — وهي المشكلة اللي التوثيق نفسه حذّر منها.

## التحذير الموثّق
`docs/02-database/SEEDS.md` §6: `members:read` وحده **مش كافي** لتقييد الأب بسجل أبناءه؛ التقييد لازم يتنفّذ في الـservice أو resource-level. ومع ذلك `USER_ROLES.md` §257 بيقول الأدوار بتتعيين تلقائيًا («ولي أمر مضاف لطالب → Parent») و**ده مش ممكن** دلوقتي لأن `Member` مفيهوش أي علاقة بـ`User` (G-018 / C-22).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-02/sub-04/task-16-parent-children-scope` from the up-to-date main.
- [ ] 2. **هذه المهمة متنفّذتش قبل ما Abanob يقفل G-018.** السؤال حرفيًا: الطفل ليه حساب `User` مستقل، ولا ولي الأمر هو الحساب والأبناء سجلات؟ ده قرار شكله هيحدد:
  - مين اللي بيشوف الدرجة في `phase-08/sub-11` (الطفل ولا الوصي)؟
  - مين بيعيّن «سلوك ممتاز» في `phase-09` مع لجنة السلوك؟
  - `Student` و`Parent` أدوار على `User` ولا على `Member`؟
- [ ] 3. بعد القرار: نفّذ الربط (إضافة `userId` على `Member` ولا جدول `member_guardians`) — **اسأله يختار إيه**، واتجاه العلاقة هيأثر على `Family` و`FamilyMember` الموجودين.
- [ ] 4. نفّذ التقييد **في طبقة الخدمة** كخط دفاع تاني بجانب الـguard: استعلام الأعضاء دايمًا مقيّد بالعلاقة العائلية، مش فلتر في الواجهة.
- [ ] 5. اختبر على حاوية الاختبار: أب (أ) يقرأ ابنه، **يرفض** ابن أب (ب)، وأب في أكتر من ابن يقرأ الاتنين، ومستخدم `Parent` من غير أي ابن ما يقرأش ولا سجل.
- [ ] 6. سجّل في `docs/gaps.md` أي حالة عائلية مش محدّدة (حضانة مشتركة، ابن في أكتر من عائلة، ولي أمر مش الأب ولا الأم) — التوثيق بيقول «أب واحد، أم واحدة» في `DATABASE_OVERVIEW.md` §8.2 (والمكتوبة حرفيًا «**אב** واحد» — C-11).
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
