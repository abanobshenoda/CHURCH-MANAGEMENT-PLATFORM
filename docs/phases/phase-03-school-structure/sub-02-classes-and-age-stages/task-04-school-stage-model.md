# Task 04: موديل المرحلة الدراسية
Depends on: [../sub-01-levels/task-02-seed-four-levels.md](../sub-01-levels/task-02-seed-four-levels.md)
Goal: «المرحلة الدراسية» (حضانة/روضة/…) تبقى جدول مستقل، لأن فصل الشهيد أبانوب = حضانة دي حقيقة عن الفصل مش عن العضو.

## السؤال المفتوح (G-027) — لازم يتقفل قبل الكود
`BUSINESS_RULES.md` → `BR-MEM-09`: «سنوات التعليم من Pre-Kindergarten لحد الجامعة/الدراسات العليا» — ومربوطة حاليًا بـ`Member`. Abanob قال الفصول بتتقسم **بحسب سن المدرسة**. يبقى:
- (أ) المرحلة الدراسية **جدول مستقل** والفصل بيتحدد بمرحلة، و`Member` ليه سنة تعليم مستقلة؟ 
- (ب) ولا مرحلة العضو هي المرجع والفول بيتحدد منها؟
**متحسمش لوحدك** — الاختيارين بيأدوا شكل مختلف تمامًا للترقي في `phase-09`.

## النموذج المقترح (لو الاختيار (أ))
```prisma
model SchoolStage {
  id         String  @id @default(uuid()) @db.Uuid
  churchId   String  @db.Uuid
  slug       String  @db.VarChar(100)   // e.g. nursery, preparatory, ...
  nameAr     String  @db.VarChar(150)   // كما يقوله Abanob
  orderIndex Int
  @@unique([churchId, orderIndex])
  @@unique([churchId, slug])
}
```

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-02/task-04-school-stage-model` from the up-to-date main.
- [ ] 2. اقفل G-027 مع Abanob: جدول مستقل ولا مشتق من `BR-MEM-09`؟ **مين يحدّد مرحلة طفل جديد** — لجنة `program`، ولا خادم الفصل، ولا حسب سنه الحسابي؟
- [ ] 3. **اسأله عن قائمة المراحل** بحروفها العربية. متختراش أسماء («حضانة/روضة/تمهيدي/إعدادي/ثانوي») — التوثيق مفيهوش قائمة.
- [ ] 4. اسأله: المرحلة مرتبة (`orderIndex`)؟ والترتيب ده بيستعمل في الترقي ولا في الفلترة بس؟
- [ ] 5. **متغيّرش `Member`** في المهمة دي (سنوات التعليم الخاصة به مكانها `phase-04`).
- [ ] 6. اعمل الـmigration بعد موافقته، وازرع المراحل في `prisma/seeds/14-school-stages.ts` (idempotent).
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
