# Functional Requirements - المتطلبات الوظيفية

> **المرحلة**: Phase 02 - Requirements Analysis
> **التاريخ**: 2026-11-27
> **الحالة**: مسودة للمراجعة
> **المصادر**: ملف .docx الأصلي، قرارات المستخدم، جلسات التخطيط

---

## نظرة عامة

نظام مواقع الكنيسة يتكون من **4 تطبيقات مستقلة** تشارك **Backend واحد (NestJS)** وقاعدة بيانات **PostgreSQL** واحدة. كل تطبيق له واجهة أمامية **Next.js** منفصلة.

---

## تطبيق 1: Controller (موقع تحكم الشمامسة - للنظام المدرسي والامتحانات)

### 1.1 Authentication & Access Control (المصادقة والتحكم في الوصول)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-AUTH-01 | Splash Screen | شاشة بداية بـ skeleton loading (3 ثوانٍ max)، تحقق من المستخدم، توجيه لـ Dashboard أو Login | Critical |
| FR-AUTH-02 | Login Page | Email/Password مع validation، Language switcher (AR/EN)، Theme switcher (Dark/Light)، Remember me | Critical |
| FR-AUTH-03 | Remember Me | Checked = Refresh Token 30 يوم، Unchecked = Refresh Token يوم واحد، Access Token دائماً 15 دقيقة | Critical |
| FR-AUTH-04 | Forget Password | Modal مع email field، يرسل إيميل للإيميل الإداري مع template احترافي | High |
| FR-AUTH-05 | JWT Authentication | Access Token (15د) في Header، Refresh Token في HttpOnly Cookie، Rotation عند كل استخدام | Critical |
| FR-AUTH-06 | RBAC | Role-Based Access Control مع Permissions granular، كل صفحة/إجراء محمية بـ permissions | Critical |
| FR-AUTH-07 | Session Management | جلسة واحدة لكل مستخدم (اختياري)، logout from all devices، activity tracking | Medium |

### 1.2 Dashboard & Overview (لوحة التحكم والنظرة العامة)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-DASH-01 | Header ثابت | Logo، Search (global members search)، Notifications، Profile menu | Critical |
| FR-DASH-02 | Nav Menu | 15 عنصر: Overview، Members، Classes، Events، Years' Planning، Missing Students، Calendar، Reports، Users، Roles، Settings، Tools، Exams، Results، Correcting Results | Critical |
| FR-DASH-03 | Overview Blocks | 8 كتل إحصائية قابلة للاختيار بـ dropdown: Students (qualified)، Users، Families، Classes، New students (month/year)، Birthdays (today/month)، My Missing Students (pending/done)، Events count | Critical |
| FR-DASH-04 | Next Events | أحداث 30 يوم قادمة مع زر check-in للحضور، "Show all" button | High |
| FR-DASH-05 | Attendance 30 Days | بلوكات لكل حدث مع عدد الحاضرين، زر check-in | High |
| FR-DASH-06 | Top 10 Students | أعلى 10 في الدرجات، أعلى 10 في الحضور (مع اختيار الحدث) | Medium |
| FR-DASH-07 | Role-based Blocks | البلوكات تظهر/تخفى حسب permissions المستخدم | Critical |
| FR-DASH-08 | School Status | مؤشر حالة المدرسة: Studying، Examining، Review، Break، إلخ | Medium |
| FR-DASH-09 | Global Search | بحث فوري في الأعضاء، يظهر results في cards (image، name، phone)، click → member modal | High |

### 1.3 Members Management (إدارة الأعضاء - الأكثر تعقيداً)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-MEM-01 | Member List | Table مع: Select، Name (image+name)، Email، Phone، Other phones، Pagination، Live search | Critical |
| FR-MEM-02 | Advanced Filters | **16+ فلتر**: Classes (in/not in)، Address (city/area/street/property)، Gender، Has image، Events (attendance)، Missing students، Birthdate/Age (date/year ranges)، Created/Updated dates، Marital status، Phone (has/search)، Education/Work (type/place/qualifications/year)، Deacon status، Has notes، Old mass/portion absence، Incomplete data | Critical |
| FR-MEM-03 | Add Member - Timeline Modal | **14 مرحلة** في modal واحد: 1) Image upload، 2) 4 Names، 3) National ID (auto-extract birthdate/gender) أو manual، 4) Address (tabs: form/map، city auto من ID أو Asyut default)، 5) Contact (mobile 11 digits، telephone، email)، 6) Classes multi-select، 7) Education (type/qualifications/place/year مع add button)، 8) Work (type/place)، 9) Father of confession + Deacon details (rank/ordination date/bishop)، 10) Marital status، 11) Behavior degree (default 10)، 12) Add to family (role selection)، 13) Auto-add children if father، 14) Family member addition flow | Critical |
| FR-MEM-04 | National ID Validation | التحقق من الرقم القومي المصري (birthdate، gender، governorate)، مكتبات: `egyptian-national-id` | High |
| FR-MEM-05 | Add Members Bulk | حالتين: UI في الواجهة أو Excel template download/upload | High |
| FR-MEM-06 | Export Members | Modal مع خيارات: Excel، Titles، Names، Names Directory، QRs، QR Card، Images، Files، أعمدة (all/specific)، اسم في عمود واحد أو منفصل، مع/بدون عائلة | High |
| FR-MEM-07 | Bulk Actions (لا selection) | Add to classes (multi-select)، Delete from classes، Members Map (Google Maps markers + list)، Add missing student (detailed modal)، Edit data (multi-field select)، Delete (warning modal)، Merge members (by email/national ID/phone)، Show current grades (term selection، results table، export) | High |
| FR-MEM-08 | Member Details Modal | عرض كامل للبيانات، edit inline، family tree، attendance history، grades، missing tasks | High |
| FR-MEM-09 | Family Management | ربط الأعضاء بالعائلات، أدوار (father/mother/son/daughter)، auto-fill address/phone للزوجة والأبناء، family view | High |
| FR-MEM-10 | Merge Members | دمج عضوين مكررين (نفس email/national ID/phone) أو دمج في عائلة واحدة | Medium |

