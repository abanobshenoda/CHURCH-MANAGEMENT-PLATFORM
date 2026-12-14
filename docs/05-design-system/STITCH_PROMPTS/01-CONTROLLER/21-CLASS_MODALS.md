# Stitch Prompt: Controller - Class Modals (Add، Edit، Transfer، Communication، Detail)

## CONTEXT
- **Application**: Controller
- **Screens**: Class Modals (Add Class، Edit Class، Transfer Members، Class Communication، Class Detail)
- **Trigger**: Classes List Actions
- **User Role**: Controller، Admin، Teacher (Permissions: classes:create، classes:update، classes:transfer، classes:communicate)
- **Parent Screen**: Classes List

---

## STITCH PROMPT FOR GENERATION (ADD CLASS MODAL)

```
Create Add Class Modal for Controller app.

MODAL STRUCTURE:
- Size: lg (max-w-2xl)
- Header: "إضافة فصل جديد" + Close
- Content (Scrollable، Space-y-6):
  * Step 1 - الصورة:
    - Upload Area (Dashed Border، Circle 120px، Preview، Default Icon)
    - "أو اختر أيقونة افتراضية" → Icon Picker (GraduationCap، Users، BookOpen، Church، Cross، Heart، إلخ)
  * Step 2 - المعلومات الأساسية:
    - Name (Required، Max 150): "فصل إعداد الخدمة - المستوى الأول"
    - Description (Textarea، 3 rows): "وصف الفصل، أهدافه، المنهج..."
  * Step 3 - المستخدمين المسؤولين (3 Sections، كل قسم قابل للطي):
    - Owners (المسؤولين الرئيسيين): MultiSelect Users (Searchable، Role Filter: Controller/Admin)
      * Selected: Chips مع Role Badge، Remove
    - Controllers (المشرفين على الحضور/الدرجات): MultiSelect Users (Role Filter: Controller/Teacher)
    - Teachers (المدرسين): MultiSelect Users (Role Filter: Teacher/Deacon)
    - كل قسم: "إضافة" Button → يفتح User Selector Modal
  * Step 4 - الإعدادات الإضافية (Accordion):
    - Capacity: Number Input (Optional، Max 200)
    - Schedule: Day/Time Selector (Multi-day، Recurring)
    - Location: Text Input (قاعة، كنيسة، أونلاين)
    - Color: Color Picker (للتقويم، Default: Primary)
- Footer (Sticky):
  * Button Ghost: "إلغاء"
  * Button Primary: "حفظ الفصل" + Loading → Toast Success → Refresh List → Close

RESPONSIVE: Mobile = Sheet (Steps)، Desktop = Modal
RTL/LTR: RTL Default، User Selection RTL Flow
ACCESSIBILITY: Focus Trap، MultiSelect Keyboard Nav، Image Upload ARIA
```

---

## STITCH PROMPT FOR GENERATION (EDIT CLASS MODAL)

```
Create Edit Class Modal (Pre-filled from Class Data).

MODAL STRUCTURE:
- Same as Add Class لكن مع:
  * Header: "تعديل الفصل: [Class Name]"
  * جميع الحقول Pre-filled
  * Image: Current Image مع Option لتغيير/حذف
  * Users Sections: Current Assignments مع Chips، يمكن Remove/Add
  * إضافي: "نسخ الفصل" Button (Ghost) → يفتح Add Class Modal مع نفس البيانات
  * إضافي: "أرشفة الفصل" Button (Destructive، إذا Active) → AlertDialog Confirm
- Footer: "إلغاء" + "حفظ التغييرات"

DIFFERENCES FROM ADD:
- Validation: Name Unique Check (Excluding Current)
- Users: Show Current Assignments مع Remove Option
- Delete Option: فقط إذا لا Members/Exams مرتبطة
```

---

## STITCH PROMPT FOR GENERATION (TRANSFER MEMBERS MODAL)

