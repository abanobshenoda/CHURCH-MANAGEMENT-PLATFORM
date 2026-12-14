# تنفيذ ميزة: الاستيراد والتصدير و QR

> **الميزة**: `import-export` · **التطبيق**: Controller (apps/controller)
> **الأولوية**: Medium · **ترتيب التنفيذ**: 22
> **الفرع**: `feat/controller-import-export`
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

**النماذج**: `Member`, `Grade`, `Event`
**الجداول**: `import_jobs`, `export_jobs`
**الـ endpoints**: `/api/v1/import-jobs, /api/v1/export-jobs`
**الطبقة**: `packages/utilities + backend module import-export`

---

## التبعيات — يجب اكتمالها قبل البدء

- **إدارة الأعضاء (الطلاب والأسر)** (`members` — ترتيب 11)
- **إدارة الفصول** (`classes` — ترتيب 12)
- **إدارة الفعاليات والتقويم** (`events` — ترتيب 13)
- **إدارة الدرجات** (`grades` — ترتيب 16)
- **إدارة النتائج والنسب** (`results` — ترتيب 17)

---

## توثيق مرجعي موجود (اذهب إليه بدل أن تسأل من الصفر)

- **التوثيق المرجعي لهذه الميزة**: `docs/04-features/controller/import-export/OVERVIEW.md` — يحتوي الـ18 قسم (Business Rules، Validation، Edge Cases، Completion Criteria). راجعه قبل كل خطوة.
- **التفاصيل الفرعية**: مجلد `docs/04-features/controller/import-export/` — كل ملف فيه sub-feature
- **قواعد العمل**: `docs/04-features/BUSINESS_RULES.md`
- **نموذج البيانات**: `docs/02-database/DATABASE_SCHEMA.md` — ابحث باسم النموذج
- **العلاقات**: `docs/02-database/RELATIONSHIPS.md`
- **التحقق من التبعيات**: `docs/04-features/FEATURE_DEPENDENCY_MAP.md`

---

## ملاحظات تنفيذية مهمة

OVERVIEW.md stub (863 بايت). الاستيراد يجب أن يمر بمرحلة preview ثم تأكيد، لا استيراد مباشر.

---

## معيار الإنهاء

- [ ] كل تبويب من 01 إلى 08 مكتمل ومُختبَر
- [ ] اختبارات قاعدة البيانات خضراء
- [ ] اختبارات الـ API خضراء
- [ ] الواجهة مطابقة لـ `screen.png` في RTL وLTR وDark وLight
- [ ] PR مفتوح ومدموج في `develop`
- [ ] `docs/13-execution/EXECUTION-TRACKER.md` محدَّث

