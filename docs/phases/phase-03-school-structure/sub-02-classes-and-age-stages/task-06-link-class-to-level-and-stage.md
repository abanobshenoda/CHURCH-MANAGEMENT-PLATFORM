# Task 06: ربط الفصل بالمستوى والمرحلة
Depends on: [../sub-01-levels/task-01-level-model.md](../sub-01-levels/task-01-level-model.md), [./task-04-school-stage-model.md](./task-04-school-stage-model.md), [./task-05-clean-class-relations.md](./task-05-clean-class-relations.md)
Goal: «فصل الشهيد أبانوب في المستوى الأول، مرحلته حضانة» تبقى حقيقة قابلة للتخزين والاستعلام.

## الحقيقة المثبّتة الآن
`prisma/models/class.prisma` فيه: `churchId`, `name`, `description`, `imageUrl`, `ownerId`, `controllerId`, `isActive` — **مفيش مستوى ومفيش مرحلة**. الظهور الوحيد لكلمة مستوى في التصميم: `21-CLASS_MODALS.md` «فصل إعداد الخدمة – المستوى الأول».

## المقصود في الـschema
```prisma
levelId String @db.Uuid
level   Level  @relation(fields: [levelId], references: [id])

schoolStageId String? @db.Uuid
schoolStage   SchoolStage? @relation(fields: [schoolStageId], references: [id])
```

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-02/task-06-link-class-to-level-and-stage` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: الفصل لازم يكون ليه مستوى دائمًا ولا `levelId` اختياري؟ (مهم لأن `phase-09` بتحسب الأهلية «لكل مستوى».)
- [ ] 3. اسأله: فصل واحد يقدر يستقبل أكتر من مرحلة دراسية؟ (وصفه بيعني لأ — الفصل بيتحدد بالمرحلة.) لو لأ، **اسأله عن فصل فيه أطفال مرحلتين دلوقتي** — هل ده واقع في كنيسته؟ متفرضش إجابة.
- [ ] 4. **اسأله عن تغيير المستوى بالتيرم**: الطفل اللي خلّص تيرم في فصل — ينتقل لفصل جديد كل تيرم ولا كل سنة؟ ده بيحدد `MemberClass` في [phase-04](../../phase-04-members-families/README.md) وهل لازم يكون ليه `termId`. (راجع C-24: `@@unique([memberId, classId])` من غير سنة/تيرم.)
- [ ] 5. اعمل الـmigration بعد موافقته: `bun run db:migrate --name link_classes_to_level_and_stage`. لو فيه فصول موجودة في قاعدة التطوير، **اسأله** يربطهم بمستوى/مرحلة إيه قبل ما الـmigration تمشي.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
