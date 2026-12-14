# Responsive Design - التصميم المتجاوب

> **المرحلة**: Phase 06 - UI/UX & Google Stitch Design
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: DESIGN_SYSTEM.md، COMPONENTS.md

---

## 1. Overview - نظرة عامة

نظام التصميم يتبنى نهج **Mobile-First** مع نقاط كسر (Breakpoints) محددة تدعم جميع أحجام الشاشات من الهواتف الصغيرة إلى شاشات العرض الكبيرة (Projectors/TVs) المستخدمة في تطبيق الليتورجيا.

---

## 2. Breakpoint System - نظام نقاط الكسر

### 2.1 Breakpoint Definitions

```css
:root {
  /* Mobile First Breakpoints */
  --bp-xs: 320px;    /* Extra Small - هواتف صغيرة جداً */
  --bp-sm: 640px;    /* Small - هواتف كبيرة / أفقية */
  --bp-md: 768px;    /* Medium - أجهزة لوحية (Portrait) */
  --bp-lg: 1024px;   /* Large - أجهزة لوحية (Landscape) / لابتوبات صغيرة */
  --bp-xl: 1280px;   /* XL - ديسكتوب قياسي */
  --bp-2xl: 1536px;  /* 2XL - ديسكتوب كبير */
  --bp-3xl: 1920px;  /* 3XL - شاشات عرض واسعة / بروجيكتور */
  --bp-4xl: 2560px;  /* 4XL - شاشات 4K / عرض كنسي */
}

/* Container Max Widths */
--container-xs: 100%;
--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1280px;
--container-2xl: 1400px;
--container-full: 100%;
```

### 2.2 Media Query Usage

```css
/* Tailwind-style (Utility-first) */
@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
@media (min-width: 1536px) { /* 2xl */ }
@media (min-width: 1920px) { /* 3xl */ }

/* Container Queries (Modern - Component-level) */
@container (min-width: 320px) { /* xs */ }
@container (min-width: 640px) { /* sm */ }
@container (min-width: 768px) { /* md */ }
@container (min-width: 1024px) { /* lg */ }
```

### 2.3 Breakpoint Tokens for JavaScript

```typescript
// useBreakpoint hook
type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';

const BREAKPOINTS: Record<Breakpoint, number> = {
  xs: 320,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
  '3xl': 1920,
  '4xl': 2560,
};

const BREAKPOINT_NAMES: Breakpoint[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'];
```

---

## 3. Device Categories & Target Devices - فئات الأجهزة المستهدفة

| الفئة | النطاق | الأجهزة النموذجية | التطبيقات المستهدفة |
|--------|--------|------------------|-------------------|
| **Mobile** | 320px - 639px | iPhone SE، Android الصغير | جميع التطبيقات |
| **Mobile Large** | 640px - 767px | iPhone Plus/Max، Android كبير | جميع التطبيقات |
| **Tablet Portrait** | 768px - 1023px | iPad، Android Tablet | Controller، Deacons، Synaxarion |
| **Tablet Landscape / Small Laptop** | 1024px - 1279px | iPad Pro، Surface، Laptop 13" | Controller، Deacons، Synaxarion |
| **Desktop** | 1280px - 1535px | Monitor 1080p، Laptop 15" | Controller (أساسي) |
| **Large Desktop** | 1536px - 1919px | Monitor 1440p، Ultrawide | Controller، Liturgy Prep |
| **Presentation / Projector** | 1920px - 2559px | Projector 1080p، TV، Church Display | **Liturgy Presentation** |
| **4K Display** | 2560px+ | 4K Monitor، Large TV | Liturgy Presentation |

---

## 4. Layout Adaptation Patterns - أنماط تكييف التخطيط

### 4.1 Navigation Patterns

| الحجم | نمط التنقل |
|-------|------------|
| **Mobile (< md)** | Bottom Navigation Bar (5 items max) + Hamburger Menu → Sheet |
| **Tablet (md - lg)** | Collapsible Sidebar (Icon-only when collapsed) + Top Bar |
| **Desktop (≥ xl)** | Full Sidebar (Permanent) + Top Bar |
| **Presentation** | Hidden (Auto-hide) أو Remote Control فقط |

