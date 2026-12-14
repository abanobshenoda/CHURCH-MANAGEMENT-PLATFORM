# Task 06: عائلة الأرملة / الطلاق / تقسيم العائلة
Depends on: [./task-05-headship-transfer.md](./task-05-headship-transfer.md)
Goal: الحالات الحدية في العائلة — أرملة، طلاق، تقسيم — كما موثّقة في `MEMBER_FAMILY.md` §11.

## الحالات المطلوبة
| الحالة | السلوك المقترح (MEMBER_FAMILY.md) | قرار محتاج |
|---|---|---|
| **أرملة** | Transfer Headship إلى أكبر ابن أو الأم | محتاج قرار: تلقائي أم يدوي؟ |
| **طلاق** | Archive Old Family، Create New Family للأم/الأبناء | **اسأل Abanob** (مش قرار تقني) |
| **تقسيم عائلة** | عضو يطلع من عائلة ويعمل عائلة جديدة (مثلاً ابن يتزوج) | محتاج `MemberClass`/`FamilyMember` جديدة |

## Steps
- [ ] 1. Create branch: `git checkout -b phase-04/sub-02/task-06-family-edge-cases` from the up-to-date main.
- [ ] 2. **اسأل Abanob حرفيًا** عن سياسة الطلاق وتقسيم العائلة — **متفرضش**.
- [ ] 3. نفّذ `FamilyService.archiveFamily(familyId)` (Soft Delete — DEC-002) و`createFamilyForSpouse(...)` لو الطلاق معناه عائلة جديدة.
- [ ] 4. ابنِ شاشة في `apps/controller`: Family Tab → Actions → «تقسيم العائلة» / «أرشفة» — وتعرض التأثير على الأعضاء.
- [ ] 5. اختبر على حاوية الاختبار: سيناريو موت + نقل رئاسة، طلاق + أرشفة، تقسيم عائلة — وتحقق إن Audit Log كامل.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
