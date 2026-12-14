# Stitch Prompt: Controller - Members List Page

## CONTEXT
- **Application**: Controller (School Management)
- **Screen**: Members List (صفحة قائمة الأعضاء)
- **Route**: `/members`
- **User Role**: Controller، Admin، Teacher (Permissions: members:read)
- **Parent Screen**: Dashboard (Nav Menu → Members)
- **Child Screens**: Member Detail Modal، Add Member Modal، Add Members Modal

## FUNCTIONALITY
- **Primary Purpose**: عرض، بحث، فلترة، تصدير، إجراءات مجمعة على الأعضاء
- **Key Actions**: 
  - Add Member (Single - 14-step Modal)
  - Add Members (Bulk - UI أو Excel)
  - Search (Real-time، Name/Phone)
  - Advanced Filters (16+ فلاتر)
  - Export (8 Formats، Options Modal)
  - Bulk Actions (7 إجراءات على المختار/الكل)
  - Pagination / Infinite Scroll
- **Data Displayed**: Table مع Select، Image+Name، Email، Phone، Other Phones
- **States**: Loading، Empty، Error، Partial Load

## LAYOUT STRUCTURE
- **Layout**: AppLayout (Header + Sidebar + Main)
- **Header**: Page Title "الأعضاء" + Actions Bar
- **Actions Bar (Sticky Top داخل Main، Z-Index 20)**:
  - Add Member Button (Primary)
  - Add Members Button (Secondary)
  - Search Input (Debounced، 300px، Clear Button)
  - Filter Button (يفتح Filter Sidebar/Sheet، Badge مع عدد الفلاتر النشطة)
  - Export Button (Secondary، يفتح Modal)
- **Filter Sidebar (Desktop: Sidebar Right 320px / Mobile/Tablet: Sheet من اليمين)**:
  - 16+ Filter Sections قابلة للطي
  - Apply / Clear All / Save Preset
- **Main Table Area**:
  - DataTable مع Columns: Select، Name (Image+Name)، Email، Phone، Other Phones
  - Row Actions: View، Edit، Delete (على كل صف)
  - Bulk Selection: Header Checkbox → Select All Visible / All Pages
  - Pagination: Page Size Selector (10، 20، 50، 100)، Page Numbers
- **Empty State**: Illustration + "لا يوجد أعضاء" + "إضافة أول عضو" Button

## RESPONSIVE BEHAVIOR
- **Mobile (< 768px)**: 
  - Actions Bar: Stacked، Buttons Full-width
  - Filter: Sheet من اليمين (Full Height)
  - Table: Card View (MemberCard Compact) مع Infinite Scroll
  - Pagination: Previous/Next فقط
- **Tablet (768-1024px)**:
  - Filter: Collapsible Sidebar
  - Table: Priority Columns (Name، Phone، Actions) + Horizontal Scroll
- **Desktop (1024-1536px)**:
  - Filter: Permanent Sidebar Right
  - Table: Full Columns
- **Large/Projector**: Table كثيف، Page Size 100

## RTL/LTR SPECIFICS
- **RTL**: 
  - Filter Sidebar: يمين
  - Table: RTL Flow، Name Column أول، Actions آخر
  - Search: Icon يمين، Clear يسار
  - Pagination: Previous يمين، Next يسار
- **LTR**: معكوس

## THEME VARIATIONS
- **Light/Dark/High Contrast**: Standard
- **Liturgical Season**: 
  - Add Member Button: Seasonal Color
  - Active Filters Badge: Seasonal Color
  - Row Hover: Seasonal Accent

## ACCESSIBILITY
- **ARIA**: 
  - Table: `role="grid"`، `aria-rowcount`، `aria-colcount`
  - Rows: `role="row"`، `aria-selected`، `aria-expanded` للـ Expandable
  - Checkboxes: `role="checkbox"`، `aria-checked`
  - Search: `role="searchbox"`، `aria-autocomplete="list"`
  - Filter Button: `aria-expanded`، `aria-controls="filter-sidebar"`
- **Keyboard**: 
  - Table Navigation: Arrow Keys (Row/Cell)، Space (Select)، Enter (View)
  - Header Checkbox: Space (Select All)
  - Escape: يغلق Filter Sidebar/Sheet
- **Screen Reader**: يعلن عدد النتائج، الفلاتر النشطة، حالة التحميل

## INTERACTIONS & ANIMATIONS
- **Entry**: Table Fade-in + Rows Stagger (30ms each)
- **Search**: Debounced 300ms → Skeleton Rows → Results
- **Filter Sidebar**: Slide-in من اليمين (200ms) / Sheet Slide-up (Mobile)
- **Filter Change**: Loading Overlay على Table → Results
- **Row Hover**: Elevation + Background
- **Row Selection**: Checkbox Animation (Spring 150ms)
- **Bulk Select All**: Animation متسلسل (50ms delay)
- **Pagination**: Page Change → Skeleton → New Data
- **Export Modal**: Fade-in + Scale (200ms)
- **Add Member Modal**: Slide-up (Mobile) / Center Fade (Desktop) - 14 Steps مع Stepper

