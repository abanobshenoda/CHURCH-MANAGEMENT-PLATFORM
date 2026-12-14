# Event Repeat Patterns - أنماط تكرار الفعاليات

> **الميزة الفرعية**: Event Repeat Patterns
> **الميزة الرئيسية**: Events Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
نظام تكرار مرن للفعاليات: Daily، Weekly، Monthly، Yearly، Custom مع End Date، يستخدم نفس محرك التكرار في Missing Students.

---

## 2. Pattern Types

| Pattern | Parameters | Example |
|---------|-----------|---------|
| **Daily** | كل يوم | قداس يومي |
| **Weekly** | Days of Week (Sun-Sat) | درس كل أحد وأربعاء |
| **Monthly** | Day of Month (1-30) أو Pattern (First Sunday) | اجتماع أول جمعة |
| **Yearly** | Month + Day | عيد ميلاد، عيد سنوي |
| **Custom** | RRULE String | أنماط معقدة |

---

## 3. UI في Add Event Modal

```
Step 4: Repeat Pattern
- Radio: Does Not Repeat / Daily / Weekly / Monthly / Yearly / Custom
- Weekly: Checkboxes Sun-Sat
- Monthly: Radio (Day of Month / Pattern) + Day Selector
- End Date: Optional Date Picker
```

---

## 4-18. (مختصر)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Events > Repeat Patterns*
