# Notification Templates - قوالب الإشعارات

> **الميزة الفرعية**: Notification Templates
> **الميزة الرئيسية**: Notifications
> **التطبيق**: Controller
> **الأولوية**: 🟡 Medium

---

## 1. Overview
إدارة قوالب الإشعارات: إنشاء، تعديل، معاينة، متغيرات، اختبار الإرسال.

---

## 2. Template Structure

```typescript
interface NotificationTemplate {
  id: string;
  name: string;
  channel: 'IN_APP' | 'EMAIL' | 'WHATSAPP' | 'PUSH';
  subject: string; // للإيميل
  body: string; // MJML/HTML مع Variables
  variables: string[]; // ['userName', 'eventName', 'date', 'link']
  language: 'AR' | 'EN' | 'BOTH';
}
```

---

## 3. Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `{{userName}}` | اسم المستخدم | "أحمد محمد" |
| `{{eventName}}` | اسم الفعالية | "القداس الإلهي" |
| `{{date}}` | التاريخ | "15 توت 1740" |
| `{{time}}` | الوقت | "10:00 ص" |
| `{{link}}` | رابط الإجراء | "https://app.church.com/attendance/123" |
| `{{grade}}` | الدرجة | "85%" |

---

## 4. Management UI

```
Templates List:
- Name، Channel، Language، Last Used، Actions (Edit، Preview، Test Send، Delete)

Editor:
- MJML Editor مع Live Preview
- Variables Panel (Drag & Drop)
- Test Send: Enter Test Email/Phone → Send
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Notifications > Templates*
