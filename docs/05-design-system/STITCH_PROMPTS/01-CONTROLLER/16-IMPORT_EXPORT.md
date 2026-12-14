# Stitch Prompt: Controller - Import & Export

## CONTEXT
- **Application**: Controller
- **Screen**: Import & Export (الاستيراد والتصدير)
- **Route**: `/import-export`
- **User Role**: Controller، Admin (Permissions: import_export:import، import_export:export، import_export:generate_qr)
- **Parent Screen**: Dashboard → Tools → Import/Export

## FUNCTIONALITY
- **Primary Purpose**: استيراد البيانات من Excel/CSV، تصدير بصيغ متعددة، توليد QR Codes
- **Key Actions**: 
  - Import Members/Classes/Events (Excel Template Download، Validation، Preview، Confirm)
  - Export (8 Formats: Excel، Titles، Names، Names Directory، QRs، QR Card، Images، Files)
  - QR Generation (Individual، Bulk Cards، Stickers)

## LAYOUT STRUCTURE
- **Layout**: AppLayout
- **Tabs**: Import | Export | QR Codes
- **Import**: Stepper (Select Type → Download Template → Upload → Validate → Confirm)
- **Export**: Wizard (Select Data → Select Format → Select Columns → Options → Generate)
- **QR Codes**: Generator مع Preview

## STITCH PROMPT FOR GENERATION
```
Create Import & Export page.

LAYOUT:
- AppLayout + Main
- Tabs: Import | Export | QR Codes

IMPORT TAB:
- Header: "استيراد البيانات" + Subtitle
- Stepper (3 Steps):
  Step 1 - Select Data Type:
    * Cards Grid: Members، Classes، Events
    * Each Card: Icon، Title، Description، Template Download Button
    * Selection: Radio Style، Next
  Step 2 - Upload & Validate:
    * FileUpload: Drag & Drop، Accept .xlsx/.csv، Max 10MB
    * Template Structure Info: Required Columns، Optional Columns، Examples
    * Upload → Validation Progress Bar → Results
    * Validation Results Table:
      - Row: Row Number، Status (Valid/Warning/Error)، Details، Actions
      - Filters: Show All/Valid/Warning/Error
      - Bulk: Fix All Warnings، Remove Errors
    * Continue Button (Disabled إذا Errors > 0 و لا Force)
  Step 3 - Confirm & Import:
    * Summary: Total Rows، Valid، Warnings، Skipped
    * Options: Skip Duplicates، Update Existing، Create Missing Relations
    * Start Import → Progress Bar مع Live Logs
    * Completion: Success Count، Errors، Download Error Report

EXPORT TAB:
- Header: "تصدير البيانات" + Subtitle
- Wizard (4 Steps):
  Step 1 - Data Source: Radio Cards (Members، Classes، Events، Attendance، Grades، Missing، Custom Query)
  Step 2 - Format: Grid Cards (8 Formats)
    * Excel (xlsx): Full Data، Multiple Sheets
    * Titles: Names Only (Formatted)
    * Names: First/Last Separate Columns
    * Names Directory:Formatted для Printing
    * QRs: QR Codes في Excel
    * QR Card: Printable Cards (Avery Template)
    * Images: ZIP مع Member Photos
    * Files: ZIP مع Attachments
  Step 3 - Options (بناءً على Format):
    * Columns: All / Select Specific (MultiSelect مع Search)
    * Names: Single Column / Separate Columns
    * Include Family: Yes/No
    * Date Range Filter (إذا Applicable)
    * Grouping/Sorting Options
  Step 4 - Generate:
    * Progress، Download Button عند الانتهاء
    * History: Recent Exports List مع Download Links

QR CODES TAB:
- Header: "توليد QR Codes" + Subtitle
- Generator:
  * Data Source: Select (Members، Classes، Events، Custom)
  * Selection: MultiSelect (Searchable، Filter by Class/Event) أو All
  * Template: Card / Badge / Sticker / Simple
  * Options:
    - Include: Name، Photo، Class/Event، ID
    - Size: Small/Medium/Large
    - Error Correction: L/M/Q/H
    - Logo: Church Logo (Center، 20%)
    - Batch: Generate All / Selected
  * Preview: Grid of QR Cards (Real-time)
  * Actions: Download ZIP (PNGs)، Download PDF (Print Ready)، Print Direct

RESPONSIVE: Mobile = Stacked Steps، Sidebar = Sheet للـ Tabs
THEMES: Standard
ACCESSIBILITY: File Upload ARIA، Progress Live Region، Preview Accessible
```