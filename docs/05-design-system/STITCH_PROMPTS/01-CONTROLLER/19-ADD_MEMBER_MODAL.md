# Stitch Prompt: Controller - Add Member Modal (14-Step Wizard)

## CONTEXT
- **Application**: Controller
- **Screen**: Add Member Modal (إضافة عضو - 14 خطوة في Wizard واحد)
- **Trigger**: Button "إضافة عضو" في Members List أو Dashboard
- **User Role**: Controller، Admin (Permissions: members:create)
- **Parent Screen**: Members List / Dashboard
- **Mode**: Create (جديد) / Edit (تعديل عضو موجود)

## FUNCTIONALITY
- **Primary Purpose**: إنشاء عضو جديد عبر 14 خطوة متسلسلة في Modal واحد
- **Key Actions**: 
  - التنقل بين الخطوات (Next/Back)
  - Validation في كل خطوة
  - Auto-save Draft
  - Skip Optional Steps
  - Review & Confirm في النهاية
- **Data Collected**: 14 قسم تغطي جميع بيانات العضو

## THE 14 STEPS (الخطوات الـ 14)

| # | الخطوة | الحقول | ملاحظات |
|---|---------|---------|---------|
| 1 | **الصورة** | Image Upload (Circle، 128px، Default Male/Female) | Crop، Preview، Remove |
| 2 | **الأسماء** | First، Second، Third، Fourth Name | Required: First، الباقي Optional |
| 3 | **الرقم القومي** | Checkbox "له رقم قومي؟" → إذا نعم: National ID Input (14 digits، Validation، Auto-extract Birthdate/Gender) → إذا لا: Birthdate + Gender Manual | Egyptian National ID Validation |
| 4 | **العنوان** | Tabs: النموذج | الخريطة | City (Auto من National ID أو Asyut Default)، Area (Select من Members)، Street، Property Number، Floor، Apartment، Distinctive Features | Map Tab: Google Map مع Marker |
| 5 | **التواصل** | Mobile (11 digits، Egyptian Validation)، Telephone، Email، Other Phones (Tag Input) | |
| 6 | **الفصول** | MultiSelect Classes (Searchable، Chips) | |
| 7 | **التعليم** | Type، Qualifications، Place، Year (Multi-year مع Add Button) | |
| 8 | **العمل** | Work Type Select، Work Place | |
| 9 | **الأب الروحي + الشموسية** | Father of Confession Select (+ Add New)، Deacon Checkbox → إذا نعم: Rank، Ordination Date، Donating Bishop | |
| 10 | **الحالة الاجتماعية** | Select: Single/Married/Widow/Divorced | |
| 11 | **درجة السلوك** | Number Input (0-100، Default 10) | |
| 12 | **إضافة للعائلة** | Role Selection: Father/Mother/Son/Daughter/Other | |
| 13 | **إذا الأب** | الأبناء يُضافون تلقائياً مع نفس العنوان/التليفون | Auto-fill من الأب |
| 14 | **إضافة عضو للعائلة** | يفتح Modal آخر، عند الإضافة يضاف للعائلة | Recursive Family Addition |

## LAYOUT STRUCTURE
- **Modal Size**: Full Screen على Mobile (Sheet)، xl/Full على Desktop
- **Header**: Stepper Progress Bar (14 Steps)، Title "إضافة عضو جديد"، Close (Alert إذا Unsaved)
- **Content**: Step Content (Scrollable)، Min-h-[500px]
- **Footer**: Sticky، Navigation (Back/Next/Finish)، Save Draft، Progress Indicator

## RESPONSIVE BEHAVIOR
- **Mobile**: Sheet (Bottom، Full Height)، Stepper كأرقام فقط، Swipe بين الخطوات
- **Tablet**: Modal lg، Stepper أفقي قابل للتمرير
- **Desktop**: Modal xl، Stepper أفقي كامل

## RTL/LTR SPECIFICS
- **RTL**: Stepper من يمين لليسار، Navigation Buttons مقلوبة، Form Fields RTL
- **LTR**: معكوس

