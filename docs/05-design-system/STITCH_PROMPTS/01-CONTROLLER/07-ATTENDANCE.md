# Stitch Prompt: Controller - Attendance Management

## CONTEXT
- **Application**: Controller
- **Screen**: Attendance (إدارة الحضور)
- **Route**: `/attendance`
- **User Role**: Controller، Admin، Teacher (Permissions: attendance:create_session، attendance:mark، attendance:view_reports)
- **Parent Screen**: Dashboard → Attendance
- **Child Screens**: Create Session Modal، Session Detail، Kiosk Mode، Reports

## FUNCTIONALITY
- **Primary Purpose**: إدارة جلسات الحضور، تسجيل الحضور، تقارير
- **Key Actions**: 
  - Create Session (Linked to Event أو Manual)
  - Start/End Session
  - Kiosk Mode (Full Screen، QR Scan، Self Check-in)
  - Manual Attendance (Search، Add، Bulk Mark)
  - Offline Sync (Background Queue)
  - Reports (Attendance Stats، Absence Patterns)
- **Data Displayed**: Sessions List، Session Detail مع Records، Reports

## LAYOUT STRUCTURE
- **Layout**: AppLayout
- **Tabs**: Sessions List | Kiosk Mode | Reports
- **Sessions List**: Table مع Create Session Button
- **Session Detail**: Tabs (Records، Stats، Settings)
- **Kiosk Mode**: Full Screen Component

## RESPONSIVE BEHAVIOR
- **Mobile**: Tabs كـ Segmented Control، Kiosk = Full Screen Sheet
- **Desktop**: Tabs Horizontal، Kiosk = Modal/Full Page

## THEME VARIATIONS
- **Kiosk Mode**: Forced High Contrast، Large Fonts
- **Liturgical Season**: Session Cards للفعاليات الليتورجية

## COMPONENTS TO REUSE
- `AttendanceSessionCard`، `KioskWrapper`، `QRScanner`، `AttendanceRecordTable`، `CreateSessionModal`، `ReportsDashboard`

## STITCH PROMPT FOR GENERATION
```
Create Attendance Management page for Controller app.

LAYOUT:
- AppLayout + Main
- Tabs (Segmented Control): Sessions | Kiosk | Reports

SESSIONS TAB:
- Header: "الجلسات" + Button Primary "إنشاء جلسة" → CreateSessionModal
- CreateSessionModal (Size: lg):
  * Event Link: Select Event (Searchable) أو "جلسة يدوية"
  * Title: Auto من Event أو Manual Input
  * Date/Time: DatePicker + TimePicker (Start/End)
  * Kiosk Mode Toggle
  * Target Classes: MultiSelect (إذا Manual)
  * Save
- Sessions Table:
  * Columns: Title، Event، Date، Time، Status (Open/Closed/Ended)، Kiosk Badge، Actions
  * Actions: Start/End، Kiosk Mode، View Records، Edit، Delete
  * Status Colors: Open=Success، Closed=Warning، Ended=Default

SESSION DETAIL (Click Row):
- Tabs: Records | Stats | Settings
- Records: DataTable مع Member، Status، Time، Marked By، Actions (Change Status)
  * Bulk Actions: Mark All Present/Absent
  * Manual Add: Search Member → Add Record
- Stats: Present/Absent/Excused/Late Counts، Percentage، Chart
- Settings: Edit Session Info، Toggle Kiosk، Auto-End Timer

KIOSK MODE TAB:
- Button "فتح الكيوسك" → KioskWrapper (Full Screen)
- KioskWrapper:
  * Full Screen، Hide Cursor، Prevent Exit (Escape مع Confirm)
  * Header: Session Title، Date، Time Remaining، Exit Button (Top-Right)
  * Search Bar: Large Input (Name/Mobile)، Add Member Button
  * QR Scanner Button: Large، Opens QRScanner (Camera)
  * Tabs: Absents / Attends / All (مع Counts)
  * List: Member Cards (Large Avatar، Name، Mobile، Status Badge، Button Attend/Undo)
  * Filters: Class MultiSelect، Gender Radio، A-Z Buttons
  * Export Button: Present/Absent + Classes
  * Sound on Success (Configurable)
  * High Contrast: Forced ON
  * Font Scale: 1.5x Default

REPORTS TAB:
- Dashboard: Total Sessions، Total Records، Attendance Rate، Trends
- Charts: Line Chart (Attendance over Time)، Bar Chart (By Event/Class)
- Filters: Date Range، Event، Class، Member
- Export: PDF، Excel، CSV

RESPONSIVE:
- Mobile: Kiosk = Sheet (Bottom، Full)، Tabs = Segmented
- Tablet/Desktop: Kiosk = Modal/Full Page

THEMES:
- Kiosk: Forced High Contrast، Font Scale 1.5x+
- Liturgical: Session Cards للفعاليات الليتورجية

ACCESSIBILITY:
- Kiosk: Large Touch Targets (56px)، Voice Feedback (Optional)
- QR Scanner: Camera Permission Handling
- Focus Management في Full Screen
```