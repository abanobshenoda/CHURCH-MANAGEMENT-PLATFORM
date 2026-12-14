# User Journeys - رحلات المستخدمين

> **المرحلة**: Phase 02 - Requirements Analysis
> **التاريخ**: 2026-11-27
> **الحالة**: مسودة للمراجعة
> **المنهجية**: لكل دور رئيسي، نرسم الرحلة من الدخول للإنجاز

---

## رحلة 1: Controller (مسؤول مدرسة الشمامسة)

### الشخصية: "الأب يوحنا" - Controller المدرسة
**الدور**: Controller | **الخبرة**: تقنية متوسطة | **الهدف**: إدارة المدرسة بكفاءة

---

#### Journey 1.1: بداية اليوم - تسجيل الدخول والاطلاع على الوضع
```
1. يفتح المتصفح → يدخل رابط Controller
2. Splash Screen (3 ثوانٍ skeleton) → يتحقق من الجلسة المحفوظة
3. موجود Refresh Token (30 يوم) → دخول تلقائي لـ Dashboard
4. Dashboard يظهر:
   - حالة المدرسة: "فترة امتحانات" 🔴
   - 5 أحداث اليوم، 3 بحاجة لحضور
   - 12 طالب غائب أمس (My Missing Students)
   - أعياد ميلاد اليوم: 3 طلاب
5. يضغط على حدث "قداس عيد الملاك" → Enter Attendance
```

**نقاط الألم المحتملة**: Splash بطيء، عدم وجود بيانات offline
**الحل**: Skeleton loading، cached dashboard data

---

#### Journey 1.2: تسجيل حضور فعالية (Kiosk Mode)
```
1. من Dashboard → يضغط "Enter Attendance" على حدث "القداس الإلهي"
2. يفتح Attendance Modal → يختار "Kiosk Mode" 🖥️
3. يضع اللابتوب على منصة الدخول، يفعّل الكاميرا
4. الطلاب يمررون:
   - يمسحون QR code على بطاقاتهم → ✅ أخضر + صوت تأكيد
   - أو يبحثون بالاسم/الموبايل → يضغطون "Attend"
5. الشاشة تظهر: حاضرين (45)، غائبين (12)، آخر تحديث: الآن
6. في النهاية → يضغط "Finish" → يلخص التقرير يرسل للإيميل
```

**متطلبات تقنية**: Web Camera API، QR library، Offline queue للسينك اللاحق
**نقاط الألم**: إضاءة ضعيفة، كاميرا لا تعمل، إنترنت مقطوع
**الحل**: Manual fallback، Offline queue، High contrast mode

---

#### Journey 1.3: إضافة طالب جديد (Timeline Modal - 14 مرحلة)
```
1. Members → "Add Member" → يفتح Modal بمراحل (Stepper)
2. المرحلة 1: يرفع صورة الطالب (drag-drop، preview دائري)
3. المرحلة 2: يكتب الأسماء الأربعة (First, Second, Third, Fourth)
4. المرحلة 3: ✅ "له رقم قومي" → يدخل الرقم
   - النظام يستخرج: تاريخ الميلاد، الجنس، المحافظة
   - يعطل حقول الميلاد والجنس (auto-filled) ✨
5. المرحلة 4: العنوان - تاب "Address"
   - الشارع، المميزات، المدينة (auto: أسيوط)، المنطقة، رقم العقار، الطابق، الشقة
6. المرحلة 5: الاتصال - موبايل (11 رقم validation)، تليفون، إيميل
7. المرحلة 6: الفصول - Multi-select مع بحث
8. المرحلة 7: التعليم - النوع، المؤهل، المكان، سنة الدراسة (+ زر إضافة سنة)
9. المرحلة 8: العمل - النوع، المكان
10. المرحلة 9: أب الاعتراف + هل شماس؟ (نعم → الرتبة، تاريخ السيامة، الأسقف)
11. المرحلة 10: الحالة الاجتماعية
12. المرحلة 11: درجة السلوك (default: 10)
13. المرحلة 12: إضافة للعائلة → يختار "أب" → النظام يقترح إضافة الأبناء تلقائياً
14. المرحلة 13: يضغط "Save" → يظهر في الجدول فوراً معToast success
```

**نقاط الألم**: Modal طويل، فقدان البيانات إذا أغلق بالخطأ
**الحل**: Auto-save draft كل مرحلة، Confirm before close، Progress indicator

---

