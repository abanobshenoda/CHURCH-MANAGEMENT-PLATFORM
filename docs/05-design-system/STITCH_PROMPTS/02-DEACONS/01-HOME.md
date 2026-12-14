# Stitch Prompt: Deacons Website - Home Page

## CONTEXT
- **Application**: Deacons Website (Public CMS)
- **Screen**: Home Page (الصفحة الرئيسية)
- **Route**: `/`
- **User Role**: Public (Unauthenticated) + Authenticated (للـ CMS)
- **Parent Screen**: Entry Point
- **Child Screens**: جميع الصفحات عبر Navigation

## FUNCTIONALITY
- **Primary Purpose**: الواجهة العامة لموقع الشمامسة، ترحيب، تنقل، محتوى مميز
- **Key Actions**: 
  - Hero Section مع CTA
  - Featured Content (News، Events، Services)
  - Quick Links للأقسام الرئيسية
  - Liturgical Season Display
  - Feast/Fast of Day
  - Navigation إلى Pages، News، Events، Media، Calendar

## LAYOUT STRUCTURE
- **Layout**: PublicLayout (Header + Main + Footer، لا Sidebar ثابت)
- **Header**: Logo، Navigation (Pages، News، Events، Media، Calendar، Search، Language، Theme)، Auth Buttons (Login/Register إذا غير مسجل، Profile إذا مسجل)
- **Hero**: Background Image/Video، Title، Subtitle، CTA Button، Liturgical Season Badge
- **Sections** (Grid/List):
  - Featured News (Latest 3)
  - Upcoming Events (Next 5)
  - Services/Ministries (Cards Grid)
  - Feast/Fast of Day (Card مميز)
  - Saint of Day (Card)
- **Footer**: Church Info، Links، Social Media، Copyright، Liturgical Calendar Mini

## RESPONSIVE BEHAVIOR
- **Mobile**: Hero Stacked، Sections Stacked، Navigation = Hamburger → Sheet، Footer Stacked
- **Tablet**: Hero Side-by-side، 2-col Grids
- **Desktop**: Hero مع Content Side-by-side، Multi-col Grids، Full Navigation
- **Large**: Max-width Container (1400px)

## RTL/LTR SPECIFICS
- **RTL (Default)**: Hero Content يمين، Navigation يمين، Footer يمين
- **LTR**: معكوس

## THEME VARIATIONS
- **Light/Dark**: Standard
- **High Contrast**: متاح
- **Liturgical Seasons**: 
  - Hero Background/Border بلون الموسم
  - Season Badge بارز
  - Feast/Fast of Day destacados
  - Saint of Day destacado

## ACCESSIBILITY
- Semantic HTML (Header، Main، Footer، Sections، Articles)
- Alt Text للصور
- Focus Visible
- Skip Link
- ARIA على Interactive Elements

## INTERACTIONS & ANIMATIONS
- Hero: Parallax Scroll (اختياري)، Fade-in Stagger
- Cards: Hover Elevation
- Navigation: Dropdown Fade-in
- Infinite Scroll على News/Events لو Long List

## COMPONENTS TO REUSE
- `PublicLayout`، `Header`، `Footer`، `Hero`، `NewsCard`، `EventCard`، `ServiceCard`، `FeastFastCard`، `SaintCard`، `LiturgicalIndicator`، `Navigation`، `LanguageSwitcher`، `ThemeSwitcher`، `SearchModal`

