# Email Notifications - إشعارات البريد الإلكتروني

> **الميزة الفرعية**: Email Notifications
> **الميزة الرئيسية**: Notifications
> **التطبيق**: Controller
> **الأولوية**: 🟡 Medium

---

## 1. Overview
إرسال إشعارات بالإيميل: قوالب احترافية، نسيان كلمة مرور، تنبيهات غياب، نتائج، إعلانات.

---

## 2. Templates

| Template | Trigger | Recipients |
|----------|---------|------------|
| **Forgot Password** | طلب إعادة تعيين | Admin Email |
| **Attendance Alert** | غياب متكرر | Owner، Teacher، Parent |
| **Grade Published** | نشر نتائج | Student، Parent |
| **Missing Task Assigned** | مهمة غياب جديدة | Assigned Users |
| **Event Reminder** | قبل فعالية بـ 24س | Attendees |
| **System Announcement** | إعلانات إدارية | All Users |

---

## 3. Template Engine

- **MJML** للتصميم المتجاوب
- **Variables**: {{userName}}، {{eventName}}، {{date}}، {{link}}
- **Multi-language**: AR/EN لكل قالب

---

## 4. Providers

- **Primary**: SendGrid / Mailgun / AWS SES
- **Fallback**: Nodemailer مع SMTP
- **Queue**: BullMQ للـ Bulk Emails

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Notifications > Email*
