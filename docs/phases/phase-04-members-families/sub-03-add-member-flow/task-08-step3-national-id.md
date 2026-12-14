# Task 08: Step 3 National ID validation + auto-extract
Depends on: [./task-07-add-member-stepper-container.md](./task-07-add-member-stepper-container.md)
Goal: Checkbox "له رقم قومي؟" + 14 ديجيت validation + auto-extract (تاريخ الميلاد، الجنس، المحافظة) — كما في `MEMBER_ADD_TIMELINE.md` Step 3.

## الحقيقة المثبّتة الآن
- `NationalIdService` اتعمل في `phase-04/sub-01/task-03` (التحقق والاستخراج).
- `MEMBER_ADD_TIMELINE.md` Step 3: لو `hasNationalId = true` → الحقول (تاريخ الميلاد، الجنس، المحافظة) **تتعطّل** وتظهر مع أيقونة 🔒 وTooltip "مستخرج من الرقم القومي".
- `DEC-011`: `egyptian-nationalid` package — المرجع.
- الـUI: Checkbox، ID Field، Auto-extract Display.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-04/sub-03/task-08-step3-national-id` from the up-to-date main.
- [ ] 2. استعمل `NationalIdService.validate(id)` و`extract(id)` من `phase-04/sub-01/task-03`.
- [ ] 3. ابنِ `Step3_NationalID` component: Checkbox + ID Field + عرض البيانات المستخرجة (Read-only) + Validation State (Valid/Invalid مع رسالة).
- [ ] 4. منطق التعطيل: `hasNationalId` true → `birthDate`/`gender`/`city` disabled، والقيم من الاستخراج.
- [ ] 5. **اسأل Abanob**: الرقم القومي لو اتكتب غلط → رسالة الخطأ بالعربي، هل نمنع التقدم للخطوة 4؟ (التوصية: نعم — Validation Gate في Stepper).
- [ ] 6. اختبر على حاوية الاختبار: 14 ديجيت صحيح، 14 ديجيت غلط checksum، أقل من 14، حروف — وتأكد إن الحقول المعطّلة بتتغير صح.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
