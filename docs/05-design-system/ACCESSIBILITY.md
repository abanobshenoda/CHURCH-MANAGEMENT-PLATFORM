# Accessibility Standards - معايير إمكانية الوصول

> **المرحلة**: Phase 06 - UI/UX & Google Stitch Design
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **المعيار**: WCAG 2.1 Level AA
> **الأساس**: DESIGN_SYSTEM.md، COMPONENTS.md، RESPONSIVE_DESIGN.md، RTL_LTR.md

---

## 1. Overview - نظرة عامة

نظام **Church Management Platform** يلتزم بـ **WCAG 2.1 Level AA** كحد أدنى، مع السعي لـ **Level AAA** في المكونات الحرجة (خاصة تطبيق الليتورجيا للعرض على البروجيكتور).

### 1.1 Principles - المبادئ الأربعة (POUR)

| المبدأ | الوصف | حالة الامتثال |
|---------|--------|--------------|
| **Perceivable** (مُدرك) | المعلومات ومكونات UI يجب أن تكون قابلة للإدراك | ✅ AA |
| **Operable** (قابل للتشغيل) | مكونات UI والتنقل يجب أن تكون قابلة للتشغيل | ✅ AA |
| **Understandable** (مفهوم) | المعلومات وعملية UI يجب أن تكون مفهومة | ✅ AA |
| **Robust** (قوي) | المحتوى يجب أن يكون قوياً بما يكفي لتفسيره بتقنيات متنوعة | ✅ AA |

---

## 2. Perceivable - القابلية للإدراك

### 2.1 Text Alternatives - بدائل نصية (1.1)

#### 1.1.1 Non-text Content (Level A)
```tsx
// جميع الصور غير الزخرفية يجب أن يكون لها alt text
<img src={member.imageUrl} alt={member.fullName} />
<img src={iconSrc} alt="" role="presentation" /> // زخرفية فقط

// الأيقونات مع نص مرئي: aria-hidden
<Button><Icon aria-hidden="true" /> حفظ</Button>

// الأيقونات وحدها: aria-label
<Button aria-label="حذف العضو"><TrashIcon /></Button>

// الرسوم البيانية: وصف نصي + بيانات بديلة
<Chart 
  aria-label="توزيع الحضور: 85% حاضر، 10% غائب، 5% معذور"
  data={data}
  fallback={<DataTable data={data} />}
/>
```

#### متطلبات:
- [ ] جميع الصور غير الزخرفية لها `alt` meaningful
- [ ] الأيقونات الزخرفية: `alt=""` + `role="presentation"`
- [ ] الأيقونات الوظيفية وحدها: `aria-label`
- [ ] الرسوم البيانية: وصف نصي + `fallback` table
- [ ] ملفات الصوت/فيديو: transcripts + captions

### 2.1.2 Time-based Media (Level A/AA)
```tsx
// فيديو: Captions مطلوبة (AA)
<video controls>
  <track kind="captions" src="captions.ar.vtt" srclang="ar" label="العربية" default />
  <track kind="subtitles" src="subtitles.en.vtt" srclang="en" label="English" />
  <source src="liturgy.mp4" type="video/mp4" />
</video>

// صوت: Transcript مطلوب
<audio controls>
  <source src="hymn.mp3" type="audio/mpeg" />
  <p><a href="hymn-transcript.ar.txt">النص الكامل للترتيل (العربية)</a></p>
</audio>

// Live Audio: Captions حقيقية (AAA - اختياري لكن مستحسن)
// Audio Description: للفيديو التعليمي (AAA)
```

### 2.2 Adaptable - قابل للتكيف (1.3)

#### 1.3.1 Info and Relationships (Level A)
```tsx
// Semantic HTML إلزامي
<header role="banner">...</header>
<nav role="navigation" aria-label="التنقل الرئيسي">...</nav>
<main role="main">...</main>
<aside role="complementary">...</aside>
<footer role="contentinfo">...</footer>

// Headings Hierarchy صحيحة
<h1>عنوان الصفحة</h1>
  <h2>قسم رئيسي</h2>
    <h3>قسم فرعي</h3>
  <h2>قسم آخر</h2>

// Tables مع Headers
<table>
  <caption>قائمة الأعضاء</caption>
  <thead>
    <tr><th scope="col">الاسم</th><th scope="col">الهاتف</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">أحمد محمد</th><td>01012345678</td></tr>
  </tbody>
</table>

// Forms مع Labels صريحة
<label htmlFor="email">البريد الإلكتروني</label>
<input id="email" type="email" aria-describedby="email-help" />
<span id="email-help">سيستخدم لتسجيل الدخول</span>

// Fieldsets للـ Radio/Checkbox Groups
<fieldset>
  <legend>النوع</legend>
  <label><input type="radio" name="gender" value="male" /> ذكر</label>
  <label><input type="radio" name="gender" value="female" /> أنثى</label>
</fieldset>
```

