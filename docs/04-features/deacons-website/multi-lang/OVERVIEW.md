# Deacons Website Multi-Language - متعدد اللغات

> **الميزة الفرعية**: Multi-Language (AR/EN)
> **الميزة الرئيسية**: Deacons Website
> **التطبيق**: Deacons Website
> **الأولوية**: 🔴 Critical

---

## 1. Overview
دعم كامل للغتين العربية والإنجليزية مع RTL/LTR، تبديل فوري، SEO لكل لغة.

---

## 2. Features

- **Language Switcher**: في Header، يحفظ في localStorage
- **RTL/LTR**: تبديل اتجاه الصفحة كاملاً
- **Content Translation**: كل محتوى له نسخة AR/EN
- **SEO Per Language**: Meta Tags، Sitemap، hreflang لكل لغة
- **Date/Number Formatting**: حسب اللغة (AR: أرقام عربية، تواريخ هجرية/قبطية)

---

## 3. Implementation

```typescript
// i18n Setup (next-intl أو similar)
const locales = ['ar', 'en'] as const;
const defaultLocale = 'ar';

// Middleware للـ Locale Detection
// /ar/about → ar، /en/about → en، /about → redirect to default
```

---

## 4. Translation Management

- **CMS**: كل محتوى له حقل AR/EN
- **Fallback**: إذا EN مفقود → يظهر AR مع مؤشر
- **Admin UI**: Side-by-side Editing مع Sync Scroll

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Deacons Website > Multi-Language*
