# Task 06: NotificationTemplate model + migration
Depends on: [../sub-01-channels/task-04-whatsapp-business-api.md](../sub-01-channels/task-04-whatsapp-business-api.md)
Goal: `NotificationTemplate` موديل في DB — القالب مخزن مش في الكود، كما في `NOTIFICATION_TEMPLATES.md`.

## النموذج المقترح
```prisma
model NotificationTemplate {
  id          String   @id @default(uuid()) @db.Uuid
  churchId    String   @db.Uuid
  church      Church   @relation(fields: [churchId], references: [id], onDelete: Cascade)
  name        String   @db.VarChar(150)
  channel     String   // IN_APP, EMAIL, WHATSAPP, PUSH
  subject     String?  @db.VarChar(255) // للإيميل
  body        String   @db.Text         // MJML/HTML مع Variables
  variables   String[]                  // ['userName', 'eventName', 'date', 'link', 'grade']
  language    String   @db.VarChar(10)  // AR, EN, BOTH
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now()) @db.Timestamptz(6)
  updatedAt   DateTime @updatedAt @db.Timestamptz(6)
  deletedAt   DateTime?
  isArchived  Boolean  @default(false)

  @@unique([churchId, name, channel, language])
  @@map("notification_templates")
}
```

## Steps
- [ ] 1. Create branch: `git checkout -b phase-05/sub-02/task-06-notification-template-model` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: هل `language` يبقى `AR`/`EN`/`BOTH` بس، ولا ندعم لغات تانية؟ (التوثيق AR/EN فقط).
- [ ] 3. **اسأله**: `channel` يبقى enum (`NotificationChannel`) أم String؟ (التوصية: String، عشان القنوات قابلة للتوسعة — نفس منطق اللجان G-005).
- [ ] 4. اعمل الـmigration: `bun run db:migrate --name add_notification_templates`.
- [ ] 5. **متزرعش** قوالب هنا — `task-07` و`task-08` بتعمل CRUD + UI للزراعة.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
