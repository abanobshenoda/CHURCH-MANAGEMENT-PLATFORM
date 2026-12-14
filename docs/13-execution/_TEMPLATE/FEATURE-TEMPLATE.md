# FEATURE TEMPLATE — قالب الميزة القياسي

> **انسخ هذا المجلد بالكامل** لأي ميزة جديدة، واملأ الفراغات.
> الميزات الـ 36 الموجودة مولّدة آليًا من `registry.json` بهذا القالب.

---

## هيكل المجلد

```
FEATURES/<feature-slug>/
├── README.md              ← هذا الملف (ملخص + تتبع)
├── 01-branch.md           ← إنشاء الفرع
├── 02-database.md         ← Schema + Migration + Seed
├── 03-db-test.md          ← اختبارات قاعدة البيانات
├── 04-api.md              ← NestJS Module + Endpoints
├── 05-api-test.md         ← Swagger/Postman + Integration Tests
├── 06-ui.md               ← واجهة من تصميم Stitch
├── 07-ui-test.md          ← اختبارات الواجهة (E2E + يدوي)
└── 08-commit-pr.md        ← Commit + Pull Request
```

---

## README.md — بيانات الميزة (املأ كل حقل)

```markdown
# تنفيذ ميزة: [العنوان بالعربي]

> **الميزة**: `<feature-slug>` · **التطبيق**: [controller / shared / liturgy / synaxarion / deacons]
> **الأولوية**: [Critical / High / Medium] · **ترتيب التنفيذ**: [رقم من MASTER-PLAN.md]
> **الفرع**: `feat/<scope>-<feature-slug>`
> **التاريخ**: 2026-XX-XX

---

## التبويبات

| # | الملف | الهدف | الحالة |
|---|---|---|---|
| 01 | `01-branch.md` | إنشاء الفرع | ⬜ |
| 02 | `02-database.md` | النماذج + migration + seed | ⬜ |
| 03 | `03-db-test.md` | اختبار قاعدة البيانات | ⬜ |
| 04 | `04-api.md` | NestJS module + endpoints | ⬜ |
| 05 | `05-api-test.md` | Swagger / Postman + tests | ⬜ |
| 06 | `06-ui.md` | واجهة من تصميم Stitch | ⬜ |
| 07 | `07-ui-test.md` | اختبار الواجهة مع API حقيقي | ⬜ |
| 08 | `08-commit-pr.md` | Commit + Pull Request | ⬜ |

**القاعدة**: لا تبدأ تبويب قبل إغلاق السابق. التبويب لا يُغلق إلا باختباره.

---

## مخرجات هذه الميزة

**النماذج**: `[Model1]`, `[Model2]`, ...
**الجداول**: `[table1]`, `[table2]`, ...
**الـ endpoints**: `/api/v1/...`
**الطبقة**: `[apps/... + backend module ...]`

---

## التبعيات — يجب اكتمالها قبل البدء

- **[Feature Name]** (`feature-slug` — ترتيب X)
- **[Feature Name]** (`feature-slug` — ترتيب Y)

---

## توثيق مرجعي موجود

- **التوثيق المرجعي**: `docs/04-features/<path>/OVERVIEW.md` — يحتوي الـ 18 قسم
- **التفاصيل الفرعية**: `docs/04-features/<path>/` — كل ملف sub-feature
- **قواعد العمل**: `docs/04-features/BUSINESS_RULES.md`
- **نموذج البيانات**: `docs/02-database/DATABASE_SCHEMA.md` — ابحث باسم النموذج
- **العلاقات**: `docs/02-database/RELATIONSHIPS.md`
- **التبعيات**: `docs/04-features/FEATURE_DEPENDENCY_MAP.md`

---

## ملاحظات تنفيذية مهمة

[أي تحذيرات، قرارات، أو تعقيدات خاصة بهذه الميزة]

---

## معيار الإنهاء

- [ ] كل تبويب من 01 إلى 08 مكتمل ومُختبَر
- [ ] اختبارات قاعدة البيانات خضراء
- [ ] اختبارات الـ API خضراء
- [ ] الواجهة مطابقة لـ `screen.png` في RTL وLTR وDark وLight
- [ ] PR مفتوح ومدموج في `develop`
- [ ] `docs/13-execution/EXECUTION-TRACKER.md` محدَّث
```

