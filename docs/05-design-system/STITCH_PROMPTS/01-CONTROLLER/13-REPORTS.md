# Stitch Prompt: Controller - Reports & Analytics

## CONTEXT
- **Application**: Controller
- **Screen**: Reports (التقارير والتحليلات)
- **Route**: `/reports`
- **User Role**: Controller، Admin (Permissions: reports:read، reports:create، reports:schedule، reports:export)
- **Parent Screen**: Dashboard → Reports

## FUNCTIONALITY
- **Primary Purpose**: تقارير شاملة، تقرير مخصص، تقارير مجدولة
- **Key Actions**: 
  - Dashboard Reports (Widgets قابلة للتخصيص)
  - Custom Report Builder (Drag/Drop Fields، Filters، Grouping)
  - Scheduled Reports (Cron، Email، Formats)
  - Export (8 Formats)

## LAYOUT STRUCTURE
- **Layout**: AppLayout
- **Tabs**: Dashboard | Custom Builder | Scheduled | Export History
- **Dashboard**: Grid of Report Widgets
- **Custom Builder**: Sidebar (Fields/Filters) + Canvas (Preview)
- **Scheduled**: Table مع Cron، Recipients، Status

## STITCH PROMPT FOR GENERATION
```
Create Reports & Analytics page.

LAYOUT:
- AppLayout + Main
- Tabs: Dashboard | Custom Builder | Scheduled | Export History

DASHBOARD TAB:
- Header: "تقارير لوحة التحكم" + Button "تخصيص" → Edit Mode
- Edit Mode: Draggable Widgets، Add Widget Button، Save Layout
- Widgets Grid (Grid Gap-4، Responsive):
  * Widget Card: bg-secondary، Border، Rounded-xl، P-4، Header (Title + Actions: Edit، Remove، Expand)
  * Widget Types:
    - Stat: Large Number + Trend (Members، Attendance، Exams، etc.)
    - Chart: Line/Bar/Pie (Attendance Trends، Grade Distribution، Growth)
    - Table: Top 10، Recent Activity
    - List: Upcoming Events، Pending Tasks
  * Default Widgets: 
    1. Total Members (Stat)
    2. Attendance Rate (Chart: Line 30 Days)
    3. Exam Performance (Chart: Bar by Subject)
    4. Missing Students (Stat + List)
    5. Upcoming Events (List)
    6. Recent Activity (Table)

CUSTOM REPORT BUILDER (Sidebar + Canvas):
- Sidebar (w-80، Fixed، Collapsible):
  * Data Source Selector: Members، Attendance، Exams، Grades، Events، Missing
  * Fields Panel: Accordion Groups (Demographics، Academic، Attendance، Spiritual، Family)
    - Checkbox per Field، Drag to Canvas
  * Filters Panel: Add Filter → Field + Operator + Value
  * Grouping: Group By Field (Single/Multi)
  * Sorting: Sort By Field + Direction
  * Visualization: Table، Chart (Line/Bar/Pie/Area)، Stat Card
  * Settings: Title، Description، Refresh Interval
- Canvas (Flex-1):
  * Live Preview của Report
  * Toolbar: Run، Save، Save As، Export، Schedule
  * Results: DataTable/Chart مع Pagination

SCHEDULED REPORTS TAB:
- Header: "التقارير المجدولة" + Button "جدولة تقرير" → ScheduleModal
- ScheduleModal (Size: lg):
  * Report: Select من Saved Reports أو Custom Builder
  * Schedule: Cron Expression (مع Presets: Daily، Weekly، Monthly، Custom)
  * Recipients: MultiSelect Users + Email Input
  * Formats: MultiSelect (Excel، PDF، CSV)
  * Enabled Toggle
  * Save
- Scheduled Reports Table:
  * Columns: Report Name، Schedule (Human Readable)، Recipients، Formats، Last Run، Next Run، Status (Active/Paused/Error)، Actions
  * Actions: Edit، Pause/Resume، Run Now، View History، Delete

EXPORT HISTORY TAB:
- Table: Report، Format، Requested By، Date، Status، Download Link
- Filters: Date Range، Format، Status

RESPONSIVE: Mobile = Stacked، Sidebar = Sheet
THEMES: Standard
ACCESSIBILITY: Drag/Drop Keyboard Alternative، Chart ARIA
```