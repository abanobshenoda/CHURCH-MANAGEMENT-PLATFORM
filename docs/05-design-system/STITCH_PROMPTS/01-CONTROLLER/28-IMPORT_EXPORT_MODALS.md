# Stitch Prompt: Controller - Import/Export Modals (Details)

## CONTEXT
- **Application**: Controller
- **Screens**: Import Wizard، Export Wizard، QR Generator Modals
- **Route**: `/import-export` (Tabs: Import، Export، QR Codes)
- **User Role**: Controller، Admin (Permissions: import_export:import، import_export:export، import_export:generate_qr)

---

## STITCH PROMPT FOR GENERATION (IMPORT WIZARD - 3 STEPS)

```
Create Import Wizard Modal (3 Steps).

MODAL STRUCTURE:
- Size: xl (max-w-4xl)، Max-h-[95vh]، Mobile=Sheet
- Header: Stepper (3 Steps)، Title "استيراد البيانات"، Close
- Content: Step Container

STEP 1: اختيار نوع البيانات
- Cards Grid (3 Cards، Gap-4):
  * Members Card: Icon=Users، Title="الأعضاء"، Desc="بيانات الشمامسة وعائلاتهم"، Template Download Button
  * Classes Card: Icon=GraduationCap، Title="الفصول"، Desc="الفصول ومعلميها وأعضائها"، Template Download
  * Events Card: Icon=Calendar، Title="الفعاليات"، Desc="الفعاليات وأنواعها وحضورها"، Template Download
- Selection: Radio Style (Card Border Highlight عند Selection)
- Next Button: Disabled حتى Selection

STEP 2: رفع الملف والتحقق
- FileUpload: Drag & Drop Area، Accept .xlsx/.csv، Max 10MB
- Template Info Accordion:
  * Required Columns: List مع Types
  * Optional Columns: List
  * Example Row: Table
- Upload → Validation Progress (Steps: Reading → Validating Rows → Checking Relations → Complete)
- Results Table:
  * Columns: Row، Status (Success/Warning/Error)، Details، Actions
  * Filters: All/Success/Warning/Error
  * Bulk Actions: Fix Warnings، Remove Errors، Download Error Report
- Continue Button: Disabled إذا Errors > 0 (إلا Force Import Option)

STEP 3: التأكيد والاستيراد
- Summary Cards: Total Rows، Valid، Warnings، Skipped
- Options:
  * Skip Duplicates (Default: On)
  * Update Existing (Default: Off)
  * Create Missing Relations (Default: On)
  * Force Import (إذا Errors، Danger Zone)
- Start Import → Progress Modal:
  * Steps: Reading → Validating → Processing → Saving → Verifying
  * Live Logs: Expandable، Color Coded
  * Cancel Button (إذا Long Running)
- Completion: Success/Error Counts، Download Error Report، Close

RESPONSIVE: Mobile=Sheet، Desktop=Modal
```

---

## STITCH PROMPT FOR GENERATION (EXPORT WIZARD - 4 STEPS)

```
Create Export Wizard Modal (4 Steps).

MODAL STRUCTURE:
- Size: xl (max-w-4xl)، Steps: 4

STEP 1: مصدر البيانات
- Radio Cards (Gap-4):
  * Members: "بيانات الأعضاء"
  * Classes: "بيانات الفصول"
  * Events: "بيانات الفعاليات"
  * Attendance: "بيانات الحضور"
  * Grades: "الدرجات والنتائج"
  * Missing: "المتغيبين"
  * Custom Query: "استعلام مخصص" → يفتح Query Builder

STEP 2: تنسيق التصدير (8 Formats)
- Grid Cards (2x4، Gap-4):
  * Excel (.xlsx): Full Data، Multiple Sheets، Formatting
  * Titles: "الألقاب فقط" (Formatted للطباعة)
  * Names: "الأسماء فقط" (First/Last Separate Columns)
  * Names Directory: "دليل الأسماء" (Formatted للطباعة، مع-families)
  * QRs: "رموز QR" (في Excel مع Data)
  * QR Card: "بطاقات QR" (Print Ready، Avery Template)
  * Images: "الصور" (ZIP مع Member Photos)
  * Files: "الملفات المرفقة" (ZIP)
- Selection: Single Format (Radio)

STEP 3: الخيارات (Dynamic بناءً على Format + Source)
- Columns: All / Select Specific (MultiSelect مع Search، Groups)
- Names Format: Single Column / Separate Columns (First/Second/Third/Fourth)
- Include Family: Yes/No
- Date Range: Preset + Custom (إذا Applicable)
- Grouping: None / By Class / By Family / By Event
- Sorting: Multi-column Sort Builder
- Filters: نفس Filters الـ List View

STEP 4: التوليد
- Progress: Generating → Processing → Packaging → Ready
- Result: Download Button، File Size، Expires In (24h)
- History: Recent Exports List مع Download Links

RESPONSIVE: Mobile=Sheet، Desktop=Modal
```

