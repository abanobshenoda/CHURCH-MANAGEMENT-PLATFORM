# Missing Status Workflow - سير حالة مهمة الغياب

> **الميزة الفرعية**: Missing Status Workflow
> **الميزة الرئيسية**: Missing Students Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
سير عمل حالة مهمة الغياب: Waiting → In Progress → Done مع Toggle Button، تتبع من قام بالـ Done.

---

## 2. Status Flow

```
WAITING (جديد، لم يبدأ)
    ↓ User يضغط "Start" أو يفتح المهمة
IN_PROGRESS (قيد التنفيذ)
    ↓ جميع المعينين يضغطون "Mark Done"
DONE (مكتملة) ✅
    → تختفي من قائمة "Pending"
    → تظهر في "Completed" مع Done Date
```

---

## 3. Toggle Button Behavior

| Current Status | Button Text | Action |
|----------------|-------------|--------|
| **WAITING** | "Start" | يغير لـ IN_PROGRESS |
| **IN_PROGRESS** | "Mark Done" | يفتح Confirmation Modal |
| **DONE** | "Reopen" (Controller فقط) | يرجع لـ IN_PROGRESS |

---

## 3. Tracking

- **Started By**: User ID، Timestamp
- **Done By Each Assignee**: User ID، Timestamp لكل معين
- **Completed At**: عندما آخر معين يضغط Done

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Missing Students > Status Workflow*
