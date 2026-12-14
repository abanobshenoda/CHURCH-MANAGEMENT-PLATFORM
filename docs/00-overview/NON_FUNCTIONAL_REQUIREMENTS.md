# Non-Functional Requirements - المتطلبات غير الوظيفية

> **المرحلة**: Phase 02 - Requirements Analysis
> **التاريخ**: 2026-11-27
> **الحالة**: مسودة للمراجعة

---

## نظرة عامة

المتطلبات غير الوظيفية (NFRs) تحدد **كيف** يؤدي النظام وظائفه، وليس **ما** يفعله. هذه المتطلبات حاسمة لجودة النظام، أدائه، وأمانه.

---

## 1. Performance Requirements (متطلبات الأداء)

| NFR-ID | المتطلب | الهدف/المعيار | القياس | التطبيقات |
|--------|----------|--------------|--------|-----------|
| NFR-PERF-01 | **API Response Time** | ≤ 200ms لـ 95% من الطلبات (p95) | APM monitoring | All (Backend) |
| NFR-PERF-02 | **Page Load Time** | ≤ 3s أول تحميل (FCP)، ≤ 1s للتنقلات اللاحقة | Web Vitals | Controller, Deacons, Synaxarion |
| NFR-PERF-03 | **Liturgy Presentation Load** | ≤ 5s لأول عرض (offline cache)، ≤ 500ms للتنقل بين الشرائح | Manual testing | Liturgy |
| NFR-PERF-04 | **Concurrent Users** | 500 مستخدم متزامن على Controller، 1000 على المواقع العامة | Load testing | All |
| NFR-PERF-05 | **Database Query Time** | ≤ 100ms للاستعلامات البسيطة، ≤ 500ms للتقارير المعقدة | Query analytics | Backend |
| NFR-PERF-06 | **Real-time Latency** | ≤ 100ms لإشعارات Socket.IO، حضور مباشر | Socket monitoring | Controller |
| NFR-PERF-07 | **Offline Sync** | مزامنة البيانات عند العودة للإنترنت ≤ 30s للبيانات المحلية | Integration testing | Liturgy |
| NFR-PERF-08 | **Bundle Size** | JS bundle ≤ 250KB gzipped (first load)، code splitting لكل صفحة | Webpack/Bun analyzer | Frontend apps |
| NFR-PERF-09 | **Image Optimization** | صور محولة لـ WebP/AVIF، responsive sizes، lazy loading | Lighthouse | All |
| NFR-PERF-10 | **Caching Strategy** | Cache hit rate ≥ 90% للبيانات الثابتة، SWR للبيانات الديناميكية | Cache metrics | All |

---

## 2. Scalability Requirements (متطلبات القابلية للتوسع)

| NFR-ID | المتطلب | الوصف | التطبيقات |
|--------|----------|---------|-----------|
| NFR-SCAL-01 | **Horizontal Scaling** | Backend stateless، قابل للتوسع أفقياً (Kubernetes/Docker Swarm) | Backend |
| NFR-SCAL-02 | **Database Scaling** | Read replicas للقراءة، Partitioning للجداول الكبيرة (attendance, logs) | Database |
| NFR-SCAL-03 | **Multi-Church (Multi-tenancy)** | تصميم يدعم multi-tenancy من اليوم الأول (tenant_id + RLS) | All |
| NFR-SCAL-04 | **File Storage** | S3-compatible storage (MinIO للـ dev، S3/Cloudflare R2 للـ prod) | All |
| NFR-SCAL-05 | **Queue Workers** | BullMQ workers قابلة للتوسع مستقلاً للـ background jobs | Backend |
| NFR-SCAL-06 | **CDN Ready** | Assets قابلة للخدمة من CDN، cache headers صحيحة | Frontend |

---

## 3. Security Requirements (متطلبات الأمان)

