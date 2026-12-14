# Users CRUD - إدارة المستخدمين

> **الميزة الفرعية**: Users CRUD
> **الميزة الرئيسية**: Users, Roles & Permissions
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
إدارة المستخدمين: إنشاء، قراءة، تحديث، حذف، تعيين أدوار، حالة الحساب، آخر دخول.

---

## 2. Features

- **CRUD**: Create، Read، Update، Delete (Soft)
- **Role Assignment**: تعيين دور/أدوار متعددة
- **Permission Override**: صلاحيات فردية تتجاوز الدور
- **Status**: Active / Inactive / Locked
- **Profile**: Avatar، Name، Email، Phone، Language، Theme
- **Audit Trail**: جميع التغييرات مسجلة

---

## 3. UI

```
Users Table:
- Columns: Avatar، Name، Email، Roles، Status، Last Login، Actions
- Actions: Edit، Roles، Permissions، Impersonate (Admin)، Delete
- Add User Modal: Name، Email، Password، Role(s)، Send Invite Email
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Users & Roles > Users CRUD*