```tsx
// Responsive Navigation Component
const Navigation = () => {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint === 'xs' || breakpoint === 'sm';
  const isTablet = breakpoint === 'md';
  
  if (isMobile) return <BottomNav />;
  if (isTablet) return <CollapsibleSidebar />;
  return <FullSidebar />;
};
```

### 4.2 Sidebar Behavior

```css
/* Sidebar States by Breakpoint */
.sidebar {
  /* Mobile: Hidden, opens as Sheet */
  @media (max-width: 767px) {
    position: fixed;
    inset-inline-start: 0;
    top: 0;
    bottom: 0;
    z-index: var(--z-index-70);
    transform: translateX(-100%);
    transition: transform var(--transition-normal);
  }
  
  /* Tablet: Collapsible (64px vs 280px) */
  @media (min-width: 768px) and (max-width: 1023px) {
    width: var(--sidebar-width-collapsed, 64px);
    &:not(.collapsed) { width: var(--sidebar-width, 280px); }
  }
  
  /* Desktop: Always expanded */
  @media (min-width: 1024px) {
    width: var(--sidebar-width, 280px);
  }
}
```

### 4.3 Grid Systems

```css
/* Responsive Grid - CSS Grid with Auto-fit */
.grid-responsive {
  display: grid;
  gap: var(--layout-gutter);
  
  /* Mobile: 1 column */
  grid-template-columns: 1fr;
  
  /* Tablet: 2 columns */
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  /* Desktop: 3-4 columns */
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
  
  /* Large: 4-5 columns */
  @media (min-width: 1536px) {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* Auto-fit for dynamic content (Cards) */
.grid-auto-fit {
  display: grid;
  gap: var(--layout-gutter);
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}

/* Dashboard Stats Grid */
.stats-grid {
  display: grid;
  gap: var(--layout-gutter);
  grid-template-columns: 1fr;                    /* Mobile: 1 col */
  @media (min-width: 640px) { grid-template-columns: repeat(2, 1fr); }  /* 2 cols */
  @media (min-width: 1024px) { grid-template-columns: repeat(4, 1fr); } /* 4 cols */
  @media (min-width: 1536px) { grid-template-columns: repeat(5, 1fr); } /* 5 cols */
}
```

### 4.4 Container Padding

```css
.page-container {
  width: 100%;
  max-width: var(--container-2xl);
  margin-inline: auto;
  padding-inline: var(--container-padding-mobile);  /* 16px */
  
  @media (min-width: 768px) {
    padding-inline: var(--container-padding-tablet); /* 24px */
  }
  
  @media (min-width: 1280px) {
    padding-inline: var(--container-padding-desktop); /* 32px */
  }
}
```

---

## 5. Component Responsive Behavior - سلوك المكونات المتجاوب

### 5.1 DataTable

| الحجم | السلوك |
|-------|---------|
| **Mobile** | Horizontal Scroll (cards view) أو Column Toggle |
| **Tablet** | 4-6 أعمدة مرئية، Horizontal Scroll للباقي |
| **Desktop** | جميع الأعمدة، Column Resizing، Sticky First/Last |
| **Large** | جميع الأعمدة مع عرض كامل |

```tsx
<DataTable
  columns={columns}
  data={data}
  responsive={{
    xs: 'cards',           // Card layout
    sm: 'scroll',          // Horizontal scroll
    md: 'scroll',          // Horizontal scroll
    lg: 'full',            // Full table
    xl: 'full',
  }}
  columnVisibility={{
    mobile: ['name', 'phone', 'actions'],      // Essential only
    tablet: ['name', 'phone', 'email', 'class', 'actions'],
    desktop: 'all',
  }}
/>
```

**Card Layout (Mobile):**
```tsx
// يتحول كل صف إلى Card
<MemberCard 
  variant="detailed" 
  showActions={true}
  onClick={handleView}
/>
```

### 5.2 Forms

```tsx
// Responsive Form Layout
<Form>
  {/* Mobile: Stacked */}
  <FormField name="firstName" label="الاسم الأول">
    <Input />
  </FormField>
  <FormField name="lastName" label="الاسم الأخير">
    <Input />
  </FormField>
  
  {/* Tablet+: Side by side */}
  <FormField 
    name="firstName" 
    label="الاسم الأول" 
    layout="horizontal" 
    labelWidth="140px"
    responsive={{ md: 'horizontal', default: 'vertical' }}
  >
    <Input />
  </FormField>
  
  {/* Grid for multiple fields */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    <FormField name="city" label="المدينة"><Input /></FormField>
    <FormField name="area" label="المنطقة"><Input /></FormField>
    <FormField name="street" label="الشارع"><Input /></FormField>
  </div>
</Form>
```

