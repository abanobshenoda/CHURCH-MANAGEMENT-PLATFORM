# Stitch Prompt: Liturgy - Slide Editor (Presentation Content Editor)

## CONTEXT
- **Application**: Liturgy Presentation
- **Screen**: Slide Editor (محرر الشرائح للعرض)
- **Route**: `/editor/[slideId]` أو ضمن Content Management
- **User Role**: Priest، Deacon، Controller
- **Parent Screen**: Control Panel → Content Library → Edit Slide

## FUNCTIONALITY
- **Primary Purpose**: إنشاء وتحرير شرائح فردية للعرض الليتورجي
- **Key Features**:
  - Slide Types: Text، Reading، Hymn، Prayer، Image، Video، Blank
  - Layout Templates: Title+Content، Two-Column، Full-Screen Media، Liturgical Standard
  - Auto-fit Text (يناسب الشاشة تلقائياً)
  - Transition Effects
  - Timing/Auto-advance
  - Speaker Notes (للشاشة المزدوجة)
  - Multi-language (Coptic/Arabic/English)

## LAYOUT STRUCTURE
- **Layout**: Split View (Editor Left، Preview Right)
- **Toolbar**: Slide Tools (Add، Duplicate، Delete، Move، Layout، Transition)
- **Editor**: Visual Canvas مع Drag/Drop Elements
- **Properties Panel**: Element Settings، Slide Settings
- **Preview**: Live Render في Presentation Mode

## STITCH PROMPT FOR GENERATION

```
Create Liturgy Slide Editor.

LAYOUT:
- Split View: Editor (60%) | Preview (40%)، Resizable Divider
- Header: Slide Title، Layout Selector، Transition، Timing، Actions (Save، Duplicate، Delete، Preview Full)

EDITOR CANVAS (Left):
- Visual Editor (Drag/Drop، Grid Snap، Guidelines)
- Elements Palette (Left Sidebar، Collapsible):
  * Text: Heading، Body، Scripture، Rubric، Response، Cantor Note
  * Media: Image، Video، Audio، Hymn Notation
  * Layout: Container (2-Col، 3-Col)، Spacer، Divider
  * Liturgical: Season Badge، Feast Banner، Saint Icon
- Canvas: Free-form أو Grid-based (Toggle)
- Selection: Click Element → Shows Handles، Opens Properties Panel
- Multi-select: Shift+Click، Marquee Selection
- Keyboard: Arrow Keys Move، Delete/Backspace Delete، Ctrl+D Duplicate

PROPERTIES PANEL (Right Sidebar، Collapsible، Contextual):
- Slide Settings:
  * Layout: Select (Standard، Reading، Hymn، Prayer، Two-Column، Full Media، Blank)
  * Transition: None/Fade/Swipe/Zoom/Dissolve، Duration
  * Auto-advance: Toggle + Seconds Input
  * Background: Color / Image / Video / Gradient
  * Speaker Notes: Textarea (للشاشة المزدوجة)
  * Timing: Estimated Duration
- Element Settings (عند اختيار Element):
  * Text: Font Size، Weight، Color، Alignment، Line Height، Font Family (Coptic/Arabic/English)
  * Media: Source، Alt، Fit (Cover/Contain/Fill)، Loop، Muted، Autoplay
  * Layout: Padding، Margin، Width/Height، Position
  * Animation: Entrance (Fade/Slide/Zoom)، Delay، Duration
  * Visibility: Show/Hide per Language (Coptic/Ar/En)

PREVIEW PANEL (Right، 40%، Sticky):
- Live Render: Presentation Mode Rendering
- Toolbar: Font Scale Slider، High Contrast Toggle، Mode (Single/Dual/Triple)
- Navigation: Prev/Next Slide، Slide Picker Dropdown
- Fullscreen Button: يفتح Presentation Mode في Tab جديد

SLIDE NAVIGATION (Bottom Bar، Sticky):
- Slide Thumbnails Strip (Horizontal Scroll، Current Highlight)
- Add Slide Button (+)
- Duplicate، Delete، Move Left/Right
- Slide Number / Total

LAYOUT TEMPLATES (Quick Start):
1. Standard: Title + Content
2. Reading: Reference + Text (Large)
3. Hymn: Title + Notation + Lyrics
4. Prayer: Title + Text (Centered، Large)
5. Two-Column: Left (Text) | Right (Media/Response)
5. Full Media: Full-screen Image/Video مع Overlay Text
6. Blank: Empty Canvas

MULTI-LANGUAGE SUPPORT:
- Language Tabs: Coptic | Arabic | English (Sticky Top)
- Per-Element Language Visibility Toggle
- Sync Content: Button "نسخ من العربية" مع Translation Hint
- Auto-translate: Integration مع Translation API (اختياري)

SPEAKER NOTES (Dual Screen Mode):
- Toggle في Slide Settings
- Editor: Textarea مع Formatting (Markdown Support)
- Preview: Shows في Right Panel عند Dual Mode
- Export: مع Slide Deck

TRANSITIONS & TIMING:
- Transition Preview: Button "معاينة الانتقال"
- Auto-advance Test: "اختبار التوقيت" → Runs Preview مع Timer
- Global Defaults: في Settings

EXPORT/IMPORT:
- Export Slide: JSON، Image، PDF
- Import: PowerPoint، PDF، JSON
- Batch: Export Entire Playlist

RESPONSIVE: Mobile = Tabs (Editor/Preview/Properties)، Desktop = Split View
RTL/LTR: RTL Default، Canvas RTL Flow
ACCESSIBILITY: Keyboard Nav Canvas، ARIA على Elements، Focus Management
```