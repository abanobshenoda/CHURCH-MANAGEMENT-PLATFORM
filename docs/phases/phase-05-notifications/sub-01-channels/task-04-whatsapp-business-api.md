# Task 04: WhatsApp (Business API + Opt-in + Fallback + Rate limiting)
Depends on: [./task-03-email-mjml-sendgrid.md](./task-03-email-mjml-sendgrid.md)
Goal: WhatsApp Business API (Meta) + Templates معتمدة + Opt-in + Fallback لـEmail + Rate limiting (BullMQ) — كما في `WHATSAPP_INTEGRATION.md`.

## الحقيقة المثبّتة الآن
- `WHATSAPP_INTEGRATION.md` عندك: Templates معتمدة من Meta، Opt-in، Fallback لـEmail، Media Support، Interactive Buttons، Providers (Meta، Twilio، Gupshup، Wati)، BullMQ للـRate Limiting.
- Use Cases: Attendance Reminder، Absence Alert، Grade Alert، Missing Task.
- **مفيش `WHATSAPP_*` متغيرات في `.env.example`** ولا dependency.
- **Opt-in**: محتاج موافقة مسبقة من العضو — `NotificationPreference` (sub-02/task-09) يحسم ده.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-05/sub-01/task-04-whatsapp-business-api` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: Provider = Meta الرسمي (Business API) ولا وسيط (Twilio/Gupshup/Wati)؟ قراره — التكلفة والـsetup مختلفين.
- [ ] 3. لو Meta: ثبّت `whatsapp-cloud-api` أو HTTP client للـGraph API. لو وسيط: الـSDK بتاعه.
- [ ] 4. ابنِ `WhatsAppService` في `src/notifications/services/whatsapp.service.ts`:
   - `send(templateName, toPhone, variables, language)` → يرسل عبر Graph API / وسيط.
   - `handleWebhook(payload)` → يستقبل `messages` و`statuses`، يحدث `Notification.status` (`SENT`/`READ`/`FAILED`).
   - Rate limiting: BullMQ queue `sendWhatsApp` مع `rateLimit: { max: 1000, duration: 86400000 }` (1000/يوم — حد Meta للبداية).
   - Opt-in check: قبل الإرسال، يتحقق من `NotificationPreference` للعضو + القناة + الفئة.
- [ ] 5. نفّذ `NotificationService.sendWhatsApp(userId, templateName, variables)` → يتحقق Opt-in → يضيف job للـqueue.
- [ ] 6. **Fallback**: لو WhatsApp فشل (rate limit، token expired، network) → `NotificationService` يبعث Email بنفس القالب (لو فيه version Email) — **اسأل Abanob**: هل الـfallback تلقائي دايمًا؟
- [ ] 7. Webhook endpoint: `/api/notifications/whatsapp/webhook` مع `WHATSAPP_WEBHOOK_VERIFY_TOKEN` verification.
- [ ] 8. **اسأل Abanob**: هل نرسّل للـ`mobile` المسجل في `Member` فقط، ولا فيه `whatsappNumber` منفصل؟ (التوصية: حقل `whatsappNumber` على `Member` — **متضفّش من نفسك، اسأله**).
- [ ] 9. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 10. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 11. Tick this task in docs/PROGRESS.md.
