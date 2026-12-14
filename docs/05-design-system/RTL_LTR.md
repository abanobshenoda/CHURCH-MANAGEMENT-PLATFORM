# RTL/LTR Support - دعم الاتجاهين (يمين لليسار / يسار لليمين)

> **المرحلة**: Phase 06 - UI/UX & Google Stitch Design
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: DESIGN_SYSTEM.md، COMPONENTS.md، RESPONSIVE_DESIGN.md

---

## 1. Overview - نظرة عامة

نظام **Church Management Platform** يدعم **الاتجاهين بالكامل**:
- **RTL (Right-to-Left)** - للعربية (اللغة الأساسية)
- **LTR (Left-to-Right)** - للإنجليزية (اللغة الثانوية)

الدعم ليس مجرد "قلب التخطيط" بل **تصميم أصلي للعربية** مع دعم ممتاز للإنجليزية.

---

## 2. Architecture - المعمارية

### 2.1 Direction Detection Strategy

```typescript
// Direction Priority:
// 1. User Preference (localStorage) - أعلى أولوية
// 2. Browser Language (navigator.language)
// 3. URL Parameter (?lang=ar | ?lang=en)
// 4. Default (RTL for Church context)

const DIRECTION_PRIORITY = [
  'user-preference',      // localStorage: 'church-direction'
  'browser-language',     // navigator.language.startsWith('ar')
  'url-param',            // ?lang=ar/en
  'default',              // 'rtl' (Church context)
] as const;
```

### 2.2 Implementation Layers

```
┌─────────────────────────────────────────────────────────────┐
│                    DIRECTION LAYERS                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  1. HTML Level                                               │
│     <html dir="rtl" lang="ar">                              │
│     <html dir="ltr" lang="en">                              │
│                                                              │
│  2. CSS Level (CSS Logical Properties)                      │
│     margin-inline-start, padding-inline-end, etc.           │
│                                                              │
│  3. Component Level (React Context)                         │
│     RTLProvider → useDirection()                            │
│                                                              │
│  4. Application Level (Next.js)                             │
│     Middleware → Locale Detection → Redirect                │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. HTML & Document Level - مستوى المستند

### 3.1 HTML Attributes

```html
<!-- Arabic (Default) -->
<html dir="rtl" lang="ar" data-theme="light" data-liturgical-season="nativity">

<!-- English -->
<html dir="ltr" lang="en" data-theme="dark" data-liturgical-season="nativity">
```

### 3.2 Next.js Middleware for Locale Detection

```typescript
// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const LOCALES = ['ar', 'en'];
const DEFAULT_LOCALE = 'ar';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  
  // Check if pathname already has locale
  const pathnameHasLocale = LOCALES.some(
    locale => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );
  
  if (pathnameHasLocale) return NextResponse.next();
  
  // Detect locale
  let locale = DEFAULT_LOCALE;
  
  // 1. User preference (cookie)
  const cookieLocale = request.cookies.get('locale')?.value;
  if (cookieLocale && LOCALES.includes(cookieLocale)) {
    locale = cookieLocale;
  }
  // 2. Accept-Language header
  else {
    const acceptLanguage = request.headers.get('accept-language');
    if (acceptLanguage) {
      const preferred = acceptLanguage.split(',')[0].split('-')[0];
      if (LOCALES.includes(preferred)) locale = preferred;
    }
  }
  
  // Redirect
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname}`;
  const response = NextResponse.redirect(url);
  response.cookies.set('locale', locale, { maxAge: 365 * 24 * 60 * 60 });
  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
```

---

## 4. CSS Level - مستوى CSS

### 4.1 CSS Logical Properties (المعيار الحديث)

```css
/* ===== REPLACE PHYSICAL WITH LOGICAL ===== */

/* Margins */
.physical { margin-left: 16px; margin-right: 8px; }
.logical  { margin-inline-start: 16px; margin-inline-end: 8px; }

/* Padding */
.physical { padding-left: 24px; padding-right: 12px; }
.logical  { padding-inline-start: 24px; padding-inline-end: 12px; }

/* Borders */
.physical { border-left: 1px solid #ccc; border-right: none; }
.logical  { border-inline-start: 1px solid #ccc; border-inline-end: none; }

/* Position */
.physical { left: 0; right: auto; }
.logical  { inset-inline-start: 0; inset-inline-end: auto; }

/* Text Align */
.physical { text-align: left; }
.logical  { text-align: start; }
.physical { text-align: right; }
.logical  { text-align: end; }

/* Float */
.physical { float: left; }
.logical  { float: inline-start; }

/* Transform (للأيقونات الاتجاهية) */
.icon-flip { transform: translateX(0); }
[dir="rtl"] .icon-flip { transform: translateX(0) scaleX(-1); }
```

### 4.2 Logical Properties Mapping Table

