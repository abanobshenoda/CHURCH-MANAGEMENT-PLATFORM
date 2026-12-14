# REVIEW CHECKLIST — قبل كل Commit و Pull Request

> **استخدم هذه القائمة في تبويب 08-commit-pr.md لكل ميزة.**
> **لا تدمج أي PR إلا إذا كل البنود خضراء.**

---

## 1. الكود (Code Quality)

| ✔ | البند | تفاصيل |
|---|---|---|
| | **TypeScript** | `bun run typecheck` — صفر أخطاء |
| | **ESLint** | `bun run lint` — صفر أخطاء، صفر تحذيرات `error` |
| | **Prettier** | `bun run format` — لا تغييرات (مُنسق مسبقًا) |
| | **No `any`** | بحث `any` في الملفات الجديدة — صفر نتائج (استخدم `unknown` أو نوع صحيح) |
| | **No `console.log`** | بحث `console.log` / `debugger` في الملفات الجديدة — صفر نتائج |
| | **No Secrets** | بحث `password`، `secret`، `token`، `key` في الكود — لا قيم حقيقية |
| | **Imports مرتبة** | `import` حسب: خارجي → `@church/*` → نسبي (ESLint يفرض هذا) |
| | **أسماء متغيرات واضحة** | لا `data`، `res`، `temp` — استخدم `memberResponse`، `attendanceRecords`، إلخ |

---

## 2. الاختبارات (Testing)

| ✔ | البند | تفاصيل |
|---|---|---|
| | **Unit Tests (Backend)** | `bun test` في `backend/nestjs-api` — خضراء |
| | **Unit Tests (Frontend)** | `bun test` في `apps/*` — خضراء |
| | **Integration Tests** | `bun test:e2e` أو `supertest` — كل endpoints: 200/201، 401، 403، 400، 409، 404 |
| | **DB Tests** | Vitest على constraints، relations، soft delete، indexes — خضراء |
| | **E2E Tests** | `bunx playwright test` — Happy path + RTL + Dark + Mobile خضراء |
| | **Visual Regression** | `bunx playwright test --project=chromium-rtl` — لقطات مطابقة |
| | **Coverage** | Backend Unit ≥ 80%، Integration ≥ 70% (حرجة 100%)، Frontend ≥ 70% |

---

## 3. الـ API (Backend)

| ✔ | البند | تفاصيل |
|---|---|---|
| | **Swagger موثّق** | كل endpoint جديد له `@ApiTags`، `@ApiOperation`، `@ApiOkResponse`/`@ApiCreatedResponse` مع `type` صحيح |
| | **DTOs مع `@ApiProperty`** | كل حقل في DTO عليه `@ApiProperty({ example: ..., description: ... })` |
| | **Guards** | كل endpoint عليه `@UseGuards(JwtAuthGuard, PermissionsGuard)` + `@Permissions('...')` |
| | **Validation** | Zod pipe على كل DTO (لا `class-validator` على نفس الـ DTO) |
| | **ActivityLog** | أي عملية تعديل/حذف تسجل في ActivityLog (قبل/بعد) |
| | **Error Responses** | 400/401/403/404/409/500 بأشكال موحدة ورسائل بالعربي |
| | **No Breaking Changes** | لا تغيير في endpoints موجودة بدون major version + migration path |

---

## 4. الواجهة (Frontend)

| ✔ | البند | تفاصيل |
|---|---|---|
| | **مطابقة Stitch** | الصفحة مطابقة لـ `screen.png` (ألوان، مسافات، تخطيط) |
| | **الحالات الأربع** | Loading (Skeleton) · Empty · Error · Success — كلها موجودة |
| | **RTL كامل** | `dir="rtl"`، الأيقونات تنعكس، الجداول RTL، الأرقام عربية/إنجليزية صحيحة |
| | **Dark + Light** | `localStorage.getItem('theme')` يعمل، الألوان من CSS variables، لا hardcoded colors |
| | **High Contrast** | يعمل ولا يكسر التخطيط |
| | **Mobile 375px** | لا overflow، لا عناصر مخفية، touch targets ≥ 44px |
| | **Accessibility** | Tab order منطقي، Focus visible، Contrast ≥ 4.5:1، ARIA labels حيث لزم |
| | **@church/ui-components** | لا `<div>` منقوشة مكررة — استخدم DataTable, FormField, Dialog, Button, Card, إلخ |
| | **@church/api-client** | لا `fetch` مباشر — استخدم hooks من `@church/api-client/queries/...` |
| | **No Hydration Mismatch** | `useEffect` للـ client-only، `suppressHydrationWarning` فقط حيث ضروري |

