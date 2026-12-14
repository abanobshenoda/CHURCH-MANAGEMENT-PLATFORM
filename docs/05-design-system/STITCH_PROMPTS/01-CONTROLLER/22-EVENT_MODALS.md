# Stitch Prompt: Controller - Event Modals (Add/Edit، Detail، Attendance)

## CONTEXT
- **Application**: Controller
- **Screens**: Event Modals (Add/Edit Event - 13 Steps، Event Detail، Enter Attendance)
- **Trigger**: Events List Actions
- **User Role**: Controller، Admin (Permissions: events:create، events:read، events:manage_attendance)
- **Parent Screen**: Events List

---

## STITCH PROMPT FOR GENERATION (ADD EVENT MODAL - 13 STEPS)

```
Create Add Event Modal (13-Step Wizard) for Controller app.

MODAL STRUCTURE:
- Size: xl (max-w-4xl)، Max-h-[95vh]، Mobile=Sheet (Full Height)
- Header: Stepper (13 Steps)، Title "إضافة فعالية جديدة"، Close (Alert إذا Unsaved)
- Content: Step Container مع Slide Animation
- Footer: Sticky، Back/Next/Finish، Save Draft

=== THE 13 STEPS ===

STEP 1: العنوان الأساسي
- Title Input (Required، Max 255): "قداس عيد الميلاد المجيد"
- Description: Textarea (3 rows، Optional)

STEP 2: التاريخ
- Date Picker: Single Date (Required)
- أو Multi-date: Checkbox "أيام متعددة" → From/To Date Pickers

STEP 3: الوقت
- From Time / To Time: Time Pickers (Required إذا ليس All-day)
- All Day Checkbox: إذا نعم → يخفي Time Pickers

STEP 4: الصورة والوصف (Optional)
- Checkbox: "إضافة صورة ووصف؟"
- إذا نعم: Image Upload (Aspect 16:9) + Description (RichTextEditor)

STEP 5: نوع التقويم (Calendar Type)
- Select: Calendar Type (Required، من Calendar Types)
- "إضافة نوع جديد" Button → يفتح CalendarTypeModal (Name، Color Picker، Save)
- Saved Types: List مع Edit/Delete Buttons

STEP 6: وضع الحضور (Attendance Mode) - يغير Step 7
- Radio Group (3 Options):
  1. **الكل (All)**: Users مع Accounts / Members / Public
  2. **فصول محددة (Classes)**: يفتح Class Selection Steps
  3. **لا أحد (No One)**: لا حضور، نفس Logic All لكن بدون Check-in

STEP 7: منطق العرض (Show Logic) - يعتمد على Step 6
- إذا All:
  - Radio: Users مع حسابات / Members / Public
- إذا Classes:
  - Multi-step Class Selection:
    1. Select Academic Year
    2. Select Grade Level
    3. MultiSelect Classes (Grouped by Level)
    4. Preview: "25 عضو في 3 فصول"
- إذا No One: نفس All Options

STEP 8: نمط التكرار (Repeat Pattern)
- Radio: لا يتكرر / يومي / أسبوعي / شهري / سنوي / مخصص
- إذا مخصص: Repeat Pattern Builder (مثل Missing Student):
  - Frequency: Daily/Weekly/Monthly/Yearly
  - Interval: Every X
  - Days of Week (إذا Weekly): Checkboxes (Sat-Fri)
  - Day of Month (إذا Monthly): Number Input (1-31)
  - Month of Year (إذا Yearly): Select
  - End: Never / After X Occurrences / On Date

STEP 9: الموقع
- Radio: Name Only / Google Maps
- إذا Name: Location Name Input
- إذا Maps: Google Map مع Search، Marker، Lat/Lng Display

STEP 10: المسئولون (Residents - من يستطيع التعديل)
- Checkbox: "تحديد مسئولين؟"
- إذا نعم: MultiSelect Users (Searchable، Chips)
- إذا لا: Admin فقط

STEP 11: الإشعارات (Notifications)
- Toggle: "إرسال إشعار عند الإنشاء"
- Channels: In-App / Email / WhatsApp (MultiSelect)
- Template: Select (Event Created، Event Reminder، Custom)

STEP 12: الإعدادات المتقدمة (Accordion)
- Visibility: Public / Private / Members Only
- Registration Required: Toggle
- Max Attendees: Number (Optional)
- Waitlist: Toggle
- Cost: Free / Paid (Amount، Currency)

STEP 13: التأكيد
- Summary Card: جميع البيانات في Cards قابلة للطي
- "حفظ كمسودة" / "نشر الآن" Buttons

=== FOOTER NAVIGATION ===
- Back/Next/Finish، Save Draft، Step Indicator
- على Finish: Validation → Submit → Toast → Close → Refresh

RESPONSIVE: Mobile=Sheet (Steps)، Desktop=Modal (Stepper Visible)
RTL/LTR: RTL Default، Stepper RTL
ACCESSIBILITY: Focus Trap، Step Announcements، Validation Focus
```

---

## STITCH PROMPT FOR GENERATION (EVENT DETAIL MODAL - CLICK CARD)

