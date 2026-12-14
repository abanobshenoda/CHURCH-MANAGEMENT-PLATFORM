# Event Card Actions - إجراءات بطاقة الفعالية

> **الميزة الفرعية**: Event Card Actions
> **الميزة الرئيسية**: Events Management
> **التطبيق**: Controller
> **الأولوية**: 🟡 High

---

## 1. Overview
الإجراءات المتاحة عند الضغط على Event Card: Reports، Members in Event، Edit، Copy، Enter Attendance، Delete.

---

## 2. Actions Detail

| Action | Description | Permission |
|--------|-------------|------------|
| **Reports** | تقارير الحضور للفعالية | Controller |
| **Members in Event** | قائمة الأعضاء في الفعالية | Controller |
| **Edit** | تعديل الفعالية | Controller / Resident |
| **Copy Event** | نسخ الفعالية (جديدة مع نفس البيانات) | Controller |
| **Enter Attendance** | دخول شاشة الحضور (Kiosk/Manual) | Controller / Teacher |
| **Delete** | حذف الفعالية | Controller |

---

## 3. UI

```tsx
// EventCardModal Actions
const actions = [
  { label: 'Reports', icon: BarChart, action: 'reports' },
  { label: 'Members in Event', icon: Users, action: 'members' },
  { label: 'Edit', icon: Edit, action: 'edit' },
  { label: 'Copy Event', icon: Copy, action: 'copy' },
  { label: 'Enter Attendance', icon: CheckSquare, action: 'attendance' },
  { label: 'Delete', icon: Trash2, variant: 'destructive', action: 'delete' },
];
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Events > Card Actions*