### 5.3 Modals vs Sheets

```tsx
// Responsive: Modal on Desktop, Sheet on Mobile
const ResponsiveDialog = ({ children, ...props }) => {
  const isMobile = useMediaQuery('(max-width: 767px)');
  
  if (isMobile) {
    return (
      <Sheet {...props} side="bottom" size="full">
        <SheetContent>{children}</SheetContent>
      </Sheet>
    );
  }
  
  return (
    <Dialog {...props} size="lg">
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
};

// Usage - نفس API
<ResponsiveDialog open={isOpen} onOpenChange={setIsOpen}>
  <MemberForm />
</ResponsiveDialog>
```

### 5.4 Tables - Table Patterns

| Pattern | الوصف | الاستخدام |
|---------|--------|----------|
| **Full Table** | جميع الأعمدة مرئية | Desktop (≥ lg) |
| **Priority Columns** | إخفاء أعمدة منخفضة الأولوية | Tablet (md) |
| **Card View** | كل صف = Card | Mobile (< md) |
| **Horizontal Scroll** | Scroll أفقي مع أعمدة ثابتة | Tablet مع بيانات كثيرة |
| **Expandable Rows** | صف أساسي + تفاصيل قابلة للتوسيع | جميع الأحجام |

```tsx
// Column Priority System
const columns = [
  { key: 'name', priority: 'critical', minWidth: '150px' },      // Always visible
  { key: 'phone', priority: 'high', minWidth: '120px' },         // Visible ≥ sm
  { key: 'email', priority: 'medium', minWidth: '180px' },       // Visible ≥ md
  { key: 'address', priority: 'low', minWidth: '200px' },        // Visible ≥ lg
  { key: 'actions', priority: 'critical', width: '100px', sticky: 'end' }, // Always
];
```

### 5.5 Charts

```tsx
// Responsive Chart Sizing
<LineChart
  data={data}
  width="100%"
  height={useMediaQuery('(max-width: 639px)') ? 250 : 
          useMediaQuery('(max-width: 1023px)') ? 300 : 
          400}
  responsive={{
    // Hide legend on mobile
    legend: { show: !isMobile },
    // Simplify tooltip
    tooltip: { 
      content: isMobile ? <SimpleTooltip /> : <DetailedTooltip />,
    },
    // Reduce data points on small screens
    dataPoints: isMobile ? 20 : 100,
  }}
/>
```

### 5.6 Rich Text Editor

```tsx
<RichTextEditor
  toolbarConfig={{
    mobile: 'minimal',      // Bold, Italic, Bullet فقط
    tablet: 'standard',     // + Headings, Links, Images
    desktop: 'full',        // + Tables, Code, Church extensions
  }}
  // Mobile: Bottom toolbar (Sheet)
  // Desktop: Top toolbar
  toolbarPosition={isMobile ? 'bottom' : 'top'}
/>
```

---

## 6. Typography Responsive - طباعة متجاوبة

### 6.1 Fluid Typography (CSS Clamp)

```css
:root {
  /* Fluid Type Scale - يتغير بسلاسة مع عرض الشاشة */
  --text-display-xl: clamp(2.5rem, 5vw + 1rem, 4.5rem);
  --text-display-lg: clamp(2rem, 4vw + 0.5rem, 3.5rem);
  --text-display-md: clamp(1.75rem, 3vw + 0.5rem, 2.5rem);
  --text-display-sm: clamp(1.5rem, 2vw + 0.5rem, 2rem);
  
  --text-heading-xl: clamp(1.5rem, 2vw + 0.5rem, 1.75rem);
  --text-heading-lg: clamp(1.25rem, 1.5vw + 0.5rem, 1.5rem);
  --text-heading-md: clamp(1.125rem, 1vw + 0.5rem, 1.25rem);
  --text-heading-sm: clamp(1rem, 0.5vw + 0.75rem, 1.125rem);
  
  --text-body-lg: clamp(1rem, 0.5vw + 0.75rem, 1.125rem);
  --text-body-md: clamp(0.875rem, 0.25vw + 0.75rem, 1rem);
  --text-body-sm: clamp(0.8125rem, 0.125vw + 0.75rem, 0.875rem);
  --text-body-xs: clamp(0.75rem, 0.1vw + 0.65rem, 0.8125rem);
  
  /* Line Heights متجاوبة */
  --leading-tight: 1.2;
  --leading-normal: 1.5;
  --leading-relaxed: 1.75;
  
  /* Arabic needs more line height */
  [dir="rtl"] {
    --leading-normal: 1.75;
    --leading-relaxed: 2;
  }
}
```

