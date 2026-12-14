# Stitch Prompt: Controller - Exams & Results

## CONTEXT
- **Application**: Controller
- **Screens**: Exams (الامتحانات)، Results (النتائج)، Correcting Results (تصحيح النتائج)
- **Routes**: `/exams`، `/results`، `/corrections`
- **User Role**: Controller، Admin، Teacher (Permissions: exams:read، exams:enter_grades، results:read، results:approve_correction)
- **Parent Screen**: Dashboard → Exams/Results/Corrections

## FUNCTIONALITY - EXAMS
- **Primary Purpose**: إدارة الامتحانات، المواد، إدخال الدرجات
- **Key Actions**: 
  - Add Exam (Title، Subject، Academic Year، Term، Date، Max/Min Score، Weight، Classes)
  - Subjects Management (CRUD)
  - Grade Entry (Single/Bulk/Import Excel)
  - Grade Validation (Range، Required)
- **Data Displayed**: Exams List، Grade Entry Grid/Table

## FUNCTIONALITY - RESULTS
- **Primary Purpose**: عرض النتائج، تصدير، إعدادات العرض
- **Key Actions**:
  - Filter by Term/Year/Class
  - Student Detail View
  - Class View (Rankings)
  - Export (8 Formats)
  - Settings (Show Rank، Show Average، Grade Scale)
  - Percentage Calculation

## FUNCTIONALITY - CORRECTIONS
- **Primary Purpose**: طلبات تصحيح الدرجات، موافقة/رفض/إعادة تصحيح
- **Key Actions**:
  - View Correction Requests
  - Approve/Reject/Re-grade
  - History

## LAYOUT STRUCTURE
- **Exams**: Tabs: Exams List | Subjects | Grade Entry
- **Results**: Tabs: Term Selector | View (Student/Class) | Settings | Export
- **Corrections**: Table مع Status Badges، Actions

## STITCH PROMPT FOR GENERATION (EXAMS)
```
Create Exams Management page.

LAYOUT:
- AppLayout + Main
- Tabs: List | Subjects | Grade Entry

EXAMS LIST:
- Header: "الامتحانات" + Button "إضافة امتحان" → AddExamModal
- AddExamModal (Size: lg):
  * Title، Subject (Select/Create)، Academic Year (Select)، Term (Select)
  * Date، Max Score، Min Score، Weight
  * Target Classes: MultiSelect (Required)
  * Save
- Exams Table:
  * Columns: Title، Subject، Year/Term، Date، Max/Min، Classes Count، Actions
  * Actions: View، Edit، Delete، Enter Grades، Import Grades، Export Grades

SUBJECTS TAB:
- Simple CRUD Table: Name، Code، Description، Actions

GRADE ENTRY (Click "Enter Grades" على Exam):
- Header: Exam Title، Subject، Term، Class Selector (إذا Multi-Class)
- Entry Modes (Tabs): Single | Bulk | Import
- Single Mode: Search Member → Form (Score، Notes) → Save
- Bulk Mode: DataTable مع Inline Editing
  * Columns: Member (Avatar+Name)، Score Input (Validation: Min-Max)، Notes، Status
  * Keyboard Navigation: Enter/Tab/Arrow Keys
  * Auto-save على Blur أو Debounced
  * Validation: Red Border إذا خارج النطاق
  * Bulk Actions: Fill Down، Clear، Validate All
- Import Mode: FileUpload (Excel Template) → Preview → Confirm → Import
  * Template Download Button
  * Validation Errors Report

THEMES: Standard + Seasonal (Exams Period = Season Color)
ACCESSIBILITY: Keyboard Navigation في Bulk Entry، Screen Reader لأخطاء Validation
```

## STITCH PROMPT FOR GENERATION (RESULTS)
```
Create Results Display page.

LAYOUT:
- AppLayout + Main
- Header: "النتائج" + Term Selector (Required، Select مع Year/Term) + Class Selector + View Toggle (Student/Class)

STUDENT VIEW (Default):
- Search/Filter: Name/Class/Subject
- DataTable:
  * Columns: Rank، Member (Avatar+Name)، Class، Subjects Scores (Dynamic Columns)، Total، Average، Percentage، Grade، Actions
  * Row Click → StudentDetailModal (Full Transcript)
  * Pagination

CLASS VIEW:
- Class Selector (إذا Multi)
- Summary Cards: Class Average، Highest، Lowest، Pass Rate
- Rankings Table: Rank، Member، Scores، Total، Average، Percentage
- Charts: Bar Chart (Score Distribution)، Line Chart (Trends)

SETTINGS (Modal):
- Display Options: Show Rank، Show Average، Show Percentage، Show Grade
- Grade Scale: Custom Ranges (A+، A، B+، إلخ) أو Numeric
- Pass/Fail Threshold
- Decimal Places

EXPORT (Button في Header):
- ExportModal: 8 Formats (Excel، PDF، CSV، Word، HTML، JSON، XML، Print)
- Options: Columns، Include Rank، Include Average، Group by Class
```

## STITCH PROMPT FOR GENERATION (CORRECTIONS)
```
Create Corrections Management page.

LAYOUT:
- AppLayout + Main
- Header: "تصحيح النتائج" + Filter: Status (Pending/Approved/Rejected)، Date Range

CORRECTIONS TABLE:
- Columns: Request ID، Member، Exam، Old Score، New Score، Reason، Status، Requested By، Date، Actions
- Status Badges: Pending (Warning)، Approved (Success)، Rejected (Error)، Re-graded (Info)
- Actions (بناءً على Status):
  * Pending: Approve (Green)، Reject (Red)، Request Re-grade (Blue)
  * Approved: View Details
  * Rejected: View Details، Re-open (إذا Permission)
- Detail Modal (Click Row):
  * Full Info: Member، Exam، Old/New Score، Reason، Requester، Reviewer، Notes
  * Approve: Confirm New Score → Update Grade → Toast
  * Reject: Reason Input → Toast
  * Re-grade: New Score Input → Update → Toast

RESPONSIVE: Mobile = Cards، Tablet/Desktop = Table
THEMES: Standard
ACCESSIBILITY: Keyboard Navigation، Focus Management
```