```
Create Transfer Members Modal.

MODAL STRUCTURE:
- Size: xl (max-w-3xl)
- Header: "نقل أعضاء بين الفصول" + Close
- Content (Split View، Gap-6):
  * Left Panel (Source): "نقل من" - w-1/2
    - Source Select: Radio Group
      * "فصل محدد" → Select Class (Searchable، Required)
      * "غير منضم لأي فصل" → Members بدون فصل
    - Members List (من Source المحدد):
      - DataTable: Select، Avatar+Name، Current Class، Phone، Actions
      - Selection: Checkbox (Header: Select All Visible)
      - Filter: Search Name/Phone، Class Filter
      - "Select All in Current Class" Button
  * Center (Actions): Vertical، Gap-3
    - Button Primary: "نقل المحددين →" (ArrowRight Icon، RTL: ArrowLeft)
    - Button Ghost: "← إلغاء تحديد" (ArrowLeft Icon)
    - Visual Arrow بين Panelين
  * Right Panel (Destination): "نقل إلى" - w-1/2
    - Destination Select: Select Class (Required، Excludes Source)
    - Preview: "سيتم نقل 5 أعضاء لفصل: إعداد الخدمة - المستوى الثاني"
    - Options:
      * Checkbox: "إزالة من الفصل الأصلي" (Default: Checked)
      * Checkbox: "إشعار الأعضاء" (WhatsApp/Email/Notification)
      * Checkbox: "إشعار المعلمين الجدد"
- Footer:
  * Button Ghost: "إلغاء"
  * Button Primary: "تنفيذ النقل لـ 5 أعضاء" + Loading
    - على Success: Toast "تم نقل 5 أعضاء" + Refresh Both Lists + Close

RESPONSIVE: Mobile = Sheet (Steps: Source → Destination → Confirm)، Desktop = Split View
RTL/LTR: RTL = Source يمين، Destination يسار، Arrow مقلوب
ACCESSIBILITY: Focus Management بين Panels، Live Region للـ Preview
```

---

## STITCH PROMPT FOR GENERATION (CLASS COMMUNICATION MODAL)

```
Create Class Communication Modal (Send WhatsApp/Email/Notification).

MODAL STRUCTURE:
- Size: lg (max-w-2xl)
- Header: "التواصل مع فصل: [Class Name]" + Close
- Content:
  * Recipients Preview: "سيتم الإرسال لـ 25 عضو + 3 معلمين" (Badge Counts)
  * Channel Tabs: WhatsApp | Email | Notification | SMS (إذا متاح)
  
  * WhatsApp Tab:
    - Template Selector: Select (Pre-defined: Class Announcement، Homework Reminder، Exam Schedule، Custom)
    - Message Editor: Textarea (RichText إذا Template يدعم، Placeholder من Template)
    - Variables Picker: {member_name}، {class_name}، {date}، {teacher_name}، {event_link}
    - Preview: WhatsApp Mockup (Right Side، Updates Real-time)
    - Options: Send Individually (Default) / Group (إذا Group Chat)
    - Schedule: Send Now / Later (DateTimePicker)
  
  * Email Tab:
    - Subject: Input (Required، مع Variables)
    - Body: RichTextEditor (Full Toolbar، Template Support)
    - Attachments: FileUpload (Multiple، Max 10MB)
    - Preview: Email Client Mockup
    - Schedule: Same as WhatsApp
  
  * Notification Tab:
    - Title: Input (Required)
    - Body: Textarea (Max 500 chars)
    - Action Button (Optional): Label + URL/Deep Link
    - Priority: Normal / High (يظهر في Top)
    - Schedule: Same
  
  * SMS Tab (إذا متاح):
    - Message: Textarea (160 chars counter)
    - Variables Support
    - Cost Estimate: "سيكلف 25 رسالة = 2.5 جنية"
- Footer:
  * Button Ghost: "إلغاء"
  * Button Primary: "إرسال الآن" / "جدولة" + Loading
    - Progress: "جاري الإرسال... 12/25" + Progress Bar
    - Result: Toast مع Success/Failed Counts، View Details Link

RESPONSIVE: Mobile = Sheet (Tabs)، Desktop = Modal
RTL/LTR: RTL Default
ACCESSIBILITY: RichTextEditor ARIA، Schedule DateTimePicker Accessible
```

