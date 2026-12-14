# Grade Entry - إدخال الدرجات

> **الميزة الفرعية**: Grade Entry
> **الميزة الرئيسية**: Exams Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
إدخال الدرجات للامتحانات: إدخال فردي، جماعي (Grid)، استيراد Excel مع Validation فوري.

---

## 2. Modes

| Mode | Description |
|------|-------------|
| **Single Entry** | Modal لكل طالب: Exam، Grade، Notes |
| **Grid Entry** | DataTable قابل للتعديل: صفوف=Students، أعمدة=Exams |
| **Bulk Fill** | Fill Down، Fill Right، نفس الدرجة لعدة طلاب |
| **Excel Import** | Template مع Validation، Error Report |

---

## 3. Validation

- Grade ≤ Max Grade
- Grade ≥ 0
- Integer/Decimal حسب إعدادات الامتحان
- Student في الفصل الصحيح
- لا تكرار (Update إذا موجود)

---

## 4. UI

```
Grade Entry Grid:
- Rows: Students (Name، Image، National ID)
- Columns: Exams ( dinamically )
- Cells: Editable Input مع Real-time Validation
- Color Coding: Green (Pass)، Yellow (Borderline)، Red (Fail)
- Toolbar: Bulk Fill، Import، Export، Save Draft/Submit
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Exams > Grade Entry*
