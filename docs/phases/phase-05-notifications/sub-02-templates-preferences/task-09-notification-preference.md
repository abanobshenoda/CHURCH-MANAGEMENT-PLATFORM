# Task 09: NotificationPreference model + UI (Opt-in/Out per channel per category)
Depends on: [./task-08-test-send-multilang.md](./task-08-test-send-multilang.md)
Goal: تفضيلات المستخدم: أي قناة (In-app/Email/WhatsApp/Push) لأي فئة (Attendance/Grades/Missing/Events/System) — Opt-in صريح كما في `WHATSAPP_INTEGRATION.md` §2.

## النموذج المقترح
```prisma
model NotificationPreference {
  id          String   @id @default(uuid()) @db.Uuid
  churchId    String   @db.Uuid
  church      Church   @relation(fields: [churchId], references: [id], onDelete: Cascade)
  userId      String   @db.Uuid
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  channel     String   // IN_APP, EMAIL, WHATSAPP, PUSH
  category    String   // ATTENDANCE, GRADES, MISSING, EVENTS, SYSTEM, BIRTHDAY
  enabled     Boolean  @default(true)
  createdAt   DateTime @default(now()) @db.Timestamptz(6)
  updatedAt   DateTime @updatedAt @db.Timestamptz(6)

  @@unique([userId, channel, category])
  @@map("notification_preferences")
}
```

## Steps
- [ ] 1. Create branch: `git checkout -b phase-05/sub-02/task-09-notification-preference` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: هل `category` قائمة ثابتة (ATTENDANCE, GRADES, MISSING, EVENTS, SYSTEM, BIRTHDAY) أم جدول؟ (التوصية: جدول `notification_categories` — نفس منطق اللجان G-005).
- [ ] 3. **اسأله عن Opt-in default**: `WHATSAPP_INTEGRATION.md` §2 بيقول «يتطلب موافقة مسبقة» — هل الأب/الأم مشتركون افتراضيًا في تبريكات أعياد الميلاد (`BIRTHDAY` category)؟ (التوصية: **Opt-in صريح = false افتراضي**، المستخدم يفعله من Settings).
- [ ] 4. اعمل الـmigration: `bun run db:migrate --name add_notification_preferences`.
- [ ] 5. ابنِ UI في `apps/controller` (Settings → Notifications): Matrix من Checkboxes (Channels × Categories) مع Save.
- [ ] 5. في `NotificationService` قبل أي إرسال: `if (!preference.enabled) return;` — **هنا يتنفذ الـOpt-in**.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
