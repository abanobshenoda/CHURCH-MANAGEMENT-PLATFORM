# Academic Periods - الفترات الدراسية

> **الميزة الفرعية**: Academic Periods
> **الميزة الرئيسية**: Academic Years & Periods
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
إدارة الفترات داخل السنة الدراسية: دراسة، مراجعة، امتحانات، عطلة مع ألوان، ترتيب، وتحقق من عدم التداخل.

---

## 2. Period Types

| Type | Color | Description |
|------|-------|-------------|
| **STUDY** | أخضر | فترة دراسة منتظمة |
| **REVIEW** | برتقالي | فترة مراجعة قبل الامتحانات |
| **EXAMS** | أحمر | فترة امتحانات |
| **BREAK** | أزرق | عطلة (نصف سنة، صيفية، أعياد) |
| **CUSTOM** | بنفسجي | فترة مخصصة |

---

## 3. Validation Rules

- لا تداخل في التواريخ بين فترات نفس السنة
- التسلسل المنطقي: End Date فترة N + 1 Day = Start Date فترة N+1
- كل فترة لها Color ثابت للنوع

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Academic Years > Periods*
