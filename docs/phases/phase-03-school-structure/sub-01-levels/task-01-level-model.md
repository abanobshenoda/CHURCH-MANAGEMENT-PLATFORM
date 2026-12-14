# Task 01: موديل المستوى
Depends on: [../../phase-02-auth-roles-committees/sub-03-committees/task-11-seed-eleven-committees.md](../../phase-02-auth-roles-committees/sub-03-committees/task-11-seed-eleven-committees.md)
Goal: `Level` يبقى جدول قابل للضبط — مش رقم ثابت في الكود.

## الحقيقة المثبّتة الآن (2026-12-06)
**مفيش `Level` موديل في `prisma/models/` خالص**، ولا في `enums.prisma`. الظهور الوحيد لكلمة «المستوى» في التوثيق كان `21-CLASS_MODALS.md`: «فصل إعداد الخدمة – المستوى الأول». والتوثيق بيستخدم `Level 0..4` بمعنى **طبقات تبعيات** في `FEATURE_DEPENDENCY_MAP.md` — ده مش المستويات المدرسية، ومتلخبطش بينهم.

## النموذج المقترح (محتاج موافقة Abanob — G-026)
```prisma
model Level {
  id          String   @id @default(uuid()) @db.Uuid
  churchId    String   @db.Uuid
  church      Church   @relation(fields: [churchId], references: [id], onDelete: Cascade)
  orderIndex  Int                          // 1..4 — للترتيب فقط، مش منطق
  slug        String   @db.VarChar(100)    // كود-اسم إنجليزي
  nameAr      String   @db.VarChar(150)    // الاسم كما يقوله Abanob حرفيًا
  description String?
  isActive    Boolean  @default(true)
  // ... نمط الحذف الموحّد (DEC-002)
  @@unique([churchId, orderIndex])
  @@unique([churchId, slug])
}
```

**قاعدة من قرار Abanob (2026-12-05، G-005):** نفس منطق اللجان — **ممنوع** `enum Level` وممنوع `if (levelOrder === 1)`. كل اختلاف بين مستوى والتاني بيتعبّر في **صفوف قواعد** في `phase-09`، مش في فرع منطقي.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-01/task-01-level-model` from the up-to-date main.
- [ ] 2. **اسأل Abanob عن `nameAr` و`slug` لكل مستوى** (G-026). متكتبش أسماء من عندك لا بالعربي ولا بالإنجليزي.
- [ ] 3. اسأله: هل عدد المستويات ثابت 4 ولا الجدول يقبل مستوى خامس زي اللجان؟ (التوصية: **قابل للزيادة**، عشان متضطرش تغيير بنية بعدين.)
- [ ] 4. اعمل الـmigration: `bun run db:migrate --name add_levels`.
- [ ] 5. **متعملش** أي `LevelService` بيحوي منطق ترقي أو حساب أهلية — ده `phase-09` ومستنى قواعد Abanob (G-003).
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
