# Task 13: قائمة الألحان لكل فصل
Depends on: [./task-12-curriculum-per-class-per-subject.md](./task-12-curriculum-per-class-per-subject.md)
Goal: «ألحان مختلفة لكل فصل» تبقى بيانات، لأن درجات كل لحن في الامتحان (لجنة الألحان) محتاجة ألحان معروفة مفهرسة.

## الحقيقة المثبّتة الآن (2026-12-06)
**مفيش `Hymn` موديل خالص في `prisma/models/`**. `LiturgyContentType` فيه قيمة `HYMN` جوه `LiturgyContent` (حقل محتوى للعرض الليتورجي، **مش** فهرس ألحان مدرسة). و`Stitch Designs/SYNAXARION/` فيه `07-HYMNS_PLAYER.md` في برومبتات التصميم بس. ومكتبة الألحان اللي في MASTER PROMPT بتاع Abanob **مؤجلة** مع `phase-14` — يعني المهمة دي **لأغراض المدرسة فقط**، ومش مكتبة عامة.

## النموذج المقترح (محتاج موافقة Abanob)
```prisma
model HymnEntry {
  id           String     @id @default(uuid()) @db.Uuid
  curriculumId String     @db.Uuid
  curriculum   Curriculum @relation(fields: [curriculumId], references: [id])
  title        String     @db.VarChar(255)   // بالعربي / بالقبطي زي ما حدده
  orderIndex   Int
  notes        String?
  @@index([curriculumId, orderIndex])
}
```

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-04/task-13-hymn-list-per-class` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: اللحن وحدة ثابتة (اسم + نص) بيتكرر بين الفصول ولا قائمة كل فصل مستقلة تمامًا؟ لو بيتكرر يبقى `Hymn` منفصل و`HymnEntry` ارتباط — وده شكل مختلف عن النموذج فوق.
- [ ] 3. **اسأله**: درجات كل لحن («لجنة الألحان بتحدّد درجات كل لحن لكل فصل») — بتتحفظ هنا على مستوى اللحن في الفصل، ولا وقت الامتحان في `phase-08`؟ **التوصية: هنا**، لأن الدرجة لازم تكون جزء من المنهج عشان توزيع درجات الامتحان (task 08/sub-04) يبقى قابل للحساب. **بس ده قراره.**
- [ ] 4. **متعملش** مشغّل صوتي، ولا رفع تسجيلات، ولا تحليل قبطي — كل ده `phase-14` المؤجلة حسب قراره.
- [ ] 5. اعمل الـmigration بعد موافقته على الشكل.
- [ ] 6. اختبر: فصلين مختلفين → قائمتين مختلفتين؛ ونفس الفصل في تيرمين → لو المنهج نسخة جديدة، القائمة تتبع النسخة.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