## DESIGN REFERENCES
- **Inspiration**: Airtable، Notion Tables، Linear Issues
- **Brand**: Professional، Data-dense، Efficient

## COMPONENTS TO REUSE
- `AppLayout`، `DashboardLayout`
- `DataTable` (Sorting، Filtering، Pagination، Selection، Virtualization، Row Actions)
- `MemberCard` (Compact variant für Mobile)
- `FilterSidebar` / `FilterSheet`
- `SearchInput` مع Debounce
- `Button` (Primary، Secondary، Ghost، Destructive)
- `Select`، `MultiSelect`، `DateRangePicker`، `CheckboxGroup`
- `Modal` (Add Member - 14 Step Wizard)
- `Sheet` (Mobile Filters، Add Members Bulk)
- `Dropdown` (Export Options، Bulk Actions)
- `Pagination`، `Skeleton`، `EmptyState`
- `Toast` (Success/Error Notifications)
- `Stepper` (14-step Member Creation)

## STITCH PROMPT FOR GENERATION
```
Create a professional Members List page for a Church School Management System (Controller app).

LAYOUT:
- AppLayout with Header + Sidebar + Main (p-6 lg:p-8)
- Main Content (Space-y-6):

ACTIONS BAR (Sticky top-0 z-20 bg-secondary/95 backdrop-blur-sm border-b border-primary py-4 flex flex-col sm:flex-row gap-4):
- Left (RTL: Right) - Primary Actions:
  * Button Primary: "إضافة عضو" + PlusIcon, على Click → AddMemberModal (14-step)
  * Button Secondary: "إضافة أعضاء" + UsersIcon, على Click → AddMembersSheet (UI/Excel)
- Center: SearchInput (w-full sm:w-96)
  * Input: placeholder="البحث بالاسم أو الهاتف...", leftIcon=SearchIcon, rightIcon=XIcon (when value), clear on click
  * Debounced 300ms
- Right (RTL: Left) - Secondary Actions:
  * FilterButton: Secondary, "فلاتر" + FilterIcon + Badge (active filters count), aria-expanded, aria-controls="filter-sidebar"
    - Click → FilterSidebar (Desktop) / FilterSheet (Mobile/Tablet)
  * ExportButton: Secondary, "تصدير" + DownloadIcon, على Click → ExportModal

FILTER SIDEBAR (Desktop: Fixed Right, w-80, h-full, z-30, bg-secondary, border-l border-primary, overflow-y-auto, p-4) / FILTER SHEET (Mobile/Tablet: Sheet from Right, w-full, h-full):
- Header: Flex items-center justify-between
  * Title: "الفلاتر" - heading-md
  * ClearAll: Ghost-sm "مسح الكل" (disabled إذا لا فلاتر)
  * SavePreset: Ghost-sm "حفظ مسبق" + SaveIcon
- Sections (16+ Collapsible Sections, gap-4, default open أول 3):
  1. Classes: MultiSelect (Searchable، "في فصول" / "ليس في فصول" + TextInput للفصل)
  2. Address: City (Select)، Area (Select)، Street (Text)، Property Number (Text)
  3. Gender: Radio Group (Male / Female / All)
  4. Has Image: Toggle (Yes / No / All)
  5. Events: MultiSelect Events، Attendance Filter (لم يحضر منذ أيام/تاريخ)
  6. Missing Students: Toggle (Yes / No / All)
  7. Birthdate/Age: DateRange OR YearRange (Radio Toggle)
  8. Created/Updated: DateRange (Created / Updated Toggle)
  9. Marital Status: MultiSelect (Single / Married / Widow / Divorced)
  10. Phone: Toggle (Has / No / Search by Phone)
  11. Education/Work: Education Type (Select)، Place (Text)، Qualifications (Text)، Year (Number)، Work Type (Select)، Work Place (Text)
  12. Deacon: Toggle (Yes / No / All)
  13. Has Notes: Toggle (Yes / No / All)
  14. Old Mass/Portion Absence: Number Input (Min 0)
  15. Incomplete Data: MultiSelect (Fields missing)
  16. Custom: Textarea لـ Custom Query (Advanced)
- Footer (Sticky Bottom): Flex gap-2
  * Button Ghost: "إلغاء" (Sheet فقط)
  * Button Primary: "تطبيق الفلاتر" + CheckIcon

MAIN TABLE AREA:
- DataTable (Full Features):
  * Columns:
    1. Select: Checkbox (Header: Select All Visible / All Pages), w-12
    2. Name: Image (Avatar 32px) + Name (Bold) + Class Badges (Max 2، +N)، Sortable، Min-w-[200px]
    3. Email: Text، Truncate، Sortable، Copy on Click
    4. Phone: Primary Mobile + Other Phones (Tooltip)، Sortable، Click → Tel Link
    5. Other Phones: Badge Count، Hover → Tooltip مع القائمة
    6. Actions: Dropdown (View، Edit، Delete)، w-48، Sticky End
  * Features:
    - Sorting: Click Header → Asc/Desc/None، Multi-sort (Shift+Click)
    - Filtering: Header Filter Icons (Text/Select/Date/Number) - Server-side
    - Pagination: Bottom، Page Size Select (10/20/50/100)، Page Numbers، First/Last، Prev/Next
    - Selection: Header Checkbox → Select All Visible / All Pages (Confirm Modal لـ All Pages)
    - Row Actions: View (EyeIcon) → MemberDetailModal، Edit (EditIcon) → AddMemberModal (Pre-filled)، Delete (TrashIcon) → AlertDialog
    - Bulk Actions (عندما لا Selection أو عند Selection): Dropdown في Actions Bar يظهر عند Selection
      - Add to Classes (MultiSelect Classes Modal)
      - Delete from Classes (MultiSelect Classes Modal)
      - Members Map (Google Maps Modal مع Markers + List)
      - Add Missing Student (MissingTaskModal مفصل)
      - Edit Data (MultiSelect Fields Modal)
      - Delete (AlertDialog مع Warning)
      - Merge Members (Search & Merge Modal)
      - Show Current Grades (ResultsModal مع Term Select + Table + Export)
    - Virtualization: إن > 1000 صف
    - Loading: Skeleton Rows (5 rows)
    - Empty: Illustration + "لا يوجد أعضاء مطابقون" + "إضافة أول عضو" Button

RESPONSIVE:
- Mobile (< 768px):
  * Actions Bar: Stacked، Buttons Full-width
  * Search: Full-width
  * Filter: Sheet (Right، Full Height، Handle Bar)
  * Table: Card View (MemberCard Compact) مع Infinite Scroll
    - MemberCard: Avatar + Name + Phone + Email + Class Badges + Actions Dropdown
  * Pagination: Prev/Next فقط، Page Info
- Tablet (768-1024px):
  * Filter: Collapsible Sidebar (w-72)
  * Table: Priority Columns (Name، Phone، Actions) + Horizontal Scroll للباقي
- Desktop (1024-1536px):
  * Filter: Permanent Sidebar (w-80)
  * Table: Full Columns
- Large/Projector:
  * Page Size Default: 100
  * Dense Mode Option

THEMES:
- Light/Dark/High Contrast: Global Design System
- Liturgical Season: 
  * Add Member Button: bg=var(--brand-primary) seasonal
  * Active Filters Badge: bg=var(--brand-primary) seasonal
  * Row Hover: bg=var(--brand-primary-light) seasonal (opacity 0.1)

RTL/LTR:
- dir="rtl" default
- Filter Sidebar: Right (RTL) / Left (LTR)
- Table: RTL Flow، Name First، Actions Last
- Search: Icon Right، Clear Left
- Pagination: Previous Right، Next Left
- Select/MultiSelect: Options RTL Flow

ANIMATIONS:
- Page Entry: Table .animate-fade-in + Rows .animate-slide-up stagger (30ms)
- Search: Debounce 300ms → Skeleton → Results
- Filter Sidebar: Slide-in Right .transition-normal (200ms) / Sheet Slide-up (Mobile)
- Filter Change: Table Overlay .animate-fade-in → New Data
- Row Hover: Elevation 1→2 .transition-fast
- Row Selection: Checkbox .animate-scale-in spring (150ms)
- Bulk Select All: Sequential .animate-scale-in (50ms delay each)
- Pagination: Skeleton → New Data .transition-fast
- Export Modal: .animate-fade-in + .animate-scale-in (200ms)
- Add Member Modal: Mobile=Sheet (Bottom، Full)، Desktop=Modal (Center، Size=xl، Max-h-[90vh])

ACCESSIBILITY:
- Table: role=grid aria-rowcount aria-colcount
- Rows: role=row aria-selected aria-expanded
- Checkboxes: role=checkbox aria-checked
- Search: role=searchbox aria-autocomplete=list
- Filter Button: aria-expanded aria-controls=filter-sidebar
- Keyboard: Arrows Navigate، Space Select، Enter View، Escape Close Sidebar/Sheet
- Screen Reader: Announces Results Count، Active Filters، Loading State
- Focus Trap في Modals/Sheets
```

## QUALITY CHECKLIST
- [ ] Table يعرض البيانات بشكل صحيح مع جميع الأعمدة
- [ ] Sorting يعمل على جميع الأعمدة القابلة للترتيب
- [ ] Search Debounced مع Skeleton Loading
- [ ] Filter Sidebar/Sheet يفتح ويغلق بشكل صحيح
- [ ] جميع 16+ فلتر تعمل وتؤثر على النتائج
- [ ] Pagination مع Page Size Selector يعمل
- [ ] Row Selection (Single/Multi/All Pages) يعمل
- [ ] Bulk Actions Dropdown يظهر عند Selection
- [ ] Add Member Modal يفتح مع 14 Step Wizard
- [ ] Export Modal مع جميع الخيارات (8 Formats)
- [ ] Empty State مع Illustration و CTA
- [ ] Mobile: Card View مع Infinite Scroll
- [ ] RTL/LTR صحيح في Table، Filters، Pagination
- [ ] جميع الثيمات تعمل
- [ ] Focus Management في Modals/Sheets
- [ ] Keyboard Navigation في Table
- [ ] Touch Targets ≥ 44px على Mobile