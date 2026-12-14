# Scope and Requirements - نطاق المشروع والمتطلبات

> **المرحلة**: Phase 02 - Requirements Analysis
> **التاريخ**: 2026-11-27
> **الحالة**: مسودة للمراجعة
> **الغرض**: تحديد ما في النطاق (In Scope)، ما خارج النطاق (Out of Scope)، الافتراضات، التبعيات، والمخاطر

---

## In Scope (في نطاق المشروع - Phase 1 MVP)

### التطبيقات الأربعة الأساسية

#### 1. Controller Application (أولوية قصوى - Core MVP)
- ✅ **Authentication**: Splash، Login، JWT، RBAC، Forget Password
- ✅ **Dashboard**: Overview blocks، Next events، Attendance 30d، Top 10، Global search
- ✅ **Members Management**: CRUD، 16+ فلتر، Add Member (14-step timeline)، Family management، Bulk actions (7 types)، Export (8 formats)، Merge members
- ✅ **Classes Management**: CRUD، Transfer students، Teacher assignment، Communication، Export
- ✅ **Events Management**: CRUD، Calendar types، 3 Attendance modes، Repeat patterns، Location (Maps)، Residents permissions، Kiosk Mode، QR Scan
- ✅ **Attendance Management**: Sessions، Kiosk، QR، Manual، Reports، History
- ✅ **Academic Years & Planning**: Years، Periods (Study/Review/Exams/Break)، Timeline، Historical data preservation
- ✅ **Exams & Grades**: Exams CRUD، Subjects، Grade entry (single/bulk)، Validation
- ✅ **Results & Correction**: Display، Term selection، Correction workflow، Export، Behavior degree
- ✅ **Missing Students**: Creation (detailed modal)، Multi-user assignment، Status workflow، Repeat patterns، Reports، Export
- ✅ **Users, Roles & Permissions**: Users CRUD، Roles، Permissions matrix، Audit trail
- ✅ **Notifications**: In-app (Socket.IO)، Email templates، WhatsApp integration
- ✅ **Reports**: Dashboard reports، Custom reports builder، Scheduled reports، Multi-format export
- ✅ **Calendar**: Events calendar، Academic calendar، Personal calendar
- ✅ **Settings**: General، Academic، Notifications، Appearance
- ✅ **Import/Export**: Excel import (validated)، Multi-format export (8 types)، QR generation
- ✅ **Activity Logs**: Audit logging، Log viewer، Retention policy

#### 2. Deacons Website (Public Website)
- ✅ **Public Pages**: Home، About، News/Announcements، Events Calendar، Programs، Gallery، Contact، Donations (optional)
- ✅ **Multi-language**: AR/EN كامل مع RTL/LTR
- ✅ **CMS**: Pages، News، Events، Media Library، Menu Management
- ✅ **Public Features**: Search، Newsletter، Social Sharing

#### 3. Liturgy Presentation (Church Displays)
- ✅ **Content Dashboard**: Media upload، Content organization (8 types)، Coptic Calendar integration، Bilingual (AR/Coptic)، Version control، Bulk import
- ✅ **Presentation Mode**: Multi-screen (3+)، 100% Offline (Service Worker + IndexedDB)، Remote Control (mobile)، Navigation (keyboard/touch/remote)
- ✅ **Display Features**: Font scaling، High contrast theme، Display modes (full/split/ticker)، Auto-advance، Bookmarks/Quick jump
- ✅ **Content Types**: Liturgies، Tasbeha، Readings، Agpeya، **Synaxarion (shared)**، Katamaros، Feasts، Gospel

#### 4. Synaxarion Website (Daily Readings & Calendar)
- ✅ **Daily Readings**: آيات + كلمات قبطية + سنكسار يومي (Auto by date)
- ✅ **Coptic Calendar**: كامل مع موازٍ ميلادي (Gregorian parallel)
- ✅ **Advanced Search**: بالقديس، بالتاريخ (قبطي/ميلادي)، بالمناسبة، بالنص
- ✅ **Saint Profiles**: سيرة، عيد، أيقونة، صلوات، مراجع
- ✅ **Feasts & Fasts**: صفحات مفصلة مع قراءات، طقوس، ألحان
- ✅ **Coptic-Gregorian Converter**: تحويل ثنائي الاتجاه
- ✅ **Multi-language**: عربي + قبطي (قابلة للتوسع)
- ✅ **Shared Data Source**: من Liturgy Application (Same DB tables)

---

