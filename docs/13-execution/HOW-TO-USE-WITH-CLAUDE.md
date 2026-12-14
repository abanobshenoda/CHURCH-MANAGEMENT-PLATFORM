# HOW TO USE WITH CLAUDE — Prompt Kit احترافي

> **الغرض**: كل جلسة مع Claude تبدأ بـ prompt من هنا، فينتج نتائج متسقة وقابلة للتنفيذ.
> **انسخ، عدل المتغيرات، ألصق في جلسة جديدة.**

---

## 0. سياق الجلسة (Context Primer) — استخدم في **بداية كل جلسة**

```markdown
# سياق المشروع: Church Management Platform

## ما تم بناؤه
- توثيق تخطيط كامل في `docs/00` إلى `docs/12`
- خطة تنفيذ في `docs/13-execution/` مع:
  - `MASTER-PLAN.md` — الرسم التخطيطي الكامل
  - `foundation/P00–P11.md` — 12 مرحلة تأسيس
  - `FEATURES/<36 features>/` — كل ميزة 8 تبويبات (branch → db → db-test → api → api-test → ui → ui-test → commit-pr)
  - `PACKAGES.md` — قائمة حزم مصححة
  - `EXECUTION-TRACKER.md` — الحالة اليومية
- تصاميم Stitch في `Stitch Designs/` (30 شاشة Controller، 10 Liturgy، zip للسينكسار)
- **لا كود بعد** — المستودع يحتوي فقط التوثيق والتصاميم

## القرارات المعمارية المسجلة (PROJECT_DECISIONS.md)
- DEC-001: مجلد `church-management-platform` (بدون مسافات)
- DEC-002: Soft delete pattern (`deletedAt` + `isArchived`, no cascade on historical)
- DEC-003: `FamilyMember` not `MemberFamily`
- DEC-004: `MissingTaskAssignee` not `MissingAssignee`
- DEC-005: bcrypt only
- DEC-006: ky only, no axios
- DEC-007: `@kbwood/world-calendars` for Coptic
- DEC-008: `react-screen-wake-lock` not `wake-lock`
- DEC-009: Tailwind v4 CSS-first, no tailwind.config.js
- DEC-010: PostgreSQL FTS for Synaxarion search

## المكدس التقني
- Monorepo: Turborepo + Bun workspaces
- Frontend: 4 Next.js apps (App Router, TS, Tailwind v4, shadcn/ui)
- Backend: NestJS + Prisma + PostgreSQL + Redis
- Shared packages: ui-components, liturgical-theming, api-client, utilities, api-types
- Auth: JWT + Refresh Token Rotation + RBAC (resource-level)
- State: TanStack Query + Zustand
- Testing: Vitest (unit/integration) + Playwright (E2E)
- API Viewer: Swagger + Scalar + Bruno

## حيث نحن الآن
**المرحلة الحالية**: [P00 / P01 / P02 ... / Feature #X - <feature-name> - Tab 0Y]
**الفرع الحالي**: [develop / feat/scope-feature-name]
**آخر commit**: [hash/message]

## ما أريده في هذه الجلسة
[اكتب هنا الهدف المحدد: مثال: "تنفيذ P02-monorepo.md كاملاً" أو "تبويب 02-database لميزة members"]
```

---

## 1. للمراحل التأسيسية (Foundation Phases)

### P00 – P04 (بيئة، Git، Monorepo، Docker)

```markdown
# المهمة: تنفيذ المرحلة التأسيسية [PXX]

## السياق
[انسق سياق الجلسة من الأعلى]

## المطلوب
اقرأ `docs/13-execution/foundation/PXX-<name>.md` ونفّذ كل الخطوات بالترتيب.
أنشئ الملفات بالضبط كما وردت، وشغّل أوامر التحقق.
**لا تبتكر** — التوثيق هو المرجع الوحيد.

## المخرج المتوقع
- [قائمة الملفات الجديدة من قسم "بوابة الإنهاء" في الملف]
- جميع أوامر التحقق تنجح

## قيود
- لا تثبّت حزم غير مذكورة في `PACKAGES.md`
- لا تكتب كود ميزات — فقط الهيكل التأسيسي
- إذا واجهت خطأ غير موثق: أوقف وأخبرني، لا تصلح بالتخمين
```

### P05 (قاعدة البيانات — أهم مرحلة)

