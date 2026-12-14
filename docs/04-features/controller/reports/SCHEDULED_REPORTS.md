# Scheduled Reports - تقارير مجدولة

> **الميزة الفرعية**: Scheduled Reports
> **الميزة الرئيسية**: Reports
> **التطبيق**: Controller
> **الأولوية**: 🟢 Low

---

## 1. Overview
تقارير تعمل تلقائياً على جدول زمني وتُرسل بالإيميل: يومي، أسبوعي، شهري.

---

## 2. Features

- **Schedule**: Cron Expression (Daily، Weekly، Monthly، Custom)
- **Recipients**: قائمة مستخدمين/إيميلات
- **Format**: Excel / PDF
- **Timezone**: Africa/Cairo
- **Enable/Disable**: Toggle لكل تقرير
- **History**: آخر 10 عمليات تشغيل مع Status

---

## 3. UI

```
Scheduled Reports List:
- Name، Schedule، Recipients، Format، Status، Last Run، Next Run، Actions
- Add New: Wizard (Report Selection → Schedule → Recipients → Format)
- Run Now Button للاختبار
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Reports > Scheduled Reports*
