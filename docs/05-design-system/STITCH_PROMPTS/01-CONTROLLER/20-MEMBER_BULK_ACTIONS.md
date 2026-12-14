# Stitch Prompt: Controller - Member Bulk Action Modals (7 Modals)

## CONTEXT
- **Application**: Controller
- **Screens**: 7 Bulk Action Modals (من Actions Bar في Members List عند Selection أو بدون Selection)
- **Trigger**: Actions Dropdown في Members List
- **User Role**: Controller، Admin (Permissions: members:bulk_action)
- **Parent Screen**: Members List

## THE 7 BULK ACTIONS (الإجراءات المجمعة الـ 7)

| # | الإجراء | الوصف | Modal Required |
|---|----------|--------|----------------|
| 1 | **Add to Classes** | إضافة أعضاء مختارين لفصول متعددة | ✅ MultiSelect Classes Modal |
| 2 | **Delete from Classes** | إزالة أعضاء من فصول | ✅ MultiSelect Classes Modal |
| 3 | **Members Map** | عرض الأعضاء على Google Maps | ✅ Map Modal |
| 4 | **Add Missing Student** | إنشاء مهمة متابعة للأعضاء | ✅ Missing Task Modal (مفصل) |
| 5 | **Edit Data** | تعديل حقول متعددة للأعضاء المختارين | ✅ Multi-Field Edit Modal |
| 6 | **Delete** | حذف الأعضاء (مع Warning) | ✅ Confirmation Modal |
| 7 | **Merge Members** | دمج أعضاء مكررين | ✅ Merge Modal (Search + Confirm) |
| 8 | **Show Current Grades** | عرض درجات الأعضاء مع Term Selection | ✅ Grades Modal |

---

## STITCH PROMPT FOR GENERATION (1-2: ADD/DELETE FROM CLASSES)

```
Create Bulk Add/Delete from Classes Modals.

MODAL STRUCTURE (Shared):
- Size: lg (max-w-2xl)
- Header: "إضافة للفصول" / "حذف من الفصول" + Close
- Content:
  * Selected Members Summary: "تم اختيار 5 أعضاء" (Badge Count)
  * Classes MultiSelect:
    - Searchable، Grouped by Academic Year/Grade
    - Selected: Chips مع Remove
    - "Select All Visible" / "Clear All"
  * Preview: "سيتم إضافة 5 أعضاء لـ 3 فصول" / "سيتم إزالة 5 أعضاء من 3 فصول"
  * Options (لـ Delete فقط):
    - Checkbox: "نقل للحالة 'ليس في أي فصل'" (Default: Checked)
    - Checkbox: "إزالة من العائلة أيضاً" (Unchecked، Warning)
- Footer:
  * Button Ghost: "إلغاء"
  * Button Primary/Destructive: "تأكيد الإضافة" / "تأكيد الحذف" + Loading State
  * على Success: Toast + Refresh Table + Close Modal

RESPONSIVE: Mobile = Sheet، Desktop = Modal
RTL/LTR: RTL Default
```

---

## STITCH PROMPT FOR GENERATION (3: MEMBERS MAP)

```
Create Members Map Modal.

MODAL STRUCTURE:
- Size: xl (max-w-5xl)، Max-h-[90vh]
- Header: "خريطة الأعضاء" + "فلترة" Button + Close
- Layout: Split View (Map 70% / List 30%)
- Map Panel (Left، Full Height):
  * Google Map (Full Width/Height)
  * Markers: Clustered عند Zoom Out، Individual عند Zoom In
  * Marker Colors: 
    - Default: Primary Blue
    - Selected Members: Success Green
    - Deacons: Gold
    - Missing: Warning Orange
  * Marker Click → Popup: Avatar + Name + Phone + Class + Actions (View، Directions)
  * Controls: Zoom، Fullscreen، Locate Me، Layer Toggle (Satellite/Road)
  * Fit Bounds: Button "إظهار الجميع" → Fit جميع Markers
- List Panel (Right، Overflow-y-auto، Border-l):
  * Search/Filter: Name/Phone، Class Filter
  * List: Virtualized، Member Cards (Avatar، Name، Phone، Class، Distance من Center)
  * Click List Item → Pan Map إلى Marker + Open Popup
  * Selection Checkbox: Sync مع Map Selection
- Footer: "تم عرض 150 عضو" + "تصدير KML" Button

RESPONSIVE: Mobile = Tabs (Map / List)، Tablet/Desktop = Split
THEMES: Map Style يتكيف مع Light/Dark (Mapbox Style)
ACCESSIBILITY: Keyboard Nav في List، Map ARIA Labels
```

---

## STITCH PROMPT FOR GENERATION (4: ADD MISSING STUDENT - من Bulk)

