# تنفيذ ميزة: الصفحات العامة لموقع الشمامسة

> **الميزة**: `deacons-public-pages` · **التطبيق**: Deacons Website (apps/deacons-website)
> **الأولوية**: High · **ترتيب التنفيذ**: 36
> **الفرع**: `feat/deacons-public-pages`
> **التاريخ**: 2026-12-01

---

## التبويبات

| # | الملف | الهدف | الحالة |
|---|---|---|---|
| 01 | `01-branch.md` | إنشاء الفرع | ⬜ |
| 02 | `02-database.md` | النماذج + migration + seed | ⬜ |
| 03 | `03-db-test.md` | اختبار قاعدة البيانات | ⬜ |
| 04 | `04-api.md` | NestJS module + endpoints | ⬜ |
| 05 | `05-api-test.md` | Swagger / Scalar / Postman + tests | ⬜ |
| 06 | `06-ui.md` | الواجهة من تصميم Stitch | ⬜ |
| 07 | `07-ui-test.md` | اختبار الواجهة مع API حقيقي | ⬜ |
| 08 | `08-commit-pr.md` | Commit + Pull Request | ⬜ |

**القاعدة**: لا تبدأ تبويب قبل إغلاق السابق. التبويب لا يُغلق إلا باختباره.

---

## مخرجات هذه الميزة

**النماذج**: `Page`, `News`
**الجداول**: `pages`, `news`
**الـ endpoints**: `/api/v1/pages (public read)`
**الطبقة**: `apps/deacons-website`

---

## التبعيات — يجب اكتمالها قبل البدء

- **نظام إدارة محتوى موقع الشمامسة** (`deacons-cms` — ترتيب 34)
- **تعدد اللغات (عربي/إنجليزي)** (`deacons-multi-lang` — ترتيب 35)
- **مكتبة مكونات الواجهة المشتركة** (`ui-components` — ترتيب 5)
- **الثيم الطقسي (المواسم القبطية)** (`liturgical-theming` — ترتيب 4)

---

## توثيق مرجعي موجود (اذهب إليه بدل أن تسأل من الصفر)

- **التوثيق المرجعي لهذه الميزة**: `docs/04-features/deacons-website/public-pages/OVERVIEW.md` — يحتوي الـ18 قسم (Business Rules، Validation، Edge Cases، Completion Criteria). راجعه قبل كل خطوة.
- **التفاصيل الفرعية**: مجلد `docs/04-features/deacons-website/public-pages/` — كل ملف فيه sub-feature
- **قواعد العمل**: `docs/04-features/BUSINESS_RULES.md`
- **نموذج البيانات**: `docs/02-database/DATABASE_SCHEMA.md` — ابحث باسم النموذج
- **العلاقات**: `docs/02-database/RELATIONSHIPS.md`
- **التحقق من التبعيات**: `docs/04-features/FEATURE_DEPENDENCY_MAP.md`

---

## ملاحظات تنفيذية مهمة

OVERVIEW.md stub (1301 بايت). SEO مطلوب (next-seo + sitemap) — الجزء العام عام تماماً بدون تسجيل دخول.

---

## معيار الإنهاء

- [ ] كل تبويب من 01 إلى 08 مكتمل ومُختبَر
- [ ] اختبارات قاعدة البيانات خضراء
- [ ] اختبارات الـ API خضراء
- [ ] الواجهة مطابقة لـ `screen.png` في RTL وLTR وDark وLight
- [ ] PR مفتوح ومدموج في `develop`
- [ ] `docs/13-execution/EXECUTION-TRACKER.md` محدَّث

