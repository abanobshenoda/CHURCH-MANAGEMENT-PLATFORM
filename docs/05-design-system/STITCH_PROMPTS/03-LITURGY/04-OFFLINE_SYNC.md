# Stitch Prompt: Liturgy - Offline Sync Management

## CONTEXT
- **Application**: Liturgy Presentation
- **Screen**: Offline Sync (إدارة المزامنة دون اتصال)
- **Route**: `/offline-sync` (في Control Panel)
- **User Role**: Priest، Deacon، Controller

## FUNCTIONALITY
- **Primary Purpose**: إدارة المحتوى المتاح دون اتصال، مزامنة عند توفر الإنترنت
- **Key Actions**: 
  - View Sync Status
  - Manual Sync Trigger
  - Queue Management
  - Storage Management
  - Conflict Resolution

## STITCH PROMPT FOR GENERATION
```
Create Offline Sync Management page.

LAYOUT:
- AppLayout + Main (ضمن Control Panel Tabs)
- Header: "المزامنة دون اتصال" + Sync Status Badge + "مزامنة الآن" Button

STATUS CARD (Grid 4 cols Gap-4):
1. Last Sync: Date/Time، Relative (منذ 5 دقائق)
2. Pending Changes: Count (Upload/Download)، Progress Bar إذا Active
3. Storage Used: Used / Total (Progress Bar)، Color Coding (Green/Yellow/Red)
4. Status: Online (Success Badge) / Offline (Warning Badge) / Syncing (Info Badge مع Spinner)

SYNC QUEUE (DataTable):
- Columns: Type (Content/Settings/Media)، Item Name، Action (Upload/Download/Delete)، Status (Pending/In Progress/Completed/Failed/Conflict)، Retry Count، Actions
- Row Actions: Retry، View Details، Cancel
- Bulk: Retry All Failed، Clear Completed
- Filter: Status، Type
- Auto-refresh: كل 30 ثانية

MANUAL SYNC:
- Button "مزامنة الآن" (Primary، Large، Loading State)
- Progress Modal: Steps (Check Connection → Download Queue → Upload Queue → Apply Changes → Verify)
- Real-time Log: Expandable، Timestamps، Color Coded
- Completion: Summary (Success/Failed/Conflicts)، Toast

CONFLICT RESOLUTION (إذا Conflicts > 0):
- Card: "يوجد تضارب في البيانات"
- List: Conflict Items
  * Item: Local Version vs Server Version، Diff View
  * Actions: Keep Local، Keep Server، Merge (إذا Text)
  * Resolve All: Button

STORAGE MANAGEMENT:
- Chart: Storage Usage Over Time (Line Chart 30 Days)
- Breakdown: Content (70%)، Media (20%)، Settings (5%)، Cache (5%)
- Actions: Clear Cache، Remove Old Versions، Compress Media، Export Backup

SETTINGS:
- Auto-sync: Enabled/Disabled، Interval (15min/30min/1hr/6hr/Manual)
- Sync on: WiFi Only / Any Connection
- Background Sync: Enabled/Disabled
- Notify on: Sync Complete / Conflicts / Errors
- Max Storage: Slider (1GB - 10GB)
- Auto-cleanup: Enabled، Retention Days

RESPONSIVE: Mobile = Stacked Cards، Table = Horizontal Scroll
THEMES: Standard
ACCESSIBILITY: Live Region لتحديثات Progress، Keyboard Nav
```