---

## 5. قاعدة البيانات

| ✔ | البند | تفاصيل |
|---|---|---|
| | **Migration مقروءة** | `migration.sql` قرئت كاملاً — لا `DROP TABLE`، لا `CASCADE` غير متوقع |
| | **Soft Delete** | `deletedAt` + `isArchived`، الاستعلامات الافتراضية تستثني المحذوفة |
| | **ChurchId** | كل جدول رئيسي فيه `churchId` (multi-tenancy) |
| | **Indexes** | `@@index` على أعمدة البحث/الفلترة الشائعة، `EXPLAIN ANALYZE` يؤكد Index Scan |
| | **Constraints** | Unique، Not Null، Check constraints موجودة ومختبرة |
| | **Relations** | `onDelete: Restrict` للبيانات التاريخية، `SetNull` للاختيارية، `Cascade` فقط للتركيبية |
| | **Seed** | البيانات الأساسية موجودة في seed، demo data محمية بـ `NODE_ENV === 'development'` |

---

## 6. Git & Commit

| ✔ | البند | تفاصيل |
|---|---|---|
| | **Commit Messages** | صيغة Conventional Commits: `feat(scope): description` بالإنجليزي، imperative |
| | **Commits صغيرة** | Commit بعد كل تبويب (02، 03، 04، 05، 06، 07) — ليس commit واحد كبير |
| | **Branch Name** | `feat/<scope>-<feature-slug>` — يطابق `FEATURES/<feature-slug>/README.md` |
| | **Rebased** | `git pull origin develop` + `git rebase develop` قبل PR |
| | **No Merge Commits** | التاريخ خطي (Squash Merge في PR) |

---

## 7. Pull Request

| ✔ | البند | تفاصيل |
|---|---|---|
| | **Title** | `feat(scope): feature name in English` |
| | **Description** | ملخص التغييرات + رابط الميزة في `FEATURES/` + لقطة شاشة إن تغيرت UI |
| | **Reviewers** | مطوّر واحد على الأقل (راجع بنفسك بعد ساعة إن وحدك) |
| | **CI Passes** | GitHub Actions: typecheck + lint + test + playwright — كلها خضراء |
| | **Squash Merge** | إلى `develop` |
| | **Branch Deleted** | الفرع محذوف بعد الدمج |
| | **Local Sync** | `git pull origin develop` بعد الدمج |

---

## 8. توثيق

| ✔ | البند | تفاصيل |
|---|---|---|
| | **EXECUTION-TRACKER.md** | محدّث: التبويبات 01–08 خضراء، التاريخ، الفرع |
| | **PROJECT_DECISIONS.md** | أي قرار جديد مسجّل بتنسيق DEC-XXX |
| | **Swagger** | يعكس الواقع — لا endpoint موثق غير موجود، ولا موجود غير موثق |
| | **CHANGELOG.md** | مدخل للإصدار القادم (إن كان هذا الإصدار) |

---

## كيفية الاستخدام

```bash
# في تبويب 08-commit-pr.md للميزة:
# 1. انسخ هذه القائمة إلى ملف مؤقت
# 2. ضع ✔ أمام كل بند محقق
# 3. إذا أي بند ❌: أصلح، اختبر، ثم راجع مرة أخرى
# 4. فقط عندما كل البنود ✔: افتح PR
```

---

*إذا ضغطت لدمج PR وبند واحد ❌ — ستندم لاحقًا. التزم بالقائمة.*