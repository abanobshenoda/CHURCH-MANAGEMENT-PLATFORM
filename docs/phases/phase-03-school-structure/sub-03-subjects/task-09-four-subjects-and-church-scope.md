# Task 09: المواد الأربعة وحسم `churchId`
Depends on: [../sub-02-classes-and-age-stages/task-06-link-class-to-level-and-stage.md](../sub-02-classes-and-age-stages/task-06-link-class-to-level-and-stage.md)
Goal: **طقس، قبطي، عقيدة، ألحان** — بحروفها، في جدول، وكل واحد مربوط باللجنة المالها.

## الحقيقة المثبّتة الآن (2026-12-06)
- `prisma/models/subject.prisma`: `id, name, code?, description?` + علاقة `exams`. **بلا `churchId`** (G-023) بينما كل موديل تاني في النظام مقيّد بالكنيسة.
- **مفيش ملف seed للمواد خالص** — `SEEDS.md` نفسه بيقول: «لا يتضمن بذور السنوات الدراسية والمواد… تُضاف منفصلة عند اعتماد بياناتها».
- `DATABASE_OVERVIEW.md` §362 بيقول: «**مواد افتراضية للكتاب المقدس، الطقوس، الألحان، إلخ**» — **تلاتة أسماء عامة مش الأربعة**، ومفيش «عقيدة» ومفيش «قبطي» كمادة.
- `BUSINESS_RULES.md` و`FUNCTIONAL_REQUIREMENTS.md`: **ولا ذكر لطقس/عقيدة/ألحان**. المثال الوحيد في التوثيق: «اللغة القبطية / COPT-101» و«MATH-201».

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-03/task-09-four-subjects-and-church-scope` from the up-to-date main.
- [ ] 2. ازرع الأربعة بالاسم العربي كما كتبه Abanob: **طقس، قبطي، عقيدة، ألحان**. اسأله عن الـ`code` لو عايز واحد (متولّدهوش من نفسك — `COPT`/`LIT`/`DOC`/`HYM` افتراضات).
- [ ] 3. **اسأله عن `churchId` على `Subject`** (G-023): يضاف دلوقتي ولا يتأجل لحد الـmulti-church يتفتح؟ (قراره الحالي: كنيسة واحدة G-015 — بس `Exam` نفسه `churchId`، فممكن يحصل تعارض.) **متضفّزش من نفسك**: ده تغيير schema على موديل موجود.
- [ ] 4. **اسأله عن `code`**: هل لازم يكون فريد؟ دلوقتي `@@unique` مفيش على `code` خالص.
- [ ] 5. **متعملش** `SubjectCommittee` هنا — المادة مالكة منهجها في [task-10](./task-10-subject-ownership-committee.md).
- [ ] 6. الزرع في `prisma/seeds/16-subjects.ts` (idempotent، بعد حسم الترتيب في `SEEDS.md` §2) — وحسب DEC-018، اسأله المواد دي dev فقط ولا إنتاجية: المواد **بيانات حقيقية** مش demo، فغالبًا لازم تكون **Prod seed** — **أكد ده معاه**، لأنه استثناء من DEC-018.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
