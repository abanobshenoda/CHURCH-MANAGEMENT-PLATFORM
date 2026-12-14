# Component Library - مكتبة المكونات الشاملة

> **المرحلة**: Phase 06 - UI/UX & Google Stitch Design
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: DESIGN_SYSTEM.md، SYSTEM_ARCHITECTURE.md

---

## 1. Overview - نظرة عامة

مكتبة المكونات `@church/ui-components` هي **Shared Package** يخدم جميع التطبيقات الأربعة. مبنية على **Radix UI Primitives** مع **Tailwind CSS v4** و **TypeScript** صارم.

### 1.1 Design Principles - مبادئ التصميم

| المبدأ | الوصف |
|----------|--------|
| **Composable** | مكونات صغيرة قابلة للتركيب |
| **Accessible** | ARIA، Keyboard Navigation، Screen Readers |
| **RTL-First** | مصممة للعربية من البداية |
| **Themable** | CSS Variables للثيمات |
| **Typed** | TypeScript صارم مع Generics |
| **Performant** | Tree-shaking، لا Runtime overhead |
| **Customizable** | ClassName، Style Props، Compound Components |

### 1.2 Component Categories - فئات المكونات

```
@church/ui-components
├── Primitives (Radix-based)
│   ├── Button, Input, Textarea, Select, Checkbox, Radio, Switch
│   ├── Dialog, AlertDialog, Sheet, Drawer, Popover, Tooltip
│   ├── Tabs, Accordion, Separator, ScrollArea
│   ├── Avatar, Badge, Label, Skeleton, Separator
│   └── ...
├── Composite (Domain-specific)
│   ├── DataTable, FormField, RichTextEditor
│   ├── DatePicker (Gregorian+Coptic+Hijri)
│   ├── FileUpload, QRCodeDisplay, QRScanner
│   ├── NationalIDInput, CopticDateDisplay
│   ├── LiturgicalIndicator, HighContrastToggle, FontScaler
│   ├── KioskWrapper, BroadcastChannelSync
│   └── Charts (Line, Bar, Pie, Area)
├── Layout
│   ├── AppLayout, DashboardLayout, AuthLayout, PresentationLayout
├── Providers
│   ├── ThemeProvider, RTLProvider, ToastProvider, QueryProvider
└── Hooks
    ├── useModal, useBottomSheet, useToast
    ├── useDebounce, useMediaQuery, useBroadcastChannel
    └── useOfflineQueue, useOptimisticUpdate
```

---

## 2. Primitive Components - المكونات الأساسية

### 2.1 Button - زر

```tsx
// Types
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'liturgical';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  asChild?: boolean; // для Polymorphic components
}

// Usage
<Button variant="primary" size="md" leftIcon={<PlusIcon />}>
  إضافة عضو
</Button>

<Button variant="liturgical" size="lg" fullWidth>
  بدء القداس
</Button>

<Button variant="destructive" size="sm" loading>
  جاري الحذف...
</Button>
```

**Variants:**
| Variant | Light Mode | Dark Mode | الاستخدام |
|---------|------------|-----------|----------|
| `primary` | `--primary` bg | `--primary` bg | الإجراء الرئيسي |
| `secondary` | `--secondary` bg | `--secondary` bg | إجراء ثانوي |
| `outline` | Transparent + border | Transparent + border | إجراء أقل أهمية |
| `ghost` | Transparent | Transparent | إجراء خفي |
| `destructive` | `--error` bg | `--error` bg | حذف، إلغاء |
| `liturgical` | `--brand-primary` (seasonal) | `--brand-primary` (seasonal) | إجراءات ليتورجية |

### 2.2 Input - حقل إدخال

```tsx
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftAddon?: React.ReactNode;
  rightAddon?: React.ReactNode;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

// Usage
<Input
  label="البريد الإلكتروني"
  type="email"
  placeholder="example@church.org"
  error="بريد إلكتروني غير صحيح"
  helperText="سيستخدم لتسجيل الدخول"
  leftIcon={<MailIcon />}
/>

<Input
  label="الرقم القومي"
  leftAddon={<span>🇪🇬</span>}
  rightIcon={<NationalIdValidIcon />}
/>
```

### 2.3 Select - قائمة منسدلة

```tsx
interface SelectProps<T> {
  options: SelectOption<T>[];
  value?: T;
  onValueChange: (value: T) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  searchable?: boolean;
  multi?: boolean;
  clearable?: boolean;
  grouped?: boolean;
}

interface SelectOption<T> {
  value: T;
  label: string;
  disabled?: boolean;
  group?: string;
  icon?: React.ReactNode;
}

// Usage
<Select
  label="الفصل"
  options={classes.map(c => ({ value: c.id, label: c.name }))}
  placeholder="اختر فصلاً"
  searchable
  clearable
/>

// Grouped
<Select
  label="الحدث"
  options={[
    { group: 'القداسات', options: [...] },
    { group: 'الاجتماعات', options: [...] },
  ]}
  grouped
/>
```

### 2.4 Checkbox & Radio - مربعات الاختيار

```tsx
// Checkbox
<Checkbox
  label="أتذكرني"
  description="تسجيل الدخول لمدة 30 يوماً"
  indeterminate={false}
/>

// Checkbox Group
<CheckboxGroup
  label="الأيام"
  options={[
    { value: 'sun', label: 'الأحد' },
    { value: 'mon', label: 'الاثنين' },
  ]}
  value={selectedDays}
  onChange={setSelectedDays}
/>

// Radio Group
<RadioGroup
  label="نوع الحضور"
  options={[
    { value: 'all', label: 'الكل' },
    { value: 'classes', label: 'فصول محددة' },
    { value: 'none', label: 'لا أحد' },
  ]}
  value={attendanceMode}
  onChange={setAttendanceMode}
/>
```

### 2.5 Switch - مفتاح تشغيل/إيقاف

