# Stitch Prompt: Controller - Settings Modals (General، Academic، Notifications، Appearance)

## CONTEXT
- **Application**: Controller
- **Screens**: Settings Modals (4 Tabs مع Modals فرعية)
- **Route**: `/settings`
- **User Role**: Admin، Controller (Permissions: settings:read، settings:update)
- **Parent Screen**: Dashboard → Settings

---

## STITCH PROMPT FOR GENERATION (GENERAL SETTINGS)

```
Create General Settings Tab.

LAYOUT:
- AppLayout + Main
- Header: "الإعدادات العامة" + Subtitle
- Form Sections (Cards، Gap-6، Max-w-3xl mx-auto):

SECTION 1: معلومات الكنيسة
- Fields Grid (2 cols):
  * Name (Required): "كنيسة مار مرقس الرسول"
  * Code (Unique، Required): "ST_MARK_001"
  * Address: Textarea
  * Phone: Input (Egyptian)
  * Email: Input
  * Website: Input (URL)
- Logo Upload:
  * Current Logo Preview (128px)
  * Upload Area: Drag/Drop، Crop (Square)، Preview
  * Remove Button
  * Default: Church Icon

SECTION 2: معلومات التواصل
- Primary Contact: Name، Phone، Email
- Emergency Contact: Name، Phone
- Social Media: Facebook، YouTube، Telegram، Instagram، Twitter (Inputs مع Icon Preview)

SECTION 3: الت lokalization
- Default Language: Select (AR/EN)
- Timezone: Select (Africa/Cairo Default)
- Date Format: Select (DD/MM/YYYY، MM/DD/YYYY، YYYY-MM-DD)
- Number Format: Select (Arabic-Indic / Western)
- First Day of Week: Select (Saturday / Sunday)

SECTION 4: السنة الدراسية الافتراضية
- Default Academic Year: Select (من Years List)
- Default Periods: عدد الأسابيع لكل فترة (Study/Review/Exams/Break)

- Footer (Sticky Bottom): Button Ghost "إلغاء" + Button Primary "حفظ الإعدادات" + Loading

RTL/LTR: RTL Default
THEMES: Standard
ACCESSIBILITY: Form Validation، File Upload ARIA
```

---

## STITCH PROMPT FOR GENERATION (ACADEMIC SETTINGS)

```
Create Academic Settings Tab.

LAYOUT:
- Same Structure، Sections:

SECTION 1: مقياس الدرجات (Grade Scale Builder)
- Table مع Rows قابلة للسحب (Drag Handle):
  * Columns: Grade (A+، A، B+...)، Min %، Max %، Color (Color Picker)، Label (Pass/Fail/Excellent)
  * Add Row Button: يضيف Row جديد في الأسفل
  * Delete Row: Icon Button
  * Validation: No Overlap، Continuous Coverage 0-100
- Presets: Egyptian (50% Pass)، American (60% Pass)، Custom
- "Reset to Default" Button

SECTION 2: حد النجاح
- Global Pass %: Number Input (Default 50، Min 0، Max 100)
- Per-Subject Override Toggle:
  * إذا On: Table مع Subjects + Pass % لكل مادة
  * Add/Remove Rows

SECTION 3: إعدادات السلوك
- Default Behavior Degree: Number Input (Default 10، Min 0، Max 100)
- Min/Max Behavior: Number Inputs
- Behavior Categories (Optional): Rows مع Label + Min/Max

SECTION 4: فترات السنة الدراسية الافتراضية
- Rows: Period Type (Study/Review/Exams/Break/Custom)، Default Weeks، Color
- Drag to Reorder
- Validation: Total Weeks ≤ Academic Year Weeks

SECTION 5: إعدادات الامتحانات
- Default Max Score: 100
- Default Min Score: 50
- Default Weight: 1
- Allow Decimal Scores: Toggle
- Grade Entry Modes: Single/Bulk/Import (Defaults)

- Footer: Save Button

RTL/LTR: RTL Default
THEMES: Standard + Color Pickers للدرجات
ACCESSIBILITY: Drag/Drop Keyboard Alternative، Color Contrast للـ Grade Colors
```

---

## STITCH PROMPT FOR GENERATION (NOTIFICATION SETTINGS)

