# Technical Debt Analysis - تحليل الديون التقنية

> **Superseded by DEC-040 (2026-12-06)**: سجل القرارات اعتمد Turborepo 2.x كـtask orchestrator، مع Bun كـpackage manager/runtime وworkspaces manager. «استخدم Bun Workspaces بدل Turborepo» في الأسطر القديمة أو recommendations لا يعدو مرجعًا تاريخيًا؛ لا تغيّر السلوك الفعلي أو سكربتات الجذر إلا بقرار يلغي DEC-040.

> **تاريخ التحليل**: 2026-11-26
> **المرحلة**: Phase 01 - Project Audit
> **الخلاصة**: **لا توجد ديون تقنية** - المشروع جديد تماماً (Greenfield)

---

## Executive Summary

> **مهم**: هذا المشروع في مرحلة **Greenfield** - لا يوجد كود موجود، وبالتالي **لا توجد ديون تقنية** بالمعنى التقليدي.
>
> "الديون التقنية" تشير إلى قرارات تنفيذية متسرعة أو حلول مؤقتة في كود **موجود بالفعل** تحتاج إعادة هيكلة لاحقاً. بما أن لا كود موجود، فلا توجد ديون تقنية.

ما يوجد بدلاً من ذلك:
- **مخاطر تقنية متوقعة** (Anticipated Technical Risks) - يجب معالجتها في التصميم
- **قرارات معمارية معلقة** (Pending Architectural Decisions) - يجب حسمها في المراحل القادمة
- **فجوات في المتطلبات** (Requirements Gaps) - يجب سدها في Phase 02

---

## Anticipated Technical Risks (المخاطر التقنية المتوقعة)

هذه ليست ديوناً حالية، بل مخاطر يجب تصميم الحلول لها مسبقاً:

| المخاطر | المستوى | الوصف | مرحلة المعالجة |
|---------|---------|--------|----------------|
| **Monorepo Complexity** | 🔴 High | 4 Next.js apps + 1 NestJS + shared packages = dependency management معقد | Phase 04 |
| **Shared Database Schema** | 🔴 High | 4 تطبيقات تشارك NestJS واحد = schema كبيرة، migrations معقدة | Phase 05 |
| **Multi-tenancy Design** | 🟡 Medium | متطلب "multi-church" مستقبلي = tenant isolation في DB/API | Phase 04/05 |
| **RTL/LTR + Dark/Light** | 🟡 Medium | 4 تطبيقات × 2 اتجاه × 2 ثيم = 16 combination للاختبار | Phase 06 |
| **Real-time Sync** | 🟡 Medium | Socket.IO للـ Controller (الحضور، الإشعارات) = scaling challenges | Phase 04 |
| **Large File Handling** | 🟢 Low | Import/Export، file uploads = memory/streaming considerations | Phase 07 |
| **Academic Year Rollovers** | 🟡 Medium | Historical data preservation + year transitions = complex logic | Phase 03/05 |
| **Exam/Results Workflow** | 🟡 Multi-step workflows مع corrections، approvals = state machine معقد | Phase 03 |

---

## Pending Architectural Decisions (القرارات المعمارية المعلقة)

هذه قرارات **يجب حسمها قبل بدء التنفيذ** - عدم حسمها مبكراً سيخلق ديوناً تقنية لاحقاً:

| القرار | الخيارات | التوصية المبدئية | مرحلة الحسم |
|---------|----------|------------------|-------------|
| **Monorepo Tool** | Turborepo vs Nx vs Bun Workspaces | **Bun Workspaces** (بسيط، متوافق مع Bun) | Phase 04 |
| **API Style** | REST vs GraphQL vs tRPC | **REST + Swagger** (محدد مسبقاً) | Phase 04 ✅ |
| **Auth Strategy** | JWT في Header vs Cookie vs Both | **Access Token (Header) + Refresh Token (HttpOnly Cookie)** | Phase 04 |
| **RBAC Model** | Role-based vs Permission-based vs ABAC | **Permission-based مع Role aggregation** | Phase 04 |
| **Multi-tenancy** | Shared DB + tenant_id vs Schema per tenant vs DB per tenant | **Shared DB + tenant_id + RLS (Row Level Security)** | Phase 05 |
| **State Management (FE)** | Redux Toolkit vs TanStack Query vs Zustand | **TanStack Query (server) + React Context (client) + Redux (complex client)** | Phase 04 |
| **Component Library** | shadcn/ui مخصص vs مكتبة جاهزة | **shadcn/ui مخصص** (محدد مسبقاً) | Phase 06 ✅ |
| **Styling Approach** | Tailwind v4 CSS-first vs Config-based | **Tailwind v4 CSS-first** (لا tailwind.config.js) | Phase 06 ✅ |
| **Database Migrations** | Prisma Migrate vs يدوي | **Prisma Migrate** مع naming convention | Phase 05 |
| **API Versioning** | URL path (/v1/) vs Header vs Query | **URL Path (/api/v1/)** | Phase 04 |
| **Error Handling** | Global filter + Custom exceptions | **NestJS Global Exception Filter + Problem Details (RFC 7807)** | Phase 04 |
| **Logging** | Pino vs Winston vs NestJS Logger | **Pino** (structured، fast، Bun compatible) | Phase 04 |

---

## Requirements Gaps (فجوات المتطلبات)

هذه مناطق **غير محددة** في رسالة البدء - يجب توضيحها في Phase 02:

### تطبيقات غير محددة التفاصيل:
| التطبيق | الفجوات الرئيسية |
|----------|----------------|
| **Deacons Website** | صفحات؟ CMS؟ Blog؟ Events؟ Donations؟ Multi-lang؟ |
| **Liturgy Presentation** | محتوى ثابت أم ديناميكي؟ Remote control؟ Multi-screen sync؟ Offline؟ |
| **Synaxarion** | Data source؟ Search؟ Daily readings؟ Audio؟ Calendar integration؟ |

