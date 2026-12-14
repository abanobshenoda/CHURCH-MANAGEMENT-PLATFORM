# Task 01: متغيرات البيئة للإشعارات
Depends on: [../../phase-01-foundation/sub-02-workspaces-and-apps/task-05-scaffold-controller-app.md](../../phase-01-foundation/sub-02-workspaces-and-apps/task-05-scaffold-controller-app.md)
Goal: `.env.example` و`env.validation.ts` فيهم كل متغيرات الإشعارات — قبل ما نكتب أي كود بيقرأها.

## المتغيرات المطلوبة (استخرجت من التوثيق + gaps)
| المتغير | الوصف | مثال |
|---|---|---|
| `SENDGRID_API_KEY` | مفتاح SendGrid | `SG.xxx` |
| `SENDGRID_FROM_EMAIL` | مرسل الإيميلات | `noreply@church.org` |
| `SENDGRID_FROM_NAME` | اسم المرسل | `كنيسة الشهيد أبانوب` |
| `WHATSAPP_PROVIDER` | `meta` \| `twilio` \| `gupshup` | `meta` |
| `WHATSAPP_PHONE_NUMBER_ID` | Meta Business: Phone Number ID | `123456789` |
| `WHATSAPP_ACCESS_TOKEN` | Meta: Permanent Access Token | `EAAxxx` |
| `WHATSAPP_APP_SECRET` | Meta: App Secret (لـWebhook verification) | `xxx` |
| `WHATSAPP_WEBHOOK_VERIFY_TOKEN` | Custom verify token | `my_verify_token` |
| `WHATSAPP_RATE_LIMIT_DAILY` | حد Meta اليومي (البداية 1000) | `1000` |
| `VAPID_PUBLIC_KEY` | Web Push VAPID Public | `Bxxx` |
| `VAPID_PRIVATE_KEY` | Web Push VAPID Private | `xxx` |
| `VAPID_SUBJECT` | VAPID subject (mailto: أو https:) | `mailto:admin@church.org` |
| `NOTIFICATION_RETRY_MAX` | Max retries قبل Dead Letter | `3` |
| `NOTIFICATION_RETRY_BASE_MS` | Base backoff ms | `60000` |

## Steps
- [ ] 1. Create branch: `git checkout -b phase-05/sub-01/task-01-notification-env-vars` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: أي المتغيرات دي مطلوبة دلوقتي؟ (Push اختياري — لو قال يستبعد، نشيل VAPID. WhatsApp provider محتاج قراره — Meta أم وسيط؟)
- [ ] 3. أضف المتغيرات المختارة في `.env.example` في `main-app/` (مش في `backend/` — التوثيق بيوحدهم).
- [ ] 4. حدّث `src/config/env.validation.ts` (اللي صفر بايت — `phase-01/sub-04/task-04` بتعمله) بالـzod schema للمتغيرات دي.
- [ ] 5. **متحطش أي قيمة فعلية في `.env` أو في الكود** — المتغيرات بتقرأ من البيئة وقت التشغيل.
- [ ] 6. حدّث `docs/08-devops/ENVIRONMENT_VARIABLES.md` بملاحظة فوق الملف بالمتغيرات الجديدة.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
