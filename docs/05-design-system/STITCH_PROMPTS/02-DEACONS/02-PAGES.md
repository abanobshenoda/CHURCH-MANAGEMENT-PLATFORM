# Stitch Prompt: Deacons Website - Pages (CMS Content)

## CONTEXT
- **Application**: Deacons Website
- **Screen**: Pages (الصفحات الثابتة - CMS)
- **Routes**: `/pages` (Listing)، `/pages/[slug]` (Detail)
- **User Role**: Public (Read)، Editor/Admin (Create/Edit/Delete/Publish)
- **Parent Screen**: Home → Navigation → Pages

## FUNCTIONALITY
- **Primary Purpose**: إدارة وعرض الصفحات الثابتة (من نحن، الخدمات، التاريخ، التواصل، إلخ)
- **Key Actions**: 
  - Public: Browse Pages، Read Content، Search
  - CMS: Create/Edit Page (RichText)، Publish/Unpublish، SEO، Delete
- **Data Displayed**: 
  - Listing: Cards مع Title، Excerpt، Status، Date
  - Detail: Full Content مع Rich Formatting، Table of Contents، Share، Print

## LAYOUT STRUCTURE
- **Public Layout**: Header + Main + Footer
- **Listing Page**: Grid/List of Page Cards
- **Detail Page**: Article Layout مع Sidebar (TOC، Related، Share)
- **CMS Editor**: Split View (Editor + Preview) أو Full Editor

## STITCH PROMPT FOR GENERATION (PUBLIC LISTING)
```
Create Pages Listing page for Deacons Website.

LAYOUT:
- PublicLayout + Main (Container، py-12 lg:py-16)
- Header: "الصفحات" + Search Input (إذا > 10 pages)
- Grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 Gap-6
- PageCard (bg-secondary، Border، Rounded-xl، P-6، Hover:bg-tertiary، Flex Flex-col):
  * Status Badge: Published (Success) / Draft (Warning) / Archived (Default)
  * Title: Heading-md، Truncate
  * Excerpt: Text-sm Text-tertiary Line-clamp-3
  * Meta: Flex Gap-4 Label-xs Text-tertiary (Updated Date، Author)
  * Link: Ghost "قراءة المزيد" + ArrowRight → /pages/[slug]
- Empty State: "لا توجد صفحات منشورة" + CTA لـ Admins

PUBLIC DETAIL PAGE (/pages/[slug]):
- Article Layout: Max-w-3xl mx-auto
- Header: 
  * Breadcrumb: Home > Pages > Title
  * Title: Display-md، Font-arabic-heading
  * Meta: Flex Gap-4 Label-sm Text-tertiary (Author، Published Date، Updated Date، Reading Time)
  * Actions: Share (Native Share API)، Print، Copy Link
- Content: 
  * Prose (Tailwind Typography): RichText Output (Headings، Paragraphs، Lists، Images، Tables، Blockquotes، Code)
  * Images: Figure مع Caption، Lazy Load، Lightbox على Click
  * Table of Contents: Sticky Sidebar (Desktop، Right)، Auto-generated من Headings، Active Highlight على Scroll
  * Related Pages: Bottom، Grid 3 Cards
- Footer: Back to Pages Link

CMS EDITOR (إذا Authenticated Editor/Admin):
- Split View (Editor Left 60% / Preview Right 40%) على Desktop، Tabs على Mobile
- Editor: RichTextEditor (Full Toolbar، Church Extensions: Scripture Ref، Coptic Text، Hymn Notation)
- Sidebar (Collapsible): 
  * Settings: Slug، SEO (Title، Description، OG Image)، Status (Draft/Published/Archived)، Featured Toggle، Category/Tag
  * Publish: Button "نشر" / "إلغاء النشر" مع Confirm
  * Revisions: History مع Restore
  * Preview: Live Preview في Panel أو Modal

RESPONSIVE: Mobile = Stacked، Sidebar = Sheet/Bottom Sheet
THEMES: Standard + Liturgical (Seasonal Accents)
RTL/LTR: RTL Default، Prose RTL Support
ACCESSIBILITY: Semantic HTML، Heading Hierarchy، Alt Text، Focus Management
```