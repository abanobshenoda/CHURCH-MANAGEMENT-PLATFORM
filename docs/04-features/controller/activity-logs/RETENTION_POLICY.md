# Retention Policy - سياسة الاحتفاظ بالسجلات

> **الميزة الفرعية**: Retention Policy
> **الميزة الرئيسية**: Activity Logs
> **التطبيق**: Controller
> **الأولوية**: 🟡 Medium

---

## 1. Overview
سياسة الاحتفاظ بسجلات التدقيق: فترات الاحتفاظ، الأرشفة، الحذف.

---

## 2. Retention Periods

| Log Category | Retention | Archive After |
|--------------|-----------|---------------|
| **Auth Logs** | 1 سنة | 6 أشهر |
| **CRUD Operations** | 2 سنة | 1 سنة |
| **Grade Changes** | 5 سنوات | 2 سنوات |
| **Financial/Admin** | 7 سنوات | 3 سنوات |
| **Security Events** | 7 سنوات | 1 سنة |
| **System Events** | 1 سنة | 3 أشهر |

---

## 3. Archive Process

- **Monthly Job**: ينقل السجلات القديمة لـ Archive Table
- **Compression**: غضغط السجلات المؤرشفة
- **Storage**: Cold Storage (S3 Glacier / MinIO)
- **Retrieve**: On-demand مع SLA 24 ساعة

---

## 4. Compliance

- **GDPR/PDPL**: حق الحذف، نقل البيانات
- **Church Law**: متطلبات الكنسية للسجلات
- **Audit Standards**: معايير التدقيق المالي/الإداري

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Activity Logs > Retention Policy*
