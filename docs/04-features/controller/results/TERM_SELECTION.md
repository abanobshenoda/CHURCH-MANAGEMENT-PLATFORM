# Term Selection - اختيار الفصل الدراسي

> **الميزة الفرعية**: Term Selection
> **الميزة الرئيسية**: Results Management
> **التطبيق**: Controller
> **الأولوية**: 🟡 High

---

## 1. Overview
اختيار الفصل الدراسي لعرض النتائج: Term 1، Term 2، Term 3، All (السنة كاملة).

---

## 2. UI

```
Term Selector Dropdown:
- Term 1 (الفصل الأول)
- Term 2 (الفصل الثاني)  
- Term 3 (الفصل الثالث)
- All (السنة كاملة - مجموع)

Auto-detect: يختار الـ Term الحالي افتراضياً
```

---

## 3. Logic

- **Term 1/2/3**: يعرض امتحانات/درجات ذلك الفصل فقط
- **All**: مجموع السنة، Qualified يعتمد على المجموع الكلي

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Results > Term Selection*
