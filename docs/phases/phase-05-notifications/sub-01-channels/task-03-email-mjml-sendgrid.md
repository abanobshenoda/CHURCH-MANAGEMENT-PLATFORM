# Task 03: Email (MJML + SendGrid + BullMQ queue)
Depends on: [./task-02-in-app-realtime.md](./task-02-in-app-realtime.md)
Goal: إيميلات بقوالب MJML + Variables + Preview + Test Send + SendGrid provider + BullMQ queue — كما في `EMAIL_NOTIFICATIONS.md`.

## الحقيقة المثبّتة الآن
- `EMAIL_NOTIFICATIONS.md` عندك: 6 قوالب (Forgot Password، Attendance Alert، Grade Published، Missing Task، Event Reminder، System Announcement)، MJML، Variables، Multi-language (AR/EN)، SendGrid/Mailgun/SES، BullMQ.
- **مفيش `NotificationTemplate` موديل** (G-002) — القالب بيخزن في DB، مش في الكود.
- **مفيش SendGrid dependency** ولا BullMQ في `package.json`.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-05/sub-01/task-03-email-mjml-sendgrid` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: SendGrid API Key متوفر؟ ولا نبدي بموفر تاني (Mailgun/SES)؟ — قراره، مش قرارنا.
- [ ] 3. اعمل `NotificationTemplate` migration (راجع `sub-02/task-06`) — هنا نكتفي بخدمة الإرسال.
- [ ] 4. ثبّت `@sendgrid/mail` و`bullmq` و`mjml` في `backend/nestjs-api`.
- [ ] 5. ابنِ `EmailService` في `src/notifications/services/email.service.ts`:
   - `send(templateId, to, variables, language)` → يحمل القالب، يملأ المتغيرات، يرسل عبر SendGrid.
   - `sendRaw(to, subject, html)` للرسائل العادية.
   - Queue: `BullMQ` — job `sendEmail` مع retry/backoff.
- [ ] 6. نفّذ `NotificationService.sendEmail(userId, templateId, variables)` → يخلّق `Notification` بـ`channel=EMAIL` + يضيف job للـqueue.
- [ ] 7. **اختبر على حاوية الاختبار**: Template موجود في DB → `send` بملأ المتغيرات → SendGrid API → `sentAt` يتسجل.
- [ ] 8. **اسأل Abanob**: الـfallback للـEmail لو WhatsApp فشل — ينفذ في `WhatsAppService` أم `NotificationService`؟ (التوصية: `NotificationService` بيقرر الـfallback).
- [ ] 9. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 10. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 11. Tick this task in docs/PROGRESS.md.