## Out of Scope (خارج نطاق Phase 1 - للمستقبل)

### ميزات مؤجلة لـ Phase 2+
| الميزة | السبب | المرحلة المقترحة |
|---------|-------|-----------------|
| **Mobile Apps (iOS/Android)** | تعقيد عالي، primeiro web | Phase 2+ |
| **WhatsApp Bot** | يحتاج WhatsApp Business API معتمد | Phase 2 |
| **SMS Integration** | تكلفة، بديل WhatsApp | Phase 2 |
| **Payment/Donations Gateway** | Deacons Website -需 compliance | Phase 2 |
| **Advanced Analytics/BI** | Dashboards متقدمة، ML insights | Phase 2 |
| **Video Streaming** | Liturgy - بث مباشر للقداسات | Phase 2 |
| **Audio Content** | Synaxarion - ملفات صوتية للقراءات | Phase 2+ |
| **English Language** | Synaxarion - حالياً عربي/قبطي فقط | Phase 2+ |
| **Multi-Church (SaaS)** | Multi-tenancy كامل مع billing | Phase 3 |
| **Parent/Student Portal App** | تطبيق موبايل مخصص | Phase 2 |
| **AI Features** | اقتراح محتوى، تحليل حضور، خوارزميات | Phase 3 |
| **Advanced Workflow Engine** | BPMN للغيابات، الموافقات المعقدة | Phase 2 |
| **Document Management System** | ملفات، عقود، شهادات، أرشفة | Phase 2 |
| **Inventory/Asset Management** | ممتلكات الكنيسة، صيانة | Phase 3 |
| **Financial/Accounting** | تبرعات، مصروفات، ميزانيات | Phase 3 |

### تقنيات مؤجلة
| التقنية | السبب |
|----------|-------|
| **GraphQL** | REST كافٍ، تعقيد إضافي غير مبرر الآن |
| **Microservices** | Monolith modular كافٍ للبداية |
| **Kubernetes** | Docker Compose → K8s لاحقاً عند النمو |
| **Event Sourcing/CQRS** | غير مطلوب حالياً |
| **WebRTC** | للـ video calls - ليس في النطاق |

---

## Assumptions (الافتراضات)

### افتراضات تقنية
| # | الافتراض | التأثير إذا خاطئ |
|---|-----------|-----------------|
| A1 | **Bun v1.0+** متاح ومستقر للإنتاج | Migration إلى Node.js إذا مشاكل |
| A2 | **PostgreSQL 18** مع Row Level Security | رسي يستخدم RLS للـ multi-tenancy |
| A3 | **Prisma ORM** يدعم جميع الاستعلامات المطلوبة | Raw SQL للـ complex queries |
| A4 | **Next.js 14+ App Router** مستقر لـ production | Pages router كبديل |
| A5 | **Tailwind CSS v4** جاهز للإنتاج | v3 كبديل مع config تقليدي |
| A6 | **shadcn/ui** قابل للتخصيص الكامل | Component library بديلة (Radix + custom) |
| A7 | **Web Camera API** مدعوم في متصفحات الهدف | Fallback manual entry للكاميرا |
| A8 | **Service Worker / IndexedDB** مدعوم لـ Offline | Electron app للـ Liturgy إذا فشل |
| A9 | **Egyptian National ID library** متاحة ومحدثة | تنفيذ الخوارزمية يدوياً |
| A10 | **Coptic Calendar algorithm** متاح (npm package) | تنفيذ يدوي |