| Physical Property | Logical Property (RTL) | Logical Property (LTR) |
|-------------------|------------------------|------------------------|
| `margin-left` | `margin-inline-start` | `margin-inline-start` |
| `margin-right` | `margin-inline-end` | `margin-inline-end` |
| `padding-left` | `padding-inline-start` | `padding-inline-start` |
| `padding-right` | `padding-inline-end` | `padding-inline-end` |
| `border-left` | `border-inline-start` | `border-inline-start` |
| `border-right` | `border-inline-end` | `border-inline-end` |
| `left` | `inset-inline-start` | `inset-inline-start` |
| `right` | `inset-inline-end` | `inset-inline-end` |
| `text-align: left` | `text-align: start` | `text-align: start` |
| `text-align: right` | `text-align: end` | `text-align: end` |
| `float: left` | `float: inline-start` | `float: inline-start` |
| `float: right` | `float: inline-end` | `float: inline-end` |
| `border-radius: 0 8px 8px 0` | `border-start-start-radius: 0; border-end-start-radius: 8px; border-end-end-radius: 8px; border-start-end-radius: 0;` | نفس الشيء |

### 4.3 RTL-Specific CSS Adjustments

```css
/* ===== RTL SPECIFIC ADJUSTMENTS ===== */

[dir="rtl"] {
  /* 1. Flex/Grid Direction Reversal */
  .flex-row { flex-direction: row-reverse; }
  .flex-row-reverse { flex-direction: row; }
  
  .grid-flow-col { grid-auto-flow: column-reverse; }
  
  /* 2. Icon Flipping (الاتجاهية فقط) */
  .icon-directional {
    transform: scaleX(-1);
  }
  
  /* قائمة الأيقونات التي تحتاج قلب */
  .icon-chevron-right,
  .icon-chevron-left,
  .icon-arrow-right,
  .icon-arrow-left,
  .icon-caret-right,
  .icon-caret-left,
  .icon-back,
  .icon-forward,
  .icon-next,
  .icon-previous,
  .icon-navigate-next,
  .icon-navigate-before,
  .icon-east,
  .icon-west,
  .icon-rotate-right,
  .icon-rotate-left,
  .icon-swap-horizontal {
    transform: scaleX(-1);
  }
  
  /* 3. Gradient Direction */
  .gradient-ltr { background: linear-gradient(to right, ...); }
  [dir="rtl"] .gradient-ltr { background: linear-gradient(to left, ...); }
  
  .gradient-90 { background: linear-gradient(90deg, ...); }
  [dir="rtl"] .gradient-90 { background: linear-gradient(-90deg, ...); }
  
  /* 4. Shadow Direction (للعمق) */
  .shadow-start { box-shadow: 4px 0 6px -4px rgba(0,0,0,0.1); }
  [dir="rtl"] .shadow-start { box-shadow: -4px 0 6px -4px rgba(0,0,0,0.1); }
  
  /* 5. Scrollbar on Left (Auto in RTL) */
  .scrollable { direction: rtl; }
  
  /* 6. Input Placeholder Alignment */
  input::placeholder { text-align: start; }
  textarea::placeholder { text-align: start; }
  
  /* 7. Number Input Spinners (تظهر على اليسار في RTL) */
  input[type="number"] { direction: ltr; } /* Keep numbers LTR */
  
  /* 8. Table Column Order (Auto with logical) */
  /* لا حاجة لتغيير - logical properties تتعامل معه */
}

/* ===== EXCEPTIONS - Keep LTR ===== */

[dir="rtl"] {
  /* Code Blocks - دائماً LTR */
  code, pre, .code-block, .monospace {
    direction: ltr;
    text-align: left;
    unicode-bidi: bidi-override;
  }
  
  /* English Content في وسط نص عربي */
  .english-text, .latin-text {
    direction: ltr;
    display: inline-block;
    unicode-bidi: isolate;
  }
  
  /* URLs, Emails, Phone Numbers */
  a[href^="http"], a[href^="mailto:"], a[href^="tel:"] {
    direction: ltr;
    unicode-bidi: isolate;
  }
  
  /* National ID, Phone Numbers */
  .national-id, .phone-number, .credit-card {
    direction: ltr;
    text-align: left;
  }
  
  /* Math/Formulas */
  .math, .formula {
    direction: ltr;
  }
}
```

---

## 5. React Level - مستوى React

### 5.1 RTLProvider Context