#### 1.3.2 Meaningful Sequence (Level A)
- قراءة المحتوى بالترتيب المنطقي (DOM order = Visual order)
- Flex/Grid `order` property لا يغير المعنى

#### 1.3.3 Sensory Characteristics (Level A)
```tsx
// لا تعتمد على الشكل/اللون/الصوت فقط
// ❌ "اضغط الزر الأخضر"
// ✅ "اضغط زر 'حفظ' (الأخضر، على اليمين)"
// ✅ مع ARIA: <button aria-label="حفظ، الزر الأخضر على اليمين">
```

#### 1.3.4 Orientation (Level AA)
- المحتوى لا يقتصر على اتجاه واحد (Portrait/Landscape)
- استثناء: تطبيقات محددة الاتجاه (مثل عرض الليتورجيا على بروجيكتور)

#### 1.3.5 Identify Input Purpose (Level AA)
```tsx
// Autocomplete attributes للمجالات الشائعة
<input autocomplete="name" />           // الاسم الكامل
<input autocomplete="given-name" />     // الاسم الأول
<input autocomplete="family-name" />    // اسم العائلة
<input autocomplete="email" />          // البريد الإلكتروني
<input autocomplete="tel" />            // الهاتف
<input autocomplete="street-address" /> // العنوان
<input autocomplete="address-line1" />
<input autocomplete="address-line2" />
<input autocomplete="postal-code" />
<input autocomplete="country" />
<input autocomplete="bday" />           // تاريخ الميلاد
<input autocomplete="sex" />            // الجنس
<input autocomplete="organization" />   // المؤسسة
```

#### 1.3.6 Identify Purpose (Level AAA)
- `aria-roledescription`، `aria-describedby` للمكونات المعقدة

### 2.3 Distinguishable - قابل للتمييز (1.4)

#### 1.4.1 Use of Color (Level A)
```tsx
// اللون ليس الوسيلة الوحيدة لنقل المعلومات
// ❌ حقل أحمر فقط للخطأ
// ✅ حقل أحمر + أيقونة تحذير + نص "حقل مطلوب"

// Status Indicators مع أيقونات
<span className="flex items-center gap-2">
  <AlertCircle className="text-error" aria-hidden="true" />
  <span>خطأ في البيانات</span>
</span>

// Charts: Patterns + Colors
<BarChart 
  data={data}
  patterns={['stripe', 'cross', 'dots']} // للطباعة بالأبيض والأسود
/>
```

#### 1.4.2 Audio Control (Level A)
- أي صوت يبدأ تلقائياً > 3 ثواني: آلية لإيقاف/كتم/التحكم في الصوت

#### 1.4.3 Contrast (Minimum) (Level AA)
```css
/* جميع النصوص: 4.5:1 على الأقل */
/* النصوص الكبيرة (18.5px bold أو 24px normal): 3:1 */

/* القياسات الفعلية في Design System: */
--text-primary on --bg-primary: 12.6:1 ✅
--text-secondary on --bg-primary: 7.2:1 ✅
--text-tertiary on --bg-primary: 4.5:1 ✅ (حد أدنى)
--primary on --bg-primary: 4.5:1 ✅
--error on --bg-primary: 4.5:1 ✅

/* High Contrast Mode: 7:1+ (AAA) */
[data-high-contrast="true"] {
  --text-primary: #000000;  /* 21:1 على أبيض */
  --text-primary on --bg-primary: 21:1 ✅
}
```

#### 1.4.4 Resize Text (Level AA)
```css
/* النصوص تدعم Zoom 200% دون فقدان الوظيفة */
/* استخدام rem/em وليس px للنصوص */
html { font-size: 16px; } /* Base */
@media (max-width: 200%) { /* Browser zoom */ }
```

