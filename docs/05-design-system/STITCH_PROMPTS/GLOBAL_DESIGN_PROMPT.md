# Global Design Prompt - برومبت التصميم العالمي لـ Google Stitch

> **المرحلة**: Phase 06 - UI/UX & Google Stitch Design
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الغرض**: برومبت موحد يحدد الهوية البصرية المشتركة لجميع التطبيقات الأربعة
> **الاستخدام**: يُمرر كـ System Prompt أو Context لجميع برومبتات الشاشات الفردية

---

## 1. Project Identity - هوية المشروع

### 1.1 Application Suite
**Church Management Platform** - منصة إدارة كنسية متكاملة تتكون من 4 تطبيقات:
1. **Controller** - نظام إدارة مدرسة الشمامسة (Dashboard، Members، Classes، Exams، Attendance)
2. **Deacons Website** - الموقع العام للشمامسة (CMS، News، Events، Media)
3. **Liturgy Presentation** - عرض الليتورجيا على الشاشات الكبيرة/البروجكتور
4. **Synaxarion Website** - موقع السينكسار (القراءات اليومية، القديسون، الأعياد)

### 1.2 Brand Personality - شخصية العلامة التجارية

| السمة | الوصف | التعبير البصري |
|--------|--------|----------------|
| **روحي/قدسي** | يعكس قدسية المكان والزمان | ألوان ذهبية، أيقونات صليبية، خطوط عربية كوفية |
| **احترافي** | نظام إداري جاد وموثوق | تخطيط نظيف، تباين عالي، خطوط حديثة |
| **تراثي/معاصر** | يجمع بين الأصالة والتقنية | خطوط أميري للعناوين، كايرو للنصوص، ثيمات موسمية |
| **شامل/ميسر** | للجميع: كهنة، شمامسة، أمناء، آباء | RTL أولوية، High Contrast، Font Scaling |
| **هادئ/مركز** | يساعد على التركيز والصلاة | ألوان مريحة، حركة قليلة، White Space كريم |

---

## 2. Global Color Palette - لوحة الألوان العالمية

### 2.1 Brand Colors (ثابتة عبر جميع التطبيقات)

```css
/* Primary Brand - أزرق كنيسي عميق (الثقة، الروحانية، العمق) */
--brand-primary: #1B4F72;        /* Main */
--brand-primary-hover: #153D5A;
--brand-primary-light: #2E86C1;
--brand-primary-lighter: #D6EAF8;
--brand-primary-dark: #0F2C42;

/* Secondary Brand - أحمر الشهادة/المحبة (التضحية، الدم، النار) */
--brand-secondary: #C0392B;      /* Main */
--brand-secondary-hover: #962D22;
--brand-secondary-light: #E74C3C;
--brand-secondary-lighter: #FADBD8;

/* Accent Brand - ذهبي/أصفر المجد/النور (السماء، المَلك، الفرح) */
--brand-accent: #F39C12;         /* Main */
--brand-accent-hover: #D4AC0D;
--brand-accent-light: #F9E79F;
--brand-accent-dark: #B7950B;
```

### 2.2 Semantic System Colors (تتكيف مع Light/Dark)

```css
/* Light Mode (Default) */
:root {
  --bg-primary: #FFFFFF;
  --bg-secondary: #F8F9FA;
  --bg-tertiary: #E9ECEF;
  --bg-overlay: rgba(26, 29, 33, 0.6);
  
  --text-primary: #1A1D21;
  --text-secondary: #495057;
  --text-tertiary: #868E96;
  --text-inverse: #FFFFFF;
  
  --border-primary: #DEE2E6;
  --border-focus: #1B4F72;
  --border-error: #C0392B;
  
  --primary: #1B4F72;
  --primary-hover: #153D5A;
  --success: #27AE60;
  --warning: #F39C12;
  --error: #C0392B;
  --info: #1B4F72;
}

/* Dark Mode */
[data-theme="dark"] {
  --bg-primary: #1A1D21;
  --bg-secondary: #212529;
  --bg-tertiary: #2C3035;
  --bg-overlay: rgba(0, 0, 0, 0.7);
  
  --text-primary: #F8F9FA;
  --text-secondary: #CED4DA;
  --text-tertiary: #868E96;
  --text-inverse: #1A1D21;
  
  --border-primary: #343A40;
  --border-focus: #4DA8DA;
  --border-error: #E74C3C;
  
  --primary: #4DA8DA;
  --primary-hover: #7DC1E8;
  --success: #2ECC71;
  --warning: #F39C12;
  --error: #E74C3C;
  --info: #4DA8DA;
}
```

### 2.3 Liturgical Seasonal Overlay (10 مواسم - تطبق فوق Light/Dark)

```css
/* كل موسم يغير --brand-primary وألوان التمييز */
[data-liturgical-season="nativity"]      { --brand-primary: #FFD700; --accent: #FFD700; }      /* ذهبي فرح */
[data-liturgical-season="epiphany"]      { --brand-primary: #00BFFF; --accent: #00BFFF; }      /* أزرق ماء */
[data-liturgical-season="great-lent"]    { --brand-primary: #800020; --accent: #800020; }      /* بوردي صومي */
[data-liturgical-season="palm-sunday"]   { --brand-primary: #FF6347; --accent: #FF6347; }      /* أحمر سعف */
[data-liturgical-season="holy-week"]     { --brand-primary: #8B0000; --accent: #8B0000; }      /* أحمر داكن */
[data-liturgical-season="resurrection"]  { --brand-primary: #FFD700; --accent: #FFD700; }      /* ذهبي انتصار */
[data-liturgical-season="pentecost"]     { --brand-primary: #FF4500; --accent: #FF4500; }      /* نار أحمر */
[data-liturgical-season="apostles-fast"] { --brand-primary: #228B22; --accent: #228B22; }      /* أخضر نمو */
[data-liturgical-season="annunciation"]  { --brand-primary: #FFD700; --accent: #FFD700; }      /* ذهبي بشارة */
[data-liturgical-season="nativity-fast"] { --brand-primary: #8B4513; --accent: #8B4513; }      /* بني صومي */

/* Ordinary Time (الزمن العادي) - يستخدم Brand Colors الافتراضية */
[data-liturgical-season="ordinary"]      { /* Default brand colors */ }
```

