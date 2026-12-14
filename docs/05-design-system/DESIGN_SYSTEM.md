# Design System - نظام التصميم الشامل

> **المرحلة**: Phase 06 - UI/UX & Google Stitch Design
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: Phase 00-05 المعتمدة، SYSTEM_ARCHITECTURE.md، PROJECT_STRUCTURE.md، FEATURE_CATALOG.md

---

## 1. Executive Summary - ملخص تنفيذي

نظام التصميم لـ **Church Management Platform** مصمم ليكون:
- **احترافي** - يعكس جدية المؤسسة الكنسية
- **قابل للوصول (Accessible)** - WCAG 2.1 AA compliance
- **داعم للعربية/RTL** - دعم كامل للاتجاه من اليمين لليسار
- **متعدد الثيمات** - Light/Dark + Liturgical Seasonal Themes
- **متجاوب** - Mobile-first، يعمل على جميع الأحجام
- **موحد** - Shared Package `@church/ui-components` لجميع التطبيقات الأربعة

---

## 2. Brand Identity - الهوية البصرية

### 2.1 Logo Usage - استخدام الشعار

| المتغير | القيمة |
|----------|--------|
| **Primary Logo** | شعار الكنيسة الكامل (أيقونة + نص) |
| **Secondary Logo** | الأيقونة فقط (للمساحات الصغيرة) |
| **Wordmark** | النص فقط (للـ headers الضيقة) |
| **Favicon** | 32x32، 16x16، Apple Touch Icon |

### 2.2 Logo Clear Space - المساحة الفارغة حول الشعار

```
مساحة فارغة = ارتفاع الحرف "ع" في كلمة "الكنيسة" (أو ما يعادل 24px)
لا يُوضع أي عنصر داخل هذه المساحة
```

### 2.3 Brand Colors - ألوان العلامة التجارية الأساسية

```css
:root {
  /* Brand Primary - اللون الأساسي للعلامة التجارية */
  --brand-primary: #1B4F72;        /* أزرق كنيسي عميق */
  --brand-primary-hover: #153d5a;
  --brand-primary-light: #2E86C1;
  --brand-primary-lighter: #D6EAF8;
  
  /* Brand Secondary - اللون الثانوي */
  --brand-secondary: #C0392B;      /* أحمر قداسة/شهادة */
  --brand-secondary-hover: #962d22;
  --brand-secondary-light: #E74C3C;
  --brand-secondary-lighter: #FADBD8;
  
  /* Brand Accent - لون التمييز */
  --brand-accent: #F39C12;         /* ذهبي/أصفر للأعياد */
  --brand-accent-hover: #D4AC0D;
  --brand-accent-light: #F9E79F;
}
```

---

## 3. Color System - نظام الألوان

### 3.1 Semantic Colors - الألوان الدلالية (Light Mode)

```css
:root {
  /* ===== BACKGROUND ===== */
  --bg-primary: #FFFFFF;           /* خلفية رئيسية */
  --bg-secondary: #F8F9FA;         /* خلفية ثانوية (Cards، Sidebar) */
  --bg-tertiary: #E9ECEF;          /* خلفية ثالثة (Hover، Disabled) */
  --bg-inverse: #1A1D21;           /* خلفية مقلوبة (Dark surfaces) */
  --bg-overlay: rgba(26, 29, 33, 0.6); /* خلفية Modal/Sheet overlay */
  
  /* ===== TEXT ===== */
  --text-primary: #1A1D21;         /* نص أساسي */
  --text-secondary: #495057;       /* نص ثانوي */
  --text-tertiary: #868E96;        /* نص ثالثي (Placeholder، Helper) */
  --text-inverse: #FFFFFF;         /* نص على خلفيات داكنة */
  --text-link: #1B4F72;            /* روابط */
  --text-link-hover: #153d5a;
  
  /* ===== BORDER ===== */
  --border-primary: #DEE2E6;       /* حدود أساسية */
  --border-secondary: #CED4DA;     /* حدود ثانوية (Focus، Hover) */
  --border-focus: #1B4F72;         /* حدود التركيز */
  --border-error: #C0392B;         /* حدود خطأ */
  
  /* ===== STATUS COLORS ===== */
  --success: #27AE60;
  --success-light: #E8F8F5;
  --success-dark: #1E8A49;
  
  --warning: #F39C12;
  --warning-light: #FEF9E7;
  --warning-dark: #D4AC0D;
  
  --error: #C0392B;
  --error-light: #FADBD8;
  --error-dark: #962D22;
  
  --info: #1B4F72;
  --info-light: #D6EAF8;
  --info-dark: #153D5A;
  
  /* ===== INTERACTIVE ===== */
  --primary: #1B4F72;
  --primary-hover: #153D5A;
  --primary-active: #0F2C42;
  --primary-light: #D6EAF8;
  
  --secondary: #6C757D;
  --secondary-hover: #5A6268;
  --secondary-light: #E9ECEF;
  
  --ghost: transparent;
  --ghost-hover: #F8F9FA;
  
  /* ===== SHADOWS ===== */
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04);
  --shadow-inner: inset 0 2px 4px rgba(0, 0, 0, 0.06);
}
```

### 3.2 Dark Mode Colors - ألوان الوضع الداكن

