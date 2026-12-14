# Stitch Prompt: Deacons Website - Media Gallery

## CONTEXT
- **Application**: Deacons Website
- **Screen**: Media Gallery (معرض الوسائط)
- **Route**: `/media`
- **User Role**: Public (View)، Editor/Admin (Upload/Manage)

## FUNCTIONALITY
- **Primary Purpose**: عرض وإدارة الصور، الفيديوهات، الصوتيات، المستندات
- **Key Actions**: 
  - Gallery Grid مع Filters (Type، Date، Tags)
  - Lightbox Viewer (Navigation، Zoom، Download، Share)
  - Upload (Drag/Drop، Multiple، Progress)
  - Albums/Collections
  - Bulk Actions (Delete، Move، Tag)

## LAYOUT STRUCTURE
- **Public Layout**: Header + Main + Footer
- **Header**: Title، View Toggle (Grid/Masonry/List)، Filters، Upload Button (إذا Auth)
- **Sidebar**: Filters (Type: Image/Video/Audio/Document، Date Range، Tags، Albums)
- **Main**: Masonry Grid (Images) / Grid (Videos/Audio/Docs)
- **Lightbox**: Full-screen Viewer مع Controls

## STITCH PROMPT FOR GENERATION
```
Create Media Gallery page.

LAYOUT:
- PublicLayout + Main
- Header: "المعرض" + View Toggle (Grid/Masonry/List) + Filters Button + Upload Button (Auth)
- Sidebar (Collapsible، w-72):
  * Type Filter: Checkboxes (Images، Videos، Audio، Documents)
  * Date Range: Presets + Custom
  * Tags: MultiSelect (Searchable، Popular Tags)
  * Albums: Tree Select (Nested Albums)
  * Clear All Button
- Main Grid (Masonry للصور، Grid للباقي، Gap-4):
  * MediaItem (Aspect-auto للصور، Aspect-video للفيديو):
    - Thumbnail: Image/Video Poster/Audio Waveform/Document Icon
    * Overlay على Hover: Icons (View، Download، Share، Info)
    * Badge: Type (Image/Video/Audio/Doc)
    - Click → Lightbox
- Pagination/Infinite Scroll

LIGHTBOX (Full-screen، z-critical):
- Background: bg-overlay (backdrop-blur-sm)
- Content: Centered، Max-w-4xl، Max-h-[90vh]
- Navigation: Prev/Next (Keyboard Arrows، Swipe على Mobile)
- Controls (Top-right): Zoom In/Out، Fit/Actual، Download، Share، Close (Escape)
- Info Panel (Bottom/Side): Title، Description، Meta (Date، Type، Size، Dimensions، Album، Tags)، EXIF إذا Image
- Video/Audio: Native Controls، Picture-in-Picture
- Document: PDF Viewer (PDF.js) أو Download

UPLOAD MODAL (Auth فقط، Size: xl):
- Dropzone: Drag & Drop أو Click، Multiple Files، Accept All Types
- Queue: List مع Progress Bars، Status، Cancel، Retry
- Metadata per File: Title، Description، Tags، Album Select/Create
- Options: Auto-generate Thumbnails، Extract EXIF، Generate Audio Waveform
- Start Upload → Progress → Completion Toast

RESPONSIVE: Mobile = Stacked، Lightbox = Full Screen، Sidebar = Sheet
THEMES: Standard
ACCESSIBILITY: Lightbox Keyboard Nav، Alt Text، ARIA Labels
```