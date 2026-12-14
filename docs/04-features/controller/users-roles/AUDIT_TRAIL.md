# Audit Trail - سجل تدقيق الأدوار/الصلحيات

> **الميزة الفرعية**: Audit Trail
> **الميزة الرئيسية**: Users, Roles & Permissions
> **التطبيق**: Controller
> **الأولوية**: 🟠 High

---

## 1. Overview
تسجيل جميع التغييرات على المستخدمين/الأدوار/الصلاحيات: من، لمن، الدور/الصلاحية، متى، سبب.

---

## 2. Events Logged

| Event | Details |
|-------|---------|
| Role Assignment/Removal | من، لمن، الدور، متى |
| Permission Override | من، لمن، الصلاحية، ALLOW/DENY |
| Role Create/Edit/Delete | التفاصيل الكاملة |
| Permission Matrix Change | قبل/بعد |
| Bulk Role Changes | قائمة المستخدمين المتأثرين |

---

## 3. Model

```prisma
model RoleAuditLog {
  id        String   @id @default(cuid())
  actorId   String
  targetId  String
  action    String   // ASSIGN_ROLE، REMOVE_ROLE، OVERRIDE_PERMISSION، etc.
  oldValue  Json?
  newValue  Json?
  reason    String?
  createdAt DateTime @default(now())
  
  @@index([actorId])
  @@index([targetId])
  @@index([createdAt])
}
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Users & Roles > Audit Trail*