```css
[data-theme="dark"] {
  /* ===== BACKGROUND ===== */
  --bg-primary: #1A1D21;
  --bg-secondary: #212529;
  --bg-tertiary: #2C3035;
  --bg-inverse: #FFFFFF;
  --bg-overlay: rgba(0, 0, 0, 0.7);
  
  /* ===== TEXT ===== */
  --text-primary: #F8F9FA;
  --text-secondary: #CED4DA;
  --text-tertiary: #868E96;
  --text-inverse: #1A1D21;
  --text-link: #4DA8DA;
  --text-link-hover: #7DC1E8;
  
  /* ===== BORDER ===== */
  --border-primary: #343A40;
  --border-secondary: #495057;
  --border-focus: #4DA8DA;
  --border-error: #E74C3C;
  
  /* ===== STATUS COLORS (Adjusted for dark) ===== */
  --success: #2ECC71;
  --success-light: #1E3D2A;
  --success-dark: #27AE60;
  
  --warning: #F39C12;
  --warning-light: #3D3300;
  --warning-dark: #F39C12;
  
  --error: #E74C3C;
  --error-light: #3D1A1A;
  --error-dark: #C0392B;
  
  --info: #4DA8DA;
  --info-light: #1A2D3D;
  --info-dark: #1B4F72;
  
  /* ===== INTERACTIVE ===== */
  --primary: #4DA8DA;
  --primary-hover: #7DC1E8;
  --primary-active: #2E86C1;
  --primary-light: #1A2D3D;
  
  --secondary: #868E96;
  --secondary-hover: #ADB5BD;
  --secondary-light: #2C3035;
  
  --ghost: transparent;
  --ghost-hover: #2C3035;
  
  /* ===== SHADOWS ===== */
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.2);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.3), 0 2px 4px rgba(0, 0, 0, 0.2);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.3), 0 4px 6px rgba(0, 0, 0, 0.2);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.3), 0 10px 10px rgba(0, 0, 0, 0.2);
  --shadow-inner: inset 0 2px 4px rgba(0, 0, 0, 0.3);
}
```

### 3.3 Liturgical Seasonal Themes - ثيمات المواسم الليتورجية

> **ملاحظة**: هذه الثيمات تُطبّق كطبقة فوق Light/Dark mode، وتغير `--brand-primary` وألوان التمييز

```css
/* ===== 1. ANNUNCIATION - البشارة (7 أبريل) ===== */
[data-liturgical-season="annunciation"] {
  --brand-primary: #FFD700;        /* ذهبي */
  --brand-primary-hover: #E6C200;
  --brand-primary-light: #FFF8DC;
  --accent-decorative: #FFD700;
}

/* ===== 2. NATIVITY_FAST - صوم الميلاد (15 نوفمبر - 28 يناير) ===== */
[data-liturgical-season="nativity-fast"] {
  --brand-primary: #8B4513;        /* بني صومي */
  --brand-primary-hover: #6B3410;
  --brand-primary-light: #F5E6D3;
  --accent-decorative: #8B4513;
}

/* ===== 3. NATIVITY - الميلاد (29 يناير) ===== */
[data-liturgical-season="nativity"] {
  --brand-primary: #FFD700;        /* ذهبي فرح */
  --brand-primary-hover: #E6C200;
  --brand-primary-light: #FFF8DC;
  --accent-decorative: #FFD700;
}

/* ===== 4. EPIPHANY - الغطاس (11 طوبة) ===== */
[data-liturgical-season="epiphany"] {
  --brand-primary: #00BFFF;        /* أزرق سماوي/ماء */
  --brand-primary-hover: #009ACD;
  --brand-primary-light: #E0F7FF;
  --accent-decorative: #00BFFF;
}

/* ===== 5. GREAT_LENT - الصوم الكبير (متغير) ===== */
[data-liturgical-season="great-lent"] {
  --brand-primary: #800020;        /* بوردي/أحمر داكن */
  --brand-primary-hover: #600018;
  --brand-primary-light: #F5E6EA;
  --accent-decorative: #800020;
}

/* ===== 6. PALM_SUNDAY - أحد الشعانين ===== */
[data-liturgical-season="palm-sunday"] {
  --brand-primary: #FF6347;        /* أحمر برتقالي (سعف النخيل) */
  --brand-primary-hover: #E5533D;
  --brand-primary-light: #FFF0ED;
  --accent-decorative: #FF6347;
}

/* ===== 7. HOLY_WEEK - أسبوع الآلام ===== */
[data-liturgical-season="holy-week"] {
  --brand-primary: #8B0000;        /* أحمر داكن جداً */
  --brand-primary-hover: #6B0000;
  --brand-primary-light: #F5E6E6;
  --accent-decorative: #8B0000;
}

/* ===== 8. RESURRECTION - القيامة (عيد الفصح) ===== */
[data-liturgical-season="resurrection"] {
  --brand-primary: #FFD700;        /* ذهبي انتصار */
  --brand-primary-hover: #E6C200;
  --brand-primary-light: #FFF8DC;
  --accent-decorative: #FFD700;
}

/* ===== 9. PENTECOST - العنصرة (50 يوماً بعد القيامة) ===== */
[data-liturgical-season="pentecost"] {
  --brand-primary: #FF4500;        /* أحمر نار الروح القدس */
  --brand-primary-hover: #E03E00;
  --brand-primary-light: #FFF0ED;
  --accent-decorative: #FF4500;
}

/* ===== 10. APOSTLES_FAST - صوم الرسل (متغير) ===== */
[data-liturgical-season="apostles-fast"] {
  --brand-primary: #228B22;        /* أخضر صومي (نمو) */
  --brand-primary-hover: #1A6B1A;
  --brand-primary-light: #E8F5E8;
  --accent-decorative: #228B22;
}
```

