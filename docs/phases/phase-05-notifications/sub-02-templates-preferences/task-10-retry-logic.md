# Task 10: Retry logic (retryCount, backoff, dead-letter)
Depends on: [./task-09-notification-preference.md](./task-09-notification-preference.md)
Goal: أي إشعار فاشل يعاد إرساله بعدد محاولات محدود مع backoff، وبعدها ينتقل لـDead Letter — لوحة retry في الـController.

## الحقيقة المثبّتة الآن
- `Notification` model مفيهوش `retryCount` ولا `attemptedAt` ولا `lastError`.
- `BullMQ` بيدعم retry/backoff في الـjob options — هنستفيد منه.
- **مفيش لوحة retry** في التوثيق.

## النموذج المقترح (إضافات على Notification)
```prisma
model Notification {
  // ... الحقول الحالية
  retryCount    Int       @default(0)
  maxRetries    Int       @default(3)
  lastError     String?   @db.Text
  attemptedAt   DateTime? @db.Timestamptz(6)
  // Dead Letter: لو retryCount >= maxRetries → status = FAILED بشكل نهائي
}
```

## Steps
- [ ] 1. Create branch: `git checkout -b phase-05/sub-02/task-10-retry-logic` from the up-to-date main.
- [ ] 2. أضف الحقول على `Notification` واعمل migration: `bun run db:migrate --name add_notification_retry`.
- [ ] 3. في `BullMQ` job options: `attempts: 3`، `backoff: { type: 'exponential', delay: 60000 }` (القيم من `NOTIFICATION_RETRY_MAX` و`NOTIFICATION_RETRY_BASE_MS` في env).
- [ ] 4. في `NotificationService` عند الفشل: `retryCount++`، `lastError = error.message`، `attemptedAt = now()`، لو `retryCount < maxRetries` → job re-queued، وإلا `status = FAILED` + `ActivityLog`.
- [ ] 5. لوحة Retry في `apps/controller` (Notifications → Retry Queue): قائمة الفاشلين، عدد المحاولات، آخر خطأ، زر «إعادة إرسال الآن»، زر «تجاهل».
- [ ] 6. **Dead Letter**: الفاشلين بعد `maxRetries` يفضلوا في القائمة بحالة `FAILED` للمراجعة اليدوية.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
