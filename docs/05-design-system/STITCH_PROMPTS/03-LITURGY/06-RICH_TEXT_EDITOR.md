# Stitch Prompt: Liturgy - Rich Text Editor (Church Extensions)

## CONTEXT
- **Application**: Liturgy Presentation
- **Component**: Rich Text Editor (محرر النصوص الغني مع امتدادات كنسية)
- **Usage**: Content Management في Control Panel
- **Framework**: Tiptap (Headless، Extensible)
- **User Role**: Priest، Deacon، Controller (Permissions: liturgy:create، liturgy:update)

## FUNCTIONALITY
- **Primary Purpose**: إنشاء وتحرير المحتوى الليتورجي مع دعم كامل للغة القبطية، المراجع الكتابية، تدوين الألحان، والتعليمات الطقسية
- **Key Features**:
  - Standard Rich Text (Bold، Italic، Lists، Headings، Links، Images، Tables، Blockquotes، Code Blocks)
  - Church Extensions:
    - Scripture Reference Linking (مراجع كتابية مع Tooltip)
    - Coptic Text Support (نص قبطي مع خط قبطي، RTL/LTR Auto)
    - Hymn Notation (تدوين الألحان: Neumes، Western، Numbered)
    - Rubric/Instruction Blocks (تعليمات طقسية - نص أحمر)
    - Cantor Notes (ملاحظات للمرتّل - نص أزرق)
    - Congregation Responses (ردود الشعب - Bold، Center)
    - Seasonal Markers (علامات موسمية)
    - Audio Embedding (تلاوة/ترتيل)
  - Multi-language Tabs (Coptic / Arabic / English)
  - Live Preview Split View
  - Auto-save + Version History

## LAYOUT STRUCTURE
- **Editor**: Full-width Toolbar + Content Area (Min-h-[500px])
- **Toolbar**: Grouped Sections (Standard | Church | Media | Format | History)
- **Sidebar**: Settings (Type، Season، Languages، Media، Timing، Publishing)
- **Preview**: Live Render (Styled كما في Presentation Mode)

## CHURCH EXTENSIONS DETAILS

### 1. Scripture Reference (مرجع كتابي)
- Trigger: `/scripture` أو Button في Toolbar
- Modal: Search Bible (Book، Chapter، Verse، Version: Arabic/English/Coptic)
- Insert: Link مع `data-scripture="John 3:16"`، Tooltip على Hover يظهر الآية كاملة
- Render: Underlined، Color=Primary، Click → Tooltip/Modal مع الآية الكاملة

### 2. Coptic Text (نص قبطي)
- Trigger: `/coptic` أو Toggle في Toolbar
- Behavior: يغير Font إلى `font-coptic`، Direction Auto (RTL للقبطي)
- Placeholder: "اكتب النص القبطي هنا..."
- Keyboard: Coptic Keyboard Support (إذا متاح)

### 3. Hymn Notation (تدوين الألحان)
- Trigger: `/hymn` أو Button
- Modal: Select Notation Type (Neumes / Western / Numbered / Byzantine)
- Input: Textarea مع Custom Keyboard (Neume Symbols، Note Symbols)
- Render: SVG/MEI Viewer، Playback Audio (إذا MEI)
- Export: MusicXML / MEI / PDF

### 4. Rubric/Instruction (تعليمات طقسية)
- Trigger: `/rubric` أو Button (أيقونة ورقة حمراء)
- Block: خلفية حمراء خفيفة، نص أحمر، Italic، Prefix "📝 "
- Content: تعليمات للكاهن/الشمامسة (مثال: "يضع الكاهن البخور..."، "يرفع الكاهن الصليب...")
- Render: Distinguished من النص العادي

### 5. Cantor Note (ملاحظة المرتّل)
- Trigger: `/cantor` أو Button (أيقونة ميكروفون)
- Block: خلفية زرقاء خفيفة، نص أزرق، Small، Prefix "🎵 "
- Content: توجيهات للمرتل (مثال: "باللحن السنوي"، "بطيء ومدّود")
- Render: Distinguished

### 6. Congregation Response (رد الشعب)
- Trigger: `/response` أو Button (أيقونة سهمين)
- Block: Bold، Center، Prefix "☩ "، خلفية ذهبية خفيفة
- Content: النص الذي يردده الشعب (مثال: "و مع روحك"، "آمين")
- Render: Prominent، Large Text

