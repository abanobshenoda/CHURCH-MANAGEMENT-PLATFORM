# Exam Types - أنواع الامتحانات

> **الميزة الفرعية**: Exam Types
> **الميزة الرئيسية**: Exams Management
> **التطبيق**: Controller
> **الأولوية**: 🟡 Medium

---

## 1. Overview
أنواع الامتحانات المدعومة مع أوزان مختلفة للحساب النهائي.

---

## 2. Types

| Type | Description | Weight Default | Grading Method |
|------|-------------|----------------|----------------|
| **WRITTEN** | تحريري (أسئلة مقالية، اختيار من متعدد) | 100% | Manual Entry |
| **ORAL** | شفهي (امتحان شفهي، مناقشة) | 100% | Manual Entry |
| **PRACTICAL** | عملي (مختبر، ورشة، أداء) | 100% | Rubric-based |
| **PROJECT** | مشروع (بحث، عرض، بورتفوليو) | 100% | Rubric + Milestones |

---

## 3. Weighted Final Grade

```typescript
// Final Grade Calculation
const finalGrade = exams.reduce((sum, exam) => 
  sum + (exam.grade / exam.maxGrade) * exam.weight, 0
) / exams.reduce((sum, exam) => sum + exam.weight, 0) * 100;
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Exams > Exam Types*
