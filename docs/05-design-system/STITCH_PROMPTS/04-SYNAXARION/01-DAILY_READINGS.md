# Stitch Prompt: Synaxarion - Daily Readings

## CONTEXT
- **Application**: Synaxarion Website
- **Screen**: Daily Readings (القراءات اليومية)
- **Route**: `/` (Home)، `/readings/[copticDate]` (Specific Date)
- **User Role**: Public (جميع الزوار)

## FUNCTIONALITY
- **Primary Purpose**: عرض قراءات اليوم (القداس، السينكسار، الأعياد، الصوم، القديس)
- **Key Actions**: 
  - عرض قراءة اليوم تلقائياً
  - التنقل بين الأيام (Previous/Next/Today)
  - تحويل التاريخ (قبطي ↔ ميلادي ↔ هجري)
  - مشاركة، طباعة، حفظ للقراءة لاحقاً
  - تغيير اللغة (Coptic/Arabic/English)
  - Font Scale، High Contrast

## LAYOUT STRUCTURE
- **Layout**: PublicLayout (Header + Main + Footer)
- **Header**: Logo، Navigation (Today، Calendar، Search، Saints، Feasts، Fasts، Settings)، Language/Theme/Font Scale
- **Main**: Daily Reading Card (Hero) + Sections
- **Footer**: Church Info، Links، Liturgical Mini Calendar

## STITCH PROMPT FOR GENERATION
```
Create Daily Readings page for Synaxarion Website.

LAYOUT:
- PublicLayout + Main (Container، py-8 lg:py-12)
- Header: Logo + Nav (Today، Calendar، Search، Saints، Feasts، Fasts) + Right (Language، Theme، FontScale، HighContrast)

DAILY READING HERO (mb-12):
- Card: bg-secondary، border border-primary، rounded-2xl، p-8 lg:p-12، relative، overflow-hidden
- Background: Liturgical Season Pattern (Subtle، opacity-5)
- Top: Flex Justify-between Items-start
  * Left: LiturgicalIndicator (Variant=full، ShowDateRange، ShowFeastFast)
  * Right: Date Navigator: Button Ghost "السابق" + ChevronLeft، Date Picker (Coptic/Gregorian/Hijri)، Button Ghost "التالي" + ChevronRight، Button Primary "اليوم"
- Center: 
  * Coptic Date: Display-lg، Font-arabic-heading، Text-primary، "29 طوبة 1742 ش"
  * Gregorian Date: Label-md، Text-tertiary، "الخميس، 29 يناير 2026"
  * Hijri Date: Label-sm، Text-tertiary/70، "10 رجب 1447"
- Bottom: Feast/Fast Badges (Flex Gap-2، Wrap)
  * Feast: Badge (Success، "عيد الظهور الإلهي") مع Icon
  * Fast: Badge (Warning، "صوم الرسل") مع Icon
  * Season: Badge (Primary، "زمن الظهور") مع Icon

READINGS SECTIONS (Space-y-8):
1. MASS READINGS (القداس الإلهي) - Grid 2 cols lg:grid-cols-4 Gap-6:
   * Cards (bg-tertiary/50، rounded-xl، p-6، border border-primary/20):
     - Header: Flex Items-center Gap-2
       - Icon: BookOpen/PrayingHands/Scroll (Size=lg، Color=Primary)
       - Title: Label-lg، "البولس" / "الكاثوليكون" / "الإبركسيس" / "الإنجيل"
     * Reference: Label-sm، Text-primary، "رو 12: 1-8" (Click → Tooltip/Modal مع النص الكامل)
     * Preview: Text-sm، Text-secondary، Line-clamp-3 (أول سطور)
     * Action: Button Ghost-sm "قراءة" + ArrowRight → Modal/Page كاملة

2. SYNAXARION (السنكسار) - Card Full Width:
   - Header: "السنكسار - تذكار القديسين" + Feast/Fast Badges
   - Content: Prose (RichText من قاعدة البيانات)
     * Saint Name: Bold، Large
     * Biography: Paragraphs
     * Miracles: إذا متاح
     * Hymns: إذا متاح
   - Actions: Share، Print، Save، Font Scale

3. FEAST/FAST DETAILS (إذا Feast أو Fast اليوم) - Card:
   - Title: "عيد/صوم اليوم" + Icon
   - Description: Text
   - Readings: Links للقراءات الخاصة
   - Hymns: Links للألحان
   - Rules: إذا Fast (قواعد الصوم)

4. SAINT OF THE DAY (إذا Saint اليوم) - Card:
   - Avatar/Image: Large (128px)، Rounded-xl
   - Name: Heading-lg
   - Title: Label-md (الشهيد، المعترف، البابا، إلخ)
   - Biography: Prose
   - Miracles: إذا متاح
   - Commemorations: Other Saints نفس اليوم

NAVIGATION FOOTER (Fixed Bottom على Mobile، Sticky على Desktop):
- Flex Justify-between Items-center Gap-4، p-4، bg-secondary، border-t border-primary، rounded-t-xl
- Previous Day: Button Ghost "السابق" + ChevronLeft
- Date Picker: Compact (Coptic/Gregorian/Hijri Tabs)
- Next Day: Button Ghost "التالي" + ChevronRight
- Today: Button Primary "اليوم"

SIDEBAR (Desktop، Collapsible w-72):
- Quick Links: Calendar، Saints A-Z، Feasts، Fasts، Coptic Converter، Settings
- Liturgical Calendar Mini: Current Month Grid، Feast/Fast Dots
- Font Scale Slider، High Contrast Toggle، Language Selector

RESPONSIVE:
- Mobile: Hero Stacked، Sections Stacked، Navigation Footer Fixed Bottom، Sidebar = Sheet
- Tablet: Hero Side-by-side، Grid 2-cols
- Desktop: Hero Centered، Grid 4-cols، Sidebar Permanent
- Large: Max-width Container

THEMES:
- Light/Dark/High Contrast: Global Design System
- Liturgical Season: 
  * Hero Background Pattern بلون الموسم
  * Season Badge بارز
  * Feast/Fast Cards: Border-l-4 بلون الموسم
  * Navigation: Season Accent

RTL/LTR:
- dir="rtl" Default
- Hero: RTL = Right Align
- Navigation: RTL Flow
- Date Navigator: Previous Right، Next Left

ANIMATIONS:
- Hero Entry: Stagger (Date → Coptic Date → Feast Badges)
- Cards: Stagger على Scroll
- Date Navigation: Slide Transition (Previous=Slide Right، Next=Slide Left)
- Modal/Popover: Fade-in + Scale

ACCESSIBILITY:
- Semantic: <main>، <section>، <article>، <time datetime>
- ARIA: Live Region للـ Date Changes
- Keyboard: Arrow Keys Navigate Days، Enter على Reading يفتح Modal
- Screen Reader: Announces Daily Reading Title، Feast/Fast
- Print Stylesheet: Clean Print Version
```