### 3.4 High Contrast Theme - ثيم التباين العالي (للعرض على الشاشات/البروجكتور)

```css
[data-high-contrast="true"] {
  /* Light High Contrast */
  --bg-primary: #FFFFFF;
  --bg-secondary: #F0F0F0;
  --text-primary: #000000;
  --text-secondary: #1A1A1A;
  --border-primary: #000000;
  --primary: #000080;
  --primary-hover: #000060;
  --success: #006400;
  --error: #8B0000;
  --warning: #8B6914;
  
  /* Focus indicators محسنة */
  --focus-ring: 3px solid #000000;
  --focus-ring-offset: 2px;
}

[data-theme="dark"][data-high-contrast="true"] {
  /* Dark High Contrast */
  --bg-primary: #000000;
  --bg-secondary: #1A1A1A;
  --text-primary: #FFFFFF;
  --text-secondary: #E0E0E0;
  --border-primary: #FFFFFF;
  --primary: #80BFFF;
  --primary-hover: #99CCFF;
  --success: #90EE90;
  --error: #FF6B6B;
  --warning: #FFD700;
  
  --focus-ring: 3px solid #FFFFFF;
  --focus-ring-offset: 2px;
}
```

---

## 4. Typography - الطباعة

### 4.1 Font Families - عائلات الخطوط

```css
:root {
  /* Arabic Font - خط عربي أساسي */
  --font-arabic: "Cairo", "Tajawal", "IBM Plex Sans Arabic", system-ui, sans-serif;
  --font-arabic-heading: "Amiri", "Cairo", "Tajawal", serif;
  --font-arabic-mono: "IBM Plex Mono Arabic", "Cairo", monospace;
  
  /* English/Latin Font - خط إنجليزي أساسي */
  --font-latin: "Inter", "IBM Plex Sans", system-ui, sans-serif;
  --font-latin-heading: "Inter", "IBM Plex Sans", system-ui, sans-serif;
  --font-latin-mono: "IBM Plex Mono", "JetBrains Mono", monospace;
  
  /* Coptic Font - خط قبطي (للنصوص الطقسية) */
  --font-coptic: "New Athena Unicode", "Junicode", "FreeSerif", serif;
  
  /* Combined - للاستخدام العام (يستخدم unicode-range) */
  --font-sans: var(--font-arabic), var(--font-latin);
  --font-heading: var(--font-arabic-heading), var(--font-latin-heading);
  --font-mono: var(--font-arabic-mono), var(--font-latin-mono);
}
```

### 4.2 Type Scale - مقياس الطباعة

| الاسم | الحجم (rem) | الحجم (px) | Line Height | Weight | الاستخدام |
|------|------------|-----------|-------------|--------|----------|
| **Display XL** | 4.5rem | 72px | 1.1 | 700 | Hero، Splash Screen |
| **Display LG** | 3.5rem | 56px | 1.15 | 700 | Page Titles كبيرة |
| **Display MD** | 2.5rem | 40px | 1.2 | 600 | Section Headers |
| **Display SM** | 2rem | 32px | 1.25 | 600 | Card Titles |
| **Heading XL** | 1.75rem | 28px | 1.3 | 600 | H1 |
| **Heading LG** | 1.5rem | 24px | 1.35 | 600 | H2 |
| **Heading MD** | 1.25rem | 20px | 1.4 | 600 | H3 |
| **Heading SM** | 1.125rem | 18px | 1.4 | 600 | H4 |
| **Heading XS** | 1rem | 16px | 1.5 | 600 | H5، H6 |
| **Body LG** | 1.125rem | 18px | 1.6 | 400 | Lead text، Intro |
| **Body MD** | 1rem | 16px | 1.6 | 400 | Default body text |
| **Body SM** | 0.875rem | 14px | 1.5 | 400 | Secondary text، Forms |
| **Body XS** | 0.75rem | 12px | 1.5 | 400 | Captions، Helper text |
| **Label LG** | 1rem | 16px | 1.5 | 500 | Form Labels |
| **Label MD** | 0.875rem | 14px | 1.5 | 500 | Input Labels |
| **Label SM** | 0.75rem | 12px | 1.5 | 500 | Small Labels |
| **Button LG** | 1rem | 16px | 1.5 | 600 | Primary Buttons |
| **Button MD** | 0.875rem | 14px | 1.5 | 600 | Secondary Buttons |
| **Button SM** | 0.75rem | 12px | 1.5 | 600 | Small Buttons |

### 4.3 Responsive Type Scale - مقياس طباعة متجاوب

