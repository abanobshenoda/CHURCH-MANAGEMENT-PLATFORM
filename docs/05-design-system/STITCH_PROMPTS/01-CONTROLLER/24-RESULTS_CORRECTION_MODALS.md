# Stitch Prompt: Controller - Results & Correction Modals

## CONTEXT
- **Application**: Controller
- **Screens**: Results Display Modal، Correction Request Modal، Correction Approval Modal
- **Trigger**: Results List Actions، Member Detail → Grades Tab
- **User Role**: Controller، Admin، Teacher، Student، Parent (Permissions متدرجة)
- **Parent Screen**: Results Page / Member Detail → Grades Tab

---

## STITCH PROMPT FOR GENERATION (RESULTS DISPLAY MODAL - FOR MEMBER)

```
Create Results Display Modal for a Specific Member.

MODAL STRUCTURE:
- Size: xl (max-w-4xl)، Max-h-[90vh]
- Header: Member Avatar + Name + Class + "النتائج: [Term Name]" + Actions (Export، Print، Close)
- Toolbar (Sticky، Flex Gap-4 Flex-wrap):
  * Term Selector: Select (Required، Year/Term)، Auto-load
  * View Toggle: Table / Cards / Transcript
  * Group By: Subject / Exam Date / None
  * Show: All / Passed Only / Failed Only
- Content:

=== TABLE VIEW (Default) ===
- DataTable:
  * Columns: Exam، Subject، Date، Score، Max، Min، Weight، Percentage، Grade، Rank، Actions
  * Row Colors: Pass (Success bg/10)، Fail (Error bg/10)
  * Sorting: بالترتيب الافتراضي (Date)، قابل للتغيير
  * Row Click → Exam Detail Modal (إذا Permission)
  * Footer Summary: Total Exams، Total Score، Average، Percentage، Rank، Pass/Fail Count
- Sticky Header، Horizontal Scroll إذا Overflow

=== CARDS VIEW (Mobile/Tablet) ===
- Grid: grid-cols-1 sm:grid-cols-2 Gap-4
- Exam Card: bg-secondary، Border، Rounded-xl، p-4
  * Header: Exam Title + Subject Badge
  * Score Display: Large (Display-md)، Score/Max، Percentage، Grade Badge
  * Details: Date، Weight، Rank
  * Progress Bar: Score/Max (Color: Success/Warning/Error)
  * Actions: View Details

=== TRANSCRIPT VIEW (Print-Friendly) ===
- Header: Church Logo، Member Info، Term، Date
- Table: جميع المواد مع Scores، Totals، Averages
- Footer: Signature Lines، Date، Official Stamp Placeholder
- "طباعة" Button → Window Print

- Footer: Close Button

EXPORT OPTIONS (من Header):
- Button: "تصدير" → ExportModal (8 Formats، Options: Include Rank، Include Average، Group by Subject)

RESPONSIVE: Mobile = Sheet (Cards View Default)، Tablet/Desktop = Modal (Table Default)
RTL/LTR: RTL Default، Table RTL Flow
ACCESSIBILITY: Table ARIA، Print Stylesheet، Screen Reader للدرجات
```

---

## STITCH PROMPT FOR GENERATION (CLASS RESULTS MODAL - VIEW BY CLASS)

```
Create Class Results View Modal.

MODAL STRUCTURE:
- Size: xl (max-w-5xl)، Max-h-[90vh]
- Header: Class Name + "نتائج الفصل: [Term]" + Class Stats (Avg، Highest، Lowest، Pass Rate) + Export
- Toolbar: Term Selector، Subject Filter، View Toggle (Table / Rankings / Charts)
- Content Tabs: الترتيب | توزيع الدرجات | تحليل المواد | مقارنات

=== تبويب 1: الترتيب (Rankings) ===
- DataTable:
  * Columns: Rank، Member (Avatar+Name)، Total، Average، Percentage، Grade، Pass/Fail، Trend (vs Previous Term)
  * Row Click → Member Results Modal
  * Sticky: Rank + Member Columns
  * Highlight: Top 3 (Gold/Silver/Bronze Badges)، Bottom 10% (Warning)

=== تبويب 2: توزيع الدرجات (Distribution) ===
- Charts Grid (2x2):
  * Histogram: Score Distribution (جميع المواد)
  * Box Plot: Score Distribution per Subject
  * Bar Chart: Pass/Fail Count per Subject
  * Scatter: Attendance vs Average Score

=== تبويب 3: تحليل المواد (Subject Analysis) ===
- Subject Cards Grid:
  * Card: Subject Name، Average، Median، Std Dev، Pass Rate، Highest، Lowest، Trend
  * Chart: Mini Sparkline (Score Trend across Exams)
  * "عرض التفاصيل" → Subject Detail Modal

=== تبويب 4: مقارنات (Comparisons) ===
- Compare: هذا الفصل vs فصول أخرى / نفس الفصل فصل سابق / متوسط المدرسة
- Table: Metric، This Class، Comparison، Difference، Status

RESPONSIVE: Mobile = Sheet (Stacked)، Desktop = Modal
THEMES: Grade Colors، Rank Colors (Gold/Silver/Bronze)
ACCESSIBILITY: Charts ARIA، Table ARIA
```

---

## STITCH PROMPT FOR GENERATION (CORRECTION REQUEST MODAL - MEMBER/TEACHER)