### 1.4 Classes Management (إدارة الفصول)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-CLS-01 | Classes List | Table: Class name مع image، Teachers/Owners، Students count، Description، Actions | Critical |
| FR-CLS-02 | Add Class | Modal: Image upload (default)، Name، Description، Select users (Owners، Controllers، Teachers) | Critical |
| FR-CLS-03 | Add Multi Classes | Excel أو UI في الواجهة | Medium |
| FR-CLS-04 | Transfer Members | Modal: Transfer from (class أو "not in any class")، Transfer to، Confirm/Cancel | High |
| FR-CLS-05 | Class Actions | Add student، Add multi students، Send WhatsApp، Send Email، Send Notification، Edit، Delete | High |
| FR-CLS-06 | Export Classes | نفس خيارات members export | Medium |

### 1.5 Events Management (إدارة الفعاليات)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-EVT-01 | Events Cards View | Cards مع: Calendar type color + image، Event name، Repeat pattern، Time، Daily/Weekly indicator | Critical |
| FR-EVT-02 | Calendar Types | أنواع تقويم مع ألوان (palette)، إضافة/تعديل/حذف types في modal منفصل | High |
| FR-EVT-03 | Add Event Modal | Title، Date، From/To time، All-day، Multi-date، Image+Description (optional)، Calendar type، Attendance mode، Show logic، Repeat pattern، Location (name أو Google Maps)، Residents (edit permissions) | Critical |
| FR-EVT-04 | Attendance Modes | **3 أوضاع**: All (users/members/public)، Classes (class selection)، No one - كل وضع يغير "Show" logic | Critical |
| FR-EVT-05 | Repeat Patterns | Daily، Weekly، Monthly، Yearly، Custom (same as missing student modal) | High |
| FR-EVT-06 | Event Card Click | Modal مع: Title، Actions (Reports، Members، Edit، Copy، Enter Attendance، Delete)، Date range search، Month view cards، Description+image، Attend button (role-based) | High |
| FR-EVT-07 | Enter Attendance Modal | **Kiosk Mode**، **QR Scan** (Web Camera API)، Search (name/mobile)، Add member، Export (present/absent + classes)، Filter (class/gender)، 3 Tabs (Absents/Attends/All)، Filter by first letter، Data: image، name، mobile، last attended، time، attended by، attend button | Critical |
| FR-EVT-08 | Multi Events | Add multi: Excel أو UI | Medium |
| FR-EVT-09 | Filter Events | By calendar type (multi-select)، Date range | High |

### 1.6 Attendance Management (إدارة الحضور)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-ATT-01 | Attendance Sessions | جلسات حضور مربوطة بالفعاليات، كل جلسة لها تاريخ/وقت، حدث، فصول مستهدفة | Critical |
| FR-ATT-02 | Kiosk Mode | وضع شاشة كاملة للمسح الذاتي، QR code scanning، Touch-friendly | High |
| FR-ATT-03 | QR Code Scan | Web Camera API، مكتبة QR مجانية، يعمل على اللابتوب/التابلت | High |
| FR-ATT-04 | Manual Attendance | بحث بالاسم/الموبايل، إضافة عضو غير مسجل، bulk mark | High |
| FR-ATT-05 | Attendance Reports | تقارير حضور مفصلة، نسب حضور، غيابات متكررة | High |
| FR-ATT-06 | Attendance History | تاريخ حضور كل عضو، آخر حضور، عدد الحضور في فترة | Medium |

