# Stitch Prompt: Controller - Users & Roles Management

## CONTEXT
- **Application**: Controller
- **Screens**: Users (المستخدمون)، Roles (الأدوار)، Permissions (الصلاحيات)
- **Routes**: `/users`، `/roles`، `/permissions`
- **User Role**: Admin فقط (Permissions: users:manage، roles:manage، permissions:manage)
- **Parent Screen**: Dashboard → Users/Roles/Settings

## FUNCTIONALITY - USERS
- **Primary Purpose**: إدارة حسابات المستخدمين
- **Key Actions**: 
  - Add User (Modal: Email، Name، Phone، Password، Roles)
  - Edit User (Profile، Roles، Permissions Override)
  - Delete/Deactivate
  - Bulk Actions
  - Password Reset
- **Data Displayed**: Table: Avatar، Name، Email، Roles، Status، Last Login، Actions

## FUNCTIONALITY - ROLES
- **Primary Purpose**: إدارة الأدوار وصلاحياتها
- **Key Actions**:
  - Add Role (Name، Display Name، Description)
  - Edit Role Permissions (Matrix/Tree View)
  - Delete Role (مع حماية System Roles)
- **Data Displayed**: Roles List مع Permissions Count

## FUNCTIONALITY - PERMISSIONS
- **Primary Purpose**: عرض وإدارة مصفوفة الصلاحيات
- **Key Actions**: View Matrix (Roles × Permissions)

## LAYOUT STRUCTURE
- **Tabs**: Users | Roles | Permissions Matrix
- **Users**: Table مع Add/Edit/Delete Modals
- **Roles**: Cards/List مع Permission Editor Modal
- **Permissions Matrix**: Grid (Roles × Resources/Actions)

## STITCH PROMPT FOR GENERATION (USERS)
```
Create Users Management page.

LAYOUT:
- AppLayout + Main
- Tabs: Users | Roles | Permissions

USERS TAB:
- Header: "المستخدمون" + Button "إضافة مستخدم" → AddUserModal
- AddUserModal (Size: lg):
  * Email (Required، Unique)، First/Last Name، Phone
  * Password: Generate أو Manual، Strength Meter
  * Roles: MultiSelect (Searchable، Chips)
  * Send Invite Email Toggle
  * Save
- Users Table (DataTable):
  * Columns: Avatar (32px)، Name، Email، Roles (Badges، Max 3 +N)، Status (Active/Inactive Badge)، Last Login، Actions
  * Actions: View Profile، Edit، Reset Password، Deactivate/Activate، Delete (AlertDialog)
  * Bulk Actions: Assign Role، Deactivate، Delete، Export
  * Filters: Role، Status، Date Range

USER PROFILE MODAL (Click Row):
- Tabs: Profile | Roles | Permissions Override | Activity
- Profile: Editable Fields (Name، Phone، Avatar Upload)
- Roles: Current Roles (Chips مع Remove)، Add Role Button
- Permissions Override: Matrix (Permission → Grant/Deny/Inherit)
- Activity: Recent Activity Log (Paginated)

RESPONSIVE: Mobile = Cards، Tablet/Desktop = Table
THEMES: Standard
ACCESSIBILITY: Role Badges ARIA، Modal Focus Trap
```

## STITCH PROMPT FOR GENERATION (ROLES)
```
Create Roles Management page.

LAYOUT:
- Roles Tab: Cards Grid (Gap-4)
- Role Card: bg-secondary، Border، Rounded-xl، P-5
  * Header: Name، Display Name، System Badge (إذا System)
  * Description
  * Stats: Permissions Count، Users Count
  * Actions: Edit Permissions، Edit Info، Delete (إذا Non-System)
- Add Role Modal: Name، Display Name، Description، Save
- Edit Permissions Modal (Size: xl):
  * Left: Role Info
  * Right: Permission Tree/Accordion
    - Resource Groups (Members، Classes، Events، Exams، Results، Attendance، Missing، Users، Roles، Settings، Reports، Liturgy، Synaxarion، Deacons، Notifications، ImportExport، ActivityLogs)
    - Actions per Resource: Create، Read، Update، Delete، Export، Import، Bulk، Special
    - Checkboxes: Tri-state (All، Some، None)
    - Search Permissions
  * Save → Toast

PERMISSIONS MATRIX TAB:
- DataGrid: Rows=Permissions (Grouped by Resource)، Columns=Roles
- Cells: Checkbox (Granted)، Empty (Inherited)، Minus (Denied via Override)
- Sticky First Column (Permission Name)
- Sticky Header (Role Names)
- Hover Cell: Tooltip مع Permission Description
- Click Header Cell: Toggle All for Role
- Export Button
```

## STITCH PROMPT FOR GENERATION (PERMISSIONS MATRIX)
```
Create Permissions Matrix view.

LAYOUT:
- Full-width Table (Horizontal Scroll)
- Rows: Permissions (مجمعة حسب Resource)
  * Resource Group Header: Background bg-tertiary، Bold
  * Permission Row: Resource:Action، Display Name، Description
- Columns: Roles (Scrollable)
- Cell States:
  * ✅ Green Check: Granted (via Role)
  * ⬜ Empty: Not Granted
  * ➖ Gray Minus: Explicitly Denied (Override)
  * 🟡 Yellow Dash: Inherited (via Parent Role - إذا Hierarchy)
- Interactions:
  * Click Cell: Cycle (Granted → Denied → Inherited)
  * Click Role Header: Select All Permissions for Role
  * Click Resource Group: Expand/Collapse
  * Search: Filter Permissions
  * Legend: Bottom Fixed
- Highlight Current User's Effective Permissions
```

## COMPONENTS TO REUSE
- `DataTable`، `PermissionMatrix`، `RoleCard`، `PermissionTree`، `Modal`، `Badge`، `Avatar`، `Checkbox` (Tri-state)