---

## 01-branch.md

```markdown
# 01 — إنشاء الفرع

> ميزة: **[العنوان بالعربي]** · فرع: `feat/<scope>-<feature-slug>`

**الهدف**: فرع مستقل لهذه الميزة فقط.

```bash
git switch develop
git pull origin develop
git switch -c feat/<scope>-<feature-slug>
```

**قبل أي كود**: اقرأ التوثيق المرجعي بالكامل وحدّد النماذج والـ endpoints.

**مخرجات هذه الخطوة**: فرع جاهز + قائمة واضحة بما سيُبنى.

> **لا تدمج أبداً مباشرة في `develop` أو `main`.**
```

---

## 02-database.md

```markdown
# 02 — قاعدة البيانات

> ميزة: **[العنوان بالعربي]** · فرع: `feat/<scope>-<feature-slug>`

**الهدف**: النماذج + الـ migration + الـ seed لهذه الميزة فقط.

```bash
# 1) عدّل backend/nestjs-api/src/prisma/schema.prisma
#    النماذج المطلوبة: `[Model1]`, `[Model2]`, ...

# 2) تحقق من صحة الـ schema
bunx prisma validate

# 3) migration باسم الميزة
bunx prisma migrate dev --name <scope>_<feature-slug>

# 4) راجع الـ SQL المتولّد قبل أي تشغيل (لا تقبله أعمى)
cat "$(ls -d backend/nestjs-api/src/prisma/migrations/*<scope>_<feature-slug>)/migration.sql"

# 5) شغّل الـ seed الخاص بهذه الميزة
bun run db:seed

# 6) راجع البيانات بصرياً
bun run db:studio
```

### النماذج والجداول

| النموذج | الجدول المتوقع | الحالة |
|---|---|---|
| `[Model1]` | `[table1]` | [موجود في DATABASE_SCHEMA.md / ⚠ غير موجود] |
| `[Model2]` | `[table2]` | [موجود في DATABASE_SCHEMA.md / ⚠ غير موجود] |

**ملاحظة**: [أي ملاحظات خاصة: soft delete، churchId، الفهارس، إلخ]

**مرجع**: `docs/02-database/DATABASE_MIGRATIONS.md` · `INDEXING_STRATEGY.md` · `DATA_INTEGRITY.md`
```

---

## 03-db-test.md

```markdown
# 03 — اختبار قاعدة البيانات

> ميزة: **[العنوان بالعربي]** · فرع: `feat/<scope>-<feature-slug>`

**الهدف**: إثبات أن البيانات صحيحة قبل كتابة أي API.

اختبارات يجب أن تغطي:
1. **Constraints**: رفض القيم المكررة، رفض null في حقل مطلوب.
2. **Relations**: حذف والد لا يترك أطفال معلّقين (تأكد من `onDelete` الصحيح).
3. **Soft delete**: السجل المحذوف soft لا يظهر في الاستعلامات الافتراضية ويظهر في الاسترجاع.
4. **Indexes**: `EXPLAIN ANALYZE` على أكثر استعلامين استخداماً — يجب ألا يكون Seq Scan على جدول كبير.
5. **Transactions**: عملية متعددة الخطوات تنجح كاملة أو ترتد كاملة.

```bash
# فحص حي عبر psql داخل الحاوية
docker compose exec postgres psql -U church_user -d church_db

-- مثال: فحص الفهارس
\di+

-- مثال: فحص قيد التكرار
SELECT column_name, constraint_name FROM information_schema.table_constraints
WHERE table_name = '[table_name]';
```

**Unit test (Prisma + Vitest/Jest)** في `backend/nestjs-api/test/db/`:
```ts
it('rejects duplicate [feature]', async () => {
  await prisma.[model].create({ data: baseData });
  await expect(prisma.[model].create({ data: baseData })).rejects.toThrow(/Unique|P2002/);
});
```

**بوابة الخروج**: لا تنتقل للـ API قبل نجاح كل اختبارات قاعدة البيانات.

**مرجع**: `docs/09-testing/TESTING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`
```