### 1.7 Academic Years & Planning (السنوات الدراسية والتخطيط)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-ACA-01 | Academic Years | سنوات دراسية متعددة، كل سنة: اسم، تاريخ بداية/نهاية، حالة (active/archived) | Critical |
| FR-ACA-02 | Academic Periods | فترات داخل السنة: Study، Review، Exams، Break، Custom - كل فترة: اسم، تواريخ، نوع | Critical |
| FR-ACA-03 | Year Timeline | خط زمني مرئي للسنة الدراسية مع الفترات | Medium |
| FR-ACA-04 | Historical Data | الحفاظ على السجلات التاريخية، لا حذف للسنوات السابقة، استعلام بأي سنة | Critical |
| FR-ACA-05 | Current Year Context | سياق السنة الحالية في جميع الصفحات، switcher للسنة | High |

### 1.8 Exams & Grades (الامتحانات والدرجات)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-EXM-01 | Exams Management | إنشاء امتحانات: اسم، مادة، فصل، تاريخ، وقت، درجة قصوى، نوع (written/oral/practical) | Critical |
| FR-EXM-02 | Subjects Management | مواد دراسية: اسم، كود، وصف، سنة دراسية، فصل دراسي | Critical |
| FR-EXM-03 | Grade Entry | إدخال درجات: طالب، مادة، امتحان، درجة، ملاحظات، تم بواسطة، تاريخ | Critical |
| FR-EXM-04 | Grade Validation | التحقق: الدرجة ≤ القصوى، لا تكرار، طالب في الفصل الصحيح | High |
| FR-EXM-05 | Bulk Grade Entry | إدخال جماعي للدرجات (Excel أو grid) | High |

### 1.9 Results & Correction (النتائج والتصحيح)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-RES-01 | Results Display | عرض احترافي للنتائج: صورة، اسم، فصل، حالة (qualified/not)، مواد مع درجات، المجموع مع النسبة، سلوك، تصدير | Critical |
| FR-RES-02 | Term Selection | اختيار الفصل: Term 1/2/3/All | High |
| FR-RES-03 | Results Correction | نظام تصحيح النتائج: طلب تصحيح، مراجعة، موافقة، تتبع الحالة | High |
| FR-RES-04 | Results Export | تصدير النتائج: all أو selected، Excel، PDF | Medium |
| FR-RES-05 | Behavior Degree | درجة سلوك (default 10)، تؤثر على النتيجة النهائية | Medium |

### 1.10 Missing Students (الطلاب المتغيبون)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-MIS-01 | Missing Task Creation | Modal مفصل: Owner (logged in user، يمكن اختيار آخر: admins/owner/controller/teacher)، Members (multi)، Missing Method (visit/phone/message/custom)، From/To time، Reason (مع saved reasons + add custom)، Status (default: waiting)، Comments، **Repeat**: weekly/bi-weekly/monthly/yearly مع days checkboxes + final repeat date | Critical |
| FR-MIS-02 | Multi-user Assignment | مهمة واحدة لعدة مستخدمين، كل مستخدم يجب أن يعمل "Done" لإكمال المهمة | High |
| FR-MIS-03 | Status Workflow | Waiting → In Progress → Done، مع تتبع من قام بالـ done، toggle button | High |
| FR-MIS-04 | Missing Students List | Table: Image، Name، Owner، Date/Time، Done Date، Reason، Type، Status، Toggle، Actions (Read، Edit، Delete) | Critical |
| FR-MIS-05 | Filters | Date، Missing type، Status، Reason، Owner، Classes | High |
| FR-MIS-06 | Reports | تقارير الغياب، تحليل الأنماط، متابعة | Medium |
| FR-MIS-07 | Export | Excel export | Medium |

### 1.11 Users, Roles & Permissions (المستخدمين، الأدوار، الصلاحيات)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-URP-01 | Users Management | CRUD للمستخدمين: اسم، إيميل، دور، حالة، آخر دخول، كلمة مرور | Critical |
| FR-URP-02 | Roles Management | أدوار: Admin، Controller، Teacher، Deacon، Student، Parent، Custom | Critical |
| FR-URP-03 | Permissions Matrix | صلاحيات دقيقة: لكل module (view/create/edit/delete/export/manage)، resource-level permissions | Critical |
| FR-URP-04 | Permission Assignment | تعيين صلاحيات للأدوار، override للمستخدم الفردي | High |
| FR-URP-05 | Audit Trail | تسجيل جميع التغييرات على المستخدمين/الأدوار/الصلاحيات | High |

### 1.12 Notifications (الإشعارات)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-NOT-01 | In-App Notifications | مركز إشعارات في Header، real-time (Socket.IO)، read/unread، تجميع | High |
| FR-NOT-02 | Email Notifications | قوالب إيميل: نسيان كلمة مرور، تنبيهات غياب، نتائج، إعلانات | Medium |
| FR-NOT-03 | WhatsApp Integration | إرسال رسائل WhatsApp (via API)، للأعضاء، للفصول، للفعاليات | Medium |
| FR-NOT-04 | Push Notifications | إشعارات متصفح (اختياري) | Low |

