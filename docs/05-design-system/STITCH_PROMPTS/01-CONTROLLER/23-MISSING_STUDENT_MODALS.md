# Stitch Prompt: Controller - Missing Student Modals (Create، Detail، Edit، Reports)

## CONTEXT
- **Application**: Controller
- **Screens**: Missing Student Modals (Create - 9 Sections، Detail، Edit، Reports)
- **Trigger**: Missing Students List Actions
- **User Role**: Controller، Admin، Teacher (Permissions: missing_students:create، missing_students:read، missing_students:update، missing_students:assign)
- **Parent Screen**: Missing Students List

---

## STITCH PROMPT FOR GENERATION (CREATE MISSING TASK - 9 SECTIONS)

```
Create Missing Task Modal (9-Section Wizard) for Controller app.

MODAL STRUCTURE:
- Size: xl (max-w-4xl)، Max-h-[95vh]، Mobile=Sheet (Full Height)
- Header: Stepper (9 Steps)، Title "إنشاء مهمة متابعة جديدة"، Close (Alert إذا Unsaved)
- Content: Step Container مع Slide Animation
- Footer: Sticky، Back/Next/Finish، Save Draft

=== THE 9 SECTIONS ===

STEP 1: المسئول (Owner)
- MultiSelect Users (Searchable، Chips)
- Default: Current User
- يمكن تعيين Multiple Owners
- كل Owner يرى المهمة في "My Missing Students"
- Required: At least 1 Owner

STEP 2: الأعضاء (Members)
- MultiSelect Members (Searchable، Filter by Class/Status)
- Selected: Chips مع Avatar+Name+Class، Removable
- "Select All from Class" Button
- "Add All Missing Students" Button (Auto-select من Missing List)
- Required: At least 1 Member

STEP 3: الطريقة (Method)
- Radio Group (Vertical، Gap-3، مع Icons):
  * زيارة (Visit) - Icon: MapPin، Color: Primary
  * مكالمة (Call) - Icon: Phone، Color: Success
  * رسالة (Message) - Icon: MessageSquare، Color: Info
  * واتساب (WhatsApp) - Icon: MessageCircle، Color: Green
  * إيميل (Email) - Icon: Mail، Color: Warning
  * أخرى (Other) - Icon: MoreHorizontal
- Required: Select 1

STEP 4: الوقت (Time)
- DateTimePicker: Due Date/Time (Required)
- Options:
  * Timezone: Auto من Church Settings
  * Reminder: قبل 1 ساعة / 1 يوم / مخصص
  * Recurring: Toggle → يفتح Repeat Pattern (Step 8)

STEP 5: السبب (Reason)
- Select: Reason Type (Required)
  * غياب (Absence)
  * قداس (Mass)
  * اعتراف (Confession)
  * أخرى (Other) → Custom Text Input
- Custom Text: Textarea (3 rows، "تفاصيل إضافية...")

STEP 6: الحالة (Status)
- Radio Group: Initial Status
  * قيد الانتظار (Pending) - Default
  * قيد التنفيذ (In Progress)
- Note: Owners يغيرون الحالة لاحقاً

STEP 7: التكرار (Repeat) - Optional
- Toggle: "مهمة متكررة؟"
- إذا نعم: Repeat Pattern Builder:
  - Frequency: Daily / Weekly / Monthly / Yearly / Custom
  - Interval: Every X (Number Input، Min 1)
  - Days of Week (إذا Weekly): Checkboxes (Sat-Fri، RTL Order)
  - Day of Month (إذا Monthly): Number (1-31)
  - Month of Year (إذا Yearly): Select
  - End Condition: Never / After X Occurrences / On Date
- Preview: "كل أسبوع يوم الأحد، ينتهي 30 يونيو 2026"

STEP 8: الإجراءات (Actions) - Checklist
- Pre-defined Actions (Checkboxes، مع Custom Text):
  * الاتصال بالولي (Call Parent)
  * زيارة المنزل (Home Visit)
  * متابعة مع الأب الروحي (Follow with Father of Confession)
  * ترتيب جلسة إرشاد (Counseling Session)
  * أخرى (Custom) → Text Input
- يمكن إضافة Custom Actions متعددة
- كل Action: Checkbox + Text Input (Editable)

STEP 9: التأكيد
- Summary Cards (Grid 3 cols):
  * Card 1: Owner(s)، Members Count، Method
  * Card 2: Due Date/Time، Reason، Status
  * Card 3: Repeat Pattern، Actions Count
- Buttons: "حفظ كمسودة" / "إنشاء المهمة" (Primary)

=== FOOTER NAVIGATION ===
- Back/Next/Finish، Save Draft، Step Indicator
- على Finish: Validation → Submit → Toast → Close → Refresh

RESPONSIVE: Mobile=Sheet (Steps)، Desktop=Modal (Stepper Visible)
RTL/LTR: RTL Default، Stepper RTL
ACCESSIBILITY: Focus Trap، Step Announcements، Validation Focus
```

---

## STITCH PROMPT FOR GENERATION (MISSING TASK DETAIL MODAL)

