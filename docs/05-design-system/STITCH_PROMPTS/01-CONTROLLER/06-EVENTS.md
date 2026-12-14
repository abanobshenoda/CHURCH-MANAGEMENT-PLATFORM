# Stitch Prompt: Controller - Events Page

## CONTEXT
- **Application**: Controller
- **Screen**: Events (صفحة الفعاليات)
- **Route**: `/events`
- **User Role**: Controller، Admin (Permissions: events:read، events:manage_attendance)
- **Parent Screen**: Dashboard → Events
- **Child Screens**: Add Event Modal، Event Detail Modal (Click Card)، Attendance Modal

## FUNCTIONALITY
- **Primary Purpose**: إدارة الفعاليات (إنشاء، تعديل، نسخ، حضور، تقارير)
- **Key Actions**: 
  - Add Event (Modal مفصل: Title، Date/Time، Image/Desc، Calendar Type، Attendance Mode، Show Logic، Repeat، Location، Residents)
  - Add Multi Events (Excel/UI)
  - Calendar Types Management (Modal: Name، Color Palette، Edit/Delete)
  - Search by Name
  - Date Range Filter (From/To)
  - Event Card Click → Modal مع Actions (Reports، Members، Edit، Copy، Enter Attendance، Delete)
  - Enter Attendance → Attendance Modal (Kiosk، QR Scan، Manual، 3 Tabs)
- **Data Displayed**: Event Cards Grid مع Calendar Type Color، Image، Name، Repeat Pattern، Time
- **States**: Loading، Empty، Error

## LAYOUT STRUCTURE
- **Layout**: AppLayout
- **Header Actions Bar**:
  - Add Event (Primary)
  - Add Multi (Secondary)
  - Calendar Types Button (Secondary، يفتح Modal إدارة Types)
  - Search Input
  - Date Range Picker (From/To)
- **Main Content**: Events Cards Grid (Responsive)
  - Card: Calendar Type Color Bar (Top 4px)، Image، Name، Repeat Pattern، Time، Check-in Button (إذا Event اليوم/قادم)

## RESPONSIVE BEHAVIOR
- **Mobile**: Cards Stacked (1 Column)، Actions Stacked، Card Full-width
- **Tablet**: 2 Columns Grid
- **Desktop**: 3-4 Columns Grid
- **Large**: 4-5 Columns

## RTL/LTR SPECIFICS
- **RTL**: Cards RTL Flow، Calendar Type Bar يمين، Time/Repeat يسار
- **LTR**: معكوس

## THEME VARIATIONS
- **Light/Dark/High Contrast**: Standard
- **Liturgical Season**: 
  - Calendar Types: Liturgical Types لها أيقونات مميزة
  - Current Season Events: Highlight بلون الموسم
  - Add Event Button: Seasonal

## ACCESSIBILITY
- Cards: `role="article"`، Keyboard Navigable
- Modal Focus Trap
- Date Picker Accessible

## INTERACTIONS & ANIMATIONS
- **Card Hover**: Elevation + Scale(1.02)
- **Add Event Modal**: 13 Steps/Sections (Wizard أو Accordion)
- **Calendar Types Modal**: Color Picker، List مع Edit/Delete
- **Event Detail Modal**: Tabs (Info، Attendance، Members، Reports)
- **Attendance Modal**: Kiosk Mode (Full Screen)، QR Scanner، 3 Tabs (Absents/Attends/All)

## COMPONENTS TO REUSE
- `EventCard`، `CalendarTypeManager`، `AddEventWizard`، `AttendanceModal`، `KioskWrapper`، `QRScanner`، `DatePicker`، `LocationPicker`، `MultiSelect`، `ColorPicker`