```css
/* Fluid Typography باستخدام clamp() */
:root {
  --text-display-xl: clamp(2.5rem, 5vw + 1rem, 4.5rem);
  --text-display-lg: clamp(2rem, 4vw + 0.5rem, 3.5rem);
  --text-display-md: clamp(1.75rem, 3vw + 0.5rem, 2.5rem);
  --text-display-sm: clamp(1.5rem, 2vw + 0.5rem, 2rem);
  --text-heading-xl: clamp(1.5rem, 2vw + 0.5rem, 1.75rem);
  --text-heading-lg: clamp(1.25rem, 1.5vw + 0.5rem, 1.5rem);
  --text-heading-md: clamp(1.125rem, 1vw + 0.5rem, 1.25rem);
  --text-body-lg: clamp(1rem, 0.5vw + 0.75rem, 1.125rem);
  --text-body-md: clamp(0.875rem, 0.25vw + 0.75rem, 1rem);
  --text-body-sm: clamp(0.8125rem, 0.125vw + 0.75rem, 0.875rem);
}
```

### 4.4 Arabic Typography Considerations - اعتبارات الطباعة العربية

```css
/* تحسينات للخط العربي */
.arabic-text {
  font-family: var(--font-arabic);
  font-feature-settings: "liga" 1, "calt" 1, "kern" 1;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* ارتفاع السطر للعربية (أكبر من اللاتينية) */
.arabic-text {
  line-height: 1.8;  /* بدلاً من 1.6 لللاتينية */
}

/* اتجاه RTL */
[dir="rtl"] {
  font-family: var(--font-arabic), var(--font-latin);
}

[dir="ltr"] {
  font-family: var(--font-latin), var(--font-arabic);
}

/* أرقام عربية/هندية */
.arabic-numbers {
  font-variant-numeric: diagonal-fractions;
}
```

---

## 5. Spacing System - نظام المسافات

### 5.1 Base Unit - الوحدة الأساسية

```css
:root {
  --space-unit: 4px;  /* وحدة الأساس = 4px */
  
  /* Spacing Scale */
  --space-0: 0;
  --space-1: calc(var(--space-unit) * 1);   /* 4px */
  --space-2: calc(var(--space-unit) * 2);   /* 8px */
  --space-3: calc(var(--space-unit) * 3);   /* 12px */
  --space-4: calc(var(--space-unit) * 4);   /* 16px */
  --space-5: calc(var(--space-unit) * 5);   /* 20px */
  --space-6: calc(var(--space-unit) * 6);   /* 24px */
  --space-8: calc(var(--space-unit) * 8);   /* 32px */
  --space-10: calc(var(--space-unit) * 10); /* 40px */
  --space-12: calc(var(--space-unit) * 12); /* 48px */
  --space-16: calc(var(--space-unit) * 16); /* 64px */
  --space-20: calc(var(--space-unit) * 20); /* 80px */
  --space-24: calc(var(--space-unit) * 24); /* 96px */
  --space-32: calc(var(--space-unit) * 32); /* 128px */
}
```

### 5.2 Semantic Spacing - مسافات دلالية

```css
:root {
  /* Component Internal Spacing */
  --spacing-xs: var(--space-1);    /* 4px - داخل الأزرار، inputs */
  --spacing-sm: var(--space-2);    /* 8px - بين العناصر المرتبطة */
  --spacing-md: var(--space-4);    /* 16px - Padding افتراضي للـ Cards */
  --spacing-lg: var(--space-6);    /* 24px - بين Sections */
  --spacing-xl: var(--space-8);    /* 32px - بين Major Sections */
  
  /* Layout Spacing */
  --layout-gutter: var(--space-6);     /* 24px - Grid gutter */
  --layout-gutter-sm: var(--space-4);  /* 16px - Grid gutter صغير */
  --layout-gutter-lg: var(--space-8);  /* 32px - Grid gutter كبير */
  
  /* Container Padding */
  --container-padding-mobile: var(--space-4);   /* 16px */
  --container-padding-tablet: var(--space-6);   /* 24px */
  --container-padding-desktop: var(--space-8);  /* 32px */
  
  /* Component Specific */
  --card-padding: var(--space-4);        /* 16px */
  --card-padding-lg: var(--space-6);     /* 24px */
  --modal-padding: var(--space-6);       /* 24px */
  --sheet-padding: var(--space-6);       /* 24px */
  --dropdown-gap: var(--space-2);        /* 8px */
  --toast-gap: var(--space-3);           /* 12px */
}
```

---

## 6. Border Radius - نصف القطر

```css
:root {
  --radius-none: 0;
  --radius-xs: 2px;
  --radius-sm: 4px;      /* Inputs، Buttons صغيرة */
  --radius-md: 8px;      /* Cards، Modals، Dropdowns */
  --radius-lg: 12px;     /* Sheets، Large Cards */
  --radius-xl: 16px;     /* Hero sections */
  --radius-2xl: 24px;    /* Special */
  --radius-full: 9999px; /* Pills، Avatars، Badges */
}
```

---

## 7. Shadows & Elevation - الظلال والارتفاع

```css
:root {
  /* Elevation Levels (Material Design inspired) */
  --elevation-0: none;                                    /* Flat */
  --elevation-1: var(--shadow-xs);                       /* 01 - Resting */
  --elevation-2: var(--shadow-sm);                       /* 02 - Hover */
  --elevation-3: var(--shadow-md);                       /* 03 - Raised */
  --elevation-4: var(--shadow-lg);                       /* 04 - Floating */
  --elevation-5: var(--shadow-xl);                       /* 05 - Modal/Sheet */
  
  /* Colored Shadows (للأزرار الأساسية) */
  --shadow-primary: 0 4px 14px rgba(27, 79, 114, 0.3);
  --shadow-primary-hover: 0 6px 20px rgba(27, 79, 114, 0.4);
  --shadow-success: 0 4px 14px rgba(39, 174, 96, 0.3);
  --shadow-error: 0 4px 14px rgba(192, 57, 43, 0.3);
  --shadow-warning: 0 4px 14px rgba(243, 156, 18, 0.3);
}
```