```tsx
// packages/ui-components/src/providers/RTLProvider.tsx
interface RTLContextValue {
  dir: 'rtl' | 'ltr';
  locale: 'ar' | 'en';
  isRTL: boolean;
  toggleDirection: () => void;
  setDirection: (dir: 'rtl' | 'ltr') => void;
  setLocale: (locale: 'ar' | 'en') => void;
}

const RTLContext = createContext<RTLContextValue | null>(null);

export const RTLProvider = ({ 
  children, 
  defaultDir = 'rtl',
  defaultLocale = 'ar',
  storageKey = 'church-direction',
  locales = { rtl: ['ar'], ltr: ['en'] }
}: RTLProviderProps) => {
  const [dir, setDir] = usePersistedState<Direction>(
    storageKey, 
    defaultDir,
    { 
      serializer: JSON.stringify,
      deserializer: JSON.parse 
    }
  );
  
  const [locale, setLocaleState] = usePersistedState<Locale>(
    'church-locale',
    defaultLocale
  );
  
  // Sync dir with locale
  useEffect(() => {
    if (locales.rtl.includes(locale)) setDir('rtl');
    else if (locales.ltr.includes(locale)) setDir('ltr');
  }, [locale]);
  
  // Apply to document
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = locale;
  }, [dir, locale]);
  
  const toggleDirection = useCallback(() => {
    setDir(prev => prev === 'rtl' ? 'ltr' : 'rtl');
  }, [setDir]);
  
  const setDirection = useCallback((newDir: Direction) => {
    setDir(newDir);
    // Update locale accordingly
    if (newDir === 'rtl') setLocaleState(locales.rtl[0]);
    else setLocaleState(locales.ltr[0]);
  }, [setDir, setLocaleState, locales]);
  
  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    if (locales.rtl.includes(newLocale)) setDir('rtl');
    else setDir('ltr');
  }, [setLocaleState, setDir, locales]);
  
  return (
    <RTLContext.Provider value={{
      dir,
      locale,
      isRTL: dir === 'rtl',
      toggleDirection,
      setDirection,
      setLocale,
    }}>
      {children}
    </RTLContext.Provider>
  );
};

// Hook
export const useDirection = () => {
  const context = useContext(RTLContext);
  if (!context) throw new Error('useDirection must be used within RTLProvider');
  return context;
};
```

### 5.2 Direction-Aware Components

```tsx
// components/directional/DirectionalIcon.tsx
interface DirectionalIconProps {
  rtlIcon: React.ReactNode;  // أيقونة للـ RTL
  ltrIcon: React.ReactNode;  // أيقونة للـ LTR
  className?: string;
}

export const DirectionalIcon = ({ rtlIcon, ltrIcon, className }: DirectionalIconProps) => {
  const { isRTL } = useDirection();
  return <span className={className}>{isRTL ? rtlIcon : ltrIcon}</span>;
};

// Usage
<DirectionalIcon 
  rtlIcon={<ChevronLeft />}   // في RTL: السهم لليسار = "التالي"
  ltrIcon={<ChevronRight />}  // في LTR: السهم لليمين = "التالي"
/>

// أو باستخدام CSS Flip (أبسط)
<ChevronRight className="icon-directional" />
```

### 5.3 Form Components with Direction

```tsx
// Input مع دعم الاتجاه
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, ...props }, ref) => {
    const { isRTL } = useDirection();
    
    return (
      <div className={styles.field}>
        {label && <label className={styles.label}>{label}</label>}
        <div className={styles.inputWrapper}>
          {leftIcon && (
            <span className={styles.iconLeft}>{leftIcon}</span>
          )}
          {isRTL && rightIcon && (
            <span className={styles.iconRight}>{rightIcon}</span>
          )}
          <input
            ref={ref}
            className={cn(styles.input, isRTL && styles.inputRTL)}
            dir={props.dir || (isRTL ? 'rtl' : 'ltr')}
            {...props}
          />
          {!isRTL && rightIcon && (
            <span className={styles.iconRight}>{rightIcon}</span>
          )}
        </div>
        {error && <p className={styles.error} role="alert">{error}</p>}
        {helperText && <p className={styles.helper}>{helperText}</p>}
      </div>
    );
  }
);

// Select مع اتجاه الخيارات
const Select = ({ options, ...props }) => {
  const { isRTL } = useDirection();
  
  return (
    <SelectPrimitive.Root dir={isRTL ? 'rtl' : 'ltr'} {...props}>
      <SelectPrimitive.Trigger className={cn(styles.trigger, isRTL && styles.triggerRTL)}>
        <SelectPrimitive.Value placeholder={placeholder} />
        <SelectPrimitive.Icon>
          <ChevronDown className="icon-directional" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Content 
        side={isRTL ? 'start' : 'end'} 
        sideOffset={5}
        align={isRTL ? 'end' : 'start'}
      >
        <SelectPrimitive.Viewport>
          {options.map(option => (
            <SelectPrimitive.Item 
              key={option.value} 
              value={option.value}
              dir={isRTL ? 'rtl' : 'ltr'}
            >
              <SelectPrimitive.ItemText 
                className={cn(styles.itemText, isRTL && styles.itemTextRTL)}
              >
                {option.icon && <span className={styles.itemIcon}>{option.icon}</span>}
                {option.label}
              </SelectPrimitive.ItemText>
            </SelectPrimitive.Item>
          ))}
        </SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Root>
  );
};
```

### 5.4 Layout Components