### 2.4 High Contrast Mode (للعرض على البروجيكتور/شاشات الكنيسة)

```css
[data-high-contrast="true"] {
  /* Light High Contrast */
  --bg-primary: #FFFFFF;
  --bg-secondary: #F0F0F0;
  --text-primary: #000000;
  --text-secondary: #1A1A1A;
  --border-primary: #000000;
  --primary: #000080;
  --success: #006400;
  --error: #8B0000;
  --focus-ring: 3px solid #000000;
}

[data-theme="dark"][data-high-contrast="true"] {
  /* Dark High Contrast */
  --bg-primary: #000000;
  --bg-secondary: #1A1A1A;
  --text-primary: #FFFFFF;
  --text-secondary: #E0E0E0;
  --border-primary: #FFFFFF;
  --primary: #80BFFF;
  --success: #90EE90;
  --error: #FF6B6B;
  --focus-ring: 3px solid #FFFFFF;
}
```

---

## 3. Global Typography - الطباعة العالمية

### 3.1 Font Families

```css
/* Arabic (RTL) - Primary */
--font-arabic: "Cairo", "Tajawal", "IBM Plex Sans Arabic", system-ui, sans-serif;
--font-arabic-heading: "Amiri", "Cairo", "Tajawal", serif;  /* خط كوفي/مصحف للعناوين */
--font-arabic-mono: "IBM Plex Mono Arabic", monospace;

/* Latin (LTR) - Secondary */
--font-latin: "Inter", "IBM Plex Sans", system-ui, sans-serif;
--font-latin-heading: "Inter", "IBM Plex Sans", system-ui, sans-serif;
--font-latin-mono: "IBM Plex Mono", "JetBrains Mono", monospace;

/* Coptic (Liturgical Text) */
--font-coptic: "New Athena Unicode", "Junicode", "FreeSerif", serif;

/* Direction-Aware Stacks */
--font-sans-rtl: var(--font-arabic), var(--font-latin);
--font-sans-ltr: var(--font-latin), var(--font-arabic);
--font-heading-rtl: var(--font-arabic-heading), var(--font-latin-heading);
--font-heading-ltr: var(--font-latin-heading), var(--font-arabic-heading);
```

### 3.2 Fluid Type Scale (Clamp-based)

```css
:root {
  /* Display - للعناوين الكبيرة، Hero، Splash */
  --text-display-xl: clamp(2.5rem, 5vw + 1rem, 4.5rem);   /* 40-72px */
  --text-display-lg: clamp(2rem, 4vw + 0.5rem, 3.5rem);   /* 32-56px */
  --text-display-md: clamp(1.75rem, 3vw + 0.5rem, 2.5rem); /* 28-40px */
  --text-display-sm: clamp(1.5rem, 2vw + 0.5rem, 2rem);    /* 24-32px */
  
  /* Headings */
  --text-heading-xl: clamp(1.5rem, 2vw + 0.5rem, 1.75rem);  /* 24-28px */
  --text-heading-lg: clamp(1.25rem, 1.5vw + 0.5rem, 1.5rem); /* 20-24px */
  --text-heading-md: clamp(1.125rem, 1vw + 0.5rem, 1.25rem);  /* 18-20px */
  --text-heading-sm: clamp(1rem, 0.5vw + 0.75rem, 1.125rem);   /* 16-18px */
  
  /* Body */
  --text-body-lg: clamp(1rem, 0.5vw + 0.75rem, 1.125rem);    /* 16-18px */
  --text-body-md: clamp(0.875rem, 0.25vw + 0.75rem, 1rem);   /* 14-16px */
  --text-body-sm: clamp(0.8125rem, 0.125vw + 0.75rem, 0.875rem); /* 13-14px */
  --text-body-xs: clamp(0.75rem, 0.1vw + 0.65rem, 0.8125rem);   /* 12-13px */
  
  /* UI Elements */
  --text-button-lg: 1rem;      /* 16px */
  --text-button-md: 0.875rem;  /* 14px */
  --text-button-sm: 0.75rem;   /* 12px */
  --text-label-lg: 1rem;       /* 16px */
  --text-label-md: 0.875rem;   /* 14px */
  --text-label-sm: 0.75rem;    /* 12px */
}

/* Arabic Line Heights (أكبر للحركات) */
[dir="rtl"] {
  --leading-tight: 1.5;
  --leading-normal: 1.8;
  --leading-relaxed: 2.1;
}

[dir="ltr"] {
  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.75;
}
```

### 3.3 Font Scale User Control (0.875x - 1.5x)

```css
:root {
  --font-scale: 1; /* User controlled via FontScaler component */
}

html {
  font-size: calc(16px * var(--font-scale));
}
```

---

