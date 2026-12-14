# Class Communication - تواصل الفصل

> **الميزة الفرعية**: Class Communication
> **الميزة الرئيسية**: Classes Management
> **التطبيق**: Controller
> **الأولوية**: 🟡 Medium

---

## 1. Overview
إرسال رسائل للفصل: WhatsApp، Email، Notification مع تemplates.

---

## 2. Features

- **Channels**: WhatsApp، Email، In-App Notification
- **Recipients**: جميع طلاب الفصل، أولياء الأمور، المعلمين، أو مخصص
- **Templates**: رسائل جاهزة (غياب، امتحان، حدث، عام)
- **Scheduling**: إرسال فوري أو مجدول

---

## 3. UI

```
Class Row → Actions → Communicate:
- Modal: Channel Select (WhatsApp/Email/Notification)
- Recipient Filter: Students / Parents / Teachers / All
- Template Select أو Custom Message
- Send Now / Schedule
```

---

## 4. Backend

```typescript
// services/classes.service.ts
async communicate(classId: string, data: CommunicateDto, userId: string) {
  const recipients = this.getRecipients(classId, data.recipientType);
  
  if (data.channel === 'WHATSAPP') {
    await this.whatsappService.sendBulk(recipients, data.templateId, data.variables);
  } else if (data.channel === 'EMAIL') {
    await this.emailService.sendBulk(recipients, data.templateId, data.variables);
  } else {
    await this.notificationService.sendBulk(recipients, data);
  }
}
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Classes > Class Communication*
