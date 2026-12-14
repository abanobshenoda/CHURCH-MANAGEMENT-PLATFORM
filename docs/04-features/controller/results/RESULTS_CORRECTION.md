# Results Correction - تصحيح النتائج

> **الميزة الفرعية**: Results Correction
> **الميزة الرئيسية**: Results Management
> **التطبيق**: Controller
> **الأولوية**: 🟠 High

---

## 1. Overview
نظام تصحيح النتائج: طلب تصحيح من الطالب/ولي الأمر → مراجعة الكنترول → موافقة/رفض/إعادة تصحيح → Audit Log.

---

## 2. Workflow

```
1. Student/Parent → Results Page → "Request Correction"
2. Modal: Exam، Reason، Evidence (Optional)
3. Controller → Correction Requests List → Review
4. Decision: Approve / Reject / Re-grade
5. إذا Approve/Re-grade → يحدّث الدرجة → Notification
6. Audit Log كامل
```

---

## 3. Deadline

- **Correction Window**: 14 يوم من نشر النتائج (قابلة للتكوين في Settings)

---

## 4. UI

```
Correction Requests List:
- Table: Student، Exam، Original Grade، Requested Grade، Reason، Status، Actions
- Status Badges: Pending، Under Review، Approved، Rejected
- Actions: Review → Modal مع Decision
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Results > Correction*