### 6.2 Font Scale User Preference

```tsx
// User can scale font globally (0.875 - 1.5)
const FontScalerProvider = ({ children }) => {
  const [scale, setScale] = usePersistedState('church-font-scale', 1);
  
  useEffect(() => {
    document.documentElement.style.setProperty('--font-scale', scale);
  }, [scale]);
  
  return (
    <FontScaleContext.Provider value={{ scale, setScale }}>
      {children}
    </FontScaleContext.Provider>
  );
};

// Applied to all typography
:root {
  --font-scale: 1; /* Default */
}

* {
  font-size: calc(var(--base-font-size) * var(--font-scale));
}
```

---

## 7. Spacing Responsive - مسافات متجاوبة

```css
:root {
  /* Responsive Spacing - يتغير مع breakpoint */
  --space-section-xs: clamp(1.5rem, 3vw, 3rem);      /* بين Sections */
  --space-section-sm: clamp(2rem, 4vw, 4rem);
  --space-section-md: clamp(3rem, 5vw, 6rem);
  --space-section-lg: clamp(4rem, 6vw, 8rem);
  
  --space-component-xs: clamp(0.75rem, 1.5vw, 1rem);  /* داخل المكونات */
  --space-component-sm: clamp(1rem, 2vw, 1.5rem);
  --space-component-md: clamp(1.5rem, 2.5vw, 2rem);
  --space-component-lg: clamp(2rem, 3vw, 3rem);
  
  /* Container Padding */
  --container-padding: clamp(1rem, 3vw, 2rem);
}
```

---

## 8. Image & Media Responsive - صور ووسائط متجاوبة

### 8.1 Responsive Images

```tsx
// Next.js Image Component مع Responsive
<Image
  src={member.imageUrl}
  alt={member.fullName}
  fill
  sizes="
    (max-width: 639px) 100vw,
    (max-width: 1023px) 50vw,
    (max-width: 1535px) 33vw,
    25vw
  "
  className="object-cover"
  placeholder="blur"
  blurDataURL={blurDataUrl}
/>

// Picture Element للـ Art Direction
<picture>
  <source media="(max-width: 639px)" srcSet={mobileImage} />
  <source media="(max-width: 1023px)" srcSet={tabletImage} />
  <img src={desktopImage} alt="Description" />
</picture>
```

### 8.2 Avatar Responsive Sizes

```tsx
const AVATAR_SIZES = {
  xs: 24,   // Mobile compact
  sm: 32,   // Mobile default
  md: 40,   // Tablet
  lg: 48,   // Desktop
  xl: 64,   // Large Desktop
  xxl: 96,  // Presentation
};

const getResponsiveAvatarSize = (breakpoint: Breakpoint) => {
  switch (breakpoint) {
    case 'xs': return AVATAR_SIZES.xs;
    case 'sm': return AVATAR_SIZES.sm;
    case 'md': return AVATAR_SIZES.md;
    case 'lg': return AVATAR_SIZES.lg;
    case 'xl': return AVATAR_SIZES.xl;
    default: return AVATAR_SIZES.xxl;
  }
};
```

---

## 9. Application-Specific Responsive Strategies

### 9.1 Controller App (School Management)