```tsx
<Switch
  label="الوضع الداكن"
  description="تفعيل المظهر الداكن"
  checked={isDark}
  onCheckedChange={setIsDark}
/>

// مع أيقونات
<Switch
  leftIcon={<SunIcon />}
  rightIcon={<MoonIcon />}
  checked={isDark}
  onCheckedChange={setIsDark}
/>
```

### 2.6 Dialog & AlertDialog - نوافذ منبثقة

```tsx
// Dialog - للاستخدام العام
<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogTrigger asChild>
    <Button>فتح النافذة</Button>
  </DialogTrigger>
  <DialogContent size="md" title="عنوان النافذة" description="وصف اختياري">
    <DialogHeader>
      <DialogTitle>عنوان</DialogTitle>
      <DialogDescription>وصف</DialogDescription>
    </DialogHeader>
    <DialogBody>محتوى النافذة</DialogBody>
    <DialogFooter>
      <Button variant="ghost" onClick={() => setIsOpen(false)}>إلغاء</Button>
      <Button onClick={handleConfirm}>تأكيد</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

// AlertDialog - للإجراءات الخطيرة
<AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">حذف</Button>
  </AlertDialogTrigger>
  <AlertDialogContent title="تأكيد الحذف" description="هذا الإجراء لا يمكن التراجع عنه">
    <AlertDialogFooter>
      <AlertDialogCancel>إلغاء</AlertDialogCancel>
      <AlertDialogAction onClick={handleDelete}>حذف</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

### 2.7 Sheet & Drawer - ألواح جانبية (Bottom Sheet للـ Mobile)

```tsx
// Sheet - Bottom Sheet للـ Mobile، Side Sheet للـ Desktop
<Sheet open={isOpen} onOpenChange={setIsOpen} side="right" size="lg">
  <SheetTrigger asChild>
    <Button>فتح اللوحة</Button>
  </SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>إضافة عضو</SheetTitle>
      <SheetDescription>املأ البيانات أدناه</SheetDescription>
    </SheetHeader>
    <SheetBody>
      <MemberForm />
    </SheetBody>
    <SheetFooter>
      <Button variant="ghost">إلغاء</Button>
      <Button>حفظ</Button>
    </SheetFooter>
  </SheetContent>
</Sheet>

// Responsive: Desktop=Drawer (right)، Mobile=Bottom Sheet
<Sheet side="right" size="lg" mobileSide="bottom" />
```

### 2.8 Popover & Tooltip - تلميحات

```tsx
// Popover - محتوى غني
<Popover>
  <PopoverTrigger asChild>
    <Button variant="ghost" size="icon"><MoreIcon /></Button>
  </PopoverTrigger>
  <PopoverContent side="bottom" align="end" size="md">
    <PopoverItem onClick={handleEdit}>
      <EditIcon /> تعديل
    </PopoverItem>
    <PopoverItem onClick={handleDelete} className="text-error">
      <TrashIcon /> حذف
    </PopoverItem>
    <PopoverSeparator />
    <PopoverItem onClick={handleExport}>
      <DownloadIcon /> تصدير
    </PopoverItem>
  </PopoverContent>
</Popover>

// Tooltip - نص بسيط
<Tooltip content="اضغط لتعديل البيانات" side="top" delay={200}>
  <Button variant="ghost" size="icon"><EditIcon /></Button>
</Tooltip>
```

### 2.9 Tabs - تبويبات

```tsx
<Tabs defaultValue="overview" onValueChange={setTab}>
  <TabsList>
    <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
    <TabsTrigger value="members">الأعضاء</TabsTrigger>
    <TabsTrigger value="classes">الفصول</TabsTrigger>
    <TabsTrigger value="events">الفعاليات</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">...</TabsContent>
  <TabsContent value="members">...</TabsContent>
  <TabsContent value="classes">...</TabsContent>
  <TabsContent value="events">...</TabsContent>
</Tabs>

// Vertical Tabs (للـ Sidebar)
<Tabs orientation="vertical" defaultValue="dashboard">
  <TabsList className="flex flex-col">
    <TabsTrigger value="dashboard">لوحة التحكم</TabsTrigger>
    <TabsTrigger value="members">الأعضاء</TabsTrigger>
  </TabsList>
  <TabsContent value="dashboard">...</TabsContent>
</Tabs>
```

### 2.10 Avatar - صورة رمزية

```tsx
<Avatar>
  <AvatarImage src={member.imageUrl} alt={member.fullName} />
  <AvatarFallback>{getInitials(member.fullName)}</AvatarFallback>
</Avatar>

// Sizes: xs(24) sm(32) md(40) lg(48) xl(64) xxl(96)
<Avatar size="lg" shape="circle" />

// Status indicator
<Avatar>
  <AvatarImage src={user.avatar} />
  <AvatarStatus online={user.isOnline} />
</Avatar>
```

### 2.11 Badge - شارة

```tsx
<Badge variant="default">افتراضي</Badge>
<Badge variant="success">مكتمل</Badge>
<Badge variant="warning">قيد الانتظار</Badge>
<Badge variant="error">فشل</Badge>
<Badge variant="info">معلومات</Badge>
<Badge variant="liturgical">ليتورجي</Badge>

// مع عدد
<Badge count={5} max={99} variant="error" />

// Dot indicator
<Badge dot color="success" /> أونلاين
```

### 2.12 Skeleton - هيكل تحميل

```tsx
// Basic
<Skeleton className="h-4 w-3/4" />
<Skeleton className="h-12 w-12 rounded-full" /> {/* Avatar */}

// Compound
<Skeleton>
  <Skeleton className="h-6 w-24 mb-2" /> {/* Title */}
  <Skeleton className="h-4 w-full mb-1" /> {/* Line 1 */}
  <Skeleton className="h-4 w-3/4" /> {/* Line 2 */}
</Skeleton>

