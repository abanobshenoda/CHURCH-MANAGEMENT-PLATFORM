# Audit Logging - تسجيل التدقيق

> **الميزة الفرعية**: Audit Logging
> **الميزة الرئيسية**: Activity Logs
> **التطبيق**: Controller
> **الأولوية**: 🟠 High

---

## 1. Overview
تسجيل جميع الإجراءات المهمة في النظام: من، ماذا، متى، IP، تفاصيل، نتيجة.

---

## 2. Logged Events

| Category | Events |
|----------|--------|
| **Auth** | Login، Logout، Failed Login، Password Change، Token Refresh |
| **Members** | Create، Update، Delete، Merge، Bulk Actions، Import/Export |
| **Classes** | Create، Update، Delete، Transfer Students |
| **Events** | Create، Update، Delete، Copy، Attendance Start/End |
| **Attendance** | Session Start/End، Kiosk Scan، Manual Mark، Bulk Mark |
| **Exams/Grades** | Create Exam، Enter Grade، Bulk Grade، Correction |
| **Results** | Correction Request، Approve/Reject Correction |
| **Missing Students** | Create Task، Assign Users، Mark Done، Status Change |
| **Users/Roles** | Create User، Assign Role، Permission Override، Role Changes |
| **Settings** | Any Setting Change |
| **Import/Export** | Import Start/Complete/Failed، Export Generated |

---

## 3. Log Entry Structure

```typescript
interface AuditLogEntry {
  id: string;
  churchId: string;
  userId: string;           // Actor
  userName: string;
  userRole: string;
  action: string;           // e.g., 'MEMBER_CREATED', 'GRADE_ENTERED'
  resourceType: string;     // 'member', 'exam', 'event', etc.
  resourceId: string;       // Target Entity ID
  oldValues?: Json;         // Before (for updates)
  newValues?: Json;         // After (for creates/updates)
  metadata?: Json;          // Additional context (IP، User Agent، etc.)
  result: 'SUCCESS' | 'FAILURE';
  errorMessage?: string;
  ipAddress: string;
  userAgent: string;
  timestamp: DateTime;
}
```

---

## 4. Retention

- **Default**: 1 سنة
- **Configurable**: 30 يوم - 7 سنوات
- **Archive**: بعد فترة الاحتفاظ → Cold Storage

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Activity Logs > Audit Logging*