```
Create Notification Settings Tab.

LAYOUT:
- Sections:

SECTION 1: إعدادات الإيميل (SMTP)
- Card: "إعدادات خادم الإيميل"
- Fields Grid (2 cols):
  * Host: smtp.sendgrid.net
  * Port: 587 (Number)
  * Username: apikey
  * Password: Password Input (Show/Hide)
  * From Name: "إدارة الشمامسة"
  * From Email: noreply@church.org
  * TLS/SSL: Toggle
- Test Button: "إرسال إيميل تجريبي" → Toast Result
- Status: "متصل" / "خطأ" Badge

SECTION 2: إعدادات واتساب (WhatsApp Business API)
- Card: "WhatsApp Business"
- Fields:
  * Phone Number ID: Input
  * Access Token: Password Input
  * Verify Token: Input
  * Template Namespace: Input
  * Default Language: Select (ar/En)
- Template Management Button: "إدارة القوالب" → يفتح Template Manager Modal
- Test Button: "إرسال تجريبي" → Modal مع Phone Input

SECTION 3: إعدادات Push (FCM/OneSignal)
- Provider Select: FCM / OneSignal / Custom
- FCM Fields: Server Key، Sender ID، Project ID
- OneSignal Fields: App ID، REST API Key
- Test Button: "إرسال إشعار تجريبي"

SECTION 4: القنوات الافتراضية لكل وحدة (Channel Matrix)
- Table: Rows = Modules (Members، Classes، Events، Exams، Results، Missing، System، Liturgy، Synaxarion، Deacons، Reports، Settings)
- Columns: In-App، Email، WhatsApp، Push (Checkboxes لكل)
- "Select All" per Column
- Per-Module Override: Toggle → يفتح Row-specific Checkboxes

SECTION 5: ساعات الهدوء (Quiet Hours)
- Toggle: Enable Quiet Hours
- Start Time: TimePicker (Default: 22:00)
- End Time: TimePicker (Default: 08:00)
- Timezone: Display من General Settings
- Exception: "الإشعارات العاجلة (High Priority) تتجاهل Quiet Hours"

SECTION 6: التنبيهات الافتراضية
- Default Channels for New Users: Checkboxes
- Auto-subscribe to: My Classes، My Events، My Missing Tasks، Announcements

- Footer: Save Button

RTL/LTR: RTL Default
THEMES: Standard
ACCESSIBILITY: Password Fields ARIA، Test Buttons Loading States
```

---

## STITCH PROMPT FOR GENERATION (APPEARANCE SETTINGS)

```
Create Appearance Settings Tab.

LAYOUT:
- Sections:

SECTION 1: الثيم (Theme)
- Default Theme: Radio Cards (3 Options):
  * Light: Sun Icon، "فاتح"
  * Dark: Moon Icon، "داكن"
  * System: Monitor Icon، "نظام التشغيل" (Default)
- Allow User Override: Toggle (Default: On)
  * "السماح للمستخدمين بتغيير الثيم شخصياً"

SECTION 2: الثيمات الليتورجية الموسمية (Liturgical Theming)
- Enable Seasonal Themes: Toggle (Default: On)
- "تطبيق ألوان المواسم الليتورجية تلقائياً"
- Custom Colors per Season (Optional، Accordion):
  * لكل Season (10): Color Picker لـ Primary/Accent
  * "Reset to Default" لكل Season
  * Preview: بطاقة صغيرة تظهر الألوان

SECTION 3: مقياس الخط (Font Scaling)
- Enable User Font Scale: Toggle (Default: On)
- Default Scale: Slider (0.875 - 1.5، Step 0.125، Default: 1.0)
- Min/Max Limits: Number Inputs (Default: 0.875 / 1.5)
- Step Size: Select (0.125 / 0.1 / 0.25)
- Preview: نص نموذجي يتغير مع Slider

SECTION 4: التباين العالي (High Contrast)
- Enable for Projector: Toggle (Default: On)
- "تفعيل تلقائي للتباين العالي في تطبيق الليتورجيا"
- Allow User Toggle: Toggle (Default: On)
- High Contrast Mode: Radio (Light Only / Dark Only / Both)

SECTION 5: ألوان مخصصة (Custom Colors - Advanced)
- Color Picker Groups:
  * Brand Primary: Color Picker (Default: #1B4F72)
  * Brand Secondary: Color Picker (Default: #C0392B)
  * Brand Accent: Color Picker (Default: #F39C12)
  * Success/Warning/Error/Info: Color Pickers
- "Reset All to Default" Button
- Live Preview: بطاقات تعرض الألوان الجديدة
- Warning: "تغيير ألوان العلامة التجارية يؤثر على جميع التطبيقات"

SECTION 6: CSS مخصص (Custom CSS - Advanced)
- Textarea (Monospace، Full Width، Min-h-[200px])
- Placeholder: "/* Custom CSS هنا */"
- Hint: "يؤثر على جميع التطبيقات، استخدم بحذر"
- Linting: Basic CSS Validation

- Footer: Save Button

RTL/LTR: RTL Default
THEMES: Live Preview لجميع التغييرات
ACCESSIBILITY: Color Picker ARIA، Slider ARIA، Live Preview للـ Font Scale
```