// Table skeleton
<Table>
  <TableHeader><TableRow>...</TableRow></TableHeader>
  <TableBody>
    {Array(5).fill(0).map((_, i) => (
      <TableRow key={i}>
        <TableCell><Skeleton className="h-4 w-20" /></TableCell>
        <TableCell><Skeleton className="h-4 w-32" /></TableCell>
        <TableCell><Skeleton className="h-4 w-24" /></TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>
```

---

## 3. Composite Components - المكونات المركبة

### 3.1 DataTable - جدول بيانات متقدم

```tsx
interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  data: T[];
  // Features
  sorting?: boolean;
  filtering?: boolean;
  pagination?: boolean;
  selection?: boolean;
  rowActions?: RowAction<T>[];
  bulkActions?: BulkAction<T>[];
  // Virtualization
  virtualized?: boolean;
  rowHeight?: number;
  // States
  loading?: boolean;
  emptyMessage?: string;
  // Customization
  renderToolbar?: () => React.ReactNode;
  renderRowActions?: (row: T) => React.ReactNode;
}

// Column Definition
interface ColumnDef<T> {
  accessorKey: keyof T | string;
  header: string;
  cell?: (value: any, row: T) => React.ReactNode;
  sortable?: boolean;
  filterable?: boolean;
  filterType?: 'text' | 'select' | 'date' | 'number' | 'boolean';
  width?: string;
  minWidth?: string;
  maxWidth?: string;
  align?: 'left' | 'center' | 'right';
  sticky?: boolean;
}

// Row Action
interface RowAction<T> {
  label: string;
  icon?: React.ReactNode;
  onClick: (row: T) => void;
  variant?: 'default' | 'destructive' | 'ghost';
  disabled?: (row: T) => boolean;
  hidden?: (row: T) => boolean;
}

// Bulk Action
interface BulkAction<T> {
  label: string;
  icon?: React.ReactNode;
  onClick: (rows: T[]) => void;
  confirm?: boolean;
  confirmMessage?: string;
  disabled?: (rows: T[]) => boolean;
}

// Usage
<DataTable<Member>
  columns={[
    { accessorKey: 'select', header: '', cell: CheckboxCell, width: '40px' },
    { 
      accessorKey: 'fullName', 
      header: 'الاسم', 
      cell: ({ row }) => (
        <MemberCell 
          name={row.fullName} 
          image={row.imageUrl} 
          mobile={row.mobile} 
        />
      ),
      minWidth: '200px'
    },
    { accessorKey: 'email', header: 'البريد', filterable: true },
    { accessorKey: 'mobile', header: 'الموبايل', filterable: true },
    { 
      accessorKey: 'classes', 
      header: 'الفصول', 
      cell: ({ row }) => <ClassBadges classes={row.classes} />,
    },
    { 
      accessorKey: 'actions', 
      header: 'إجراءات', 
      cell: RowActionsCell,
      width: '120px'
    },
  ]}
  data={members}
  sorting
  filtering
  pagination={{ pageSize: 20, pageSizeOptions: [10, 20, 50, 100] }}
  selection
  bulkActions={[
    { label: 'إضافة للفصول', icon: <PlusIcon />, onClick: handleAddToClasses },
    { label: 'إرسال رسالة', icon: <MessageIcon />, onClick: handleSendMessage },
    { label: 'تصدير', icon: <DownloadIcon />, onClick: handleExport },
    { label: 'حذف', icon: <TrashIcon />, variant: 'destructive', confirm: true, onClick: handleBulkDelete },
  ]}
  rowActions={[
    { label: 'عرض', icon: <EyeIcon />, onClick: handleView },
    { label: 'تعديل', icon: <EditIcon />, onClick: handleEdit },
    { label: 'حذف', icon: <TrashIcon />, variant: 'destructive', onClick: handleDelete },
  ]}
  virtualized={true}
  rowHeight={56}
  loading={isLoading}
  emptyMessage="لا يوجد أعضاء مطابقون للبحث"
/>
```

**Features:**
- ✅ Server-side sorting/filtering/pagination
- ✅ Column resizing، reordering، hiding
- ✅ Row selection (single/multi) مع Select All
- ✅ Bulk actions مع تأكيد
- ✅ Row actions dropdown
- ✅ Virtualization للبيانات الكبيرة (>1000 صف)
- ✅ Sticky columns (first/last)
- ✅ Expandable rows للتفاصيل
- ✅ Export (CSV، Excel، PDF)
- ✅ Keyboard navigation
- ✅ RTL support

### 3.2 FormField - حقل نموذج موحد

```tsx
interface FormFieldProps {
  label: string;
  name: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  children: React.ReactElement<InputProps | SelectProps | TextareaProps | ...>;
  layout?: 'vertical' | 'horizontal';
  labelWidth?: string; // للـ horizontal layout
}

// Usage
<FormField label="الاسم الأول" name="firstName" required>
  <Input placeholder="أحمد" />
</FormField>

<FormField label="النوع" name="gender" layout="horizontal" labelWidth="120px">
  <Select options={[{value:'male',label:'ذكر'},{value:'female',label:'أنثى'}]} />
</FormField>

<FormField label="العنوان" name="address">
  <Textarea rows={3} placeholder="العنوان بالتفصيل" />
</FormField>
```

### 3.3 RichTextEditor - محرر نصوص غني (Tiptap)

```tsx
interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
  // Extensions
  extensions?: Extension[];
  // Church-specific
  enableCoptic?: boolean;
  enableArabic?: boolean;
  enableEnglish?: boolean;
  enableHymnNotation?: boolean; // تدوين الألحان
  enableScriptureRef?: boolean; // مراجع كتابية
  // Toolbar
  toolbarConfig?: 'full' | 'minimal' | 'liturgical';
  maxHeight?: string;
}

// Usage
<RichTextEditor
  content={description}
  onChange={setDescription}
  placeholder="اكتب الوصف هنا..."
  enableCoptic
  enableScriptureRef
  toolbarConfig="liturgical"
  maxHeight="400px"
/>

// Church-specific Extensions:
// - CopticText: نص قبطي مع خط قبطي
// - ScriptureReference: مرجع كتابي (يوحنا 3:16)
// - HymnNotation: تدوين لحن (♩ ♪ ♫)
// - Rubric: تعليمات طقسية (بالأحمر)
// - CantorNote: ملاحظة مرتل
```

### 3.4 DatePicker - منتقي التاريخ (ثلاثة تقاويم)

```tsx
interface DatePickerProps {
  value?: Date | CopticDate | HijriDate;
  onChange: (date: Date | CopticDate | HijriDate) => void;
  calendar?: 'gregorian' | 'coptic' | 'hijri' | 'all';
  mode?: 'single' | 'range' | 'multiple';
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Date[];
  showWeekNumbers?: boolean;
  locale?: 'ar' | 'en';
  // Display
  showCopticDate?: boolean; // عرض التاريخ القبطي بجانب الميلادي
  showHijriDate?: boolean;
  format?: string;
}

// Usage
<DatePicker
  value={birthDate}
  onChange={setBirthDate}
  calendar="all"
  showCopticDate
  showHijriDate
  locale="ar"
  format="PPP" // 29 يناير 2026
/>

// Coptic Date Display Component
<CopticDateDisplay 
  date={new Date()} 
  format="long" // "29 طوبة 1742 ش"
  showFeast={true}
  showFast={true}
/>
```

### 3.5 FileUpload - رفع ملفات

```tsx
interface FileUploadProps {
  accept?: string[];
  maxSize?: number; // MB
  maxFiles?: number;
  multiple?: boolean;
  onUpload: (files: File[]) => Promise<UploadResult[]>;
  // Preview
  preview?: boolean;
  previewSize?: 'sm' | 'md' | 'lg';
  // Custom
  customValidator?: (file: File) => string | null;
  // UI
  variant?: 'dropzone' | 'button' | 'compact';
  compact?: boolean;
}

// Usage
<FileUpload
  accept={['image/*', '.pdf', '.doc', '.docx']}
  maxSize={10}
  maxFiles={5}
  multiple
  preview
  previewSize="md"
  onUpload={handleUpload}
  customValidator={(file) => {
    if (file.type.startsWith('image/') && file.size > 5 * 1024 * 1024) {
      return 'الصور يجب أن تكون أقل من 5 ميجابايت';
    }
    return null;
  }}
/>
```

### 3.6 QRCodeDisplay & QRScanner - رمز QR

```tsx
// Display
<QRCodeDisplay
  value={member.qrCode}
  size={128}
  logo={churchLogo}
  logoSize={0.2}
  errorCorrectionLevel="M"
  downloadable
  filename={`member-${member.id}.png`}
/>

// Scanner (Web Camera API)
<QRScanner
  onScan={handleQRScan}
  onError={handleError}
  facingMode="environment" // الخلفية
  showTorchButton={true}
  showFlipCameraButton={true}
  scanInterval={500}
/>

// QR Card Generator
<QRCardGenerator
  members={selectedMembers}
  template="card" // "card" | "badge" | "sticker"
  includeName={true}
  includePhoto={true}
  includeClass={true}
  onDownload={handleDownload}
/>
```

### 3.7 NationalIDInput - إدخال الرقم القومي المصري

```tsx
interface NationalIDInputProps {
  value: string;
  onChange: (value: string, parsed?: ParsedNationalID) => void;
  autoExtract?: boolean; // استخراج تاريخ الميلاد والنوع تلقائياً
  showParsedInfo?: boolean; // عرض المعلومات المستخرجة
  error?: string;
}

interface ParsedNationalID {
  birthDate: Date;
  gender: 'male' | 'female';
  governorate: string;
  isValid: boolean;
  checkDigit: number;
}

// Usage
<NationalIDInput
  value={nationalId}
  onChange={(value, parsed) => {
    setNationalId(value);
    if (parsed?.birthDate) setBirthDate(parsed.birthDate);
    if (parsed?.gender) setGender(parsed.gender);
  }}
  autoExtract
  showParsedInfo
  error={nationalIdError}
/>

// Display parsed info:
/*
┌─────────────────────────────────┐
│ الرقم القومي: 29801011234567    │
├─────────────────────────────────┤
│ ✅ صحيح                         │
│ 📅 الميلاد: 1 يناير 1998         │
│ 👤 النوع: ذكر                   │
│ 📍 المحافظة: القاهرة           │
└─────────────────────────────────┘
*/
```

### 3.8 CopticDateDisplay - عرض التاريخ القبطي

```tsx
interface CopticDateDisplayProps {
  date: Date;
  format?: 'short' | 'medium' | 'long' | 'full';
  showFeast?: boolean;
  showFast?: boolean;
  showSeason?: boolean;
  locale?: 'ar' | 'en' | 'coptic';
  className?: string;
}

// Formats:
// short: "29 طوبة 1742"
// medium: "29 طوبة 1742 ش"
// long: "29 طوبة 1742 شهيد"
// full: "الخميس، 29 طوبة 1742 شهداء، صوم الرسل"

// Usage
<CopticDateDisplay 
  date={new Date()} 
  format="full"
  showFeast
  showFast
  showSeason
  locale="ar"
/>
```

### 3.9 LiturgicalIndicator - مؤشر الموسم الليتورجي

```tsx
interface LiturgicalIndicatorProps {
  season?: LiturgicalSeason; // Auto-detect if not provided
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'badge' | 'banner' | 'icon' | 'full';
  showColor?: boolean;
  showName?: boolean;
  showDateRange?: boolean;
  clickable?: boolean;
  onClick?: () => void;
}

// Variants:
// badge: شارة صغيرة في Header
// banner: بانر علوي في Dashboard
// icon: أيقونة فقط مع Tooltip
// full: بطاقة كاملة مع التفاصيل

// Usage
<LiturgicalIndicator size="md" variant="badge" />
<LiturgicalIndicator variant="banner" showDateRange />
<LiturgicalIndicator variant="full" clickable onClick={openLiturgicalCalendar} />
```

### 3.10 HighContrastToggle - تبديل التباين العالي

```tsx
interface HighContrastToggleProps {
  value: boolean;
  onChange: (value: boolean) => void;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  // Persistence
  persistKey?: string; // localStorage key
}

// Usage
<HighContrastToggle 
  value={highContrast} 
  onChange={setHighContrast}
  size="md"
  showLabel
  persistKey="church-high-contrast"
/>
```

### 3.11 FontScaler - مقياس الخط

```tsx
interface FontScalerProps {
  value: number; // 0.875 - 1.5
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  showReset?: boolean;
  persistKey?: string;
}

// Usage
<FontScaler 
  value={fontScale} 
  onChange={setFontScale}
  min={0.875}
  max={1.5}
  step={0.125}
  showReset
  persistKey="church-font-scale"
/>
```

### 3.12 KioskModeWrapper - غلاف وضع الكيوسك

```tsx
interface KioskModeWrapperProps {
  children: React.ReactNode;
  enabled: boolean;
  onExit?: () => void;
  // Features
  hideCursor?: boolean;
  preventExit?: boolean; // منع الخروج بالكيبورد
  fullscreen?: boolean;
  // UI
  exitHint?: string;
  exitShortcut?: string; // "Escape" or "F11"
}

// Usage
<KioskModeWrapper 
  enabled={isKioskMode}
  onExit={exitKioskMode}
  hideCursor
  preventExit
  fullscreen
  exitHint="اضغط Escape للخروج"
  exitShortcut="Escape"
>
  <AttendanceKioskView />
</KioskModeWrapper>
```

### 3.13 BroadcastChannelSync - مزامنة متعددة الشاشات

```tsx
interface BroadcastChannelSyncProps {
  channelName: string;
  children: React.ReactNode;
  onMessage?: (message: SyncMessage) => void;
  // Message types
  messageTypes?: string[];
}

// Usage
<BroadcastChannelSync 
  channelName="liturgy-presentation"
  onMessage={handleSyncMessage}
>
  <LiturgyPresentation />
</BroadcastChannelSync>

// Message Types:
interface SyncMessage {
  type: 'slide-change' | 'content-update' | 'theme-change' | 'fullscreen-toggle';
  payload: any;
  timestamp: number;
  senderId: string;
}
```

### 3.14 Chart Wrappers - مخططات (Recharts Wrapper)

```tsx
// Line Chart
<LineChart
  data={attendanceData}
  xKey="date"
  yKeys={[{ key: 'present', label: 'حاضر', color: 'success' }, { key: 'absent', label: 'غائب', color: 'error' }]}
  xAxisFormat="PP" // 29 Jan
  yAxisLabel="عدد الحضور"
  showGrid
  showTooltip
  showLegend
  animate
  responsive
/>

// Bar Chart
<BarChart
  data={gradeDistribution}
  xKey="range"
  yKeys={[{ key: 'count', label: 'عدد الطلاب', color: 'primary' }]}
  horizontal={false}
  stacked={false}
  showValues
/>

// Pie Chart
<PieChart
  data={attendanceStats}
  dataKey="value"
  nameKey="label"
  colors={['success', 'warning', 'error', 'info']}
  showLabels
  showLegend
  innerRadius={60} // Donut
/>

// Area Chart
<AreaChart
  data={growthData}
  xKey="month"
  yKeys={[{ key: 'members', label: 'الأعضاء', color: 'primary' }]}
  stacked={false}
  gradient
/>
```

---

## 4. Layout Components - مكونات التخطيط

### 4.1 AppLayout - التخطيط الرئيسي

```tsx
interface AppLayoutProps {
  children: React.ReactNode;
  // Header
  header?: React.ReactNode;
  headerHeight?: number;
  // Sidebar
  sidebar?: React.ReactNode;
  sidebarWidth?: number;
  sidebarCollapsed?: boolean;
  onSidebarToggle?: () => void;
  // Footer
  footer?: React.ReactNode;
  // Responsive
  mobileSidebar?: 'sheet' | 'drawer';
  // Theme
  className?: string;
}

// Usage
<AppLayout
  header={<AppHeader />}
  sidebar={<AppSidebar />}
  footer={<AppFooter />}
  sidebarWidth={280}
  mobileSidebar="sheet"
>
  <DashboardContent />
</AppLayout>
```

### 4.2 DashboardLayout - تخطيط لوحة التحكم

```tsx
interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
  description?: string;
  actions?: React.ReactNode;
  // Tabs
  tabs?: TabItem[];
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  // Breadcrumbs
  breadcrumbs?: BreadcrumbItem[];
  // Stats Cards
  stats?: StatCard[];
}