```
Create Event Detail Modal (Click على Event Card).

MODAL STRUCTURE:
- Size: xl (max-w-4xl)، Max-h-[90vh]
- Header: Event Image (Large، Aspect-video) + Title + CalendarType Badge + Date/Time + Actions Dropdown (Reports، Members، Edit، Copy، Enter Attendance، Delete)
- Tab Navigation: المعلومات | الحضور | الأعضاء | التقارير
- Tabs Content:

=== تبويب 1: المعلومات ===
- Grid 2 cols:
  * Left: Image (Large)، Description (RichText)
  * Right: Details Cards (Gap-4):
    - Date/Time: CalendarIcon + Formatted Date + Time + Timezone
    - Repeat: Pattern Badge + End Date
    - Location: MapIcon + Name/Address + "View on Map" Link
    - Calendar Type: Badge مع Color
    - Attendance Mode: Badge (All/Classes/None)
    - Show Logic: تفاصيل (Users/Classes/Public)
    - Residents: Avatars Stack + Names
    - Created By: Avatar + Name + Date
    - Status: Active/Archived/Cancelled Badge
- Actions Row: Edit، Copy، Cancel/Activate، Delete

=== تبويب 2: الحضور ===
- Header: "الحضور" + "تسجيل حضور" Button (Primary، إذا Permission) → AttendanceModal
- Filters: Date Range، Status (All/Present/Absent/Excused)
- Attendance Sessions List (DataTable):
  * Columns: Session Date، Event Occurrence، Status (Open/Closed/Ended)، Present/Absent/Total، Actions
  * Row Actions: View Records، Edit Session، Start/End Session، Kiosk Mode، Export
- Quick Stats: Total Sessions، Overall Attendance Rate

=== تبويب 3: الأعضاء ===
- Toolbar: Search، Filter (Class/Status)، Export
- Members Table (DataTable):
  * Columns: Avatar+Name، Class، Attendance Status (Badge)، Last Attended، Check-in Time، Actions
  * Filters: Class MultiSelect، Status (Attended/Absent/All)
  * Row Actions: View Profile، Mark Present/Absent، View History
- "تسجيل حضور جديد" Button → AttendanceModal (Pre-filtered لهذا Event)

=== تبويب 4: التقارير ===
- Summary Cards: Total Occurrences، Total Attendance، Average Rate، Unique Attendees
- Charts (Grid 2 cols):
  * Line Chart: Attendance Trend over Time
  * Bar Chart: Attendance by Class/Date
- Export Buttons: Excel، PDF، CSV

- Footer: Close Button

RESPONSIVE: Mobile=Sheet (Tabs Scrollable)، Desktop=Modal
RTL/LTR: RTL Default
ACCESSIBILITY: Focus Trap، Tabs Keyboard Nav، Image Alt
```

---

## STITCH PROMPT FOR GENERATION (ENTER ATTENDANCE MODAL - KIOSK/QR/MANUAL)

```
Create Enter Attendance Modal (من Event Detail → "تسجيل حضور").

MODAL STRUCTURE:
- Size: Full Screen (Max-w-full، Max-h-full) - Kiosk Mode Wrapper
- Modes: Tabs في Header: Kiosk | QR Scanner | Manual | Search
- Default: Kiosk إذا Event.hasKioskMode، غير ذلك Manual

=== KIOSK MODE (Default للفعاليات الكبيرة) ===
- KioskWrapper: Full Screen، Hide Cursor، Prevent Exit (Escape مع Confirm)
- Header (Sticky Top): Event Title، Date، "اضغط Escape للخروج" + Exit Button (Top-Right)
- Search Bar (Large، Centered): Input (Name/Mobile/National ID) + "أو امسح QR" Button
- QR Scanner Button: Large، Primary، "مسح QR Code" → يفتح QRScanner
- Tabs (Sticky، Below Search): Absents | Attends | All (مع Counts)
- List (Virtualized، Gap-3):
  * Member Card (Large، Touch-friendly، Min-h-[100px]):
    - Avatar (Large، 64px)
    - Name (Heading-md)
    - Mobile (Label-md)
    - Status Badge: Absent (Warning) / Present (Success) / Excused (Info)
    - Last Attended: Label-sm
    - Check-in Time: إذا Present
    - Attended By: Label-xs
    - Button: "حضور" (Primary، Large، 56px min height) / "إلغاء الحضور" (Ghost)
      - على Click: Optimistic Update → API → Toast → Refresh
    - Filter Bar (Sticky Bottom): Class MultiSelect، Gender Radio، A-Z Buttons
    - Export Button: "تصدير" (Present/Absent + Classes)
- Sound: Success Beep على Check-in (Configurable)
- High Contrast: Forced ON
- Font Scale: 1.5x Default

=== QR SCANNER ===
- Modal داخل Modal (Size: lg)
- Camera View: Full Area، Scan Line Animation
- Overlay: "وجه الكاميرا نحو QR Code" + Torch Button + Flip Camera Button
- على Scan Success: Vibration + Sound → Auto-close → Member Check-in → Toast
- على Error: "QR غير صالح" + Retry
- Manual Entry Fallback: "إدخال يدوي" Link → يفتح Search Tab

=== MANUAL ENTRY ===
- Search Input (Large): Name/Mobile/National ID
- Results: Member Cards (مثل Kiosk لكن Compact)
- "إضافة عضو غير مسجل" Button → يفتح AddMemberModal (Simplified)
- Bulk Mark: Select Multiple → "تسجيل حضور للجميع المحددين"

=== SEARCH TAB ===
- Advanced Search: Name، Mobile، National ID، Class، Gender
- Results: نفس Member Cards مع Quick Actions

=== COMMON FEATURES ===
- Offline Support: Queue التحتضيرات → Sync عند Online
- Real-time Sync: BroadcastChannel مع أجهزة أخرى
- Sound Effects: Check-in Success، Error، QR Scan
- Keyboard Shortcuts: Enter=Search، Escape=Exit Kiosk، Numbers=Jump to Letter
- Accessibility: Voice Feedback "تم تسجيل حضور أحمد محمد" (اختياري، Toggle)

RESPONSIVE: 
- Kiosk: Full Screen دائماً
- Mobile: Manual/Search = Sheet
- Desktop: Modal مع Kiosk Option
```