---

## STITCH PROMPT FOR GENERATION (ADVANCED SETTINGS)

```
Create Advanced Settings Tab.

LAYOUT:
- Sections:

SECTION 1: Feature Flags (الميزات التجريبية)
- Table: Feature، Description، Status (Toggle)، Risk Level (Badge)
- Features: 
  * Multi-screen Sync (Liturgy)
  * Offline Sync (Liturgy)
  * AI Grade Prediction
  * Advanced Analytics
  * Voice Commands (Kiosk)
  * Biometric Auth
- "Enable All" / "Disable All" Buttons

SECTION 2: API Rate Limits
- Table: Endpoint، Requests/Minute، Burst، Status
- Editable: Requests/Minute، Burst (Number Inputs)
- "Reset to Defaults" Button

SECTION 3: جدولة النسخ الاحتياطي (Backup Schedule)
- Cron Expression: Input مع Presets (Daily 2AM، Weekly، Monthly)
- Retention Days: Number Input (Default: 30)
- Storage Location: Select (Local / S3 / MinIO / FTP)
- Include: Database، Media، Settings، Logs (Checkboxes)
- "Run Backup Now" Button → Progress Modal
- Last Backup: Display (Date، Size، Status)

SECTION 4: احتفاظ سجلات التدقيق (Audit Log Retention)
- Retention Days: Number Input (Default: 365)
- Auto-Archive: Toggle + After Days (Default: 90)
- Auto-Delete Archived: Toggle + After Days (Default: 730)
- Manual Actions: "Archive Now"، "Delete Archived"، "Export Archive"
- Stats: Total Logs، Archived، Storage Used

SECTION 5: إعدادات الجلسة (Session Settings)
- Session Timeout: Minutes (Default: 30، Min: 5)
- Remember Me Long: Days (Default: 30)
- Remember Me Short: Days (Default: 1)
- Max Concurrent Sessions: Number (Default: 5، 0 = Unlimited)
- Force Logout on Password Change: Toggle
- Force Logout on Role Change: Toggle

SECTION 6: الصيانة (Maintenance Mode)
- Toggle: Enable Maintenance Mode
- Message: Textarea (يظهر للمستخدمين)
- Allowed IPs: Tag Input (للوصول أثناء الصيانة)
- Allowed Roles: MultiSelect (Admin دائمًا مسموح)
- Scheduled: DateTimePicker (Start/End) للـ Scheduled Maintenance

- Footer: Save Button

RTL/LTR: RTL Default
THEMES: Standard
ACCESSIBILITY: Cron Expression Helper، Toggle ARIA
```

---

## COMPONENTS TO REUSE
- `Card`، `FormField`، `Input`، `Select`، `Toggle`، `ColorPicker`، `Slider`، `RadioGroup`، `Checkbox`، `Button`، `Toast`، `AlertDialog`، `FileUpload`، `CodeEditor` (لـ Custom CSS)، `CronEditor`، `Table`، `Tabs`، `Accordion`

---

## QUALITY CHECKLIST
- [ ] General: جميع الحقول تعمل، Logo Upload مع Crop
- [ ] Academic: Grade Scale Builder Drag/Drop يعمل، Validation صحيح
- [ ] Notifications: SMTP/WhatsApp/Test Buttons تعمل، Matrix صحيح
- [ ] Appearance: جميع Toggles/Sliders/Color Pickers تعمل، Live Preview
- [ ] Advanced: Feature Flags، Rate Limits، Backup، Retention يعملان
- [ ] RTL/LTR صحيح في جميع Forms
- [ ] جميع الثيمات تعمل (Live Preview للـ Appearance)
- [ ] Validation Messages واضحة
- [ ] Focus Management، Accessibility