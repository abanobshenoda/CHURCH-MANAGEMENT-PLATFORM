# Stitch Prompt: Deacons Website - CMS Editor

## CONTEXT
- **Application**: Deacons Website
- **Screen**: CMS Editor (محرر نظام إدارة المحتوى)
- **Route**: `/cms/edit/[id]` أو `/cms/new`
- **User Role**: Editor، Admin (Permissions: deacons_website:create، deacons_website:update، deacons_website:publish)
- **Parent Screen**: Pages/News Listing → Edit/New

## FUNCTIONALITY
- **Primary Purpose**: إنشاء وتحرير الصفحات والأخبار مع Rich Text، SEO، Media، Scheduling
- **Key Features**:
  - Split View (Editor + Live Preview)
  - Rich Text Editor (Tiptap) مع Church Extensions
  - SEO Management (Meta Tags، OG، Twitter Cards، Schema.org)
  - Media Management (Upload، Library، Alt Text)
  - Publishing Workflow (Draft → Review → Published → Archived)
  - Scheduling (Publish Later، Unpublish Later)
  - Revisions History
  - Multi-language (AR/EN)
  - Categories/Tags Management

## LAYOUT STRUCTURE
- **Layout**: Split View (Editor 60% | Preview 40%) على Desktop، Tabs على Mobile
- **Header**: Title، Status Badge، Actions (Save، Publish، Preview، Delete)
- **Sidebar**: Settings (SEO، Categories، Featured Image، Schedule، Revisions)
- **Editor**: RichTextEditor مع Church Extensions
- **Preview**: Live Render

## STITCH PROMPT FOR GENERATION

```
Create CMS Editor for Deacons Website.

LAYOUT:
- Split View: Editor (60%) | Preview (40%)، Resizable، Mobile=Tabs
- Header (Sticky Top، Flex Items-center Justify-between Gap-4، p-4، bg-secondary، Border-b):
  * Left: Back Button + Title ("صفحة جديدة" / "تعديل: [Title]")
  * Center: Status Badge (Draft=Warning، Published=Success، Archived=Default، Scheduled=Info) + Word Count + Reading Time
  * Right: Actions (Flex Gap-2):
    - Save Draft (Primary)
    - Publish / Schedule (Success، إذا Draft)
    - Unpublish (Ghost، إذا Published)
    - Preview Full Screen (Ghost)
    - Delete (Destructive، AlertDialog)

EDITOR PANEL (Left، Flex-1، Overflow-y-auto، p-6):
- RichTextEditor (Full Width، Min-h-[600px]):
  * Toolbar (Church Extensions + Standard):
    - Standard: Bold، Italic، Headings (H1-H3)، Lists، Blockquote، Link، Image، Table، Code، HR
    - Church: ScriptureRef، CopticText، HymnNotation، Rubric، CantorNote، Response، SeasonalMarker، AudioEmbed
    - Format: Align، Indent، Color، Clear Formatting
    - History: Undo/Redo، Fullscreen، Word Count
  * Placeholder: "اكتب المحتوى هنا..."
  * Auto-save: كل 30s، Indicator "Saved" / "Saving..."
  * Multi-language Tabs (إذا Enabled): عربي | إنجليزي | قبطي
    - Sync Scroll Toggle
    - Copy from Language Button

SIDEBAR SETTINGS (Right، w-80، Collapsible، Sticky Top-24):
1. Basic Info:
   - Title (Required، Slug Auto-generate، Editable)
   - Type: Radio (Page / News / Event / Service)
   - Status: Draft / Published / Archived / Scheduled
   - Featured: Toggle (يظهر في Home)
   - Author: Select (Default: Current User)
   - Language: Select (AR/EN/COPTIC)

2. SEO (Accordion):
   - Meta Title (Max 60، Preview)
   - Meta Description (Max 160، Preview)
   - OG Title/Description/Image (Social Preview)
   - Twitter Card: Summary / Large Image
   - Schema.org: Article / NewsArticle / Event / WebPage
   - Canonical URL
   - Robots: Index/Follow، Noindex/Nofollow

3. Media:
   - Featured Image: Upload (Crop، Alt Text، Caption)
   - Gallery: Multiple Images (Reorder، Captions)
   - Video/Audio Embed (URL أو Upload)

4. Categorization:
   - Category: Select (Hierarchical، Create New)
   - Tags: MultiSelect (Typeahead، Create New)
   - Series: Select (إذا Part of Series)

5. Schedule (إذا Scheduled):
   - Publish At: DateTimePicker
   - Unpublish At: DateTimePicker (Optional)
   - Timezone: Display من Settings

6. Revisions:
   - List: Timestamp، Author، Changes Summary، Restore Button
   - Compare: Current vs Selected (Diff View)

PREVIEW PANEL (Right، 40%، Sticky Top-24، bg-secondary، Border-l، p-6، Overflow-y-auto):
- Live Render من Editor Content
- Styled كما في Article Detail Page
- Toolbar:
  - Device Toggle: Mobile / Tablet / Desktop
  - Font Scale Slider
  - Dark Mode Toggle
  - Print Preview Button
- Scroll Sync: Two-way مع Editor

MULTI-LANGUAGE SUPPORT:
- Language Tabs: عربي | إنجليزي | قبطي (Sticky Top Editor)
- كل Tab: Editor Instance مستقل
- Sync Scroll: Toggle
- Copy from Language: Button مع Translation Hint
- Slug per Language: قابل للتخصيص

PUBLISHING WORKFLOW:
- Draft → [Submit for Review] → [Approve] → Published
- Roles: Editor (Draft/Submit)، Reviewer (Approve/Reject)، Admin (All)
- Notifications: على Transitions
- Audit Trail: في Revisions

RESPONSIVE: Mobile = Tabs (Editor / Preview / Settings)، Desktop = Split View
RTL/LTR: RTL Default، Editor RTL Flow
ACCESSIBILITY: Toolbar ARIA، Image Alt Required، Heading Hierarchy Check
```