| NFR-ID | المتطلب | المعيار/التنفيذ | التطبيقات |
|--------|----------|-----------------|-----------|
| NFR-SEC-01 | **Authentication** | JWT مع Access/Refresh tokens، HttpOnly Cookies، Token rotation | All |
| NFR-SEC-02 | **Password Security** | Argon2id hashing، minimum 12 chars، breach detection (HaveIBeenPwned) | All |
| NFR-SEC-03 | **Authorization** | RBAC مع resource-level permissions، deny by default | All |
| NFR-SEC-04 | **Rate Limiting** | API: 100 req/min/user، Auth: 5 req/min/IP، Adaptive throttling | Backend |
| NFR-SEC-05 | **Input Validation** | Zod schemas لجميع الـ DTOs، sanitization، XSS prevention | All |
| NFR-SEC-06 | **SQL Injection** | Prisma ORM (parameterized queries)، لا raw SQL إلا بحذر شديد | Backend |
| NFR-SEC-07 | **CORS Policy** | Strict CORS: origins محددة، credentials: true فقط للـ frontend domains | Backend |
| NFR-SEC-08 | **Security Headers** | CSP، HSTS، X-Frame-Options، X-Content-Type-Options، Referrer-Policy | All |
| NFR-SEC-09 | **File Upload Security** | Type validation، size limits، virus scan (ClamAV)، storage خارج web root | All |
| NFR-SEC-10 | **Children Data Protection** | تشفير بيانات القُصّر، الوصول المقيد، audit trail مكثف، GDPR/PDPL compliance | Controller |
| NFR-SEC-11 | **Audit Logging** | جميع الإجراءات الحساسة: من، ماذا، متى، IP، نتيجة، تفاصيل | All |
| NFR-SEC-12 | **Secrets Management** | Environment variables، لا secrets في الكود، rotation دوري | All |
| NFR-SEC-13 | **Dependency Scanning** | Automated vulnerability scanning (npm audit، Snyk، Trivy) في CI | All |
| NFR-SEC-14 | **Penetration Testing** | سنوي أو عند تغييرات كبيرة، بواسطة طرف ثالث | All |

---

## 4. Reliability & Availability (الموثوقية والتوفر)

| NFR-ID | المتطلب | الهدف | التطبيقات |
|--------|----------|-------|-----------|
| NFR-REL-01 | **Uptime** | 99.5% شهرياً (≈ 3.6h downtime/month) | All |
| NFR-REL-02 | **Offline Capability** | Liturgy: 100% offline، Synaxarion: قراءة يومية offline، Controller: قراءة فقط offline | Liturgy, Synaxarion, Controller |
| NFR-REL-03 | **Data Backup** | يومي كامل، كل 6 ساعات incremental، point-in-time recovery | Database |
| NFR-REL-04 | **Disaster Recovery** | RPO ≤ 1 hour، RTO ≤ 4 hours، tested quarterly | All |
| NFR-REL-05 | **Health Checks** | Liveness/Readiness probes لكل خدمة، auto-restart | Docker/K8s |
| NFR-REL-06 | **Graceful Degradation** | إذا Fell service: fallback للقراءة من cache، رسائل واضحة للمستخدم | All |
| NFR-REL-07 | **Error Handling** | Structured errors (RFC 7807)، لا stack traces في الإنتاج، user-friendly messages | All |
| NFR-REL-08 | **Monitoring & Alerting** | APM (سجل الأخطاء، الأداء)، Uptime monitoring، Log aggregation | All |

---

## 5. Usability & Accessibility (السهولة وإمكانية الوصول)

| NFR-ID | المتطلب | المعيار | التطبيقات |
|--------|----------|---------|-----------|
| NFR-UX-01 | **WCAG 2.1 AA** | تباين ألوان، keyboard navigation، screen reader support، focus indicators | Controller, Deacons, Synaxarion |
| NFR-UX-02 | **High Contrast Mode** | ل Liturgy: ثيم عالي التباين للبروجكتور/شاشات الكنيسة | Liturgy |
| NFR-UX-03 | **RTL/LTR Support** | تبديل فوري، لا layout shift، خطوط عربية وقبطية مدعومة | All |
| NFR-UX-04 | **Coptic Language Support** | خط قبطي (New Athanasius أو مشابه)، اتجاه LTR، ترميز Unicode صحيح | Liturgy, Synaxarion |
| NFR-UX-05 | **Responsive Breakpoints** | xs(0)، sm(640)، md(768)، lg(1024)، xl(1280)، 2xl(1536) - Tailwind v4 | All |
| NFR-UX-06 | **Modal vs Sheet** | Desktop: Modals، Tablet/Mobile: Bottom Sheets (كما في .docx) | All |
| NFR-UX-07 | **Touch Targets** | ≥ 44x44px للعناصر التفاعلية على اللمس | All |
| NFR-UX-08 | **Loading States** | Skeleton loaders، progress indicators، لا layout shift | All |
| NFR-UX-09 | **Error States** | رسائل واضحة، إجراءات مقترحة، retry buttons | All |
| NFR-UX-10 | **Empty States** | أيقونات توضيحية، call-to-action، لا شاشات فارغة محيرة | All |
| NFR-UX-11 | **Keyboard Shortcuts** | Liturgy: Arrow keys، Space، رقم الصفحة، اختصارات للعرض | Liturgy |
| NFR-UX-12 | **Font Scaling** | تكبير خط ديناميكي (خاصة Liturgy للقراءة من بعيد) | Liturgy, Synaxarion |

