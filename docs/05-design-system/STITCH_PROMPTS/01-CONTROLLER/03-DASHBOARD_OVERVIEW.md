# Stitch Prompt: Controller - Dashboard Overview

## CONTEXT
- **Application**: Controller (School Management)
- **Screen**: Dashboard / Overview (لوحة التحكم / نظرة عامة)
- **Route**: `/dashboard` (Default بعد Login)
- **User Role**: جميع الأدوار المسجلة (Permissions-based Blocks)
- **Parent Screen**: Login / Splash
- **Child Screens**: جميع أقسام النظام عبر Nav Menu

## FUNCTIONALITY
- **Primary Purpose**: نظرة شاملة على حالة المدرسة، إحصائيات سريعة، إجراءات فورية
- **Key Actions**: 
  - عرض Blocks إحصائية (8 كتل قابلة للاختيار)
  - الأحداث القادمة (30 يوم) مع Check-in
  - حضور 30 يوم مع Check-in
  - أعلى 10 في الدرجات والحضور
  - بحث شامل في الأعضاء (Global Search)
  - الانتقال السريع للأقسام
- **Data Displayed**: 
  - Header: Logo، Global Search، Notifications، Profile Menu
  - Nav Menu: 15 عنصر مع Icons
  - Blocks: 8 إحصائيات مع Dropdown للاختيار
  - Next Events: Cards مع Check-in Button
  - Attendance 30 Days: Blocks لكل حدث
  - Top 10: Tables/Lists
- **States**: Loading Skeleton، Empty States، Error States

## LAYOUT STRUCTURE
- **Layout**: AppLayout مع Header ثابت + Sidebar ثابت + Main Content قابل للتمرير
- **Header (Fixed Top, Z-Index 40)**:
  - Logo (40px)
  - Global Search (Expandable، 320px max، Results Dropdown)
  - Notifications Bell (Badge Count، Dropdown)
  - Profile Menu (Avatar، Name، Role، Links: Profile، Settings، Logout)
- **Nav Menu (Fixed Left, Z-Index 30, Width 280px / Collapsed 64px)**:
  - 15 Items مع Icons: Overview، Members، Classes، Events، Years' Planning، Missing Students، Calendar، Reports، Users، Roles، Settings، Tools، Exams، Results، Correcting Results
  - Active State مؤشر، Hover Tooltip عند Collapsed
  - Scroll إذا المحتوى أطول
- **Main Content (Scrollable, Padding 24px/32px)**:
  - **Top Bar**: Page Title "نظرة عامة" + Breadcrumbs
  - **Block Selector**: Dropdown "اختر البلوك" (8 خيارات)
  - **Statistics Blocks Row**: Grid (1/2/3/4/5 cols responsive) - 8 Cards
  - **Next Events Section**: Title + "Show All" + Event Cards (Horizontal Scroll أو Grid)
  - **Attendance 30 Days**: Title + Event Blocks مع Counts + Check-in
  - **Top 10 Sections**: Two Columns (Degrees / Attendance مع Event Selector)

## RESPONSIVE BEHAVIOR
- **Mobile (< 768px)**: 
  - Header: Logo + Hamburger + Search Icon + Notifications + Profile
  - Sidebar: Sheet من اليسار (Full Height)
  - Blocks: 1 Column Grid
  - Next Events: Horizontal Scroll Cards
  - Top 10: Stacked، Tabs للتبديل
  - Search: Modal/Sheet عند الضغط
- **Tablet (768-1024px)**:
  - Sidebar: Collapsible (Icon-only 64px / Expanded 280px)
  - Blocks: 2-3 Columns
  - Next Events: 2-3 Columns Grid
- **Desktop (1024-1536px)**:
  - Sidebar: Permanent Expanded (280px)
  - Blocks: 4 Columns
  - Next Events: 3-4 Columns
- **Large/Projector (> 1920px)**:
  - Blocks: 5-6 Columns
  - محتوى أوسع

## RTL/LTR SPECIFICS
- **RTL (Default)**:
  - Header: Logo يمين، Search وسط، Notifications/Profile يسار
  - Sidebar: يمين الشاشة
  - Main Content: Margin-right للـ Sidebar
  - Nav Items: Icon يمين، Text يسار
  - Blocks Grid: RTL Flow
  - Event Cards: RTL Flow
- **LTR**: معكوس

