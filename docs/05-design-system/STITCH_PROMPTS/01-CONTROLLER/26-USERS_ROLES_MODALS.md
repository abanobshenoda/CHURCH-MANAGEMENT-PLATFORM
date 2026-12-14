# Stitch Prompt: Controller - Users & Roles Modals

## CONTEXT
- **Application**: Controller
- **Screens**: Users Modals (Add/Edit/Profile)، Roles Modals (Add/Edit/Permissions)، Permissions Matrix
- **Route**: `/settings/users`، `/settings/roles`، `/settings/permissions`
- **User Role**: Admin فقط (Permissions: users:manage، roles:manage، permissions:manage)

---

## STITCH PROMPT FOR GENERATION (ADD USER MODAL)

```
Create Add User Modal.

MODAL STRUCTURE:
- Size: lg (max-w-2xl)
- Header: "إضافة مستخدم جديد" + Close
- Content (Form، Space-y-6):
  * Section 1: المعلومات الأساسية
    - Grid 2 cols:
      * First Name (Required)
      * Last Name (Required)
      * Email (Required، Unique، Email Validation)
      * Phone (Egyptian Validation)
  * Section 2: كلمة المرور
    - Password: Input (Show/Hide، Strength Meter، Requirements List)
    - Confirm Password: Input (Match Validation)
    - Generate Button: "توليد عشوائية" → يملأ الحقلين
    - Send Invite Email: Toggle (Default: On)
  * Section 3: الأدوار (Roles)
    - MultiSelect Roles (Searchable، Chips)
    - كل Role: Badge مع Description Tooltip
    - System Roles: Badge "System" (Non-deletable)
  * Section 4: الصلاحيات المخصصة (Permission Overrides) - Accordion
    - Permission Tree: Resource Groups → Actions
    - Tri-state Checkboxes: Grant / Deny / Inherit
    - Search Permissions
- Footer: "إلغاء" + "إنشاء المستخدم" + Loading

RESPONSIVE: Mobile = Sheet، Desktop = Modal
RTL/LTR: RTL Default
ACCESSIBILITY: Password Strength ARIA، Tri-state Checkbox ARIA
```

---

## STITCH PROMPT FOR GENERATION (EDIT USER / PROFILE MODAL)

```
Create Edit User / Profile Modal (Tabs: Profile | Roles | Permissions Override | Activity).

MODAL STRUCTURE:
- Size: xl (max-w-4xl)، Max-h-[90vh]
- Header: User Avatar + Name + Email + Status Badge (Active/Inactive) + Actions (Reset Password، Deactivate/Activate، Delete)
- Tab Navigation: الملف الشخصي | الأدوار | تجاوز الصلاحيات | النشاط
- Tabs Content:

=== تبويب 1: الملف الشخصي ===
- Grid 2 cols:
  * Left: Avatar Upload (Large، 128px، Crop، Remove)
  * Right: Form Fields:
    - First/Last Name
    - Email (Read-only إذا System User)
    - Phone
    - Language: Select (AR/EN)
    - Timezone: Select
    - Theme Preference: Radio (Light/Dark/System)
- Button: "حفظ التغييرات"

=== تبويب 2: الأدوار ===
- Current Roles: Chips Grid (Role Badge + Description + Remove Button)
- "إضافة دور" Button → Role Selector Modal (MultiSelect)
- System Roles: Badge "System" (لا يمكن إزالتها)
- Role Details Tooltip على Hover

=== تبويب 3: تجاوز الصلاحيات (Permission Overrides) ===
- Permission Tree (Accordion per Resource Group):
  * Resource Group (Members، Classes، Events، Exams، etc.)
    - Actions: Create، Read، Update، Delete، Export، Import، Bulk، Special
    - لكل Action: Tri-state Checkbox
      * ✅ Grant (Green): يمنح الصلاحية صراحة
      * ➖ Deny (Red): يمنع الصلاحية صراحة (Overrides Role)
      * ⬜ Inherit (Gray): يستخدم من Role (Default)
    - Indicator: "ممنوحة من Role: Controller" / "ممنوحة صراحة" / "ممنوعة صراحة"
- Summary: "5 منح صريحة، 2 منع صريح، الباقي موروثة"
- Button: "إعادة تعيين للافتراضي" (ي مسح جميع Overrides)

=== تبويب 4: النشاط ===
- Activity Log Table (DataTable، Virtualized):
  * Columns: Time، Action، Resource، Details، IP
  * Filters: Date Range، Action Type
  * Pagination

- Footer: "حفظ التغييرات" (لـ Profile Tab فقط)

RESPONSIVE: Mobile = Sheet (Tabs)، Desktop = Modal
RTL/LTR: RTL Default
ACCESSIBILITY: Tri-state Checkbox ARIA، Focus Management
```

---

## STITCH PROMPT FOR GENERATION (RESET PASSWORD MODAL)