---

## 6. Maintainability & Code Quality (القابلية للصيانة وجودة الكود)

| NFR-ID | المتطلب | المعيار | التطبيقات |
|--------|----------|---------|-----------|
| NFR-MNT-01 | **TypeScript Strict** | strict: true، noImplicitAny، strictNullChecks، لا any | All |
| NFR-MNT-02 | **Code Coverage** | ≥ 80% unit tests، ≥ 60% integration، critical paths 100% | All |
| NFR-MNT-03 | **Linting & Formatting** | ESLint (airbnb/base)، Prettier، zero warnings في CI | All |
| NFR-MNT-04 | **Architecture Documentation** | ADR للقرارات المعمارية، تحديث مع كل قرار | All |
| NFR-MNT-05 | **Dependency Management** | Bun lockfile، تحديثات أمنية آلية (Dependabot/Renovate)، audit دوري | All |
| NFR-MNT-06 | **API Versioning** | URL versioning (/api/v1/)، deprecation policy (6 months notice) | Backend |
| NFR-MNT-07 | **Database Migrations** | Prisma Migrate، reversible، reviewed قبل الإنتاج، naming convention | Database |
| NFR-MNT-08 | **Git Workflow** | Conventional Commits، feature branches، PR reviews، protected main | All |
| NFR-MNT-09 | **Documentation Sync** | توثيق API (Swagger) محدث تلقائياً، README لكل package | All |

---

## 7. Compatibility & Integration (التوافق والتكامل)

| NFR-ID | المتطلب | التفاصيل | التطبيقات |
|--------|----------|-----------|-----------|
| NFR-CMP-01 | **Browser Support** | Chrome 90+، Firefox 88+، Safari 14+، Edge 90+ (last 2 versions) | Frontend |
| NFR-CMP-02 | **Mobile Browsers** | iOS Safari 14+، Chrome Android 90+، responsive | Controller, Deacons, Synaxarion |
| NFR-CMP-03 | **Email Providers** | SMTP (SendGrid، Mailgun، AWS SES)، templates مع MJML | Backend |
| NFR-CMP-04 | **WhatsApp Integration** | WhatsApp Business API أو Twilio، fallback لـ SMS | Controller |
| NFR-CMP-05 | **Google Maps** | Maps JavaScript API، Geocoding، Places (مفتاح API مطلوب) | Controller |
| NFR-CMP-06 | **QR Code Library** | `qrcode` أو `@zxing/library` للـ scanning/generation | Controller, Liturgy |
| NFR-CMP-07 | **Calendar Libraries** | `date-fns` مع locales، `coptic-calendar` للتقويم القبطي | All |
| NFR-CMP-08 | **Rich Text Editor** | Tiptap مع extensions: tables، images، code blocks، RTL | Deacons, Controller |
| NFR-CMP-09 | **Charts/Reports** | Recharts للرسوم البيانية، PDF generation (pdfmake أو @react-pdf/renderer) | Controller |
| NFR-CMP-10 | **Excel Processing** | `xlsx` (SheetJS) للـ import/export، streaming للـ files الكبيرة | Controller |

---

## 8. Data Requirements (متطلبات البيانات)

