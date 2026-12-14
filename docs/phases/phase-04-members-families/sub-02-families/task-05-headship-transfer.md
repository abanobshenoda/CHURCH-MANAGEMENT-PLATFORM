# Task 05: Headship Transfer + Sync + Audit
Depends on: [./task-04-family-headid-and-userid.md](./task-04-family-headid-and-userid.md)
Goal: نقل رئاسة العائلة (الموت/الغياب/الطلاق) مع مزامنة العنوان/التليفون + Audit Log — كما موثّق في `MEMBER_FAMILY.md` §4.3.

## الحقيقة المثبّتة الآن
`MEMBER_FAMILY.md` §4.3 عندك نقل الرئاسة لـ«أكبر ابن (Auto)، أم، عضو آخر»، وSync العنوان/التليفون مع الـHead الجديد، وAudit Log. **مفيش كود منفّذ**.

## السيناريوهات المطلوبة (MEMBER_FAMILY.md §11 + وصفك)
1. **الموت**: نقل لأكبر ابن أو الأم — تلقائي مع تأكيد.
2. **الغياب الطويل**: نقل بإجراء يدوي.
3. **الطلاق**: `MEMBER_FAMILY.md` §11 بيقترح «Archive Old، Create New» — **اسأله** هل ده سياسة الكنيسة عنده، ولا تقسيم العائلة مختلف؟

## Steps
- [ ] 1. Create branch: `git checkout -b phase-04/sub-02/task-05-headship-transfer` from the up-to-date main.
- [ ] 2. **اسأل Abanob عن الطلاق**: تقسيم العائلة (أرشفة القديمة + إنشاء جديدة للزوجة/الأبناء) — ولا يبقى العائلة وحدة ويرفع الزوج؟ ده قرار كنسي مش تقني، ومحتاج قراره.
- [ ] 3. نفّذ `FamilyService.transferHeadship(familyId, newHeadId, reason)` بالخطوات:
   - تحديث `FamilyMember.roleInFamily` للـHead القديم (يكون `SON`/`DAUGHTER`) والجديد (`FATHER`/`MOTHER`).
   - تحديث `Family.headId`.
   - Sync `Family.address`/`phone` مع العنوان/تليفون الـHead الجديد.
   - تحديث `Member` لأفراد العائلة بنفس العنوان/تليفون (لو `autoFill` كان مفعل).
   - `ActivityLog` بـ`action: 'FAMILY_HEADSHIP_TRANSFERRED'`.
- [ ] 4. شاشة النقل في `apps/controller` (Family Tab → Transfer Headship Modal) — المرجع `MEMBER_FAMILY.md` §4.3 UI.
- [ ] 5. اختبر على حاوية الاختبار: سيناريو موت، سيناريو طلاق، سيناريو غياب — وتحقق من Sync العنوان.
- [ ] 6. **متحذفش** عائلة أصلًا — `BR-FAM-06` (Archive فقط).
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