```tsx
// AppLayout مع دعم RTL
const AppLayout = ({ 
  children, 
  sidebar, 
  header, 
  sidebarWidth = 280,
  collapsedWidth = 64,
}: AppLayoutProps) => {
  const { isRTL } = useDirection();
  const [collapsed, setCollapsed] = useState(false);
  
  return (
    <div className={styles.container} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className={styles.header} style={{ 
        [isRTL ? 'marginRight' : 'marginLeft']: collapsed ? collapsedWidth : sidebarWidth 
      }}>
        {header}
      </header>
      
      {/* Sidebar */}
      <aside 
        className={cn(styles.sidebar, collapsed && styles.sidebarCollapsed)}
        style={{ 
          width: collapsed ? collapsedWidth : sidebarWidth,
          [isRTL ? 'right' : 'left']: 0,
        }}
      >
        {sidebar}
      </aside>
      
      {/* Main Content */}
      <main 
        className={styles.main}
        style={{ 
          [isRTL ? 'marginRight' : 'marginLeft']: collapsed ? collapsedWidth : sidebarWidth 
        }}
      >
        {children}
      </main>
    </div>
  );
};

// Sheet/Drawer Responsive Direction
const Sheet = ({ side = 'right', children, ...props }) => {
  const { isRTL } = useDirection();
  
  // في RTL: right = start، left = end
  const resolvedSide = side === 'right' ? (isRTL ? 'start' : 'end') : (isRTL ? 'end' : 'start');
  
  return (
    <SheetPrimitive.Root {...props}>
      <SheetPrimitive.Content side={resolvedSide}>
        {children}
      </SheetPrimitive.Content>
    </SheetPrimitive.Root>
  );
};
```

---

## 6. Typography & Fonts - الطباعة والخطوط

### 6.1 Font Families per Direction

```css
:root {
  /* Arabic Fonts (RTL) */
  --font-arabic: "Cairo", "Tajawal", "IBM Plex Sans Arabic", system-ui, sans-serif;
  --font-arabic-heading: "Amiri", "Cairo", "Tajawal", serif;
  --font-arabic-mono: "IBM Plex Mono Arabic", monospace;
  
  /* Latin Fonts (LTR) */
  --font-latin: "Inter", "IBM Plex Sans", system-ui, sans-serif;
  --font-latin-heading: "Inter", "IBM Plex Sans", system-ui, sans-serif;
  --font-latin-mono: "IBM Plex Mono", "JetBrains Mono", monospace;
  
  /* Coptic Fonts */
  --font-coptic: "New Athena Unicode", "Junicode", "FreeSerif", serif;
  
  /* Direction-Aware Font Stack */
  --font-sans-rtl: var(--font-arabic), var(--font-latin);
  --font-sans-ltr: var(--font-latin), var(--font-arabic);
  --font-heading-rtl: var(--font-arabic-heading), var(--font-latin-heading);
  --font-heading-ltr: var(--font-latin-heading), var(--font-arabic-heading);
  --font-mono-rtl: var(--font-arabic-mono), var(--font-latin-mono);
  --font-mono-ltr: var(--font-latin-mono), var(--font-arabic-mono);
}

/* Application */
[dir="rtl"] {
  font-family: var(--font-sans-rtl);
}

[dir="ltr"] {
  font-family: var(--font-sans-ltr);
}

[dir="rtl"] h1, [dir="rtl"] h2, [dir="rtl"] h3,
[dir="rtl"] h4, [dir="rtl"] h5, [dir="rtl"] h6 {
  font-family: var(--font-heading-rtl);
}

[dir="ltr"] h1, [dir="ltr"] h2, [dir="ltr"] h3,
[dir="ltr"] h4, [dir="ltr"] h5, [dir="ltr"] h6 {
  font-family: var(--font-heading-ltr);
}

[dir="rtl"] code, [dir="rtl"] pre, [dir="rtl"] kbd, [dir="rtl"] samp {
  font-family: var(--font-mono-rtl);
}

[dir="ltr"] code, [dir="ltr"] pre, [dir="ltr"] kbd, [dir="ltr"] samp {
  font-family: var(--font-mono-ltr);
}
```

### 6.2 Unicode-Bidi for Mixed Content

```css
/* التعامل مع المحتوى المختلط */
.mixed-content {
  unicode-bidi: isolate;
}

.arabic-in-english {
  direction: rtl;
  unicode-bidi: isolate;
  display: inline-block;
}

.english-in-arabic {
  direction: ltr;
  unicode-bidi: isolate;
  display: inline-block;
}

/* للأرقام - تبقى LTR دائماً */
.numbers, .digits {
  direction: ltr;
  unicode-bidi: isolate;
}

/* National ID, Phone - LTR */
.national-id, .phone, .credit-card, .iban {
  direction: ltr;
  text-align: left;
  unicode-bidi: isolate;
}

/* تواريخ - حسب السياق */
.date-mixed {
  unicode-bidi: plaintext;
}
```

### 6.3 Line Height for Arabic

```css
:root {
  /* Arabic needs more line height due to diacritics */
  --leading-arabic-tight: 1.5;
  --leading-arabic-normal: 1.8;
  --leading-arabic-relaxed: 2.1;
  
  --leading-latin-tight: 1.25;
  --leading-latin-normal: 1.5;
  --leading-latin-relaxed: 1.75;
}

[dir="rtl"] {
  --leading-tight: var(--leading-arabic-tight);
  --leading-normal: var(--leading-arabic-normal);
  --leading-relaxed: var(--leading-arabic-relaxed);
}

[dir="ltr"] {
  --leading-tight: var(--leading-latin-tight);
  --leading-normal: var(--leading-latin-normal);
  --leading-relaxed: var(--leading-latin-relaxed);
}
```

