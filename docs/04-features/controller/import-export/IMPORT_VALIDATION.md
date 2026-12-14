# Import Validation - التحقق من صحة الاستيراد

> **الميزة الفرعية**: Import Validation
> **الميزة الرئيسية**: Import & Export
> **التطبيق**: Controller
> **الأولوية**: 🟠 High

---

## 1. Overview
نظام تحقق شامل لملفات الاستيراد: Header Validation، Row Validation، Cross-row Validation، Referential Integrity.

---

## 2. Validation Levels

| Level | Description | Action on Fail |
|-------|-------------|----------------|
| **Header** | Required Columns موجودة؟ | Abort Import |
| **Row** | Type، Range، Format، Required | Mark Row Error |
| **Cross-row** | Duplicate IDs، Unique Constraints | Mark Row Error |
| **Referential** | Foreign Keys موجودة (Class IDs، User IDs) | Mark Row Error |
| **Business Rules** | Custom Logic (Age Range، Grade Range) | Mark Row Error |

---

## 3. Error Report

```
Error Report Excel:
- Sheet 1: Summary (Total Rows، Valid، Errors، Warnings)
- Sheet 2: Row Errors (Row، Column، Value، Error، Suggestion)
- Sheet 3: Warnings (Row، Column، Warning)
```

---

## 4. Options

- **Skip Invalid Rows**: يستورد الصحيحة فقط، يتخطى الخاطئة
- **Abort on Error**: يوقف الاستيراد بالكامل
- **Dry Run**: اختبار فقط، لا يحفظ

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Import/Export > Import Validation*
