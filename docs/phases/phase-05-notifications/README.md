# Phase 05: Notifications

## Goal
قنوات توصيل شغالة: In-app (Real-time Socket.IO)، Email (MJML + SendGrid)، WhatsApp (Business API + Opt-in + Fallback)، Templates (MJML + Variables + Preview)، Push (Optional) — مع تفضيلات المستخدم ولجنة أعياد الميلاد/التبريكات.

## ليه المرحلة دي خامسة (قدّمناها)
`phase-06` (الحضور) محتاجة تبلغ خادم الفصل بمن لم يحضر، و`phase-07` (الافتقاد) محتاجة تبلغ لجنة الافتقاد، و`phase-08` (الامتحانات) محتاجة تبلغ بالنتيجة والشكاوى، و`phase-12` (لجنة أعياد الميلاد) محتاجة تبعث تبريكات WhatsApp — **كلهم محتاجين قنوات توصيل**. لو القنوات جاهزة، المراحل دي تستعملها بدل ما تعيد اختراعها.

## الحقيقة المثبّتة الآن (2026-12-06)
| العنصر | الواقع |
|---|---|
| `Notification` model | موجود: `churchId`, `userId?`, `title`, `message`, `type` (enum)، `status` (enum)، `channel` (String)، `payload` (Json)، `sentAt?`, `readAt?` — **بلا `templateId`**، وبلا `retryCount` |
| `NotificationType` enum | `IN_APP`, `EMAIL`, `WHATSAPP`, `PUSH` — موجود في `enums.prisma` |
| `NotificationStatus` enum | `PENDING`, `SENT`, `FAILED`, `READ` — موجود |
| تفضيلات | **مفيش `NotificationPreference` ولا `NotificationTemplate` موديل** (G-002) — الـseed بيحط `notifications.email_enabled = false` بس |
| قنوات | Socket.IO، SendGrid، WhatsApp Business API — **مفيش حزمة ولا إعداد في `package.json` ولا `.env.example`** |
| Committee birthday | **مفيش** — `birthdays` في `CALENDAR_TYPES` seed بس (حدث سنوي)، ولا لجنة، ولا workflow تبريكات |
| `.env.example` | **مفيش** متغيرات WhatsApp/SendGrid/VAPID |

## معايير الخروج
- [ ] In-app Real-time شغال (Socket.IO gateway، join by `userId`، dropdown في Header، Read/Unread، Actions).
- [ ] Email: MJML templates + Variables + Preview + Test Send + SendGrid provider + Queue (BullMQ).
- [ ] WhatsApp: Business API (Meta) + Templates معتمدة + Opt-in + Fallback لـEmail + Rate limiting (BullMQ).
- [ ] Templates: CRUD + MJML Editor + Live Preview + Variables Panel + Test Send + Multi-language (AR/EN).
- [ ] Push (Optional): VAPID Keys، Service Worker، Subscription Management — **متعملش لو Abanob قال يستبعد**.
- [ ] تفضيلات: `NotificationPreference` per user per channel per category (Opt-in/Out).
- [ ] لجنة أعياد الميلاد: workflow تبريكات WhatsApp للأطفال (Opt-in الأب/الأم، قائمة مواليد اليوم، إرسال، Log، Fallback).
- [ ] كل `Notification` ليه `templateId` و`retryCount` و`attemptedAt` — ولوحة retry في الـController.
- [ ] متغيرات البيئة موثّقة في `.env.example` ومضافة في `docs/08-devops/ENVIRONMENT_VARIABLES.md`.
- [ ] `docs/PROGRESS.md` محدّث، و`gaps.md` مقفولة أو محوّلة لقرارات.

## Sub-phases
| Sub-phase | عنايتها |
|---|---|
| `sub-01-channels` | In-app + Email + WhatsApp + Push (قنوات الإرسال) |
| `sub-02-templates-preferences` | Templates CRUD + MJML Editor + Variables + Preview + Test Send + تفضيلات المستخدم |
| `sub-03-birthday-committee` | لجنة أعياد الميلاد + تبريكات WhatsApp workflow |

## Task index (title — depends on)
### sub-01-channels
- Task 01: متغيرات البيئة للإشعارات — `../../phase-01-foundation/sub-02-workspaces-and-apps/task-05-scaffold-controller-app.md`
- Task 02: In-app (Socket.IO gateway + real-time) — `../sub-01-channels/task-01-notification-env-vars.md`
- Task 03: Email (MJML + SendGrid + BullMQ queue) — `../sub-01-channels/task-02-in-app-realtime.md`
- Task 04: WhatsApp (Business API + Opt-in + Fallback + Rate limiting) — `../sub-01-channels/task-03-email-mjml-sendgrid.md`
- Task 05: Push (Optional — VAPID + Service Worker + Subscription) — `../sub-01-channels/task-04-whatsapp-business-api.md`

### sub-02-templates-preferences
- Task 06: NotificationTemplate model + migration — `../sub-01-channels/task-04-whatsapp-business-api.md`
- Task 07: Template CRUD + MJML Editor + Live Preview + Variables Panel — `sub-02/task-06`
- Task 08: Test Send + Multi-language (AR/EN) — `sub-02/task-07`
- Task 09: NotificationPreference model + UI (Opt-in/Out per channel per category) — `sub-02/task-08`
- Task 10: Retry logic (retryCount, backoff, dead-letter) — `sub-02/task-09`

### sub-03-birthday-committee
- Task 11: Birthday workflow (قائمة مواليد اليوم → Opt-in الأب/الأم → إرسال WhatsApp → Log + Fallback) — `../sub-02-templates-preferences/task-08-notification-preference.md`
- Task 12: Birthday Committee UI في الـController — `sub-03/task-11`

## أسئلة لازم تتقفل قبل التنفيذ
1. **Push**: مستبعدة أم مطلوبة؟ (التوثيق Low/Optional) — **اسأل Abanob**.
2. **WhatsApp Provider**: Meta رسمي (Business API) ولا وسيط (Twilio/Gupshup)؟ — **اسأله**.
3. **SendGrid API Key**: متوفر؟ ولا نبدي بموفر تاني (Mailgun/SES)؟
4. **VAPID Keys**: نولّد دلوقتي ولا نرجّعها لحد ما Push تتقرر؟
5. **Rate limiting WhatsApp**: حدود Meta (1000/يوم للبداية) — ننفّذ BullMQ queue دلوقتي؟
6. **Opt-in default**: الأب/الأم مشتركون افتراضيًا في تبريكات أعياد الميلاد، ولا محتاجين يسجلوا أنفسهم؟ (التوصية: Opt-in صريح — `WHATSAPP_INTEGRATION.md` §2).
