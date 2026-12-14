# Task 03: لجنة الغياب (نموذج + عضوية + تعيين لكل نوع)
Depends on: [./task-02-seed-three-session-types.md](./task-02-seed-three-session-types.md)
Goal: `AbsenceCommittee` نموذج + عضوية + تعيين لكل `SessionType` — كما في وصفك («الغياب: تسجل الحضور فقط، لحصص الفصل والتسبحة والقداس، داخل أوقات ثابتة ولفصول مُعيّنة»).

## الحقيقة المثبّتة الآن (G-042)
- **مفيش `AbsenceCommittee` موديل** — اللجان الـ11 في `phase-02/sub-03` هتزرع في جدول `Committee`، و`SessionType` هيتقال بالـ`absenceCommitteeId`.
- وصفك للغياب: «تسجل الحضور فقط، لحصص الفصل والتسبحة والقداس، داخل أوقات ثابتة ولفصول مُعيّنة».

## النموذج المقترح (محتاج موافقة Abanob)
```prisma
model AbsenceCommittee {
  id          String   @id @default(uuid()) @db.Uuid
  churchId    String   @db.Uuid
  committee   Committee @relation(fields: [committeeId], references: [id])
  committeeId String   @db.Uuid
  nameAr      String   @db.VarChar(150)   // «لجنة غياب الفصول»، «لجنة غياب التسبحة»، ...
  isActive    Boolean  @default(true)
  // الفصول المسموحة للجنة دي
  allowedClasses Class[] @relation("AbsenceCommitteeAllowedClasses")
  @@unique([churchId, committeeId])
  @@map("absence_committees")
}
```

**قرار لازم (اسأل Abanob):**
- `AbsenceCommittee` يبقى **جدول مستقل** (كما فوق) أم **صف في جدول `Committee`**؟ قرار G-005 قال اللجان جداول — التوصية: جدول مستقل عشان نربطه بـ`SessionType` و`Class` بسهولة.
- عضوية اللجنة: `CommitteeMembership` الموجودة (phase-02) تكفي؟ أم `AbsenceCommittee` ليه عضوية خاصة؟ (التوصية: `CommitteeMembership` تكفي، واللجنة هنا مرجع للنوع + الفصول المسموحة).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-06/sub-01/task-03-absence-committee` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: هل `AbsenceCommittee` جدول مستقل؟ وهل عضوية `CommitteeMembership` تكفي؟
- [ ] 3. بعد الموافقة: اعمل الـmigration وربط `SessionType.absenceCommitteeId`.
- [ ] 4. زرع 3 صفوف في `AbsenceCommittee` (واحدة لكل نوع جلسة) — الأسماء من Abanob.
- [ ] 5. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 6. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 7. Tick this task in docs/PROGRESS.md.