| الشاشة | Mobile | Tablet | Desktop | Large |
|--------|--------|--------|---------|-------|
| **Dashboard** | Stats Cards (2 cols) → Scroll | 3-4 cols | 4-5 cols | 5-6 cols |
| **Members List** | Card View | Table (Priority cols) | Full Table + Virtualization | Full Table |
| **Member Detail** | Sheet (Bottom) | Modal (Side) | Modal (Center) | Modal (Large) |
| **Add Member (14-step)** | Stepper (1 step at a time) | 2-3 steps visible | 3-4 steps visible | All steps sidebar |
| **Classes** | Card Grid | Table | Table + Sidebar | Table + Details Panel |
| **Events** | Card Stack | Calendar View (Month) | Calendar (Month/Week/Day) | Multi-view |
| **Attendance** | Kiosk Mode (Full) | Kiosk + Manual | Split View | Multi-session |
| **Exams/Grades** | Card List | Table | Spreadsheet-like | Full Grid |
| **Reports** | Card Stack | Table + Charts | Dashboard + Charts | Multi-panel |

### 9.2 Deacons Website (Public)

| الشاشة | Mobile | Tablet | Desktop |
|--------|--------|--------|---------|
| **Home** | Hero Stacked، Sections Stacked | Hero Side-by-side، 2-col Grid | Hero + Sidebar، Multi-col |
| **Pages (CMS)** | Single Column | Single Column (Max Width) | Centered (Max 800px) |
| **News/Events** | Card Stack | 2-col Grid | 3-col Grid |
| **Media Gallery** | Masonry 1-col | Masonry 2-col | Masonry 3-4 col |
| **Navigation** | Hamburger → Sheet | Horizontal (Condensed) | Full Horizontal |

### 9.3 Liturgy Presentation (Church Displays)

| الوضع | Mobile/Tablet | Desktop | Projector/TV |
|-------|--------------|---------|--------------|
| **Control/Prep** | Full App (Touch) | Full App (Mouse/Keyboard) | Hidden |
| **Display Mode** | Single Slide | Single/Dual/Triple | Full Screen |
| **Font Scale** | User Controlled | User Controlled | **Max (1.5-2x)** |
| **High Contrast** | Toggle | Toggle | **Forced ON** |
| **Remote Control** | Mobile Web App | Mobile Web App | N/A |
| **Multi-screen** | N/A | BroadcastChannel | BroadcastChannel |

```tsx
// Liturgy Responsive Config
const LITURGY_RESPONSIVE_CONFIG = {
  // Preparation Mode (Controller)
  prep: {
    mobile: { layout: 'stacked', sidebar: 'sheet' },
    tablet: { layout: 'split', sidebar: 'collapsible' },
    desktop: { layout: 'split', sidebar: 'permanent' },
  },
  
  // Presentation Mode (Display)
  presentation: {
    monitor: { 
      fontScale: 1.25, 
      highContrast: false, 
      mode: 'single' 
    },
    projector: { 
      fontScale: 1.75, 
      highContrast: true, 
      mode: 'projector' 
    },
    tv: { 
      fontScale: 1.5, 
      highContrast: true, 
      mode: 'single' 
    },
    '4k': { 
      fontScale: 2, 
      highContrast: true, 
      mode: 'single' 
    },
  },
};
```

### 9.4 Synaxarion Website (Daily Readings)

| الشاشة | Mobile | Tablet | Desktop |
|--------|--------|--------|---------|
| **Daily Reading** | Full Stack (Feast → Fast → Saint → Readings) | 2-col (Left: Calendar, Right: Content) | 3-col (Calendar, Content, Sidebar) |
| **Calendar View** | Month Scroll | Month Grid | Month Grid + Mini Cal |
| **Search** | Modal/Sheet | Modal | Inline/Modal |
| **Saint Profile** | Sheet (Bottom) | Modal | Modal/Sidebar |

---

## 10. Touch vs Mouse Interactions - تفاعلات اللمس مقابل الماوس

### 10.1 Touch Targets

```css
:root {
  /* Minimum Touch Targets (WCAG) */
  --touch-target-min: 44px;      /* 44x44px minimum */
  --touch-target-comfortable: 48px; /* 48x48px recommended */
  --touch-target-large: 56px;    /* للكيوسك/الشاشات الكبيرة */
}

/* تطبيق على جميع العناصر التفاعلية */
button,
[role="button"],
a,
input,
select,
textarea,
[tabindex]:not([tabindex="-1"]) {
  min-height: var(--touch-target-min);
  min-width: var(--touch-target-min);
}

/* Kiosk Mode - أهداف أكبر */
[data-kiosk="true"] button,
[data-kiosk="true"] [role="button"] {
  min-height: var(--touch-target-large);
  min-width: var(--touch-target-large);
  padding: var(--space-4) var(--space-6);
}
```

