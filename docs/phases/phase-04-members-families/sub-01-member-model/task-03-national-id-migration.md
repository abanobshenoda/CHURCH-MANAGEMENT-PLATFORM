# Task 03: ترحيل `nationalId`/`nationalIdHash` لو فيه بيانات
Depends on: [./task-02-behavior-degree-decision.md](./task-02-behavior-degree-decision.md)
Goal: نتأكد إن منطق التحقق والاستخراج من الرقم القومي شغال قبل ما نكتب الـ14 خطوة.

## الحقيقة المثبّتة الآن
- `Member.nationalId` و`nationalIdHash` موجودين في الموديل.
- `MEMBER_ADD_TIMELINE.md` Step 3 بيشرح التحقق (14 ديجيت، مصري) والاستخراج التلقائي: تاريخ الميلاد، الجنس، المحافظة.
- `DEC-011` اختار `egyptian-nationalid` package — المرجع.
- **مفيش كود منفّذ** لا في الـvalidation ولا الاستخراج.
- `prisma/seeds/` مفيش seed للأعضاء — البيانات الحالية في قاعدة التطوير غير معروفة.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-04/sub-01/task-03-national-id-migration` from the up-to-date main.
- [ ] 2. افحص قاعدة التطوير: `SELECT COUNT(*) FROM members WHERE national_id IS NOT NULL` وسجّل العدد.
- [ ] 3. **اسأل Abanob**: البيانات الحالية (لو فيها) بتتبع صيغة الـ14 ديجيت المصرية؟ لو لأ، هل ننظفها ولا نضيف حقل `legacy_national_id`؟
- [ ] 4. ثبّت `egyptian-nationalid` (DEC-011) في `backend/nestjs-api` واكتب `NationalIdService` فيه: `validate(id)` و`extract(id) → { birthDate, gender, governorate }`.
- [ ] 5. اختبر الخدمة على حاوية الاختبار ببيانات حقيقية ومزيفة.
- [ ] 6. **متعملش** واجهة Step 3 هنا — دي `sub-03/task-08`. المهمة دي تجهّز الخدمة بس.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
