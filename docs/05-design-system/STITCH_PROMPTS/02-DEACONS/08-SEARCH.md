# Stitch Prompt: Deacons Website - Search

## CONTEXT
- **Application**: Deacons Website
- **Screen**: Search (البحث الشامل)
- **Route**: `/search`
- **User Role**: Public

## FUNCTIONALITY
- **Primary Purpose**: بحث شامل في جميع محتوى الموقع
- **Key Actions**: 
  - Full-text Search مع Filters
  - Results Grouped by Type
  - Faceted Search
  - Search Suggestions/Autocomplete
  - Recent/Popular Searches

## STITCH PROMPT FOR GENERATION

```
Create Search Page for Deacons Website.

LAYOUT:
- PublicLayout + Main
- Header: "البحث" + Large Search Input (Auto-focus) + Search Button
- Sidebar (Collapsible w-72): Faceted Filters
- Main: Results Tabs

SEARCH HEADER:
- Input: Large (h-14، text-lg)، Placeholder "ابحث في المقالات، الأخبار، الفعاليات، الصفحات، الوسائط..."، LeftIcon=Search، RightIcon=Mic (Voice Search)
- Suggestions Dropdown: Recent Searches (5)، Popular Searches، Trending
- Search Button: Primary
- Voice Search: Button مع Mic Icon، Real-time Transcript، Cancel Button

FACETED FILTERS SIDEBAR:
- Sections (Collapsible):
  1. Content Type: Checkboxes (Pages، News، Events، Media، Services، All)
  2. Category: Checkboxes (Hierarchical، مع Counts)
  3. Date Range: Presets (Today، Week، Month، Year، Custom) + Custom Range Picker
  4. Author: MultiSelect (Searchable، Top Authors)
  5. Tags: MultiSelect (Popular Tags Cloud، Searchable)
  6. Language: Radios (Arabic، English، Coptic، All)
  7. Has Media: Checkboxes (Images، Videos، Audio، Documents)
  8. Featured Only: Toggle
  9. Clear All Button

RESULTS TABS (Sticky، Horizontal Scroll):
- Tabs: All (Count) | Pages (Count) | News (Count) | Events (Count) | Media (Count) | Services (Count)
- Active Tab: Border-b-2 Primary

RESULTS LIST (Per Tab):
- Item Card (bg-secondary، Border، Rounded-xl، p-4، Hover:bg-tertiary):
  * Type Badge: Top-right (Page/News/Event/Media/Service)
  * Image/Thumbnail: Aspect-video (إذا Media/News/Event)
  * Title: Heading-md (Link إلى Detail Page)
  * Snippet: Highlighted Match (Text-sm، Text-secondary، ...، Match Marked بـ <mark>)
  * Meta: Flex Gap-4 Label-xs Text-tertiary
    - Type Icon + Label
    - Date (Relative + Absolute)
    * Category/Author
  * Actions: Button Ghost-sm "عرض" + ArrowRight
- Infinite Scroll / Pagination
- Empty State: "لا توجد نتائج لـ 'query'" + Suggestions (Did you mean...، Try broader terms، Check spelling)

SEARCH HISTORY (إذا مستخدم مسجل، Sidebar):
- "بحثك الأخير" (Max 10، مع Timestamps، Click لإعادة البحث)
- "حفظ هذا البحث" Button → Saved Searches

EXPORT RESULTS (Button في Header):
- Modal: Format (Excel، CSV، JSON، Print)، Include Snippets، Date Range

VOICE SEARCH:
- Button مع Mic Icon
- على Click: يبدأ Recording، Real-time Transcript يظهر تحت Input
- على Stop: Auto-submit Search
- Permissions: Mic Permission Handling

RESPONSIVE: Mobile = Sidebar = Sheet، Results = Stacked Cards، Search Input = Full Width
THEMES: Standard + Liturgical (Seasonal Accents)
ACCESSIBILITY: Live Region للنتائج، ARIA Labels، Keyboard Nav، Voice Search ARIA
```