| NFR-ID | المتطلب | التفاصيل | التطبيقات |
|--------|----------|-----------|-----------|
| NFR-DAT-01 | **Data Integrity** | Foreign keys، constraints، triggers، soft deletes، audit columns | Database |
| NFR-DAT-02 | **Historical Data** | لا حذف للسنوات الدراسية السابقة، versioning للنتائج، immutable logs | Controller |
| NFR-DAT-03 | **Data Retention** | Logs: 1 سنة، Attendance: دائم، Grades: دائم، Sessions: 30 يوم | Database |
| NFR-DAT-04 | **Privacy/GDPR** | Right to deletion، data portability، consent tracking، anonymization | All |
| NFR-DAT-05 | **Backup Encryption** | AES-256 للـ backups، encrypted في transit (TLS 1.3) | Database |
| NFR-DAT-06 | **Coptic Calendar Data** | بيانات التقويم القبطي محسوبة خوارزمياً، لا تعتمد على جدول ثابت | Synaxarion, Liturgy |

---

## 9. Operational Requirements (متطلبات التشغيل)

| NFR-ID | المتطلب | التفاصيل | التطبيقات |
|--------|----------|-----------|-----------|
| NFR-OPS-01 | **Deployment** | Docker Compose (dev)، Kubernetes/Docker Swarm (prod)، Blue-green deploy | All |
| NFR-OPS-02 | **Configuration** | Environment variables، .env.example، validation عند启动 (zod) | All |
| NFR-OPS-03 | **Logging** | Structured JSON logs (Pino)، levels: error/warn/info/debug، correlation IDs | All |
| NFR-OPS-04 | **Log Aggregation** | Loki/Grafana أو ELK، retention 30 يوم، searchable | All |
| NFR-OPS-05 | **Metrics** | Prometheus metrics: RED (Rate, Errors, Duration)، USE (Utilization, Saturation, Errors) | Backend |
| NFR-OPS-06 | **Tracing** | OpenTelemetry، distributed tracing للـ microservices (إذا فصلنا لاحقاً) | Backend |
| NFR-OPS-07 | **Cost Optimization** | Free tier حيث أمكن (Vercel، Neon، Cloudflare، MinIO)، monitoring للتكاليف | All |

---

## Priority Matrix (مصفوفة الأولويات)

| الفئة | Critical | High | Medium | Low | المجموع |
|--------|----------|------|--------|-----|--------|
| **Performance** | 4 | 4 | 2 | 0 | 10 |
| **Scalability** | 2 | 3 | 1 | 0 | 6 |
| **Security** | 8 | 4 | 2 | 0 | 14 |
| **Reliability** | 4 | 3 | 1 | 0 | 8 |
| **Usability/Accessibility** | 5 | 4 | 3 | 0 | 12 |
| **Maintainability** | 4 | 3 | 2 | 0 | 9 |
| **Compatibility** | 3 | 4 | 3 | 0 | 10 |
| **Data** | 3 | 2 | 1 | 0 | 6 |
| **Operational** | 2 | 4 | 1 | 0 | 7 |
| **المجموع** | **35** | **31** | **16** | **0** | **82** |

---

## Validation Criteria (معايير التحقق)

كل NFR يجب أن يكون له **اختبار قابل للقياس**:

| نوع الاختبار | الأدوات | التكرار |
|--------------|---------|---------|
| **Performance** | k6، Lighthouse، Web Vitals | كل PR + أسبوعي |
| **Security** | OWASP ZAP، npm audit، Snyk، Trivy | كل PR + يومي |
| **Accessibility** | axe-core، Lighthouse، manual testing | كل PR |
| **Load Testing** | k6 scenarios | شهري + قبل الإصدارات الكبيرة |
| **Disaster Recovery** | Runbook execution | ربع سنوي |
| **Browser Compatibility** | Playwright cross-browser | كل PR |
| **Offline Testing** | Lighthouse PWA، manual | كل إصدار Liturgy |

---

## Next Steps (الخطوات التالية)

1. **مراجعة مع المستخدم** - تأكيد الأولويات، إضافة متطلبات مفقودة
2. **إنشاء USER_ROLES.md** - مصفوفة الأدوار والصلاحيات التفصيلية
3. **إنشاء USER_JOURNEYS.md** - رحلات المستخدمين لكل تطبيق
4. **إنشاء SCOPE_AND_REQUIREMENTS.md** - نطاق المشروع، خارج النطاق، افتراضات

---

*تم إنشاؤه في: 2026-11-27 | Phase 02 - Requirements Analysis*

---

