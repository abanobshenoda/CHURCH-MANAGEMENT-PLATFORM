# Class Teachers - تعيين معلمي الفصول

> **الميزة الفرعية**: Class Teachers
> **الميزة الرئيسية**: Classes Management
> **التطبيق**: Controller
> **الأولوية**: 🟡 High

---

## 1. Overview
نظام تعيين معلمين متعددين للفصل الواحد مع أدوار مختلفة: Owner، Controller، Teacher.

---

## 2. Features

- **Multi-teacher**: فصل واحد يمكن أن يكون له عدة Teachers
- **Roles**: Owner (مسؤول)، Controller (مشرف)، Teacher (معلم)
- **Permissions**: كل دور له صلاحيات مختلفة على الفصل
- **Assignment UI**: Multi-select مع Search في Class Form

---

## 3. UI

```
Class Form → Teachers Section:
- Multi-select Dropdown مع Search
- كل مستخدم: Name، Role، Avatar
- Selected Teachers تظهر كـ Chips مع Role Badge
- يمكن تغيير Role inline
```

---

## 4. Backend

```prisma
model ClassUser {
  id        String   @id @default(cuid())
  classId   String
  class     Class    @relation(fields: [classId], references: [id], onDelete: Cascade)
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  role      ClassUserRole // OWNER، CONTROLLER، TEACHER
  
  @@unique([classId, userId, role])
}

enum ClassUserRole {
  OWNER
  CONTROLLER
  TEACHER
}
```

---

## 5. Permissions

| Role | Permissions |
|------|-------------|
| **Owner** | Full: Edit، Delete، Manage Teachers، Transfer Students، Reports |
| **Controller** | Edit Info، Manage Attendance، View Reports، Communicate |
| **Teacher** | Mark Attendance، Enter Grades، Communicate with Class |

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Classes > Class Teachers*
