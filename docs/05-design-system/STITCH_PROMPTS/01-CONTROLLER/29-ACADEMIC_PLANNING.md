# Stitch Prompt: Controller - Academic Planning (Years، Periods، Timeline)

## CONTEXT
- **Application**: Controller
- **Screens**: Academic Years List، Year Detail، Periods Management، Timeline View
- **Route**: `/academic` (Tabs: Years، Planning، Timeline)
- **User Role**: Controller، Admin (Permissions: academic:read، academic:manage)

---

## STITCH PROMPT FOR GENERATION (ACADEMIC YEARS LIST)

```
Create Academic Years List Page.

LAYOUT:
- AppLayout + Main
- Header: "السنوات الدراسية" + Button "إضافة سنة" → AddYearModal
- Years Grid (Grid Gap-4، Responsive):
  * Year Card (bg-secondary، Border، Rounded-xl، p-5، Hover:bg-tertiary):
    - Header: Flex Justify-between Items-start
      * Name: Heading-lg ("2026-2027")
      * Badge: Current (Success) / Active (Default) / Archived (Warning)
    - Dates: "من 1 سبتمبر 2026 إلى 30 يونيو 2027" (Label-sm Text-tertiary)
    - Progress Bar: بناءً على اليوم الحالي (Green إذا في Study، Yellow في Review، Red في Exams، Gray في Break)
    - Stats (Grid 3 cols): فترات، امتحانات، فصول
    - Actions: Set Current، View Periods، Edit، Archive/Activate، Delete
- Empty State: "لا توجد سنوات دراسية" + "إضافة أول سنة"

ADD YEAR MODAL (Size: md):
- Name: "2026-2027"
- Start/End Date: DatePickers
- Auto-create Default Periods: Toggle (Default: On)
- Save → Toast → Refresh Grid

RESPONSIVE: Mobile = Stacked Cards، Tablet/Desktop = Grid
RTL/LTR: RTL Default
THEMES: Current Year = Primary Border + Glow
```

---

## STITCH PROMPT FOR GENERATION (PERIODS MANAGEMENT - YEAR DETAIL)

```
Create Periods Management (Click "View Periods" على Year Card).

LAYOUT:
- AppLayout + Main (أو Modal xl)
- Header: "فترات السنة: 2026-2027" + Button "إضافة فترة" → AddPeriodModal
- Timeline View (Default، Horizontal Scroll على Mobile):
  - Periods ك Blocks متتالية عرضياً (عرض نسبي للمدة)
  - كل Period Block (bg-secondary، Border، Rounded-xl، p-4، Min-w-[200px]، Flex Flex-col):
    - Header: Flex Justify-between
      * Type Badge: Study (Primary) / Review (Warning) / Exams (Error) / Break (Gray) / Custom (Purple)
      * Drag Handle (للترتيب)
    - Name: Heading-sm
    - Dates: "1 سبتمبر - 15 نوفمبر" (Label-sm Text-tertiary)
    - Duration: "11 أسبوع" (Label-xs Text-tertiary)
    - Progress: إذا Current → Progress Bar
    - Actions: Edit، Delete، Move Up/Down
  - Drag/Drop لإعادة الترتيب (React Beautiful DND)
  - Connecting Lines بين Blocks
- List View (Toggle): DataTable مع نفس البيانات

ADD/EDIT PERIOD MODAL (Size: md):
- Name: Input
- Type: Select (Study/Review/Exams/Break/Custom)
- Start/End Date: DatePickers (Validation: Within Year، No Overlap)
- Color: Color Picker (Per Type Defaults)
- Order: Number Input (Auto-calculated)
- Save → Validates No Overlap → Toast → Refresh

DRAG/DROP: على Drop → Validate New Order → API → Toast → Refresh

RESPONSIVE: Mobile = Horizontal Scroll Timeline، Stacked Cards List
RTL/LTR: RTL Default، Timeline RTL Flow
ACCESSIBILITY: Keyboard Drag/Drop Alternative، DatePicker Accessible
```

---

## STITCH PROMPT FOR GENERATION (ACADEMIC TIMELINE VIEW)

```
Create Academic Timeline View (Visual Planning).

LAYOUT:
- AppLayout + Main
- Header: "الخط الزمني الأكاديمي" + Year Selector (Required) + View Toggle (Timeline / Calendar / List)
- Filters: Period Types Checkboxes، Show Events Toggle

TIMELINE (Horizontal، Scrollable، Sticky Year Header):
- Canvas (SVG أو Canvas-based، Horizontal Scroll):
  - Year Axis: Top، Months Labels
  - Period Bars: Horizontal Bars (Height=60px، Y-position ثابت)
    * Color: حسب Type (Study=Primary، Review=Warning، Exams=Error، Break=Gray)
    * Width: نسبي للمدة (Days/Total Days * Canvas Width)
    * Label: Name + Dates (إذا Width يسمح)
    * Hover: Tooltip مع Full Details
    * Click → Period Detail Modal
    * Current Period: Pulse Animation + Border
  - Events Layer (إذا Enabled):
    * Events ك Dots على Axis (Color=CalendarType)
    * Click → Event Detail
  - Exams Layer:
    * Exam Icons على Dates (Icon=FileText، Color=Subject Color)
  - Today Marker: Vertical Line (Red، Animated Pulse، "اليوم")
  - Legend: Bottom Fixed (Types، Events، Exams، Today)

CALENDAR VIEW (Toggle):
- Month Grid (Month per Row، 3 Months per Row على Desktop)
- Periods ك Colored Bars في Cells
- Click Cell → Day Detail

LIST VIEW (Toggle):
- DataTable: Period، Type، Dates، Duration، Status، Actions

FILTERS SIDEBAR (Collapsible):
- Period Types: Checkboxes
- Date Range
- Show: Events، Exams، Holidays

RESPONSIVE: Mobile = Horizontal Scroll Canvas، Stacked Controls
RTL/LTR: RTL Default، Timeline RTL Flow
THEMES: Liturgical Season Colors للـ Periods إذا Applicable
ACCESSIBILITY: Keyboard Nav Canvas، Screen Reader للـ Periods
```

---

## STITCH PROMPT FOR GENERATION (ACADEMIC SETTINGS INTEGRATION)

```
Integration مع Settings Academic Tab:
- Default Periods Template: يُستخدم عند Create Year جديد
- Grade Scale: يُستخدم في Exams/Results
- Pass Threshold: يُستخدم في Results
- Behavior Default: يُستخدم في Member Creation
```