### افتراضات العمل (Business)
| # | الافتراض | التأثير إذا خاطئ |
|---|-----------|-----------------|
| B1 | **كنيسة واحدة** في Phase 1 (Single-tenant) | Multi-tenancy design من البداية |
| B2 | **فريق تطوير صغير** (1-3 مطورين) | عمليات مبسطة، لا bureaucracy |
| B3 | **نشر على VPS/Cloud VM** (ليس Serverless) | Docker Compose للـ production |
| B4 | **بيانات القُصّر** تحتاج حماية خاصة | Compliance مع قوانين حماية البيانات المصرية |
| B5 | **اللغة القبطية** تستخدم خط "New Athanasius" أو مشابه | خط بديل أو web font |
| B6 | **التقويم القبطي** يتبع الحساب الكويني (Koiné) | التحقق مع المرجع الكنسي |
| B7 | **WhatsApp Business API** متاح ومعتمد | Fallback لـ Email فقط |
| B8 | **Google Maps API** مفتاح متاح ومفعل | OpenStreetMap كبديل مجاني |
| B9 | **SSL Certificates** متاحة (Let's Encrypt) | Self-signed للـ dev فقط |
| B10 | **Backup Storage** (S3/MinIO/NAS) متاح | Local backup فقط (مخاطرة) |

### افتراضات المستخدمين
| # | الافتراض | التأثير إذا خاطئ |
|---|-----------|-----------------|
| U1 | المستخدمون الأساسيون: كهنة، خدام، أمناء سر | Training بسيط مطلوب |
| U2 | مستوى مهارة تقنية: منخفض إلى متوسط | UI بسيط، لا مصطلحات تقنية |
| U3 | الأجهزة: لابتوبات، تابلتات، موبايلات | Responsive إلزامي |
| U4 | الاتصال: قد يكون ضعيف/مقطوع في الكنيسة | Offline-first للـ Liturgy |
| U5 | الشاشات: بروجكتور، TV، شاشات كبيرة | High contrast، font scaling |

---

## Dependencies (التبعيات)

### تبعيات خارجية (External Dependencies)

| التبعية | النوع | الغرض | بديل | مخاطر |
|----------|-------|-------|------|-------|
| **PostgreSQL** | Database | Primary data store | MySQL، MariaDB | Low (standard) |
| **Redis** | Cache/Queue | Sessions، BullMQ، Rate limiting | Valkey، Dragonfly | Low |
| **MinIO / S3** | Object Storage | Files، Images، Backups | Local filesystem، Cloudflare R2 | Medium |
| **SMTP Provider** | Email | Notifications، Forget password | SendGrid، Mailgun، AWS SES، Postmark | Low |
| **WhatsApp Business API** | Messaging | WhatsApp notifications | Twilio، Gupshup، Email only | Medium |
| **Google Maps API** | Maps/Geocoding | Member addresses، Event locations | OpenStreetMap، Mapbox، Leaflet | Low |
| **QR Code Library** | QR Gen/Scan | Attendance، Member cards | `qrcode`، `@zxing/library` | Low |
| **Coptic Calendar Lib** | Calendar | Coptic dates، Feasts | `coptic-calendar`، custom algorithm | Medium |
| **Egyptian National ID** | Validation | Member national ID | Custom implementation | Low |
| **Coptic Font** | Typography | Coptic text display | New Athanasius، CS Avva Shenouda | Low |
| **Let's Encrypt** | SSL | HTTPS certificates | Self-signed، Cloudflare SSL | Low |
| **DNS Provider** | Domains | App subdomains | Cloudflare، GoDaddy، Namecheap | Low |

### تبعيات داخلية (Internal Dependencies - بين الموديولات)

```
Controller (Core)
├── Members ← أساس لـ: Classes، Events، Attendance، Exams، Missing، Families
├── Classes ← يعتمد على Members، Teachers (Users)
├── Events ← يعتمد على Members، Classes، Calendar Types
├── Attendance ← يعتمد على Events، Members، Classes
├── Academic Years ← مستقل، مرجع لـ: Periods، Exams، Grades
├── Academic Periods ← يعتمد على Academic Years
├── Exams ← يعتمد على Subjects، Classes، Academic Periods
├── Grades ← يعتمد على Exams، Members، Classes
├── Results ← يعتمد على Grades، Academic Periods، Behavior
├── Results Correction ← يعتمد على Results
├── Missing Students ← يعتمد على Members، Users (Owners)، Classes
├── Users/Roles/Permissions ← أساس لكل التطبيقات
├── Notifications ← يعتمد على Users، Email/WhatsApp providers
├── Reports ← يعتمد على جميع الموديولات أعلاه
├── Calendar ← يعتمد على Events، Academic Periods
├── Settings ← مرجع لكل الموديولات
├── Import/Export ← يعتمد على Members، Classes، Events، Grades
└── Activity Logs ← يراقب جميع الموديولات

Liturgy Presentation
├── Content Management ← مستقل (لكن يشارك Synaxarion data)
├── Presentation Mode ← يعتمد على Content Management
├── Offline Sync ← مستقل تقنياً
├── Remote Control ← يعتمد على Presentation Mode
└── Multi-Screen ← يعتمد على Presentation Mode

Synaxarion Website
├── Daily Readings ← يعتمد على Liturgy (Synaxarion data)
├── Coptic Calendar ← خوارزمية مشتركة مع Liturgy
├── Search ← يعتمد على Synaxarion data
└── Saint Profiles ← يعتمد على Synaxarion data

Deacons Website
├── CMS ← مستقل
├── Public Pages ← يعتمد على CMS
└── Multi-lang ← مستقل تقنياً
```

### ترتيب التنفيذ المقترح (Implementation Order)

```
Phase 1 Foundation (أسابيع 1-4):
1. Monorepo Setup + Shared Packages (Types، Utils، UI Primitives)
2. NestJS Backend Scaffold + Auth (JWT، RBAC، Users)
3. Prisma Schema Core (Users، Roles، Permissions، Churches)
4. Next.js App Scaffold (4 apps) + Shared UI Library
5. Docker Dev Environment + CI/CD Basic

Phase 2 Controller Core (أسابيع 5-10):
6. Members Module (الأكثر تعقيداً - ابدأ به)
7. Classes Module
8. Academic Years & Periods
9. Events Module
10. Attendance Module (Kiosk + QR)
11. Exams & Grades
12. Results & Correction
13. Missing Students
14. Settings، Notifications، Reports، Calendar، Import/Export، Logs

Phase 3 Other Apps (أسابيع 11-16):
15. Liturgy Content Dashboard + Offline Sync
16. Liturgy Presentation Mode + Multi-screen + Remote
17. Synaxarion Website (Daily، Calendar، Search)
18. Deacons Website (CMS، Public Pages، Multi-lang)

Phase 4 Polish & Deploy (أسابيع 17-20):
19. E2E Testing، Performance، Security Audit
20. Production Deployment، Monitoring، Documentation
```

---

## Risks & Mitigations (المخاطر والتخفيف)

| المخاطر | الاحتمال | التأثير | التخفيف |
|---------|---------|---------|---------|
| **تعقيد Members Module** | عالي | عالي | ابدأ به أولاً، prototype الـ 14-step modal، user testing مبكراً |
| **Offline Liturgy** | متوسط | **حرج** | POC مبكر لـ Service Worker + IndexedDB، test على أجهزة الكنيسة |
| **Multi-screen Sync** | متوسط | عالي | BroadcastChannel API POC، fallback manual sync |
| **Coptic Calendar Accuracy** | منخفض | متوسط | مراجعة مع مرجع كنسي، unit tests شاملة للتقويم |
| **National ID Validation** | منخفض | منخفض | مكتبة موثوقة، fallback manual |
| **WhatsApp API Approval** | متوسط | متوسط | Email fallback جاهز، التقديم المبكر للـ API |
| **Performance على أجهزة قديمة** | متوسط | متوسط (Liturgy) | Performance budgets، testing على hardware مستهدف |
| **Data Migration من نظام قديم** | غير معروف | عالي | Early discovery، migration scripts في Phase 0 |
| **Team Size صغير** | عالي | متوسط | Scope management، priority ruthlessness، automation |
| **Scope Creep** | عالي | عالي | Strict change control، Phase gates، user approval لكل إضافة |

---

## Success Criteria (معايير النجاح لـ Phase 1)

### معايير تقنية
- [ ] جميع الـ 4 تطبيقات تبني وتشتغل محلياً (`bun run dev`)
- [ ] Test coverage ≥ 80% للوحدات الحرجة (Auth، Members، Attendance)
- [ ] Lighthouse Performance ≥ 90 لجميع التطبيقات
- [ ] Lighthouse Accessibility ≥ 95
- [ ] Zero critical/high vulnerabilities في `npm audit`
- [ ] Docker Compose يرفع النظام كاملاً بأمر واحد
- [ ] CI/CD يمر بـ: lint، type-check، test، build

### معايير وظيفية
- [ ] Controller: يمكن إضافة عضو كامل (14 خطوة)، تسجيل حضور Kiosk، إدارة امتحان كامل
- [ ] Liturgy: يعمل 100% offline، multi-screen sync، remote control من الموبايل
- [ ] Synaxarion: يظهر قراءة اليوم تلقائياً، تحويل التاريخ يعمل، البحث يجد النتائج
- [ ] Deacons: CMS ينشئ صفحة، خبر، فعالية، يظهر على الموقع العام، AR/EN يعمل
- [ ] Auth: Login/Logout، Remember me، Role-based navigation، Token refresh سلس

### معايير تجربة مستخدم
- [ ] مستخدم غير تقني يستطيع إكمال "Add Member" دون مساعدة
- [ ] كاهن يستطيع تشغيل العرض يوم الأحد دون تدريب تقني
- [ ] شاشة الكنيسة تعرض المحتوى بوضوح من مسافة 10 متر
- [ ] الموقع العام يحمل في < 3 ثوانٍ على 3G

---

## Phase 02 Deliverables Summary (ملخص مخرجات Phase 02)

| الملف | المسار | الحالة |
|-------|--------|-------|
| FUNCTIONAL_REQUIREMENTS.md | `docs/00-overview/` | ✅ Created |
| NON_FUNCTIONAL_REQUIREMENTS.md | `docs/00-overview/` | ✅ Created |
| USER_ROLES.md | `docs/00-overview/` | ✅ Created |
| USER_JOURNEYS.md | `docs/00-overview/` | ✅ Created |
| SCOPE_AND_REQUIREMENTS.md | `docs/00-overview/` | ✅ Created (هذا الملف) |

---

## Next Steps (الخطوات التالية)

1. **مراجعة شاملة لـ Phase 02 مع المستخدم** - تأكيد النطاق، الافتراضات، المخاطر
2. **موافقة على Phase 02** للانتقال إلى **Phase 03: Feature Catalog**
3. **في Phase 03**: تفصيل كل ميزة حسب الـ Template المطلوب (18 قسم لكل ميزة)
   - سيتطلب ذلك تفكيك الـ 126+ متطلب وظيفي إلى Features فرعية
   - كل Feature ستحصل على ملف Markdown منفصل في `docs/04-features/`

---

## Approval Checklist (قائمة مراجعة للموافقة)

- [ ] **Functional Requirements**: كاملة لـ 4 تطبيقات؟ أي ميزة مفقودة؟
- [ ] **Non-Functional Requirements**: الأولويات صحيحة؟ أي NFR مفقود؟
- [ ] **User Roles**: المصفوفة دقيقة؟ أدوار مفقودة؟ صلاحيات خاطئة؟
- [ ] **User Journeys**: الرحلات واقعية؟ سيناريوهات مفقودة؟
- [ ] **Scope**: In/Out scope واضح؟ افتراضات مقبولة؟ تبعيات مفهومة؟
- [ ] **Risks**: المخاطر الرئيسية مغطاة؟ تخفيفات عملية؟

---

*تم إنشاؤه في: 2026-11-27 | Phase 02 - Requirements Analysis*

---

## Liturgical Theming System (نظام الثيمات الليتورجية) - **مضاف بطلب المستخدم - In Scope**

### In Scope Additions
| الميزة | الوصف | التطبيقات |
|--------|-------|-----------|
| **Seasonal Themes** | 10 مواسم ليتورجية مع باليت ألوان كاملة | All 4 |
| **Feast Day Themes** | ثيمات خاصة للأعياد السيدية والسيديه | All 4 |
| **Automatic Switching** | تبديل تلقائي بالتقويم القبطي | All 4 |
| **High Contrast Variants** | لكل ثيم نسخة للبروجكتور/شاشات الكنيسة | Liturgy (Critical) |
| **CSS Variables System** | تنفيذ عبر CSS Custom Properties (Tailwind v4) | All 4 |
| **Shared Package** | `@church/liturgical-theming` package مشترك | All 4 |
| **Admin Theme Builder** | واجهة إنشاء/تعديل ثيمات (Phase 1 MVP) | Controller |
| **User Preference** | Auto/Fixed Light/Fixed Dark/Fixed Seasonal | All 4 |
| **Offline Support** | الثيمات مخزنة في IndexedDB للـ Liturgy | Liturgy |
| **Smooth Transitions** | 300ms animated transitions | All 4 |

### Technical Approach
- **Shared Package**: `@church/liturgical-theming` في monorepo shared packages
- **CSS-First**: Tailwind v4 CSS variables، لا tailwind.config.js
- **Coptic Calendar Integration**: نفس الخوارزمية المشتركة (DEC-017)
- **SSR Support**: Next.js App Router مع theme detection من الـ server
- **IndexedDB Cache**: للـ Liturgy Presentation offline

### Out of Scope (لـ Phase 2+)
| الميزة | السبب |
|--------|-------|
| **Advanced Animation Editor** | محرر انتقالات مخصص - معقد |
| **User-Created Themes** | المستخدمين العاديين ينشئون ثيمات - Phase 2+ |
| **Theme Marketplace** | متجر ثيمات - Phase 3 |
| **AI-Generated Themes** | توليد ثيمات بالذكاء الاصطناعي - Phase 3 |

---

*تم تحديث النطاق في 2026-11-27 بناءً على طلب المستخدم*