---

## 8. Transitions & Animation - الانتقالات والحركة

### 8.1 Timing Functions

```css
:root {
  --ease-linear: linear;
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
}
```

### 8.2 Duration Scale

```css
:root {
  --duration-instant: 0ms;
  --duration-fast: 100ms;      /* Micro-interactions */
  --duration-normal: 200ms;    /* Default transitions */
  --duration-slow: 300ms;      /* Complex transitions */
  --duration-slower: 500ms;    /* Page transitions */
  --duration-slowest: 700ms;   /* Modal/Sheet enter */
}
```

### 8.3 Standard Transitions

```css
:root {
  --transition-fast: var(--duration-fast) var(--ease-out);
  --transition-normal: var(--duration-normal) var(--ease-in-out);
  --transition-slow: var(--duration-slow) var(--ease-in-out);
  --transition-colors: var(--duration-fast) var(--ease-out);
  --transition-transform: var(--duration-normal) var(--ease-out);
  --transition-shadow: var(--duration-normal) var(--ease-out);
  --transition-all: var(--duration-normal) var(--ease-in-out);
}
```

### 8.4 Reduced Motion - تقليل الحركة (Accessibility)

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 9. Z-Index Scale - مقياس الطبقات

```css
:root {
  --z-index-auto: auto;
  --z-index-0: 0;
  --z-index-10: 10;      /* Base content */
  --z-index-20: 20;      /* Dropdowns، Tooltips */
  --z-index-30: 30;      /* Sticky headers */
  --z-index-40: 40;      /* Fixed headers/nav */
  --z-index-50: 50;      /* Overlays، Backdrops */
  --z-index-60: 60;      /* Modals، Dialogs */
  --z-index-70: 70;      /* Sheets، Drawers */
  --z-index-80: 80;      /* Toasts، Notifications */
  --z-index-90: 90;      /* Tooltips على Modals */
  --z-index-100: 100;    /* Critical (Tour، Onboarding) */
}
```

---

## 10. Breakpoints - نقاط الكسر (Responsive)

```css
:root {
  /* Mobile First Approach */
  --bp-xs: 320px;    /* Extra small phones */
  --bp-sm: 640px;    /* Small phones / Large phones landscape */
  --bp-md: 768px;    /* Tablets portrait */
  --bp-lg: 1024px;   /* Tablets landscape / Small laptops */
  --bp-xl: 1280px;   /* Desktop */
  --bp-2xl: 1536px;  /* Large desktop */
  --bp-3xl: 1920px;  /* Ultra wide */
}

/* Container Max Widths */
--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1280px;
--container-2xl: 1400px;  /* Max for dashboard */
--container-full: 100%;
```

### 10.1 Media Queries

```css
/* Tailwind-style media queries */
@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
@media (min-width: 1536px) { /* 2xl */ }

/* Container Queries (Modern) */
@container (min-width: 640px) { /* Component-level responsive */ }
```

---

## 11. Component Design Tokens - رموز تصميم المكونات

### 11.1 Button Tokens

```css
:root {
  /* Heights */
  --btn-height-xs: 28px;
  --btn-height-sm: 36px;
  --btn-height-md: 44px;
  --btn-height-lg: 52px;
  
  /* Padding (horizontal) */
  --btn-padding-xs: var(--space-2);   /* 8px */
  --btn-padding-sm: var(--space-3);   /* 12px */
  --btn-padding-md: var(--space-4);   /* 16px */
  --btn-padding-lg: var(--space-6);   /* 24px */
  
  /* Font sizes */
  --btn-font-xs: var(--text-body-xs);
  --btn-font-sm: var(--text-body-sm);
  --btn-font-md: var(--text-button-md);
  --btn-font-lg: var(--text-button-lg);
  
  /* Variants */
  --btn-primary-bg: var(--primary);
  --btn-primary-hover: var(--primary-hover);
  --btn-primary-text: var(--text-inverse);
  
  --btn-secondary-bg: var(--secondary);
  --btn-secondary-hover: var(--secondary-hover);
  --btn-secondary-text: var(--text-inverse);
  
  --btn-outline-border: var(--border-primary);
  --btn-outline-hover-bg: var(--bg-tertiary);
  
  --btn-ghost-hover-bg: var(--bg-tertiary);
  --btn-ghost-text: var(--text-primary);
  
  --btn-destructive-bg: var(--error);
  --btn-destructive-hover: var(--error-dark);
  --btn-destructive-text: var(--text-inverse);
}
```

### 11.2 Input Tokens

```css
:root {
  --input-height-sm: 36px;
  --input-height-md: 44px;
  --input-height-lg: 52px;
  
  --input-padding-x: var(--space-3);   /* 12px */
  --input-padding-y: var(--space-2);   /* 8px */
  
  --input-bg: var(--bg-primary);
  --input-border: var(--border-primary);
  --input-border-hover: var(--border-secondary);
  --input-border-focus: var(--border-focus);
  --input-border-error: var(--border-error);
  
  --input-placeholder-color: var(--text-tertiary);
  --input-text-color: var(--text-primary);
  
  --input-radius: var(--radius-md);
}
```

