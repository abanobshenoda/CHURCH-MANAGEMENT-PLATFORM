# WhatsApp Integration - تكامل واتساب

> **الميزة الفرعية**: WhatsApp Integration
> **الميزة الرئيسية**: Notifications
> **التطبيق**: Controller
> **الأولوية**: 🟡 Medium

---

## 1. Overview
إرسال رسائل واتساب للأعضاء، الفصول، الفعاليات عبر WhatsApp Business API.

---

## 2. Features

- **Templates**: معتمدة من Meta (OTP، Reminder، Alert، Notification)
- **Opt-in**: يتطلب موافقة مسبقة من العضو
- **Fallback**: إذا فشل WhatsApp → Email
- **Media Support**: Images، Documents، Location
- **Interactive Buttons**: Quick Replies، CTA Buttons

---

## 3. Providers

- **Official**: WhatsApp Business API (Meta)
- **Third-party**: Twilio، Gupshup، Wati
- **Queue**: BullMQ للـ Rate Limiting

---

## 4. Use Cases

| Use Case | Template | Recipients |
|----------|----------|------------|
| **Attendance Reminder** | قبل فعالية بساعة | Members in Event |
| **Absence Alert** | غياب 3 أيام متتالية | Parent، Teacher |
| **Grade Alert** | درجة أقل من 50% | Parent |
| **Missing Task** | مهمة غياب جديدة | Assigned Users |

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Notifications > WhatsApp*
