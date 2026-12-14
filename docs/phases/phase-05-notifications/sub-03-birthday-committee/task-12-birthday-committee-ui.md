# Task 12: Birthday Committee UI في الـController
Depends on: [./task-11-birthday-workflow.md](./task-11-birthday-workflow.md)
Goal: شاشة لجنة أعياد الميلاد في `apps/controller`: مواليد اليوم، حالة الإرسال، إعادة إرسال — كما في وصفك («أعياد الميلاد تشمل تبريكات WhatsApp للأطفال»).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-05/sub-03/task-12-birthday-committee-ui` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: التصميم مش موجود في `Stitch Designs/` — هل نستخدم نمط شاشات Users & Roles (`DEC-022` Modal/Sheet)؟ **متصممش من نفسك**.
- [ ] 3. ابنِ Tab/Page في `apps/controller` (Notifications → Birthday Committee):
   - Header: تاريخ اليوم (ميلادي + قبطي)، عدد مواليد اليوم.
   - Table: اسم الطفل، العمر، الأب/الأم، رقم الواتساب، حالة Opt-in، حالة الإرسال (Sent/Failed/Fallback/Opt-out).
   - Filters: الكل / مرسل / فاشل / Opt-out.
   - Actions لكل صف: «إعادة إرسال»، «عرض Log»، «تعديل Opt-in» (يفتح NotificationPreference).
   - زر «إرسال الكل المتبقي» (يستثني Opt-out + المرسلين).
- [ ] 4. زر «إعادة إرسال» يعمل `BirthdayService.sendGreeting(childId)` ويعيد تحميل الصف.
- [ ] 5. Log تفصيلي لكل إرسال: الوقت، القناة، الحالة، الخطأ (لو فاشل)، هل fallback تم.
- [ ] 5. اختبر: مواليد اليوم + Opt-in مختلط → أرسل الكل → تحقق Log + Fallback.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