// Usage
<DashboardLayout
  title="الأعضاء"
  description="إدارة بيانات الشمامسة وعائلاتهم"
  actions={<MemberActions />}
  tabs={[
    { id: 'list', label: 'قائمة', icon: <ListIcon /> },
    { id: 'grid', label: 'شبكة', icon: <GridIcon /> },
    { id: 'map', label: 'خريطة', icon: <MapIcon /> },
  ]}
  activeTab={activeTab}
  onTabChange={setActiveTab}
  stats={[
    { label: 'إجمالي الأعضاء', value: '1,234', icon: <UsersIcon />, trend: '+5%' },
    { label: 'الجدد هذا الشهر', value: '23', icon: <UserPlusIcon />, trend: '+12%' },
  ]}
>
  <MemberList />
</DashboardLayout>
```

### 4.3 AuthLayout - تخطيط المصادقة

```tsx
interface AuthLayoutProps {
  children: React.ReactNode;
  // Branding
  logo?: React.ReactNode;
  title?: string;
  subtitle?: string;
  verse?: string; // آية للشمامسة
  // Footer
  footer?: React.ReactNode;
  // Background
  backgroundImage?: string;
  backgroundPattern?: boolean;
}

// Usage
<AuthLayout
  logo={<ChurchLogo />}
  title="مدرسة الشمامسة"
  subtitle="نظام إدارة الاختبارات والحضور"
  verse="«أَحِبُّ مَسْكَنَ بَيْتِكَ وَمَكَانَ سُكْنَى مَجْدِكَ» (مز 26: 8)"
  footer={<AuthFooter />}
