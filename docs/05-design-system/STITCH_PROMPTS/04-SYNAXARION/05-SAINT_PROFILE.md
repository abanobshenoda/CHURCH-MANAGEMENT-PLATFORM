# Stitch Prompt: Synaxarion - Saint Profile Detail

## CONTEXT
- **Application**: Synaxarion Website
- **Screen**: Saint Profile Detail (صفحة تفاصيل القديس)
- **Route**: `/saints/[slug]`
- **User Role**: Public
- **Parent Screen**: Saints Directory / Daily Readings / Search Results

## FUNCTIONALITY
- **Primary Purpose**: عرض سيرة القديس الشاملة مع المعجزات، الألحان، والتذكارات
- **Key Actions**: 
  - قراءة السيرة والمعجزات
  - الاستماع للألحان (Audio Player)
  - مشاركة، طباعة، حفظ
  - التنقل للقديسين في نفس اليوم/النوع
  - تحويل التاريخ (قبطي/ميلادي/هجري)

## LAYOUT STRUCTURE
- **Layout**: PublicLayout (Header + Main + Footer)
- **Header**: Breadcrumb، Title، Meta (Feast Date، Type، Title)، Actions (Share، Print، Save، Font Scale)
- **Hero**: Image (Full-width)، Name Overlay، Feast Date Badge
- **Main**: Article Layout (Content + Sidebar)
- **Sidebar**: Quick Facts، Related Saints، Hymns، Commemorations
- **Footer**: Related Saints Grid، Navigation

## RESPONSIVE BEHAVIOR
- **Mobile**: Sidebar = Bottom Sheet، Hero = Full Width
- **Tablet**: Sidebar Collapsible
- **Desktop**: Sidebar Permanent، Max-width Container

## RTL/LTR SPECIFICS
- **RTL**: Content RTL، Sidebar يمين
- **LTR**: Mirror

## THEME VARIATIONS
- **Light/Dark/High Contrast**: Standard
- **Liturgical Season**: Saint Type Color Accent

## ACCESSIBILITY
- Semantic HTML، Heading Hierarchy
- Audio Player Accessible
- Print Stylesheet
- Alt Text للصور

---

## STITCH PROMPT FOR GENERATION

```
Create Saint Profile Detail Page for Synaxarion Website.

LAYOUT:
- PublicLayout + Main (ArticleLayout: Grid lg:grid-cols-[1fr_320px] Gap-8، Max-w-[1100px] mx-auto، py-12)

HEADER (mb-8):
- Breadcrumb: Home > القديسين > [Saint Name] (Flex Gap-2، Text-sm Text-tertiary، RTL Flow)
- Type Badge: Badge (Color per Type: Martyr=Red، Confessor=Blue، Pope=Gold، Monk=Green، Bishop=Purple، Virgin=Pink، Doctor=Orange)
- Actions: Share، Print، Save، Font Scale، High Contrast Toggle

HERO SECTION (mb-8، Relative):
- Image: Full-width، Aspect-video، Object-cover، Rounded-2xl
- Overlay (Bottom، Gradient bg-black/60 → transparent، p-6، Rounded-b-2xl):
  * Name: Display-lg (lg:Display-xl)، Font-arabic-heading، Text-white
  * Title: Heading-md، Text-white/90، "الشهيد / المعترف / البابا..."
  * Feast Date: Flex Items-center Gap-2، Text-white
    - Coptic Date: "29 طوبة" + CopticIcon
    - Gregorian: "29 يناير" + CalendarIcon
    - Type: Badge (Feast/Fast/Commemoration)

QUICK FACTS BAR (Sticky Top على Sidebar، mb-6، Grid 3 cols Gap-4، bg-secondary، Rounded-xl، p-4):
- Fact 1: النوع (Martyr/Confessor/Pope...) + Icon
- Fact 2: عيد الاستشهاد/النياحة + Date
- Fact 3: القرن/المنطقة + MapPin Icon

MAIN CONTENT (Prose، Max-w-3xl mx-auto، Space-y-10):
1. السيرة الذاتية (Biography):
   - Heading: "السيرة" - Heading-lg
   - Content: Prose (RichText من قاعدة البيانات)
   - Sections: الولادة، الدعوة، الخدمة، الاستشهاد/النياحة، الإرث
   - Church Extensions: Scripture Ref، Coptic Text

2. المعجزات (Miracles) - إذا متاح:
   - Heading: "المعجزات" - Heading-lg
   - List: كل معجزة = Card (Title، Description، Source)
   - Audio: إذا يوجد ترتيل للمعجزة

3. الألحان والترتيلات (Hymns) - إذا متاح:
   - Heading: "الألحان" - Heading-lg
   - List: Hymn Cards
     * Title، Type (Tunes/Verses/Responses)
     * Audio Player: Native Controls، Waveform، Speed Control، Download
     * Lyrics: Toggle (Coptic/Arabic/English)
     * Sheet Music: إذا متاح (PDF Viewer)

4. التذكارات (Commemorations):
   - Heading: "التذكارات" - Heading-lg
   - List: Dates في السنة القبطية مع Events

SIDEBAR (Desktop، Sticky Top-24، w-80):
- Quick Actions: Share، Print، Save، Font Scale، High Contrast
- Related Saints (Same Day/Type):
  * Grid: 2 cols، Saint Mini Card (Thumbnail، Name، Type، Feast Date)
- Hymns Quick Access: List مع Play Button
- Commemorations Calendar: Mini Calendar مع Highlighted Dates
- Font Scale Slider، High Contrast Toggle

FOOTER:
- Navigation: Previous Saint / Next Saint (في نفس اليوم/النوع)
- Related Saints Grid (3 Cards)
- Standard Footer

RESPONSIVE:
- Mobile: Sidebar = Bottom Sheet، Hero Full Width
- Tablet: Sidebar Collapsible
- Desktop: Full Layout

RTL/LTR: RTL Default، Content RTL
ANIMATIONS: Hero Entry، Content Stagger، Audio Player Smooth
ACCESSIBILITY: Semantic HTML، Audio Player Controls، Print Stylesheet
```