---

## 04-api.md

```markdown
# 04 — طبقة الـ API (NestJS)

> ميزة: **[العنوان بالعربي]** · فرع: `feat/<scope>-<feature-slug>`

**الهدف**: NestJS module كامل لهذه الميزة.

الهيكل المطلوب في `backend/nestjs-api/src/modules/`:
```
<feature-slug>/
├── <feature-slug>.module.ts
├── <feature-slug>.controller.ts
├── <feature-slug>.service.ts
├── dto/
│   ├── create-<feature-slug>.dto.ts
│   ├── update-<feature-slug>.dto.ts
│   └── query-<feature-slug>.dto.ts
└── guards/   (إن لزم — resource-level permission)
```

**الـ endpoints الأساسية**: `[prefix من README]`

كل endpoint يجب أن يكون عليه:
- `@UseGuards(JwtAuthGuard, PermissionsGuard)` + `@Permissions('...')`
- `@ApiTags` / `@ApiOperation` ليعرفه Swagger
- Zod pipe للتحقق (لا `class-validator` على نفس الـ DTO)
- تسجيل في ActivityLog لأي عملية تعديل/حذف

```bash
bun run dev          # يشغّل الـ backend
```

Swagger: **http://localhost:3001/api/docs**

**مرجع**: التوثيق المرجعي في README.md
```

---

## 05-api-test.md

```markdown
# 05 — اختبار الـ API

> ميزة: **[العنوان بالعربي]** · فرع: `feat/<scope>-<feature-slug>`

**الهدف**: رؤية الـ APIs تعمل، من وجهتين.

**1) يدوياً — Swagger (الأسرع):** افتح http://localhost:3001/api/docs ونفّذ كل endpoint.

**2) يدوياً — Scalar / Postman / Bruno:**
- **Scalar**: استورد `http://localhost:3001/api/docs-json`
- **Postman**: استورد نفس الـ OpenAPI JSON → Collection
- **Bruno**: `bru import openapi --source http://localhost:3001/api/docs-json --output ./apis`

**3) آلياً — Integration tests (supertest):** `backend/nestjs-api/test/`

```ts
it('POST /api/v1/[endpoint] creates and returns 201', async () => {
  const res = await request(app.getHttpServer())
    .post('/api/v1/[endpoint]').set('Authorization', `Bearer ${token}`).send(validPayload);
  expect(res.status).toBe(201);
});
```

**اختبارات إلزامية لكل ميزة:**

| الحالة | المتوقع |
|---|---|
| بدون token | `401` |
| token صحيح وصلاحية غير موجودة | `403` |
| payload ناقص | `400` + رسالة خطأ مفهومة بالعربي |
| قيمة مكررة | `409` أو `400` (متسق عبر المشروع) |
| id غير موجود | `404` |
| حذف soft | `200` ثم لا يظهر في القائمة |

**بوابة الخروج**: لا UI قبل نجاح كل الـ tests.

**مرجع**: `docs/09-testing/INTEGRATION_TESTING.md`
```

---

## 06-ui.md

```markdown
# 06 — واجهة المستخدم (من تصميم Stitch)

> ميزة: **[العنوان بالعربي]** · فرع: `feat/<scope>-<feature-slug>`

**الهدف**: تنفيذ الواجهة من تصميم Stitch الموجود، بمكوّنات Next.js الحقيقية.

**طريقة العمل (لا تنسخ HTML حرفياً):**
1. افتح `code.html` من مجلد التصميم كمصدر **للألوان والمسافات والتخطيط فقط**.
2. افتح `screen.png` للمقارنة البصرية النهائية.
3. ابنِ الصفحة بـ `@church/ui-components` (shadcn/ui + Radix) و Tailwind v4 — لا `<div>` مكرر منقوش.
4. اربط الصفحة بـ hooks من `@church/api-client` — لا `fetch` مباشر داخل المكوّنات.
5. قارن الناتج بـ `screen.png` وصحّح الفروق.