---

## STITCH PROMPT FOR GENERATION (CLASS DETAIL MODAL)

```
Create Class Detail Modal (Click على Class Row).

MODAL STRUCTURE:
- Size: xl (max-w-4xl)، Max-h-[90vh]
- Header: Class Image (Large، 200px) + Name + Badge (Active/Archived) + Actions Dropdown (Edit، Delete، Transfer، Communicate، Export، View Members)
- Tab Navigation: الأعضاء | المعلمين | الحضور | الدرجات | الفعاليات | الإعدادات
- Tabs Content:

=== تبويب 1: الأعضاء ===
- Toolbar: Add Student، Add Multi Students، Filter (Search، Status)، Export
- Members Table (DataTable):
  * Columns: Select، Avatar+Name، Role في الفصل (Student/Leader)، Join Date، Phone، Email، Status، Actions
  * Row Actions: View Profile، Remove from Class، Send Message، View Grades
  * Bulk Actions: Remove Selected، Send Message، Export
- Empty State: "لا يوجد أعضاء" + "إضافة أول عضو"

=== تبويب 2: المعلمين ===
- Grid: Owner Cards، Controller Cards، Teacher Cards
- Card: Avatar + Name + Role Badge + Phone/Email + Actions (Remove، Message)
- "إضافة معلم" Button لكل قسم

=== تبويب 3: الحضور ===
- Sessions List (DataTable): Date، Event، Status (Open/Closed)، Present/Absent Count، Actions
- "تسجيل حضور" Button → Attendance Modal
- Quick Stats Cards: Total Sessions، Average Attendance Rate، This Month

=== تبويب 4: الدرجات ===
- Exams List: Exam، Subject، Date، Class Average، Actions (View Grades، Enter Grades)
- Class Performance Chart: Bar Chart (Average per Subject)
- Top Students: List (Rank، Name، Average)

=== تبويب 5: الفعاليات ===
- Events Linked to Class: Cards/List
- "إضافة فعالية لهذا الفصل" Button

=== تبويب 6: الإعدادات ===
- Class Info Form (Pre-filled، Editable): Name، Description، Capacity، Schedule، Location، Color
- Users Management: Owners/Controllers/Teachers مع Add/Remove
- Archive/Delete Buttons (إذا Permission)
- Danger Zone: "حذف الفصل نهائياً" (Destructive، AlertDialog)

- Footer: Close Button

RESPONSIVE: Mobile = Sheet (Tabs Scrollable)، Desktop = Modal
RTL/LTR: RTL Default
ACCESSIBILITY: Focus Trap، Tabs Keyboard Nav، Tables ARIA
```

---

## COMPONENTS TO REUSE
- `Modal` (Sizes: lg، xl)، `Sheet`، `Tabs`، `DataTable`، `MultiSelect`، `RichTextEditor`، `FileUpload`، `UserSelector`، `ClassSelector`، `Avatar`، `Badge`، `Button`، `Dropdown`، `Toast`، `AlertDialog`، `ProgressBar`

---

## QUALITY CHECKLIST
- [ ] Add Class: جميع Steps تعمل مع Validation
- [ ] Edit Class: Pre-filled صحيح، Copy/Archive يعملان
- [ ] Transfer: Source/Destination Selection، Preview، Multi-select يعمل
- [ ] Communication: 4 Channels، Templates، Variables، Scheduling يعمل
- [ ] Detail Modal: 6 تابات، جميع البيانات تظهر، Actions تعمل
- [ ] Mobile: Sheets تعمل، Navigation سلس
- [ ] RTL/LTR صحيح
- [ ] جميع الثيمات تعمل
- [ ] Focus Management، Accessibility