## THEME VARIATIONS
- **Light Mode**: Standard
- **Dark Mode**: Standard
- **High Contrast**: Borders سميكة، Focus Rings 3px، Text عالي التباين
- **Liturgical Seasons**: 
  - Block Cards: Border-left 4px بلون الموسم
  - Next Events: Season Badge على الأحداث الليتورجية
  - Header: Subtle Season Accent

## ACCESSIBILITY
- **ARIA**: 
  - Header: `role="banner"`، Search: `role="search"`، `aria-expanded` على Dropdowns
  - Nav: `role="navigation"`، `aria-label="التنقل الرئيسي"`، `aria-current="page"` على Active
  - Blocks: `role="region"`، `aria-labelledby` لكل Block
  - Global Search Results: `role="listbox"`، `aria-activedescendant`
- **Keyboard**: 
  - Tab Order: Header → Nav → Main Content
  - Arrow Keys في Nav Menu، Search Results
  - Escape يغلق Dropdowns/Sheets
  - Skip Link إلى Main Content
- **Screen Reader**: 
  - Block Values: يقرأ الرقم + الوصف
  - Notifications: `aria-live="polite"` على Badge
  - Search Results: يعلن عدد النتائج

## INTERACTIONS & ANIMATIONS
- **Entry**: Page Fade-in (200ms) + Blocks Stagger (50ms each)
- **Nav Menu**: 
  - Collapse/Expand: Width Transition (200ms ease-in-out)
  - Hover Tooltip: Fade-in (100ms)
  - Active Indicator: Slide (150ms)
- **Global Search**: 
  - Focus: Width Expand (200ms) → Results Dropdown Fade-in
  - Typing: Debounced 300ms → Results Update
  - Click Result: Navigate + Close
- **Blocks**: 
  - Hover: Elevation 1→2، Border Color Change
  - Dropdown Select: Smooth Transition
- **Event Cards**: 
  - Hover: Elevation + Shadow
  - Check-in Click: Button Loading → Success Toast
- **Top 10**: 
  - Event Selector Change: Content Cross-fade (150ms)
- **Notifications Dropdown**: Slide-down + Fade (150ms)

## DESIGN REFERENCES
- **Inspiration**: Vercel Dashboard، Linear، Notion Dashboard
- **Brand**: Professional، Clean، Data-dense لكن مقروء
- **Mood**: منتج، مسيطر، هادئ

## COMPONENTS TO REUSE
- `AppLayout`، `DashboardLayout`
- `Header` مع `GlobalSearch`، `Notifications`، `ProfileMenu`
- `Sidebar` مع `NavMenu`
- `StatCard` (8 variants)
- `EventCard` (Compact variant für Next Events)
- `AttendanceBlock` (für Attendance 30 Days)
- `Top10List` (Degrees / Attendance)
- `DataTable` (إذا جداول)
- `Dropdown`، `Tooltip`، `Avatar`، `Badge`، `Button`
- `ThemeProvider`، `RTLProvider`، `LiturgicalThemeProvider`