### تصميمات هذه الميزة

| الشاشة | مسار التصميم | ملف الـ Prompt |
|---|---|---|
| [Screen 1] | `Stitch Designs/<App>/<Screen>/` | `docs/05-design-system/STITCH_PROMPTS/...` |
| [Screen 2] | `Stitch Designs/<App>/<Screen>/` | `docs/05-design-system/STITCH_PROMPTS/...` |

**المرجع التصميمي**: `DESIGN_SYSTEM.md` · `COMPONENTS.md` · `RTL_LTR.md` · `RESPONSIVE_DESIGN.md` · `ACCESSIBILITY.md`

**كل شاشة يجب أن تحتوي 4 حالات**: Loading (Skeleton) · Empty · Error · Success.
**كل صفحة**: RTL كامل + Dark/Light + High Contrast.
```

---

## 07-ui-test.md

```markdown
# 07 — اختبار الواجهة

> ميزة: **[العنوان بالعربي]** · فرع: `feat/<scope>-<feature-slug>`

**الهدف**: التأكد أن الواجهة تعمل مع API حقيقي، لا مع بيانات وهمية.

**يدوياً** (كل ميزة، بدون استثناء):
- [ ] الصفحة تُفتح من الصفر بعد تسجيل دخول
- [ ] البيانات الحقيقية تظهر (لا mock)
- [ ] الإضافة/التعديل/الحذف ينعكس فوراً
- [ ] خطأ من الـ API يظهر للمستخدم برسالة مفهومة
- [ ] RTL سليم: الأيقونات، الجداول، الاتجاه، الأرقام
- [ ] Dark و Light و High Contrast — نفس وضوح المعلومات
- [ ] موبايل 375px: لا overflow، لا عناصر مخفية
- [ ] الوصول: Tab يعمل، Focus ظاهر، contraste كافٍ

**آلياً**: Playwright (مجاني) — اختبار E2E واحد على الأقل للمسار الأساسي.

```bash
bunx playwright test --project=chromium-rtl
```

**بوابة الخروج**: لا commit نهائي قبل اجتياز كل بنات القائمة أعلاه.

**مرجع**: `docs/09-testing/E2E_TESTING.md` · `docs/05-design-system/ACCESSIBILITY.md`
```

---

## 08-commit-pr.md

```markdown
# 08 — Commit + Pull Request

> ميزة: **[العنوان بالعربي]** · فرع: `feat/<scope>-<feature-slug>`

**الهدف**: إغلاق الميزة بـ commit نظيف و Pull Request.

```bash
git status
git add .
git commit -m "feat(<scope>): [feature title in English, imperative]"
git push -u origin feat/<scope>-<feature-slug>
```

**Commit messages متوقعة أثناء العمل** — commit صغير بعد كل خطوة:

| بعد إنجاز | commit المقترح |
|---|---|
| `02-database` | `feat(<scope>): add [feature-slug] database models` |
| `03-db-test` | `test(<scope>): cover [feature-slug] constraints and relations` |
| `04-api` | `feat(<scope>): implement [feature-slug] endpoints` |
| `05-api-test` | `test(<scope>): cover [feature-slug] api cases` |
| `06-ui` | `feat(<scope>): implement [feature-slug] ui from stitch design` |
| `07-ui-test` | `test(e2e): add [feature-slug] user journey` |

**Pull Request**: `feat/<scope>-<feature-slug>` → `develop` · Squash Merge · حذف الفرع بعد الدمج · ثم `git pull origin develop`.

**قبل فتح الـ PR** — راجع `../_TEMPLATE/REVIEW-CHECKLIST.md`:
- [ ] لا `console.log` متروك
- [ ] لا `any` في TypeScript
- [ ] لا مفتاح أو كلمة سر داخل الكود
- [ ] كل endpoint موثّق في Swagger
- [ ] اسم الفرع والـ commit يعكسان ما تم فعلاً

**مرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `COMMIT_CONVENTIONS.md` · `docs/12-project-management/DEFINITION_OF_DONE.md`
```