```
Create Missing Task Detail Modal (Click Row في Missing List).

MODAL STRUCTURE:
- Size: xl (max-w-4xl)، Max-h-[90vh]
- Header: Task Title + Status Badge (Large) + Actions Dropdown (Edit، Toggle Status، Mark Done، Delete، Export)
- Tab Navigation: التفاصيل | الأعضاء | المسئولون | السجل | الإجراءات
- Tabs Content:

=== تبويب 1: التفاصيل ===
- Grid 2 cols:
  * Left: Info Cards (Gap-4):
    - Title: Heading-lg
    - Type Badge: Absence/Mass/Confession/Other
    - Status: Large Badge مع Color، Toggle Button (إذا Owner)
    - Method: Badge مع Icon
    - Due Date/Time: Formatted + Relative Time
    - Reason: Text
    - Repeat: Pattern Display أو "لا يتكرر"
  * Right: Actions Checklist:
    - List: Action Item + Checkbox + Assigned To + Completed At
    - Progress Bar: "3/5 Completed"
    - "إضافة إجراء" Button (Owner فقط)

=== تبويب 2: الأعضاء ===
- Toolbar: Search، Filter (Status)، Export
- Members Table (DataTable):
  * Columns: Avatar+Name، Class، Owner(s)، Status (Toggle Button)، Due Date، Completed Date، Actions
  * Status Toggle: Pending ↔ In Progress ↔ Completed (Color Coding)
    - Logic: Member Status = ALL Owners Completed → Completed
  * Row Click → Member Missing Detail (Side Panel أو Modal)
  * Bulk: Mark Selected as Done (إذا Current User Owner)

=== تبويب 3: المسئولون ===
- Owners List (Grid):
  * Owner Card: Avatar + Name + Role + Status Badge (My Tasks Count) + Last Action
  * "إضافة مسئول" Button (إذا Permission)
  * لكل Owner: Tasks Assigned Count، Completed Count، Overdue Count

=== تبويب 4: السجل (History) ===
- Timeline (Vertical، Latest First):
  * Item: Timestamp، User، Action (Status Change، Member Added، Action Completed، Owner Added، Comment)، Details
  * Icons: Status=Flag، Member=UserPlus، Action=CheckCircle، Owner=UserCheck، Comment=MessageSquare
  * Infinite Scroll / Pagination

=== تبويب 5: الإجراءات ===
- Actions List (من Step 8 في Creation):
  * Item: Action Text، Assigned To، Status (Toggle)، Completed At، Notes
  * "إضافة إجراء" Button
  * Progress: "3/5 Completed" + Progress Bar

- Footer: Close Button

RESPONSIVE: Mobile=Sheet (Tabs Scrollable)، Desktop=Modal
RTL/LTR: RTL Default
ACCESSIBILITY: Focus Trap، Tabs Keyboard Nav، Status Toggle ARIA
```

---

## STITCH PROMPT FOR GENERATION (EDIT MISSING TASK MODAL)

```
Create Edit Missing Task Modal (Pre-filled، Similar to Create لكن مع Differences).

MODAL STRUCTURE:
- Same Structure as Create (9 Steps) لكن:
  * Header: "تعديل مهمة: [Task Title]"
  * جميع Steps Pre-filled
  * Members: Current Members مع Remove Option، يمكن Add New
  * Owners: Current Owners مع Remove/Add
  * Status: Current Status (يمكن تغيير)
  * Completed Members: لا يمكن إزالة (Disabled، مع Badge "Completed")
  * إضافي: "نسخ المهمة" Button (Ghost) → Create Modal مع نفس البيانات
  * إضافي: "أرشفة" Button (Destructive، إذا Active) → AlertDialog
- Footer: "إلغاء" + "حفظ التغييرات"

VALIDATION:
- لا يمكن إزالة Members已完成
- لا يمكن تغيير Owner إذا لديه Completed Actions
- Repeat Pattern Change: يؤثر على Future Occurrences فقط
```

---

## STITCH PROMPT FOR GENERATION (MISSING STUDENTS REPORTS)

```
Create Missing Students Reports Page/Modal.

LAYOUT:
- AppLayout + Main (إذا Page) أو Modal xl (إذا من List)
- Header: "تقارير المتغيبين" + Filters + Export

FILTERS BAR (Sticky، Flex Gap-4 Flex-wrap):
- Date Range: Preset + Custom
- Type: MultiSelect (Absence/Mass/Confession/Other)
- Status: MultiSelect (Pending/In Progress/Completed/Cancelled)
- Reason: MultiSelect
- Owner: MultiSelect (Searchable)
- Classes: MultiSelect
- Member Search: Input

REPORTS TABS:
1. Summary Dashboard (Default):
   - Stat Cards (Grid 4): Total Tasks، Pending، In Progress، Completed
   - Completion Rate: "85% (42/50)"
   - Overdue Count: Badge (Error)
   - Charts (Grid 2):
     * Line: Tasks Created vs Completed over Time (30 Days)
     * Bar: Completion by Type (Absence/Mass/Confession/Other)
     * Pie: Status Distribution
     * Bar: Top 10 Owners by Completion Rate

2. Owner Performance:
   - Table: Owner، Assigned، Completed، Pending، Overdue، Completion Rate، Avg Time to Complete
   - Row Click → Owner Detail Modal

3. Member Analysis:
   - Table: Member، Total Tasks، Completed، Pending، Most Frequent Reason، Last Task Date
   - Filters: Class، Member Search

3. Trends:
   - Line Chart: Monthly Tasks Created/Completed (12 Months)
   - Heatmap: Day of Week vs Hour of Day (Creation)
   - Seasonal: Tasks by Liturgical Season

EXPORT SECTION:
- Button: "تصدير التقرير" → ExportModal (Format، Options، Date Range، Filters)

RESPONSIVE: Mobile = Stacked Cards، Charts Stacked
THEMES: Standard + Liturgical (Seasonal Colors في Charts)
ACCESSIBILITY: Charts ARIA، Table ARIA، Keyboard Nav
```