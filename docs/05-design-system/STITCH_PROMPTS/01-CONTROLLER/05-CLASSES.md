# Stitch Prompt: Controller - Classes Page

## CONTEXT
- **Application**: Controller (School Management)
- **Screen**: Classes (صفحة الفصول)
- **Route**: `/classes`
- **User Role**: Controller، Admin، Teacher (Permissions: classes:read)
- **Parent Screen**: Dashboard (Nav Menu → Classes)
- **Child Screens**: Add Class Modal، Add Multi Classes Modal، Transfer Members Modal، Class Detail Modal

## FUNCTIONALITY
- **Primary Purpose**: إدارة الفصول (إنشاء، تعديل، نقل أعضاء، تصدير، تواصل)
- **Key Actions**: 
  - Add Class (Modal مع Image، Name، Description، Users Selection)
  - Add Multi Classes (Excel أو UI)
  - Search by Name (Real-time)
  - Transfer Members (Modal: From Class / Not in Any → To Class)
  - Export (8 Formats مثل Members)
  - Class Actions: Add Student، Add Multi Students، Send WhatsApp/Email/Notification، Edit، Delete
- **Data Displayed**: Table: Class Name مع Image، Teachers/Owners، Students Count، Description، Actions
- **States**: Loading، Empty، Error

## LAYOUT STRUCTURE
- **Layout**: AppLayout (Header + Sidebar + Main)
- **Header Actions Bar**:
  - Add Class (Primary)
  - Add Multi Classes (Secondary)
  - Search Input (Real-time)
  - Export Button (Secondary)
- **Main Table**:
  - Columns: Class Image (40px)، Name، Teachers/Owners (Avatars + Names)، Students Count (Badge)، Description (Truncate)، Actions Dropdown
  - Pagination

## RESPONSIVE BEHAVIOR
- **Mobile**: Actions Stacked، Table → Card View (ClassCard Compact)، Infinite Scroll
- **Tablet**: Search Full-width، Table Priority Columns
- **Desktop**: Full Table

## RTL/LTR SPECIFICS
- **RTL**: Table RTL Flow، Actions يمين، Avatars RTL Order
- **LTR**: معكوس

## THEME VARIATIONS
- Standard Light/Dark/High Contrast
- Liturgical Season: Add Class Button Seasonal

## ACCESSIBILITY
- Table ARIA Grid، Row Selection، Keyboard Navigation
- Modal Focus Trap

## INTERACTIONS & ANIMATIONS
- Add Class Modal: 4 Steps (Image → Info → Users → Confirm)
- Transfer Modal: Dual List مع Drag/Drop أو Select Arrows
- Row Hover، Selection Animations

## COMPONENTS TO REUSE
- `DataTable`، `ClassCard`، `Modal`، `Sheet`، `Avatar`، `Badge`، `Button`، `Select`، `MultiSelect`، `ImageUpload`، `Toast`

## STITCH PROMPT FOR GENERATION
```
Create a Classes management page for Controller app.

LAYOUT:
- AppLayout + Main (p-6 lg:p-8)
- Actions Bar (Sticky, Flex Gap-4):
  * Button Primary: "إضافة فصل" + PlusIcon → AddClassModal
  * Button Secondary: "إضافة فصول متعددة" + UploadIcon → AddMultiClassesSheet
  * SearchInput (w-96): "البحث باسم الفصل..." + SearchIcon
  * Button Secondary: "تصدير" + DownloadIcon → ExportModal

ADD CLASS MODAL (Size: lg, Steps: 4):
Step 1 - Image: Upload Area (Dashed Border، 120px، Preview، Default Male/Female Icons)، Next
Step 2 - Info: Name (Required)، Description (Textarea 3 rows)، Next
Step 3 - Users: Three Sections (Owners، Controllers، Teachers)
  * Each: MultiSelect Users (Searchable، Avatar+Name+Role)، Selected Chips مع Remove
  * Roles 설명: Owner=Full Control، Controller=Attendance/Grades، Teacher=Grades Only
Step 4 - Confirm: Summary Card مع جميع البيانات، Save → Toast Success → Table Refresh

TABLE (DataTable):
- Columns:
  1. Image: 40px Circle، Object-cover، Default Gender Icon
  2. Name: Bold + Description Truncate (2 lines)
  3. Teachers/Owners: Avatar Stack (Max 3، +N Badge)، Hover → Tooltip مع Names/Roles
  4. Students Count: Badge (Primary) مع Number، Click → Member List Filtered
  4. Description: Text-tertiary، Truncate 1 Line، Hover → Full
  5. Actions: Dropdown (Add Student، Add Multi Students، WhatsApp، Email، Notification، Edit، Delete)
- Pagination: Bottom، Page Size 20 Default

EMPTY STATE: Illustration + "لا يوجد فصول" + "إضافة أول فصل" Button

RESPONSIVE:
- Mobile: Card View (ClassCard Compact)، Actions Stacked
- Tablet: Priority Columns
- Desktop: Full

THEMES: Standard + Seasonal Add Button
RTL/LTR: RTL Table Flow، Avatar Stack RTL
ACCESSIBILITY: Standard Table ARIA
```