```
Create Add Missing Student Modal (Bulk Version).

MODAL STRUCTURE:
- Size: xl (max-w-4xl)، Steps: 9 Sections (مشابه CreateTaskWizard لكن مع Members Pre-selected)
- Header: "إضافة مهمة متابعة لـ 5 أعضاء" + Close
- Pre-selected Members: Chips Bar (Scrollable، Max 10 Visible + "+N")
- Steps (9 Sections في Accordion أو Wizard):
  1. Owner: Select User (Multi-Select ممكن)، Default: Current User
  2. Members: Already Selected (Read-only، مع Remove Option)
  3. Method: Select (Visit/Call/Message/WhatsApp/Email/Other)
  4. Time: DateTimePicker (Due Date/Time)
  5. Reason: Select (Absence/Mass/Confession/Other) + Custom Text
  6. Status: Initial (Pending/In Progress)
  7. Repeat: Toggle، Pattern (Daily/Weekly/Monthly/Custom)، End Date
  8. Actions: Checklist (Pre-defined + Custom)
  9. Confirm: Summary لكل عضو، Save
- Footer: Back/Next/Finish، Save Draft

DIFFERENCES FROM SINGLE:
- Members Pre-selected، غير قابلة للتغيير (إلا Remove)
- Owner: يمكن تعيين Multiple Owners لكل عضو
- Summary يظهر Counts لكل Step
```

---

## STITCH PROMPT FOR GENERATION (5: EDIT DATA - MULTI-FIELD)

```
Create Bulk Edit Data Modal.

MODAL STRUCTURE:
- Size: xl (max-w-3xl)
- Header: "تعديل بيانات لـ 5 أعضاء" + Close
- Selected Members: Chips Bar (Removable)
- Content:
  * Field Selector: MultiSelect Checkboxes (Searchable، Grouped)
    Groups: Personal (Names، National ID، Birthdate، Gender)، Contact (Mobile، Email، Phone)، Address (City، Area، Street، Property، Floor، Apt)، Education/Work، Spiritual (Deacon، Father of Confession، Behavior)، Family (Role، Family ID)
  * لكل Field مختار: يظهر Input مناسب (Pre-filled إذا Same Value، Empty إذا Different)
    - Indicators: "نفس القيمة للجميع" (Green) / "قيم مختلفة" (Warning مع List)
  * Validation: Real-time، Cross-field (National ID → Birthdate/Gender)
- Preview Panel (Right، Collapsible): "التغييرات المقترحة" - Diff View لكل عضو
- Footer:
  * Button Ghost: "إلغاء"
  * Button Primary: "تطبيق على 5 أعضاء" + Loading
  * Confirmation Modal: "سيتم تحديث 5 أعضاء، 12 حقل، هل تؤكد؟" → Confirm → Progress Bar → Toast + Close

RESPONSIVE: Mobile = Sheet (Steps)، Desktop = Modal مع Sidebar
RTL/LTR: RTL Default
```

---

## STITCH PROMPT FOR GENERATION (6: DELETE - WITH WARNING)

```
Create Bulk Delete Confirmation Modal.

MODAL STRUCTURE:
- Size: md (max-w-md)
- Header: "حذف 5 أعضاء" (Destructive، AlertTriangle Icon) + Close
- Content (Warning Box، bg-error/10، border-error، p-4، rounded-lg):
  * Icon: AlertCircle (48px، text-error)
  * Title: "تحذير: إجراء لا يمكن التراجع عنه" (Heading-md، text-error)
  * Message: "سيتم حذف 5 أعضاء نهائياً. جميع بياناتهم (حضور، درجات، عائلة، متغيبون) ستفقد." (Text-secondary)
  * Checklist (Required، جميعها يجب Check):
    - [ ] أفهم أن الحذف نهائي
    - [ ] ليس هناك نسخة احتياطية حديثة
    - [ ] لقد صدّرت البيانات إذا لزم
  * Member Preview: Scrollable List (Avatar + Name + ID، Max 10 + "+N")
- Footer:
  * Button Ghost: "إلغاء" (Focus Default للسلامة)
  * Button Destructive: "نعم، احذفهم نهائياً" + TrashIcon، Loading State
    - على Click: Disable جميع Buttons → API Call → Progress → Toast Success → Refresh List → Close
  * Cancel Button: "لا، لا تحذف" (Secondary)

ACCESSIBILITY: Focus على Cancel افتراضي، Escape=Close، Focus Trap
THEMES: High Contrast = Borders أسمك، ألوان أوضح
```

---

## STITCH PROMPT FOR GENERATION (7: MERGE MEMBERS)