## 4. Global Spacing & Layout - المسافات والتخطيط العالمي

### 4.1 Base Unit System (4px)

```css
:root {
  --space-unit: 4px;
  --space-1: 4px;   --space-2: 8px;   --space-3: 12px;
  --space-4: 16px;  --space-5: 20px;  --space-6: 24px;
  --space-8: 32px;  --space-10: 40px; --space-12: 48px;
  --space-16: 64px; --space-20: 80px; --space-24: 96px;
  --space-32: 128px;
}

/* Semantic Spacing */
--spacing-xs: var(--space-1);    --spacing-sm: var(--space-2);
--spacing-md: var(--space-4);    --spacing-lg: var(--space-6);
--spacing-xl: var(--space-8);

--layout-gutter: var(--space-6);      /* 24px */
--layout-gutter-sm: var(--space-4);   /* 16px */
--layout-gutter-lg: var(--space-8);   /* 32px */

--container-padding: clamp(1rem, 3vw, 2rem);
```

### 4.2 Border Radius Scale

```css
:root {
  --radius-none: 0;
  --radius-xs: 2px;
  --radius-sm: 4px;      /* Buttons، Inputs */
  --radius-md: 8px;      /* Cards، Modals، Dropdowns */
  --radius-lg: 12px;     /* Sheets، Large Cards */
  --radius-xl: 16px;     /* Hero Sections */
  --radius-2xl: 24px;
  --radius-full: 9999px; /* Pills، Avatars، Badges */
}
```

### 4.3 Shadow/Elevation System

```css
:root {
  --elevation-0: none;
  --elevation-1: 0 1px 2px rgba(0,0,0,0.05);
  --elevation-2: 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06);
  --elevation-3: 0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06);
  --elevation-4: 0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05);
  --elevation-5: 0 20px 25px rgba(0,0,0,0.1), 0 10px 10px rgba(0,0,0,0.04);
  
  /* Colored Shadows */
  --shadow-primary: 0 4px 14px rgba(27, 79, 114, 0.3);
  --shadow-success: 0 4px 14px rgba(39, 174, 96, 0.3);
  --shadow-error: 0 4px 14px rgba(192, 57, 43, 0.3);
}
```

### 4.4 Breakpoints

```css
:root {
  --bp-xs: 320px;   --bp-sm: 640px;   --bp-md: 768px;
  --bp-lg: 1024px;  --bp-xl: 1280px;  --bp-2xl: 1536px;
  --bp-3xl: 1920px; --bp-4xl: 2560px;
}
```

### 4.5 Z-Index Scale

```css
:root {
  --z-base: 0;
  --z-dropdown: 20;
  --z-sticky: 30;
  --z-fixed: 40;
  --z-overlay: 50;
  --z-modal: 60;
  --z-sheet: 70;
  --z-toast: 80;
  --z-tooltip: 90;
  --z-critical: 100;
}
```

---

## 5. Component Visual Language - لغة المكونات البصرية

### 5.1 Buttons

```css
/* Base */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  font-weight: 600;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
  cursor: pointer;
  border: none;
  white-space: nowrap;
}

/* Sizes */
.btn-xs { height: 28px; padding: 0 var(--space-2); font-size: var(--text-button-sm); }
.btn-sm { height: 36px; padding: 0 var(--space-3); font-size: var(--text-button-sm); }
.btn-md { height: 44px; padding: 0 var(--space-4); font-size: var(--text-button-md); }
.btn-lg { height: 52px; padding: 0 var(--space-6); font-size: var(--text-button-lg); }

/* Variants */
.btn-primary {
  background: var(--primary);
  color: var(--text-inverse);
  box-shadow: var(--shadow-primary);
}
.btn-primary:hover { background: var(--primary-hover); box-shadow: var(--shadow-primary-hover); }

.btn-secondary {
  background: var(--secondary);
  color: var(--text-inverse);
}
.btn-secondary:hover { background: var(--secondary-hover); }

.btn-outline {
  background: transparent;
  border: 1px solid var(--border-primary);
  color: var(--text-primary);
}
.btn-outline:hover { background: var(--bg-tertiary); border-color: var(--border-secondary); }

.btn-ghost {
  background: transparent;
  color: var(--text-primary);
}
.btn-ghost:hover { background: var(--bg-tertiary); }

.btn-destructive {
  background: var(--error);
  color: var(--text-inverse);
  box-shadow: var(--shadow-error);
}
.btn-destructive:hover { background: var(--error-dark); }

.btn-liturgical {
  background: var(--brand-primary);  /* Seasonal! */
  color: var(--text-inverse);
}
.btn-liturgical:hover { background: var(--brand-primary-hover); }
```

### 5.2 Inputs & Form Fields

```css
.form-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.form-label {
  font-size: var(--text-label-md);
  font-weight: 500;
  color: var(--text-primary);
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input {
  width: 100%;
  height: 44px;
  padding: var(--space-2) var(--space-3);
  padding-inline-start: var(--space-3);
  padding-inline-end: var(--space-10); /* Space for icon */
  font-size: var(--text-body-md);
  font-family: inherit;
  color: var(--text-primary);
  background: var(--bg-primary);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
  direction: var(--dir, rtl);
}

.input:hover { border-color: var(--border-secondary); }
.input:focus { 
  outline: none; 
  border-color: var(--border-focus); 
  box-shadow: 0 0 0 3px var(--primary-light); 
}
.input:disabled { 
  background: var(--bg-tertiary); 
  color: var(--text-tertiary); 
  cursor: not-allowed; 
}
.input-error { border-color: var(--border-error); }
.input-error:focus { box-shadow: 0 0 0 3px var(--error-light); }

.input-icon {
  position: absolute;
  inset-inline-end: var(--space-3);
  color: var(--text-tertiary);
  pointer-events: none;
}
```

