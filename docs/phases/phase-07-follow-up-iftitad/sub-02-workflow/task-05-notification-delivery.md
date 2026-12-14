# Task 05: Notification delivery
Depends on: [./task-04-itifad-task-workflow.md](./task-04-itifad-task-workflow.md)
Goal: Itifad tasks تُبلّغ الأعضاء واللجان عبر القنوات المتاحة (In-app / Email / WhatsApp) حسب `NotificationPreference` من `phase-05`.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-07/sub-02/task-05-notification-delivery` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: قنوات إشعار مهام الافتقاد — In-app بس، ولا In-app + Email + WhatsApp؟ (التوصية: الثلاثة، حسب `NotificationPreference` اللي اتعمل في `phase-05/sub-02/task-09`).
- [ ] 3. **اسأله عن التوقيت**: الإشعارات تتبعث تلقائيًا بعد كل مرحلة من مراحل workflow (task-04)، ولا يبعتها العضو يدويًا؟ (التوصية: تلقائي بعد كل مرحلة + زر إرسال يدوي).
- [ ] 4. نفّذ `ItifadNotificationService` بطرق: `notifyOnCreate(taskId)`، `notifyOnComplete(taskId)`، `notifyOnEscalate(taskId)` — وكل واحدة بتحترم `NotificationPreference` للعضو واللجنة.
- [ ] 5. اربط الخدمة بـ`phase-05` channels: `NotificationService.sendInApp/sendEmail/sendWhatsApp` — **متكتبش** منطق إرسال جديد من الصفر.
- [ ] 6. سجّل كل إشعار في `Notification` بجدول `ActivityLog` — للتدقيق.
- [ ] 7. اختبر على حاوية الاختبار: مهمة اتخلقت → إشعار In-app للجنة؛ عضو معطّل WhatsApp (Opt-out) → ياخد Email بس.
- [ ] 8. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 9. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 10. Tick this task in docs/PROGRESS.md.