```
Create Merge Members Modal.

MODAL STRUCTURE:
- Size: xl (max-w-4xl)
- Header: "دمج الأعضاء" + Close
- Stepper (2 Steps): البحث عن مكررين → تأكيد الدمج

STEP 1 - البحث:
- Search Options (Tabs):
  1. Auto-detect: Button "البحث عن مكررين" → يجد أعضاء بنفس Email/National ID/Phone
  2. Manual: Search Input (Name/Email/Phone/National ID) → Results List
  3. Family: Select Family → Members في نفس العائلة
- Results: DataTable مع Checkboxes
  * Columns: Select، Avatar+Name، Email، Phone، National ID، Family، Actions
  * Grouping: مجموعات مكررة (Same Email، Same National ID، Same Phone، Same Family)
  * Selection: Checkbox لكل عضو، "Select All in Group"
  * Action: "تحديد للدمج" → يضاف لـ Merge List

STEP 2 - التأكيد:
- Merge List: Groups of Members to Merge
  * Group Card: "مجموعة 1 (3 أعضاء - Same Email)"
    - Members: Cards (Avatar، Name، Email، Phone، National ID، Created Date)
    - Master Selection: Radio Button لاختيار "السجل الرئيسي" (يحتفظ بالـ ID، البيانات)
    - Merge Strategy: 
      * Data: Keep Master / Merge All (Combine Notes، Latest Dates، Union of Classes/Family)
      * History: Keep All History / Merge to Master
    - Preview Result: "السجل النهائي: أحمد محمد علي (ID: mem_123) مع 3 فصول، 2 رقم هاتف"
- Footer:
  * Back Button
  * Button Primary: "تنفيذ الدمج" + Loading
    - على Success: Toast "تم دمج 3 أعضاء في 1" → Refresh List → Close

RESPONSIVE: Mobile = Sheet (Steps)، Desktop = Modal
ACCESSIBILITY: Focus Management، Live Regions للنتائج
```

---

## STITCH PROMPT FOR GENERATION (8: SHOW CURRENT GRADES)

```
Create Show Current Grades Modal (Bulk).

MODAL STRUCTURE:
- Size: xl (max-w-4xl)
- Header: "درجات 5 أعضاء" + Close
- Toolbar:
  * Term Selector: Select (Required، Year/Term)، Auto-load
  * Class Filter: MultiSelect (إذا Members من فصول مختلفة)
  * View Toggle: Table / Cards
  * Export Button: "تصدير" (8 Formats)
- Content:
  * Summary Cards: Total Members، Exams Count، Average Score، Pass Rate
  * View Mode - Table (Default):
    * DataTable:
      - Columns: Member (Avatar+Name)، Class، ثم Dynamic Columns لكل Exam (Subject، Score، Max، %، Grade)
      - Rows: كل عضو = Row، Exams ك Columns
      - Sorting: بالاسم، بالمعدل، بدرجة مادة محددة
      - Row Click → Member Grades Detail Modal
      - Sticky: Member Column + First Exam Column
    * Pagination/Virtualization
  * View Mode - Cards (Mobile/Tablet):
    * Member Card: Avatar+Name+Class، Grid من Exam Scores (Subject: Score/Max، Color Coded)
    * Swipe بين الأعضاء
- Footer: Close Button

RESPONSIVE: Mobile = Sheet (Cards View)، Tablet/Desktop = Modal (Table)
THEMES: Grade Colors (Success/Warning/Error بناءً على Pass/Fail)
ACCESSIBILITY: Table ARIA، Keyboard Nav، Screen Reader للدرجات
```

---

## COMPONENTS TO REUSE
- `Modal` (Sizes: md، lg، xl)، `Sheet`، `Stepper`، `Tabs`، `DataTable`، `MultiSelect`، `SearchInput`، `GoogleMap`، `AlertDialog`، `Toast`، `ProgressBar`، `DiffViewer`، `Chips`، `VirtualizedList`

---

## QUALITY CHECKLIST
- [ ] جميع 7/8 Modals تعمل بشكل مستقل
- [ ] Add/Delete Classes: MultiSelect مع Preview صحيح
- [ ] Map Modal: Markers، Clustering، List Sync يعمل
- [ ] Missing Student Bulk: Pre-selection يعمل، Owner Assignment صحيح
- [ ] Edit Data: Field Selector، Diff Preview، Validation يعمل
- [ ] Delete: Warning قوي، Checklist مطلوب، Cancel Default Focus
- [ ] Merge: Auto-detect، Manual Search، Master Selection، Preview صحيح
- [ ] Show Grades: Term Selector، Table/Card Views، Export يعمل
- [ ] Mobile: Sheets تعمل، Navigation سلس
- [ ] RTL/LTR صحيح في جميع Modals
- [ ] جميع الثيمات تعمل
- [ ] Focus Management، Escape Handling، Accessibility