>
  <LoginForm />
</AuthLayout>
```

### 4.4 PresentationLayout - تخطيط العرض (Liturgy)

```tsx
interface PresentationLayoutProps {
  children: React.ReactNode;
  // Display modes
  mode?: 'single' | 'dual' | 'triple' | 'projector';
  // Controls (hidden in presentation)
  showControls?: boolean;
  onControlToggle?: () => void;
  // Remote
  remoteConnected?: boolean;
  onRemoteConnect?: () => void;
  onRemoteDisconnect?: () => void;
  // Theme
  highContrast?: boolean;
  fontScale?: number;
}

// Usage
<PresentationLayout
  mode="projector"
  highContrast={true}
  fontScale={1.5}
  remoteConnected={isRemoteConnected}
>
  <LiturgySlides />
</PresentationLayout>
```

---

## 5. Provider Components - مقدمو السياق

### 5.1 ThemeProvider

```tsx
<ThemeProvider
  defaultTheme="system" // 'light' | 'dark' | 'system'
  storageKey="church-theme"
  enableSystem={true}
  disableTransitionOnChange={false}
>
  <App />
</ThemeProvider>

// Hook
const { theme, resolvedTheme, setTheme } = useTheme();
```

### 5.2 RTLProvider

```tsx
<RTLProvider
  defaultDir="rtl" // 'rtl' | 'ltr'
  storageKey="church-direction"
  locales={{ rtl: ['ar'], ltr: ['en'] }}
