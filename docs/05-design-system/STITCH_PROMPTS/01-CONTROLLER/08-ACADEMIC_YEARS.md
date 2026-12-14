# Stitch Prompt: Controller - Academic Years & Planning

## CONTEXT
- **Application**: Controller
- **Screen**: Academic Years & Planning (السنوات الدراسية والتخطيط)
- **Route**: `/academic`
- **User Role**: Controller، Admin (Permissions: academic:read، academic:manage)
- **Parent Screen**: Dashboard → Years' Planning
- **Child Screens**: Academic Year Detail، Periods Management

## FUNCTIONALITY
- **Primary Purpose**: إدارة السنوات الدراسية، الفترات (دراسة، مراجعة، امتحانات، إجازة)
- **Key Actions**: 
  - Add Academic Year (Name، Start/End Date)
  - Set Current Year (واحد فقط)
  - Archive/Activate Year
  - Manage Periods (Drag/Drop Reorder، Dates، Types)
- **Data Displayed**: Years List مع Current Badge، Periods Timeline

## LAYOUT STRUCTURE
- **Layout**: AppLayout
- **Tabs**: Years | Current Year Planning
- **Years List**: Cards/Table مع Actions
- **Planning View**: Timeline Visual للفترات

## STITCH PROMPT FOR GENERATION
```
Create Academic Years & Planning page.

LAYOUT:
- AppLayout + Main
- Tabs: Years List | التخطيط الحالي

YEARS LIST:
- Header: "السنوات الدراسية" + Button "إضافة سنة" → AddYearModal
- AddYearModal (Size: md):
  * Name: "2026-2027"
  * Start/End Date: DatePicker
  * Save
- Years Grid (Grid Gap-4):
  * Card: bg-secondary، Border، Rounded-xl، P-5
  * Header: Flex Justify-between
    - Name: Heading-md
    - Badge: Current (Success) / Archived (Warning) / Active (Default)
  * Dates: "من 1 سبتمبر 2026 إلى 30 يونيو 2027" - Label-sm Text-tertiary
  * Progress Bar: بناءً على التاريخ الحالي
  * Actions: Set Current، Edit، Archive/Activate، Delete، View Periods

PLANNING TAB (السنة الحالية):
- Timeline Visual (Horizontal Scroll على Mobile، Horizontal على Desktop):
  * Periods ك Blocks متتالية عرضياً
  * كل Period: Width نسبي للمدة، Color حسب Type
    - Study: Primary Blue
    - Review: Warning Yellow
    - Exams: Error Red
    - Break: Secondary Gray
    - Custom: Custom Color
  * Block: Label (Name)، Dates، Duration، Type Badge
  * Drag/Drop لإعادة الترتيب
  * Click Period → EditPeriodModal
- Add Period Button: Floating أو في Header
- EditPeriodModal:
  * Name، Type (Select: Study/Review/Exams/Break/Custom)، Start/End Date، Color، Save
  * Validation: No Overlap، Within Year Dates

RESPONSIVE:
- Mobile: Timeline = Horizontal Scroll، Cards Stacked
- Desktop: Timeline Horizontal، Grid لـ Years

THEMES: Standard + Liturgical (Exam Period = Season Color)
ACCESSIBILITY: Keyboard Drag/Drop، Date Picker Accessible
```