---

## 7. Component-Specific RTL Handling

### 7.1 DataTable

```tsx
// DataTable RTL adjustments
const DataTable = ({ columns, data, ...props }) => {
  const { isRTL } = useDirection();
  
  // Column order reversal for RTL
  const orderedColumns = useMemo(() => 
    isRTL ? [...columns].reverse() : columns, 
    [columns, isRTL]
  );
  
  // Sticky columns: first in LTR = last in RTL
  const stickyColumns = useMemo(() => 
    columns.map((col, i) => ({
      ...col,
      sticky: col.sticky === 'start' ? (isRTL ? 'end' : 'start') :
              col.sticky === 'end' ? (isRTL ? 'start' : 'end') :
              col.sticky,
    })), 
    [columns, isRTL]
  );
  
  return (
    <TablePrimitive.Root dir={isRTL ? 'rtl' : 'ltr'}>
      <TablePrimitive.Header>
        {orderedColumns.map(col => (
          <TablePrimitive.Column key={col.key} {...col} />
        ))}
      </TablePrimitive.Header>
      {/* ... */}
    </TablePrimitive.Root>
  );
};
```

### 7.2 DatePicker (Calendar)

```tsx
// Calendar RTL - الأسبوع يبدأ من السبت في التقويم العربي
const Calendar = ({ locale = 'ar', ...props }) => {
  const { isRTL } = useDirection();
  
  // Week start: Saturday (6) for Arabic, Sunday (0) for English
  const weekStartsOn = locale.startsWith('ar') ? 6 : 0;
  
  // Month navigation: Previous = Right in RTL
  const navIcons = {
    previous: isRTL ? <ChevronRight className="icon-directional" /> : <ChevronLeft />,
    next: isRTL ? <ChevronLeft className="icon-directional" /> : <ChevronRight />,
  };
  
  return (
    <CalendarPrimitive.Root 
      dir={isRTL ? 'rtl' : 'ltr'}
      weekStartsOn={weekStartsOn}
      {...props}
    >
      <CalendarPrimitive.Header>
        <CalendarPrimitive.PrevButton>{navIcons.previous}</CalendarPrimitive.PrevButton>
        <CalendarPrimitive.NextButton>{navIcons.next}</CalendarPrimitive.NextButton>
      </CalendarPrimitive.Header>
      <CalendarPrimitive.Grid />
    </CalendarPrimitive.Root>
  );
};
```

### 7.3 Pagination

```tsx
// Pagination - ترتيب الأزرار
const Pagination = ({ totalPages, currentPage, onPageChange }) => {
  const { isRTL } = useDirection();
  
  // في RTL: الصفحة الأولى على اليمين
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const orderedPages = isRTL ? [...pages].reverse() : pages;
  
  return (
    <nav dir={isRTL ? 'rtl' : 'ltr'} aria-label="التنقل بين الصفحات">
      <button 
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="الصفحة السابقة"
      >
        {isRTL ? <ChevronRight className="icon-directional" /> : <ChevronLeft />}
      </button>
      
      {orderedPages.map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={cn(styles.pageBtn, page === currentPage && styles.active)}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </button>
      ))}
      
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="الصفحة التالية"
      >
        {isRTL ? <ChevronLeft className="icon-directional" /> : <ChevronRight />}
      </button>
    </nav>
  );
};
```

### 7.4 Breadcrumbs

```tsx
// Breadcrumbs - فصل المسار
const Breadcrumbs = ({ items }) => {
  const { isRTL } = useDirection();
  const separator = isRTL ? '›' : '‹'; // أو أي فاصل مناسب
  
  return (
    <nav aria-label="المسار" dir={isRTL ? 'rtl' : 'ltr'}>
      <ol className={styles.list}>
        {items.map((item, index) => (
          <li key={item.href || index} className={styles.item}>
            {index > 0 && <span className={styles.separator} aria-hidden>{separator}</span>}
            {item.href ? (
              <Link href={item.href} className={styles.link}>{item.label}</Link>
            ) : (
              <span className={styles.current} aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
```

### 7.5 Dropdown/Select Menu Positioning

```tsx
// Popover/Select Content Positioning
const usePopoverPosition = (side: 'top' | 'bottom' | 'left' | 'right') => {
  const { isRTL } = useDirection();
  
  // Flip horizontal sides in RTL
  const resolvedSide = 
    side === 'left' ? (isRTL ? 'right' : 'left') :
    side === 'right' ? (isRTL ? 'left' : 'right') :
    side; // top/bottom لا يتغيران
  
  return resolvedSide;
};

// Usage في SelectPrimitive.Content
<SelectPrimitive.Content 
  side={usePopoverPosition('bottom')}
  align={isRTL ? 'end' : 'start'}
  sideOffset={5}
>
```

### 7.6 Tooltip Positioning

