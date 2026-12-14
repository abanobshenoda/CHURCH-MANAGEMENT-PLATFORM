# تنفيذ ميزة: الثيم الطقسي (المواسم القبطية)

> **الميزة**: `liturgical-theming` · **التطبيق**: Shared (packages/* + backend)
> **الأولوية**: Critical · **ترتيب التنفيذ**: 4
> **الفرع**: `feat/shared-liturgical-theming`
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

**النماذج**: `Setting`
**الجداول**: `settings`
**الـ endpoints**: `/api/v1/settings/theme`
**الطبقة**: `packages/liturgical-theming`

---

## التبعيات — يجب اكتمالها قبل البدء

- **خوارزمية التقويم القبطي** (`coptic-calendar` — ترتيب 1)
- **المصادقة والأدوار والصلاحيات** (`authentication` — ترتيب 2)

---

## توثيق مرجعي موجود (اذهب إليه بدل أن تسأل من الصفر)

- **التوثيق المرجعي لهذه الميزة**: `docs/04-features/shared/liturgical-theming/OVERVIEW.md` — يحتوي الـ18 قسم (Business Rules، Validation، Edge Cases، Completion Criteria). راجعه قبل كل خطوة.
- **التفاصيل الفرعية**: مجلد `docs/04-features/shared/liturgical-theming/` — كل ملف فيه sub-feature
- **قواعد العمل**: `docs/04-features/BUSINESS_RULES.md`
- **نموذج البيانات**: `docs/02-database/DATABASE_SCHEMA.md` — ابحث باسم النموذج
- **العلاقات**: `docs/02-database/RELATIONSHIPS.md`
- **التحقق من التبعيات**: `docs/04-features/FEATURE_DEPENDENCY_MAP.md`

---

## ملاحظات تنفيذية مهمة

10 مواسم طقسية تتحكم في ألوان كل التطبيقات عبر CSS variables. يؤثر على UI جميع التطبيقات.

---

## معيار الإنهاء

- [ ] كل تبويب من 01 إلى 08 مكتمل ومُختبَر
- [ ] اختبارات قاعدة البيانات خضراء
- [ ] اختبارات الـ API خضراء
- [ ] الواجهة مطابقة لـ `screen.png` في RTL وLTR وDark وLight
- [ ] PR مفتوح ومدموج في `develop`
- [ ] `docs/13-execution/EXECUTION-TRACKER.md` محدَّث