```
Create Correction Request Modal (Request Grade Correction).

MODAL STRUCTURE:
- Size: lg (max-w-2xl)
- Header: "طلب تصحيح درجة" + Close
- Content (Form، Space-y-6):
  * Exam Info (Read-only Card):
    - Exam Title، Subject، Date، Member Name، Current Score/Max
  * Request Details:
    - New Score: Number Input (Min 0، Max = Exam Max، Required)
    - Reason: Textarea (Required، Min 20 chars، "اذكر سبب طلب التصحيح بالتفصيل...")
    - Evidence: FileUpload (Optional، Max 5MB، Types: PDF، Images، Docs)
      * "إرفاق مستندات داعمة (اختياري)"
  * Declaration Checkbox (Required):
    - [ ] "أقر بأن المعلومات أعلاه صحيحة وأتحمل مسؤوليتها"
- Footer:
  * Button Ghost: "إلغاء"
  * Button Primary: "إرسال الطلب" + Loading
    - على Success: Toast "تم إرسال طلب التصحيح" → Close → Refresh
    - Validation: New Score مختلف عن Current، Reason غير فارغ، Declaration Checked

RESPONSIVE: Mobile = Sheet، Desktop = Modal
RTL/LTR: RTL Default
ACCESSIBILITY: Form Validation ARIA، FileUpload ARIA
```

---

## STITCH PROMPT FOR GENERATION (CORRECTION APPROVAL MODAL - CONTROLLER/ADMIN)

```
Create Correction Approval Modal (Review & Approve/Reject).

MODAL STRUCTURE:
- Size: xl (max-w-4xl)
- Header: "مراجعة طلب التصحيح: [Request ID]" + Status Badge (Pending/Approved/Rejected) + Close
- Layout: Split View (Left: Request Details، Right: Actions)

=== LEFT PANEL: Request Details ===
- Request Info Card:
  * Member: Avatar + Name + Class
  * Exam: Title، Subject، Date
  * Current Score: Display-lg (Current/Max)
  * Requested Score: Display-lg (New/Max) - Color: Warning
  * Difference: Badge (+5 / -3، Color: Success/Error)
  * Requested By: Avatar + Name + Role + Date
  * Reason: Text (Prose)
  * Evidence: File List (Preview، Download)
- History Timeline (إذا Previous Actions):
  * Item: Date، Action (Requested/Reviewed/Approved/Rejected/Re-graded)، By، Notes

=== RIGHT PANEL: Review Actions ===
- Status Selector (Radio Group، Large Cards):
  *Pending (Default، Warning Badge): "قيد المراجعة"
  *Approve (Success Badge): "موافقة" 
    - إذا اخترت: يظهر New Score Confirmation Input (Pre-filled from Request)
    - Option: "إعادة تصحيح" (Re-grade) → New Score Input
  *Reject (Error Badge): "رفض"
    - إذا اخترت: Required Rejection Reason Textarea (Min 10 chars)
- Reviewer Notes: Textarea (Optional، "ملاحظات المراجع...")
- Footer Actions:
  * Button Ghost: "الرجوع" (إذا Pending)
  * Button Primary/Success/Error: "اعتماد" / "رفض" / "إعادة تصحيح" + Loading
    - على Action: Confirmation Modal → API → Toast → Close → Refresh List

RESPONSIVE: Mobile = Sheet (Stacked Panels)، Desktop = Split View
RTL/LTR: RTL Default
ACCESSIBILITY: Radio Group ARIA، Live Region للـ Status Change
```

---

## STITCH PROMPT FOR GENERATION (CORRECTIONS LIST PAGE - MANAGEMENT)

```
Create Corrections Management Page.

LAYOUT:
- AppLayout + Main
- Header: "طلبات التصحيح" + Filters + Stats
- Filters Bar: Status (Tabs: Pending/Approved/Rejected/All)، Date Range، Exam، Requester، Member Search
- Stats Cards: Pending (Warning)، Approved (Success)، Rejected (Error)، Avg Resolution Time

CORRECTIONS TABLE (DataTable):
- Columns: Request ID، Member، Exam، Old Score، New Score، Difference، Reason، Status، Requested By، Date، Actions
- Status Badges: Pending (Warning، Pulse Animation)، Approved (Success)، Rejected (Error)، Re-graded (Info)
- Row Actions (بناءً على Status):
  * Pending: View (Eye)، Approve (Check)، Reject (X)، Re-grade (Edit)
  * Approved/Rejected: View، Re-open (إذا Permission)
- Bulk Actions (إذا Multiple Pending): Approve Selected، Reject Selected (مع Reason Modal)
- Pagination/Virtualization

DETAIL MODAL (Click Row): يفتح Correction Approval Modal أعلاه

EXPORT: Button "تصدير" → ExportModal (Filters Applied)

RESPONSIVE: Mobile = Cards، Tablet/Desktop = Table
THEMES: Status Colors، Pulse على Pending
ACCESSIBILITY: Table ARIA، Status Live Region
```

---

## COMPONENTS TO REUSE
- `Modal` (Sizes: lg، xl)، `Sheet`، `DataTable`، `Tabs`، `Charts`، `RichTextEditor`، `FileUpload`، `RadioGroup`، `Checkbox`، `Button`، `AlertDialog`، `Toast`، `ProgressBar`، `DiffViewer`، `Timeline`

---

## QUALITY CHECKLIST
- [ ] Member Results: جميع Views تعمل (Table/Cards/Transcript)
- [ ] Class Results: 4 تابات، Charts تعمل، Comparisons صحيحة
- [ ] Correction Request: Validation يعمل، FileUpload يعمل
- [ ] Correction Approval: Split View، Actions تعمل، History يظهر
- [ ] Corrections List: Filters، Bulk Actions، Status Badges
- [ ] Mobile: Sheets تعمل، Navigation سلس
- [ ] RTL/LTR صحيح
- [ ] جميع الثيمات تعمل
- [ ] Focus Management، Accessibility