## STITCH PROMPT FOR GENERATION
```
Create an Events management page for Controller app.

LAYOUT:
- AppLayout + Main (p-6 lg:p-8)
- Actions Bar (Sticky, Flex Gap-4 Flex-wrap):
  * Button Primary: "إضافة فعالية" + PlusIcon → AddEventWizard
  * Button Secondary: "إضافة متعددة" + UploadIcon → AddMultiSheet
  * Button Secondary: "أنواع التقويم" + CalendarIcon → CalendarTypesModal
  * SearchInput (w-96): "البحث باسم الفعالية..."
  * DateRangePicker: From/To Date، Preset Buttons (This Week، This Month، Next 30 Days)

CALENDAR TYPES MODAL (Size: lg):
- Header: "أنواع التقويم" + "إضافة نوع" Button
- List: Flex Column Gap-2
  * Item: Flex Items-center Gap-3 P-3 Rounded-lg Hover:bg-tertiary
    - Color Dot: w-3 h-3 Rounded-full (Background = Type Color)
    - Name: Label-md
    - Badge: Events Count (Secondary)
    - Actions: Edit (Icon)، Delete (Icon، AlertDialog)
- Add/Edit Type: Modal داخل Modal (Size: md)
  * Name Input، Color Picker (Preset Palette + Custom)، Save

EVENTS GRID (Grid Gap-4 lg:Gap-6):
- Grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5
- EventCard (bg-secondary, border border-primary, rounded-xl, overflow-hidden, hover:shadow-elevation-2 transition-all):
  * Top Border: h-1 w-full (Background = CalendarType Color)
  * Image: Aspect-video (16:9)، Object-cover، Default Placeholder
  * Content (P-4, Flex Flex-col Flex-1):
    - Header: Flex Items-center Justify-between
      * CalendarType Badge: Flex Items-center Gap-1
        - Dot: w-2 h-2 Rounded-full (Type Color)
        - Name: Label-sm، Color=Type Color
      * Date: Label-xs Text-tertiary
    - Title: Heading-sm Text-primary Truncate-2-lines
    - Meta: Flex Items-center Gap-4 Text-tertiary Label-xs
      * Time: ClockIcon + "09:00 - 11:00"
      * Repeat: RotateCcwIcon + "يومي" / "أسبوعي" / "شهري" / "سنوي" / Custom
    - Description: Text-sm Text-tertiary Line-clamp-2 (إذا موجودة)
    - Footer (إذا Event اليوم أو قادم): Button Primary Size=sm Full-width "تسجيل حضور" + CheckIcon
      * Disabled إذا لا Permission أو Event منتهي

EVENT DETAIL MODAL (على Click Card، Size: xl):
- Tabs: Info | Attendance | Members | Reports
- Info Tab: Full Details (Image، Description، Date/Time، Repeat، Location، CalendarType، Attendance Mode، Show Logic، Residents)
- Attendance Tab: Button "تسجيل حضور" → AttendanceModal
- Members Tab: List Members في الفعالية (Filtered by Attendance Mode)
- Reports Tab: Attendance Stats، Export Buttons

ATTENDANCE MODAL (Size: Full، من Attendance Tab):
- Modes: Kiosk (Full Screen) / Manual (Modal)
- Kiosk Mode: KioskWrapper (Full Screen، Hide Cursor، Prevent Exit)
  * Header: Event Title، Date، "اضغط Escape للخروج"
  * Search: Input (Name/Mobile) + Add Member Button
  * QR Scanner: Button "مسح QR" → QRScanner (Camera API)
  * Tabs: Absents / Attends / All (Tabs مع Counts)
  * List: Member Rows (Avatar، Name، Mobile، Last Attended، Time، Attended By، Button Attend/Undo)
  * Filters: Class (MultiSelect)، Gender (Radio)، First Letter (A-Z Buttons)
  * Export: Button "تصدير" (Present/Absent + Classes)
- Manual Mode: Same لكن بدون Kiosk Wrapper

RESPONSIVE:
- Mobile: Cards 1 Col، Attendance Modal = Sheet (Bottom، Full)
- Tablet: 2 Cols
- Desktop: 3-4 Cols
- Large: 4-5 Cols

THEMES:
- Standard + Liturgical: Calendar Types لها ألوان موسمية
- High Contrast: كروت بحدود سميكة

RTL/LTR:
- RTL: Cards RTL Flow، Meta Icons RTL Order
- Calendar Types Modal: Color Dots RTL

ANIMATIONS:
- Card Hover: Scale(1.02) + Elevation
- Add Event Wizard: Step Transition (Slide Horizontal)
- Attendance Modal: Kiosk Entry Fade-in
- QR Scanner: Camera Start Animation

ACCESSIBILITY:
- EventCard: Role=article Tabindex=0
- Keyboard: Enter على Card يفتح Detail
- Focus Trap في Modals
- Date Picker: Keyboard Navigable
```