### 1.13 Reports (التقارير)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-RPT-01 | Dashboard Reports | التقارير في Overview، attendance، grades، missing | High |
| FR-RPT-02 | Custom Reports | بناء تقارير مخصصة: اختيار module، حقول، فلاتر، تجميع | Medium |
| FR-RPT-03 | Scheduled Reports | تقارير مجدولة (يوميًا/أسبوعيًا/شهريًا) ترسل بالإيميل | Low |
| FR-RPT-04 | Export Formats | Excel، PDF، CSV | High |

### 1.14 Calendar (التقويم)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-CAL-01 | Events Calendar | عرض التقويم: شهر/أسبوع/يوم، فعاليات، مواعيد امتحانات، فترات دراسية | High |
| FR-CAL-02 | Academic Calendar | تقويم السنة الدراسية مع الفترات، ألوان لكل نوع | Medium |
| FR-CAL-03 | Personal Calendar | تقويم شخصي للمستخدم (فعالياته، مهامه) | Medium |

### 1.15 Settings (الإعدادات)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-SET-01 | General Settings | اسم الكنيسة، الشعار، السنة الدراسية الحالية، الإيميل الإداري، إعدادات افتراضية | High |
| FR-SET-02 | Academic Settings | سنوات، فترات، أنواع امتحانات، مواد، درجات سلوك | High |
| FR-SET-03 | Notification Settings | قوالب الإيميل، إعدادات WhatsApp، تفضيلات الإشعارات | Medium |
| FR-SET-04 | Appearance Settings | ألوان التقويم، الثيم الافتراضي، اللغة الافتراضية | Low |

### 1.16 Import & Export (الاستيراد والتصدير)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-IMP-01 | Excel Import | استيراد أعضاء، فصول، فعاليات، درجات من Excel templates | High |
| FR-IMP-02 | Import Validation | التحقق من البيانات قبل الاستيراد، تقرير أخطاء، rollback option | High |
| FR-EXP-01 | Multi-format Export | كما ورد في Members/Classes/Events: Excel، Titles، Names، Names Directory، QRs، QR Card، Images، Files | High |
| FR-EXP-02 | QR Code Generation | إنشاء QR codes للأعضاء، للفعاليات، للكروت | Medium |

### 1.17 Activity Logs (سجلات النشاط)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-LOG-01 | Audit Logging | تسجيل جميع الإجراءات المهمة: من، ماذا، متى، IP، تفاصيل | High |
| FR-LOG-02 | Log Viewer | واجهة عرض السجلات مع فلاتر، بحث، تصدير | Medium |
| FR-LOG-03 | Retention Policy | سياسة احتفاظ بالسجلات (سنة افتراضي، قابل للتكوين) | Low |

---

## تطبيق 2: Deacons Website (موقع الشمامسة العام)

> **مرجع**: مشابه لـ https://stgeorgesaman.com/

### 2.1 Public Pages (الصفحات العامة)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-DW-01 | Home Page | Hero section، نبذة عن المدرسة، أحدث الأخبار، فعاليات قادمة، Quick links | Critical |
| FR-DW-02 | About Page | تاريخ المدرسة، الرؤية والرسالة، الفريق الإداري، الشركاء | High |
| FR-DW-03 | News/Announcements | قائمة أخبار مع pagination، فئات، بحث، صفحة تفصيل مع صورة ومحتوى غني (Tiptap) | High |
| FR-DW-04 | Events Calendar | تقويم فعاليات عامة، فلترة بالفئة، تسجيل حضور عام (اختياري)، تذكيرات | High |
| FR-DW-05 | Programs/Courses | برامج المدرسة: سنوات، فصول، مناهج، جداول | Medium |
| FR-DW-06 | Gallery | صور وفيديوهات (مناسبات، احتفالات، رحلات)، lightbox | Medium |
| FR-DW-07 | Contact Us | نموذج تواصل (اسم، إيميل، موضوع، رسالة)، خريطة، معلومات التواصل | High |
| FR-DW-08 | Donations | صفحة تبرعات (اختياري)، طرق دفع، تقارير شفافية | Low |
| FR-DW-09 | Multi-language | **AR/EN** كامل، Language switcher في Header، RTL/LTR support | Critical |

### 2.2 Content Management (إدارة المحتوى - للمحررين)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-DW-10 | CMS for Pages | إدارة صفحات ثابتة، محرر غني (Tiptap)، جدولة النشر، مسودات | High |
| FR-DW-11 | News Management | CRUD للأخبار، تصنيفات، وسوم، صورة رئيسية، SEO fields | High |
| FR-DW-12 | Events Management | CRUD للفعاليات العامة، تسجيل حضور، تقويم | High |
| FR-DW-13 | Media Library | رفع صور/ملفات، تنظيم بالمجلدات، تحسين تلقائي | Medium |
| FR-DW-14 | Menu Management | إدارة قوائم التنقل، drag-drop، multi-level | Medium |

### 2.3 Public Features (ميزات عامة)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-DW-15 | Search | بحث عام في الموقع (أخبار، فعاليات، صفحات) | Medium |
| FR-DW-16 | Newsletter Subscription | اشتراك في النشرة البريدية، إدارة مشتركين | Low |
| FR-DW-17 | Social Sharing | مشاركة على فيسبوك، تويتر، واتساب | Low |

