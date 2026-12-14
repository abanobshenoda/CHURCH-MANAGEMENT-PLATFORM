# Results Percentage - حساب النسب المئوية

> **الميزة الفرعية**: Results Percentage
> **الميزة الرئيسية**: Results Management
> **التطبيق**: Controller
> **الأولوية**: 🟡 High

---

## 1. Overview
حساب النسب المئوية للنتائج: لكل مادة، المجموع الكلي، مع إعدادات قابلة للتكوين.

---

## 2. Calculation

```typescript
// Per Subject
subjectPercentage = (totalGrade / totalMaxGrade) * 100;

// Overall
overallPercentage = (sumOfAllGrades / sumOfAllMaxGrades) * 100;

// Rounding
// Default: 2 decimal places، قابل للتكوين
```

---

## 3. Settings

| Setting | Default | Description |
|---------|---------|-------------|
| **Decimal Places** | 2 | عدد المنازل العشرية |
| **Rounding Method** | Round Half Up | طريقة التقريب |
| **Include Behavior** | true | هل يدخل السلوك في النسبة؟ |

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Results > Percentage*
