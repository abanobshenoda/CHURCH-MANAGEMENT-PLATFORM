# Attendance Manual - الحضور اليدوي

> **الميزة الفرعية**: Attendance Manual
> **الميزة الرئيسية**: Attendance Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
تسجيل الحضور يدوياً: بحث بالاسم/الموبايل، إضافة عضو غير مسجل، Bulk Mark، مع واجهة 3 Tabs (Absents/Attends/All).

---

## 2. UI: Attendance Modal (3 Tabs)

| Tab | Content | Actions |
|-----|---------|---------|
| **Absents** | Members المتوقع حضورهم لكن لم يحضروا | Mark Present، Contact، Add Missing Task |
| **Attends** | Members الذين حضروا مع Timestamp، Attended By | Undo (Cancel Attendance) |
| **All** | Combined View مع Status Badges | Filter by Class/Gender، Export |

---

## 3. Features

- **Search**: Name / Mobile / National ID
- **Add Member Not in Event**: يفتح Member Search → يضاف للحدث + يسجل حضور
- **Bulk Mark**: Select Multiple → "Mark All Present"
- **Filter**: Class، Gender، Search
- **Export**: Present/Absent مع Classes Filter

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Attendance > Manual*