>
  <App />
</RTLProvider>

// Hook
const { dir, locale, toggleDirection, setDirection } = useDirection();
```

### 5.3 ToastProvider

```tsx
<ToastProvider
  position="top-right" // 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center'
  maxToasts={5}
  defaultDuration={5000}
  pauseOnHover={true}
  closeOnClick={true}
  // RTL support
  dir="rtl"
>
  <App />
</ToastProvider>

// Hook
const toast = useToast();
toast.success('تم الحفظ بنجاح');
toast.error('حدث خطأ', { description: 'تفاصيل الخطأ' });
toast.warning('تحذير', { action: { label: 'إلغاء', onClick: undo } });
toast.loading('جاري الحفظ...');
toast.promise(promise, { loading: 'حفظ...', success: 'تم', error: 'فشل' });
```

### 5.4 QueryProvider (TanStack Query)

```tsx
<QueryProvider
  defaultOptions={{
    queries: {
      staleTime: 30_000,
      gcTime: 5 * 60 * 1000,
      retry: 2,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  }}
>
  <App />
</QueryProvider>
```

### 5.5 LiturgicalThemeProvider

```tsx
<LiturgicalThemeProvider
  churchId={churchId}
  enableSeasonalThemes={true}
  enableHighContrast={true}
  enableFontScaling={true}
  storageKeys={{
    highContrast: 'church-high-contrast',
    fontScale: 'church-font-scale',
  }}
>
  <App />
</LiturgicalThemeProvider>

// Hooks
const { season, isFeastDay, isFastDay } = useLiturgicalTheme();
const { highContrast, toggleHighContrast } = useHighContrast();
const { fontScale, setFontScale } = useFontScale();
```

---

## 6. Custom Hooks - الخطافات المخصصة

### 6.1 UI Hooks

```tsx
// Modal Hook
const { open, close, isOpen, toggle } = useModal();

// Bottom Sheet Hook
const { open, close, isOpen, snapPoints } = useBottomSheet({
  initialSnap: 0.5,
  snapPoints: [0.25, 0.5, 0.95],
});

// Toast Hook (from ToastProvider)
const toast = useToast();

// Debounce Hook
const debouncedValue = useDebounce(value, 300);

// Media Query Hook
const isMobile = useMediaQuery('(max-width: 768px)');
const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1024px)');
const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

// Breakpoint Hook
const breakpoint = useBreakpoint(); // 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
const isAbove = useBreakpoint('md'); // boolean
```

### 6.2 Data Hooks

```tsx
// Broadcast Channel Hook
const { send, subscribe, unsubscribe } = useBroadcastChannel('channel-name');

// Offline Queue Hook
const { queue, add, remove, flush, isOnline } = useOfflineQueue({
  storageKey: 'church-offline-queue',
  maxSize: 100,
  retryInterval: 30_000,
});

// Optimistic Update Hook
const { data, update, rollback, isPending } = useOptimisticUpdate({
  queryKey: ['members'],
  updater: (old, newMember) => [...old, newMember],
  rollbackOnError: true,
});
```

---

## 7. Church-Specific Components - مكونات خاصة بالكنيسة

### 7.1 MemberCard - بطاقة عضو

```tsx
interface MemberCardProps {
  member: Member;
  variant?: 'default' | 'compact' | 'detailed' | 'kiosk';
  showActions?: boolean;
  actions?: MemberAction[];
  onClick?: (member: Member) => void;
  className?: string;
}

