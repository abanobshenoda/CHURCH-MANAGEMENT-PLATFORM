# 13-execution — خطة التنفيذ الكاملة

> **التاريخ**: 2026-12-01
> **الغرض**: تحويل توثيق التخطيط (docs/00 → docs/12) إلى خطوات تنفيذ فعلية بترتيب واضح.
> **هذه المجلد هو ما تفتحه كل يوم أثناء العمل.**

---

## كيف تستخدم هذا المجلد

المشروع مقسوم طبقتين:

**1) التأسيس — `foundation/` (11 مرحلة، مرة واحدة فقط)**
لا يوجد كود بعد. هذه المراحل تبني الهيكل الذي تُبنى فوقه كل الميزات: repository، monorepo، Docker، قاعدة بيانات، backend، frontend، ربطهم ببعض.

**2) الميزات — `FEATURES/` (36 ميزة)**
كل ميزة لها مجلد فيه 8 تبويبات مغلقة: فرع → قاعدة بيانات → اختبار DB → APIs → اختبار API → واجهة → اختبار واجهة → commit.

**لا تبدأ أي ميزة قبل إكمال مراحل التأسيس.** سبب فشل أغلب المشاريع الكبيرة هو بدء الميزات فوق هيكل غير مستقر.

---

## الملفات

| الملف | ماذا فيه |
|---|---|
| `MASTER-PLAN.md` | الرسم التخطيطي الكامل: من `git init` حتى الـ deployment، مع المسار الحرج |
| `EXECUTION-TRACKER.md` | حالة كل مرحلة وكل ميزة — وحدّثه أنت |
| `PACKAGES.md` | قائمة الـ packages بعد التصحيح + أوامر التثبيت لكل طبقة |
| `foundation/P00…P10` | خطوات التأسيس، ملف لكل مرحلة |
| `_TEMPLATE/FEATURE-TEMPLATE.md` | القالب الذي تُبنى به أي ميزة جديدة |
| `_TEMPLATE/REVIEW-CHECKLIST.md` | ما تراجع قبل كل commit و PR |
| `FEATURES/<feature>/` | 36 مجلدًا، 8 تبويبات لكل ميزة |
| `HOW-TO-USE-WITH-CLAUDE.md` | prompts جاهزة واحترافية لكل مرحلة |

---

## ترتيب العمل اليومي

```
1. افتح EXECUTION-TRACKER.md → اعرف أين أنت
2. اذهب للمرحلة/الميزة التالية في الترتيب
3. اقرأ docs/04-features/<الميزة>/OVERVIEW.md  ← قواعد العمل والـ edge cases
4. نفّذ تبويبات 01 → 08 بالترتيب
5. اختبر قبل كل commit
6. حدّث EXECUTION-TRACKER.md
```

---

## تحذيرات مكتشفة أثناء مراجعة التوثيق الحالي

هذه المشاكل يجب أن تُحسم قبل أو أثناء التأسيس، وهي مسجّلة في `docs/12-project-management/PROJECT_DECISIONS.md`:

1. **لا يوجد `.git` فعليًا** — `docs/00-overview/PROJECT_AUDIT.md` يقول المستودع مهيأ، لكنه غير موجود على القرص. `P01` يبدأ من `git init` حقيقي.
2. **اسم المجلد فيه مسافات** — `CHURCH MANAGEMENT PLATFORM`. مسافات في مسار project فيه Next.js + Turborepo + Docker تسبب أخطاء أدواتية متكررة على Windows. قرار مطلوب في `P01`.
3. **`DATABASE_SCHEMA.md` فيه 38 نموذج بينما `DATABASE_OVERVIEW.md` يعلن ~60** — 17 نموذجًا ناقص. `P05` يعالجه.
4. **أسماء نماذج متضاربة** في missing-students (`MissingAssignee` مقابل `MissingTaskAssignee`).
5. **اسم حزمة غير موجود**: `egyptian-national-id` (هذا اسم مكتبة Python). الصحيح `egyptian-nationalid` أو `egypt-natid`.
6. **`wake-lock` ليست الحزمة الصحيحة للمتصفح** — الصحيح `react-screen-wake-lock`.
7. **`media-session` حزمة غير ضرورية** — الـ Media Session API أصلي في المتصفح.
8. **Tailwind v4 CSS-first لكن التوثيق يحمل إضافات v3** (`@tailwindcss/forms` وغيرها) غير المتوافقة، ويذكر `tailwind.config.ts` رغم رفضه في التعليمات.
9. **`turbo.json` بصيغة Turborepo v1** (`pipeline`) بينما v2 تستخدم `tasks`.
10. **بدائل مكررة غير محسومة**: 3 مكتبات تقويم، 4 مكتبات بحث، `bcrypt` + `argon2` معًا، Express + Fastify معًا، Ky + Axios. `PACKAGES.md` يحسمها.
11. **14 ميزة وثيقتها stub** (أقل من 2KB) — لا تنفذها قبل توسيعها: `grades`, `reports`, `import-export`, `notifications`, `settings`, `classes`, `activity-logs`, `calendar`, `users-roles`, `deacons/public-pages`, `deacons/multi-lang`, `synaxarion/saint-profiles`, `liturgy/multi-screen`, `liturgy/remote-control`.
12. **لا يوجد أي تصميم Stitch لتطبيق Deacons Website** — يجب توليده قبل تنفيذ تلك الميزات.
13. **لا مجلد `09-testing` على القرص** رغم أن `BRANCH_STRATEGY.md` يشترط تغطية اختبارات — `P09` و `docs/09-testing/` يعالجان ذلك.

---

*مرجع أعلى: `docs/01-architecture/PROJECT_STRUCTURE.md` · `docs/04-features/FEATURE_DEPENDENCY_MAP.md`*