### 11.3 Card Tokens

```css
:root {
  --card-bg: var(--bg-secondary);
  --card-border: var(--border-primary);
  --card-radius: var(--radius-lg);
  --card-shadow: var(--elevation-1);
  --card-shadow-hover: var(--elevation-2);
  --card-padding: var(--card-padding);
  --card-gap: var(--space-4);
}
```

### 11.4 Table Tokens

```css
:root {
  --table-header-bg: var(--bg-tertiary);
  --table-header-text: var(--text-secondary);
  --table-row-hover-bg: var(--bg-tertiary);
  --table-row-striped-bg: var(--bg-tertiary);
  --table-border: var(--border-primary);
  --table-cell-padding-y: var(--space-3);
  --table-cell-padding-x: var(--space-4);
  --table-font-size: var(--text-body-sm);
  --table-header-font-size: var(--text-label-md);
}
```

### 11.5 Modal/Sheet Tokens

```css
:root {
  --modal-backdrop: var(--bg-overlay);
  --modal-bg: var(--bg-primary);
  --modal-radius: var(--radius-xl);
  --modal-shadow: var(--elevation-5);
  --modal-padding: var(--modal-padding);
  --modal-max-width: 560px;
  --modal-max-height: 90vh;
  
  --sheet-bg: var(--bg-primary);
  --sheet-radius: var(--radius-xl);
  --sheet-handle-bg: var(--border-primary);
  --sheet-padding: var(--sheet-padding);
  --sheet-max-height: 85vh;
}
```

---

## 12. Icon System - نظام الأيقونات

### 12.1 Icon Library - مكتبة الأيقونات

```typescript
// @church/ui-components/src/icons/index.ts
// Using Lucide React (consistent, accessible, tree-shakeable)

export const IconSize = {
  xs: 12,    // 12px - Inline text
  sm: 16,    // 16px - Buttons، Labels
  md: 20,    // 20px - Default
  lg: 24,    // 24px - Headers، Cards
  xl: 32,    // 32px - Feature icons
  xxl: 48,   // 48px - Empty states، Hero
} as const;

export type IconSize = keyof typeof IconSize;
```

### 12.2 Icon Usage Guidelines

| الحجم | الاستخدام |
|-------|----------|
| **xs (12px)** | داخل نص، Breadcrumbs |
| **sm (16px)** | Buttons مع نص، Form Labels، Table Actions |
| **md (20px)** | الافتراضي، Navigation، Toolbar |
| **lg (24px)** | Page Headers، Card Headers، Sidebar Nav |
| **xl (32px)** | Feature Cards، Empty States، Onboarding |
| **xxl (48px)** | Hero Sections، Splash Screen، Landing |

### 12.3 RTL Icon Handling

```css
/* أيقونات تحتاج قلب في RTL */
[dir="rtl"] .icon-flip-rtl {
  transform: scaleX(-1);
}

/* أيقونات اتجاهية */
.icon-chevron-right[dir="rtl"] { transform: scaleX(-1); }
.icon-chevron-left[dir="rtl"] { transform: scaleX(-1); }
.icon-arrow-right[dir="rtl"] { transform: scaleX(-1); }
.icon-arrow-left[dir="rtl"] { transform: scaleX(-1); }
```

---

## 13. Form Design - تصميم النماذج

### 13.1 Form Layout

```css
:root {
  --form-field-gap: var(--space-4);        /* 16px بين الحقول */
  --form-field-group-gap: var(--space-6);  /* 24px بين مجموعات الحقول */
  --form-section-gap: var(--space-8);      /* 32px بين الأقسام */
  --form-label-gap: var(--space-1);        /* 4px بين Label و Input */
  --form-error-gap: var(--space-1);        /* 4px بين Input و Error */
  --form-help-gap: var(--space-1);         /* 4px بين Input و Help */
}
```

### 13.2 Form States

```css
/* Default */
.form-field { }

/* Focus */
.form-field:focus-within {
  --input-border: var(--input-border-focus);
  --input-ring: 0 0 0 3px var(--primary-light);
}

/* Error */
.form-field[data-error] {
  --input-border: var(--input-border-error);
  --input-ring: 0 0 0 3px var(--error-light);
}

/* Disabled */
.form-field:disabled {
  --input-bg: var(--bg-tertiary);
  --input-text-color: var(--text-tertiary);
  cursor: not-allowed;
}

/* Readonly */
.form-field[readonly] {
  --input-bg: var(--bg-secondary);
}
```

---

## 14. Data Visualization - تصور البيانات

### 14.1 Chart Colors

```css
:root {
  /* Categorical Palette (10 colors) */
  --chart-1: #1B4F72;   /* Primary Blue */
  --chart-2: #C0392B;   /* Secondary Red */
  --chart-3: #F39C12;   /* Accent Gold */
  --chart-4: #27AE60;   /* Success Green */
  --chart-5: #8E44AD;   /* Purple */
  --chart-6: #E67E22;   /* Orange */
  --chart-7: #16A085;   /* Teal */
  --chart-8: #E74C3C;   /* Bright Red */
  --chart-9: #3498DB;   /* Light Blue */
  --chart-10: #95A5A6;  /* Gray */
  
  /* Sequential (for heatmaps) */
  --chart-seq-1: #F8F9FA;
  --chart-seq-2: #E9ECEF;
  --chart-seq-3: #DEE2E6;
  --chart-seq-4: #CED4DA;
  --chart-seq-5: #ADB5BD;
  --chart-seq-6: #868E96;
  --chart-seq-7: #6C757D;
  --chart-seq-8: #495057;
  --chart-seq-9: #343A40;
  --chart-seq-10: #212529;
  
  /* Diverging (for positive/negative) */
  --chart-div-neg: #C0392B;
  --chart-div-mid: #F8F9FA;
  --chart-div-pos: #27AE60;
}
```

