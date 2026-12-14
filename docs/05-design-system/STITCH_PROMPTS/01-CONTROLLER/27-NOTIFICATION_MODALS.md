# Stitch Prompt: Controller - Notification Modals (Templates، Send، History)

## CONTEXT
- **Application**: Controller
- **Screens**: Notification Templates Manager، Send Notification Modal، Notification History
- **Route**: `/notifications` (Tabs: Center، Templates، Send، History)
- **User Role**: Controller، Admin (Permissions: notifications:send، notifications:manage_templates)
- **Parent Screen**: Dashboard → Notifications

---

## STITCH PROMPT FOR GENERATION (NOTIFICATION TEMPLATES MANAGER)

```
Create Notification Templates Manager.

LAYOUT:
- AppLayout + Main
- Header: "قوالب الإشعارات" + Button "إضافة قالب" → AddTemplateModal
- Toolbar: Search، Channel Filter (In-App/Email/WhatsApp/Push/All)، Status (Active/Inactive)
- Templates Table (DataTable):
  * Columns: Name، Channel (Badge)، Subject/Preview، Variables، Status (Active/Inactive Toggle)، Last Used، Actions
  * Row Actions: Edit، Preview، Duplicate، Delete (AlertDialog)
  * Bulk Actions: Activate، Deactivate، Delete، Export
- Empty State: "لا توجد قوالب" + "إنشاء أول قالب"

ADD/EDIT TEMPLATE MODAL (Size: xl):
- Header: "إضافة قالب" / "تعديل قالب: [Name]" + Close
- Form Sections:
  * Basic Info:
    - Name (Required، Unique)
    - Channel: Radio Cards (In-App / Email / WhatsApp / Push)
    - Status: Active/Inactive Toggle
    - Description: Textarea
  * Content (يختلف حسب Channel):
    - In-App:
      * Title: Input (Required، Max 255)
      * Body: Textarea (Max 1000، Variables Picker)
      * Action Button (Optional): Label + URL/Deep Link
    - Email:
      * Subject: Input (Required، Variables)
      * Preheader: Input (Preview Text)
      * Body: RichTextEditor (Full Toolbar، HTML، Variables Picker)
      * Footer: Textarea (Unsubscribe Link، Address)
    - WhatsApp:
      * Template Name: Select (من WhatsApp Approved Templates)
      * Language: Select
      * Header (Optional): Text / Image / Document / Video
      * Body: Textarea مع Variables ({{1}}، {{2}}...)
      * Footer (Optional): Text
      * Buttons (Optional): Quick Reply / URL Buttons
    - Push:
      * Title: Input (Max 50)
      * Body: Textarea (Max 200)
      * Image: URL Input
      * Action: Deep Link / URL
      * Data: JSON Editor (Custom Payload)
  * Variables Section:
    - Auto-detected من Content: List مع Type، Description، Example
    - Custom Variables: Add/Remove Rows (Key، Type، Description، Required)
  * Preview Panel (Right، Sticky، Collapsible):
    - Live Render لكل Channel
    - Test Data Input: JSON Editor для Sample Values
    - "Test Send" Button → يفتح SendModal مع هذا Template
- Footer: "إلغاء" + "حفظ القالب" + "حفظ واختبار"

RESPONSIVE: Mobile = Sheet، Desktop = Modal مع Preview Sidebar
RTL/LTR: RTL Default
ACCESSIBILITY: RichTextEditor ARIA، Variables Picker ARIA، Live Preview
```

---

## STITCH PROMPT FOR GENERATION (SEND NOTIFICATION MODAL)