#### 1.4.5 Images of Text (Level AA)
- تجنب صور النص، استخدم نص حقيقي + CSS
- استثناء: Logo، Brand Elements

#### 1.4.10 Reflow (Level AA)
```css
/* محتوى يعاد تدفقه عند 320px width (Mobile) */
@media (max-width: 320px) {
  .container { padding: 12px; }
  .table { display: block; overflow-x: auto; }
}
```

#### 1.4.11 Non-text Contrast (Level AA)
```css
/* UI Components: 3:1 minimum */
/* Focus indicators، borders، icons، states */
--border-primary: 3:1 على bg-primary ✅
--focus-ring: 3px solid (3:1+) ✅
--icon-color: 3:1 ✅
```

#### 1.4.12 Text Spacing (Level AA)
```css
/* المستخدم يستطيع تعديل: */
/* Line height: 1.5x على الأقل */
/* Paragraph spacing: 2x line height */
/* Letter spacing: 0.12x font size */
/* Word spacing: 0.16x font size */

:root {
  --line-height-base: 1.5;
  --line-height-arabic: 1.8;
}

[dir="rtl"] {
  line-height: var(--line-height-arabic);
}
```

#### 1.4.13 Content on Hover/Focus (Level AA)
```tsx
// Tooltips، Menus، Popovers:
// - Dismissible (Escape)
// - Hoverable (يمكن تحريك الماوس عليه)
// - Persistent (يبقى مفتوحاً عند تحريك الماوس إليه)

<Tooltip>
  <TooltipTrigger>...</TooltipTrigger>
  <TooltipContent side="top" dismissOnEscape={true}>
    محتوى التلميح
  </TooltipContent>
</Tooltip>
```

---

## 3. Operable - قابل للتشغيل

### 3.1 Keyboard Accessible - قابل للوصول بالكيبورد (2.1)

#### 2.1.1 Keyboard (Level A)
```tsx
// جميع الوظائف متاحة بالكيبورد
// Tab Order منطقي
// Focus Visible واضح

// Skip Link (أول عنصر في body)
<a href="#main-content" className="skip-link">
  تخطي إلى المحتوى الرئيسي
</a>

// Focus Management في Modals
<Dialog onOpenChange={setOpen}>
  <DialogContent>
    {/* Focus يتحرك لأول عنصر قابل للتركيز */}
    {/* Tab Trap داخل Modal */}
    {/* Escape يغلق Modal */}
  </DialogContent>
</Dialog>

// Custom Components: tabindex + Keyboard Handlers
<div 
  role="button" 
  tabIndex={0}
  onKeyDown={e => e.key === 'Enter' && handleClick()}
  onClick={handleClick}
>
  محتوى
</div>
```

#### 2.1.2 No Keyboard Trap (Level A)
- لا يوجد Keyboard Trap
- Escape يغلق جميع Overlays

#### 2.1.4 Character Key Shortcuts (Level A)
```tsx// اختصارات أحرف مفردة: قابلة للإيقاف/إعادة تعيين
// أو: تحتاج modifier key (Ctrl/Cmd/Alt)

const shortcuts = {
  'n': { action: 'new-member', modifier: 'ctrl' },     // Ctrl+N
  'k': { action: 'search', modifier: 'ctrl' },         // Ctrl+K
  'b': { action: 'black-screen', modifier: 'ctrl' },   // Ctrl+B (Liturgy)
  '/': { action: 'focus-search', modifier: null },     // / فقط (مع تأكيد)
};
```

### 3.2 Enough Time - وقت كافٍ (2.2)

#### 2.2.1 Timing Adjustable (Level A)
```tsx
// Session Timeout: تحذير قبل 2 دقيقة، إمكانية التمديد
// Auto-advance Slides (Liturgy): قابلة للإيقاف/التعديل
// Auto-save: لا يفقد البيانات عند Timeout
```

#### 2.2.2 Pause, Stop, Hide (Level A)
```tsx
// Moving/Blinking/Scrolling > 5s: آلية للإيقاف
// Auto-carousel: Pause على Hover/Focus
// Live Region Updates: قابل للإخفاء
```

### 3.3 Seizures and Physical Reactions (2.3)

