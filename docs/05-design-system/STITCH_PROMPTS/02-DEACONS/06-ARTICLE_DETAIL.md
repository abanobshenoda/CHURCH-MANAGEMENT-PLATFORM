# Stitch Prompt: Deacons Website - Article/Page Detail

## CONTEXT
- **Application**: Deacons Website
- **Screen**: Article/Page Detail (صفحة تفاصيل المقال/الصفحة)
- **Route**: `/pages/[slug]`، `/news/[slug]`
- **User Role**: Public (Read)، Editor/Admin (Edit)
- **Parent Screen**: Home / Listing Pages

## FUNCTIONALITY
- **Primary Purpose**: عرض محتوى غني (Rich Content) للصفحات والأخبار
- **Key Actions**: 
  - قراءة المحتوى مع Table of Contents
  - مشاركة (Native Share، Copy Link، Social)
  - طباعة (Print Stylesheet)
  - حفظ للقراءة لاحقاً (إذا مسجل)
  - تعليقات (إذا مفعلة)
  - مقالات ذات صلة

## LAYOUT STRUCTURE
- **Layout**: PublicLayout (Header + Main + Footer)
- **Header**: Breadcrumb، Title، Meta (Author، Date، Category، Reading Time)، Actions (Share، Print، Save، Edit إذا Auth)
- **Main**: Article Layout (Content + Sidebar)
- **Sidebar (Desktop، Sticky)**: Table of Contents (Auto-generated من Headings، Active Highlight)، Related Articles، Tags
- **Footer**: Related Articles Grid، Newsletter Signup، Footer

## RESPONSIVE BEHAVIOR
- **Mobile**: Sidebar = Bottom Sheet، TOC = Collapsible، Actions = Bottom Bar
- **Tablet**: Sidebar Collapsible
- **Desktop**: Sidebar Permanent (Right)، Max-width Container (800px للقراءة المريحة)

## RTL/LTR SPECIFICS
- **RTL**: Content RTL، TOC يمين، Breadcrumb RTL Flow
- **LTR**: معكوس

## THEME VARIATIONS
- **Light/Dark/High Contrast**: Standard
- **Liturgical Season**: Hero Accent، Seasonal Badge

## ACCESSIBILITY
- Semantic HTML: `<article>`، `<header>`، `<section>`، `<aside>`، `<footer>`
- Heading Hierarchy صحيحة (H1 → H2 → H3)
- Alt Text للصور
- Print Stylesheet نظيف
- Skip Link to Content

## INTERACTIONS & ANIMATIONS
- TOC: Active Highlight على Scroll (Intersection Observer)
- Images: Lazy Load + Lightbox على Click
- Share: Native Share API Fallback
- Reading Progress Bar (Top، Thin، Primary Color)
- Smooth Scroll to Sections

## COMPONENTS TO REUSE
- `PublicLayout`، `ArticleLayout`، `RichTextRenderer`، `TableOfContents`، `ShareButtons`، `ImageLightbox`، `RelatedArticles`، `NewsletterSignup`، `ReadingProgressBar`

---

## STITCH PROMPT FOR GENERATION