---

## STITCH PROMPT FOR GENERATION (MEDIA LIBRARY MODAL)

```
Create Media Library Modal (من Editor Insert Image/Video).

MODAL STRUCTURE:
- Size: xl (max-w-5xl)، Max-h-[90vh]
- Header: "مكتبة الوسائط" + Upload Button + Close
- Layout: Sidebar (Filters) + Main Grid

SIDEBAR (w-64، Border-r):
- Type Filter: Tabs (Images / Videos / Audio / Documents / All)
- Date Range: Presets + Custom
- Tags Filter: MultiSelect (Searchable)
- Folders: Tree Select (Nested Albums)
- Sort: Date / Name / Size / Type
- View: Grid / List

MAIN GRID (Masonry للصور، Grid للباقي، Gap-4):
- Media Item (Aspect-auto للصور، Aspect-video للفيديو):
  * Thumbnail: Image/Video Poster/Audio Waveform/Doc Icon
  * Overlay على Hover: View، Insert، Download، Info، Delete
  * Badge: Type، Size، Dimensions
  * Selection: Checkbox (Multi-select)
- Infinite Scroll / Pagination

UPLOAD ZONE (Top của Grid، Sticky):
- Drag & Drop Area + Click to Browse
- Multiple Files، Progress Bars
- Per-file Metadata: Title، Alt Text، Caption، Tags، Album Select/Create
- Options: Auto-generate Thumbnails، Extract EXIF، Generate Audio Waveform، Optimize Images

INSERT ACTION:
- Selected Items: Count Badge
- Button: "إدراج المحدد (5)" → يغلق Modal، يضيف في Editor Cursor Position

DETAIL VIEW (Click Item):
- Side Panel أو Modal: Full Preview، Metadata، Edit، Download، Delete، Copy URL

RESPONSIVE: Mobile = Sheet، Desktop = Modal
ACCESSIBILITY: Keyboard Nav، Alt Text Required، Drag/Drop ARIA
```