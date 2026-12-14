# Task 05: حسم عدد الـmodels الحقيقي والموديلات الناقصة
Depends on: [./task-02-first-migration.md](./task-02-first-migration.md)
Goal: أعرف بالظبط كام موديل موجود، وأي موديل مسمّى في التوثيق ومفقود — قبل ما نبني عليه مراحل.

## الحقيقة المثبتة الآن
- `prisma/models/` = **39 ملف** + `enums.prisma`. commit `abe1556` بيقول «56 models» — الرقم مش مطابق.
- `docs/02-database/DATABASE_OVERVIEW.md` §3.2 بيسمّي **15 موديل مش موجودين في `DATABASE_SCHEMA.md`**: `ClassUser`, `AttendanceDevice`, `ResultSettings`, `MissingTaskAction`, `Report`, `ScheduledReport`, `ImportJob`, `ExportJob`, `NotificationTemplate`, `NotificationPreference`, `LiturgyMedia`, `LiturgyPresentation`, `Commemoration`, `CopticDateMapping`, `MediaFile`.
- `MediaFile` مذكور في `SYSTEM_ARCHITECTURE.md` §7.1/§7.2 ومش في الـschema — وهو مطلوب لـ`phase-12` (أدوات اللجان الإعلامية).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-01/sub-04/task-05-model-count-and-missing-models` from the up-to-date main.
- [ ] 2. اعمل مقارنة حرفية: أسماء الـmodels في `prisma/models/*.prisma` مقابل الجداول في `docs/02-database/DATABASE_SCHEMA.md` مقابل قائمة `DATABASE_OVERVIEW.md` §3.2.
- [ ] 3. اكتب الجدول الناتج في `docs/gaps.md` (G-002): اسم الموديل / موجود في الكود؟ / موجود في التوثيق؟ / المرحلة اللي محتاجاه.
- [ ] 4. متضفّش أي موديل في المرحلة دي. كل موديل ناقص بيتضاف في المرحلة صاحبة الاختصاص: `MediaFile` → `phase-12`؛ `Report`/`ScheduledReport` → `phase-10`؛ `ResultSettings` → `phase-09`؛ `NotificationTemplate`/`NotificationPreference` → `phase-05`؛ الموديلات اللي كلها Liturgy/Synaxarion → **مؤجلة** حسب قرار Abanob.
- [ ] 5. حدّث `docs/02-database/DATABASE_OVERVIEW.md` بملاحظة فوق الملف بالعدد الحقيقي (ملاحظة، مش إعادة كتابة).
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
