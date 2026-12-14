# Stitch Prompt: Synaxarion - Advanced Search

## CONTEXT
- **Application**: Synaxarion Website
- **Screen**: Advanced Search (البحث المتقدم)
- **Route**: `/search`
- **User Role**: Public

## FUNCTIONALITY
- **Primary Purpose**: بحث شامل في القراءات، القديسين، الأعياد، الصوم
- **Key Actions**: 
  - Full-text Search مع Filters
  - Results Grouped by Type
  - Faceted Search
  - Search History/Suggestions
  - Export Results

## STITCH PROMPT FOR GENERATION
```
Create Advanced Search page for Synaxarion Website.

LAYOUT:
- PublicLayout + Main
- Header: "البحث المتقدم" + Search Input (Large، Auto-focus) + Search Button
- Sidebar (w-72، Collapsible): Faceted Filters
- Main: Results (Tabs: All | Readings | Saints | Feasts | Fasts | Hymns)

SEARCH HEADER:
- Input: Large (h-14، text-lg)، Placeholder "ابحث في القراءات، القديسين، الأعياد، الصوم..."، LeftIcon=Search، RightIcon=Mic (Voice Search)
- Suggestions Dropdown: Recent Searches، Popular، Trending
- Search Button: Primary، "بحث"
- Voice Search: إذا Supported، Button مع Mic Icon، Real-time Transcript

FACETED FILTERS SIDEBAR:
- Sections (Collapsible، Gap-4):
  1. Content Type: Checkboxes (Readings، Saints، Feasts، Fasts، Hymns، Prayers، All)
  2. Coptic Month: 13 Months Checkboxes
  3. Liturgical Season: 10 Seasons Checkboxes
  4. Saint Type: Checkboxes (Martyr، Confessor، Pope، Monk، Bishop، Virgin، Doctor، etc.)
  5. Feast Type: Checkboxes (Lord Major/Minor، St Mary، Martyr، Apostle، General)
  6. Fast Type: Checkboxes (Great Lent، Apostles، St Mary، Nativity، Nineveh، Wed/Fri، Special)
  7. Language: Radios (Coptic، Arabic، English، All)
  8. Date Range: Coptic Date Range Picker
  9. Has Media: Checkboxes (Audio، Image، Video، Hymn Notation)
  10. Clear All Button

RESULTS TABS (Sticky، Horizontal Scroll):
- Tabs: All (Count) | Readings (Count) | Saints (Count) | Feasts (Count) | Fasts (Count) | Hymns (Count)
- Active Tab: Border-b-2 Primary

RESULTS LIST (Per Tab):
- Item Card (bg-secondary، Border، Rounded-xl، p-4، Hover:bg-tertiary):
  * Type Badge: Top-right (Reading/Saint/Feast/Fast/Hymn)
  * Title: Heading-md (Link إلى Detail Page)
  * Snippet: Highlighted Match (Text-sm، Text-secondary، ...، Match Marked)
  * Meta: Flex Gap-4 Label-xs Text-tertiary
    - Type Icon + Label
    - Date (Coptic + Gregorian)
    - Season/Feast/Fast Badge إذا مطبق
  * Actions: Button Ghost-sm "عرض" + ArrowRight
- Infinite Scroll / Pagination
- Empty State: "لا توجد نتائج لـ 'query'" + Suggestions (Did you mean...، Try broader terms)

SEARCH HISTORY (إذا مستخدم مسجل):
- Sidebar Section: "بحثك الأخير" (Max 10، مع Timestamps، Click لإعادة البحث)

EXPORT RESULTS (Button في Header):
- Modal: Format (Excel، CSV، JSON، Print)، Include Snippets، Date Range

RESPONSIVE: Mobile = Sidebar = Sheet، Results = Stacked Cards، Search Input = Full Width
THEMES: Standard + Liturgical (Seasonal Accents)
ACCESSIBILITY: Live Region للنتائج، ARIA Labels، Keyboard Nav
```