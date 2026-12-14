# Task 02: In-app (Socket.IO gateway + real-time)
Depends on: [./task-01-notification-env-vars.md](./task-01-notification-env-vars.md)
Goal: إشعارات فورية في Header: Socket.IO gateway، join by `userId`، dropdown في Header، Read/Unread، Actions — كما في `IN_APP_NOTIFICATIONS.md`.

## الحقيقة المثبّتة الآن
- `Notification` model موجود، `type = IN_APP` enum موجود.
- `IN_APP_NOTIFICATIONS.md` عندك: Socket.IO Gateway، `user:${userId}` rooms، dropdown في Header مع Tabs (All/Unread/Archived)، Actions (Navigate, Dismiss, Mark Read)، Categories.
- **مفيش `NotificationGateway` ولا Socket.IO dependency** في `package.json`.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-05/sub-01/task-02-in-app-realtime` from the up-to-date main.
- [ ] 2. ثبّت `@nestjs/websockets` و`@nestjs/platform-socket.io` في `backend/nestjs-api`.
- [ ] 3. ابنِ `NotificationsGateway` في `src/notifications/gateway/notifications.gateway.ts`:
   - `@WebSocketGateway({ cors: true })`
   - `handleSubscribe(client, userId)` → `client.join('user:${userId}')`
   - `sendNotification(userId, notification)` → `server.to('user:${userId}').emit('notification', notification)`
   - `handleDisconnect` cleanup.
- [ ] 4. سجّل الـgateway في `AppModule` (أو `NotificationsModule` لو اتعمل).
- [ ] 5. ابنِ `NotificationsService.sendInApp(userId, title, message, actionUrl?, payload?)` — يخلّق `Notification` في DB + يبعت Socket.IO.
- [ ] 6. **العميل (Frontend)**: `apps/controller` محتاج `socket.io-client` وhook `useNotifications()` بيسمع `notification` event، يحدث الـbadge والـdropdown — **اسأل Abanob**: `apps/controller` scaffold اتعمل (`phase-01/sub-02/task-05`)؟
- [ ] 7. UI في Header: Bell icon + Badge (unread count) + Dropdown (Tabs: All/Unread/Archived، كل item: Icon/Title/Time/Action).
- [ ] 8. اختبر على حاوية الاختبار: user A يبعتله إشعار → يظهر في الـdropdown فورًا → Mark Read → يختفي من Unread.
- [ ] 9. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 10. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 11. Tick this task in docs/PROGRESS.md.