```tsx
const Tooltip = ({ content, children, side = 'top', ...props }) => {
  const { isRTL } = useDirection();
  
  // Flip horizontal sides
  const resolvedSide = 
    side === 'left' ? (isRTL ? 'right' : 'left') :
    side === 'right' ? (isRTL ? 'left' : 'right') :
    side;
  
  return (
    <TooltipPrimitive.Provider>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Content 
          side={resolvedSide}
          align={isRTL ? 'end' : 'start'}
          {...props}
        >
          {content}
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
};
```

### 7.7 Carousel/Slider

```tsx
// Carousel - اتجاه التنقل
const Carousel = ({ children, ...props }) => {
  const { isRTL } = useDirection();
  
  return (
    <CarouselPrimitive.Root 
      orientation="horizontal"
      dir={isRTL ? 'rtl' : 'ltr'}
      loop={true}
      {...props}
    >
      <CarouselPrimitive.Viewport>
        <CarouselPrimitive.Track>{children}</CarouselPrimitive.Track>
      </CarouselPrimitive.Viewport>
      <CarouselPrimitive.Previous>
        {isRTL ? <ChevronRight className="icon-directional" /> : <ChevronLeft />}
      </CarouselPrimitive.Previous>
      <CarouselPrimitive.Next>
        {isRTL ? <ChevronLeft className="icon-directional" /> : <ChevronRight />}
      </CarouselPrimitive.Next>
    </CarouselPrimitive.Root>
  );
};
```

### 7.8 Stepper/Wizard (Member Creation 14-step)

```tsx
// Stepper - تقدم الخطوات
const Stepper = ({ steps, currentStep, onStepClick }) => {
  const { isRTL } = useDirection();
  
  return (
    <div className={styles.stepper} dir={isRTL ? 'rtl' : 'ltr'}>
      <ol className={styles.steps}>
        {steps.map((step, index) => (
          <li key={step.id} className={cn(styles.step, index === currentStep && styles.active)}>
            <button
              onClick={() => onStepClick(index)}
              className={styles.stepBtn}
              aria-current={index === currentStep ? 'step' : undefined}
            >
              <span className={styles.stepNumber}>{index + 1}</span>
              <span className={styles.stepLabel}>{step.label}</span>
            </button>
            {index < steps.length - 1 && (
              <span className={styles.stepConnector} />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};
```

---

## 8. Icon System - نظام الأيقونات

### 8.1 Directional Icons

```typescript
// packages/ui-components/src/icons/directional.ts
import { 
  ChevronLeft, ChevronRight, ChevronUp, ChevronDown,
  ArrowLeft, ArrowRight, ArrowUp, ArrowDown,
  CaretLeft, CaretRight,
  NavigateBefore, NavigateNext,
  RotateCcw, RotateCw,
  SwapHorizontal,
  East, West,
} from 'lucide-react';

export const DIRECTIONAL_ICONS = {
  // Navigation
  'chevron-previous': { rtl: ChevronRight, ltr: ChevronLeft },
  'chevron-next': { rtl: ChevronLeft, ltr: ChevronRight },
  'chevron-up': ChevronUp,
  'chevron-down': ChevronDown,
  
  'arrow-previous': { rtl: ArrowRight, ltr: ArrowLeft },
  'arrow-next': { rtl: ArrowLeft, ltr: ArrowRight },
  'arrow-up': ArrowUp,
  'arrow-down': ArrowDown,
  
  'caret-previous': { rtl: CaretRight, ltr: CaretLeft },
  'caret-next': { rtl: CaretLeft, ltr: CaretRight },
  
  'navigate-previous': { rtl: NavigateNext, ltr: NavigateBefore },
  'navigate-next': { rtl: NavigateBefore, ltr: NavigateNext },
  
  // Actions
  'rotate-previous': { rtl: RotateCw, ltr: RotateCcw },
  'rotate-next': { rtl: RotateCcw, ltr: RotateCw },
  
  'swap-horizontal': SwapHorizontal,
  
  // Compass
  'east': { rtl: West, ltr: East },
  'west': { rtl: East, ltr: West },
} as const;

// Helper Component
export const DirectionalIcon = ({ 
  name, 
  className, 
  size = 20 
}: { 
  name: keyof typeof DIRECTIONAL_ICONS; 
  className?: string;
  size?: number;
}) => {
  const { isRTL } = useDirection();
  const iconMap = DIRECTIONAL_ICONS[name];
  
  const IconComponent = typeof iconMap === 'object' 
    ? (isRTL ? iconMap.rtl : iconMap.ltr)
    : iconMap;
  
  return <IconComponent className={className} size={size} />;
};

// Usage
<DirectionalIcon name="chevron-next" /> // يظهر السهم الصحيح حسب الاتجاه
<DirectionalIcon name="arrow-previous" size={24} />
```

### 8.2 Non-Directional Icons (لا تتقلب)