```
Create Send Notification Modal.

MODAL STRUCTURE:
- Size: xl (max-w-4xl)
- Header: "إرسال إشعار" + Close
- Layout: Split View (Form Left، Preview Right)

FORM SECTIONS:
1. Recipients (Required):
   - Mode: Radio (Individual / Segment / All Users / Custom Query)
   - Individual: MultiSelect Users (Searchable، Chips، Max 100)
   - Segment: MultiSelect (Roles، Classes، Events، Missing Tasks، Custom Tags)
   - All Users: Confirmation Badge "سيصل لـ 1,234 مستخدم"
   - Custom Query: Query Builder (Visual أو Raw SQL/Prisma)
   - Preview: "المستلمون المتوقعون: ~1,234" + "عرض القائمة" Link

2. Content:
   - Template Selector: Select (Required، مع Preview)
     * "أو اكتب مخصصاً" Toggle → يفتح Custom Content Fields
   - Custom Content (إذا لا Template):
     * Channel Tabs: In-App / Email / WhatsApp / Push
     * Fields حسب Channel (مثل Template Editor)
   - Variables Values: 
     * Auto-detected من Template: Key/Value Inputs
     * "استخدم بيانات المستلم" Toggle (Auto-fill: {{name}}، {{email}}، إلخ)

3. Scheduling:
   - Send Now (Default)
   - Later: DateTimePicker
   - Recurring: Toggle → Cron Expression + End Date
   - Timezone: Display من Settings

4. Options:
   - Priority: Normal / High (High يتجاهل Quiet Hours)
   - Track Opens/Clicks: Toggle (Email/Push فقط)
   - Deduplication: Toggle (منع تكرار لنفس المستخدم في 24h)

PREVIEW PANEL (Right، Sticky):
- Live Render لكل Channel
- Device Frames: Mobile/Desktop
- Test Data: JSON Editor
- "إرسال تجريبي لي" Button

FOOTER:
- "حفظ كمسودة" Button
- "إرسال الآن" / "جدولة" (Primary، Loading)
  * Confirmation Modal: "إرسال لـ 1,234 مستخدم عبر 3 قنوات؟"
  * Progress: "جاري الإرسال... 456/1,234" + Progress Bar + Cancel Button
  * Result Toast: "تم الإرسال: 1,230 نجح، 4 فشل" + "عرض التفاصيل" Link

RESPONSIVE: Mobile = Sheet (Steps)، Desktop = Split View
RTL/LTR: RTL Default
ACCESSIBILITY: Form Validation، Preview ARIA، Progress Live Region
```

---

## STITCH PROMPT FOR GENERATION (NOTIFICATION HISTORY / CENTER)

```
Create Notification History Page (In-App Notification Center).

LAYOUT:
- AppLayout أو Modal/Sheet (من Header Bell)
- Header: "الإشعارات" + Tabs: جميع | غير مقروءة | مرسلة (إذا Admin) + Toolbar
- Toolbar: Filter (Channel، Date Range، Priority)، "تحديد الكل كمقروء"، "حذف المقروءة"

LIST (Virtualized، Infinite Scroll):
- Item (bg-secondary، Border، Rounded-xl، p-4، Hover:bg-tertiary):
  * Unread: Border-l-4 Primary، bg-primary/5
  * Header: Flex Items-start Justify-between Gap-3
    - Icon Circle: w-10 h-10 Rounded-lg، Color حسب Type/Channel
      * In-App: Primary
      * Email: Blue
      * WhatsApp: Green
      * Push: Purple
      * System: Gray
    - Content: Flex-1
      * Title: Heading-sm Text-primary
      * Message: Text-sm Text-secondary، Line-clamp-2
      * Meta: Flex Items-center Gap-3 Label-xs Text-tertiary
        * Time: Relative (منذ 5 دقائق، أمس، 2 يناير)
        * Channel Badge
        * Priority Badge (High=Red)
    - Actions: Flex Items-center Gap-1
      * Unread: Button Ghost-xs "مقروء" + CheckIcon
      * Read: Button Ghost-xs "غير مقروء" + UndoIcon
      * Delete: Button Ghost-xs Destructive TrashIcon
      * Expand: ChevronDown → يظهر Full Message + Actions
- Grouping: Today / Yesterday / This Week / Older (Sticky Headers)

EMPTY STATE: Illustration + "لا توجد إشعارات" + "الإشعارات ستظهر هنا"

REAL-TIME:
- WebSocket/SSE Connection
- New Notification: Slide-in Animation + Sound (Optional) + Badge Update
- Read Status Sync: Optimistic Update → Sync

SETTINGS (إذا في Page):
- Channels Toggle
- Quiet Hours
- Categories Toggle

RESPONSIVE: Mobile = Sheet من Header، Desktop = Modal/Page
THEMES: Standard + Unread Highlight
ACCESSIBILITY: Live Region للـ New Notifications، Keyboard Nav
```