```
Create Article/Page Detail Page for Deacons Website.

LAYOUT:
- PublicLayout + Main (ArticleLayout: Grid lg:grid-cols-[1fr_280px] Gap-8، Max-w-[1080px] mx-auto، py-12)

HEADER (mb-8):
- Breadcrumb: Home > Category > Title (Flex Gap-2، Text-sm Text-tertiary، RTL Flow)
- Category Badge: Badge (Color per Category: Spiritual=Primary، Community=Green، Announcement=Warning، Youth=Purple)
- Title: Display-md (lg:Display-lg)، Font-arabic-heading، Text-primary، mb-4
- Meta Bar (Flex Flex-wrap Gap-4 lg:Gap-6، Text-sm Text-tertiary):
  * Author: Avatar (sm) + Name + Role
  * Published Date: CalendarIcon + Formatted Date (Relative + Absolute)
  * Updated Date (إذا مختلف): ClockIcon + "تم التحديث"
  * Reading Time: ClockIcon + "5 min read"
  * Category: Tag Icon + Category Name
- Actions (Flex Gap-2، mt-4):
  * Share: Button Ghost "مشاركة" + ShareIcon → Native Share API / Copy Link Modal
  * Print: Button Ghost "طباعة" + PrinterIcon → Window Print
  * Save: Button Ghost "حفظ" + BookmarkIcon (إذا Auth) → Toggle
  * Edit: Button Ghost "تعديل" + EditIcon (إذا Editor/Admin) → CMS Editor

HERO IMAGE (إذا موجود، mb-8):
- Aspect-video، Object-cover، Rounded-xl
- Caption: Text-sm Text-tertiary، Text-center، mt-2

CONTENT AREA (Prose، Max-w-3xl mx-auto):
- RichText Output (Tailwind Typography + Custom):
  * Headings: H2 (Heading-lg، Border-b pb-2)، H3 (Heading-md)، H4 (Heading-sm)
  * Paragraphs: Text-base، Leading-relaxed، Text-secondary
  * Lists: Bullet/Numbered، Nested Support
  * Blockquotes: Border-l-4 Primary، bg-primary/5، p-4، Rounded-r-lg، Italic
  * Images: Figure مع Caption، Rounded-xl، Lazy Load، Click → Lightbox
  * Tables: Responsive Wrapper، Styled (Header bg-tertiary، Striped Rows)
  * Code Blocks: Monospace، Syntax Highlighting، Copy Button
  * Church Extensions Rendering:
    - Scripture Ref: Link مع Tooltip (آية كاملة)
    - Coptic Text: Font-coptic، RTL/LTR Auto
    - Hymn Notation: SVG/MEI Renderer
    - Rubric: Text-red، Italic، Prefix "📝 "
    - Cantor Note: Text-blue، Small، Prefix "🎵 "
    - Response: Bold، Center، Prefix "☩ "

SIDEBAR (Desktop، Sticky Top-24، w-72، lg:sticky، lg:top-24):
- Table of Contents (Collapsible، Default Open):
  * Title: "المحتويات" + ChevronUp/Down
  * List: Nested Links (H2 → H3 → H4)، Active Highlight (Primary، Bold)
  * Scroll Spy: Intersection Observer، Smooth Scroll على Click
- Related Articles (mt-8):
  * Title: "مقالات ذات صلة"
  * List (Max 5): Thumbnail (40x40) + Title + Category Badge
- Tags (mt-8):
  * Chips: Tag1، Tag2، Tag3 (Click → Search)
- Newsletter Signup (mt-8، p-4، bg-tertiary، Rounded-xl):
  * Title: "اشترك في النشرة"
  * Input: Email + Button "اشترك"
  * Success Toast

FOOTER SECTION (mt-12، Border-t، pt-8):
- Related Articles Grid (3 Cards):
  * Card: Thumbnail + Title + Excerpt + Meta
- Newsletter Signup (Full Width)
- Standard Footer

READING PROGRESS BAR (Fixed Top، h-0.5، bg-primary، Width=Scroll%، z-50، Hidden على Mobile)

PRINT STYLESHEET (@media print):
- Hide: Header، Sidebar، Actions، Progress Bar، Footer
- Content: Full Width، Black Text، No Shadows، Page Breaks عند H2
- Links: Show URLs في Parentheses
- Images: Max-width 100%

RESPONSIVE:
- Mobile: 
  * Sidebar = Bottom Sheet (Handle Bar، TOC + Related + Tags)
  * Hero Image: Full Width (Negative Margins)
  * Actions: Bottom Bar (Fixed، Safe Area)
  * TOC: Collapsible في Sheet
- Tablet: Sidebar Collapsible (Button في Header)
- Desktop: Full Layout

RTL/LTR:
- dir="rtl" Default
- Content: RTL Flow
- TOC: Right Side
- Breadcrumb: RTL Flow
- Numbers: LTR في محتوى RTL

ANIMATIONS:
- Content Entry: Stagger (Headings → Paragraphs → Images)
- TOC Active: Smooth Transition
- Image Lightbox: Fade-in + Scale
- Reading Progress: Smooth Width Transition
- Scroll to Section: Smooth Scroll

ACCESSIBILITY:
- Semantic: <article>، <header>، <section>، <aside>، <footer>
- Headings: H1 (Title) → H2 → H3 → H4
- Alt Text: جميع الصور
- ARIA: TOC nav aria-label="جدول المحتويات"، Skip Link
- Print: Clean Output
- Focus Visible على جميع Interactive Elements
```

---

## QUALITY CHECKLIST
- [ ] Content Render صحيح لجميع RichText Elements
- [ ] TOC Auto-generate من Headings يعمل
- [ ] TOC Active Highlight على Scroll يعمل
- [ ] Images Lazy Load + Lightbox يعمل
- [ ] Share/Print/Save Actions تعمل
- [ ] Reading Progress Bar يعمل
- [ ] Related Articles تظهر
- [ ] Print Stylesheet نظيف
- [ ] Mobile: Sidebar Sheet، Actions Bottom Bar
- [ ] RTL/LTR صحيح في Content، TOC، Breadcrumb
- [ ] جميع الثيمات تعمل
- [ ] Semantic HTML، Heading Hierarchy
- [ ] Print Stylesheet يعمل