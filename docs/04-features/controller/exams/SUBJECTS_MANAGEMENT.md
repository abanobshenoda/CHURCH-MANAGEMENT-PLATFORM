# Subjects Management - إدارة المواد الدراسية

> **الميزة الفرعية**: Subjects Management
> **الميزة الرئيسية**: Exams Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
إدارة المواد الدراسية: اسم، كود، وصف، سنة دراسية، فصل دراسي، درجة النجاح الافتراضية، لون للتمثيل البصري.

---

## 2. Features

- **CRUD**: إنشاء، قراءة، تحديث، حذف المواد
- **Code Unique**: كود فريد لكل مادة (مثل: COPT-101، MATH-201)
- **Academic Year/Term Filter**: فلترة حسب السنة والفصل
- **Default Settings**: Max Grade افتراضي، Pass Grade، Color
- **Color Coding**: لون مميز لكل مادة في الجداول والتقارير

---

## 3. UI

```
Subjects Tab:
- Table: Code، Name (AR/EN)، Year، Term، Max Grade، Pass Grade، Color، Actions
- Add/Edit Modal: جميع الحقول مع Color Picker
- Filter: Year، Term، Search by Name/Code
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Exams > Subjects*
