# 01 — إنشاء الفرع

> ميزة: **الأدوات المشتركة (تواريخ، تحقق، تصدير)** · فرع: `feat/shared-utilities`

**الهدف**: فرع مستقل لهذه الميزة فقط.

```bash
git switch develop
git pull origin develop
git switch -c feat/shared-utilities
```

**قبل أي كود**: اقرأ التوثيق المرجعي بالكامل وحدّد النماذج والـ endpoints.

**مخرجات هذه الخطوة**: فرع جاهز + قائمة واضحة بما سيُبنى.

> **لا تدمج أبداً مباشرة في `develop` أو `main`.**