```
Create Reset Password Modal (من User Actions).

MODAL STRUCTURE:
- Size: md (max-w-md)
- Header: "إعادة تعيين كلمة المرور لـ [User Name]" + Close
- Content:
  * Option 1: Generate & Email
    - Radio: "توليد كلمة مرور عشوائية وإرسالها بالإيميل"
    - Email Preview: "ستُرسل إلى: user@church.org"
  * Option 2: Manual Set
    - Radio: "تعيين يدوياً"
    - New Password Input (Strength Meter)
    - Confirm Password
  * Option 3: Send Reset Link
    - Radio: "إرسال رابط إعادة تعيين"
    - Expire In: Select (1 Hour / 24 Hours / 7 Days)
- Footer: "إلغاء" + "إرسال/تعيين" (Primary)

ACCESSIBILITY: Radio Group ARIA، Password Strength ARIA
```

---

## STITCH PROMPT FOR GENERATION (ADD ROLE MODAL)

```
Create Add Role Modal.

MODAL STRUCTURE:
- Size: lg (max-w-2xl)
- Header: "إضافة دور جديد" + Close
- Content:
  * Name (Required، Unique، Slug-friendly): "content_editor"
  * Display Name (Required): "محرر المحتوى"
  * Description: Textarea
  * System Role: Checkbox (إذا Yes → لا يمكن حذف، يظهر Badge "System")
- Footer: "إلغاء" + "إنشاء الدور"

EDIT ROLE MODAL: نفس الهيكل + Permissions Editor Button
```

---

## STITCH PROMPT FOR GENERATION (ROLE PERMISSIONS EDITOR MODAL)

```
Create Role Permissions Editor Modal.

MODAL STRUCTURE:
- Size: xl (max-w-5xl)، Max-h-[90vh]
- Header: "صلاحيات دور: [Role Name]" + Close
- Layout: Split View (Sidebar + Main)

=== SIDEBAR (w-64، Fixed، Border-r) ===
- Role Info Card: Name، Display Name، Description، Users Count Badge
- Quick Actions: "Select All"، "Deselect All"، "Reset to Default"
- Search Permissions Input

=== MAIN (Flex-1، Overflow-y-auto، p-6) ===
- Permission Tree (Accordion per Resource Group):
  * Resource Group Header: 
    - Icon + Name (Members، Classes، Events، Exams، Results، Attendance، Missing، Users، Roles، Settings، Reports، Liturgy، Synaxarion، Deacons، Notifications، ImportExport، ActivityLogs)
    - Checkbox: Select All في Group (Tri-state)
    - Badge: Count (Selected/Total)
  * Actions List (Gap-2):
    - Action Row: Flex Items-center Justify-between Gap-3
      * Left: Icon + Action Name (Create، Read، Update، Delete، Export، Import، Bulk، Special)
      * Description: Text-xs Text-tertiary
      * Right: Tri-state Checkbox (Grant/Deny/Inherit)
        * Grant: Green Check
        * Deny: Red X
        * Inherit: Gray Dash (Default)
      * Tooltip: Description كاملة
- Footer (Sticky Bottom): "إلغاء" + "حفظ الصلاحيات" + Loading

SEARCH: Real-time Filter على Action Names
KEYBOARD: Arrow Keys للتنقل، Space لتغيير State، Enter لفتح Group

RESPONSIVE: Mobile = Sheet (Stacked)، Desktop = Split View
RTL/LTR: RTL Default
ACCESSIBILITY: Tri-state Checkbox ARIA، Tree Navigation، Live Region للـ Counts
```

---

## STITCH PROMPT FOR GENERATION (PERMISSIONS MATRIX MODAL - FULL VIEW)

```
Create Full Permissions Matrix Modal (View Only أو مع Editing).

MODAL STRUCTURE:
- Size: Full Screen (Max-w-full، Max-h-full)
- Header: "مصفوفة الصلاحيات الكاملة" + Export Button + Close
- Toolbar: Role Filter (MultiSelect)، Resource Filter، Search، View Mode (Matrix/List)
- Content: DataGrid (Horizontal Scroll، Sticky First Column)

=== MATRIX VIEW ===
- Rows: Permissions (Grouped by Resource، Collapsible)
  * Resource Group Header: Sticky، bg-tertiary، Bold، Badge Count
  * Permission Row: Resource:Action، Display Name، Description
- Columns: Roles (Sticky Header، Horizontal Scroll)
- Cells (Tri-state):
  * ✅ Green: Granted via Role
  * ➖ Red: Explicitly Denied (Override)
  * ⬜ Gray: Not Granted
  * 🟡 Yellow: Inherited (إذا Role Hierarchy)
- Cell Hover: Tooltip مع Permission Details
- Click Cell: Cycle States (Granted → Denied → Inherited) - إذا Editing
- Click Role Header: Select All Permissions for Role
- Click Resource Group: Expand/Collapse

=== LEGEND (Fixed Bottom) ===
- Color Codes مع Labels
- "Granted via Role"، "Explicitly Denied"، "Not Granted"، "Inherited"

FILTERS:
- Role Filter: MultiSelect (Searchable)
- Resource Filter: MultiSelect
- Search: Permission Name/Description
- Show: All / Granted Only / Denied Only

EXPORT: Excel، CSV، JSON، Print

RESPONSIVE: Desktop Only (Complex Matrix)، Mobile = Redirect to List View
ACCESSIBILITY: Grid ARIA، Cell States ARIA، Keyboard Nav (Arrows)
```