### 10.2 Hover vs Touch States

```css
/* Hover فقط للأجهزة ذات الماوس */
@media (hover: hover) and (pointer: fine) {
  .button:hover { /* hover styles */ }
  .card:hover { /* hover styles */ }
  .row:hover { /* hover styles */ }
}

/* Touch devices - لا hover،-focus للتفاعل */
@media (hover: none) and (pointer: coarse) {
  .button:active { /* active styles */ }
  .card:active { /* active styles */ }
  
  /* إزالة hover غير المرغوب على اللمس */
  .button:hover { /* no styles */ }
}
```

### 10.3 Gesture Support

```tsx
// Swipe gestures للـ Mobile
const useSwipe = (onSwipeLeft, onSwipeRight, threshold = 50) => {
  const [touchStart, setTouchStart] = useState<number | null>(null);
  
  const onTouchStart = (e: TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };
  
  const onTouchEnd = (e: TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > threshold) {
      diff > 0 ? onSwipeLeft() : onSwipeRight();
    }
    setTouchStart(null);
  };
  
  return { onTouchStart, onTouchEnd };
};

// Usage في Carousel/Slides
<LiturgySlides 
  onTouchStart={touchStart}
  onTouchEnd={touchEnd}
/>
```

---

## 11. Orientation Handling - التعامل مع الاتجاه

```css
/* Portrait vs Landscape */
@media (orientation: portrait) {
  .sidebar { /* Mobile sidebar behavior */ }
  .keyboard-aware { padding-bottom: env(keyboard-inset-height); }
}

@media (orientation: landscape) {
  .mobile-header { height: 48px; } /* أخصر */
  .bottom-nav { /* قد يختفي */ }
  
  /* Tablet Landscape = Desktop-like */
  @media (min-width: 768px) {
    .sidebar { width: 280px; }
  }
}

/* Viewport Units for Mobile Browser Chrome */
.mobile-full-height {
  height: 100vh; /* Fallback */
  height: 100dvh; /* Dynamic viewport height */
  height: 100svh; /* Small viewport height (keyboard closed) */
  height: 100lvh; /* Large viewport height (keyboard open) */
}
```

---

## 12. Performance Optimization - تحسين الأداء

### 12.1 Responsive Images Loading

```tsx
// Lazy Loading مع Priority
<Image
  src={src}
  alt={alt}
  loading={isAboveFold ? 'eager' : 'lazy'}
  priority={isAboveFold}
  placeholder="blur"
  blurDataURL={blurDataUrl}
  sizes={sizes}
/>

// Preload Critical Images
<head>
  <link rel="preload" as="image" href={heroImage} />
  <link rel="preload" as="image" href={logoImage} />
</head>
```

### 12.2 Code Splitting by Breakpoint

```tsx
// Dynamic Import للـ Heavy Components
const HeavyChart = dynamic(() => import('./HeavyChart'), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});

// Conditional Rendering
const Dashboard = () => {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  
  return (
    <>
      <StatsCards />
      {isDesktop && <HeavyChart />} {/* Only on Desktop */}
      <RecentActivity />
    </>
  );
};
```

### 12.3 CSS Containment

```css
/* Contain Layout/Paint/Style للـ Components المستقلة */
.data-table { contain: layout paint style; }
.card { contain: layout paint; }
.chart { contain: layout paint; }
.modal { contain: layout paint style size; }
```

---

## 13. Testing Responsive Design - اختبار التصميم المتجاوب

### 13.1 Device Testing Matrix

| الجهاز | المتصفح | الأحجام للاختبار |
|---------|---------|-----------------|
| **iPhone SE** | Safari | 375x667 |
| **iPhone 14 Pro** | Safari | 393x852 |
| **iPhone 14 Pro Max** | Safari | 430x932 |
| **Android Small** | Chrome | 360x640 |
| **Android Large** | Chrome | 412x915 |
| **iPad** | Safari | 768x1024 |
| **iPad Pro** | Safari | 1024x1366 |
| **Desktop 1080p** | Chrome/Firefox/Safari/Edge | 1920x1080 |
| **Desktop 1440p** | Chrome/Firefox/Safari/Edge | 2560x1440 |
| **Projector 1080p** | Chrome/Edge | 1920x1080 |
| **4K Display** | Chrome/Edge | 3840x2160 |

