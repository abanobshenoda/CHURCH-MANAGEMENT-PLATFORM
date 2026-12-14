# QR Generation - توليد رموز QR

> **الميزة الفرعية**: QR Generation
> **الميزة الرئيسية**: Import & Export
> **التطبيق**: Controller
> **الأولوية**: 🟡 Medium

---

## 1. Overview
توليد رموز QR للأعضاء، للفعاليات، للكروت التعريفية مع خيارات التخصيص.

---

## 2. QR Types

| Type | Data Encoded | Use Case |
|------|-------------|----------|
| **Member QR** | `MEMBER|{id}|{churchId}` | بطاقة عضو، حضور ذاتي |
| **Event QR** | `EVENT|{id}|{churchId}` | تسجيل حضور فعالية |
| **Attendance QR** | `ATTENDANCE|{memberId}|{eventId}|{sessionId}|{timestamp}|{sig}` | مسح ذاتي (Kiosk) |
| **QR Card** | vCard Format | بطاقة تعريف مطبوعة |

---

## 3. Options

- **Size**: 100x100 إلى 1000x1000 px
- **Error Correction**: L (7%)، M (15%)، Q (25%)، H (30%)
- **Colors**: Foreground/Background Custom
- **Logo**: Embed Church Logo في المركز
- **Format**: PNG، SVG، PDF

---

## 3. Batch Generation

- **Members**: Generate All → ZIP
- **Events**: Generate All → ZIP
- **QR Cards**: PDF (4/Page) للطباعة

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Import/Export > QR Generation*
