# Definition of Done — معيار الإنهاء

> ## ⚠️ Superseded by DEC-031 (2026-12-05)
> **هدف الدمج = `main`** — وليس `develop`. **تسمية الفرع = `phase-NN/sub-NN/task-NN-<short-name>`** — وليس `feature/*` ولا `feat/*`.
> الفرع يتعمل من `main` المحدث (`git checkout main && git pull` ثم `git checkout -b …`)، والدمج في `main`، وحذف الفرع محليًا وعن الـremote بعد الدمج، ثم `git pull origin main`.
> الفرع `develop` **يبقى موجودًا على الـremote وغير مستخدم** في دورة العمل (قرار Abanob 2026-12-06) — لا يُدمج فيه ولا يُشتق منه.
> **كل ذكر لـ`develop` أو لبادئات `feature/` في باقي هذا الملف أو في `BRANCH_STRATEGY.md` أو في الـ36 ملف `docs/13-execution/FEATURES/*/08-commit-pr.md` غير مُطبَّق** — المحتوى القديم محفوظ كما اختار Abanob (G-004) ولم يُحذف. المصدر الوحيد للتقدم: `docs/PROGRESS.md` (DEC-033).

---

> **هذا الملف يُستخدم في كل PR وكل ميزة.** لا يُدمج أي PR إلا إذا تحققت كل البنود.
> **المرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `docs/13-execution/FEATURES/*/08-commit-pr.md`

---

## للميزة الواحدة (Feature Level)

### 1. قاعدة البيانات
- [ ] النماذج مضافة في `schema.prisma` مع `@@map` و `@@index`
- [ ] `bunx prisma validate` ناجح
- [ ] Migration باسم الميزة: `bunx prisma migrate dev --name scope_feature-name`
- [ ] `migration.sql` مقروء: لا `DROP TABLE`، لا `CASCADE` على تاريخية
- [ ] Seed البيانات الأساسية يعمل
- [ ] **اختبارات DB خضراء**: constraints، relations، soft delete، indexes

### 2. الـ API (Backend)
- [ ] NestJS module كامل: controller + service + DTOs + guards
- [ ] كل endpoint عليه: `@UseGuards(JwtAuthGuard, PermissionsGuard)` + `@Permissions('...')`
- [ ] كل DTO عليه `@ApiProperty` (لـ Swagger)
- [ ] Swagger `/api/docs` يعرض كل endpoint بنموذج طلب/استجابة صحيح
- [ ] **اختبارات API خضراء**: 200/201، 401، 403، 400، 409، 404
- [ ] تسجيل في ActivityLog لأي عملية تعديل/حذف

### 3. الواجهة (Frontend)
- [ ] الصفحة مبنية من تصميم Stitch (`code.html` للألوان/المسافات، `screen.png` للمطابقة البصرية)
- [ ] تستخدم `@church/ui-components` — لا `<div>` منقوشة مكررة
- [ ] مربوطة بـ `@church/api-client` hooks — لا `fetch` مباشر
- [ ] **4 حالات لكل شاشة**: Loading (Skeleton) · Empty · Error · Success
- [ ] **RTL كامل**: الأيقونات، الجداول، الاتجاه، الأرقام
- [ ] **Dark + Light + High Contrast** — نفس وضوح المعلومات
- [ ] **Mobile 375px**: لا overflow، لا عناصر مخفية
- [ ] **إمكانية الوصول**: Tab يعمل، Focus ظاهر، تباين كافٍ (WCAG AA)

### 4. الاختبارات
- [ ] Unit tests للـ service تمر
- [ ] Integration tests للـ endpoints تمر
- [ ] Component tests تمر
- [ ] E2E happy path يمر (Playwright)
- [ ] Visual regression (RTL + Dark + Mobile) يمر
- [ ] Coverage >= الهدف (Backend Unit 80%، Integration 70%، Frontend 70%)

### 5. الكود
- [ ] لا `console.log` ولا `debugger` في الكود الإنتاجي
- [ ] لا `any` في TypeScript (استخدم `unknown` أو نوع صحيح)
- [ ] لا أسرار (passwords, tokens, keys) في الكود
- [ ] `bun run typecheck` أخضر
- [ ] `bun run lint` أخضر
- [ ] `bun run build` أخضر

### 6. التوثيق
- [ ] Swagger موثّق لكل endpoint
- [ ] `FEATURES/<feature>/EXECUTION-TRACKER.md` محدَّث (إذا وُجد)
- [ ] أي قرار جديد مسجّل في `PROJECT_DECISIONS.md`

---

## للـ Pull Request (PR Level)

### قبل فتح الـ PR
- [ ] كل تبويبات الميزة (01–07) مكتملة ومُختبَرة
- [ ] الـ commits صغيرة ومعبرة (ليس commit واحد كبير)
- [ ] صيغة الـ commit: `feat(scope): description` بالإنجليزي، imperative
- [ ] الفرع محدث من `develop` (`git pull origin develop` ثم `git rebase develop`)

### في الـ PR
- [ ] Title: `feat(scope): feature name in English`
- [ ] Description: ملخص التغييرات + رابط الميزة في `FEATURES/`
- [ ] Reviewers: مطوّر واحد على الأقل (حتى لو كنت وحدك — راجع بنفسك بعد ساعة)
- [ ] **Squash Merge** إلى `develop`
- [ ] حذف الفرع بعد الدمج
- [ ] `git pull origin develop` محليًا

---

## للإصدار (Release Level)

- [ ] كل الميزات في `MASTER-PLAN.md` مكتملة
- [ ] Integration tests كاملة تمر
- [ ] Performance: لا endpoint أبطأ من 500ms (p95)
- [ ] Security scan: `bun audit` لا critical، Sentry لا أخطاء حرجة
- [ ] Backup مسترجع بنجاح على بيئة staging
- [ ] Rollback صورة سابقة نجح
- [ ] `CHANGELOG.md` محدَّث
- [ ] Tag الإصدار: `git tag -a v1.0.0 -m "Release v1.0.0"`

---

## قائمة تحقق سريعة (Quick Checklist) — للاستخدام اليومي

| ✔ | البند |
|---|---|
| | `bun run typecheck` |
| | `bun run lint` |
| | `bun test` (backend + frontend) |
| | `bunx playwright test` |
| | الطلب الحقيقي من واجهة → API → DB يعمل |
| | RTL + Dark + Mobile يتحقق يدويًا |
| | لا `any` ولا `console.log` |
| | Commit message صحيح |
| | PR مفتوح ومدموج |

---

*إذا فشل أي بند: لا تدمج. أصلح، اختبر، ثم حاول مرة أخرى.*