### 7. Seasonal Marker (علامة موسمية)
- Trigger: `/season` أو Button (أيقونة تقويم)
- Inline Badge: Season Color + Name (مثال: "زمن القيامة")
- Click → يفتح Liturgical Calendar

### 8. Audio Embed (تلاوة/ترتيل)
- Trigger: `/audio` أو Button
- Upload: Audio File (MP3/OGG، Max 50MB)
- Player: Native Controls + Waveform + Speed + Download
- Timestamp Links: `[0:45]` في النص → Seeks Audio

---

## STITCH PROMPT FOR GENERATION (EDITOR TOOLBAR)

```
Create Church Rich Text Editor Toolbar.

TOOLBAR STRUCTURE (Sections مفصولة بـ Divider، Responsive Overflow):

SECTION 1: Standard (أيقونات رمادية، Tooltips):
- Undo/Redo (Ctrl+Z/Y)
- Bold (Ctrl+B) / Italic (Ctrl+I) / Underline / Strikethrough / Code
- Headings: H1 / H2 / H3 (Dropdown)
- Lists: Bullet / Numbered / Task List
- Blockquote / HR / Code Block
- Link (Ctrl+K) / Unlink

SECTION 2: Church Extensions (أيقونات ملونة، أولوية عالية):
- ScriptureRef (أيقونة كتاب، أزرق) → Modal Search Bible
- CopticText (أيقونة حروف قبطية، ذهبي) → Toggle
- HymnNotation (أيقونة نوتة موسيقية، أخضر) → Modal
- Rubric (أيقونة ورقة حمراء، أحمر) → Insert Block
- CantorNote (أيقونة ميكروفون، أزرق فاتح) → Insert Block
- Response (أيقونة سهمين، برتقالي) → Insert Block
- SeasonalMarker (أيقونة تقويم، بنفسجي) → Inline Badge
- AudioEmbed (أيقونة موجة صوتية، أزرق) → Upload/URL

SECTION 3: Media:
- ImageUpload (Drag/Drop، Paste، Unsplash Search)
- VideoEmbed (YouTube/Vimeo/URL)
- FileAttach (PDF/Doc، Max 10MB)

SECTION 4: Format:
- Text Align: Left/Center/Right/Justify (RTL Aware)
- Indent/Outdent
- Clear Formatting
- Superscript/Subscript
- Text Color / Highlight Color

SECTION 5: History & View:
- Undo/Redo (مع History Dropdown)
- Full Screen Toggle
- Split View Toggle (Editor/Preview)
- Word Count / Reading Time
- Language Tabs: Coptic | Arabic | English (إذا Multi-lang Enabled)

TOOLBAR BEHAVIOR:
- Sticky Top على Scroll
- Responsive: Overflow-x-auto على Mobile، Groups قابلة للطي
- Keyboard Shortcuts Tooltips
- Disabled States عند Selection غير مناسب
- Customizable: User يمكن إخفاء/إظهار Groups
```

---

## STITCH PROMPT FOR GENERATION (EDITOR CONTENT AREA)