// Variants:
// default: صورة + اسم + هاتف + أيقونات إجراء
// compact: صورة صغيرة + اسم فقط (للـ Grid)
// detailed: مع العنوان، الفصل، الحالة (للـ Modal)
// kiosk: كبيرة، عالية التباين، للمس الشاشة
```

### 7.2 ClassCard - بطاقة فصل

```tsx
interface ClassCardProps {
  class: Class;
  variant?: 'default' | 'compact' | 'list';
  showStats?: boolean;
  showTeachers?: boolean;
  onClick?: (class: Class) => void;
  actions?: ClassAction[];
}
```

### 7.3 EventCard - بطاقة فعالية

```tsx
interface EventCardProps {
  event: Event;
  variant?: 'card' | 'list' | 'calendar' | 'upcoming';
  showAttendance?: boolean;
  attendanceCount?: number;
  onClick?: (event: Event) => void;
  actions?: EventAction[];
}
```

### 7.4 AttendanceKioskView - واجهة كيوسك الحضور

```tsx
interface AttendanceKioskViewProps {
  sessionId: string;
  // UI
  title?: string;
  subtitle?: string;
  showSearch?: boolean;
  showQRScanner?: boolean;
  showManualEntry?: boolean;
  // Behavior
  autoFocusSearch?: boolean;
  scanSound?: boolean;
  successAnimation?: boolean;
  // Styling
  highContrast?: boolean;
  fontScale?: number;
  fullScreen?: boolean;
}
```

### 7.5 LiturgySlide - شريحة ليتورجية

```tsx
interface LiturgySlideProps {
  content: LiturgyContent;
  // Display
  mode?: 'projection' | 'monitor' | 'mobile';
  fontScale?: number;
  highContrast?: boolean;
  showSlideNumber?: boolean;
  showProgress?: boolean;
  // Navigation
  onNext?: () => void;
  onPrevious?: () => void;
  onGoTo?: (index: number) => void;
  // Remote
  remoteControlled?: boolean;
}
```

### 7.6 SynaxarionDailyReading - قراءة سينكسار يومية

```tsx
interface SynaxarionDailyReadingProps {
  date?: Date; // Default: today
  copticDate?: CopticDate;
  // Content
  showFeast?: boolean;
  showFast?: boolean;
  showSaint?: boolean;
  showReadings?: boolean;
  showHymns?: boolean;
  // Layout
  variant?: 'full' | 'compact' | 'widget';
  fontScale?: number;
  highContrast?: boolean;
  // Language
  languages?: ('arabic' | 'english' | 'coptic')[];
}
```

### 7.7 DeaconsWebsiteHero - بطل موقع الشمامسة

```tsx
interface DeaconsWebsiteHeroProps {
  // Content
  title: string;
  subtitle?: string;
  cta?: { label: string; href: string; variant?: 'primary' | 'secondary' };
  // Media
  backgroundImage?: string;
  backgroundVideo?: string;
  // Liturgical
  showLiturgicalSeason?: boolean;
  showFeastOfDay?: boolean;
  // Layout
  variant?: 'default' | 'split' | 'centered' | 'minimal';
  height?: 'screen' | 'auto' | 'lg';
}
```

---

## 8. Component API Reference - مرجع API المكونات

### 8.1 Common Props

جميع المكونات تدعم:

```tsx
interface BaseComponentProps {
  className?: string;
  style?: React.CSSProperties;
  'data-testid'?: string;
  id?: string;
}

// Forward Ref
const Component = React.forwardRef<HTMLDivElement, ComponentProps>(
  ({ className, style, children, ...props }, ref) => (
    <div ref={ref} className={cn(baseStyles, className)} style={style} {...props}>
      {children}
    </div>
  )
);
Component.displayName = 'Component';
```

### 8.2 Polymorphic Components (asChild)

```tsx
// باستخدام Radix Slot pattern
<Button asChild>
  <Link href="/members/123">عرض العضو</Link>
</Button>

<DialogTrigger asChild>
  <Link href="/events/456">حدث</Link>
</DialogTrigger>
```

### 8.3 Compound Components

```tsx
// Pattern: Parent + Sub-components
<Select>
  <SelectTrigger>
    <SelectValue placeholder="اختر..." />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>فصول</SelectLabel>
      <SelectItem value="class-1">فصل 1</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectItem value="none">لا شيء</SelectItem>
  </SelectContent>