## STITCH PROMPT FOR GENERATION
```
Create Home Page for Deacons Public Website.

LAYOUT:
- PublicLayout: Header (Fixed، h-16، bg-primary/90 backdrop-blur، border-b border-primary/20) + Main + Footer
- Header: Logo (h-10) + Navigation (Flex Gap-6، Label-md) + Right Actions (Search، Language، Theme، Auth)
  * Navigation Links: الرئيسية، من نحن، الخدمات، الأخبار، الفعاليات، المعرض، التقويم، تواصل
  * Mobile: Hamburger → Sheet (Full Height، Navigation Links، Auth Buttons)

HERO SECTION (Relative، Min-h-[60vh]، Flex Items-center):
- Background: Image/Video (Cover، Object-cover) مع Overlay Gradient (bg-primary/60 → transparent)
- Content (Container، Max-w-3xl، RTL: Right، LTR: Left):
  * LiturgicalBadge: Season Badge (Size=lg، Variant=banner، ShowDateRange)
  * Title: Display-lg، Text-inverse، Font-arabic-heading، "مرحباً بكم في موقع الشمامسة"
  * Subtitle: Body-lg، Text-inverse/90، "نظام متكامل لإدارة شؤون الشمامسة والخدمات الكنسية"
  * CTA Group: Flex Gap-3
    - Button Primary LG: "استكشف الخدمات" + ArrowRight → /services
    - Button Ghost LG (bg-inverse/20، text-inverse، border-inverse/30): "الأخبار والفعاليات" → /news
- Scroll Indicator: Bottom-center، Bounce Animation، ChevronDown

FEATURED SECTIONS (Container، Space-y-16، py-16 lg:py-24):
1. Latest News (Space-y-8):
   - Header: Flex Justify-between Items-center
     * Title: "أحدث الأخبار" - Heading-lg
     * View All: Ghost "عرض الكل" → /news
   - Grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 Gap-6
   - NewsCard (3 Latest):
     * Image: Aspect-video، Object-cover، Rounded-lg
     * Badge: Category (Primary)
     * Title: Heading-sm، Line-clamp-2
     * Excerpt: Text-sm Text-tertiary، Line-clamp-3
     * Meta: Flex Gap-4 Label-xs Text-tertiary (Date، Author)
     * Read More: Ghost-sm "اقرأ المزيد" + ArrowRight

2. Upcoming Events (Space-y-8):
   - Header: "الفعاليات القادمة" + View All → /events
   - List: Flex-col Gap-4 (Max 5)
   - EventCard (Compact List Variant):
     * Flex Items-center Gap-4، P-4، bg-secondary، Border، Rounded-xl، Hover:bg-tertiary
     * Date Badge: الصق (Day/Month)، bg-primary، Text-inverse، Rounded-lg، P-2، Text-center، Min-w-[60px]
       - Day: Display-xs Font-bold
       - Month: Label-xs Uppercase
     * Content: Flex-1
       - Title: Heading-sm
       - Meta: Flex Gap-4 Label-xs Text-tertiary (Time، Location، CalendarType Dot)
     * Action: Button Ghost-sm "تفاصيل" → /events/[id]

3. Services/Ministries (Space-y-8):
   - Title: "خدماتنا" 
   - Grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 Gap-6
   - ServiceCard (6-8 Services):
     * Icon Circle: w-16 h-16 Rounded-full bg-primary-light، Icon Primary، Size=xl
     * Title: Heading-sm
     * Description: Text-sm Text-tertiary Line-clamp-2
     * Link: Ghost-sm "اعرف أكثر" → /services/[slug]

4. Liturgical Highlights (Grid 2 cols Gap-6):
   - FeastFastCard (إذا Feast/Fast اليوم):
     * bg-gradient (Season Colors)، Rounded-xl، P-6، Text-inverse
     * Icon: Large (48px)، Feast/Fast Icon
     * Title: "عيد/صوم اليوم" - Heading-md
     * Name: Display-sm
     * Description: Text-base Line-clamp-3
     * Readings Link: Ghost "القراءات" + BookOpenIcon
   - SaintCard (Saint of Day):
     * Similar Structure، Saint Icon، Biography Excerpt

FOOTER (bg-inverse، Text-inverse، py-12 lg:py-16):
- Grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 Gap-8
  * Column 1: Church Info
    - Logo، Name، Address، Phone، Email
    - Social Icons: Flex Gap-3 (Facebook، YouTube، Telegram، Instagram)
  * Column 2: Quick Links
    - Navigation Links (Grouped)
  * Column 3: Services
    - Services Links
  * Column 4: Liturgical Mini Calendar
    - Current Month Grid (Small، 7 cols، Current Day Highlight)
    - Feast/Fast Indicators (Small Dots)
- Bottom Bar: Border-t Border-inverse/20، Py-4، Flex Justify-between Items-center
  * Copyright: "© 2026 كنيسة [Name]. جميع الحقوق محفوظة."
  * Links: Privacy، Terms، Accessibility

RESPONSIVE:
- Mobile: Hero Stacked (Text Center)، Sections Stacked، Grid 1-col، Navigation Sheet
- Tablet: Hero Side-by-side، Grid 2-cols
- Desktop: Hero Content Left/Right، Grid 3-4 cols
- Large: Container max-w-[1400px]

THEMES:
- Light/Dark/High Contrast: Global Design System
- Liturgical Season Overlay:
  * Hero: Background Image مع Season Color Overlay
  * Season Badge: Prominent
  * Feast/Fast Card: destacados
  * Saint Card: destacados
  * Navigation: Season Accent على Active Link

RTL/LTR:
- dir="rtl" Default
- Hero Content: RTL = Right، LTR = Left
- Navigation: RTL = Right Side
- Footer: RTL Flow

ANIMATIONS:
- Hero Entry: Stagger (Badge → Title → Subtitle → CTA) 100ms each
- Cards: Stagger على Scroll (Intersection Observer)
- Navigation Dropdown: Fade-in 150ms
- Parallax على Hero Background (اختياري، respects reduced-motion)

ACCESSIBILITY:
- Semantic: <header>، <main>، <section>، <article>، <footer>
- Skip Link to Main
- Alt Text على جميع الصور
- ARIA Labels على Interactive Elements
- Focus Visible
- Color Contrast WCAG AA
```