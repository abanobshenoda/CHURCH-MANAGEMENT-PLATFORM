# Roles Management - إدارة الأدوار

> **الميزة الفرعية**: Roles Management
> **الميزة الرئيسية**: Users, Roles & Permissions
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
إدارة الأدوار: أدوار نظامية (Super Admin، Church Admin، Controller، Teacher، Deacon، Student، Parent) وأدوار مخصصة.

---

## 2. System Roles

| Role | Description | Permissions Scope |
|------|-------------|-------------------|
| **Super Admin** | مسؤول النظام الأعلى | Full Access + System Config |
| **Church Admin** | مسؤول الكنيسة | Church-scoped Admin |
| **Controller** | مسؤول مدرسة الشمامسة | Full Controller Access |
| **Teacher** | معلم | Class-scoped |
| **Deacon** | شماس | Limited |
| **Student** | طالب | Read Own Data |
| **Parent** | ولي أمر | Read Children Data |

---

## 3. Features

- **CRUD**: Create Custom Roles، Edit، Delete (System Roles Protected)
- **Permissions Assignment**: Matrix من 60+ Permission
- **Role Hierarchy**: Super Admin > Church Admin > Controller > Teacher > Deacon > Student/Parent

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Users & Roles > Roles Management*