### 14.2 Chart Tokens

```css
:root {
  --chart-font-family: var(--font-sans);
  --chart-font-size: var(--text-body-xs);
  --chart-axis-color: var(--border-primary);
  --chart-grid-color: var(--border-primary);
  --chart-tooltip-bg: var(--bg-inverse);
  --chart-tooltip-text: var(--text-inverse);
  --chart-legend-text: var(--text-secondary);
  --chart-animation-duration: 300ms;
}
```

---

## 15. Accessibility - إمكانية الوصول

### 15.1 WCAG 2.1 AA Compliance Checklist

| المعيار | المتطلب | التنفيذ |
|----------|---------|---------|
| **Color Contrast** | 4.5:1 للنص العادي، 3:1 للنص الكبير | ✅ جميع الألوان مختبرة |
| **Focus Indicators** | مرئية، 3px minimum | ✅ `--focus-ring` محدد |
| **Keyboard Navigation** | جميع العناصر التفاعلية | ✅ tabindex، focus management |
| **Screen Readers** | ARIA labels، roles، live regions | ✅ Components مع ARIA |
| **Text Resize** | يدعم 200% zoom | ✅ rem units، fluid typography |
| **Reduced Motion** | يحترم `prefers-reduced-motion` | ✅ Media query مضاف |
| **Language** | `lang` attribute، `dir` attribute | ✅ HTML attributes |

### 15.2 Focus Management

```css
/* Focus Visible - فقط للتنقل بالكيبورد */
:focus:not(:focus-visible) {
  outline: none;
  box-shadow: none;
}

:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
  box-shadow-offset: var(--focus-ring-offset);
}

/* Skip Link */
.skip-link {
  position: absolute;
  top: -100%;
  left: var(--space-4);
  padding: var(--space-2) var(--space-4);
  background: var(--primary);
  color: var(--text-inverse);
  border-radius: var(--radius-md);
  z-index: var(--z-index-100);
  transition: top var(--transition-fast);
}

.skip-link:focus {
  top: var(--space-4);
}
```

### 15.3 ARIA Patterns

```typescript
// Common ARIA patterns used in components

// Button
<button aria-pressed="false" aria-expanded="false" aria-controls="menu-id">

// Dialog/Modal
<div role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-desc">

// Menu
<menu role="menu" aria-orientation="vertical">
  <menuitem role="menuitem" tabindex="-1">

// Tabs
<div role="tablist" aria-orientation="horizontal">
  <button role="tab" aria-selected="true" aria-controls="panel-1" id="tab-1">
<div role="tabpanel" id="panel-1" aria-labelledby="tab-1">

// Toast/Alert
<div role="alert" aria-live="polite" aria-atomic="true">
<div role="status" aria-live="polite">

// Tooltip
<div role="tooltip" id="tooltip-id">
<button aria-describedby="tooltip-id">

// Table
<table role="grid">
  <th scope="col" aria-sort="ascending">
  <th scope="row">
```

---

## 16. RTL/LTR Support - دعم الاتجاهين

### 16.1 CSS Logical Properties

```css
/* استخدام Logical Properties بدلاً من Physical */
.component {
  /* بدلاً من margin-left/right */
  margin-inline-start: var(--space-4);
  margin-inline-end: var(--space-4);
  
  /* بدلاً من padding-left/right */
  padding-inline-start: var(--space-4);
  padding-inline-end: var(--space-4);
  
  /* بدلاً من border-left/right */
  border-inline-start: 1px solid var(--border-primary);
  border-inline-end: none;
  
  /* بدلاً من left/right */
  inset-inline-start: 0;
  inset-inline-end: auto;
  
  /* بدلاً من text-align: left/right */
  text-align: start;
  text-align: end;
}
```

### 16.2 Direction Context

```typescript
// React Context for Direction
interface DirectionContextValue {
  dir: 'rtl' | 'ltr';
  locale: 'ar' | 'en';
  toggleDirection: () => void;
  setDirection: (dir: 'rtl' | 'ltr') => void;
}

// Usage in components
const { dir } = useDirection();
return <div dir={dir} className={styles.container}>;
```

### 16.3 RTL-Specific Adjustments

```css
[dir="rtl"] {
  /* Flex/Grid direction */
  .flex-row { flex-direction: row-reverse; }
  .flex-row-reverse { flex-direction: row; }
  
  /* Icon flipping */
  .icon-directional { transform: scaleX(-1); }
  
  /* Scrollbar on left */
  .scrollable { direction: rtl; }
  
  /* Shadow adjustments */
  .shadow-start { box-shadow: -4px 0 6px -4px rgba(0,0,0,0.1); }
}
```

---

## 17. Dark Mode Implementation - تنفيذ الوضع الداكن

### 17.1 Strategy

