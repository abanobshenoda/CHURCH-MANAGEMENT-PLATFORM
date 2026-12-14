# Stitch Prompt: Controller - Notifications Center

## CONTEXT
- **Application**: Controller
- **Screen**: Notifications (مركز الإشعارات)
- **Route**: `/notifications`
- **User Role**: جميع المستخدمين المسجلين
- **Parent Screen**: Header Notifications Bell → "View All"

## FUNCTIONALITY
- **Primary Purpose**: عرض جميع الإشعارات (In-App)، إدارة القراءة، الإعدادات
- **Key Actions**: 
  - List جميع الإشعارات مع FIlters
  - Mark as Read/Unread
  - Delete
  - Notification Settings (Channels، Frequency)
  - Templates Management (للـ Admins)
- **Data Displayed**: List: Icon، Title، Message، Time، Channel، Read Status، Actions

## LAYOUT STRUCTURE
- **Layout**: AppLayout أو Modal/Sheet من Header
- **Tabs**: All | Unread | Settings | Templates (Admin)
- **List**: Virtualized، Infinite Scroll

## STITCH PROMPT FOR GENERATION
```
Create Notifications Center page.

LAYOUT:
- AppLayout أو Modal/Sheet (من Header Bell)
- Header: "الإشعارات" + Tabs: All | Unread (Badge Count) | Settings | Templates (Admin)
- Toolbar: Filter (Channel: In-App/Email/WhatsApp/Push، Date Range)، Mark All Read، Delete All Read

NOTIFICATIONS LIST (Virtualized، Infinite Scroll):
- Item: bg-secondary، Border، Rounded-lg، P-4، Hover:bg-tertiary، Unread: Border-l-4 Primary، bg-primary-light/10
  * Header: Flex Items-start Justify-between Gap-3
    - Icon Circle: w-10 h-10 Rounded-lg، Color حسب Type (In-App=Primary، Email=Blue، WhatsApp=Green، Push=Purple)
    - Content: Flex-1
      - Title: Heading-sm Text-primary
      - Message: Text-sm Text-secondary، Line-clamp-2
      - Meta: Flex Items-center Gap-3 Label-xs Text-tertiary
        * Time: Relative (منذ 5 دقائق، أمس، 2 يناير)
        * Channel Badge: In-App/Email/WhatsApp/Push
    - Actions: Flex Items-center Gap-1
      * Unread: Button Ghost-xs "Mark Read" + CheckIcon
      * Read: Button Ghost-xs "Mark Unread" + UndoIcon
      * Delete: Button Ghost-xs Destructive TrashIcon
- Grouping: حسب التاريخ (Today، Yesterday، This Week، Older)

SETTINGS TAB:
- Channels Toggle: In-App (Always On)، Email، WhatsApp، Push
- Frequency: Immediate، Hourly Digest، Daily Digest
- Quiet Hours: Start/End Time
- Categories: لكل Module (Members، Classes، Events، Exams، Results، Missing، System) Toggle

TEMPLATES TAB (Admin):
- Table: Name، Channel، Subject/Template، Variables، Actions (Edit، Preview، Delete)
- Add/Edit Template Modal: Name، Channel، Subject، Body (RichText مع Variables Picker)، Preview

RESPONSIVE: Mobile = Sheet من Header، Desktop = Modal/Page
THEMES: Standard
ACCESSIBILITY: Live Region لتحديثات Real-time، Keyboard Navigation
```