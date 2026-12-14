# Stitch Prompt: Controller - Missing Students

## CONTEXT
- **Application**: Controller
- **Screen**: Missing Students (الطلاب المتغيبون)
- **Route**: `/missing-students`
- **User Role**: Controller، Admin، Teacher (Permissions: missing_students:read، missing_students:create، missing_students:assign، missing_students:complete)
- **Parent Screen**: Dashboard → Missing Students
- **Child Screens**: Create Missing Task Modal (9 Sections)، Task Detail

## FUNCTIONALITY
- **Primary Purpose**: إدارة مهام المتابعة للطلاب المتغيبين
- **Key Actions**: 
  - Add New Task (9-Section Modal: Owner، Members، Method، Time، Reason، Status، Repeat، Actions، Confirm)
  - Reports (Filters، Export)
  - Search، Filter (Date، Type، Status، Reason، Owner، Classes)
  - Export Excel
  - Status Toggle Button على كل صف
  - Multi-user Assignment Logic
- **Data Displayed**: Table: Image، Name، Owner، Date/Time، Status Date، Reason، Type، Status، Toggle، Actions

## LAYOUT STRUCTURE
- **Layout**: AppLayout
- **Header Actions**: Add New (Primary)، Reports (Secondary)، Search، Filter، Export
- **Main Table**: DataTable مع Status Toggle Button، Row Actions (Read، Edit، Delete)

## STITCH PROMPT FOR GENERATION
```
Create Missing Students management page.

LAYOUT:
- AppLayout + Main
- Actions Bar: Add New (Primary) → CreateTaskWizard، Reports (Secondary)، Search، Filter، Export

CREATE TASK WIZARD (9 Sections، Size: xl، Stepper):
Step 1 - Owner: Select User (Controller/Teacher)، Multi-Select ممكن
Step 2 - Members: MultiSelect Members (Searchable، Filter by Class)، Selected Chips
Step 3 - Method: Select (Visit، Call، Message، WhatsApp، Email، Other)
Step 4 - Time: DateTimePicker (Due Date/Time)
Step 5 - Reason: Select (Absence، Mass، Confession، Other) + Custom Text
Step 6 - Status: Initial Status (Pending/In Progress)
Step 7 - Repeat: Toggle، Pattern (Daily/Weekly/Monthly/Custom)، End Date
Step 8 - Actions: Checklist of Actions (Pre-defined + Custom)
Step 9 - Confirm: Summary، Save

MISSING TASKS TABLE (DataTable):
- Columns: 
  1. Image (Avatar 32px)
  2. Name (Bold)
  3. Owner (Avatar+Name)
  4. Date/Time (Formatted)
  5. Status Date (إذا Completed)
  6. Reason (Badge: Type Color)
  7. Type (Badge)
  8. Status: Toggle Button (Pending ↔ In Progress ↔ Completed) مع Color Coding
  9. Actions: View، Edit، Delete
- Row Click → Detail Modal (Full Info، Status History، Action Logs)
- Filter: Date، Type، Status، Reason، Owner، Classes
- Export: Excel مع خيارات Columns

MULTI-USER LOGIC:
- Task مع Multiple Owners: كل Owner يرى Task في "My Missing"
- Status Toggle: يغير حالة Owner الحالي فقط
- Task Completed: فقط عندما ALL Owners يكملون
- Reports: تظهر Progress لكل Owner

RESPONSIVE: Mobile = Cards، Tablet/Desktop = Table
THEMES: Standard + Liturgical (Reasons لها ألوان)
ACCESSIBILITY: Toggle Button ARIA، Keyboard Navigation
```