```typescript
// أيقونات لا تحتاج قلب في RTL
export const NON_DIRECTIONAL_ICONS = [
  'home', 'user', 'settings', 'search', 'menu', 'close',
  'plus', 'minus', 'x', 'check', 'alert-circle', 'info',
  'download', 'upload', 'print', 'share', 'copy', 'edit',
  'delete', 'trash', 'archive', 'folder', 'file', 'image',
  'calendar', 'clock', 'bell', 'mail', 'phone', 'map-pin',
  'heart', 'star', 'flag', 'bookmark', 'tag', 'filter',
  'sort', 'grid', 'list', 'layout', 'columns', 'rows',
  // أيقونات الكنيسة
  'cross', 'church', 'bible', 'prayer', 'candle', 'incense',
  'choir', 'priest', 'deacon', 'saint', 'angel', 'dove',
  // تقويم
  'sun', 'moon', 'star', 'cloud', 'rain', 'snow',
] as const;
```

---

## 9. Number & Date Formatting - تنسيق الأرقام والتواريخ

### 9.1 Number Formatting

```typescript
// utils/formatters.ts
export const formatNumber = (num: number, locale: 'ar' | 'en' = 'ar') => {
  return new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-US').format(num);
};

// Arabic-Indic digits (٠١٢٣٤٥٦٧٨٩) vs Western (0123456789)
export const toArabicDigits = (str: string) => {
  return str.replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[parseInt(d)]);
};

export const toWesternDigits = (str: string) => {
  return str.replace(/[٠-٩]/g, d => '0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)]);
};

// Usage في المكونات
const NumberDisplay = ({ value, locale = 'ar' }) => {
  const { dir } = useDirection();
  const effectiveLocale = dir === 'rtl' ? 'ar-EG' : 'en-US';
  
  return (
    <span dir="ltr"> {/* الأرقام دائماً LTR */}
      {formatNumber(value, effectiveLocale.split('-')[0] as 'ar' | 'en')}
    </span>
  );
};
```

### 9.2 Date Formatting

```typescript
export const formatDate = (
  date: Date, 
  options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' },
  locale: 'ar' | 'en' = 'ar'
) => {
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG-u-ca-islamic' : 'en-US', options).format(date);
};

// Coptic Date Formatting
export const formatCopticDate = (copticDate: CopticDate, locale: 'ar' | 'en' = 'ar') => {
  const monthNames = {
    ar: ['توت', 'بابة', 'هاتور', 'كياك', 'طوبة', 'أمشير', 'برمهات', 'برمودة', 'بشنس', 'بؤونة', 'أبيب', 'مسرى', 'النسيء'],
    en: ['Thout', 'Paopi', 'Hathor', 'Koiak', 'Tobi', 'Meshir', 'Paremhat', 'Paremoude', 'Pashons', 'Paoni', 'Epip', 'Mesori', 'Nasi'],
  };
  
  const month = monthNames[locale][copticDate.month - 1];
  return `${copticDate.day} ${month} ${copticDate.year} ${locale === 'ar' ? 'ش' : 'AM'}`;
};
```

---

## 10. Testing RTL/LTR - اختبار الاتجاهين

### 10.1 Automated Testing

```typescript
// RTL Test Utilities
import { render, screen } from '@testing-library/react';
import { RTLProvider } from '@church/ui-components';

const renderWithRTL = (ui: React.ReactElement, { dir = 'rtl' } = {}) => {
  return render(
    <RTLProvider defaultDir={dir}>{ui}</RTLProvider>
  );
};

// Tests
describe('RTL Support', () => {
  it('applies dir="rtl" to document', () => {
    renderWithRTL(<div data-testid="test">Test</div>, { dir: 'rtl' });
    expect(document.documentElement.dir).toBe('rtl');
  });

  it('applies dir="ltr" to document', () => {
    renderWithRTL(<div data-testid="test">Test</div>, { dir: 'ltr' });
    expect(document.documentElement.dir).toBe('ltr');
  });

  it('flips directional icons in RTL', () => {
    renderWithRTL(<DirectionalIcon name="chevron-next" />, { dir: 'rtl' });
    const icon = screen.getByTestId('directional-icon');
    // Check that ChevronLeft is rendered (flipped)
  });

  it('uses logical properties in components', () => {
    renderWithRTL(<Button>زر</Button>, { dir: 'rtl' });
    const button = screen.getByRole('button');
    expect(button).toHaveStyleRule('margin-inline-start');
  });
});
```

### 10.2 Visual Regression Testing