```
Create Editor Content Area with Church Extensions Rendering.

CONTENT AREA:
- ProseMirror Editor (Tiptap)
- RTL Default، Direction Auto-detect
- Placeholder: "اكتب المحتوى الليتورجي هنا..."
- Min-height: 500px
- Auto-resize
- Spell Check: Arabic + Coptic (Custom Dictionary)

CHURCH EXTENSION NODES RENDERING:

1. ScriptureRef Node:
   - Inline: <a class="scripture-ref" data-ref="John 3:16" href="#">{{text}}</a>
   - Style: underline، text-primary، cursor-help
   - Hover Tooltip: Full Verse (Arabic/English/Coptic)
   - Click: Modal مع الآية الكاملة + نسخ + مشاركة

2. CopticText Node:
   - Block: <div class="coptic-text font-coptic" dir="rtl">{{content}}</div>
   - Style: font-family: var(--font-coptic)، line-height: 2.0
   - Placeholder: نص قبطي بلون Tertiary

3. HymnNotation Node:
   - Block: <div class="hymn-notation">{{svg/mei}}</div>
   - Toolbar: Play/Pause، Speed، Download، Fullscreen
   - MEI/SVG Renderer: Verovio أو Custom

4. Rubric Node:
   - Block: <div class="rubric bg-red-50 border-r-4 border-red-500 p-4 italic text-red-700 rtl">
     <span class="prefix">📝 </span>{{content}}
   </div>
   - Editable: نعم، مع الحفاظ على Style

5. CantorNote Node:
   - Block: <div class="cantor-note bg-blue-50 border-r-4 border-blue-500 p-3 text-sm text-blue-700 rtl">
     <span class="prefix">🎵 </span>{{content}}
   </div>

6. Response Node:
   - Block: <div class="response bg-yellow-50 border-r-4 border-yellow-500 p-4 text-center font-bold text-yellow-800 rtl text-lg">
     <span class="prefix">☩ </span>{{content}}
   </div>

7. SeasonalMarker Node:
   - Inline: <span class="seasonal-marker px-2 py-0.5 rounded-full text-xs font-medium" style="background: var(--brand-primary-light); color: var(--brand-primary);">{{season}}</span>

8. AudioEmbed Node:
   - Block: <div class="audio-embed">
     <audio controls preload="metadata" src="{{src}}"></audio>
     <div class="waveform">{{canvas}}</div>
     <div class="timestamps">{{links}}</div>
   </div>

MULTI-LANGUAGE TABS:
- إذا Settings.languages = [Coptic، Arabic، English]:
  - Tabs: قبطي | عربي | إنجليزي (Sticky Top Editor)
  - كل Tab: Editor Instance مستقل
  - Sync Scroll: Toggle (افتراضي On)
  - Copy Between: Button "نسخ من العربية" → يملأ Tab الحالي
  - Sync Placeholders: Translations

LIVE PREVIEW (Split View):
- Preview Panel (Right، 40%، Sticky، bg-secondary، p-6):
  - Render: نفس Nodes لكن في Presentation Style
  - Font Scale Slider
  - High Contrast Toggle
  - Mode: Single/Dual/Triple/Projector
  - Scroll Sync: Two-way

AUTO-SAVE:
- كل 30 ثانية + على Blur/Tab Change
- Indicator: "Saving..." → "Saved at 10:30 AM"
- Version History: Button → Modal مع Timeline، Restore

KEYBOARD SHORTCUTS:
- Ctrl+S: Save
- Ctrl+Shift+S: Save As
- Ctrl+Z/Y: Undo/Redo
- Ctrl+B/I/U: Bold/Italic/Underline
- Ctrl+K: Link
- Ctrl+Shift+L: Scripture Ref
- Ctrl+Shift+C: Coptic Text
- Ctrl+Shift+H: Hymn Notation
- Ctrl+Shift+R: Rubric
- Ctrl+Shift+N: Cantor Note
- Ctrl+Shift+P: Response
- Ctrl+Enter: New Block
- Tab/Shift+Tab: Indent/Outdent
```

---

## STITCH PROMPT FOR GENERATION (SETTINGS SIDEBAR)

```
Create Editor Settings Sidebar (Collapsible، w-80).

SECTIONS:
1. Basic Info:
   - Title (Required)
   - Content Type: Select (11 Types: Liturgy Prayer، Reading Pastoral، Reading Pauline، Reading Catholic، Reading Acts، Synaxarion، Hymn، Doxology، Responsorial، Sermon، Announcement)
   - Season: MultiSelect (10 Seasons + Ordinary)
   - Coptic Date: Month/Day Pickers
   - Languages: Toggles (Coptic/Ar/En) - يظهر Tab لكل مفعلة

2. Media:
   - Audio Upload: لقراءة/ترتيل (Player في Preview)
   - Image Upload: للأيقونات/الرسوم
   - Hymn Notation File: XML/MEI/MusicXML

3. Timing:
   - Estimated Duration (Minutes)
   - Auto-advance Toggle
   - Transition Type: Fade/Swipe/None

4. Publishing:
   - Status: Draft/Published/Archived
   - Featured Toggle
   - Tags: MultiSelect

5. SEO:
   - Description
   - Keywords

ACTIONS BAR (Sticky Bottom):
- Save Draft (Primary)
- Publish (Success، إذا Draft)
- Preview Full Screen (Ghost)
- Delete (Destructive، AlertDialog)
```