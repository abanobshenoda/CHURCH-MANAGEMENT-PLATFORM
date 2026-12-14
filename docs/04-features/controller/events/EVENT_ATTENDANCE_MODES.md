# Event Attendance Modes - أوضاع الحضور للفعاليات

> **الميزة الفرعية**: Event Attendance Modes
> **الميزة الرئيسية**: Events Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
3 أوضاع حضور للفعاليات تحدد: من يسجل الحضور، من يرى الفعالية، ومن يدير الحضور.

---

## 2. The 3 Modes

| Mode | Attendance | Show Logic (من يرى الفعالية) | الاستخدام |
|------|------------|------------------------------|-----------|
| **All** | الجميع | Users with Accounts / Members / Public | قداسات، احتفالات عامة |
| **Classes** | فصول محددة | نفس اختيار Classes للـ Attendance | دروس، اجتماعات فصلية |
| **No One** | لا أحد | نفس Options كـ All (لكن لا حضور) | إعلانات، تذكيرات |

---

## 3. Dynamic Show Logic

```typescript
// utils/attendanceModeLogic.ts
export function getShowOptions(attendanceMode: AttendanceMode, event: Event): ShowOption[] {
  switch (attendanceMode) {
    case 'ALL':
      return [
        { value: 'users_with_accounts', label: 'Users with Accounts' },
        { value: 'members', label: 'Members' },
        { value: 'public', label: 'Public' },
      ];
    case 'CLASSES':
      return [
        { value: 'selected_classes', label: 'Selected Classes' },
      ];
    case 'NO_ONE':
      return [
        { value: 'users_with_accounts', label: 'Users with Accounts' },
        { value: 'members', label: 'Members' },
        { value: 'public', label: 'Public' },
      ];
  }
}
```

---

## 4. UI في Add/Edit Event Modal

```
Step 3: Attendance Mode
- Radio Buttons: All / Classes / No One
- Dynamic Section "Show" يتغير بناءً على الاختيار
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Events > Attendance Modes*