</Select>
```

---

## 9. Testing Components - اختبار المكونات

### 9.1 Storybook Stories

```tsx
// Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Primitives/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'outline', 'ghost', 'destructive', 'liturgical'] },
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg'] },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { children: 'Button', variant: 'primary' } };
export const Secondary: Story = { args: { children: 'Button', variant: 'secondary' } };
export const Loading: Story = { args: { children: 'Loading...', loading: true } };
export const WithIcon: Story = { args: { children: 'Add', leftIcon: <PlusIcon /> } };
export const RTL: Story = { 
  args: { children: 'زر', variant: 'primary' },
  decorators: [(Story) => <div dir="rtl"><Story /></div>],
};
```

### 9.2 Unit Tests (Vitest + Testing Library)

```tsx
// Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument();
  });

  it('handles click', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it('shows loading state', () => {
    render(<Button loading>Click</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('applies RTL styles', () => {
    render(<div dir="rtl"><Button>زر</Button></div>);
    const button = screen.getByRole('button');
    expect(button).toHaveStyleRule('direction', 'rtl');
  });
});
```

---

## 10. Migration Guide - دليل الترحيل

### 10.1 From shadcn/ui

```tsx
// Before (shadcn/ui)
import { Button } from '@/components/ui/button';
<Button className="bg-blue-600 hover:bg-blue-700">Click</Button>

// After (@church/ui-components)
import { Button } from '@church/ui-components';
<Button variant="primary">Click</Button>
```

### 10.2 From Custom Components

```tsx
// Replace custom components with library equivalents
// Custom MemberTable -> DataTable<Member>
// Custom MemberForm -> FormField + Input + Select + DatePicker
// Custom Modal -> Dialog / AlertDialog / Sheet
// Custom Toast -> useToast()
```

---

## 11. Performance Considerations - اعتبارات الأداء

| التقنية | التنفيذ |
|----------|---------|
| **Tree Shaking** | ESM exports، sideEffects: false |
| **Code Splitting** | Dynamic imports للـ Heavy components |
| **Memoization** | React.memo، useMemo، useCallback |
| **Virtualization** | DataTable مع @tanstack/react-virtual |
| **Lazy Loading** | Suspense للـ Charts، RichTextEditor |
| **Bundle Analysis** | @next/bundle-analyzer في CI |

---

## 12. File Structure - هيكل الملفات

```
packages/ui-components/
├── src/
│   ├── primitives/
│   │   ├── button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.stories.tsx
│   │   │   ├── Button.test.tsx
│   │   │   └── index.ts
│   │   ├── input/
│   │   ├── select/
│   │   ├── checkbox/
│   │   ├── radio/
│   │   ├── switch/
│   │   ├── dialog/
│   │   ├── alert-dialog/
│   │   ├── sheet/
│   │   ├── drawer/
│   │   ├── popover/
│   │   ├── tooltip/
│   │   ├── tabs/
│   │   ├── accordion/
│   │   ├── separator/
│   │   ├── scroll-area/
│   │   ├── avatar/
│   │   ├── badge/
│   │   ├── label/
│   │   ├── skeleton/
│   │   └── index.ts
│   │
│   ├── composite/
│   │   ├── data-table/
│   │   ├── form-field/
│   │   ├── rich-text-editor/
│   │   ├── date-picker/
│   │   ├── file-upload/
│   │   ├── qr-code/
│   │   ├── qr-scanner/
│   │   ├── national-id-input/
│   │   ├── coptic-date-display/
│   │   ├── liturgical-indicator/
│   │   ├── high-contrast-toggle/
│   │   ├── font-scaler/
│   │   ├── kiosk-wrapper/
│   │   ├── broadcast-channel-sync/
│   │   ├── charts/
│   │   └── index.ts
│   │
│   ├── layout/
│   │   ├── app-layout/
│   │   ├── dashboard-layout/
│   │   ├── auth-layout/
│   │   ├── presentation-layout/
│   │   └── index.ts
│   │
│   ├── providers/
│   │   ├── theme-provider/
│   │   ├── rtl-provider/
│   │   ├── toast-provider/
│   │   ├── query-provider/
│   │   ├── liturgical-theme-provider/
│   │   └── index.ts
│   │
│   ├── hooks/
│   │   ├── use-modal.ts
│   │   ├── use-bottom-sheet.ts
│   │   ├── use-toast.ts
│   │   ├── use-debounce.ts
│   │   ├── use-media-query.ts
│   │   ├── use-breakpoint.ts
│   │   ├── use-broadcast-channel.ts
│   │   ├── use-offline-queue.ts
│   │   ├── use-optimistic-update.ts
│   │   └── index.ts
│   │
│   ├── church/
│   │   ├── member-card/
│   │   ├── class-card/
│   │   ├── event-card/
│   │   ├── attendance-kiosk/
│   │   ├── liturgy-slide/
│   │   ├── synaxarion-daily-reading/
│   │   ├── deacons-hero/
│   │   └── index.ts
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   ├── variables.css
│   │   ├── themes/
│   │   ├── typography.css
│   │   ├── spacing.css
│   │   ├── shadows.css
│   │   ├── animations.css
│   │   └── rtl.css
│   │
│   ├── utils/
│   │   ├── cn.ts
│   │   ├── formatters.ts
│   │   ├── validators.ts
│   │   └── constants.ts
│   │
│   └── index.ts
│
├── tailwind.css
├── package.json
├── tsconfig.json
└── .storybook/
```

---

## 13. Implementation Checklist - قائمة التحقق

### Primitives (15 components)
- [ ] Button (6 variants, 4 sizes, loading, icons)
- [ ] Input (label, error, helper, addons, icons)
- [ ] Textarea
- [ ] Select (searchable, multi, grouped, clearable)
- [ ] Checkbox (single, group, indeterminate)
- [ ] Radio Group
- [ ] Switch (with icons)
- [ ] Dialog (sizes, scroll, custom content)
- [ ] AlertDialog (destructive actions)
- [ ] Sheet (responsive: drawer/sheet)
- [ ] Drawer
- [ ] Popover (rich content)
- [ ] Tooltip (delay, side, align)
- [ ] Tabs (horizontal, vertical, keyboard)
- [ ] Accordion
- [ ] Separator
- [ ] ScrollArea
- [ ] Avatar (sizes, shapes, status, fallback)
- [ ] Badge (variants, count, dot)
- [ ] Label
- [ ] Skeleton (compound, table)

### Composite (14 components)
- [ ] DataTable (sort, filter, paginate, select, bulk, virtualize)
- [ ] FormField (vertical/horizontal, label width)
- [ ] RichTextEditor (Tiptap, church extensions)
- [ ] DatePicker (3 calendars, range, coptic display)
- [ ] FileUpload (dropzone, preview, validation)
- [ ] QRCodeDisplay (logo, download, error correction)
- [ ] QRScanner (camera, torch, flip)
- [ ] NationalIDInput (auto-extract, validation)
- [ ] CopticDateDisplay (formats, feast/fast/season)
- [ ] LiturgicalIndicator (4 variants, auto-detect)
- [ ] HighContrastToggle (persist, sizes)
- [ ] FontScaler (range, step, persist)
- [ ] KioskModeWrapper (fullscreen, prevent exit)
- [ ] BroadcastChannelSync (types, handlers)
- [ ] Charts (Line, Bar, Pie, Area wrappers)

### Layout (4 components)
- [ ] AppLayout (header, sidebar, footer, responsive)
- [ ] DashboardLayout (title, tabs, breadcrumbs, stats)
- [ ] AuthLayout (logo, verse, background)
- [ ] PresentationLayout (modes, remote, high contrast)

### Providers (5)
- [ ] ThemeProvider (system, persistence)
- [ ] RTLProvider (locales, persistence)
- [ ] ToastProvider (positions, durations, RTL)
- [ ] QueryProvider (defaults)
- [ ] LiturgicalThemeProvider (seasonal, high contrast, font scale)

### Hooks (10)
- [ ] useModal, useBottomSheet, useToast
- [ ] useDebounce, useMediaQuery, useBreakpoint
- [ ] useBroadcastChannel, useOfflineQueue, useOptimisticUpdate
- [ ] useReducedMotion

### Church-Specific (7)
- [ ] MemberCard (4 variants)
- [ ] ClassCard (3 variants)
- [ ] EventCard (4 variants)
- [ ] AttendanceKioskView
- [ ] LiturgySlide
- [ ] SynaxarionDailyReading
- [ ] DeaconsWebsiteHero

---

*تم إنشاؤه في: 2026-11-27 | Phase 06 - UI/UX & Google Stitch Design*