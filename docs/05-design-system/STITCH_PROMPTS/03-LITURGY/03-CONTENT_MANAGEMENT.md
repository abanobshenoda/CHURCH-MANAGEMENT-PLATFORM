# Stitch Prompt: Liturgy - Content Management

## CONTEXT
- **Application**: Liturgy Presentation
- **Screen**: Content Management (إدارة المحتوى الليتورجي)
- **Route**: `/content` (في Control Panel)
- **User Role**: Priest، Deacon، Controller (Permissions: liturgy:create، liturgy:read، liturgy:update، liturgy:delete)

## FUNCTIONALITY
- **Primary Purpose**: إنشاء وتحرير المحتوى الليتورجي (نصوص، قراءات، ألحان، عظات)
- **Key Actions**: 
  - Rich Text Editing مع Church Extensions
  - Multi-language (Coptic، Arabic، English)
  - Hymn Notation Support
  - Scripture Reference Linking
  - Rubric/Instruction Support (Red Text)
  - Media Attachments (Audio، Images)
  - Seasonal Tagging
  - Coptic Date Tagging

## LAYOUT STRUCTURE
- **Layout**: Split View (Editor + Preview) أو Full Editor مع Tabs
- **Editor**: RichTextEditor مع Church Toolbar
- **Sidebar**: Settings (Type، Season، Dates، Languages، Media، SEO)
- **Preview**: Live Render

## STITCH PROMPT FOR GENERATION
```
Create Liturgy Content Management Editor.

LAYOUT:
- Split View (Editor Left 60% / Preview Right 40%) على Desktop، Tabs على Mobile
- Header: "إدارة المحتوى الليتورجي" + Breadcrumbs + Actions (Save، Publish، Preview، Delete)

EDITOR PANEL:
- RichTextEditor (Full Width، Min-h-[600px]):
  * Toolbar (Church Extensions):
    - Standard: Bold، Italic، Underline، Strikethrough، Code، Link، Lists، Headings (H1-H3)، Blockquote، HR
    - Church Specific:
      * ScriptureRef: أيقونة كتاب، يفتح Modal للبحث/اختيار آية (كتاب، فصل، آية) → Insert ك Link مع Tooltip
      * CopticText: Toggle، يغير Font إلى Coptic، RTL/LTR Auto
      * HymnNotation: أيقونة نوتة موسيقية، يفتح Modal للتدوين (Neumes، Western، Numbered) → Insert ك Block
      * Rubric: أيقونة نص أحمر، Insert Rubric Block (أحمر، Italic، Prefix "📝 ")
      * CantorNote: أيقونة ميكروفون، Insert Note for Cantor (أزرق، Small، Prefix "🎵 ")
      * Response: أيقونة سهمين، Insert Congregation Response (Bold، Center، Prefix "☩ ")
      * SeasonalMarker: أيقونة تقويم، Insert Season Marker (Badge مع Season Color)
  * Content Area: Prose Mirror، RTL Default، Placeholder "اكتب المحتوى الليتورجي هنا..."
  * Auto-save: كل 30 ثانية، Indicator "Saved" / "Saving..."

PREVIEW PANEL (Sticky Right، bg-secondary، border-l border-primary، p-6، overflow-y-auto):
- Live Render من Editor Content
- Styled كما سيظهر في Presentation Mode
- Scroll Sync مع Editor (Two-way)
- Toolbar: Font Scale Slider، High Contrast Toggle، Mode Selector (Single/Dual/Triple)

SIDEBAR SETTINGS (Collapsible، w-80):
1. Basic Info:
   * Title (Required)
   * Content Type: Select (Liturgy Prayer، Reading Pastoral، Reading Pauline، Reading Catholic، Reading Acts، Synaxarion، Hymn، Doxology، Responsorial، Sermon، Announcement)
   * Season: MultiSelect (10 Seasons + Ordinary)
   * Coptic Date: Month/Day Pickers (Optional)
   * Languages: Toggles (Coptic، Arabic، English) - يظهر Tab لكل لغة مفعلة
2. Media:
   * Audio Upload: لقراءة/ترتيل (Player في Preview)
   * Image Upload: للأيقونات/الرسوم
   * Hymn Notation File: XML/MEI/MusicXML
3. Timing:
   * Estimated Duration (Minutes)
   * Auto-advance Toggle
   * Transition Type (Fade/Swipe/None)
4. Publishing:
   * Status: Draft / Published / Archived
   * Featured Toggle (للصفحة الرئيسية)
   * Tags: MultiSelect (مخصص)
5. SEO/Metadata:
   * Description (للبحث)
   * Keywords

ACTIONS BAR (Sticky Bottom Editor):
- Save Draft (Primary)
- Publish (Success، إذا Draft)
- Preview Full Screen (Ghost)
- Delete (Destructive، AlertDialog)

MULTI-LANGUAGE TABS (إذا Multiple Languages Enabled):
- Tabs: Coptic | Arabic | English
- كل Tab: Independent Editor Instance
- Sync Scroll: Toggle
- Copy from Language: Button "نسخ من العربية" إلخ

RESPONSIVE: Mobile = Tabs (Editor / Preview / Settings)، Stacked
THEMES: Standard + Liturgical Season Accents
ACCESSIBILITY: Toolbar Keyboard Nav، ARIA على Custom Blocks، Focus Management
```