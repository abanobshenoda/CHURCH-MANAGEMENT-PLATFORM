# Task 10: نموذج اللجنة والعضوية
Depends on: [../sub-02-permissions-core/task-08-role-aggregation-and-override.md](../sub-02-permissions-core/task-08-role-aggregation-and-override.md)
Goal: «اللجنة» تبقى كيان في القاعدة بعضويته ومدته، بدل ما تكون وصف في رأس الخدام.

## الحقيقة المثبّتة الآن
كلمة «لجنة» **لا تظهر ولا مرة في الـ548 ملف** (تم البحث). مفيش `Committee` موديل، ولا `CommitteeMembership`. أقرب حاجة موجودة: `Role` عام (8 أدوار)، و`ClassTeacher` junction، و`MissingAssignee`.

## النموذج المقترح (محتاج موافقة Abanob قبل التنفيذ)
```prisma
model Committee {
  id          String  @id @default(uuid()) @db.Uuid
  churchId    String  @db.Uuid            // كنيسة واحدة حاليًا (G-015)
  slug        String  @unique             // الأسماء الإنجليزية — محتاجة قرار G-005
  nameAr      String                      // الاسم العربي كما كتبه Abanob
  description String?
  isActive    Boolean @default(true)
  // ... بقية حقول النمط الموحّد (deletedAt, isArchived) — DEC-002
}

model CommitteeMembership {
  id          String   @id @default(uuid()) @db.Uuid
  committeeId String   @db.Uuid
  userId      String   @db.Uuid
  isHead      Boolean  @default(false)   // «المسؤول عن الخدمة» في دورة التيرم
  startsAt    DateTime @db.Timestamptz(6)
  endsAt      DateTime? @db.Timestamptz(6)
  @@unique([committeeId, userId, startsAt])
}
```
## قرار Abanob (2026-12-05) — ملزم
> «اسماء اللجان خليها هتبقى عبارة عن **table** علشان في المستقبل ممكن اعمل لجنة تاني».

معناه بالحرف في التنفيذ:
1. **ممنوع** `enum CommitteeType` أو ثابت/مصفوفة في الكود فيها أسماء اللجان — حتى للتوثيق المؤقت.
2. **ممنوع** أي شرط على اسم لجنة (`if (slug === 'alhan')`) في أي خدمة أو guard أو UI. المنطق يشتغل على `committeeId` وصفوف `committee_permissions`.
3. اللجان الـ11 = **صفوف مزروعة** في seed (راجع [task-11](./task-11-seed-eleven-committees.md))، والنظام يقبل لجنة **12** من الواجهة من غير migration.
4. الاستثناء الوحيد المسموح: لجنة `control` (الكنترول) لو احتاجت صلاحية «الموافقة النهائية» — ومع كده تبقى صلاحية في الجدول (`approval:final`) مش اسم لجنة مكتوب جوه الكود.

**لسه مفتوح معاه:** اللجنة كيان منفصل عن `Role` (التوصية: نعم — لأن خادم واحد ممكن يكون في أكتر من لجنة). و`slug` النهائي (G-005).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-02/sub-03/task-10-committee-and-membership-model` from the up-to-date main.
- [ ] 2. اعرض النموذج على Abanob واسأله النقط المفتوحة:
  - هل الخادم يقدر يكون في أكتر من لجنة في نفس الوقت؟ (التوصية: أيوه — لازم يبقى ممكن، وإلا لجان «الغياب» و«الافتقاد» هتتعارض.)
  - هل للجنة «مسؤول» واحد بس ولا أكتر؟ (`isHead` في النموذج)
  - العضوية بتنتهي بنهاية التيرم ولا مستمرة؟ (ده بيحدد شكل `endsAt` و`phase-03/sub-02` تعيين الخدام لكل تيرم.)
  - `slug` — القائمة المقترحة في `gaps.md` G-005 محتاجة موافقته حرفيًا.
- [ ] 3. بعد الموافقة: اعمل الـmigration بـ`bun run db:migrate --name add_committees`.
- [ ] 4. اربط `Committee` بـ`User` بعلاقة واضحة، ومتشيلش ولا تعدّل أدوار موجودة.
- [ ] 5. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 6. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 7. Tick this task in docs/PROGRESS.md.
