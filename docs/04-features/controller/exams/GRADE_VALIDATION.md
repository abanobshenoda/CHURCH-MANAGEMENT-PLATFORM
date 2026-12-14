# Grade Validation - التحقق من صحة الدرجات

> **الميزة الفرعية**: Grade Validation
> **الميزة الرئيسية**: Exams Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
نظام تحقق شامل للدرجات: نطاق، أهلية الطالب، تكرار، أعداد عشرية، مع رسائل خطأ واضحة.

---

## 2. Validation Rules

| Rule | Description | Error Message |
|------|-------------|---------------|
| **Range** | Grade ≤ Max Grade، Grade ≥ 0 | "الدرجة يجب أن تكون بين 0 و {maxGrade}" |
| **Type** | Integer إذا allowDecimals=false | "الدرجة يجب أن تكون عدداً صحيحاً" |
| **Eligibility** | الطالب مسجل في الفصل ونشط | "الطالب غير مسجل في هذا الفصل" |
| **Duplicate** | تحديث إذا موجود، إنشاء إذا جديد | "سيتم تحديث الدرجة الموجودة" |
| **Decimal** | Decimal places حسب إعدادات الامتحان | "عدد المنازل العشرية غير صحيح" |

---

## 3. Real-time Feedback

- **Green Border**: Valid
- **Red Border + Tooltip**: Invalid مع رسالة الخطأ
- **Warning Icon**: للـ Warnings (مثل: قريب من الحد الأدنى)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Exams > Grade Validation*
