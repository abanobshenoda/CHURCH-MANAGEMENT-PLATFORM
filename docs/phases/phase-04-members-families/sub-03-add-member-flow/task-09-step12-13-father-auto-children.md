# Task 09: Step 12/13 Father Role + Auto-add children
Depends on: [./task-08-step3-national-id.md](./task-08-step3-national-id.md)
Goal: Step 12 (Family Role) + Step 13 (Auto-add children) — كما في `MEMBER_ADD_TIMELINE.md` §4.12/§4.13.

## الحقيقة المثبّتة الآن
- Step 12: RadioButtons لدور العضو: Father / Mother / Son / Daughter.
- لو Father/Mother → يظهر Section «إضافة الأبناء تلقائياً».
- Step 13: يستخدم الأسماء (Second/Third/Fourth) للأبناء، Fields لكل ابن: Gender، Birthdate (Optional). Auto-fill: نفس العنوان، نفس التليفون، نفس العائلة.
- **متعملش** `FamilyMember` هنا — العضوية بتتخلق بعد الـSubmit. دي بس بيانات الـUI.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-04/sub-03/task-09-step12-13-father-auto-children` from the up-to-date main.
- [ ] 2. ابنِ `Step12_FamilyRole`: Radio Group (Father/Mother/Son/Daughter) + Conditional Section يظهر لو Father/Mother.
- [ ] 3. ابنِ `Step13_AutoChildren`: Dynamic List لكل ابن (Gender، Birthdate) + زر Add/Remove + Preview Auto-fill (العنوان، التليفون، Family ID).
- [ ] 4. **اسأل Abanob**: حد أقصى للأبناء؟ (`MEMBER_ADD_TIMELINE.md` بيقول Max 20) — أقرّه؟
- [ ] 5. **اسأله**: الأبناء لو مش فيه رقم قومي — بيتباعول Birthdate يدوي؟ والتحقق من العمر (مثلاً مش أكبر من الأب)؟
- [ ] 6. **متعملش** أي حفظ هنا — البيانات في `formData` state، الحفظ في Step 14.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