---

## تطبيق 3: Liturgy Presentation (عرض الليتورجيا - شاشات الكنيسة)

### 3.1 Content Management Dashboard (لوحة إدارة المحتوى)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-LIT-01 | Content Dashboard | لوحة إدارة مستقلة لرفع وإدارة المحتوى الليتورجي | Critical |
| FR-LIT-02 | Media Upload | رفع ملفات: PDF، صور، فيديو، صوت، نصوص، مع تصنيفات | Critical |
| FR-LIT-03 | Content Organization | تنظيم المحتوى: **قداسات، تسبحة، قراءات، أجبية، سنكسار، قطمارس، أعياد، إنجيل** | Critical |
| FR-LIT-04 | Coptic Calendar Integration | ربط المحتوى بالتقويم القبطي (يوم، شهر، عيد، صوم) | Critical |
| FR-LIT-05 | Multi-language Content | محتوى بـ: **عربي، قبطي**، قابل للتبديل | Critical |
| FR-LIT-06 | Version Control | إصدارات للمحتوى، rollback، مسودات | Medium |
| FR-LIT-07 | Bulk Import | استيراد محتوى جماعي (ملفات، مجلدات) | Medium |

### 3.2 Presentation Mode (وضع العرض - للشاشات)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-LIT-08 | Presentation View | وضع عرض محسن للشاشات الكبيرة، projector، TV | Critical |
| FR-LIT-09 | Multi-Screen Support | **متعدد الشاشات**: شاشة رئيسية + شاشات فرعية، مزامنة | Critical |
| FR-LIT-10 | Offline Mode | **كاملاً offline**: Service Worker، Cache API، IndexedDB، يعمل بدون إنترنت | Critical |
| FR-LIT-11 | Remote Control | تحكم من موبايل/تابلت: تغيير الشريحة، التالي/السابق، بحث سريع، قفز لصفحة | Critical |
| FR-LIT-12 | Navigation | تنقل بلوحة مفاتيح (arrows)، touch swipe، remote control | High |
| FR-LIT-13 | Display Modes | وضعيات عرض: Full screen، Split screen (نص + ترجمة)، Ticker mode | High |
| FR-LIT-14 | Font Scaling | تكبير/تصغير الخط ديناميكياً، إعدادات حجم للقراءة من بعيد | High |
| FR-LIT-15 | Theme for Projection | ثيم محسن للعرض: تباين عالٍ، ألوان مناسبة للبروجكتور | High |
| FR-LIT-16 | Auto-Advance | تقدم تلقائي للشرائح مع مؤقت قابل للتكوين | Medium |
| FR-LIT-17 | Bookmarks/Quick Jump | إشارات مرجعية، قفز سريع لأقسام (قداس، إنجيل، تسبحة، إلخ) | High |

### 3.3 Content Types Detail (تفاصيل أنواع المحتوى)

| نوع المحتوى | التفاصيل |
|-------------|-----------|
| **قداسات** | نصوص قداسات (باسيلي، غريغوري، كيرلس)، مع ألحان، عظات |
| **تسبحة** | تسبحة كيهك، تسبحة سنوية، أوشية، قطع، شرح |
| **قراءات** | قراءات يومية (بولس، كاثوليكون، إبركسيس، إنجيل)، سنوية، صوميات، أعياد |
| **أجبية** | صلوات الساعات (أول، تالت، سادس، تاسع، حادي عشر، ثاني عشر، نوم، صباح) |
| **سنكسار** | سير القديسين يومياً، **مصدر البيانات للتطبيق الرابع** |
| **قطمارس** | قطمارس يومي، سنوي، صوميات، أعياد - نصوص قراءات مرتبة |
| **أعياد ومناسبات** | محتوى خاص لكل عيد:_PARAMS، قراءات، ألحان، عظات |
| **إنجيل** | نصوص إنجيل كاملة، بحث بالآية، قراءة متواصلة |

---

## تطبيق 4: Synaxarion Website (موقع السينكسار - قد يُعاد تسميته)

> **ملاحظة**: المستخدم اقترح إعادة تسمية لأن المحتوى أوسع من "سينكسار"

### 4.1 Core Features (الميزات الأساسية)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-SYN-01 | Daily Readings | **قراءات يومية**: آيات كتابية + كلمات قبطية + سنكسار اليوم، تتغير تلقائياً بالتاريخ | Critical |
| FR-SYN-02 | Coptic Calendar | **تقويم قبطي كامل** مع **موازٍ ميلادي** (Gregorian parallel)، أعياد، صوميات، مناسبات | Critical |
| FR-SYN-03 | Advanced Search | بحث متقدم: بالقديس (اسم، عيد، فئة)، بالتاريخ (قبطي/ميلادي)، بالمناسبة (عيد، صوم، نياحة)، بالنص (كلمات في المحتوى) | Critical |
| FR-SYN-04 | Saint Profiles | صفحات القديسين: سيرة، عيد، أيقونة، صلوات، مقتطفات، مراجع | High |
| FR-SYN-05 | Feasts & Fasts | صفحات الأعياد والصوميات: تواريخ، قراءات، طقوس، ألحان، تاريخ | High |
| FR-SYN-06 | Coptic-Gregorian Converter | محول تواريخ: قبطي ←→ ميلادي، مع عرض المناسبات في اليومين | High |
| FR-SYN-07 | Multi-language | **عربي + قبطي** (حالياً)، قابل للتوسع للإنجليزية مستقبلاً | Critical |
| FR-SYN-08 | Data Source | **البيانات من تطبيق Liturgy** (Shared database، نفس جدول السنكسار) | Critical |

