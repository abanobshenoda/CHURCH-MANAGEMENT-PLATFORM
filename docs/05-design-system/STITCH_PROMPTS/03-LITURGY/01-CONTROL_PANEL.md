# Stitch Prompt: Liturgy Presentation - Control Panel

## CONTEXT
- **Application**: Liturgy Presentation
- **Screen**: Control Panel (لوحة التحكم - للتحضير والإدارة)
- **Route**: `/control`
- **User Role**: Priest، Deacon، Controller (Permissions: liturgy:manage_presentation، liturgy:remote_control)
- **Parent Screen**: Entry Point لتطبيق الليتورجيا
- **Child Screens**: Presentation Modes، Slide Editor، Remote Control

## FUNCTIONALITY
- **Primary Purpose**: تحضير وإدارة عرض الليتورجيا، التحكم في الشاشات
- **Key Actions**: 
  - Create/Edit Liturgy Content (Slides)
  - Manage Presentation Playlist
  - Launch Presentation Modes
  - Remote Control Management
  - Multi-screen Sync Setup
  - Offline Sync Management

## LAYOUT STRUCTURE
- **Layout**: AppLayout (Header + Sidebar + Main)
- **Header**: Church Name، Season Indicator، High Contrast Toggle، Font Scaler، User Menu
- **Sidebar**: Navigation (Content Library، Playlist Builder، Presentation Modes، Remote، Settings)
- **Main**: Content بناءً على Tab

## STITCH PROMPT FOR GENERATION
```
Create Liturgy Control Panel.

LAYOUT:
- AppLayout (Full Height، No Scroll على Main Container)
- Header (h-16، Fixed، bg-secondary، border-b border-primary):
  * Logo + Church Name
  * LiturgicalIndicator (Variant=badge، Size=lg)
  * HighContrastToggle (Size=md، ShowLabel)
  * FontScaler (Size=md)
  * User Menu (Avatar، Name، Role، Logout)
- Sidebar (w-64، Collapsible to w-16، bg-secondary، border-r border-primary):
  * Nav Items (Icon + Label، Active State):
    - Content Library (LibraryIcon)
    - Playlist Builder (ListMusicIcon)
    - Presentation Modes (MonitorIcon)
    - Remote Control (SmartphoneIcon)
    - Multi-screen (LayoutGridIcon)
    - Offline Sync (CloudOffIcon)
    - Settings (SettingsIcon)
  * Collapsed: Tooltips على Hover

CONTENT LIBRARY TAB:
- Header: "مكتبة المحتوى" + Button "إضافة محتوى" → AddContentWizard
- Toolbar: Search، Filter (Type: Prayer/Reading/Hymn/Sermon/Announcement، Season، Language)، View Toggle (Grid/List)
- Grid/List: ContentCard
  * Thumbnail: Image/Icon، Type Badge
  * Title، Season، Languages، Duration
  * Actions: Edit، Duplicate، Delete، Add to Playlist
- AddContentWizard (Steps: Type → Text (Multi-lang) → Media → Timing → Season → Save)

PLAYLIST BUILDER TAB:
- Header: "بناء قائمة العرض" + New Playlist، Save، Load
- Sidebar (Left، w-64): Saved Playlists (List، Active Highlight)
- Main: Drag/Drop Playlist Builder
  * Slots: Ordered List، كل Slot = Content Card مصغر
  * Slot Info: Number، Title، Type، Duration، Transition
  * Actions per Slot: Move Up/Down، Remove، Edit Timing
  * Footer: Total Duration، Auto-advance Toggle، Loop Toggle
- Playlist Actions: Save، Save As، Export، Print، Launch Presentation

PRESENTATION MODES TAB:
- Grid: Mode Cards (4 Modes)
  1. Single Screen (MonitorIcon): لعرض على شاشة واحدة
  2. Dual Screen (LayoutGridIcon): محتوى مختلف على شاشتين (Clergy/Congregation)
  3. Triple Screen (LayoutGridIcon): ثلاث شاشات
  4. Projector (ProjectorIcon): محسن للبروجكتور (High Contrast Forced، Font Scale 1.75x)
- Each Card: Preview Image، Description، Launch Button، Settings (Icon)
- Launch → يفتح Presentation View في Tab/Window جديد

REMOTE CONTROL TAB:
- Status: Connected Devices Count، QR Code للاتصال
- QR Code Display: Large، "Scan to Connect" مع Instructions
- Connected Devices List: Device Name، Type (Phone/Tablet)، Battery، Last Ping، Disconnect Button
- Controls Preview: ما يراه الـ Remote (Next/Previous، Go To Slide، Black Screen، Timer)

MULTI-SCREEN TAB:
- Canvas: Visual Setup (Drag Screens، Position، Assign Content)
- Screen Cards: ID، Resolution، Assigned Playlist/Content، Status (Connected/Disconnected)
- Sync Test Button: يرسل Test Pattern لجميع الشاشات
- BroadcastChannel Status: Active/Inactive

OFFLINE SYNC TAB:
- Status: Last Sync، Pending Changes Count، Storage Used
- Actions: Sync Now، View Queue، Clear Cache، Force Re-download
- Content List: ما متاح Offline (Green Check)، ما يحتاج Sync (Yellow)، Missing (Red)

SETTINGS TAB:
- Display: Default Font Scale، Default High Contrast، Default Transition Duration
- Content: Auto-hide Cursor Delay، Slide Change Animation، Background Color
- Network: BroadcastChannel Name، Signaling Server (إذا WebRTC)
- Security: Remote Control PIN، Session Timeout
- Backup: Auto-backup Playlists، Export/Import Settings

RESPONSIVE: 
- Mobile: Sidebar = Sheet، Grid = Stacked
- Tablet: Sidebar Collapsible
- Desktop: Full
- Projector: Control Panel مخفي، Presentation Mode فقط

THEMES:
- Control Panel: Light/Dark/High Contrast Standard
- Liturgical Season: Accent Colors
- High Contrast Toggle: يؤثر على Control Panel فقط (Presentation له خاص به)

ACCESSIBILITY: Keyboard Nav، Focus Management، ARIA على Drag/Drop
```