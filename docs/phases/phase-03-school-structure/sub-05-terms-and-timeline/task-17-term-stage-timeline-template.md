# Task 17: قالب زمن دورة التيرم (2–3 أسابيع مناهج، أسبوع تعيين…)
Depends on: [./task-16-periods-inside-each-term.md](./task-16-periods-inside-each-term.md)
Goal: التوقيتات اللي قالها Abanob تتخفظ كقالب قابل للضبط، مش أرقام مكتوبة جوه الكود.

## التوقيتات كما قالها Abanob (2026-12-05) — مرجع حرفي
| المرحلة | توقيتها |
|---|---|
| تجهيز المناهج والزمن | **2–3 أسابيع قبل التيرم** |
| تعيين الخدام للفصول لكل مادة | **أسبوع قبل التيرم** (بمسؤول الخدمة) |
| كتابة الامتحانات | **قبل الامتحانات بشهر تقريبًا**، ومدتها **أسبوع تقريبًا** |
| التقديم لمراجعة لجان المواد | **أسبوع تقريبًا** |
| الاعتماد والطباعة | **أسبوع تقريبًا** |
| إعلان خريطة المقار والمراقبين | **قبل الامتحانات بأسبوع** |
| تقديم العذر بعد الإعلان | **يومين**، وبعدين **تُقفل** |
| إدخال الدرجات بعد كل مادة | **نافذة أسبوع** |

**لا رقم من دول مكتوب في `docs/` في أي مكان** (تم التحقق — `docs/13-execution/FEATURES/exams/` قالب عام، و`04-features/controller/exams/` فيه 5 ملفات CRUD/درجات بس). أي تنفيذ دلوقتي هيكون اختراع.

## المقصود في الـschema (اسأله قبل التنفيذ)
```prisma
model TermStageTemplate {
  id          String  @id @default(uuid()) @db.Uuid
  slug        String  @db.VarChar(80)      // 'curriculum_prep', 'servant_assignment', ...
  nameAr      String  @db.VarChar(150)
  weeksBefore Int?                         // "قبل التيرم بـ N أسابيع"
  durationWeeks Int?                       // "مدتها N أسابيع"
  orderIndex  Int
  @@unique([slug])
}
```
**متعملش** ثابت `const CURRICULUM_PREP_WEEKS = 3`. قراره (G-005) عام: الأسماء والأرقام القابلة للتغيير تبقى في جداول.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-05/task-17-term-stage-timeline-template` from the up-to-date main.
- [ ] 2. **اسأل Abanob عن شكل الاحتساب**: «2–3 أسابيع» — المستخدم يختار عدد أسابيع ولا النظام يقترح مدى؟ وكيف يتحوّل لأسابيع فعلية على التقويم (تواريخ ميلادية ولا تقويم قبطي — `SEEDS.md` §7 وDEC-007 عندهم رأي)؟ **متحسبش تواريخ من عندك.**
- [ ] 3. **اسأله**: القالب ثابت لكل تيرم ولا لكل مستوى/فصل قالب مختلف؟ وهل يقدر يعدّله في منتصف السنة؟
- [ ] 4. **اسأله عن «نافذة العذر يومين»**: 48 ساعة بالتقويم ولا «يومين عمل»؟ و«تُقفل» بعد يومين تلقائيًا ولا بموافقة مسؤول الخدمة؟ ده بيتنفّذ في `phase-08/sub-07` بس لازم يعرف شكله هنا.
- [ ] 5. اعمل الـmigration وزرع القالب المصادق عليه فقط في `prisma/seeds/17-term-stage-template.ts` — وحسب DEC-018 اسأله: قالب إنتاجي ولا dev.
- [ ] 6. **متعملش** أي حساب تواريخ ولا شاشة عرض — `phase-08/sub-01` بتستهلكه، والتايملاين البصري مكانه `phase-10` (راجع `ACADEMIC_TIMELINE.md` عند Abanob).
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