## THEME VARIATIONS
- Standard Light/Dark/High Contrast
- Liturgical Season: Stepper Accent Color

## ACCESSIBILITY
- Focus Trap
- Keyboard: Tab بين الحقول، Enter = Next، Shift+Tab = Back، Escape = Close (مع Confirm)
- ARIA: `aria-current="step"` على Stepper، `aria-label` على كل Step
- Screen Reader: يعلن Step Number/Name عند التنقل
- Focus Management: أول حقل في كل Step يحصل على Focus

## INTERACTIONS & ANIMATIONS
- Step Transition: Slide Horizontal (Next=Slide Left، Back=Slide Right، 200ms)
- Validation Error: Shake Animation على الحقل (300ms)
- Auto-save Indicator: "Saved" / "Saving..." في Footer
- Stepper: Active Step Highlight، Completed Steps مع Checkmark
- Completion: Confetti/Success Animation عند Finish

---

## STITCH PROMPT FOR GENERATION

```
Create Add Member Modal with 14-Step Wizard for Controller app.

MODAL STRUCTURE:
- Size: Desktop=xl (max-w-4xl)، Mobile=Sheet (Bottom، Full Height)، Max-h-[95vh]
- Header (Sticky Top، bg-secondary، Border-b، p-4، Flex Items-center Justify-between):
  * Left: Stepper Progress (Flex Items-center Gap-1، Overflow-x-auto، pb-2)
    - 14 Steps: كل Step = Circle (w-8 h-8، Rounded-full، Flex Items-center Justify-center)
      * Completed: bg-success، text-inverse، CheckIcon
      * Active: bg-primary، text-inverse، Ring-2 Ring-primary/30، Number
      * Pending: bg-tertiary، text-tertiary، Number
      * Connector Line بين Circles (w-full، h-1، bg-tertiary / bg-success إذا Completed)
      * Mobile: فقط Numbers، لا Labels
    - Step Labels (تحت Circles، Text-xs، Text-tertiary، Truncate)
  * Center: Title "إضافة عضو جديد" / "تعديل بيانات العضو" - Heading-lg
  * Right: Flex Items-center Gap-2
    - Save Draft: Ghost-sm "مسودة" + SaveIcon (إذا Dirty)
    - Close: Ghost، XIcon، على Click → إذا Dirty: AlertDialog "لديك تغييرات غير محفوظة"

- Content Area (Flex-1، Overflow-y-auto، p-6 lg:p-8، Min-h-[500px]):
  * Step Container (AnimatePresence، Slide Animation):
    - كل Step = Component مستقل مع Validation Schema

=== STEP 1: الصورة ===
- Centered Upload Area (Dashed Border، Rounded-2xl، Aspect-square، Max-w-xs، mx-auto، mb-8):
  * إذا لا صورة: Upload Icon (48px، text-tertiary) + "اضغط أو اسحب الصورة هنا" + "أو اختر من الافتراضي"
  * إذا صورة: Preview (Full Area، Object-cover) + Overlay Buttons (Top-right): Remove، Replace
  * Default Options: Flex Gap-4 (Male Icon، Female Icon) → يحدد Default Avatar بناءً على Gender
  * Validation: Required (إذا Create)، Max 5MB، Types: Image/*
  * Next Button: "التالي" (Disabled إذا Required وفارغ)

=== STEP 2: الأسماء ===
- Grid 4 cols (Gap-4):
  * First Name (Required): Label "الاسم الأول*"، Input، Placeholder "أحمد"
  * Second Name: Label "اسم الأب"، Input، Placeholder "محمد"
  * Third Name: Label "اسم الجد"، Input، Placeholder "علي"
  * Fourth Name: Label "اسم العائلة"، Input، Placeholder "حسن"
- Live Preview: "الاسم الكامل: أحمد محمد علي حسن" (Text-primary، Font-medium)
- Validation: First Required، الباقي Optional، Max 100 chars each

=== STEP 3: الرقم القومي ===
- Checkbox: "له رقم قومي مصري؟" (Default: Checked)
- إذا Checked:
  - National ID Input: Label "الرقم القومي*"، Input (14 digits، Mask: 00000000000000، Validation Real-time)
    * Validation: 14 digits، Century (2/3)، Valid Date، Governorate Code (01-35)، Check Digit
    * Auto-extract على Blur/Change: Birthdate → يملأ Step 3 Birthdate، Gender → يملأ Gender
    * Error Display: "رقم قومي غير صحيح" مع Details
  - Birthdate: DatePicker (Read-only إذا Auto-filled، Editable إذا Manual)
  - Gender: Radio Group (Male/Female، Read-only إذا Auto-filled)
- إذا Unchecked:
  - Birthdate: DatePicker (Required)
  - Gender: Radio Group (Required)
- Help Text: "الرقم القومي يستخرج تلقائياً: تاريخ الميلاد، النوع، المحافظة"

=== STEP 4: العنوان (Tabs) ===
- Tabs: النموذج | الخريطة
- Tab 1 - النموذج:
  - Grid 2 cols (Gap-4):
    * City: Select (Auto من National ID Governorate، Default: Asyut)، Required
    * Area: Select (Options من Members في نفس City، Searchable، "أخرى" → Input)
    * Street: Input
    * Property Number: Input
    * Floor: Input
    * Apartment: Input
    * Distinctive Features: Textarea (3 rows، "علامات مميزة: بجانب المسجد، البوابة الزرقاء...")
- Tab 2 - الخريطة:
  - Google Map (Full Width، h-96، Marker قابل للسحب)
  - Lat/Lng Display: Read-only Inputs
  - "استخدام الموقع الحالي" Button (Geolocation API)
  - Sync: تحديث Form Tab عند تحريك Marker

=== STEP 5: التواصل ===
- Grid 2 cols (Gap-4):
  * Mobile: Label "الموبايل*"، Input (Egyptian: 01xxxxxxxxx، 11 digits، Mask، Validation)، Required
  * Telephone: Label "التليفون"، Input
  * Email: Label "البريد الإلكتروني"، Input (Email Validation)
  * Other Phones: Tag Input (Add/Remove، Max 5، كل Tag = Input مع Validation)

=== STEP 6: الفصول ===
- MultiSelect Classes (Searchable، Chips، Categories):
  * Grouped by: Academic Year → Grade Level
  * Selected: Chips مع Remove، Max Height مع Scroll
  * "إنشاء فصل جديد" Link → يفتح AddClassModal صغير، على Save يضاف للقائمة

=== STEP 7: التعليم ===
- Dynamic Rows (Add/Remove، Gap-4):
  * Row: Type (Select: أزهري/عام/فني/جامعي/أخرى)، Qualifications (Input)، Place (Input)، Year (Input/Select)
  * "إضافة سنة دراسية" Button: يضيف Row جديد
  * Validation: Type Required إذا Row موجود

=== STEP 8: العمل ===
- Grid 2 cols:
  * Work Type: Select (موظف/عامل/مهني/تجار/حر/طالب/بدون/أخرى)
  * Work Place: Input

=== STEP 9: الأب الروحي + الشموسية ===
- Grid 2 cols:
  * Father of Confession: Select (Searchable، من Members مع Role=Priest)، "إضافة جديد" يفتح Modal صغير
  * Deacon Checkbox: "شماس؟"
    - إذا Checked: يظهر 3 Fields
      * Rank: Select (أبحيلتس/أغنسطس/إيبودياكون/شماس/قمص/قس/أسقف/مطران/بطريرك)
      * Ordination Date: DatePicker
      * Donating Bishop: Input

=== STEP 10: الحالة الاجتماعية ===
- Radio Group (Vertical، Gap-3):
  * Single (أعزب)
  * Married (متزوج)
  * Widow (أرمل/أرملة)
  * Divorced (مطلق/مطلقة)
- Default: Single

=== STEP 11: درجة السلوك ===
- Number Input: Label "درجة السلوك (0-100)"، Input (Type=number، Min=0، Max=100، Step=1)
- Default: 10
- Slider (اختياري): Range 0-100، Sync مع Input

=== STEP 12: إضافة للعائلة ===
- Radio Group (Vertical، Gap-3، مع Icons):
  * Father (أب) - Icon: UserCheck
  * Mother (أم) - Icon: UserCheck
  * Son (ابن) - Icon: UserMinus
  * Daughter (ابنة) - Icon: UserMinus
  * Other (أخرى) - Icon: Users
- Selection Required

=== STEP 13: إذا الأب (Auto-fill الأبناء) ===
- Conditional: يظهر فقط إذا Step 12 = Father
- Message: "عند إضافة الأب، سيتم إضافة الأبناء تلقائياً مع نفس العنوان والتليفون"
- Preview: List الأبناء الذين سيضافون (من Members مع نفس Father ID أو جدد)
- Toggle: "تطبيق على الأبناء الموجودين" / "فقط للجدد"

=== STEP 14: إضافة عضو للعائلة (Recursive) ===
- Button: "إضافة عضو للعائلة" + PlusIcon
- يفتح FamilyMemberModal (Size: lg):
  * نفس Form مبسط: Name، Relation، Auto-fill Address/Phone من Head
  * على Save: يضاف للعائلة، يغلق Modal، يعود لـ Step 14
  * يمكن تكرار عدة مرات
- Summary Card: يعرض العائلة كاملة (Head + Spouse + Children)

=== FOOTER NAVIGATION (Sticky Bottom، bg-secondary، Border-t، p-4) ===
- Left: Button Ghost "حفظ كمسودة" (إذا Dirty)
- Center: Step Indicator: "الخطوة 3 من 14" (Text-sm، Text-tertiary)
- Right: Flex Gap-3
  * Button Ghost "السابق" (Disabled إذا Step 1)
  * Button Primary "التالي" (Disabled إذا Validation Failed) → "إنهاء" إذا Last Step
  * على Finish: Validation All Steps → إذا أخطاء: Focus أول خطوة بخطأ + Scroll → Toast Error
    - إذا Valid: Submit API → Loading State → Success Toast → Close Modal → Refresh List

VALIDATION & AUTO-SAVE:
- Per-Step Validation: على Blur/Change، Real-time
- Cross-Step Dependencies: National ID → Birthdate/Gender، Father → Auto-fill Children
- Auto-save Draft: كل 30 ثانية أو على Step Change، LocalStorage + Server
- Draft Recovery: عند إعادة فتح Modal → "لديك مسودة محفوظة، استكمال؟"

RESPONSIVE:
- Mobile: Sheet (Bottom، Full Height)، Stepper = Numbers Only، Swipe Left/Right بين الخطوات، Footer Fixed
- Tablet: Modal lg، Stepper Horizontal Scrollable
- Desktop: Modal xl، Stepper Full Visible

RTL/LTR:
- RTL: Stepper Right-to-Left، Form Labels Right، Navigation Buttons Swapped
- LTR: Mirror

THEMES: Standard + Liturgical Season Accent على Stepper Active
ACCESSIBILITY: Focus Trap، Arrow Keys بين Steps (Left/Right)، Escape=Close مع Confirm، Screen Reader anuncia Step Change، Focus أول حقل في كل Step
ANIMATIONS: Step Slide Horizontal (200ms)، Validation Shake (300ms)، Stepper Progress Ring، Confetti على Finish
```

---

## QUALITY CHECKLIST
- [ ] جميع 14 خطوة تعمل مع Validation صحيحة
- [ ] National ID Auto-extract يعمل (Birthdate، Gender، Governorate)
- [ ] Address Tabs (Form/Map) متزامنة
- [ ] Father Selection → Auto-fill Children يعمل
- [ ] Recursive Family Member Addition يعمل
- [ ] Auto-save Draft يعمل ويستعيد
- [ ] Validation Errors تظهر بوضوح مع Focus
- [ ] Step Navigation (Next/Back/Swipe) سلس
- [ ] Mobile Sheet مع Stepper Numbers يعمل
- [ ] RTL/LTR صحيح في Stepper، Forms، Navigation
- [ ] جميع الثيمات تعمل
- [ ] Focus Management، Escape Handling
- [ ] Completion Animation