### 4.2 Content Structure (هيكل المحتوى)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-SYN-09 | Synaxarion Entries | إدخالات السنكسار: تاريخ قبطي، تاريخ ميلادي، قديس/مناسبة، سيرة (عربي/قبطي)، صلوات، مراجع | Critical |
| FR-SYN-10 | Daily Lectionary | قطمارس يومي: بولس، كاثوليكون، إبركسيس، إنجيل، مزمور، مع النصوص الكاملة | High |
| FR-SYN-11 | Hymns & Tunes | ألحان ونغمات: نص عربي/قبطي، نوتة موسيقية (اختياري)، ملف صوتي (مستقبلاً) | Medium |
| FR-SYN-12 | Occasions Calendar | تقويم المناسبات: أعراس، معموديات، نياحات، تكريس كنائس، مع محتوى خاص | Medium |

### 4.3 User Features (ميزات المستخدم)

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-SYN-13 | Daily Notification | إشعار يومي بالقراءات والسنكسار (اختياري، لاحقاً) | Low |
| FR-SYN-14 | Favorites/Bookmarks | حفظ مفضل للقديسين، الصفحات، القراءات | Low |
| FR-SYN-15 | Share Content | مشاركة قراءة/سنكسار عبر واتساب، فيسبوك، نسخ رابط | Low |
| FR-SYN-16 | Print/Export | طباعة قراءة يومية، تصدير PDF للسنكسار | Medium |

---

## Cross-Cutting Functional Requirements (متطلبات وظيفية مشتركة)

### Authentication & Authorization (مشترك)

| FR-ID | المتطلب | التطبيقات | الوصف |
|-------|----------|------------|---------|
| FR-X-01 | Unified Auth | All 4 | نظام مصادقة موحد، Single Sign-On عبر التطبيقات الأربعة |
| FR-X-02 | Role Sync | All 4 | مزامنة الأدوار والصلاحيات من Controller للتطبيقات الأخرى |
| FR-X-03 | Session Sharing | All 4 | مشاركة الجلسة (Shared session/token) للتنقل السلس |

### Internationalization (دولي مشترك)

| FR-ID | المتطلب | التطبيقات | الوصف |
|-------|----------|------------|---------|
| FR-X-04 | RTL/LTR Support | All 4 | دعم كامل للعربية (RTL) والإنجليزية (LTR)، تبديل فوري |
| FR-X-05 | Coptic Language | Liturgy, Synaxarion | دعم اللغة القبطية (خطوط، اتجاه، ترميز) |
| FR-X-06 | Date Localization | All 4 | تواريخ: ميلادي، هجري، قبطي، تنسيق محلي |

### Theming (ثيم مشترك)

| FR-ID | المتطلب | التطبيقات | الوصف |
|-------|----------|------------|---------|
| FR-X-07 | Dark/Light Theme | All 4 | ثيم داكن/فاتح، محفوظ في localStorage، نظامي (OS preference) |
| FR-X-08 | High Contrast | Liturgy | ثيم عالي التباين للعرض على الشاشات/البروجكتور |

### Responsive Design (تصميم متجاوب مشترك)

| FR-ID | المتطلب | التطبيقات | الوصف |
|-------|----------|------------|---------|
| FR-X-09 | Mobile First | Controller, Deacons, Synaxarion | تصميم mobile-first، breakpoints: xs, sm, md, lg, xl, 2xl |
| FR-X-10 | Desktop Optimized | Liturgy | محسن للابتوب/الشاشات الكبيرة، touch-friendly للتابلت |
| FR-X-11 | Modal vs Sheet | All 4 | **Desktop**: Modals، **Tablet/Mobile**: Bottom Sheets (كما في .docx) |

---

## Summary: Functional Requirements by Application

| التطبيق | عدد المتطلبات | Critical | High | Medium | Low |
|----------|---------------|----------|------|--------|-----|
| **1. Controller** | ~65 | 25 | 20 | 15 | 5 |
| **2. Deacons Website** | ~17 | 5 | 7 | 4 | 1 |
| **3. Liturgy Presentation** | ~17 | 8 | 5 | 3 | 1 |
| **4. Synaxarion Website** | ~16 | 6 | 5 | 4 | 1 |
| **Cross-Cutting** | ~11 | 4 | 4 | 2 | 1 |
| **المجموع** | **~126** | **48** | **41** | **28** | **9** |

