# Missing Task Creation - إنشاء مهمة متابعة غياب

> **الميزة الفرعية**: Missing Task Creation
> **الميزة الرئيسية**: Missing Students Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
إنشاء مهمة متابعة غياب مفصلة بـ 9 أقسام: Owner، Members، Method، Time، Reason، Status، Comments، Repeat، Actions.

---

## 2. Modal Sections (9 Sections)

| Section | Fields |
|---------|--------|
| **Owner** | Default: Current User، يمكن تغييره: Admins، Owner Missing Student = Any Users، Controller = Same Role، Teacher = Same Teacher in Same Class |
| **Members** | Multi-select Members مع Search، Filters |
| **Missing Method** | Radio: Visit / Phone / Message / Custom (+ Custom Text) |
| **Time** | From Time، To Time |
| **Reason** | Select من Saved Reasons + "Add Custom Reason" (يحفظ للاستخدام المستقبلي) |
| **Status** | Default: Waiting |
| **Comments** | Text Area |
| **Repeat** | Weekly / Bi-weekly / Monthly / Yearly مع Days Checkboxes + End Date |
| **Actions** | Save / Cancel / Make Status Done (مع Confirmation: جميع المعينين يجب أن يكملوا) |

---

## 3. Multi-user Assignment Logic

```
Task واحدة → عدة معنيين (Owner + Teacher + Father of Confession)
كل معين يجب أن يضغط "Mark Done"
فقط عند اكتمال الجميع → Status = Done
Dashboard Shows: "My Missing Students التي لم أعملها" مع Count
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Missing Students > Task Creation*