#### 2.3.1 Three Flashes (Level A)
- لا وميض > 3 مرات في الثانية
- لا وميض أحمر عالي التشبع

### 3.4 Navigable - قابل للتنقل (2.4)

#### 2.4.1 Bypass Blocks (Level A)
```tsx// Skip Links متعددة
<a href="#main-content" className="skip-link">تخطي إلى المحتوى الرئيسي</a>
<a href="#navigation" className="skip-link">تخطي إلى التنقل</a>
<a href="#search" className="skip-link">تخطي إلى البحث</a>
```

#### 2.4.2 Page Titled (Level A)
```tsx
// كل صفحة: Title فريد ووصفي
<title>الأعضاء - مدرسة الشمامسة - كنيسة مار مرقس</title>
// SPA: تحديث Document Title عند Route Change
```

#### 2.4.3 Focus Order (Level A)
- Focus Order يتبع القراءة المنطقية (RTL: يمين لليسار)

#### 2.4.4 Link Purpose (In Context) (Level A)
```tsx
// روابط واضحة من السياق
// ❌ "اضغط هنا"
// ✅ "عرض تفاصيل العضو أحمد محمد"
// ✅ aria-label إذا السياق غير كافي
<a href="/members/123" aria-label="عرض تفاصيل أحمد محمد علي حسن">
  عرض التفاصيل
</a>
```

#### 2.4.5 Multiple Ways (Level AA)
```tsx
// طرق متعددة للوصول للصفحات:
// - Navigation Menu
// - Search
// - Breadcrumbs
// - Sitemap (صفحة)
// - Related Links
```

#### 2.4.6 Headings and Labels (Level AA)
```tsx
// Headings: واضحة، وصفية
<h2>فلترة الأعضاء</h2>  // ليس "فلاتر"

// Labels: واضحة، مرتبطة بـ Input
<label htmlFor="national-id">الرقم القومي</label>
<input id="national-id" ... />
```

#### 2.4.7 Focus Visible (Level AA)
```css
/* Focus Indicator واضح وثابت */
:focus:not(:focus-visible) { outline: none; }
:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--focus-ring-color, var(--primary-light));
  outline-offset: 2px;
}

/* High Contrast: 3px Solid */
[data-high-contrast="true"] :focus-visible {
  box-shadow: 0 0 0 3px var(--focus-ring-color);
}
```

### 3.5 Input Modalities (2.5)

#### 2.5.1 Pointer Gestures (Level A)
```tsx
// Multi-point/Path-based gestures: بديل بسيط
// Drag & Drop: بديل بالكيبورد (Arrow Keys + Enter/Space)
// Swipe: بديل Buttons (Next/Previous)
```

#### 2.5.2 Pointer Cancellation (Level A)
- Down event لا ينفذ إجراء
- Up event ينفذ مع إمكانية الإلغاء (Drag away)

#### 2.5.3 Label in Name (Level A)
```tsx
// Accessible Name يحتوي على Visual Label
<button aria-label="حذف العضو أحمد محمد">حذف</button>
// Visual: "حذف" | Accessible: "حذف العضو أحمد محمد"
```

#### 2.5.4 Motion Actuation (Level A)
```tsx
// Motion-based: بديل بالواجهة
// Shake to Undo: زر Undo مرئي
// Tilt to Scroll: Scrollbar/Buttons
```

---

## 4. Understandable - مفهوم

### 4.1 Readable - قابل للقراءة (3.1)

#### 3.1.1 Language of Page (Level A)
```html
<html lang="ar" dir="rtl">  <!-- Default -->
<html lang="en" dir="ltr">  <!-- English Pages -->
```

#### 3.1.2 Language of Parts (Level AA)
```tsx
// أجزاء بلغة مختلفة: lang attribute
<p lang="en">Welcome to our church</p>
<span lang="cop">Ⲡⲉⲛⲟⲩϯ</span>
<blockquote lang="ar">النص العربي</blockquote>
```

#### 3.1.3 Unusual Words (Level AAA)
- قاموس/تعريف للمصطلحات الكنسية المتخصصة

#### 3.1.4 Abbreviations (Level AAA)
```tsx
<abbr title="القديس">القدّيس</abbr>
<abbr title="صوم الميلاد">صوم الميلاد</abbr>
```