#### Journey 1.4: متابعة طلاب متغيبين (Missing Students Workflow)
```
1. Missing Students → يرى قائمة: 23 مهمة مفتوحة، 5 منوطة به
2. يضغط على مهمة "زيارة أسرة سمعان" → Owner: هو، Status: Waiting
3. يضغط "Start" → Status: In Progress
4. يملأ: Method: Visit، Time: 10:00-11:30، Reason: "غياب متكرر"
5. ينهي الزيارة → يضغط "Mark Done" → يظهر تأكيد: "هل أكمل جميع المعينين المهمة؟"
6. المهمة فيها 3 معنيين (هو + معلم الفصل + أب الاعتراف)
   - هو يضغط Done ✅
   - المعلم يضغط Done ✅ (من موبايله)
   - أب الاعتراف يضغط Done ✅
7. فقط عند اكتمال الكل → Status: Done ✅، المهمة تختفي من قائمة "Pending"
```

**ميزة فريدة**: Multi-user assignment مع "All must complete" logic
**نقطة الألم**: تنسيق بين عدة أشخاص
**الحل**: Real-time notifications، Clear ownership visibility

---

#### Journey 1.5: إدارة الامتحانات والنتائج
```
1. Exams → يضغط "Create Exam" → يدخل: مادة "اللغة القبطية"، فصل "الإعدادي"، تاريخ، درجة قصوى 50
2. Grades → يفتح "Bulk Entry" → Grid: صفوف الطلاب، أعمدة الامتحانات
   - يدخل الدرجات والتنبيهات تظهر إذا > القصوى أو < 0
   - يحفظ كمسودة → يرسل للمعلمين للمراجعة
3. Results → يختار "Term 2" → يرى Top 10، توزيع الدرجات، سلوك
4. طالب يطلب تصحيح → Results Correction → Controller يراجع → يوافق/يرفض
5. الناتج النهائي → Export للـ PDF للأهالي، Excel للإدارة
```

---

## رحلة 2: Teacher (معلم فصل)

### الشخصية: "الأستاذ مينا" - معلم فصل الإعدادي
**الدور**: Teacher | **النطاق**: فصل واحد فقط (Class-scoped)

---

#### Journey 2.1: يوم دراسي عادي
```
1. Login → Dashboard مخصص:
   - فصله فقط: "الإعدادي - قسم أ"
   - أحداث اليوم لفصله فقط
   - Missing tasks المنوطة به فقط (3)
2. Events → يرى فعالية "درس الأحد" → Enter Attendance
   - يرى طلاب فصله فقط (35 طالب)
   - يسجل الحضور يدوياً (لا Kiosk) → Search بالاسم سريع
3. Missing Students → يرى مهمة "متابعة يوسف" المنوطة به
   - يضغط Done بعد المكالمة التليفونية
4. Grades → يدخل درجات الواجب المنزلي لفصله فقط
5. Communicate → يرسل WhatsApp لأهالي فصله: "غداً امتحان اللغة القبطية"
```

**الفرق عن Controller**: بيانات مقيدة بـ Class scope، لا إدارة مستخدمين، لا إعدادات

---

## رحلة 3: Student / Deacon (طالب/شمس)

### الشخصية: "ماركوس" - طالب في المرحلة الثانوية
**الدور**: Student | **النطاق**: بياناته فقط + فصله

---

#### Journey 3.1: الطالب يتفقد وضعه
```
1. Login (Remember me: 1 يوم) → Dashboard بسيط:
   - جدوله هذا الأسبوع
   - درجات آخر امتحان
   - نسبة حضوره هذا الشهر (85%)
   - مهام الغياب المنوطة به (إن وجد)
2. Results → يرى درجاته بكل مادة، المجموع، هل Qualified؟
3. Attendance → يرى تاريخ حضوره، أي أحداث فاته
4. Profile → يحدث رقم موبايله، يرفع صورة جديدة
```

**مهم**: Read-only mostly، لا delete، لا bulk actions

---

## رحلة 4: Parent (ولي أمر)

### الشخصية: "السيد عادل" - أب لطفلين في المدرسة
**الدور**: Parent | **النطاق**: بيانات الأبناء فقط

---

#### Journey 4.1: متابعة الأبناء
```
1. Login → Dashboard:
   - بطاقة لكل ابن: الاسم، الفصل، الحضور هذا الشهر، آخر درجات
2. ينقر على "مينا" → يرى:
   - جدول الدرجات الكامل (جميع الفصول)
   - حضوره في كل فعالية
   - أي مهام غياب مفتوحة
3. ينقر على "مariam" → نفس الشيء
4. Communicate → يرسل رسالة لمعلم مينا: "مينا مريض غداً"
```

**ميزة**: Family view موحد، Communication مع المعلمين

---