---

## Next Steps (الخطوات التالية)

1. **مراجعة هذه المتطلبات مع المستخدم** - تأكيد، إضافة، تعديل
2. **إنشاء NON_FUNCTIONAL_REQUIREMENTS.md** - الأداء، الأمان، القابلية للتوسع، إلخ
3. **إنشاء USER_ROLES.md** - مصفوفة الأدوار والصلاحيات التفصيلية
4. **إنشاء USER_JOURNEYS.md** - رحلات المستخدمين لكل تطبيق
5. **إنشاء SCOPE_AND_REQUIREMENTS.md** - نطاق المشروع، خارج النطاق، افتراضات

---

*تم إنشاؤه في: 2026-11-27 | Phase 02 - Requirements Analysis*

---

## 1.18 Liturgical Theming System (نظام الثيمات الليتورجية الموسمية) - **مضاف بطلب المستخدم**

> **الفكرة**: تغيير تلقائي للثيم (ألوان، خطوط، أيقونات، خلفيات) بناءً على التقويم القبطي - الصوم الكبير، عيد الميلاد، القيامة، العنصرة، عيد الصليب، إلخ.

### 1.18.1 Core Theming Features

| FR-ID | المتطلب | الوصف | الأولوية |
|-------|----------|---------|----------|
| FR-THEME-01 | **Coptic Calendar Integration** | ربط نظام الثيمات بالتقويم القبطي المشترك (من Liturgy/Synaxarion) - كل يوم يحدد "الموسم الليتورجي" الحالي | Critical |
| FR-THEME-02 | **Seasonal Themes** | ثيمات محددة مسبقاً لكل موسم: <br>• **الصوم الكبير** (أرجواني/بنفسجي - التوبة)<br>• **أسبوع الآلام** (أسود/أحمر داكن - الحزن)<br>• **القيامة (50 يوم)** (أبيض/ذهبي - الفرح)<br>• **الصوم الصغير/الصوميات** (أزرق/بنفسجي)<br>• **عيد الميلاد** (أبيض/ذهبي/أزرق ملكي)<br>• **العنصرة** (أحمر - الروح القدس)<br>• **عيد الصليب** (أحمر/ذهبي)<br>• **الأيام العادية** (أخضر - النمو الروحي) | Critical |
| FR-THEME-03 | **Feast Day Themes** | ثيمات خاصة للأعياد السيدية والسيديه: إعلان، ميلاد، غطاس، تجلي، صليب، قيامة، صعود، عنصرة، انتقال العذراء، إلخ | High |
| FR-THEME-04 | **Automatic Switching** | التبديل التلقائي عند منتصف الليل (توقيت الكنيسة/القاهرة)، لا تدخل يدوي مطلوب | Critical |
| FR-THEME-05 | **Manual Override** | إمكانية للـ Admin/Controller لتجاوز الثيم يدوياً (لظروف خاصة) مع audit log | Medium |
| FR-THEME-06 | **Theme Components** | كل ثيم يحدد: <br>• **Color Palette**: Primary، Secondary، Accent، Background، Surface، Text، Border<br>• **Typography**: Font weights، أحجام خاصة للعناوين<br>• **Icons/Symbols**: أيقونات موسمية (صليب، نجمة، حمامة، تاج، إلخ)<br>• **Background Patterns**: خفيفة، غير مشتتة<br>• **Animation**: انتقال ناعم بين الثيمات (300ms) | Critical |
| FR-THEME-07 | **Application Coverage** | تطبيق الثيم على: <br>• **Controller**: Dashboard، Header، Nav، Modals، Tables، Cards<br>• **Deacons Website**: كامل الموقع العام (Hero، Navbar، Footer، Cards)<br>• **Liturgy Presentation**: **أهم تطبيق** - ثيم العرض على الشاشات، High contrast version لكل موسم<br>• **Synaxarion Website**: قراءة اليوم، Header، Calendar، Search results | Critical |
| FR-THEME-08 | **Liturgy Presentation Special** | للـ Liturgy: <br>• نسخة **High Contrast** لكل ثيم موسمي (للبروجكتور)<br>• **Font scaling** محفوظ لكل ثيم<br>• انتقال سلس أثناء العرض (لا flash)<br>• Offline: الثيمات مخزنة في IndexedDB، تعمل بدون إنترنت | Critical |
| FR-THEME-09 | **User Preference** | المستخدم يختار: <br>• **Auto** (افتراضي - يتبع التقويم)<br>• **Fixed Light**<br>• **Fixed Dark**<br>• **Fixed Seasonal** (يختار موسم محدد) | Medium |
| FR-THEME-10 | **Theme Builder (Admin)** | واجهة للـ Admin لإنشاء/تعديل ثيمات موسمية: <br>• Color picker مع palette مقترحة<br>• Preview فوري<br>• تعيين لتواريخ محددة (بداية/نهاية)<br>• Export/Import themes JSON | Low |
| FR-THEME-11 | **CSS Variables System** | تنفيذ عبر **CSS Custom Properties** (Tailwind v4 CSS-first): <br>• `:root { --liturgical-primary: #...; --liturgical-bg: #...; }`<br>• تحديث JS واحد يغير كل المتغيرات<br>• لا إعادة بناء، لا reload | Critical |
| FR-THEME-12 | **Transition Animation** | انتقال ناعم عند تغيير الثيم: <br>• `transition: background-color 300ms ease, color 300ms ease`<br>• احترام `prefers-reduced-motion` | High |

