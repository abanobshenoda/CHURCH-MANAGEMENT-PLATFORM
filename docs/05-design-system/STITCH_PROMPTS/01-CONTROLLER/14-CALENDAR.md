# Stitch Prompt: Controller - Calendar

## CONTEXT
- **Application**: Controller
- **Screen**: Calendar (التقويم)
- **Route**: `/calendar`
- **User Role**: جميع الأدوار (Permissions: events:read)
- **Parent Screen**: Dashboard → Calendar

## FUNCTIONALITY
- **Primary Purpose**: عرض موحد للأحداث، الفعاليات، الامتحانات، الفترات الدراسية
- **Key Actions**: 
  - Views: Month / Week / Day / Agenda
  - Event Click → Detail Modal
  - Drag/Drop لتغيير تواريخ الأحداث (إذا Permission)
  - Filters: Calendar Types، Event Sources (Events، Exams، Academic Periods)
  - Quick Add: Click on Date → Add Event Mini Modal

## LAYOUT STRUCTURE
- **Layout**: AppLayout
- **Header**: View Selector (Month/Week/Day/Agenda)، Today Button، Date Picker، Filters
- **Sidebar (Collapsible)**: Filters، Calendars List (Toggle Visibility)
- **Main**: Calendar Grid (FullCalendar-style)

## STITCH PROMPT FOR GENERATION
```
Create Calendar page for Controller app.

LAYOUT:
- AppLayout + Main
- Header (Sticky، Flex Gap-4 Flex-wrap):
  * View Selector: Segmented Control (Month / Week / Day / Agenda)
  * Today Button: Secondary "اليوم" → Jump to Current Date
  * Date Picker: Month/Year Dropdown أو Mini Calendar
  * Filters Button: Secondary "فلاتر" + FilterIcon → Opens Sidebar
- Sidebar (Right، Collapsible w-72، z-30):
  * Calendars List: Checkbox per Source
    - Events (Calendar Types Colors)
    - Exams (Subject Colors)
    - Academic Periods (Type Colors)
    - Liturgical (Season Colors)
  * Each: Color Dot + Name + Event Count Badge
  * Master Toggle: All/None

CALENDAR GRID (Month View Default):
- Library: FullCalendar أو Custom Grid
- Header: Days (Sun-Sat أو Sat-Fri حسب RTL)
- Weeks: 6 Rows
- Day Cell: Min-h-[120px]، Relative، Border، Hover:bg-tertiary
  * Day Number: Top-left (RTL: Top-right)، Label-md، Current Day: bg-primary text-inverse
  * Events: Flex-col Gap-1، Max 3 Visible + "+N More" Link
  * Event Chip: h-5، px-2، Rounded، Text-xs، bg=CalendarType Color، Text=Contrast، Truncate
  * Click Day → Agenda View لهذا اليوم
  * Click Event → Event Detail Modal
  * Drag Event (إذا Permission) → Update Date API

WEEK/DAY VIEWS:
- Time Slots: 30min أو 60min
- Events ك Blocks مع Height نسبي للمدة
- All Day Events في Top Bar
- Scrollable Time Column

AGENDA VIEW:
- List Grouped by Date
- Date Header: Heading-sm، Date Full
- Events: Cards مع Time، Title، CalendarType Badge

QUICK ADD EVENT (Click Empty Cell أو "+" على Cell):
- Mini Modal (Size: sm، Positioned near Click):
  * Title Input (Required)
  * Start/End Time (Defaults: 1hr)
  * Calendar Type Select
  * Save → Toast → Calendar Refresh

FILTERS SIDEBAR:
- Calendar Types: MultiSelect (Color Dots)
- Event Sources: Checkboxes (Events، Exams، Academic، Liturgical)
- Date Range: Preset + Custom
- Search: Text Input

RESPONSIVE:
- Mobile: Month View = List/Agenda، Sidebar = Sheet، Header = Compact
- Tablet: Month View Grid، Sidebar Collapsible
- Desktop: Full Grid

THEMES:
- Standard + Liturgical (Current Season Events Highlighted)
- High Contrast: Cell Borders سميكة، Event Chips عالية التباين

RTL/LTR:
- RTL: Week Starts Saturday، Day Numbers Right، Events Flow RTL
- LTR: Week Starts Sunday، Day Numbers Left

ACCESSIBILITY:
- Keyboard: Arrow Keys Navigate Days، Enter Open Event، Escape Close
- Screen Reader: Announces Current Date، Event Count per Day
- Focus Visible على Day Cells
```