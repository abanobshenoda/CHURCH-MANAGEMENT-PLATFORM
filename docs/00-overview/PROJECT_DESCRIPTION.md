# Church Websites System - وصف المشروع (من ملف .docx الأصلي)

> **المصدر**: ملف `Church websites.docx` الأصلي المرفق (52 KB)
> **تاريخ القراءة**: 2026-11-26

---

## الجزء الأول: وصف مختصر للمشروع (من ملف .docx)

### Church Websites - مواقع الكنيسة

**المواقع الأربعة:**

1. **Controller website (for exams)** - موقع التحكم (للاختبارات)
2. **Deacons' website (for main content)** - موقع الشمامسة (للمحتوى الرئيسي)
3. **Presentation website for liturgy of church** - موقع عرض ليتورجيا الكنيسة
4. **Synaxarion Website** - موقع السينكسار

**النظام التقني:**
- **Frontend**: Next.js, TypeScript, Tailwind CSS, shadcn/ui, Contexts, Redux
- **Backend**: PostgreSQL, Prisma

**التوصيات من ملف .docx:**
1. Use action servers in backend
2. Use custom services if I need to use it again
3. In changing language use contexts
4. Responsive design
5. Use css modules If needed
6. Modals will open in desktop screens, and will show as sheet opens from bottom in smaller screens of desktop like tablet and mobile
7. Use free tools
8. Description field (will text editor) - حقل الوصف سيستخدم محرر نصوص غني

---

### First Website: Deacons Controller Website (موقع تحكم الشمامسة)

موقع متخصص في إدارة شؤون مدرسة الشمامسة في الكنيسة، من حيث:
- إدارة بيانات الشمامسة وربطها بعائلاتهم
- إنشاء نظام للغياب والحضور بناءً على الفعاليات
- إنشاء نظام لإدارة النظام المدرسي ككل
- إنشاء خط زمني محدد لكل سنة دراسية في المدرسة
- إنشاء فترات محددة للسنة الدراسية (وقت الدراسة، وقت المراجعة، وقت الامتحانات، إلخ)
- إنشاء نظام لإدارة الامتحانات وإدخال الدرجات فيها
- إنشاء نظام احترافي لعرض النتائج
- إنشاء نظام للطلاب المتغيبين باستخدام أحدث الأساليب

---

## الصفحات والوظائف المفصلة (من ملف .docx)

### 1. Splash Screen (شاشة البداية)

**Layout:**
- Main content centered يحتوي على: logo، title، subtitle، verse، loading component، church name، version

**Functionality:**
- Loading حتى التحقق من وجود مستخدم مسجل دخول
- إذا يوجد مستخدم → الذهاب إلى Dashboard (مع loading حتى جلب البيانات)
- إذا لا يوجد → الذهاب إلى Login page
- **الحد الأدنى للوقت**: 10 ثوانٍ

---

### 2. Login Page (صفحة تسجيل الدخول)

**Layout:**
- **Header** يحتوي على مكونين:
  1. Language switcher (Arabic/English)
  2. Theme switcher (Dark/Light)
- **Form content** يحتوي على:
  1. Logo
  2. Title
  3. Email form field
  4. Password form field مع أيقونة إظهار/إخفاء كلمة المرور
  5. Checkbox "Remember me"
  6. Login button
  7. Forget password button → يفتح modal فيه (text، email field، send button)
- **Verse** للشمامسة

**Functionality:**
- إدخال email مع validations
- **Remember me checked** → يتذكر لمدة **شهر واحد**
- **Remember me غير محدد** → يتذكر لمدة **يوم واحد**
- عند الضغط على Login → loading component يغطي الشاشة كاملة مع overlay ونص "logging in"
- Forget password → يفتح modal مع email field و send button
- عند إرسال الإيميل → يرسل إيميل للإيميل الإداري مع template احترافي

---

### 3. Dashboard Page (لوحة التحكم)

**Layout:**
- **Header**: Logo، Search component، Notification component، Profile component
- **Main content**: Overview أو صفحات أخرى، Current status of school (studying، examining، إلخ)، يأخذ المساحة المتبقية
- **Nav menu** (text + icon): يأخذ العرض الكامل مع slides إذا المحتوى أكبر
  1. Overview
  2. Members
  3. Classes
  4. Events
  5. Years' Planning
  6. Missing students
  7. Calendar
  8. Reports
  9. Users
  10. Roles
  11. Settings
  12. Tools
  13. Exams
  14. Results
  15. Correcting Results

**Functionality:**
- Loading component عند تغير البيانات (عرض كامل مع ارتفاع كامل)
- Header و Nav menu fixed، المحتوى قابل للتمرير
- Search → يفتح تحته، الأعضاء تظهر في cards (image، name، phone)، الضغط يفتح modal بيانات العضو، زر "Add member" يفتح modal إضافة عضو

---

### 4. Overview (نظرة عامة)

