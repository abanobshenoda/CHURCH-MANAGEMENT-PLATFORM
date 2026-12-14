# Task 05: Push (Optional — VAPID + Service Worker + Subscription)
Depends on: [./task-04-whatsapp-business-api.md](./task-04-whatsapp-business-api.md)
Goal: Web Push (VAPID Keys، Service Worker، Subscription Management) — كما في `PUSH_NOTIFICATIONS.md`. **Optional: Abanob يقرر يعملها ولا لأ.**

## الحقيقة المثبّتة الآن
- `PUSH_NOTIFICATIONS.md` عندك: VAPID Keys، Service Worker، Subscription في DB، Payload (Title، Body، Icon، Actions، Data)، TTL، Unsubscribe.
- **الأولوية Low (Optional)** في التوثيق.
- **مفيش `VAPID_*` متغيرات** ولا dependency.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-05/sub-01/task-05-push-optional` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: نعمل Push دلوقتي ولا نرجّعها؟ (التوثيق Optional — لو قال يستبعد، المهمة دي تتقفز وتتسجل في `gaps.md` كـSKIPPED).
- [ ] 3. لو نعملها: ثبّت `web-push` في `backend/nestjs-api`، وابنِ `PushService`:
   - `generateVAPIDKeys()` → يخزن في `.env` (مش في DB).
   - `subscribe(userId, subscription)` → يخزن `PushSubscription` في DB (موديل جديد).
   - `send(userId, payload)` → `webPush.sendNotification(subscription, payload)` مع TTL.
   - `unsubscribe(userId, endpoint)` → يحذف الاشتراك.
- [ ] 4. Service Worker في `apps/controller/public/sw.js` (أو `src/app/sw.ts` لو Next.js) — يتعامل مع `push` event، يعرض Notification مع Actions.
- [ ] 5. UI في Settings: «تفعيل إشعارات المتصفح» + زر انقطاع.
- [ ] 6. اختبر: subscribe → send → notification يظهر → click action → يفتح الرابط.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