## رحلة 5: Deacons Website - Public Visitor

### الشخصية: "سارة" - شابة تبحث عن معلومات عن مدرسة الشمامسة
**الدور**: Public User (غير مسجل)

---

#### Journey 5.1: استكشاف الموقع العام
```
1. تفتح deacons.church.org → Home Page
2. Hero: "مرحباً بكم في مدرسة الشهيد مارجرجس للشمامسة"
3. تضغط "About" → تقرأ التاريخ، الرؤية، الفريق
4. تضغط "News" → ترى أحدث 3 أخبار، تضغط واحدة → تقرأ المقال كاملاً
5. تضغط "Events" → تقويم تفاعلي، ترى "احتفال عيد الملاك" الجمعة
6. تضغط "Contact" → تملأ النموذج: اسم، إيميل، استفسار عن التسجيل
7. Language Switcher: AR → EN → المحتوى يتحول فوراً، RTL → LTR
8. Theme Switcher: Light → Dark → الثيم يتغير فوراً
```

**متطلبات**: Fast loading، SEO، Accessible، Mobile-first

---

## رحلة 6: Liturgy Presentation - Liturgy Operator

### الشخصية: "القمص بيشوي" - مسؤول العرض في الكنيسة
**الدور**: Liturgy Operator | **البيئة**: لابتوب موصول بـ 3 شاشات، **Offline mostly**

---

#### Journey 6.1: إعداد محتوى قداس الأحد (أثناء الأسبوع)
```
1. يفتح Liturgy Dashboard (على اللابتوب في المنزل، Online)
2. Content Management → "Add New" → يختار "Liturgy - Divine Liturgy"
3. يرفع: PDF للنص العربي، PDF للنص القبطي، صور للأيقونات، ملفات صوتية للألحان
4. يصنف: Type: Liturgy، Occasion: Sunday، Coptic Date: 15 Tout
5. يضيف: Bookmarks للإنجيل، البولس، الكاثوليكون، الإبركسيس
6. يحفظ → "Sync to Offline" → Service Worker يخزن كل شيء في IndexedDB
7. يتأكد: Offline indicator يظهر ✅ "Ready for Sunday"
```

---

#### Journey 6.2: تشغيل العرض يوم الأحد (Offline完全)
```
1. يصل الكنيسة 8:00 ص، يفتح اللابتوب (لا واي فاي)
2. يفتح Liturgy Presentation → يفتح فوراً من Cache ⚡
3. يختار "Sunday Liturgy - 15 Tout" → يفتح في Presentation Mode
4. يضبط: 3 شاشات موصولة (HDMI × 3)
   - شاشة 1 (الرئيسية): نص عربي كبير، خط 48px، High Contrast
   - شاشة 2 (الترجمة): نص قبطي، خط 36px
   - شاشة 3 (الكاميرا/البروجكتور): عرض الكاميرا أو نفس الشاشة 1
5. يستخدم الموبايل كـ Remote Control:
   - يفتح liturgymote.local → يرى الثمنايلز، يضغط "Gospel" → يقفز للشاشة 1
   - Swipe يمين/يسار للصفحة التالية/السابقة
   - زر "Font +" يكبر الخط على جميع الشاشات فوراً
6. أثناء القداس: ينتقل بسلاسة: Agpeya → Pauline → Catholic → Praxis → Gospel
7. في النهاية: يختار "Tasbeha" → ينتقل للتسبحة السنوية
8. يخرج → البيانات لا تفقد، الجلسة محفوظة لليوم التالي
```

**متطلبات حرجة**: 
- 100% Offline (Service Worker + IndexedDB)
- Multi-screen sync (BroadcastChannel API)
- Remote control (WebSocket أو Local network HTTP)
- High contrast theme، Font scaling
- Keyboard shortcuts (Arrow keys، Numbers، Space)

---

## رحلة 7: Synaxarion Website - Daily Reader

### الشخصية: "مارينا" - تقرأ السنكسار يومياً
**الدور**: Public User | **اللغة**: عربي + قبطي

---

#### Journey 7.1: القراءة اليومية الصباحية
```
1. تفتح synaxarion.church.org (أو الاسم الجديد)
2. Home Page → يظهر تلقائياً "قراءة اليوم: 15 توت"
   - الآيتان: إنجيل + بولس (النص الكامل)
   - الكلمات القبطية: مع الترجمة العربية
   - السنكسار: سيرة القديسين المحتفل بهم اليوم
3. تضغط على قديس "القديس مرقس الرسول" → صفحة تفصيلية:
   - السيرة الكاملة (عربي/قبطي)
   - صلاته، أيقونته، مراجع
4. Coptic Calendar في Sidebar:
   - اليوم القبطي: 15 توت 1740 ش
   - الموازي الميلادي: 25 سبتمبر 2026
   - صوم/عيد: لا صوم، عيد الصليب (قريب)
5. تضغط "تحويل التاريخ" → تدخل تاريخ ميلادي → يظهر القبطي والعكس
6. بحث متقدم: تكتب "القديسة دميانة" → تظهر نتائج: السيرة، العيد، القراءات
7. تشارك السنكسار على واتساب لأختها: "قراءة اليوم جميلة جداً"
```