## STITCH PROMPT FOR GENERATION
```
Create a comprehensive Dashboard Overview for a Church School Management System (Controller app).

LAYOUT:
- AppLayout: Header (fixed, h-16, z-40, bg-secondary, border-b border-primary) + Sidebar (fixed, w-72 / collapsed w-16, h-full, z-30, bg-secondary, border-r border-primary) + Main (flex-1, overflow-y-auto, p-6 lg:p-8, ml-72 lg:ml-72)
- RTL: Sidebar right, main margin-right

HEADER (Flex items-center justify-between h-full px-4):
- Left (RTL: Right): Logo (h-10, brand-primary)
- Center: GlobalSearch (max-w-80, expands to w-96 on focus)
  * Input: placeholder="البحث في الأعضاء...", leftIcon=SearchIcon, rightIcon=XIcon (when value)
  * Results Dropdown: absolute top-full left-0 right-0 (RTL: right-0), bg-primary, border, shadow-elevation-4, max-h-96 overflow-y-auto
  * Result Item: Avatar + Name + Phone + Class Badge, hover:bg-tertiary, click → Member Modal
  * Empty: "لا توجد نتائج" + "إضافة عضو جديد" Button
- Right (RTL: Left): Flex items-center gap-2
  * Notifications: Relative
    - Button: Ghost, size=icon, BellIcon, Badge (count, error-bg, top-1 right-1)
    - Dropdown: w-80, absolute top-full right-0, bg-primary, border, shadow-elevation-4
    - Header: "الإشعارات" + "Mark All Read"
    - List: max-h-64 overflow-y-auto, Item: Icon + Title + Time + Unread Dot
    - Empty: "لا توجد إشعارات"
    - Footer: "View All" Link
  * ProfileMenu: Relative
    - Button: Flex items-center gap-2, Ghost, Avatar (sm, image/fallback), Name + ChevronDown
    - Dropdown: w-48, absolute top-full right-0, bg-primary, border, shadow-elevation-4
    - Items: Profile، Settings، Role Badge، Divider، Logout (destructive)

SIDEBAR (Flex flex-col h-full):
- Nav Menu (Flex-1, overflow-y-auto, p-4):
  - Nav Items (15): Flex items-center gap-3, px-3 py-2.5, rounded-lg, text-secondary, hover:bg-tertiary hover:text-primary, active:bg-primary-light active:text-primary active:font-medium
  - Icon: size=lg (24px), flex-shrink-0
  - Text: label-md
  - Collapsed: Icon only, Tooltip on hover (label-md, bg-inverse, text-primary, rounded-md, shadow-elevation-3)
  - Items: Overview، Members، Classes، Events، Years' Planning، Missing Students، Calendar، Reports، Users، Roles، Settings، Tools، Exams، Results، Correcting Results

MAIN CONTENT (Space-y-8):
1. Page Header: Flex items-center justify-between flex-wrap gap-4
   - Title: "نظرة عامة" - display-md
   - BlockSelector: Select (w-64), Label "اختر البلوك", Options: 8 blocks

2. Statistics Blocks Grid (Grid gap-4 lg:gap-6):
   - Grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6
   - StatCard (8 cards): bg-secondary, border border-primary, rounded-xl, p-5, hover:shadow-elevation-2 hover:border-secondary transition-all
     * Header: Flex items-center justify-between
       - Label: label-md, text-secondary
       - Dropdown: ChevronDown, ghost-xs, opens BlockSelector
     * Value: display-sm, font-bold, text-primary
     * Trend (Optional): Flex items-center gap-1, label-xs, positive=success negative=error
     * Icon (Optional): w-12 h-12, rounded-lg, bg-primary-light, color-primary, centered Icon
   - Blocks:
     1. Students: Value=1,234, Sub="المؤهلين: 980", Icon=Users
     2. Users: Value=45, Icon=UserCog
     3. Families: Value=320, Icon=Users2
     4. Classes: Value=18, Icon=GraduationCap
     5. New This Month: Value=23, Sub="هذا العام: 156", Icon=UserPlus
     6. Birthdays Today: Value=3, Sub="هذا الشهر: 12", Icon=Cake
     7. My Missing: Value=5, Sub="Done: 12", Icon=AlertCircle
     8. Events: Value=8, Icon=Calendar

3. Next Events Section (Space-y-4):
   - Header: Flex items-center justify-between
     * Title: "الأحداث القادمة (30 يوم)" - heading-md
     * Show All: Button ghost-sm "عرض الكل" → Events Page
   - Events Container: Flex gap-4 overflow-x-auto pb-4 (scrollbar styled)
   - EventCard (Compact, min-w-[280px], flex-shrink-0):
     * bg-secondary, border border-primary, rounded-lg, p-4, hover:shadow-elevation-1
     * Top: Flex items-start justify-between
       - CalendarType Badge: Dot (12px, calendarType.color) + Name (label-sm)
       - Date: label-xs, text-tertiary
     * Title: heading-sm, text-primary, truncate
     * Meta: Flex items-center gap-4, label-xs, text-tertiary
       - Time: ClockIcon + "09:00 - 11:00"
       - Repeat: RotateCcwIcon + "أسبوعي"
     * Check-in Button: Primary, size=sm, full-width, "تسجيل حضور" + CheckIcon
       - Loading: Spinner
       - Disabled if no permission

4. Attendance 30 Days (Space-y-4):
   - Title: "حضور 30 يوم" - heading-md
   - Grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4
   - AttendanceBlock (per Event):
     * bg-secondary, border border-primary, rounded-lg, p-4
     * Header: Flex items-center justify-between
       - Event Title: label-md, text-primary, truncate
       - CalendarType Dot (8px)
     * Stat: Flex items-baseline gap-1
       - Present Count: display-sm, font-bold, success
       - "/": text-tertiary
       - Total: display-sm, font-bold, text-secondary
     * Progress Bar: h-2, bg-tertiary, rounded-full, overflow-hidden
       - Fill: h-full, bg-success, width=percentage
     * Check-in Button: Ghost-sm, full-width, "تسجيل حضور" + CheckIcon

5. Top 10 Sections (Grid lg:grid-cols-2 gap-6):
   - Left: Top 10 Degrees
     * Title: "أعلى 10 في الدرجات" - heading-md
     * List: Space-y-2
     * Item: Flex items-center justify-between, p-3, bg-secondary, border border-primary, rounded-lg
       - Rank: w-8, text-center, font-bold, text-tertiary (1-10)
       - Member: Flex items-center gap-3
         * Avatar (sm, image/fallback)
         - Name: label-md, text-primary
         - Class Badge: badge-sm, secondary
       - Average: display-sm, font-bold, success
   - Right: Top 10 Attendance
     * Title: "أعلى 10 في الحضور" - heading-md
     * EventSelector: Select (w-52), Label "الحدث", Options: Events
     * List: Same structure, Attendance% instead of Average

RESPONSIVE:
- Mobile (< 768px):
  * Header: Logo + Hamburger + Search(Icon) + Notifications + Profile
  * Sidebar: Sheet (left, w-full, h-full)
  * Blocks Grid: 1 col
  * Next Events: Horizontal Scroll (snap-x)
  * Top 10: Stacked, Tabs للتبديل (Degrees / Attendance)
  * Search: Modal/Sheet
- Tablet (768-1024px):
  * Sidebar: Collapsible (Icon-only 64px / Expanded 280px)
  * Blocks: 2-3 cols
  * Next Events: 2-3 cols Grid
- Desktop (1024-1536px):
  * Sidebar: Permanent (280px)
  * Blocks: 4 cols
  * Next Events: 3-4 cols
- Large/Projector (> 1920px):
  * Blocks: 5-6 cols
  * Container: max-w-[1600px]

THEMES:
- Light/Dark/High Contrast: Global Design System
- Liturgical Season: 
  * StatCards: border-l-4 (RTL: border-r-4) with var(--brand-primary) seasonal
  * EventCards: Season Badge on Liturgical Events
  * Header: Subtle brand-primary glow on Logo

RTL/LTR:
- dir="rtl" default
- Header: Logo right, Search center, Notifications/Profile left
- Sidebar: Right side, main margin-right
- Nav Items: Icon right, Text left
- All Grids/Flex: RTL Flow (auto with logical properties)
- Select/Inputs: dir="ltr" for numbers/emails

ANIMATIONS:
- Page Entry: .animate-fade-in (200ms) + Blocks .animate-slide-up stagger (50ms each)
- Sidebar Collapse: Width .transition-normal (200ms ease-in-out)
- Nav Active Indicator: Slide .transition-fast (150ms)
- Global Search: Width Expand .transition-normal + Dropdown Fade-in (150ms)
- StatCard Hover: Elevation + Border Color .transition-fast
- EventCard Hover: Elevation + Shadow .transition-fast
- Check-in Button: Loading Spinner .animate-spin
- Top 10 Tab/Select Change: Cross-fade .transition-fast (150ms)
- Notifications Dropdown: Slide-down + Fade (150ms)

ACCESSIBILITY:
- Skip Link to Main
- Header: role=banner, Search: role=search aria-expanded
- Nav: role=navigation aria-label="التنقل الرئيسي" aria-current=page
- StatCards: role=region aria-labelledby
- Global Search Results: role=listbox aria-activedescendant
- Notifications Badge: aria-live=polite
- Focus Order: Header → Nav → Main → Blocks → Sections
- Keyboard: Arrows in Nav/Search Results, Escape closes Dropdowns
- Screen Reader: Announces Block Values, Notification Count, Search Results Count
```

## QUALITY CHECKLIST
- [ ] جميع 8 Blocks تظهر مع البيانات الصحيحة
- [ ] Block Selector Dropdown يعمل
- [ ] Next Events Horizontal Scroll على Mobile
- [ ] Attendance 30 Days Grid متجاوب
- [ ] Top 10 Attendance Event Selector يعمل
- [ ] Global Search Results Dropdown يظهر/يخفي بشكل صحيح
- [ ] Notifications Dropdown مع Unread Dots
- [ ] Profile Menu مع Links صحيحة
- [ ] Sidebar Collapse/Expand سلس
- [ ] RTL/LTR صحيح في جميع المكونات
- [ ] جميع الثيمات (Light/Dark/High Contrast/Seasonal) تعمل
- [ ] Focus Order منطقي
- [ ] لا Horizontal Scroll غير مقصود
- [ ] Touch Targets ≥ 44px
- [ ] Loading States للعناصر الديناميكية