# Stitch Prompt: Controller - Family Modals (Add to Family، Family Detail، Family Tree)

## CONTEXT
- **Application**: Controller
- **Screens**: Family Modals (Add to Family، Family Detail، Family Tree Visualization)
- **Trigger**: Member Detail → Family Tab، Members List → Bulk Actions → Add to Family
- **User Role**: Controller، Admin (Permissions: members:manage_family)

---

## STITCH PROMPT FOR GENERATION (ADD TO FAMILY MODAL)

```
Create Add to Family Modal (من Member Detail أو Bulk Action).

MODAL STRUCTURE:
- Size: lg (max-w-2xl)
- Header: "إضافة للعائلة" + Close
- Content (Space-y-6):

STEP 1: اختيار دور العضو الحالي
- Radio Group (Vertical، Gap-3، مع Icons):
  * الأب (Father) - Icon: UserCheck، Badge: "سيتم إضافة الأبناء تلقائياً"
  * الأم (Mother) - Icon: UserCheck
  * الابن (Son) - Icon: UserMinus
  * البنت (Daughter) - Icon: UserMinus
  * أخرى (Other) - Icon: Users
- Required: Select 1
- إذا الأب: يظهر Note "سيتم إضافة الأبناء تلقائياً مع نفس العنوان/التليفون"

STEP 2: اختيار/إنشاء العائلة
- Radio Group:
  * "إضافة لعائلة موجودة" → Select Family (Searchable، zeigt Members Count)
  * "إنشاء عائلة جديدة" → Family Name Input (Required)
- إذا Family موجودة: Preview Members (Avatars Stack + Count)

STEP 3: تأكيد
- Summary: Role، Family، Auto-fill Info
- Button: "إضافة للعائلة" (Primary)

=== AUTO-FILL LOGIC (إذا الأب) ===
- على اختيار Father Role + Family:
  - يجد Members مع نفس Father ID أو نفس Family ID
  - لأول مرة: يعرض Dialog "تم العثور على 3 أبناء، إضافتهم للعائلة؟"
  - على Confirm: يملأ Address/Phone للأبناء من الأب
  - Updates: Members Table في Background

RESPONSIVE: Mobile = Sheet (Steps)، Desktop = Modal
RTL/LTR: RTL Default
ACCESSIBILITY: Radio Group ARIA، Auto-fill Confirmation ARIA
```

---

## STITCH PROMPT FOR GENERATION (FAMILY DETAIL MODAL)

```
Create Family Detail Modal (Click على Family Row أو من Member Detail).

MODAL STRUCTURE:
- Size: xl (max-w-4xl)، Max-h-[90vh]
- Header: Family Name + Badge (Members Count) + Actions (Edit، Delete، Export، View Tree)
- Tab Navigation: الأعضاء | الشجرة | العنوان | السجل
- Tabs Content:

=== تبويب 1: الأعضاء ===
- Toolbar: Add Member (يفتح AddToFamilyModal مع Family Pre-selected)، Export
- Family Members Table (DataTable):
  * Columns: Avatar+Name، Role (Father/Mother/Son/Daughter/Other)، Phone، Address، Actions
  * Role Badges: Color Coded (Father=Primary، Mother=Pink، Son=Blue، Daughter=Purple، Other=Gray)
  * Row Actions: Edit Role، Remove from Family، View Profile، Send Message
  * Empty State: "لا يوجد أعضاء" + "إضافة أول عضو"
- Footer Stats: Total، Father، Mother، Sons، Daughters

=== تبويب 2: الشجرة (Family Tree Visualization) ===
- Canvas (SVG، Interactive، Pan/Zoom):
  * Nodes: Avatar + Name + Role Badge
  * Connections: Lines (Father/Mother → Children)
  * Layout: Hierarchical (Parents Top، Children Bottom)
  * Interactions:
    - Click Node → Highlight + Tooltip (Name، Role، Phone، Age)
    - Hover → Highlight Path to Root
    - Drag → Pan، Scroll → Zoom
    - Double Click → يفتح Member Detail Modal
  * Legend: Role Colors، Connection Types
  * Controls: Zoom In/Out، Fit، Center، Export PNG
- Empty State: "العائلة فارغة" + "إضافة أعضاء"

=== تبويب 3: العنوان ===
- Shared Address Card (إذا جميع الأعضاء نفس العنوان):
  * Address Fields: City، Area، Street، Property، Floor، Apt، Distinctive Features
  * Map: Google Map مع Marker
  * "تحديث للجميع" Button
- Individual Addresses (إذا مختلف):
  * Accordion per Member: Member Name + Address Fields
  * "نسخ من الأب" Button لكل Member

=== تبويب 4: السجل ===
- Timeline: Family Events (Members Added/Removed، Address Changes، Role Changes)
- Member History: لكل عضو، متى انضم/غادر

RESPONSIVE: Mobile = Sheet (Tabs Scrollable)، Canvas = Full Screen Sheet
RTL/LTR: RTL Default، Tree RTL Flow
ACCESSIBILITY: Canvas Keyboard Nav، Tree ARIA Labels
```

---

## STITCH PROMPT FOR GENERATION (FAMILY TREE VISUALIZATION COMPONENT)

```
Create Family Tree Visualization Component (Reusable).

COMPONENT STRUCTURE:
- Props: members[], rootMemberId?، onNodeClick، onNodeHover، readOnly
- Canvas: SVG (Responsive، ViewBox Auto-fit)
- Layout Algorithm: 
  * Reingold-Tilford (Tidy Tree) للـ Hierarchical
  * أو Force-directed للـ Large Families
- Nodes (Groups):
  * Circle/Avatar: 60px، Image/Fallback، Border=Role Color
  * Name: Text (Truncate، Max 2 lines)
  * Role Badge: صغير، أسفل Avatar
  * Current User Indicator: Dot Pulse
  * Selected State: Ring-2 Primary
- Links: Curved Paths (Bezier)، Color=Gray، Width=2px
  * Father→Child: Solid
  * Mother→Child: Dashed
  * Spouse: Double Line
- Interactions:
  * Pan: Drag Empty Space
  * Zoom: Scroll / Pinch / Buttons
  * Click Node: Select + Callback + Highlight Path to Root
  * Hover Node: Highlight + Tooltip (Name، Role، Phone، Age)
  * Double Click: Open Detail Modal
  * Drag Node: Drag Whole Tree (إذا ليس Fixed)
- Controls (Overlay، Bottom-Right):
  * Zoom In/Out / Fit / Center / Reset
  * Toggle: Show Photos / Names Only / Compact
  * Export: PNG / SVG / PDF
- Legend (Bottom-Left):
  * Role Colors، Line Types
- Empty State: "لا يوجد أعضاء في العائلة" + "إضافة أعضاء" Button

PERFORMANCE:
- Virtualization: Render فقط Visible Nodes (Viewport Culling)
- Level of Detail: بعيداً = Circles فقط، قريباً = Full Details
- Memoization: Node Positions، Paths
- Web Worker: Layout Calculation للـ Large Families (>50 nodes)

RESPONSIVE: Mobile = Full Screen Sheet، Touch Pan/Zoom
ACCESSIBILITY: 
- Keyboard: Arrow Keys Navigate، Enter Select، Escape Close
- ARIA: Role="tree"، aria-label="شجرة العائلة"
- Screen Reader: يعلن Node Selection، Path to Root
- High Contrast: Thicker Lines، Larger Nodes
```