```typescript
// Playwright RTL Tests
import { test, expect } from '@playwright/test';

const directions = ['rtl', 'ltr'] as const;

for (const dir of directions) {
  test.describe(`Direction: ${dir}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/dashboard');
      await page.evaluate((d) => {
        document.documentElement.dir = d;
        document.documentElement.lang = d === 'rtl' ? 'ar' : 'en';
      }, dir);
    });

    test('Dashboard layout', async ({ page }) => {
      await expect(page).toHaveScreenshot(`dashboard-${dir}.png`);
    });

    test('Member form', async ({ page }) => {
      await page.click('[data-testid="add-member"]');
      await expect(page.locator('[role="dialog"], [role="sheet"]')).toHaveScreenshot(`member-form-${dir}.png`);
    });

    test('DataTable', async ({ page }) => {
      await page.goto('/members');
      await expect(page.locator('[data-testid="data-table"]')).toHaveScreenshot(`datatable-${dir}.png`);
    });

    test('Modal/Sheet', async ({ page }) => {
      await page.click('[data-testid="add-member"]');
      await expect(page.locator('[role="dialog"], [role="sheet"]')).toHaveScreenshot(`modal-${dir}.png`);
    });
  });
}
```

### 10.3 Manual Testing Checklist

| المكون | RTL | LTR | ملاحظات |
|----------|-----|-----|---------|
| **Layout** | Sidebar يمين | Sidebar يسار | Header margins |
| **Navigation** | Hamburger يمين | Hamburger يسار | Bottom nav order |
| **Forms** | Labels يمين | Labels يسار | Icons flip |
| **DataTable** | Columns reversed | Normal | Sticky columns |
| **Pagination** | First page يمين | First page يسار | Icons flip |
| **Breadcrumbs** | RTL separators | LTR separators | Order reversed |
| **Modals** | Sheet من اليمين | Sheet من اليسار | Focus trap |
| **Dropdowns** | Align end | Align start | Content direction |
| **Tooltips** | Flip horizontal | Normal | |
| **DatePicker** | Week starts Sat | Week starts Sun | Nav icons flip |
| **Charts** | Legend order | Normal | RTL axis |
| **Charts Tooltip** | RTL text | LTR text | Position |
| **RichTextEditor** | RTL toolbar | LTR toolbar | Direction buttons |
| **Icons** | Directional flipped | Normal | Non-directional same |
| **Numbers** | Arabic-Indic digits | Western digits | Always LTR dir |
| **Dates** | Hijri/Coptic | Gregorian | Locale-aware |

---

## 11. Migration Guide - دليل الترحيل

### 11.1 From Physical to Logical Properties

```css
/* Before (Physical) */
.component {
  margin-left: 16px;
  padding-right: 24px;
  border-left: 1px solid #ccc;
  left: 0;
  text-align: left;
}

/* After (Logical) */
.component {
  margin-inline-start: 16px;
  padding-inline-end: 24px;
  border-inline-start: 1px solid #ccc;
  inset-inline-start: 0;
  text-align: start;
}
```

### 11.2 Component Migration

```tsx
// Before (Hardcoded LTR)
<Button leftIcon={<ArrowRight />}>Next</Button>

// After (Directional)
<Button leftIcon={<DirectionalIcon name="arrow-next" />}>التالي</Button>

// Before (Hardcoded positioning)
<div style={{ left: 0, marginLeft: 'auto' }}>Content</div>

// After (Logical)
<div style={{ insetInlineStart: 0, marginInlineStart: 'auto' }}>Content</div>
```

---

## 12. Performance Considerations

| التقنية | الوصف |
|----------|--------|
| **CSS Logical Properties** | Native browser support، لا JavaScript overhead |
| **CSS Variables for Direction** | تغيير واحد في `:root` يطبق على كل شيء |
| **Conditional Icon Rendering** | فقط الأيقونات الاتجاهية تتبدل |
| **Font Loading** | Preload Arabic fonts، Latin fonts اختياري |
| **Bundle Size** | Directional logic في Shared Package واحد |

---

## 13. Future Considerations

| الميزة | الوصف |
|--------|--------|
| **CSS `direction` in Shadow DOM** | دعم أفضل لـ Web Components |
| **Logical Properties في جميع المتصفحات** | مدعومة بالكامل الآن |
| **`unicode-bidi: isolate`** | افتراضي للعناصر المضمنة |
| **ICU MessageFormat** | تنسيق رسائل متقدم مع pluralization |
| **RTL في Canvas/WebGL** | للـ Charts المخصصة |

---

## 14. Implementation Checklist - قائمة التحقق

### Core
- [ ] HTML `dir` و `lang` attributes
- [ ] CSS Logical Properties في جميع المكونات
- [ ] RTLProvider Context
- [ ] Direction persistence (localStorage)
- [ ] Middleware للـ Locale Detection

### Components
- [ ] جميع Primitives تدعم RTL
- [ ] DataTable: Column order، Sticky
- [ ] Forms: Label position، Icons
- [ ] Navigation: Sidebar، Breadcrumbs، Pagination
- [ ] Modals/Sheets: Side positioning
- [ ] Dropdowns/Popovers: Alignment
- [ ] DatePicker: Week start، Navigation
- [ ] Charts: Axis، Legend، Tooltip
- [ ] Icons: Directional flip

### Typography
- [ ] Font stacks per direction
- [ ] Line heights per direction
- [ ] Unicode-bidi for mixed content
- [ ] Numbers: LTR always

### Testing
- [ ] Visual regression RTL/LTR
- [ ] Unit tests للـ Direction logic
- [ ] Manual testing checklist
- [ ] Accessibility testing في الاتجاهين

---

*تم إنشاؤه في: 2026-11-27 | Phase 06 - UI/UX & Google Stitch Design*