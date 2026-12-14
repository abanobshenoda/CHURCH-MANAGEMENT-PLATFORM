# Task 01: حسم `Member.userId` وحساب الطفل
Depends on: [../../phase-02-auth-roles-committees/sub-04-resource-scope/task-16-parent-children-scope.md](../../phase-02-auth-roles-committees/sub-04-resource-scope/task-16-parent-children-scope.md)
Goal: نحدد هل `Member` ليه `userId` (حساب مستقل) ولا مش محتاج — ده قرار أمان وشكل البيانات.

## الحقيقة المثبّتة الآن (G-018 / C-18 / C-22)
- `prisma/models/member.prisma` **مفيهوش `userId`** ولا علاقة بـ`User`.
- `prisma/models/user.prisma` فيه `classes` (طلاب) و`ownedClasses` (Owner) و`taughtClasses` (Teacher) — يعني `User` بيعتبر فيه طلاب/أعضاء.
- `USER_ROLES.md` §257 بيقول: «طالب مسجل في فصل → Student (auto-assigned)، ولي أمر مضاف لطالب → Parent (auto-assigned)» — **ده مش ممكن دلوقتي** لأن `Member` مفيهوش `userId` ولا `familyId` (C-22).
- `phase-09` (الأهلية) محتاجة: الطفل بيشوف نتيجته بحسابه، ولا ولي الأمر بيشوفها؟

## خيارات (اسأل Abanob — متفرضش)
| الخيار | الوصف | أثره |
|---|---|---|
| **أ) `Member.userId` nullable** | الطفل/العضو يقدر يعمل login بحسابه | محتاج migration + شاشة تسجيل دخول للطفل/الطالب + ربط `User ↔ Member` واحد لواحد |
| **ب) `FamilyMember.userId` على الأب/الأم** | ولي الأمر هو الحساب، والأبناء سجلات بس | أبسط للأمان، بس الطفل ما بيقدرش يشوف نتيجته بنفسه |
| **ج) الاتنين مع بعض** | `Member.userId` اختياري، و`FamilyMember.userId` على الوالدين | أعقد، بس يغطي كل الحالات |

**التوصية:** ابدأ بـ **(ب)** لأن التوثيق بيقول «ولي أمر مضاف لطالب → Parent» و«طالب مسجل → Student» — يعني الحساب على الوالد. لو Abanob عايز الطفل يشوف نتيجته، نضيف `Member.userId` لاحقًا (Migration بسيط).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-04/sub-01/task-01-member-userid-decision` from the up-to-date main.
- [ ] 2. **اسأل Abanob حرفيًا**: «الطفل بيشوف نتيجته بحساب مستقل، ولا ولي الأمر هو الحساب؟» — والإجابة بتحدد كل حاجة في `phase-09` و`phase-04/sub-04`.
- [ ] 3. سجّل القرار برقم جديد في `PROJECT_DECISIONS.md`.
- [ ] 4. لو الخيار (أ) أو (ج): اعمل `bun run db:migrate --name add_member_userid`، وأضف `@@unique([userId])` على `Member` لو كل عضو له حساب واحد.
- [ ] 5. **متغيّرش `User` roles** هنا — `Student` و`Parent` موجودين في الـseed، والربط يتم في الخدمة.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