**Layout - Blocks Section:**
- **Manage block** مع dropdown لاختيار البلوك المعروض
- **Blocks**:
  1. Number of Students (مع قسم للطلاب المؤهلين)
  2. Number of Users
  3. Number of families
  4. Number of classes
  5. New students this month (مع قسم للطلاب الجدد هذا العام)
  6. Students with birthdays today (مع قسم لأعياد الميلاد هذا الشهر)
  7. My Missing Students التي لم أعملها (مع قسم المنجزة)
  8. Number of events
- **Next events**: عنوان للأحداث في 30 يوم قادمة، زر "Show all"، أحداث مع اسم وزر check-in للحضور
- **Attendance in 30 days**: بلوكات بأحداث وعدد الحاضرين، مع زر check-in
- **First 10 students in degrees**
- **First 10 students in attendance** (مع اختيار اسم الحدث)

**Functionality:**
- البلوكات تظهر حسب role permissions

---

### 5. Members Page (صفحة الأعضاء)

**Layout:**
- زر Add member / Add members
- Search للبحث عن أعضاء
- **Filter component** مع فلاتر كثيرة:
  - Classes (in classes / doesn't in classes مع text field)
  - Address (city، area، street، property number)
  - Male/Female
  - Has image أو لا
  - Events (select events، didn't attend since days/date)
  - Missing students
  - Birthdate/Age (date range أو years range)
  - Created at / Updated at (date ranges)
  - Marital status (single، married، widow، addreser)
  - Phone (has/not، search by it)
  - Education/Work (type، place، qualifications، year of study، work، work place)
  - Deacon or not
  - Has notes أو لا
  - Absence of old mass/portion (number field)
  - Incomplete data select

**Action Header:**
1. Send message (email، WhatsApp)
2. Export
3. Button لتعديل البيانات المعروضة
4. Other actions:
   - Add to classes
   - Member's map
   - Add missing student
   - Edit data
   - Delete
   - Merge members
   - Show current grades for members
5. Table مع: Select، Name (image + name)، Email، Phone، Other phones
6. Pagination

**Functionality - Add Member Modal (بمراحل Timeline):**
1. **Image upload** في دائرة مع افتراضي للذكر/أنثى
2. **أسماء**: First، Second، Third، Fourth name (text fields)
3. **National ID**: Checkbox هل له رقم قومي؟ → إذا نعم: يظهر حقل رقم قومي (validation للمصري) ويعطل birthdate و gender (يستخرج منهما)، إذا لا: إدخال يدوي
4. **Address**: تابان (Address / Map) - Street، Distinctive features، City (auto من رقم قومي أو أسياف افتراضي)، Area (select من أعضاء)، Property number، Floor، Apartment
5. **Contact**: Mobile (11 رقم validation)، Telephone، Email
6. **Classes**: Multiple select
7. **Education**: Type، Qualifications، Place، Year of education (مع زر إضافة سنة)
8. **Work**: Work select، Place of work
9. **Father of confession**: Select مع زر إضافة، Deacon أو لا (إذا نعم: Rank، Date of ordination، Donating bishop)
10. **Marital status**: Select
11. **Behavior degree**: Number field، default 10
12. **Add to family**: اختيار دور العضو الحالي (father/mother/son/daughter)
13. **إذا الأب**: الأبناء يُضافون تلقائياً مع نفس العنوان/التليفون
14. **إضافة عضو للعائلة**: يفتح modal آخر، وعند الإضافة يضاف للعائلة

**Functionality أخرى:**
- **Add members**: حالتين - في الواجهة أو Excel template
- **Search**: بيانات حية في الجدول
- **Export**: Modal مع خيارات (excel، titles، names، Names Directory، qrs، qr card، Images، files)، أعمدة (all أو specific)، أسماء في عمود واحد أو منفصلة، مع العائلة أو لا
- **Actions للجميع (إذا لم يتم تحديد أعضاء)**:
  - Add to classes: modal مع multi-select classes
  - Delete from classes: modal مع multi-select
  - Members map: Google Maps مع markers وقائمة
  - Add missing student: modal مفصل (owner، members، method، time، reason، status، repeat، actions)
  - Edit data: modal مع اختيار الحقول للتعديل multi-select
  - Delete: warning modal
  - Merge members: بحث ودمج (بنفس email/nationality/phone) أو في عائلة واحدة
  - Show current grades: Result modal مع term selection، table مع grades، export
- **Filter**: multi-select مع تحديث متزامن للبيانات

---

### 6. Classes Page (صفحة الفصول)

**Layout:**
- Add class button
- Add multi classes
- Search by class name
- Action buttons: Transfer members، Export
- Table: Class name مع image، teachers/owners، عدد الطلاب، description، actions (add student، add multi students، send WhatsApp، send email، send notification، edit، delete)
- Pagination

**Functionality:**
- Add class: modal مع image upload (default)، name، description، select users (owners، controllers، teachers)
- Add multi classes: Excel أو في الواجهة
- Search: تحديث متزامن
- Transfer: modal مع transfer from (select class أو "don't in any class")، transfer to، إجراءات transfer/cancel
- Export: نفس خيارات members

---

### 7. Events Page (صفحة الفعاليات)

**Layout:**
- Add event button
- Add multi
- Calendar types
- Search by name
- From date / To date
- **Events cards**:
  - Calendar type color مع image
  - Event name
  - Repeated days أو event day name
  - From/to time
  - Repeat daily/weekly

**Functionality - Add Event Modal:**
1. Event title
2. Date
3. From time / To time
4. All day أو لا
5. Multi days أو لا (يغير date إلى from/to date)
6. Image & description (إذا checked: image upload + description مع default image)
7. **Calendar type**: اختر مع زر إضافة type جديد (modal: name، color من palette، saved types مع edit/delete)
8. **Attendance**: all / classes / no one
9. **Show** يتغير حسب attendance:
   - All = users مع accounts أو members أو public
   - Classes = خطوات اختيار classes
   - No one = نفس attendance all
10. **Repeat**: نفس modal missing student
11. **Location**: name أو Google Maps مع search
12. **Residents**: من يستطيع التعديل (إذا checked: اختر users، إذا لا: admin فقط)
13. Save / Cancel

**Event Card Click:**
- Title، Actions (reports، members in event، edit، copy، enter attendance، delete)
- From/to date مع search
- Default event days في الشهر الحالي مع data
- وصف مع image
- Click title → modal مع (image، name، date، description، reports، عدد الحاضرين، attend button)
- **Attend**: لا يظهر حسب role permission
- **Attend Modal**: Search (name/mobile)، Add member، Export (present/absent، classes)، Filter (class/gender)، QR scan، Kiosk Mode، 3 tabs (absents/attends/all)، Filter by first letter، Data (image، name، mobile، last attended، time، attended by، attend button)

---

### 8. Missing Student (الطلاب المتغيبون)

**Layout:**
- Add new
- Reports
- Search (name/mobile)
- Filter (date، missing type، status، reason، owner، classes)
- Export Excel
- Columns مع اختيار التاريخ
- **Data table**: Image، name، owner، date/time، date of status done، missing reason، type، status، toggle button لل status، actions (read، edit، delete)

---

---

## الجزء الثاني: مخطط التخطيط الرئيسي الكامل (Master Planning Prompt)

> **ملاحظة**: ملف .docx يحتوي أيضاً على نسخة كاملة من مخطط التخطيط الرئيسي (11 مرحلة) مطابق لما في رسالة البدء. راجع رسالة البدء للتفاصيل الكاملة.

---

## ملخص الاختلافات المهمة عن رسالة البدء

| النقطة | في رسالة البدء | في ملف .docx |
|---------|---------------|--------------|
| **Backend** | NestJS مؤكد، لا Next.js Server Actions | يذكر "Use action servers in backend" كتوصية |
| **Controller Details** | قائمة modules عامة | **تفاصيل دقيقة جداً** للصفحات: Splash، Login، Dashboard، Overview، Members، Classes، Events، Missing Students |
| **UI Details** | عامة | **تفاصيل دقيقة**: Modals vs Sheets، Remember me timing، National ID validation، Timeline stages للـ Add Member، Kiosk Mode، QR Scan |
| **Export Options** | عامة | **خيارات محددة**: excel، titles، names، Names Directory، qrs، qr card، Images، files |
| **Family Management** | مذكور كmodule | **تفاصيل دقيقة**: Auto-add children عند اختيار Father، نفس العنوان/التليفون |
| **Calendar Types** | غير مذكور | **مفصل**: Calendar types مع colors، إضافة types جديدة |
| **Attendance** | مذكور | **Kiosk Mode، QR Scan، 3 tabs** |
| **Missing Students** | مذكور | **Repeat patterns، multi-user assignment، status workflow** |

---

## نقاط تحتاج قرار/توضيح

### 1. "Action Servers" في Backend
الملف يذكر: *"Use action servers in backend"* - لكنك أكدت **NestJS** كـ backend. هل هذا يعني:
- NestJS مع نمط "Action Servers" (Server Actions pattern)؟
- أم أن التوصية في .docx قديمة ونلتزم بقرارك: **NestJS REST API**؟

### 2. التطبيقات الثلاثة الأخرى
الملف يذكر أسماءها فقط بدون تفاصيل:
- **Deacons' Website** - "for main content"
- **Presentation Website for Liturgy** - محسنة للشاشات الكبيرة
- **Synaxarion Website** - لا تفاصيل

### 3. Splash Screen - 10 ثوانٍ حد أدنى
هذا **وقت طويل جداً** لـ loading. هل هذا مقصود؟ أم نستخدم skeleton loading مع timeout أقل؟

### 4. Remember Me Duration
- Checked: 30 يوماً
- Unchecked: يوم واحد
- هل نستخدم Access Token قصير (15-30 دقيقة) + Refresh Token طويل (30 يوم/يوم)؟

### 5. National ID Validation
"Egyptian nationality number validation" - نحتاج خوارزمية التحقق من الرقم القومي المصري.

### 6. Kiosk Mode & QR Scan
للحضور - يحتاج كاميرا/قارئ QR. هل هذا للـ web أم تطبيق منفصل؟

---

*تم استخراج هذا المحتوى من ملف .docx الأصلي بتاريخ 2026-11-26*
