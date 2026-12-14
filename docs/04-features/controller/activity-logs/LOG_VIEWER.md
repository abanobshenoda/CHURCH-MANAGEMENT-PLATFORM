# Log Viewer - عارض السجلات

> **الميزة الفرعية**: Log Viewer
> **الميزة الرئيسية**: Activity Logs
> **التطبيق**: Controller
> **الأولوية**: 🟡 Medium

---

## 1. Overview
واجهة عرض سجلات التدقيق مع فلاتر، بحث، تصدير.

---

## 2. Features

- **Filters**: Date Range، User، Action، Resource Type، Resource ID، Result (Success/Failure)
- **Search**: Full-text في Metadata، Error Message
- **Pagination**: 50/100/200 per page
- **Export**: Excel، CSV
- **Drill Down**: Click على Log → Details Modal مع Old/New Values

---

## 3. UI

```
Logs Page:
- Filters Bar (Collapsible)
- Table: Timestamp، User، Action، Resource، Result، IP
- Row Click → Detail Modal: Old/New Values، Metadata، Error
- Export Button
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Activity Logs > Log Viewer*
