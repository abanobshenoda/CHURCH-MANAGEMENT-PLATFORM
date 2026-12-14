# Attendance History - تاريخ الحضور

> **الميزة الفرعية**: Attendance History
> **الميزة الرئيسية**: Attendance Management
> **التطبيق**: Controller
> **الأولوية**: 🟡 Medium

---

## 1. Overview
تاريخ حضور كل عضو: آخر حضور، عدد الحضور في فترة، غيابات متكررة، مع تصفية وتصدير.

---

## 2. Features

- **Member View**: تاريخ الحضور لعضو محدد
- **Filters**: Date Range، Event، Class، Status (Present/Absent)
- **Stats**: Total Sessions، Attended، Absent، Attendance Rate %
- **Patterns**: Consecutive Absences، Frequent Absence Days
- **Export**: Excel، PDF

---

## 3. UI

```
Attendance History Page:
- Member Selector (Searchable)
- Date Range Picker
- Filters: Event، Class، Status
- Table: Date، Event، Session، Status، Marked By
- Summary Cards: Total، Present، Absent، Rate %
- Export Button
```

---

## 4. Backend

```typescript
// services/attendance.service.ts
async getMemberHistory(memberId: string, filters: HistoryFilters): Promise<AttendanceHistory> {
  const records = await this.recordRepo.findByMember(memberId, filters);
  const stats = this.calculateStats(records);
  const patterns = this.detectPatterns(records);
  return { records, stats, patterns };
}
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Attendance > History*