**ميزات**: Auto-daily content، Coptic/Gregorian converter، Bilingual، Search

---

## رحلة 8: Content Editor - Deacons Website

### الشخصية: "الأخت رفقا" - محررة الموقع
**الدور**: Content Editor

---

#### Journey 8.1: نشر خبر جديد
```
1. Login → Deacons Dashboard (مختلف عن Controller Dashboard)
2. News → "Add New" → Tiptap Rich Editor:
   - Title: "افتتاح التسجيل للعام الدراسي الجديد"
   - Body: نص غني مع صور، جداول، اقتباسات
   - Category: "إعلانات إدارية"
   - SEO: Meta description، Open Graph tags
   - Featured Image: يرفع صورة، Auto-optimize إلى WebP
3. Schedule: "Publish الآن" أو "جدولة لغد 8 ص"
4. Save → يظهر في Preview → Publish
5. يظهر على Home Page في "Latest News" فوراً
6. يرسل Notification للمشتركين في Newsletter (اختياري)
```

---

## Summary: User Journey Coverage Matrix

| الرحلة | التطبيق | الدور | تعقيد | ميزات فريدة |
|---------|---------|-------|--------|-------------|
| **Controller Daily** | Controller | Controller | عالي | Kiosk، QR، Multi-step modal |
| **Attendance Kiosk** | Controller | Controller/Teacher | عالي | Offline queue، Camera API |
| **Add Member (14-step)** | Controller | Controller | عالي | Timeline، National ID auto، Family auto |
| **Missing Students** | Controller | Controller/Teacher | متوسط | Multi-user assignment، Status workflow |
| **Exams/Grades** | Controller | Controller/Teacher | متوسط | Bulk entry، Correction workflow |
| **Teacher Daily** | Controller | Teacher | متوسط | Class-scoped، Communication |
| **Student View** | Controller | Student | منخفض | Read-only، Personal data |
| **Parent View** | Controller | Parent | منخفض | Multi-child، Communication |
| **Public Website** | Deacons Website | Public | متوسط | CMS، Multi-lang، SEO |
| **Content Editing** | Deacons Website | Editor | متوسط | Tiptap، Scheduling، Media |
| **Liturgy Content Prep** | Liturgy | Operator | عالي | Offline sync، Multi-media، Coptic calendar |
| **Liturgy Presentation** | Liturgy | Operator | **حرج** | **Multi-screen، Remote، Offline 100%، High contrast** |
| **Daily Reading** | Synaxarion | Public | متوسط | Auto-daily، Coptic/Gregorian، Bilingual |
| **Advanced Search** | Synaxarion | Public | متوسط | Multi-criteria، Full-text |

---

## Key UX Principles Extracted (مبادئ UX مستخلصة)

1. **Progressive Disclosure**: Controller معقد → تدريجي (Timeline، Stepper، Tabs)
2. **Role-Scoped Data**: كل دور يرى ما يخصه فقط (Class-scoped، Family-scoped)
3. **Offline-First**: Liturgy = 100% offline، Controller = قراءة offline
4. **Multi-Device**: Liturgy (لابتوب + موبايل ريموت + 3 شاشات)
5. **Real-time Feedback**: Attendance (QR scan → instant)، Notifications
6. **Bilingual Native**: ليس ترجمة، بل محتوى أصلي عربي/قبطي
7. **Accessibility by Default**: High contrast، Keyboard nav، Screen reader
8. **Modal vs Sheet**: Desktop = Modal، Mobile/Tablet = Bottom Sheet

---

## Next Steps (الخطوات التالية)

1. **مراجعة مع المستخدم** - تأكيد الرحلات، إضافة سيناريوهات مفقودة
2. **إنشاء SCOPE_AND_REQUIREMENTS.md** - نطاق المشروع، خارج النطاق، افتراضات
3. **الانتقال إلى Phase 03: Feature Catalog** - تفصيل كل ميزة حسب Template المطلوب

---

*تم إنشاؤه في: 2026-11-27 | Phase 02 - Requirements Analysis*
