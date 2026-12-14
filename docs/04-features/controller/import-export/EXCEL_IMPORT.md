# Excel Import - استيراد Excel

> **الميزة الفرعية**: Excel Import
> **الميزة الرئيسية**: Import & Export
> **التطبيق**: Controller
> **الأولوية**: 🟠 High

---

## 1. Overview
استيراد بيانات من Excel: أعضاء، فصول، فعاليات، درجات مع Template، Validation، Error Report، Rollback Option.

---

## 2. Features

- **Templates**: ملفات Excel جاهزة لكل نوع بيانات مع Instructions
- **Validation**: Row-level Validation قبل الحفظ
- **Error Report**: تفصيلي لكل صف (Row، Field، Error، Suggestion)
- **Rollback**: إذا فشل أي صف → تراجع كامل (Atomic)
- **Dry Run**: اختبار الاستيراد دون حفظ

---

## 3. Supported Entities

| Entity | Template Columns |
|--------|------------------|
| **Members** | 50+ Columns (Names، National ID، Address، Contact، Education، Work، Family، Classes) |
| **Classes** | Name، Description، Teachers، Owners، Controllers |
| **Events** | Title، Date/Time، Calendar Type، Attendance Mode، Location، Repeat |
| **Grades** | Student ID، Exam ID، Grade، Notes |

---

## 4. Validation Flow

```
1. Upload File → Parse Excel
2. Header Validation: Required Columns موجود؟
3. Row Validation: كل صف → Type، Range، Format، Duplicates
4. Cross-row Validation: Duplicate IDs، Referential Integrity
5. Error Report Generation
6. إذا All Valid + User Confirms → Atomic Insert
6. Rollback على أي فشل
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Import/Export > Excel Import*