### متطلبات غير واضحة:
| المنطقة | الأسئلة المعلقة |
|---------|----------------|
| **Multi-church** | من البداية أم لاحقاً؟ Data isolation level؟ Shared users؟ |
| **Deployment** | VPS؟ Vercel؟ AWS؟ Kubernetes؟ Static export للـ Deacons/Synaxarion؟ |
| **Team Size** |Solo dev أم فريق؟ Code review requirements؟ |
| **Timeline** | Deadlines؟ Phased delivery؟ MVP scope؟ |
| **Integrations** | SMS؟ Email provider؟ Payment؟ Calendar (Google/Outlook)؟ |
| **Accessibility** | WCAG level مطلوب؟ Screen reader testing؟ |
| **Performance** | Concurrent users؟ Response time targets؟ |
| **Backup/Recovery** | RPO/RTO؟ Point-in-time recovery؟ |

---

## Prevention Strategy (استراتيجية الوقاية)

بدلاً من "سداد الديون"، نتبع **الوقاية من الديون** عبر:

### 1. Design-First Approach (التصميم أولاً)
- ✅ جميع المراحل 01-11 تكتمل **قبل** أي كود
- ✅ كل قرار معماري موثق مع السبب (ADR - Architecture Decision Records)
- ✅ Database schema مكتمل ومراجع قبل أول migration

### 2. Explicit Decision Documentation (توثيق القرارات صراحة)
- كل قرار في `PROJECT_DECISIONS.md` مع: Context، Options، Decision، Reason، Consequences
- لا قرارات ضمنية - كل شيء مكتوب

### 3. Prototype Before Commit (نموذج أولي قبل الالتزام)
- Phase 04: Proof of Concept للـ Monorepo structure
- Phase 05: Prisma schema validation مع بيانات تجريبية
- Phase 06: Design system component testing في Storybook

### 4. Automated Quality Gates (بوابات جودة آلية)
- ESLint + Prettier + TypeScript strict من اليوم الأول
- Pre-commit hooks (Husky) للفحص التلقائي
- CI pipeline مع: lint، type-check، test، build

### 5. Regular Architecture Reviews (مراجعات معمارية دورية)
- Phase 11: Final Architecture Review شامل
- كل Phase رئيسية: checkpoint مع المستخدم

---

## What Would Be Technical Debt If We Started Coding Now (ما سيصبح ديناً تقنياً لو بدأنا الكود الآن)

| لو بدأنا بـ... | سيصبح ديناً تقنياً لأن... |
|--------------|------------------------|
| إنشاء Next.js apps دون Monorepo structure | تكرار config، dependency hell، صعوبة sharing |
| كتابة Prisma schema دون ERD مكتمل | Migrations متكررة، breaking changes، data loss risk |
| تنفيذ Auth دون RBAC design | Refactoring كبير لاحقاً، security gaps |
| بناء UI دون Design system | Inconsistent components، صيانة صعبة، لا reusability |
| تجاهل Multi-tenancy في DB design | Schema rewrite مكلف جداً لاحقاً |
| عدم تحديد API versioning | Breaking changes للعملاء، لا backward compatibility |
| تجاهل RTL من البداية | Retrofit مكلف، CSS conflicts، layout breaks |

---

## Current "Debt" in Documentation (الديون في التوثيق الحالي)

حتى في التوثيق، هناك عناصر **غير مكتملة** يجب إكمالها:

| العنصر | الحالة | الإجراء المطلوب |
|--------|--------|----------------|
| **ملف .docx الأصلي** | ❌ غير مقروء | قراءته أو تأكيد الاكتفاء برسالة البدء |
| **PROJECT_DESCRIPTION.md** | ⚠️ بديل مؤقت | استبداله بمحتوى .docx الفعلي إذا متاح |
| **Scope للتطبيقات 2،3،4** | ❌ غير محدد | Phase 02 ستحددها |
| **Glossary** | ❌ غير موجود | Phase 02/04 ستنشئه |

---

## Recommendations (التوصيات)

1. **لا تبدأ أي كود** قبل إكمال Phase 04 (System Architecture) على الأقل
2. **احسم القرارات المعلقة** في Phase 04 - كل قرار معلق = دين تقني محتمل
3. **املأ فجوات المتطلبات** في Phase 02 - كل فجوة = إعادة عمل محتملة
4. **صمم للـ Multi-tenancy من اليوم الأول** - حتى لو لم تطلب فوراً
5. **استخدم Bun Workspaces** للـ Monorepo - أبسط وأدائي مع Bun
6. **وثق كل قرار** في `PROJECT_DECISIONS.md` فور اتخاذه

---

## Summary (ملخص)

| التصنيف | العدد | ملاحظات |
|----------|-------|---------|
| **Technical Debt (حقيقية)** | **0** | لا كود موجود |
| **Anticipated Risks** | 8 | موثقة أعلاه مع مراحل المعالجة |
| **Pending Decisions** | 12 | يجب حسمها في Phase 04/05/06 |
| **Requirements Gaps** | 15+ | يجب سدها في Phase 02 |
| **Prevention Measures** | 5 | استراتيجية وقائية موثقة |

---

## Next Phase (المرحلة التالية)

**Phase 02: Requirements Analysis** ستقوم بـ:
- سد فجوات المتطلبات عبر جلسات تفاعلية
- توضيح نطاق التطبيقات الثلاثة غير المحددة
- تحديد أدوار المستخدمين ورحلاتهم
- توثيق القواعد التجارية بالتفصيل

---

*تم إنشاؤه في: 2026-11-26 | Phase 01 - Project Audit*