#### 3.1.5 Reading Level (Level AAA)
- نصوص مبسطة للجمهور العام
- نصوص ليتورجية: النسخة الأصلية + شرح مبسط

#### 3.1.6 Pronunciation (Level AAA)
- نطق الأسماء القبطية/العربية الصعبة

### 4.2 Predictable - متوقع (3.2)

#### 3.2.1 On Focus (Level A)
- Focus لا يغير السياق تلقائياً
- لا Navigation تلقائي على Focus

#### 3.2.2 On Input (Level A)
- تغيير Input لا يغير السياق
- لا Submit تلقائي (إلا إذا Warned)

#### 3.2.3 Consistent Navigation (Level AA)
```tsx
// Navigation ثابت عبر الصفحات
// Same Order، Same Position، Same Labels
```

#### 3.2.4 Consistent Identification (Level AA)
```tsx
// Components ذات نفس الوظيفة: نفس التسمية/الأيقونة
// "حفظ" دائماً = Save Icon + "حفظ"
// "إلغاء" دائماً = X Icon + "إلغاء"
```

#### 3.2.5 Change on Request (Level AAA)
- تغييرات كبيرة: تأكيد المستخدم

### 4.3 Input Assistance - مساعدة الإدخال (3.3)

#### 3.3.1 Error Identification (Level A)
```tsx
// أخطاء: محددة، موصوفة بالنص
// aria-invalid="true" + aria-describedby="error-id"
<input 
  aria-invalid="true" 
  aria-describedby="email-error"
  aria-errormessage="email-error"
/>
<span id="email-error" role="alert">بريد إلكتروني غير صحيح</span>
```

#### 3.3.2 Labels or Instructions (Level A)
```tsx
// Labels/Instructions واضحة
<label htmlFor="password">كلمة المرور</label>
<input 
  id="password" 
  aria-describedby="password-hint"
  type="password"
/>
<span id="password-hint">8 أحرف على الأقل، حرف كبير، رقم</span>
```

#### 3.3.3 Error Suggestion (Level AA)
```tsx
// اقتراح التصحيح
<span role="alert">
  البريد الإلكتروني غير صحيح. 
  <a href="#email" data-focus>مثال: name@church.org</a>
</span>
```

#### 3.3.4 Error Prevention (Level AA)
```tsx
// للإجراءات القانونية/المالية/البيانات:
// - Reversible: يمكن التراجع
// - Checked: يفحص الأخطاء قبل الإرسال
// - Confirmed: تأكيد قبل الإرسال النهائي

<AlertDialog>
  <AlertDialogContent>
    <AlertDialogDescription>
      هل أنت متأكد من حذف 5 أعضاء؟ هذا الإجراء لا يمكن التراجع عنه.
    </AlertDialogDescription>
  </AlertDialogContent>
</AlertDialog>
```

---

## 5. Robust - قوي

### 5.1 Compatible - متوافق (4.1)

#### 4.1.1 Parsing (Level A)
```tsx
// HTML صالح: لا duplicate IDs، لا unclosed tags، proper nesting
// Validated في CI: html-validate، eslint-plugin-jsx-a11y
```

#### 4.1.2 Name, Role, Value (Level A)
```tsx
// Custom Components: ARIA Roles + Properties + States
<div 
  role="listbox" 
  aria-label="اختر الفصل"
  aria-activedescendant="option-3"
>
  <div role="option" id="option-1" aria-selected="false">فصل 1</div>
  <div role="option" id="option-2" aria-selected="false">فصل 2</div>
  <div role="option" id="option-3" aria-selected="true">فصل 3</div>
</div>

// State Changes: معلنة لـ AT
<button aria-pressed="false" aria-expanded="false">Menu</button>
// على الفتح: aria-expanded="true" + aria-controls="menu-content"
```

#### 4.1.3 Status Messages (Level AA)
```tsx
// Status Messages: Live Regions
<div aria-live="polite" aria-atomic="true" className="sr-only">
  {statusMessage}
</div>

// Toast: aria-live="polite"
// Error: aria-live="assertive"
// Loading: aria-live="polite" + aria-busy="true"
```

---

## 6. Church-Specific Accessibility - إمكانية الوصول الخاصة بالكنيسة

### 6.1 Liturgical Presentation (Projector/TV)