---

## STITCH PROMPT FOR GENERATION (QR CODE GENERATOR MODAL)

```
Create QR Code Generator Modal.

MODAL STRUCTURE:
- Size: xl (max-w-4xl)
- Header: "توليد رموز QR" + Close
- Layout: Split (Generator Left، Preview Right)

GENERATOR PANEL:
1. مصدر البيانات:
   - Radio: Members / Classes / Events / Custom Text
   - إذا Members: MultiSelect (Searchable، Filter by Class/Status) أو All
   - إذا Classes: MultiSelect Classes
   - إذا Events: MultiSelect Events
   - إذا Custom: Textarea (One per line)

2. القالب (Template):
   - Radio Cards:
     * Simple: QR فقط
     * Card: QR + Name + Class/Event
     * Badge: QR + Name + Photo (Badge Size)
     * Sticker: QR + Minimal Info (للملصقات)
   - Preview لكل قالب

3. الخيارات:
   - Include: Name، Photo، Class/Event، ID، Custom Fields
   - Size: Small (64px) / Medium (128px) / Large (256px) / Custom
   - Error Correction: L (7%) / M (15%) / Q (25%) / H (30%)
   - Logo: Church Logo (Center، 20%)، Custom Logo Upload
   - Colors: Foreground/Background Color Pickers
   - Margin: Number Input (Default: 4 modules)

3. Batch Options:
   - Generate All Selected / Individual Files
   - Naming: {name}_{id}.png / {id}.png / Custom Pattern
   - ZIP Output: Single ZIP / Individual Files

PREVIEW PANEL (Right، Sticky):
- Live Grid of QR Cards (Updates Real-time)
- Zoom Slider
- Single QR Click → Enlarged Modal مع Download Button
- Test Scan: "اختبر المسح" → يفتح QR Scanner

ACTIONS:
- "توليد الكل" → Progress → Download ZIP
- "معاينة PDF" → يفتح Print-Ready PDF (Avery Layouts)
- "طباعة مباشرة" → Window Print

RESPONSIVE: Mobile=Sheet، Desktop=Split
RTL/LTR: RTL Default
ACCESSIBILITY: Color Contrast للـ QR Colors، Live Preview ARIA
```

---

## STITCH PROMPT FOR GENERATION (QR SCANNER MODAL)

```
Create QR Scanner Modal (استخدام Camera API).

MODAL STRUCTURE:
- Size: lg (max-w-lg)، Full Screen على Mobile
- Header: "مسح QR Code" + Torch Button + Flip Camera + Close
- Camera View: Full Area (Aspect-video)
- Overlay:
  * Scan Frame: Rounded Square (70% width)، Animated Border
  * Instruction: "وجه الكاميرا نحو QR Code"
  * Corner Brackets: Animated
- Controls (Bottom):
  * Torch Toggle
  * Flip Camera (Front/Back)
  * Gallery Import (اختياري: اختر صورة من الجهاز)
- على Scan Success:
  * Vibration + Sound
  * Result Modal: Parsed Data (Member ID، Event ID، إلخ)
  * Actions: "فتح التفاصيل" / "تسجيل حضور" / "نسخ" / "مسح آخر"
- على Error: "QR غير صالح" + Retry
- Permissions: Camera Permission Handling (Request، Denied Fallback)

RESPONSIVE: Mobile=Full Screen، Desktop=Modal
THEMES: High Contrast للـ Scan Frame
ACCESSIBILITY: Camera Permission ARIA، Sound/Vibration Toggle
```