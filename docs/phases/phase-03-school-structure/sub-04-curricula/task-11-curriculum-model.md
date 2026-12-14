# Task 11: موديل المنهج
Depends on: [../sub-03-subjects/task-09-four-subjects-and-church-scope.md](../sub-03-subjects/task-09-four-subjects-and-church-scope.md)
Goal: `Curriculum` يبقى جدول — دلوقتي الصفر التام: لا موديل، لا جدول، لا seed.

## الحقيقة المثبّتة الآن (2026-12-06)
**مفيش `Curriculum` موديل**. كلمة «منهج» موجودة في ملفين بس في كل الـ548: `USER_JOURNEYS.md` و`21-CLASS_MODALS.md`. و`FEATURE_DEPENDENCY_MAP.md` و`04-features/BUSINESS_RULES.md` مفي فيهم أي قاعدة عن المناهج. و«مناهج» ذكرت مرة واحدة في صفحة Programs العامة.

## النموذج المقترح — **شكله موقوف على قرار G-028**
```prisma
model Curriculum {
  id          String   @id @default(uuid()) @db.Uuid
  churchId    String   @db.Uuid
  subjectId   String   @db.Uuid
  subject     Subject  @relation(fields: [subjectId], references: [id])
  // الاختيار (أ) — منهج لكل فصل:
  classId     String?  @db.Uuid
  // الاختيار (ب) — منهج لكل مستوى:
  levelId     String?  @db.Uuid
  // الاختيار (ج) — منهج لكل تيرم (موجود بعد sub-05):
  termId      String?  @db.Uuid
  title       String
  startsAt    DateTime? @db.Date
  endsAt      DateTime? @db.Date
  @@index([subjectId])
}
```
**وصف Abanob حرفيًا**: «كل فصل ليه منهج خاص بكل مادة (ألحان مختلفة لكل فصل)» — ده الاختيار (أ). **بس** `HISTORICAL_DATA.md` و`ACADEMIC_PERIODS.md` في التوثيق بيوصفوا نسخة بالسنة، وده بيأثر على هل المنهج بيتعدّل كل تيرم ولا لا. **متنفّذش قبل ما يقفل G-028.**

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-04/task-11-curriculum-model` from the up-to-date main.
- [ ] 2. اقفل **G-028** مع Abanob: منهج لكل فصل؟ لكل فصل لكل تيرم؟ ولا لكل مستوى والكل بيستخدم نفس المنهج؟
- [ ] 3. **اسأله**: المنهج ليه نسخة/إصدار (version)؟ هل المنهج القديم يفضل موجود بعد التعديل (لازم، لأن `phase-10` بتعمل تقرير تيرم سابق و`HISTORICAL_DATA.md` موجودة)؟ متعملش overwrite للمنهج.
- [ ] 4. **اسأله**: المنهج ملف نصي/محررrich text، ولا قائمة دروس مرتّبة؟ ده بيحدد `sub-04/task-12` وبيأثر على `phase-08/sub-04` (كتابة الامتحان من المنهج).
- [ ] 5. اعمل الـmigration بعد موافقته على الشكل.
- [ ] 6. **متعملش** محتوى مناهج — ده شغل البشري، مش توثيق ولا seed.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
