# تنفيذ ميزة: التقارير والتحليلات

> **الميزة**: `reports` · **التطبيق**: Controller (apps/controller)
> **الأولوية**: Medium · **ترتيب التنفيذ**: 23
> **الفرع**: `feat/controller-reports`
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

**النماذج**: `AttendanceRecord`, `Grade`, `Member`
**الجداول**: `reports`, `scheduled_reports`
**الـ endpoints**: `/api/v1/reports`
**الطبقة**: `apps/controller + backend module reports`

---

## التبعيات — يجب اكتمالها قبل البدء

- **إدارة الأعضاء (الطلاب والأسر)** (`members` — ترتيب 11)
- **إدارة الحضور (كيوسك + QR + يدوي)** (`attendance` — ترتيب 14)
- **إدارة الدرجات** (`grades` — ترتيب 16)
- **إدارة النتائج والنسب** (`results` — ترتيب 17)
- **إدارة الطلاب الغائبين** (`missing-students` — ترتيب 19)

---

## توثيق مرجعي موجود (اذهب إليه بدل أن تسأل من الصفر)

- **التوثيق المرجعي لهذه الميزة**: `docs/04-features/controller/reports/OVERVIEW.md` — يحتوي الـ18 قسم (Business Rules، Validation، Edge Cases، Completion Criteria). راجعه قبل كل خطوة.
- **التفاصيل الفرعية**: مجلد `docs/04-features/controller/reports/` — كل ملف فيه sub-feature
- **قواعد العمل**: `docs/04-features/BUSINESS_RULES.md`
- **نموذج البيانات**: `docs/02-database/DATABASE_SCHEMA.md` — ابحث باسم النموذج
- **العلاقات**: `docs/02-database/RELATIONSHIPS.md`
- **التحقق من التبعيات**: `docs/04-features/FEATURE_DEPENDENCY_MAP.md`

---

## ملاحظات تنفيذية مهمة

OVERVIEW.md stub (826 بايت). آخر ميزة في Controller لأنها تجمع كل البيانات — لا تبدأها قبل اكتمال ما تعتمد عليه.

---

## معيار الإنهاء

- [ ] كل تبويب من 01 إلى 08 مكتمل ومُختبَر
- [ ] اختبارات قاعدة البيانات خضراء
- [ ] اختبارات الـ API خضراء
- [ ] الواجهة مطابقة لـ `screen.png` في RTL وLTR وDark وLight
- [ ] PR مفتوح ومدموج في `develop`
- [ ] `docs/13-execution/EXECUTION-TRACKER.md` محدَّث

