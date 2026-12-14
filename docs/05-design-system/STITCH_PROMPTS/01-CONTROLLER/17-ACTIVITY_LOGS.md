# Stitch Prompt: Controller - Activity Logs

## CONTEXT
- **Application**: Controller
- **Screen**: Activity Logs (سجل الأنشطة)
- **Route**: `/activity-logs`
- **User Role**: Admin فقط (Permissions: activity_logs:read، activity_logs:export)
- **Parent Screen**: Dashboard → Settings → Activity Logs

## FUNCTIONALITY
- **Primary Purpose**: تدقيق شامل لجميع العمليات الحساسة في النظام
- **Key Actions**: 
  - View Logs مع Filters متقدمة
  - Export (Filtered Data)
  - Retention Policy Management
- **Data Displayed**: Table: Time، User، Action، Resource، Resource ID، Old/New Data (Expandable)، IP، User Agent

## LAYOUT STRUCTURE
- **Layout**: AppLayout
- **Header**: Title، Filters، Export
- **Main**: DataTable مع Expandable Rows للـ Old/New Data

## STITCH PROMPT FOR GENERATION
```
Create Activity Logs page.

LAYOUT:
- AppLayout + Main
- Header: "سجل الأنشطة" + Export Button + Filters Button

FILTERS (Sidebar/Sheet):
- Date Range: Presets + Custom
- User: MultiSelect (Searchable)
- Action: MultiSelect (Create/Update/Delete/Login/Export/Import/Bulk/ etc.)
- Resource Type: MultiSelect (Member/Class/Event/Exam/Grade/Missing/User/Role/Setting/ etc.)
- Resource ID: Text Input (UUID Search)
- IP Address: Text Input
- Search: Full Text في Old/New Data

ACTIVITY LOGS TABLE (DataTable، Virtualized):
- Columns:
  1. Time: DateTime (Formatted، Relative Tooltip)، Sort Default Desc
  2. User: Avatar + Name + Email، "System" إذا Automated
  3. Action: Badge (Color Coded: Create=Success، Update=Warning، Delete=Error، Login=Info، Export=Purple، etc.)
  4. Resource: Type + ID (Monospace، Copy Button)
  5. Changes: Expandable Chevron
     * Expanded: Side-by-Side Diff (Old | New)
     * Highlighted Changes (Green Added، Red Removed، Yellow Modified)
     * JSON View Toggle
  6. IP: Monospace، GeoIP Tooltip (Country/City)
  7. User Agent: Truncated، Hover → Full
- Pagination: Cursor-based (Infinite Scroll Option)
- Row Click → Expand Changes

EXPORT MODAL:
- Format: Excel، CSV، JSON
- Options: Include Old/New Data، Date Range، Filters Applied
- Background Job مع Progress، Download Link عند الانتهاء

RETENTION POLICY (Admin Section):
- Card: "سياسة الاحتفاظ"
- Settings: Retention Days (Default: 365)، Auto-Archive Toggle، Auto-Delete Toggle
- Manual Actions: Archive Now، Delete Archived، Export Archive
- Stats: Total Logs، Archived، Storage Used

RESPONSIVE: Mobile = Cards، Filters = Sheet
THEMES: Standard (Monochrome للتركيز على البيانات)
ACCESSIBILITY: Expandable Rows ARIA، Diff View Accessible
```