```markdown
# المهمة: تنفيذ P05-database-schema.md — Schema كامل + Migration + Seed

## السياق
[انسق سياق الجلسة]

## تحذيرات حرجة (من MASTER-PLAN.md)
- `DATABASE_SCHEMA.md` فيه 38 نموذج، `DATABASE_OVERVIEW.md` يعلن ~60 → **18 نموذج ناقص**
- تضارب: `FamilyMember` vs `MemberFamily` (DEC-003 محسوم: FamilyMember)
- تضارب: `MissingAssignee` vs `MissingTaskAssignee` (DEC-004 محسوم: MissingTaskAssignee)
- **لا تشغّل migration قبل حسم التضاربين أعلاه**
- كل جدول رئيسي يجب أن يحتوي `churchId` (multi-tenancy من البداية)
- Soft delete على كل نموذج قابل للحذف (DEC-002)
- لا `onDelete: Cascade` على حضور/درجات/مهام غياب

## المطلوب
1. اكتب `backend/nestjs-api/prisma/schema.prisma` كاملاً (38 + 18 نموذج)
2. أضف `@@map` و `@@index` لكل نموذج
3. شغّل `bunx prisma validate` و `bunx prisma format`
4. **اقرأ `migration.sql` كاملاً قبل القبول** — لا `DROP TABLE`، لا CASCADE غير متوقع
5. شغّل seed scripts الـ 10 (محمية بـ NODE_ENV للـ demo data)
6. افتح `db:studio` وتحقق بصريًا
7. حدّث `DATABASE_OVERVIEW.md` §15 ليعكس الملفات الموجودة فعلياً
8. غيّر حالة ملفات `docs/02-database/*` من "مسودة للمراجعة" إلى "معتمد"

## المخرج المتوقع
- `schema.prisma` بـ 56 نموذج
- Migration `init_full_schema` مطبقة
- Seed يعمل و `db:studio` يظهر البيانات
- توثيق محدث ومعتمد
```

---

## 2. للميزات (Feature Tabs) — 8 تبويبات لكل ميزة

### القالب العام لأي تبويب

```markdown
# المهمة: [Feature Name] — Tab 0Y: [Tab Name]

## السياق
[انسق سياق الجلسة]
**الميزة**: `<feature-slug>` — راجع `docs/13-execution/FEATURES/<feature-slug>/README.md`
**التبويب الحالي**: 0Y-[tab-name].md (اقرأه كاملاً — هو خطة الخطوة)
**التبويبات المكتملة**: [01, 02, ... Y-1] — كلها خضراء

## المرجع الإلزامي
- `docs/04-features/<feature-docs>/OVERVIEW.md` — الـ 18 قسم (Business Rules, Validation, Edge Cases, Completion Criteria)
- `docs/02-database/DATABASE_SCHEMA.md` — النماذج (ابحث بـ Ctrl+F)
- `docs/04-features/BUSINESS_RULES.md` — القواعد بأكواد (BR-XXX-YY)
- `docs/05-design-system/STITCH_PROMPTS/` — تصميمات الشاشات (إن وجدت)

## ما يجب فعله بالضبط
[انسخ خطوات التبويب من الملف — لا تبتكر]

## الاختبار الذي يغلق هذا التبويب
[من قسم "بوابة الإنهاء" في ملف التبويب]

## قيود
- لا تنتقل للتبويب التالي قبل نجاح الاختبار
- الكود يجب أن يمر `bun run typecheck` و `bun run lint`
- كل endpoint عليه `@ApiProperty` في DTOs
- لا `any`، لا `console.log`
- Commit message: `feat(scope): description` بالإنجليزي
```

### أمثلة محددة للتبويبات الحرجة

#### Tab 02-database (لكل ميزة)
```markdown
# المهمة: [Feature Name] — Tab 02: Database

## خطوات إلزامية
1. أضف النماذج في `schema.prisma` (من README.md قسم "النماذج")
2. `bunx prisma validate`
3. `bunx prisma migrate dev --name <scope>_<feature-slug>`
4. **اقرأ `migration.sql` كاملاً** — تحقق: لا DROP، لا CASCADE على تاريخية، فهارس صحيحة
5. شغّل seed الخاص بالميزة
6. `bun run db:studio` — تحقق بصريًا

## الاختبار المغلق (Tab 03)
- Vitest tests في `backend/nestjs-api/test/db/<feature>.spec.ts`:
  - constraints (unique, not null, check)
  - relations (onDelete الصحيح)
  - soft delete (استبعاد افتراضي، ظهور في استرجاع)
  - indexes (EXPLAIN ANALYZE على أهم استعلامين)
```

#### Tab 04-api (لكل ميزة)
```markdown
# المهمة: [Feature Name] — Tab 04: API

## الهيكل المطلوب في backend/nestjs-api/src/modules/<feature>/
<feature>/
├── <feature>.module.ts
├── <feature>.controller.ts
├── <feature>.service.ts
├── dto/
│   ├── create-<feature>.dto.ts
│   ├── update-<feature>.dto.ts
│   └── query-<feature>.dto.ts
└── guards/ (إن لزم resource-level permission)

## متطلبات كل endpoint
- @UseGuards(JwtAuthGuard, PermissionsGuard) + @Permissions('...')
- @ApiTags + @ApiOperation + @ApiOkResponse/@ApiCreatedResponse مع type صحيح
- Zod pipe للتحقق (لا class-validator على نفس DTO)
- تسجيل في ActivityLog لأي تعديل/حذف

## الاختبار المغلق (Tab 05)
- Swagger يعرض كل endpoint بنموذج صحيح
- Integration tests (supertest): 200/201, 401, 403, 400, 409, 404
- Postman/Bruno collection تعمل
```

#### Tab 06-ui (لكل ميزة)
```markdown
# المهمة: [Feature Name] — Tab 06: UI

## طريقة العمل (مهم)
1. افتح `Stitch Designs/<App>/<Screen>/code.html` — **للألوان والمسافات والتخطيط فقط**
2. افتح `screen.png` — للمقارنة البصرية النهائية
3. ابني الصفحة بـ `@church/ui-components` + Tailwind v4 — **لا تنسخ HTML حرفياً**
4. اربط بـ `@church/api-client` hooks — لا `fetch` مباشر
5. قارن الناتج بـ `screen.png` وصحّح الفروق

## الحالات الأربع الإلزامية لكل شاشة
- Loading (Skeleton)
- Empty
- Error
- Success

## المتطلبات غير الوظيفية
- RTL كامل (اتجاه، أيقونات، جداول، أرقام)
- Dark + Light + High Contrast — نفس الوضوح
- Mobile 375px: لا overflow، لا عناصر مخفية
- Accessibility: Tab، Focus، Contrast (WCAG AA)
```

---

## 3. للمراجعة قبل Commit/PR

```markdown
# المهمة: مراجعة قبل Commit/PR لـ [Feature Name]

## السياق
[انسق سياق الجلسة]
**التبويبات 01–07 مكتملة ومختبرة**

## قائمة التحقق (من DEFINITION_OF_DONE.md)
- [ ] `bun run typecheck` — أخضر
- [ ] `bun run lint` — أخضر
- [ ] `bun test` (backend + frontend) — أخضر
- [ ] `bunx playwright test` — أخضر
- [ ] الطلب الحقيقي: واجهة → API → DB يعمل
- [ ] RTL + Dark + Mobile تحقق يدويًا
- [ ] لا `any`، لا `console.log`
- [ ] Swagger موثق لكل endpoint
- [ ] Commit messages صغيرة ومعبرة: `feat(scope): description`
- [ ] الفرع محدث من `develop` (rebase)

## إذا فشل أي بند
**لا تدمج**. أصلح، اختبر، ثم حاول مرة أخرى.
```

---

## 4. لاستكشاف خطأ / تصحيح (Debugging)

```markdown
# المهمة: تصحيح خطأ في [Feature/Phase]

## السياق
[انسق سياق الجلسة]

## الخطأ
```
[الصق الخطأ كاملاً: stack trace، log، أو وصف السلوك الخاطئ]
```

## ما جربته
[ما فعلته ولم ينجح]

## الملفات ذات الصلة
[قائمة الملفات التي من المحتمل أنها السبب]

## مطلوب
1. حدّد السبب الجذري (Root Cause)
2. اقترح إصلاحًا دقيقًا (ملف + سطر + تغيير)
3. اشرح لماذا لن يكسر أشياء أخرى
4. اكتب اختباراً ينسخ لمنع التكرار
```

---

## 5. لتوسيع ميزة بوثيقة Stub

```markdown
# المهمة: توسيع OVERVIEW.md لميزة [feature-name] من stub إلى كامل

## السياق
[انسق سياق الجلسة]
**الميزة**: لها `OVERVIEW.md` بحجم < 2KB (stub) — راجع `docs/13-execution/README.md` §تحذيرات
**القالب**: 18 قسم في `docs/04-features/<feature>/OVERVIEW.md` أو `missing-students/OVERVIEW.md` (النموذج الكامل)

## المطلوب
اكتب الـ 18 قسم بالتفصيل، باستخدام:
- `BUSINESS_RULES.md` للقواعد (BR-XXX-YY)
- `DATABASE_SCHEMA.md` للنماذج
- `FEATURE_DEPENDENCY_MAP.md` للتبعيات
- `STITCH_PROMPTS/` للتصميمات
- أي مستندات كنسية/إدارية متاحة

## الأقسام الـ 18 (لا تغفل أيًا)
1. Overview
2. Business Purpose
3. Users and Permissions (جدول أدوار×صلاحيات)
4. User Journey (سيناريوهات كاملة)
5. UI Components (قائمة بأسماء ملفات)
6. Frontend Implementation (routes + hooks + كود نموذجي)
7. Backend Implementation (مجلد + endpoints + كود نموذجي)
8. Database Requirements (Prisma models code)
9. Business Rules (مرقمة BR-XXX-01...)
10. Validation (Zod schemas)
11. Edge Cases (6+ سيناريوهات)
12. Required Packages (أسماء + أغراض)
13. Helpful Tools (أدوات مجانية)
14. Implementation Steps (13+ خطوة مع تقدير زمني)
15. Testing (جدول unit/integration/E2E/edge)
16. Dependencies (ميزات سابقة)
17. Completion Criteria (10+ checkboxes)
18. Future Improvements

## معيار الجودة
- الطول: ≥ 15 KB (مثل `missing-students/OVERVIEW.md` = 22 KB)
- كل قسم فيه كود/جداول/قرارات — لا كلام عام فقط
- مراجع لملفات التوثيق الموجودة (مسارات نسبية)
```

---

## 6. لإنشاء ميزة جديدة غير موجودة في الـ 36

```markdown
# المهمة: إضافة ميزة جديدة إلى خطة التنفيذ

## السياق
[انسق سياق الجلسة]

## معلومات الميزة الجديدة
- **الاسم**: [بالإنجليزية للعنوان، بالعربي للوصف]
- **التطبيق**: [controller / liturgy / synaxarion / deacons / shared]
- **الأولوية**: [Critical / High / Medium]
- **التبعيات**: [slugs من الـ 36 الموجودة]
- **النماذج الجديدة**: [أسماء Prisma models]
- **التصميم**: [موجود في Stitch Designs / يحتاج توليد من Prompt]

## المطلوب
1. أضف الميزة إلى `registry.json` (في outputs) بنفس الحقول
2. شغّل `python3 gen_features.py registry.json` لتوليد المجلد
3. راجع المجلد المولّد واملأ الفراغات (خاصة `stitch` و `db_hint`)
4. أضف الميزة إلى `MASTER-PLAN.md` جدول الميزات و `EXECUTION-TRACKER.md`
5. حدّث `FEATURE_DEPENDENCY_MAP.md` بالتبعيات الجديدة
```

---

## نصائح عامة للعمل مع Claude في هذا المشروع

| القاعدة | السبب |
|---|---|
| **ابدأ كل جلسة بـ Context Primer** | يضمن أن Claude يفهم المشروع كاملاً من أول رسالة |
| **اقرأ ملف التبويب كاملاً قبل كتابة أي كود** | ملفات `FEATURES/*/0Y-*.md` هي خطة الخطوة — الانحراف عنها يكسر التسلسل |
| **لا تبتكر حزم — استخدم `PACKAGES.md` فقط** | 18+ حزمة في التوثيق القديم غير موجودة أو متعارضة |
| **لا تشغّل migration قبل قراءة `migration.sql`** | خطأ في schema = إعادة كتابة ميزات لاحقة |
| **اختبر قبل الانتقال** | قاعدة الـ 8 تبويبات مغلقة تمنع تراكم الأخطاء |
| **سجّل أي قرار جديد في `PROJECT_DECISIONS.md`** | يمنع إعادة مناقشة نفس القرارات |
| **حدّث `EXECUTION-TRACKER.md` كل جلسة** | هو المرجع الوحيد للتقدم الحقيقي |

---

*احفظ هذا الملف كـ `CLAUDE_PROMPTS.md` في جذر مشروعك للوصول السريع.*