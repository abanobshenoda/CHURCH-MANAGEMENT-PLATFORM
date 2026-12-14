# Class Transfer - نقل الطلاب بين الفصول

> **الميزة الفرعية**: Class Transfer
> **الميزة الرئيسية**: Classes Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
نقل الطلاب بين الفصول: من فصل لآخر، أو من "لا فصل" لفصل، مع Preview، Audit Log، وتحديث تلقائي للعلاقات.

---

## 2. Business Purpose
- إعادة توزيع الطلاب بين الفصول عند الحاجة
- تسجيل الطلاب الجدد في فصول
- الحفاظ على سلامة البيانات أثناء النقل

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | `classes:transfer_students` |
| **Church Admin** | `classes:transfer_students` |

---

## 4. User Journey

### 4.1 نقل طلاب
```
1. Classes Page → "Transfer Members" Button
2. Modal:
   - Transfer From: Dropdown (Classes + "Not in Any Class")
   - Transfer To: Dropdown (Target Class)
   - Preview: "سينقل 15 طالب من فصل A إلى فصل B"
   - Checkbox: "Remove from source class"
3. Execute → Progress → Toast Success
```

---

## 4-18. (مختصر - يتبع نفس النمط)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Classes > Class Transfer*
