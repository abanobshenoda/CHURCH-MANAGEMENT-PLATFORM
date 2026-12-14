# Permissions Matrix - مصفوفة الصلاحيات

> **الميزة الفرعية**: Permissions Matrix
> **الميزة الرئيسية**: Users, Roles & Permissions
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
مصفوفة صلاحيات مفصلة: 60+ صلاحية مقسمة حسب الموديول (Members، Classes، Events، Attendance، Exams، Grades، Results، Missing، Users، Roles، Settings، Reports، Calendar، Import/Export، Logs).

---

## 2. Permission Categories

| Category | Permissions |
|----------|-------------|
| **Members** | view، create، edit، delete، export، import، merge، manage_family، manage_classes، view_grades |
| **Classes** | view، create، edit، delete، transfer_students، manage_teachers، communicate |
| **Events** | view، create، edit، delete، manage_calendar_types، manage_attendance، manage_residents |
| **Attendance** | view، mark، kiosk_mode، qr_scan، export، reports |
| **Academic** | view، manage_years، manage_periods |
| **Exams** | view، create، edit، delete، grades:enter، grades:edit، grades:view_all |
| **Results** | view، correct، approve_correction |
| **Missing** | view، create، edit، delete، assign_users، mark_done، reports |
| **Users/Roles** | view، create، edit، delete، manage_roles، permissions:manage |
| **Settings** | view، edit_general، edit_academic، edit_notifications، edit_appearance |
| **Reports** | view، create، schedule، export |
| **Calendar** | view، manage |
| **Import/Export** | import، export |
| **Logs** | view |

---

## 3. Default Role Permissions

| Permission | Super Admin | Church Admin | Controller | Teacher | Deacon | Student | Parent |
|------------|-------------|--------------|------------|---------|--------|---------|--------|
| members:view | ✅ | ✅ | ✅ | own class | ✅ | own | children |
| members:create | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| members:edit | ✅ | ✅ | ✅ | ❌ | ❌ | own profile | ❌ |
| members:delete | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| classes:manage_teachers | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| exams:grades:enter | ✅ | ✅ | ✅ | own class | ❌ | ❌ | ❌ |
| results:correct | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Users & Roles > Permissions Matrix*