### 1.18.2 Liturgical Seasons Definition (تعريف المواسم الليتورجية)

| الموسم | الفترة القبطية التقريبية | الألوان الأساسية | الرموز/الأيقونات | الملاحظات |
|--------|------------------------|------------------|------------------|-----------|
| **الصوم الكبير** | 55 يوم قبل القيامة | أرجواني `#6B4E8C`، بنفسجي داكن `#4A306B` | صليب، تاج شوك، كتاب مقدس | أطول صوم، توبة |
| **أسبوع الآلام** | الأسبوع قبل القيامة | أسود `#1A1A1A`، أحمر داكن `#8B0000` | صليب، مسامير، تاج شوك | حزن عميق |
| **القيامة (خماسين)** | 50 يوم من القيامة للصعود | أبيض `#FFFFFF`، ذهبي `#FFD700`، أصفر فاتح | صليب مشرق، حمامة، حجر مدحرج | فرح انتصار |
| **الصوم الصغير** | متغير (قبل الأعياد السيدية) | أزرق ملكي `#1E3A8A`، بنفسجي متوسط `#7C3AED` | نجمة، مصباح، كتاب | استعداد |
| **عيد الميلاد** | 29 كيهك - 6 طوبة | أبيض، ذهبي، أزرق ملكي `#1E3A8A` | نجمة، مجس، ملاك، حمل | تجسد |
| **الغطاس** | 11 طوبة | أزرق سماوي `#0EA5E9`، أبيض، ذهبي | ماء، حمامة، سماء مفتوحة | معمودية الرب |
| **العنصرة** | 50 يوم بعد القيامة | أحمر `#DC2626`، برتقالي `#EA580C`، ذهبي | لهب، حمامة، لسان ناري | حلول الروح |
| **عيد الصليب** | 17 توت / 10 برمهات | أحمر داكن `#991B1B`، ذهبي، أبيض | صليب مرفوع، بازيليكا | اكتشاف الصليب |
| **انتقال العذراء** | 21 مسرى - 16 ميسور | أزرق فاتح `#38BDF8`، أبيض، ذهبي | مريم، تاج، نجوم | رقاد العذراء |
| **الأيام العادية** | باقي السنة | أخضر `#16A34A`، أخضر فاتح `#4ADE80` | نبتة، سنبلة، ماء حي | نمو روحي |

### 1.18.3 Technical Implementation Notes

```typescript
// Shared package: @church/liturgical-theming
interface LiturgicalTheme {
  id: string;                    // 'great-lent', 'pascha', 'christmas', etc.
  name: { ar: string; en: string; };
  copticDateRange: {             // بداية ونهاية بالتقويم القبطي
    start: { month: number; day: number; };
    end: { month: number; day: number; };
  };
  colors: {
    primary: string;             // اللون الرئيسي
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    highContrast: {              // للـ Liturgy Presentation
      primary: string;
      background: string;
      text: string;
    };
  };
  icons: string[];               // أيقونات موسمية (Lucide/react-icons names)
  backgroundPattern?: string;    // SVG pattern خفيف
  typography?: {                 // overrides اختيارية
    headingFontWeight?: number;
    headingScale?: number;
  };
  transitionDuration: number;    // ms
}

// Hook للاستخدام في المكونات
function useLiturgicalTheme(): {
  theme: LiturgicalTheme;
  season: LiturgicalSeason;
  isFeastDay: boolean;
  feastName?: string;
  cssVars: Record<string, string>; // جاهز للـ style prop
}
```

### 1.18.4 Integration Points

| نقطة التكامل | الوصف |
|-------------|-------|
| **Shared Package** | `@church/liturgical-theming` - يستخدمه جميع الـ 4 تطبيقات |
| **Coptic Calendar** | يستخدم نفس خوارزمية التقويم القبطي المشتركة (DEC-017) |
| **Liturgy Presentation** | الثيمات مخزنة في IndexedDB للـ offline، High contrast versions |
| **Synaxarion** | قراءة اليوم تظهر مع ثيم الموسم الحالي |
| **Deacons Website** | Hero section، Navbar، Footer، News cards تتغير موسمياً |
| **Controller** | Dashboard blocks، Header، Nav، Member cards، Event cards |
| **Admin Settings** | Theme Builder، Manual override، Preview |

---

*تم إضافة هذا القسم في 2026-11-27 بناءً على طلب المستخدم - نظام الثيمات الليتورجية الموسمية*
