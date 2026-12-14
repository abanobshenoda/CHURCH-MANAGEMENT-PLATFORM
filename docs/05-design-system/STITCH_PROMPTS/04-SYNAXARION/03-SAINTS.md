# Stitch Prompt: Synaxarion - Saints Directory

## CONTEXT
- **Application**: Synaxarion Website
- **Screen**: Saints Directory (دليل القديسين)
- **Route**: `/saints`، `/saints/[slug]`
- **User Role**: Public

## FUNCTIONALITY
- **Primary Purpose**: استعراض والبحث في القديسين
- **Key Actions**: 
  - Listing مع Filters (Alphabetical، Feast Month، Type، Search)
  - Saint Profile Detail
  - Advanced Search
  - Favorites/Bookmarks (إذا مسجل)

## STITCH PROMPT FOR GENERATION
```
Create Saints Directory page.

LAYOUT:
- PublicLayout + Main
- Header: "القديسون" + Search Input + Filters Button
- Sidebar (Collapsible w-72):
  * Alphabetical Filter: أ-ي Buttons (Grid 2x13، Active Highlight)
  * Coptic Month Filter: 13 Months Checkboxes
  * Type Filter: Checkboxes (Martyr، Confessor، Pope، Monk، Bishop، Virgin، Doctor، etc.)
  * Tags: MultiSelect (مخصص)
  * Clear All
- Main Grid/List:
  * Grid View (Default): grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 Gap-4
  * List View: Flex-col Gap-3
- SaintCard (bg-secondary، Border، Rounded-xl، p-4، Hover:bg-tertiary):
  * Image: Aspect-square، Object-cover، Rounded-lg، Placeholder Icon
  * Name: Heading-sm، Font-bold، Truncate
  * Title: Label-sm، Text-tertiary (Martyr، Pope، إلخ)
  * Feast Date: Label-xs، Text-tertiary، "29 طوبة" + Icon
  * Type Badge: Badge (Color Coded by Type)
  * Click → Saint Profile

SAINT PROFILE (/saints/[slug]):
- Hero: Image (Full-width، Aspect-video)، Name Overlay (Bottom-left، bg-gradient، Text-inverse)
- Content (Max-w-3xl mx-auto، Space-y-8):
  * Header: Name (Display-lg)، Title (Heading-md، Text-tertiary)، Feast Date (Label-lg، Badge)، Type Badge
  * Biography: Prose (RichText)
  * Miracles: Section (إذا متاح)
  * Hymns: Section مع Audio Player (إذا متاح)
  * Commemorations: Other Saints نفس اليوم (Grid 3)
  * Related: Saints نفس النوع/الشهر
- Actions: Share، Print، Save، Font Scale

ADVANCED SEARCH (من Header):
- Modal: Search Input، Filters (Name، Title، Month، Type، Tags)، Results List

RESPONSIVE: Mobile = Stacked، Grid = 1-col، Sidebar = Sheet
THEMES: Standard + Liturgical (Saint Type Colors)
ACCESSIBILITY: Semantic، Image Alt، Keyboard Nav
```