### 13.2 Automated Testing

```typescript
// Playwright Visual Regression
import { test, expect } from '@playwright/test';

const viewports = [
  { name: 'mobile', width: 375, height: 667 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1280, height: 720 },
  { name: 'large-desktop', width: 1920, height: 1080 },
  { name: 'projector', width: 1920, height: 1080 },
];

for (const viewport of viewports) {
  test(`Dashboard - ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/dashboard');
    await expect(page).toHaveScreenshot(`dashboard-${viewport.name}.png`);
  });
}
```

### 13.3 Manual Testing Checklist

- [ ] جميع الصفحات تحمل دون أخطاء على جميع الأحجام
- [ ] التنقل يعمل (Hamburger → Sheet على Mobile، Sidebar على Desktop)
- [ ] الجداول تتحول لـ Cards على Mobile
- [ ] النماذج تتكدس عمودياً على Mobile
- [ ] Modals تصبح Sheets على Mobile
- [ ] الصور تتكيف دون تشويه
- [ ] النصوص مقروءة (لا Overflow، لا صغر شديد)
- [ ] أهداف اللمس ≥ 44px
- [ ] لا Scroll أفقي غير مقصود
- [ ] الوضع الداكن/الفاتح يعمل على جميع الأحجام
- [ ] الثيمات الليتورجية تظهر بشكل صحيح
- [ ] High Contrast يعمل على Projector
- [ ] RTL/LTR يعمل على جميع الأحجام
- [ ] Keyboard Navigation يعمل على Desktop
- [ ] Touch Gestures يعمل على Mobile/Tablet

---

## 14. Implementation Checklist - قائمة التحقق من التنفيذ

### Core Responsive System
- [ ] Breakpoint Tokens معرفة في CSS و JS
- [ ] Container Queries مدعومة (مع Fallback)
- [ ] Fluid Typography مع clamp()
- [ ] Responsive Spacing Tokens
- [ ] Touch Targets ≥ 44px
- [ ] Hover/Focus States صحيحة لكل جهاز

### Layout Components
- [ ] AppLayout متجاوب (Sidebar behavior)
- [ ] DashboardLayout متجاوب (Stats Grid)
- [ ] AuthLayout متجاوب (Centered/Stacked)
- [ ] PresentationLayout مخصص لكل Display Mode

### Components
- [ ] DataTable: Cards/Scroll/Full حسب الحجم
- [ ] Forms: Stacked/Horizontal/Grid
- [ ] Modals ↔ Sheets تلقائي
- [ ] Tables: Priority Columns
- [ ] Charts: Responsive sizing/data
- [ ] RichTextEditor: Toolbar متجاوب
- [ ] Navigation: Bottom Nav / Sidebar

### Application-Specific
- [ ] Controller: جميع الشاشات مختبرة
- [ ] Deacons Website: Public pages محسنة
- [ ] Liturgy: Presentation Modes معرفة
- [ ] Synaxarion: Reading layouts متجاوبة

### Testing
- [ ] Visual Regression Tests
- [ ] Device Matrix Testing
- [ ] Accessibility Testing لكل حجم
- [ ] Performance Testing (LCP، CLS)

---

## 15. Future Considerations - اعتبارات مستقبلية

| الميزة | الوصف | الأولوية |
|--------|---------|----------|
| **Container Queries Full Support** | Component-level responsive بدون Media Queries | عالية |
| **CSS Subgrid** | نested Grids محاذاة | متوسطة |
| **Anchor Positioning** | Tooltips/Popovers بدون JavaScript | متوسطة |
| **View Transitions API** | Page Transitions سلسة | منخفضة |
| **Scroll-driven Animations** | Animations مربوطة بالتمرير | منخفضة |
| **Preferred Contrast** | `prefers-contrast: more` دعم | عالية |
| **Color Scheme per Component** | `color-scheme` per component | متوسطة |

---

*تم إنشاؤه في: 2026-11-27 | Phase 06 - UI/UX & Google Stitch Design*