### 5.3 Cards

```css
.card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  box-shadow: var(--elevation-1);
  transition: all var(--transition-normal);
  overflow: hidden;
}

.card:hover {
  box-shadow: var(--elevation-2);
  border-color: var(--border-secondary);
}

.card-header { padding: var(--space-4) var(--space-4) 0; }
.card-body { padding: var(--space-4); }
.card-footer { 
  padding: 0 var(--space-4) var(--space-4);
  border-top: 1px solid var(--border-primary);
  background: var(--bg-secondary);
}
```

### 5.4 Tables

```css
.table-container { overflow-x: auto; }

.table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-body-sm);
}

.table th {
  text-align: start;
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-label-md);
  font-weight: 600;
  color: var(--text-secondary);
  background: var(--bg-tertiary);
  border-bottom: 1px solid var(--border-primary);
  white-space: nowrap;
}

.table td {
  padding: var(--space-3) var(--space-4);
  color: var(--text-primary);
  border-bottom: 1px solid var(--border-primary);
  vertical-align: middle;
}

.table tbody tr:hover td { background: var(--bg-tertiary); }
.table tbody tr:last-child td { border-bottom: none; }
```

### 5.5 Modals / Sheets / Dialogs

```css
/* Backdrop */
.modal-backdrop,
.sheet-backdrop {
  background: var(--bg-overlay);
  backdrop-filter: blur(2px);
}

/* Modal */
.modal-content {
  background: var(--bg-primary);
  border-radius: var(--radius-xl);
  box-shadow: var(--elevation-5);
  max-width: 560px;
  width: 90vw;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-header {
  padding: var(--space-6);
  border-bottom: 1px solid var(--border-primary);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.modal-body {
  padding: var(--space-6);
  overflow-y: auto;
  flex: 1;
}

.modal-footer {
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--border-primary);
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
}

/* Sheet (Bottom Sheet Mobile / Side Sheet Desktop) */
.sheet-content {
  background: var(--bg-primary);
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  box-shadow: var(--elevation-5);
  max-height: 85vh;
  display: flex;
  flex-direction: column;
}

@media (min-width: 768px) {
  .sheet-content {
    border-radius: var(--radius-xl);
    max-width: 480px;
    max-height: 90vh;
  }
}
```

### 5.6 Navigation Components

```css
/* Sidebar */
.sidebar {
  width: 280px;
  background: var(--bg-secondary);
  border-inline-end: 1px solid var(--border-primary);
  height: 100vh;
  position: fixed;
  inset-block-start: 0;
  inset-inline-start: 0;
  z-index: var(--z-fixed);
  transition: width var(--transition-normal);
}

.sidebar.collapsed { width: 64px; }

.sidebar-nav { padding: var(--space-4); }
.nav-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  transition: all var(--transition-fast);
  text-decoration: none;
}
.nav-item:hover { background: var(--bg-tertiary); color: var(--text-primary); }
.nav-item.active { background: var(--primary-light); color: var(--primary); }
.nav-item .icon { flex-shrink: 0; width: 20px; height: 20px; }

/* Bottom Navigation (Mobile) */
.bottom-nav {
  display: flex;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-primary);
  padding: var(--space-2) 0;
  z-index: var(--z-fixed);
}
.bottom-nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: var(--space-1);
  color: var(--text-tertiary);
}
.bottom-nav-item.active { color: var(--primary); }
```

### 5.7 Data Display

```css
/* Badge */
.badge {
  display: inline-flex;
  align-items: center;
  padding: 2px var(--space-2);
  font-size: var(--text-body-xs);
  font-weight: 600;
  border-radius: var(--radius-full);
  white-space: nowrap;
}
.badge-default { background: var(--bg-tertiary); color: var(--text-secondary); }
.badge-success { background: var(--success-light); color: var(--success-dark); }
.badge-warning { background: var(--warning-light); color: var(--warning-dark); }
.badge-error { background: var(--error-light); color: var(--error-dark); }
.badge-info { background: var(--info-light); color: var(--info-dark); }
.badge-liturgical { background: var(--brand-primary); color: var(--text-inverse); }

/* Avatar */
.avatar {
  width: 40px; height: 40px;
  border-radius: var(--radius-full);
  overflow: hidden;
  background: var(--bg-tertiary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: var(--text-tertiary);
}
.avatar-sm { width: 32px; height: 32px; font-size: var(--text-body-sm); }
.avatar-lg { width: 48px; height: 48px; font-size: var(--text-heading-md); }
.avatar-xl { width: 64px; height: 64px; font-size: var(--text-heading-lg); }

/* Stat Card */
.stat-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  display: flex;
  align-items: flex-start;
  gap: var(--space-4);
}
.stat-icon {
  width: 48px; height: 48px;
  border-radius: var(--radius-md);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.stat-icon.primary { background: var(--primary-light); color: var(--primary); }
.stat-icon.success { background: var(--success-light); color: var(--success); }
.stat-icon.warning { background: var(--warning-light); color: var(--warning); }
.stat-icon.error { background: var(--error-light); color: var(--error); }
.stat-content { flex: 1; min-width: 0; }
.stat-value { font-size: var(--text-display-sm); font-weight: 700; color: var(--text-primary); line-height: 1.2; }
.stat-label { font-size: var(--text-body-sm); color: var(--text-secondary); margin-top: 2px; }
.stat-trend { font-size: var(--text-body-xs); font-weight: 500; margin-top: var(--space-1); }
.stat-trend.positive { color: var(--success); }
.stat-trend.negative { color: var(--error); }
```

