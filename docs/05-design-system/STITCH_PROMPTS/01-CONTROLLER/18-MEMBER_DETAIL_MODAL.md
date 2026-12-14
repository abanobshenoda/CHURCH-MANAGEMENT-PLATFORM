# Stitch Prompt: Controller - Member Detail Modal

## CONTEXT
- **Application**: Controller
- **Screen**: Member Detail Modal (تفاصيل العضو - Modal مع تابات)
- **Trigger**: Click على عضو في Members List أو Search Results
- **User Role**: Controller، Admin، Teacher (Permissions: members:read)
- **Parent Screen**: Members List / Dashboard Search

## FUNCTIONALITY
- **Primary Purpose**: عرض شامل لبيانات العضو مع إمكانية التعديل والتنقل للأقسام المرتبطة
- **Key Actions**: 
  - View/Edit بيانات العضو
  - Family Treeعرض وتعديل
  - Attendance History مع فلترة
  - Grades View مع Term Selector
  - Missing Tasks للعضو
  - Actions: Edit، Delete، Merge، Add Missing، Send Message
- **Data Displayed**: 5 تابات: بيانات، عائلة، حضور، درجات، متغيبون

## LAYOUT STRUCTURE
- **Modal Size**: xl (max-w-4xl)، Max-h-[90vh]، Overflow-y-auto
- **Header**: Avatar + Name + Status Badges + Actions Dropdown (Edit، Delete، Merge، Add Missing، Send Message، View Grades)
- **Tab Navigation**: Sticky Top، 5 Tabs: البيانات | العائلة | الحضور | الدرجات | المتغيبون
- **Tab Panels**: Scrollable، كل تبويب محتوى مستقل

## RESPONSIVE BEHAVIOR
- **Mobile**: Modal = Sheet (Bottom، Full Height)، Tabs = Scrollable Horizontally
- **Tablet/Desktop**: Modal Centered، Tabs Visible

## RTL/LTR SPECIFICS
- **RTL**: Avatar يمين، Name يسار، Tabs RTL Flow، Family Tree RTL
- **LTR**: معكوس

## THEME VARIATIONS
- Standard Light/Dark/High Contrast
- Liturgical Season: Accent Colors على Active Tab

## ACCESSIBILITY
- Focus Trap في Modal
- Tab Navigation: Arrow Keys بين التابات، Tab داخل المحتوى
- Escape يغلق Modal
- ARIA: `role="dialog"`، `aria-modal="true"`، `aria-labelledby="member-detail-title"`

## INTERACTIONS & ANIMATIONS
- Entry: Fade-in + Scale-in (200ms)
- Tab Switch: Cross-fade (150ms)
- Family Tree: Collapse/Expand Animation
- Grades: Term Selector Change → Content Cross-fade

## COMPONENTS TO REUSE
- `Modal` (Size xl)، `Tabs`، `Avatar`، `Badge`، `Button`، `Dropdown`، `DataTable`، `FamilyTree`، `AttendanceTimeline`، `GradesTable`، `MissingTaskList`، `Stepper` (للـ Edit)

---

## STITCH PROMPT FOR GENERATION

