# Task 03: placeholder الانتقال بين المستويات (من غير حساب أهلية)
Depends on: [./task-02-seed-four-levels.md](./task-02-seed-four-levels.md)
Goal: نوضّح مكان قاعدة الانتقال في البنية، **من غير ما نكتب أي رقم أو شرط** — القواعد جاية من Abanob (G-003) ومكانها `phase-09`.

> **ليه مهمة placeholder في خطة Atomic؟** عشان `phase-08` (الامتحانات) و`phase-10` (التقارير) محتاجين يعرفوا إن للعضو **مستوى حالي** بوقت بدء. من غير الحقل ده كل مرحلة هتخترع طريقها للوصول للمستوى. **الحساب نفسه** محظور في المرحلة دي.

## المقصود بالحرف
- **يُعمل:** مكان تخزين «العضو في المستوى X من تاريخ Y» — `MemberLevelHistory` أو ما يراه Abanob مناسب.
- **لا يُعمل:** تقييم «هل يستاهل يترقي؟»، نسبة حضور، مجموع درجات، سلوك ممتاز، عدد قداسات. كل ده `phase-09`.
- **لا يُعمل:** زر «ترقية» في الواجهة بيغيّر مستوى عضو بدون قواعد مكتوبة.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-01/task-03-level-transition-placeholder` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: هل مستوى العضو بيتسجل في `Member` كحقل حالي، ولا في جدول تاريخ (`memberId`, `levelId`, `startsAt`, `endsAt`)? التوصية: **جدول تاريخ**، لأن «المستوى الحالي» لوحده يمحي إمكانية معرفة مستوى الطفل في تيرم سابق — وده مطلوب في `phase-10` (تقرير نهاية الترم لكل فصل) وفي `phase-09`.
- [ ] 3. **اسأله**: الانتقال بيشمل تغيير الفصل ولا الفصل بيتحدد لاحقًا بلجنة البرنامج؟ (وصفه: «طفل متأهل بيروح المستوى اللي بعده وبيتحط في فصل حسب مرحلته الدراسية».)
- [ ] 4. اعمل الـmigration بعد موافقته، وربط المستوى بالفصل في [sub-02/task-06](../sub-02-classes-and-age-stages/task-06-link-class-to-level-and-stage.md).
- [ ] 5. اكتب في `docs/gaps.md` تحت G-003 أي تفصيلة قالها ومتنفذتش — عشان `phase-09` تبني عليها مباشرة.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