| المتطلب | التنفيذ | المستوى |
|----------|---------|---------|
| **High Contrast Forced** | 7:1+ Contrast، Forced ON | AAA |
| **Large Text** | Minimum 24pt على 1080p | AAA |
| **Safe Area** | Content داخل 90% (Overscan Protection) | AA |
| **Voice Announcements** | "Slide 5، Our Father" (اختياري) | AAA |
| **Reduced Motion** | Instant Transitions على Reduced Motion | AA |
| **Keyboard/Remote** | Hardware Remote + Keyboard + Touch | AA |

### 6.2 Coptic/Arabic Text

```css
/* Line Height للعربية */
[dir="rtl"] {
  line-height: 1.8;  /* للحركات */
}

/* Font Size للعربية */
[dir="rtl"] {
  font-size: 1.1em;  /* أكبر قليلاً للوضوح */
}

/* Diacritics Support */
font-family: "Cairo", "Tajawal", "IBM Plex Sans Arabic";
font-feature-settings: "liga" 1, "calt" 1, "kern" 1;
```

### 6.3 Kiosk Mode (Attendance)

| المتطلب | التنفيذ |
|----------|---------|
| **Touch Targets** | Minimum 56px (44px + 12px margin) |
| **High Contrast** | Forced ON |
| **Voice Feedback** | "تم تسجيل حضور أحمد محمد" (اختياري) |
| **Timeout** | لا Timeout، أو Warning واضح |
| **Error Recovery** | سهولة التصحيح (Undo Button واضح) |

### 6.4 Forms مع بيانات حساسة

```tsx
// National ID: Masked Input + Validation
<Input 
  type="password"  // أو custom masking
  autocomplete="off"
  aria-describedby="national-id-help"
/>

// Password: Strength Meter + Show/Hide
<Input 
  type={showPassword ? 'text' : 'password'}
  aria-describedby="password-strength"
/>
<div id="password-strength" aria-live="polite">
  قوة كلمة المرور: <span className="text-success">قوية</span>
</div>
```

---

## 7. Testing Strategy - استراتيجية الاختبار

### 7.1 Automated Testing

```bash
# Tools:
# - axe-core (Unit/Integration Tests)
# - eslint-plugin-jsx-a11y (Linting)
# - lighthouse-ci (CI/CD)
# - pa11y (Regression)

# CI Pipeline:
- lint:a11y (eslint)
- test:a11y (axe-core in component tests)
- lighthouse:ci (Performance + A11y > 90)
```

```typescript
// Component Test مع axe
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';

test('Button has no accessibility violations', async () => {
  const { container } = render(<Button>حفظ</Button>);
  const results = await axe(container);
  expect(results.violations).toHaveLength(0);
});
```

### 7.2 Manual Testing Checklist

| الأداة/الطريقة | ما يختبر | التكرار |
|--------------|----------|---------|
| **NVDA + Firefox** | Screen Reader (Windows) | كل Sprint |
| **VoiceOver + Safari** | Screen Reader (Mac/iOS) | كل Sprint |
| **TalkBack + Chrome** | Screen Reader (Android) | كل Release |
| **Keyboard Only** | Navigation، Focus، Forms | كل Feature |
| **Zoom 200%** | Reflow، Text Resize | كل Release |
| **High Contrast Mode** | Windows/Mac High Contrast | كل Release |
| **Color Blindness Simulator** | Protanopia، Deuteranopia، Tritanopia | كل Design Review |
| **Mobile Testing** | Touch Targets، Gestures، Orientation | كل Feature |

### 7.3 Accessibility Audit Report Template

```markdown
# Accessibility Audit Report - [Component/Page]

## Summary
- **Date**: 2026-11-27
- **Auditor**: [Name]
- **Scope**: [Component/Page]
- **WCAG Version**: 2.1 Level AA

## Results
| Criterion | Status | Notes |
|-----------|--------|-------|
| 1.1.1 Non-text Content | ✅ Pass | All images have alt |
| 1.3.1 Info & Relationships | ✅ Pass | Semantic HTML |
| 1.4.3 Contrast | ✅ Pass | 4.5:1 minimum |
| 2.1.1 Keyboard | ✅ Pass | All functions |
| 2.4.7 Focus Visible | ✅ Pass | 3px ring |
| 3.3.2 Labels | ✅ Pass | All inputs labeled |
| 4.1.2 Name/Role/Value | ✅ Pass | ARIA on custom |

## Issues Found
| Issue | Criterion | Severity | Fix |
|-------|-----------|----------|-----|
| [None] | - | - | - |

## Recommendations
- [ ] Test with NVDA
- [ ] Test with VoiceOver
- [ ] Mobile touch targets ≥ 44px
```