```
Create Member Detail Modal for Controller app.

MODAL STRUCTURE:
- Size: xl (max-w-4xl)، Max-h-[90vh]، Overflow-hidden
- Header (Sticky Top، bg-secondary، Border-b، p-4، Flex Items-center Justify-between):
  * Left: Flex Items-center Gap-4
    - Avatar (xl، 64px، Image/Fallback مع Name Initials)
    - Flex Flex-col:
      * Name: Heading-lg، Font-bold
      * Badges Row: Flex Gap-2 Flex-wrap
        * Status: Active/Inactive/Archived (Badge)
        * Deacon: إذا Deacon (Badge مع Rank، Ordination Date)
        * Role في العائلة: Father/Mother/Son/Daughter
  * Right: Flex Items-center Gap-2
    - Dropdown Menu (Actions):
      * Edit (Icon: Edit) → يفتح AddMemberModal مع البيانات الحالية (Edit Mode)
      * View Grades (Icon: Award) → يفتح Grades Tab مباشرة
      * Add Missing (Icon: AlertCircle) → يفتح MissingTaskModal مع Member Pre-selected
      * Send Message (Icon: MessageSquare) → يفتح CommunicationModal
      * Merge Members (Icon: GitMerge) → يفتح MergeModal مع هذا العضو
      * Delete (Icon: Trash، Destructive) → AlertDialog Confirm
    - Close Button (Ghost، XIcon)

- Tab Navigation (Sticky Top، bg-secondary، Border-b، Flex Gap-1، p-2، Overflow-x-auto):
  * Tabs: البيانات | العائلة | الحضور | الدرجات | المتغيبون
  * Active: bg-primary، text-inverse، Shadow-sm
  * Inactive: text-secondary، Hover:bg-tertiary
  * RTL: Tab Order مقلوب، Indicator يسار
  * Keyboard: Arrow Left/Right للتنقل، Home/End لأول/آخر

- Tab Panels (Flex-1، Overflow-y-auto، p-6، Space-y-6):

=== TAB 1: البيانات (البيانات الشخصية) ===
- Grid 2 cols (lg:grid-cols-2 Gap-6):
  * Section: المعلومات الشخصية (Col-span-1)
    - Fields Grid (Gap-4):
      - Avatar (Large، 128px) مع Edit Button (Ghost-sm) → ImageUpload
      - Name Fields: First، Second، Third، Fourth (4 Inputs في Row، Gap-2)
      - National ID: Input مع Validation، Auto-extract Birthdate/Gender
      - Birthdate: DatePicker (Gregorian + Coptic + Hijri Display)
      - Gender: Radio Group (Male/Female)
      - Marital Status: Select (Single/Married/Widow/Divorced)
      - Behavior Degree: Number Input (0-100، Default 10)
      - Deacon Info (إذا Deacon): Rank Select، Ordination DatePicker، Donating Bishop Input
      - Father of Confession: Select مع Add New Button
      - Notes: Textarea (3 rows)
  * Section: معلومات التواصل (Col-span-1)
    - Mobile: Input (Egyptian Validation، 11 digits)
    - Telephone: Input
    - Email: Input (Email Validation)
    - Other Phones: Tag Input (Add/Remove)
  * Section: العنوان (Col-span-2، Full Width)
    - Tabs: النموذج | الخريطة
    - Form Tab: City (Select/Auto من National ID)، Area (Select من Members)، Street، Property Number، Floor، Apartment، Distinctive Features (Textarea)
    - Map Tab: Google Map مع Marker (Lat/Lng من Form أو Geocoding)
  * Section: التعليم والعمل (Col-span-2)
    - Education: Type Select، Qualifications Input، Place Input، Year Input (Multi-year مع Add Button)
    - Work: Type Select، Place Input

=== TAB 2: العائلة ===
- Header: Flex Justify-between Items-center
  * Title: "العائلة" - Heading-md
  * Button: "إضافة للFamily" + PlusIcon → FamilyModal (Member Pre-selected)
- Family Tree Component:
  * Visual Tree: Canvas/SVG أو CSS Grid-based
  * Nodes: Avatar + Name + Role (Father/Mother/Son/Daughter)
  * Connections: Lines بين الأب/الأم والأبناء
  * Interactions: Click Node → Highlight، Hover → Tooltip مع Details
  * Empty State: "لا يوجد عائلة" + Button "إضافة للعائلة"
- Family Members List (DataTable أسفل Tree):
  * Columns: Avatar+Name، Role، Phone، Address، Actions
  * Actions: Edit Role، Remove from Family

=== TAB 3: الحضور ===
- Header: Flex Items-center Justify-between Gap-4
  * Title: "سجل الحضور" - Heading-md
  * Filters: Event Select (MultiSelect)، Date Range، Status (Present/Absent/All)
  * Export Button: "تصدير" + DownloadIcon
- Attendance Timeline (Vertical Timeline):
  * Items: لكل جلسة (أحدث أول)
  * Item: Dot (Color=Status)، Date/Time، Event Name، Status Badge، Marked By، Time
  * Click Item → AttendanceSessionDetailModal
- Summary Cards (Top، Grid 4 cols): Total Sessions، Present، Absent، Rate%

=== TAB 4: الدرجات ===
- Header: Flex Items-center Justify-between Gap-4
  * Title: "الدرجات والنتائج" - Heading-md
  * Term Selector: Select (Required، Year/Term)، Auto-load
  * Export Button: "تصدير" + DownloadIcon
- Grades Table (DataTable):
  * Columns: Exam، Subject، Date، Score، Max/Min، Percentage، Grade، Rank، Actions
  * Row Click → GradeDetailModal (مع Correction History إذا موجود)
  * Summary Row: Average، Total، Rank، Percentage
- Charts (Below Table، Grid 2 cols):
  * Bar Chart: Scores per Subject
  * Line Chart: Trend across Terms

=== TAB 5: المتغيبون ===
- Header: "مهام المتابعة للعضو" - Heading-md
- Missing Tasks List (DataTable):
  * Columns: Task Title، Type، Status (Toggle Button)، Assigned To، Due Date، Created Date، Actions
  * Status Toggle: Pending ↔ In Progress ↔ Completed (Color Coding)
  * Row Actions: View Details، Mark Done (إذا Assigned to Current User)
- Summary: Pending Count، Completed Count، Overdue Count

MODAL FOOTER (Sticky Bottom، bg-secondary، Border-t، p-4، Flex Justify-end Gap-3):
- Button Ghost: "إغلاق"
- Button Primary: "تعديل البيانات" + EditIcon → يفتح AddMemberModal (Edit Mode، All Steps Pre-filled)

RESPONSIVE:
- Mobile: Sheet (Bottom، Full Height)، Tabs Scrollable Horizontal
- Tablet: Modal lg
- Desktop: Modal xl

THEMES: Standard + Liturgical Season Accent على Active Tab
RTL/LTR: RTL Default، Family Tree RTL Flow، Tabs RTL Order
ACCESSIBILITY: Focus Trap، Arrow Keys تابات، Escape Close، ARIA Labels
ANIMATIONS: Entry Fade+Scale (200ms)، Tab Switch Cross-fade (150ms)، Timeline Stagger
```

---

## QUALITY CHECKLIST
- [ ] جميع 5 التابات تعمل وتحمّل البيانات الصحيحة
- [ ] Family Tree يعرض العلاقات بشكل صحيح (RTL)
- [ ] Attendance Timeline مع فلترة صحيحة
- [ ] Grades Table مع Term Selector يعمل
- [ ] Missing Tasks مع Status Toggle يعمل
- [ ] Actions Dropdown يفتح الموديلات الصحيحة مع Pre-selection
- [ ] Edit Button يفتح AddMemberModal في Edit Mode
- [ ] Mobile: Sheet مع Tabs Scrollable
- [ ] RTL/LTR صحيح في Family Tree، Tabs، Tables
- [ ] جميع الثيمات تعمل
- [ ] Focus Trap، Escape Close، Keyboard Nav