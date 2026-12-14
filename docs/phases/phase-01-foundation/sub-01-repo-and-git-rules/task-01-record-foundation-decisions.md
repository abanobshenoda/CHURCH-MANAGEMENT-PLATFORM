# Task 01: تسجيل قرارات الأساس
Depends on: none
Goal: تسجيل كل قرارات الأساس اللي اتخذها Abanob في `docs/12-project-management/PROJECT_DECISIONS.md` برقم `DEC-` جديد، من غير تعديل أي قرار قديم.

> قاعدة ملف القرارات نفسه: «لا تعدّل قرارًا سابق — أضف قرارًا يلغيه».

## Steps
- [x] 1. Create branch: `git checkout -b phase-01/sub-01/task-01-record-foundation-decisions` from the up-to-date main.
  - `cd "D:/websites/CHURCH MANAGEMENT PLATFORM/main-app"` ثم `git checkout main && git pull`.
  - docs files مش داخل المستودع (قرار G-001)، فالشغل هنا على `docs/` مباشرة.
- [x] 2. اقرأ `docs/12-project-management/PROJECT_DECISIONS.md` واعرف آخر رقم مستخدم (`DEC-028`)، واعرف كمان إن `DEC-019…DEC-023` محتلين في `docs/01-architecture/SYSTEM_ARCHITECTURE.md` §16 — متعادش أرقامهم.
- [x] 3. أضف القرارات التالية كتبات جديدة (نفس تنسيق الملف: رقم + تاريخ 2026-12-05 + نص القرار + القرار الملغي لو فيه):
  - **Repo root**: جذر المستودع يفضل `main-app/` كما هو. (لا نقل للمستودع، لا نقل لـ`docs/`.)
  - **docs location**: `docs/` يفضل بره المستودع.
  - **Merge target**: الـmerge في `main`. **يلغي** خطوات Squash Merge في `develop` المستخدمة في `docs/12-project-management/DEFINITION_OF_DONE.md` و`docs/13-execution/FEATURES/*/08-commit-pr.md`.
  - **Numbering**: `docs/phases/phase-NN-name/sub-NN-name/task-NN-name.md` والأرقام بتعيد من أول واحد جوه كل أب.
  - **Progress source**: `docs/PROGRESS.md` مصدر التقدم الوحيد.
  - **Deferred scope**: Liturgy Presentation وSynaxarion مؤجلين؛ والمكتبات الرقمية (ألحان/تسابيح، منصة اللغة القبطية، إنجيل وقطمارس، كتب، تقويم liturgical) مؤجلة.
  - **Committee code names**: أسماء إنجليزية للّجان. قائمة المسمّحات المقترحة دي محتاجة موافقة صريحة قبل الاستخدام: `alhan`, `qebty`, `taqs`, `aqida`, `iftitad`, `birthdays`, `absence`, `program`, `behaviour`, `printing`, `control` — **اسأل Abanob عن الأسماء النهائية، متفرضش**.
  - **Public site scope**: الموقع العام = أقسام المدرسة فقط مع أماكن فاضية محجوزة للمكتبات والإحصاءات.
  - **Multi-church**: كنيسة واحدة في النطاق الحالي.
- [x] 4. سجل في نفس الملف القرار المفتوح: «قواعد التأهيل والحضور يحددها Abanob لاحقًا لكل مستوى ولكل فصول محددة» — واحيل عليه من `docs/gaps.md` (G-003 وG-007).
- [x] 5. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [x] 6. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [x] 7. Tick this task in docs/PROGRESS.md.