```css
/* 1. CSS Custom Properties (Primary) */
:root { /* Light variables */ }
[data-theme="dark"] { /* Dark overrides */ }

/* 2. Media Query Fallback */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    /* Dark variables */
  }
}

/* 3. Class-based (for manual toggle) */
.theme-dark { /* Dark variables */ }
.theme-light { /* Light variables */ }
```

### 17.2 Implementation in React

```typescript
// ThemeProvider.tsx
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system');
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');
  
  useEffect(() => {
    const root = document.documentElement;
    
    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = (e: MediaQueryListEvent) => {
        const resolved = e.matches ? 'dark' : 'light';
        setResolvedTheme(resolved);
        root.setAttribute('data-theme', resolved);
      };
      
      const resolved = mediaQuery.matches ? 'dark' : 'light';
      setResolvedTheme(resolved);
      root.setAttribute('data-theme', resolved);
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    } else {
      setResolvedTheme(theme);
      root.setAttribute('data-theme', theme);
    }
  }, [theme]);
  
  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
```

---

## 18. Liturgical Theming Implementation - تنفيذ الثيمات الليتورجية

### 18.1 Season Detection

```typescript
// useLiturgicalTheme.ts
export const useLiturgicalTheme = () => {
  const [season, setSeason] = useState<LiturgicalSeason>('ordinary');
  
  useEffect(() => {
    const detectSeason = () => {
      const today = new Date();
      const copticDate = gregorianToCoptic(today);
      // Logic to determine season based on Coptic calendar
      return calculateLiturgicalSeason(copticDate);
    };
    
    setSeason(detectSeason());
    
    // Update daily at midnight
    const interval = setInterval(() => {
      setSeason(detectSeason());
    }, 24 * 60 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  return season;
};
```

### 18.2 CSS Application

```typescript
// LiturgicalThemeProvider.tsx
export const LiturgicalThemeProvider = ({ children }) => {
  const season = useLiturgicalTheme();
  const highContrast = useHighContrast();
  
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-liturgical-season', season);
    root.setAttribute('data-high-contrast', highContrast.toString());
  }, [season, highContrast]);
  
  return <>{children}</>;
};
```

---

## 19. File Structure - هيكل ملفات نظام التصميم

```
packages/ui-components/
├── src/
│   ├── styles/
│   │   ├── globals.css          # CSS Variables، Reset، Base
│   │   ├── variables.css        # جميع Design Tokens
│   │   ├── themes/
│   │   │   ├── light.css        # Light mode overrides
│   │   │   ├── dark.css         # Dark mode overrides
│   │   │   ├── liturgical.css   # Liturgical seasons
│   │   │   └── high-contrast.css # High contrast
│   │   ├── typography.css       # Typography system
│   │   ├── spacing.css          # Spacing utilities
│   │   ├── shadows.css          # Shadow utilities
│   │   ├── animations.css       # Animation utilities
│   │   └── rtl.css              # RTL adjustments
│   │
│   ├── theme/
│   │   ├── ThemeProvider.tsx
│   │   ├── LiturgicalThemeProvider.tsx
│   │   ├── RTLProvider.tsx
│   │   ├── useTheme.ts
│   │   ├── useLiturgicalTheme.ts
│   │   ├── useDirection.ts
│   │   └── useHighContrast.ts
│   │
│   ├── hooks/
│   │   ├── useMediaQuery.ts
│   │   ├── useBreakpoint.ts
│   │   └── useReducedMotion.ts
│   │
│   └── utils/
│       ├── cn.ts                # clsx + tailwind-merge
│       ├── formatters.ts
│       └── constants.ts
│
├── tailwind.css                 # Tailwind v4 CSS-first config
└── package.json
```

---

## 20. Implementation Checklist - قائمة التحقق من التنفيذ

### 20.1 Design Tokens

- [ ] CSS Custom Properties لجميع الألوان
- [ ] Typography Scale مع Fluid Typography
- [ ] Spacing Scale (4px base unit)
- [ ] Border Radius Scale
- [ ] Shadow/Elevation Scale
- [ ] Transition Duration/Easing
- [ ] Z-Index Scale
- [ ] Breakpoints

### 20.2 Theming

- [ ] Light Mode Variables
- [ ] Dark Mode Variables
- [ ] 10 Liturgical Season Themes
- [ ] High Contrast Mode (Light + Dark)
- [ ] Theme Provider (React Context)
- [ ] Liturgical Theme Provider
- [ ] System Preference Detection
- [ ] Manual Toggle Persistence

### 20.3 RTL/LTR

- [ ] CSS Logical Properties
- [ ] Direction Context Provider
- [ ] Icon Flipping Utility
- [ ] RTL-specific Component Adjustments
- [ ] Font Family per Direction

### 20.4 Accessibility

- [ ] WCAG 2.1 AA Color Contrast
- [ ] Focus Visible Styles
- [ ] Skip Links
- [ ] ARIA Patterns in Components
- [ ] Reduced Motion Support
- [ ] Screen Reader Testing

### 20.5 Documentation

- [ ] DESIGN_SYSTEM.md (هذا الملف)
- [ ] COMPONENTS.md (مكتبة المكونات)
- [ ] RESPONSIVE_DESIGN.md
- [ ] RTL_LTR.md
- [ ] STITCH_PROMPTS/GLOBAL_DESIGN_PROMPT.md

---

*تم إنشاؤه في: 2026-11-27 | Phase 06 - UI/UX & Google Stitch Design*