---

## 8. Implementation Checklist - قائمة التحقق من التنفيذ

### Design System Level
- [ ] Color Contrast ratios موثقة ومختبرة
- [ ] Focus Indicators موحدة (3px ring)
- [ ] Skip Links في Layout
- [ ] Semantic HTML Tokens
- [ ] ARIA Patterns موثقة لكل Component
- [ ] Reduced Motion支持
- [ ] High Contrast Mode كامل

### Component Level
- [ ] كل Primitive: ARIA Attributes صحيحة
- [ ] كل Composite: Keyboard Navigation كامل
- [ ] Forms: Labels، Errors، Instructions، aria-describedby
- [ ] Modals/Sheets: Focus Trap، Escape Close، Focus Restoration
- [ ] Tables: Headers، Scope، Caption، Keyboard Nav
- [ ] Charts: Text Alternatives، Data Tables Fallback
- [ ] Icons: Decorative vs Functional، RTL Flip

### Page Level
- [ ] Page Title فريد
- [ ] Heading Hierarchy صحيحة
- [ ] Landmarks (Header، Nav، Main، Aside، Footer)
- [ ] Skip Links تعمل
- [ ] Language Attributes صحيحة
- [ ] Focus Order منطقي

### Testing
- [ ] Automated Axe Tests في CI
- [ ] Manual Testing مع NVDA/VoiceOver
- [ ] Keyboard Only Testing
- [ ] Zoom 200% Testing
- [ ] High Contrast Testing
- [ ] Mobile Touch Targets ≥ 44px (56px Kiosk)

### Documentation
- [ ] Accessibility Conformance Statement
- [ ] Component A11y Props موثقة
- [ ] Known Limitations موثقة
- [ ] User Guide for AT Users

---

## 9. Conformance Statement - بيان المطابقة

> **Church Management Platform Accessibility Conformance Statement**
> 
> **Version**: 1.0
> **Date**: 2026-11-27
> **WCAG Version**: 2.1 Level AA
> **Platform**: Web (Next.js + React)
> 
> **Conformance Level**: AA (مع مكونات AAA محددة)
> 
> **Supported Environments**:
> - Chrome 120+، Firefox 120+، Safari 17+، Edge 120+
> - iOS 17+ Safari، Android 14+ Chrome
> - Screen Readers: NVDA 2023+، JAWS 2023+، VoiceOver، TalkBack
> - Zoom: Up to 200% (400% مع Horizontal Scroll)
> - High Contrast: Windows High Contrast، macOS Increase Contrast
> 
> **Known Limitations**:
> - Liturgical Presentation Projector Mode: Requires manual High Contrast enable
> - Complex DataTables: Horizontal Scroll on Mobile < 768px
> - Rich Text Editor: Some toolbar buttons lack shortcuts
> - Coptic Text Rendering: Depends on system fonts
> 
> **Contact**: accessibility@church-management.platform

---

## 10. Resources - موارد مفيدة

| المورد | الرابط |
|----------|--------|
| WCAG 2.1 Guidelines | https://www.w3.org/WAI/WCAG21/quickref/ |
| ARIA Authoring Practices | https://www.w3.org/WAI/ARIA/apg/ |
| axe-core | https://github.com/dequelabs/axe-core |
| eslint-plugin-jsx-a11y | https://github.com/jsx-eslint/eslint-plugin-jsx-a11y |
| WebAIM Checklist | https://webaim.org/standards/wcag/checklist |
| Color Contrast Analyzer | https://www.tpgi.com/color-contrast-checker/ |
| NVDA Screen Reader | https://www.nvaccess.org/download/ |
| VoiceOver Guide | https://support.apple.com/guide/voiceover/welcome/mac |

---

*تم إنشاؤه في: 2026-11-27 | Phase 06 - UI/UX & Google Stitch Design*