---

## 6. Application-Specific Visual Adaptations

### 6.1 Controller App (School Management)
- **Primary Color**: Brand Primary (#1B4F72) - إداري، موثوق
- **Density**: High (Data-heavy، Tables، Forms)
- **Navigation**: Permanent Sidebar (Desktop)، Collapsible (Tablet)، Sheet (Mobile)
- **Key Components**: DataTable، FormField (14-step Wizard)، DataGrid، Charts

### 6.2 Deacons Website (Public CMS)
- **Primary Color**: Brand Accent (#F39C12) - ترحيبي، دافئ، ذهبي
- **Density**: Low/Medium (Content-focused، Reading experience)
- **Navigation**: Top Bar + Hamburger، Hero Sections
- **Key Components**: RichTextEditor، MediaGrid، Hero، BlogLayout، PageLayout

### 6.3 Liturgy Presentation (Church Displays)
- **Primary Color**: Liturgical Seasonal (Dynamic!) - يتغير مع الموسم
- **High Contrast**: FORCED ON للبروجكتور
- **Font Scale**: 1.5x - 2x (كبير للقراءة من بعيد)
- **Density**: Minimal (Full-screen Slides، لا Chrome)
- **Navigation**: Hidden (Remote Control فقط)
- **Key Components**: LiturgySlide، PresentationLayout، BroadcastChannelSync، KioskWrapper

### 6.4 Synaxarion Website (Daily Readings)
- **Primary Color**: Brand Secondary (#C0392B) - قداسة، شهادة، أحمر
- **Density**: Medium (Calendar + Content)
- **Navigation**: Calendar-centric، Date picker بارز
- **Key Components**: SynaxarionDailyReading، CopticCalendar، SaintProfile، FeastFastDisplay

---

## 7. Motion & Animation - الحركة والانتقالات

### 7.1 Timing & Easing

```css
:root {
  --duration-instant: 0ms;
  --duration-fast: 100ms;       /* Micro-interactions */
  --duration-normal: 200ms;     /* Default */
  --duration-slow: 300ms;       /* Complex */
  --duration-slower: 500ms;     /* Page/Modal enter */
  
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
}

.transition-fast { transition: all var(--duration-fast) var(--ease-out); }
.transition-normal { transition: all var(--duration-normal) var(--ease-in-out); }
.transition-slow { transition: all var(--duration-slow) var(--ease-in-out); }
```

### 7.2 Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### 7.3 Standard Animations

```css
/* Fade */
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes fade-out { from { opacity: 1; } to { opacity: 0; } }

/* Slide */
@keyframes slide-up { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
@keyframes slide-down { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
@keyframes slide-in-start { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
@keyframes slide-in-end { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }

/* Scale */
@keyframes scale-in { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }

/* Application */
.animate-fade-in { animation: fade-in var(--duration-normal) var(--ease-out); }
.animate-slide-up { animation: slide-up var(--duration-normal) var(--ease-out); }
.animate-scale-in { animation: scale-in var(--duration-fast) var(--ease-spring); }

/* Stagger */
.stagger-1 { animation-delay: 50ms; }
.stagger-2 { animation-delay: 100ms; }
.stagger-3 { animation-delay: 150ms; }
.stagger-4 { animation-delay: 200ms; }
```

---

## 8. Accessibility Standards - معايير إمكانية الوصول

### 8.1 WCAG 2.1 AA Compliance

| المعيار | الهدف | التنفيذ |
|----------|-------|---------|
| **Color Contrast** | 4.5:1 (نص عادي)، 3:1 (نص كبير) | ✅ جميع الألوان مختبرة |
| **Focus Visible** | 3px minimum، واضح | ✅ `--focus-ring: 3px solid` |
| **Keyboard Nav** | جميع العناصر التفاعلية | ✅ tabindex، focus management |
| **Screen Readers** | ARIA labels، roles، live regions | ✅ Components مع ARIA |
| **Text Resize** | 200% zoom دون فقدان الوظيفة | ✅ rem units، fluid typography |
| **Reduced Motion** | يحترم `prefers-reduced-motion` | ✅ Media query |
| **Language** | `lang` و `dir` attributes | ✅ HTML + React Context |

### 8.2 Focus Styles

```css
:focus:not(:focus-visible) { outline: none; box-shadow: none; }

:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--focus-ring-color, var(--primary-light));
}

[data-high-contrast="true"] :focus-visible {
  box-shadow: var(--focus-ring);
}
```

### 8.3 Skip Links

```css
.skip-link {
  position: absolute;
  top: -100%;
  inset-inline-start: var(--space-4);
  padding: var(--space-2) var(--space-4);
  background: var(--primary);
  color: var(--text-inverse);
  border-radius: var(--radius-md);
  z-index: var(--z-critical);
  font-weight: 600;
  transition: top var(--transition-fast);
}
.skip-link:focus { top: var(--space-4); }
```

---

## 9. Iconography Style - أسلوب الأيقونات

### 9.1 Icon Library: Lucide React
- **Style**: Outline، 2px stroke، 24x24 viewBox
- **Consistency**: موحدة عبر جميع التطبيقات
- **Tree-shakeable**: استيراد فردي

### 9.2 Icon Sizes

```css
:root {
  --icon-xs: 12px;   /* Inline text */
  --icon-sm: 16px;   /* Buttons، Labels */
  --icon-md: 20px;   /* Default */
  --icon-lg: 24px;   /* Headers، Nav، Cards */
  --icon-xl: 32px;   /* Feature icons */
  --icon-xxl: 48px;  /* Empty states، Hero */
}
```

### 9.3 RTL Icon Handling

```css
[dir="rtl"] .icon-directional {
  transform: scaleX(-1);
}

/* Auto-flip list */
.icon-chevron-right,
.icon-chevron-left,
.icon-arrow-right,
.icon-arrow-left,
.icon-caret-right,
.icon-caret-left,
.icon-navigate-next,
.icon-navigate-before,
.icon-east,
.icon-west,
.icon-rotate-right,
.icon-rotate-left {
  /* هذه تتبدل تلقائياً عبر DirectionalIcon component */
}
```

---

## 10. Data Visualization Style - تصور البيانات

### 10.1 Chart Color Palette

```css
:root {
  /* Categorical (10 colors - colorblind safe) */
  --chart-1: #1B4F72;  --chart-2: #C0392B;  --chart-3: #F39C12;
  --chart-4: #27AE60;  --chart-5: #8E44AD;  --chart-6: #E67E22;
  --chart-7: #16A085;  --chart-8: #E74C3C;  --chart-9: #3498DB;
  --chart-10: #95A5A6;
  
  /* Sequential */
  --chart-seq-1: #F8F9FA; --chart-seq-5: #ADB5BD; --chart-seq-10: #212529;
  
  /* Diverging */
  --chart-div-neg: #C0392B; --chart-div-mid: #F8F9FA; --chart-div-pos: #27AE60;
}
```

### 10.2 Chart Tokens

```css
:root {
  --chart-font-family: var(--font-sans);
  --chart-font-size: var(--text-body-xs);
  --chart-axis-color: var(--border-primary);
  --chart-grid-color: var(--border-primary);
  --chart-tooltip-bg: var(--bg-inverse);
  --chart-tooltip-text: var(--text-inverse);
  --chart-animation-duration: 300ms;
}
```

---

## 11. Global Stitch Prompt Template - قالب البرومبت العالمي

> **استخدم هذا كـ System Prompt أو سياق أولي لكل برومبت شاشة فردي**

---

```
# CHURCH MANAGEMENT PLATFORM - GLOBAL DESIGN SYSTEM CONTEXT

You are designing for a professional Church Management Platform consisting of 4 applications:
1. CONTROLLER - School management (Dashboard, Members, Classes, Exams, Attendance)
2. DEACONS WEBSITE - Public CMS (News, Events, Pages, Media)
3. LITURGY PRESENTATION - Church display/projector (Full-screen slides, High contrast)
4. SYNAXARION WEBSITE - Daily readings, Saints, Feasts, Coptic Calendar

## BRAND IDENTITY
- Spiritual yet professional
- Heritage meets modern technology
- Arabic-first (RTL) with English support
- Liturgical seasonal theming (10 seasons change colors dynamically)
- High contrast mode for church projectors/displays
- Font scaling (0.875x - 1.5x) for accessibility

## COLOR SYSTEM (CSS Variables - DO NOT hardcode hex values)

### Brand Colors (Constant)
--brand-primary: #1B4F72 (Deep ecclesiastical blue)
--brand-secondary: #C0392B (Martyrdom red)  
--brand-accent: #F39C12 (Glory gold)

### Semantic Colors (Adapt to Light/Dark/High-Contrast)
--primary, --success, --warning, --error, --info
--bg-primary, --bg-secondary, --bg-tertiary
--text-primary, --text-secondary, --text-tertiary
--border-primary, --border-focus, --border-error

### Liturgical Seasons (Overlay - changes --brand-primary)
Annunciation: Gold | Nativity: Gold | Epiphany: Sky Blue | Great Lent: Burgundy
Palm Sunday: Palm Red | Holy Week: Deep Red | Resurrection: Gold | Pentecost: Fire Red
Apostles Fast: Green | Nativity Fast: Brown | Ordinary: Default brand

### High Contrast (Forced on Liturgy Presentation)
Light: Black on White | Dark: White on Black | 3px focus rings

## TYPOGRAPHY
- Arabic: Cairo/Tajawal (UI), Amiri (Headings - Kufic/Quranic style)
- Latin: Inter (UI & Headings)
- Coptic: New Athena Unicode (Liturgical text)
- Fluid scale via clamp() - no fixed px for responsive
- Line height: Arabic 1.8, Latin 1.5
- User-controlled font scale (0.875 - 1.5x)

## SPACING & LAYOUT
- 4px base unit (--space-1 through --space-32)
- Fluid spacing with clamp() for section gaps
- Border radius: 4px (sm), 8px (md), 12px (lg), 16px (xl), full (pills)
- Shadows: 5 elevation levels (0-5)
- Breakpoints: 320, 640, 768, 1024, 1280, 1536, 1920, 2560
- Container max-width: 1400px (2xl)

## COMPONENT VISUAL LANGUAGE
- Buttons: 6 variants (primary, secondary, outline, ghost, destructive, liturgical), 4 sizes
- Inputs: 44px height, labeled, error states, icons
- Cards: bg-secondary, border-primary, radius-lg, elevation-1
- Tables: Compact, striped hover, priority columns responsive
- Modals/Sheets: Desktop=Modal (center), Mobile=Sheet (bottom), radius-xl, elevation-5
- Navigation: Sidebar (permanent/collapsible/sheet), Bottom nav (mobile)
- Data display: Badges (6 variants), Avatars (5 sizes), Stat cards

## RTL/LTR SUPPORT
- CSS Logical Properties ONLY (margin-inline-start, padding-inline-end, inset-inline-start, text-align: start/end)
- Directional icons auto-flip (chevron, arrow, navigate, rotate)
- Font stacks per direction
- Numbers always LTR (dir="ltr" on number elements)
- Unicode-bidi: isolate for mixed content

## MOTION
- Durations: 100ms (fast), 200ms (normal), 300ms (slow), 500ms (slower)
- Easing: ease-out (exits), ease-in-out (transitions), spring (delightful)
- Respects prefers-reduced-motion

## ACCESSIBILITY (WCAG 2.1 AA)
- 4.5:1 contrast minimum
- 3px focus rings
- Full keyboard navigation
- ARIA patterns on all interactive components
- Skip links
- Screen reader tested

## APPLICATION-SPECIFIC ADAPTATIONS

### CONTROLLER (School Management)
- Density: High (data tables, complex forms)
- Primary: Brand Primary (#1B4F72)
- Sidebar: Permanent (desktop) → Collapsible (tablet) → Sheet (mobile)
- Key: DataTable, 14-step Wizard, Charts, Bulk Actions

### DEACONS WEBSITE (Public CMS)
- Density: Low/Medium (reading focus)
- Primary: Brand Accent (#F39C12 - Warm gold)
- Layout: Hero + Content, Max-width 800px for reading
- Key: RichTextEditor, MediaGrid, BlogLayout, SEO-friendly

### LITURGY PRESENTATION (Church Display)
- HIGH CONTRAST: FORCED ON
- Font Scale: 1.5x - 2x (LARGE for projector visibility)
- Density: Minimal (Full-screen slides, NO chrome)
- Colors: Liturgical Seasonal (Dynamic per season)
- Navigation: HIDDEN (Remote controlled via mobile web app)
- Multi-screen: BroadcastChannel sync
- Offline: 100% (Service Worker + IndexedDB)
- Key: LiturgySlide, PresentationLayout, KioskWrapper

### SYNAXARION WEBSITE (Daily Readings)
- Density: Medium (Calendar + Content)
- Primary: Brand Secondary (#C0392B - Sacred red)
- Layout: Calendar-centric, Date picker prominent
- Languages: Arabic/English/Coptic per content
- Key: CopticCalendar, DailyReading, SaintProfile, FeastDisplay

## ICONOGRAPHY
- Library: Lucide React (Outline, 2px stroke, 24x24)
- Sizes: 12/16/20/24/32/48px
- Directional icons auto-flip in RTL
- Church-specific: Cross, Church, Bible, Prayer, Candle, Incense, Choir, Priest, Deacon, Saint, Angel, Dove

## CHART COLORS (Colorblind-safe categorical)
#1B4F72, #C0392B, #F39C12, #27AE60, #8E44AD, #E67E22, #16A085, #E74C3C, #3498DB, #95A5A6

---

**REMEMBER**: Every screen design must work in ALL of these contexts:
- Light Mode + Dark Mode + High Contrast
- RTL (Arabic) + LTR (English)
- Mobile (320px) → Tablet (768px) → Desktop (1280px) → Projector (1920px+)
- All 10 Liturgical Seasons (color overlay)
- Font Scale 0.875x → 1.5x
- With/without data (empty states)
- Loading/Error/Success states

Generate designs that are PRODUCTION-READY for implementation in Next.js + Tailwind CSS v4 + shadcn/ui + Radix UI.
```

---

## 12. Screen-Specific Prompt Structure - هيكل برومبت كل شاشة

عند إنشاء برومبت لكل شاشة، استخدم هذا الهيكل:

```markdown
# STITCH PROMPT: [Application] - [Screen Name]

## CONTEXT
- **Application**: [Controller | Deacons | Liturgy | Synaxarion]
- **Screen**: [اسم الشاشة]
- **Route**: [مسار URL]
- **User Role**: [من يصل لهذه الشاشة]
- **Parent Screen**: [من أين جاء المستخدم]
- **Child Screens**: [إلى أين يمكن أن يذهب]

## FUNCTIONALITY
- **Primary Purpose**: [الغرض الرئيسي]
- **Key Actions**: [الإجراءات الأساسية]
- **Data Displayed**: [البيانات المعروضة]
- **States**: [Loading, Empty, Error, Success, Partial]

## LAYOUT STRUCTURE
- **Header**: [ماذا في الهيدر]
- **Sidebar/Nav**: [التنقل الجانبي/السفلي]
- **Main Content**: [المحتوى الرئيسي - مكونات محددة]
- **Footer/Bottom**: [الفوتر/الشريط السفلي]

## RESPONSIVE BEHAVIOR
- **Mobile (< 768px)**: [كيف يتغير التخطيط]
- **Tablet (768-1024px)**: [كيف يتغير]
- **Desktop (1024-1536px)**: [كيف يتغير]
- **Large/Projector (> 1920px)**: [إن مطبق]

## RTL/LTR SPECIFICS
- [أي تعديلات خاصة بالاتجاه]

## THEME VARIATIONS
- **Light Mode**: [تعديلات]
- **Dark Mode**: [تعديلات]
- **High Contrast**: [تعديلات - إلزامي لـ Liturgy]
- **Liturgical Seasons**: [كيف تتغير الألوان]

## ACCESSIBILITY
- [Focus order, ARIA labels, Keyboard shortcuts]

## INTERACTIONS & ANIMATIONS
- [Hover states, Transitions, Gestures]

## DESIGN REFERENCES
- [Screenshots, Inspiration, Competitor references]

## COMPONENTS TO REUSE
- [قائمة المكونات من @church/ui-components المستخدمة]
```

---

## 13. Implementation Handoff - تسليم للتنفيذ

### 13.1 Design Tokens Export

```json
// design-tokens.json (للـ Tailwind Config)
{
  "colors": { "brand": { "primary": "#1B4F72", ... }, "semantic": { ... } },
  "spacing": { "unit": "4px", "scale": { "1": "4px", ... } },
  "typography": { "fontFamilies": { ... }, "fontSizes": { ... }, "lineHeights": { ... } },
  "borderRadius": { "sm": "4px", "md": "8px", "lg": "12px", "xl": "16px", "full": "9999px" },
  "shadows": { "elevation": { "1": "...", ... } },
  "breakpoints": { "xs": "320px", "sm": "640px", ... },
  "zIndex": { "modal": 60, "sheet": 70, "toast": 80, ... },
  "transitions": { "fast": "100ms", "normal": "200ms", ... }
}
```

### 13.2 Tailwind CSS v4 Config

```css
/* tailwind.css - CSS-first approach */
@import "tailwindcss";

@theme {
  /* Colors */
  --color-brand-primary: #1B4F72;
  --color-brand-secondary: #C0392B;
  --color-brand-accent: #F39C12;
  
  /* Semantic - using CSS variables */
  --color-primary: var(--primary);
  --color-success: var(--success);
  --color-warning: var(--warning);
  --color-error: var(--error);
  
  /* Spacing */
  --spacing-unit: 4px;
  
  /* Typography */
  --font-arabic: "Cairo", "Tajawal", "IBM Plex Sans Arabic", sans-serif;
  --font-arabic-heading: "Amiri", "Cairo", serif;
  --font-latin: "Inter", "IBM Plex Sans", sans-serif;
  --font-coptic: "New Athena Unicode", "Junicode", serif;
  
  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;
  
  /* Shadows */
  --shadow-elevation-1: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-elevation-2: 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06);
  --shadow-elevation-3: 0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06);
  --shadow-elevation-4: 0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05);
  --shadow-elevation-5: 0 20px 25px rgba(0,0,0,0.1), 0 10px 10px rgba(0,0,0,0.04);
  
  /* Breakpoints */
  --breakpoint-xs: 320px;
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1536px;
  --breakpoint-3xl: 1920px;
  --breakpoint-4xl: 2560px;
  
  /* Z-Index */
  --z-index-modal: 60;
  --z-index-sheet: 70;
  --z-index-toast: 80;
  --z-index-tooltip: 90;
  --z-index-critical: 100;
}

/* Dark Mode */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    /* Dark variables applied via [data-theme="dark"] */
  }
}

/* High Contrast */
@media (prefers-contrast: more) {
  :root:not([data-high-contrast="false"]) {
    /* High contrast variables */
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 14. Quality Checklist for Stitch Outputs - قائمة جودة مخرجات Stitch

قبل قبول أي تصميم من Stitch، تأكد من:

### Visual Design
- [ ] يستخدم CSS Variables فقط (لا hardcoded colors)
- [ ] يتبع Type Scale المحدد
- [ ] يستخدم Spacing Scale المحدد
- [ ] Border Radius من المقياس المحدد
- [ ] Shadows من Elevation System
- [ ] Icons من Lucide React بمقاسات محددة

### Responsive
- [ ] Mobile-first (320px) يعمل
- [ ] Tablet (768px) يعمل
- [ ] Desktop (1280px) يعمل
- [ ] Large/Projector (1920px+) يعمل إن مطبق
- [ ] لا Horizontal Scroll غير مقصود
- [ ] Touch targets ≥ 44px على Mobile

### Theming
- [ ] Light Mode صحيح
- [ ] Dark Mode صحيح
- [ ] High Contrast يعمل (Elzامي لـ Liturgy)
- [ ] Liturgical Season Overlay يطبق بشكل صحيح
- [ ] Font Scale متجاوب (0.875-1.5x)

### RTL/LTR
- [ ] CSS Logical Properties مستخدمة
- [ ] Directional Icons تتبدل
- [ ] Font Stacks صحيحة لكل اتجاه
- [ ] Numbers/IDs تبقى LTR
- [ ] Mixed content معزول (unicode-bidi)

### Accessibility
- [ ] Contrast ≥ 4.5:1
- [ ] Focus Visible (3px ring)
- [ ] ARIA Labels على العناصر التفاعلية
- [ ] Skip Link موجود
- [ ] Reduced Motion محترم

### States
- [ ] Loading State (Skeleton/Spinner)
- [ ] Empty State (Illustration + Action)
- [ ] Error State (Message + Recovery Action)
- [ ] Partial Data State
- [ ] Hover/Focus/Active/Disabled States

### Component Reuse
- [ ] يستخدم مكونات من @church/ui-components
- [ ] لا يعيد اختراع Components موجودة
- [ ] Compound Components مستخدمة بشكل صحيح

---

*تم إنشاؤه في: 2026-11-27 | Phase 06 - UI/UX & Google Stitch Design*
*هذا البرومبت هو المصدر الوحيد للحقيقة البصرية لجميع تطبيقات المنصة*