## 10. Liturgical Theming Requirements (متطلبات الثيمات الليتورجية) - **مضاف بطلب المستخدم**

| NFR-ID | المتطلب | المعيار/التنفيذ | التطبيقات |
|--------|----------|-----------------|-----------|
| NFR-THEME-01 | **Automatic Seasonal Switching** | تبديل تلقائي عند منتصف الليل (Africa/Cairo timezone)، لا تدخل يدوي | All |
| NFR-THEME-02 | **CSS Variables Performance** | تحديث متغيرات CSS واحد (`document.documentElement.style.setProperty`)، لا re-render كامل، ≤ 50ms | All |
| NFR-THEME-03 | **Offline Theme Support** | Liturgy: جميع الثيمات مخزنة في IndexedDB، تعمل 100% offline | Liturgy |
| NFR-THEME-04 | **High Contrast Variants** | كل ثيم موسمي له نسخة High Contrast للبروجكتور/شاشات الكنيسة (WCAG AAA) | Liturgy |
| NFR-THEME-05 | **Smooth Transitions** | انتقال 300ms ease، احترام `prefers-reduced-motion`، لا layout shift | All |
| NFR-THEME-06 | **Theme Persistence** | تفضيل المستخدم (Auto/Fixed) محفوظ في localStorage، يسود على Auto | All |
| NFR-THEME-07 | **Admin Theme Builder** | واجهة لإنشاء/تعديل ثيمات، Color picker، Preview، JSON export/import | Controller (Admin) |
| NFR-THEME-08 | **Shared Theme Package** | `@church/liturgical-theming` package مشترك، نسخة واحدة لجميع التطبيقات | All |
| NFR-THEME-09 | **Coptic Calendar Sync** | يستخدم نفس خوارزمية التقويم القبطي المشتركة (DEC-017)، متزامنة مع Liturgy/Synaxarion | All |
| NFR-THEME-10 | **Feast Day Override** | أعياد السيدية/saints تطبق ثيم خاص ليوم واحد، ثم يعود للموسم | All |
| NFR-THEME-11 | **Accessibility** | نسب تباين WCAG AA في جميع الثيمات، AAA للـ High Contrast variants | All |
| NFR-THEME-12 | **Typography Scaling** | خط القبطي (`New Athanasius`) مقروء في جميع الثيمات، font scaling محفوظ | Liturgy, Synaxarion |
| NFR-THEME-13 | **Zero Flash** | لا flash للألوان الافتراضية عند التحميل - SSR مع theme الصحيح من البداية | All (Next.js) |
| NFR-THEME-14 | **Animation Performance** | 60fps أثناء الانتقال، `will-change` للمتغيرات المتغيرة، GPU accelerated | All |

### Theme Color Palette Standards (معايير باليت الألوان)

| الموسم | Primary | Secondary | Accent | Background | Surface | Text | High Contrast BG |
|--------|---------|-----------|--------|------------|---------|------|------------------|
| **Great Lent** | `#6B4E8C` | `#4A306B` | `#C4B5FD` | `#F5F0FA` | `#EDE9F6` | `#2D1B3D` | `#1A0A2E` / `#FFFFFF` |
| **Holy Week** | `#8B0000` | `#1A1A1A` | `#FCA5A5` | `#0D0D0D` | `#1A1A1A` | `#FEF2F2` | `#000000` / `#FFFFFF` |
| **Pascha (50 days)** | `#FFD700` | `#FDE047` | `#FFFFFF` | `#FFFEF0` | `#FFFDF5` | `#1A1A0A` | `#1A1A0A` / `#FFFFFF` |
| **Christmas** | `#1E3A8A` | `#FFD700` | `#FFFFFF` | `#F0F4FF` | `#E0E7FF` | `#0F172A` | `#081028` / `#FFFFFF` |
| **Pentecost** | `#DC2626` | `#EA580C` | `#FED7AA` | `#FEF2F2` | `#FEE2E2` | `#7F1D1D` | `#450A0A` / `#FFFFFF` |
| **Ordinary Time** | `#16A34A` | `#4ADE80` | `#86EFAC` | `#F0FDF4` | `#DCFCE7` | `#14532D` | `#052E16` / `#FFFFFF` |

---

*تم إضافة هذا القسم في 2026-11-27 بناءً على طلب المستخدم*
