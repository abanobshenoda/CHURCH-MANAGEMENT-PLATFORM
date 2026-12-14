# Task 02: `behaviorDegree` — مين يعيّنه، نطاقه، وشاشة التعيين
Depends on: [./task-01-member-userid-decision.md](./task-01-member-userid-decision.md)
Goal: `behaviorDegree` موجود في `Member` (Int، default 10) — بس قواعد «ممتاز» مطلوبة للأهلية (G-003) ومش محددة.

## التعارض المثبّت (C-03 / G-003)
- `BUSINESS_RULES.md` → `BR-MEM-08`: `behaviorDegree` افتراضي **10**، نطاق **0–100**.
- نفس الملف → `BR-RES-02`: «سلوك ≥ 5/10» في الأهلية — **مقياسان مختلفان في نفس الملف** (من 100 ومن 10).
- `BR-RES-04`: «السلوك يؤثر على الترتيب مش النجاح» — بينما وصفك بيقول «سلوك ممتاز شرط نجاح» بتعيين من خادم الفصل + لجنة السلوك.
- `phase-09` محتاجة: «سلوك ممتاز» = كام؟ مين يعيّنه؟ (خادم الفصل + لجنة السلوك كما قلت).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-04/sub-01/task-02-behavior-degree-decision` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: (1) نطاق الدرجة: 0–100 أم 0–10؟ (2) «ممتاز» = كام؟ (مثلاً ≥ 90 من 100، أو ≥ 9 من 10). (3) مين يعيّنها — خادم الفصل، لجنة السلوك، الاتنين، أم لجنة السلوك بس؟ (4) القيمة بتتكتب في `Member.behaviorDegree` أم في جدول منفصل `BehaviorRecord` (التوصية: جدول تاريخ لو محتاج تقرير تيرم سابق)؟
- [ ] 3. سجّل القرار في `PROJECT_DECISIONS.md` وأضف ملاحظة فوق `BR-MEM-08` و`BR-RES-02` و`BR-RES-04` في `BUSINESS_RULES.md` تشير للقرار (قاعدة 5).
- [ ] 4. **اسأله عن شاشة التعيين**: محتاجة؟ أم القيمة بتدخل من API بس؟ التوصية: شاشة في `apps/controller` خادم الفصل يدخل الدرجة، ولجنة السلوك تراجع/تصادق — في `phase-09`.
- [ ] 5. لو النطاق يتغير (0–100 ↔ 0–10): migration على `Member.behaviorDegree` — **اسأله** قبل أي تغيير على بيانات موجودة.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
