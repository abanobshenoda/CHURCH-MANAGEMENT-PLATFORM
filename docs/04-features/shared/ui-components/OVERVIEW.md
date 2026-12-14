# Shared UI Components Library - مكتبة مكونات واجهة المستخدم المشتركة

> **الميزة**: Shared UI Components Library
> **التطبيق**: Shared (مكتبة مكونات موحدة لجميع التطبيقات)
> **الأولوية**: 🔴 Critical
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة
> **الأساس**: shadcn/ui مخصص مع Tailwind v4 CSS-first، يدعم RTL/LTR، Dark/Light، Liturgical Theming

---

## 1. Overview
مكتبة مكونات موحدة (`@church/ui-components`) مبنية على **shadcn/ui** و **Radix UI** primitives، مخصصة لاحتياجات المشروع: دعم **العربية RTL**، **القبطية**، **Dark/Light themes**، **Liturgical Theming**، **Modal vs Bottom Sheet** responsive behavior، و **Accessibility (WCAG 2.1 AA)**.

---

## 2. Business Purpose
- **اتساق بصري**: نفس المكونات عبر 4 تطبيقات
- **تطوير سريع**: مكونات جاهزة، قابلة للتخصيص
- **صيانة مركزية**: إصلاح مرة واحدة ينعكس على الجميع
- **إمكانية الوصول**: WCAG 2.1 AA من الصندوق
- **دعم ثنائي الاتجاه**: RTL/LTR سلس مع تبديل فوري

---

## 3. Users and Permissions

| المستخدم | الاستخدام |
|----------|----------|
| **مطورو Frontend** | استيراد واستخدام المكونات في جميع التطبيقات |
| **مصممو UI/UX** | تخصيص Design Tokens، المساهمة بمكونات جديدة |
| **QA** | اختبار المكونات مرة واحدة في Storybook |

---

## 4. User Journey (مطور يستخدم المكتبة)

```
1. يثبت الحزمة: bun add @church/ui-components
2. يستورد: import { Button, DataTable, Modal, FormField } from '@church/ui-components'
3. يستخدم في صفحة: <Button variant="liturgical">حفظ</Button> → يطبق ثيم الموسم تلقائياً
4. يخصص: يمتد المكون عبر ClassName أو Variants
5. يختبر: يشغل Storybook → يرى جميع Variants، States، RTL/LTR
```

---

## 5. UI Components Catalog

### 5.1 Layout & Navigation
| المكون | الوصف | Variants |
|----------|-------|----------|
| **AppLayout** | Layout موحد: Header، Sidebar/Nav، Main، Footer | Controller، Deacons، Liturgy، Synaxarion |
| **Header** | Logo، Search، Notifications، Profile، Language، Theme، Liturgical Indicator | Fixed، Sticky |
| **Sidebar** | Nav Menu مع Collapse، Groups، Badges، Icons | Permanent، Collapsible، Off-canvas (Mobile) |
| **Breadcrumb** | مسار التنقل مع روابط، أيقونة Home | مع/بدون أيقونات |
| **Tabs** | تبويبات أفقية/رأسية، Keyboard navigation | Line، Enclosed، Soft |

### 5.2 Data Display
| المكون | الوصف | Variants |
|----------|-------|----------|
| **DataTable** | جدول قوي: Sort، Filter، Pagination، Selection، Virtualization، Column Resize، Export | Dense، Striped، Hover، Card View (Mobile) |
| **Card** | بطاقة موحدة: Header، Content، Footer، Image، Actions | Elevated، Outlined، Filled، Liturgical |
| **StatBlock** | كتلة إحصائية: Label، Value، Trend، Icon، Color | Primary، Secondary، Liturgical، With Chart |
| **Avatar** | صورة دائرية مع Fallback (Initials، Icon)، Status Badge | Sizes: xs, sm, md, lg, xl، Group |
| **Badge** | تسمية صغيرة: Status، Count، Label | Dot، Soft، Outline، Liturgical Season |
| **Timeline** | خط زمني عمودي: Events، Dates، Icons | Alternating، One-sided |
| **Calendar** | تقويم تفاعلي: Month/Week/Day، Events، Selection، Coptic/Gregorian | Single، Range، Multi-date |

### 5.3 Form Components
| المكون | الوصف | Variants |
|----------|-------|----------|
| **FormField** | Wrapper موحد: Label، Input، Error، Hint، Required asterisk | Horizontal، Vertical |
| **Input** | نص، إيميل، رقم، بحث، Password مع Toggle | مع Icon، مع Clear Button |
| **Select** | اختيار أحادي/متعدد، Searchable، Grouped، Async Options | Native، Combobox، Multi |
| **DatePicker** | تاريخ واحد، نطاق، شهر/سنة، مع تقويم قبطي | Gregorian، Coptic، Hijri، Dual |
| **Textarea** | نص متعدد الأسطر، Auto-resize، Character Count | مع Toolbar (Tiptap) |
| **RichTextEditor** | محرر غني (Tiptap): Bold، Italic، Lists، Tables، Images، Code، RTL | Full، Minimal، Comment |
| **FileUpload** | Drag & Drop، Preview، Progress، Validation، Multiple | Image، Document، Media، Avatar |
| **Checkbox/Radio** | اختيار، Group، Indeterminate State | Standard، Card، Switch |
| **Switch** | Toggle On/Off، مع Label، Loading State | Default، With Description |
| **Slider/Range** | نطاق قيم، Steps، Marks، Dual Thumb | Continuous، Discrete |
| **Autocomplete** | بحث مع اقتراحات، Debounce، Grouped Results | Free Solo، Multiple |

### 5.4 Feedback & Overlays
| المكون | الوصف | Variants |
|----------|-------|----------|
| **Modal** | Desktop: Modal مركب، Focus Trap، ESC Close، Portal | Small، Medium، Large، Fullscreen، Form |
| **BottomSheet** | Mobile/Tablet: ينزلق من الأسفل، Drag Handle، Backdrop | Small، Medium، Large، Full |
| **Drawer** | لوحة جانبية: Sidebar، Filter Panel، Details | Left، Right، Overlay، Push |
| **Toast** | إشعارات مؤقتة: Success، Error، Warning، Info، Promise | Top-right، Bottom، Center |
| **Tooltip** | تلميح عند Hover/Focus، Arrow، Delay | Plain، Rich، Interactive |
| **Popover** | قائمة منبثقة: Menu، Profile، Actions | Trigger: Click، Hover |
| **AlertDialog** | تأكيد إجراء خطر: Delete، Confirm، Cancel | Destructive، Warning، Info |
| **Progress** | شريط تقدم: Determinate، Indeterminate، Circular، Steps | Linear، Circular، Steps |
| **Skeleton** | Loading Placeholders: Text، Card، Table، Chart | Pulse، Wave، Stable |
| **EmptyState** | حالة فارغة: Illustration، Title، Description، Action | Default، Search، Error، Custom |

### 5.5 Navigation & Actions
| المكون | الوصف | Variants |
|----------|-------|----------|
| **Button** | زر أساسي: Variants، Sizes، Loading، Icon، Full Width | Primary، Secondary، Outline، Ghost، Destructive، Liturgical |
| **ButtonGroup** | مجموعة أزرار متصلة | Horizontal، Vertical |
| **DropdownMenu** | قائمة إجراءات: Items، Submenus، Separators، Shortcuts | Align: Start، End، Center |
| **ContextMenu** | Click يمين: Actions، Copy، Paste، Delete | مع Icons، Shortcuts |
| **Pagination** | ترقيم صفحات: Numbers، Prev/Next، Page Size، Jump | Simple، Full، Infinite Scroll |
| **Stepper** | خطوات متسلسلة: Numbered، With Content، Validation | Horizontal، Vertical، Clickable |

### 5.6 Data Visualization
| المكون | الوصف | المكتبة |
|----------|-------|---------|
| **ChartCard** | بطاقة رسم بياني موحدة: Title، Actions، Legend، Responsive | Recharts |
| **LineChart** | رسم خطي: Multi-series، Tooltip، Brush، Zoom | Recharts |
| **BarChart** | رسم أعمدة: Stacked، Grouped، Horizontal | Recharts |
| **PieChart** | دائري/دونات: Labels، Legend، Animation | Recharts |
| **AreaChart** | مساحة: Gradient، Stacked | Recharts |
| **RadialChart** | دائري نصف/كامل: Progress، KPI | Recharts |

### 5.7 Specialized Components
| المكون | الوصف |
|----------|-------|
| **QRCodeDisplay** | عرض QR Code مع Logo في المنتصف، Download، Print |
| **QRScanner** | مسح QR عبر كاميرا (Web Camera API)، Overlay، Beep Sound |
| **NationalIDInput** | حقل رقم قومي مصري: Validation، Auto-extract Birthdate/Gender/Governorate |
| **CopticDateDisplay** | عرض تاريخ قبطي + ميلادي موازي، مع أيقونة تقويم |
| **LiturgicalSeasonIndicator** | أيقونة/شارة الموسم الحالي (صليب، نجمة، حمامة، تاج، إلخ) |
| **HighContrastToggle** | زر تبديل High Contrast Mode (Liturgy) |
| **FontScaler** | تكبير/تصغير خط مع أزرار A+/A-، Reset، Persisted |
| **KioskModeWrapper** | Fullscreen، Disable Context Menu، Disable Shortcuts، Touch Optimized |
| **BroadcastChannelSync** | مكون لمزامنة حالة عبر نوافذ/تبويبات (Multi-screen) |

---

## 6. Frontend Implementation

### 6.1 Package Structure
```
packages/ui-components/
├── src/
│   ├── index.ts                    # Barrel exports
│   ├── components/                 # مكونات فردية
│   │   ├── button/
│   │   ├── data-table/
│   │   ├── modal/
│   │   ├── bottom-sheet/
│   │   ├── form-field/
│   │   ├── date-picker/
│   │   ├── rich-text-editor/
│   │   ├── qr-code/
│   │   ├── qr-scanner/
│   │   ├── national-id-input/
│   │   ├── coptic-date-display/
│   │   ├── liturgical-indicator/
│   │   ├── high-contrast-toggle/
│   │   ├── font-scaler/
│   │   ├── kiosk-wrapper/
│   │   └── ...
│   ├── hooks/                      # Shared Hooks
│   │   ├── useModal.ts
│   │   ├── useBottomSheet.ts
│   │   ├── useToast.ts
│   │   ├── useDebounce.ts
│   │   ├── useMediaQuery.ts
│   │   └── useBroadcastChannel.ts
│   ├── utils/
│   │   ├── cn.ts                   # clsx + tailwind-merge
│   │   ├── formatters.ts           # Date، Number، Phone formatting
│   │   ├── validators.ts           # Zod helpers
│   │   └── constants.ts            # Breakpoints، Z-indices
│   ├── styles/
│   │   ├── globals.css             # CSS Variables، Base styles
│   │   ├── animations.css          # Transitions، Keyframes
│   │   └── scrollbar.css           # Custom Scrollbar
│   └── providers/
│       ├── ThemeProvider.tsx       # Liturgical + Dark/Light
│       ├── RTLProvider.tsx         # Direction Context
│       └── ToastProvider.tsx       # Toast Context
├── .storybook/                     # Storybook Config
├── tailwind.css                    # Tailwind v4 CSS-first (لا config.js)
└── package.json
```

### 6.2 Design Tokens (CSS Variables)
```css
/* packages/ui-components/styles/globals.css */
@import '@church/liturgical-theming/styles/globals.css';

:root {
  /* Spacing Scale */
  --space-0: 0;
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  
  /* Border Radius */
  --radius-sm: 0.25rem;   /* 4px */
  --radius-md: 0.375rem;  /* 6px */
  --radius-lg: 0.5rem;    /* 8px */
  --radius-xl: 0.75rem;   /* 12px */
  --radius-2xl: 1rem;     /* 16px */
  --radius-full: 9999px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1);
  
  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 200ms ease;
  --transition-slow: 300ms ease;
  
  /* Z-Indices */
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-fixed: 300;
  --z-modal-backdrop: 400;
  --z-modal: 500;
  --z-popover: 600;
  --z-toast: 700;
  --z-tooltip: 800;
  
  /* Breakpoints (Tailwind v4) */
  --bp-xs: 0;
  --bp-sm: 640px;
  --bp-md: 768px;
  --bp-lg: 1024px;
  --bp-xl: 1280px;
  --bp-2xl: 1536px;
}

/* Dark Mode (يتم حقنه عبر Liturgical Theming) */
.dark {
  /* يتم ملؤه تلقائياً من Liturgical Theming */
}

/* RTL Support */
[dir="rtl"] {
  /* Logical Properties تستخدم تلقائياً: margin-inline-start، padding-inline-end، إلخ */
}
```

### 6.3 Modal vs Bottom Sheet Logic
```typescript
// packages/ui-components/src/hooks/useModalOrSheet.ts
import { useMediaQuery } from './useMediaQuery';

export function useModalOrSheet() {
  const isMobile = useMediaQuery('(max-width: 767px)');  // < md
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)'); // md - lg
  
  // كما في .docx: Desktop = Modal، Tablet/Mobile = Bottom Sheet
  const variant = isMobile || isTablet ? 'bottom-sheet' : 'modal';
  
  return { variant, isMobile, isTablet };
}

// Usage في компонентات:
function MemberForm() {
  const { variant } = useModalOrSheet();
  
  return variant === 'modal' ? (
    <Modal>...</Modal>
  ) : (
    <BottomSheet>...</BottomSheet>
  );
}
```

---

## 7. Backend Implementation
لا يوجد Backend مباشر لهذه المكتبة، لكن:
// - API لـ Theme Builder (في Liturgical Theming)
// - API لـ File Upload (تستخدم FileUpload component)
// - API لـ QR Generation (تستخدم QRCodeDisplay)

---

## 8. Database Requirements
لا نماذج قاعدة بيانات مباشرة، لكن:
// - `LiturgicalTheme` (في Liturgical Theming)
// - `MediaFile` files table (للـ FileUpload)

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-UI-01 | **Mobile First**: جميع المكونات مصممة Mobile First، ثم Desktop |
| BR-UI-02 | **Modal vs Sheet**: Desktop (≥1024px) = Modal، Tablet/Mobile (<1024px) = Bottom Sheet |
| BR-UI-03 | **RTL/LTR**: استخدام Logical Properties فقط، لا hardcoded left/right |
| BR-UI-04 | **Dark/Light**: عبر CSS Variables، لا Tailwind `dark:` classes مباشرة |
| BR-UI-05 | **Liturgical Theming**: جميع الألوان عبر `--liturgical-*` CSS Variables |
| BR-UI-06 | **Accessibility**: جميع المكونات التفاعلية: Focus Visible، ARIA Labels، Keyboard Nav |
| BR-UI-07 | **Touch Targets**: ≥ 44x44px على Mobile/Tablet |
| BR-UI-08 | **Consistent Spacing**: استخدام `--space-*` Scale فقط |
| BR-UI-09 | **Animation Respect**: احترام `prefers-reduced-motion` |
| BR-UI-10 | **Font Scaling**: دعم تكبير الخط (Root font-size متغير) |

---

## 10. Validation
- **TypeScript**: Strict typing لجميع Props، Variants، Events
- **Zod**: Validation Schemas للـ Form Components
- **Storybook Controls**: Testing جميع Variants/States بصرياً

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **Nested Modals** | Stack management، ز-إندكس متزايد، Focus Trap لكل Modal |
| **Modal + Bottom Sheet معاً** | لا يحدثان معاً، Logic يمنع التداخل |
| **RTL مع Icons** | أيقونات اتجاهية (Chevron، Arrow) تنقلب تلقائياً |
| **Long Content في Modal** | Scroll داخل Modal، Header/Footer Fixed |
| **Virtual Keyboard على Mobile** | Bottom Sheet يتعدى فوق الكيبورد، أو يقلص ارتفاع |
| **Orientation Change** | إعادة حساب الأبعاد، Bottom Sheet يتكيف |
| **Multiple Toasts** | Queue مع Limit (5)، Auto-dismiss، Pause on Hover |

---

## 12. Required Packages

| الحزمة | الغرض | نوع |
|---------|-------|-----|
| `@radix-ui/react-*` | Primitives غير مصممة (Dialog، Select، Tabs، إلخ) | Production |
| `lucide-react` | أيقونات موحدة | Production |
| `clsx` + `tailwind-merge` | Dynamic Class Names | Production |
| `zod` | Form Validation | Production |
| `react-hook-form` | Form State Management | Production |
| `@hookform/resolvers` | Zod Resolver | Production |
| `@tiptap/react` + Extensions | Rich Text Editor | Production |
| `recharts` | Charts | Production |
| `qrcode` + `@zxing/library` | QR Generation/Scanning | Production |
| `date-fns` | Date Formatting | Production |
| `clsx` | Conditional Classes | Production |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **Storybook** | توثيق بصري، Testing جميع Variants/States، RTL/LTR Toggle |
| **Chromatic** | Visual Regression Testing |
| **axe-playwright** | Accessibility Testing آلي |
| **Figma/Stitch** | تصميم المكونات الجديدة |
| **Tailwind CSS IntelliSense** | VS Code Extension للـ CSS Variables |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | إعداد Package `@church/ui-components` مع Tailwind v4، TypeScript، Storybook | 1 يوم |
| 2 | Design Tokens: CSS Variables (Spacing، Radius، Shadows، Z-indices، Transitions) | 0.5 يوم |
| 3 | Base Providers: ThemeProvider، RTLProvider، ToastProvider | 1 يوم |
| 4 | Core Components: Button، Input، FormField، Card، Badge، Avatar | 2 يوم |
| 5 | Data Display: DataTable (Sort، Filter، Pagination، Selection، Virtualization) | 3 يوم |
| 6 | Overlays: Modal، Bottom Sheet، Drawer، AlertDialog، Toast، Tooltip، Popover | 3 يوم |
| 7 | Form Components: Select، DatePicker (Coptic/Gregorian)، RichTextEditor، FileUpload | 3 يوم |
| 8 | Navigation: Tabs، Breadcrumb، Pagination، Stepper، DropdownMenu | 1.5 يوم |
| 9 | Feedback: Progress، Skeleton، EmptyState، Spinner | 1 يوم |
| 10 | Specialized: QRCode، QRScanner، NationalIDInput، CopticDateDisplay، LiturgicalIndicator | 2 يوم |
| 11 | Liturgy Specific: HighContrastToggle، FontScaler، KioskWrapper، BroadcastChannelSync | 1.5 يوم |
| 12 | Charts: ChartCard، LineChart، BarChart، PieChart، AreaChart Wrappers | 1.5 يوم |
| 13 | Storybook Stories لجميع المكونات مع Controls، RTL/LTR، Themes | 2 يوم |
| 14 | Visual Regression Tests (Chromatic) | 1 يوم |
| 15 | Accessibility Audit (axe-core) | 1 يوم |
| 16 | Documentation: README، Props Tables، Usage Examples | 1 يوم |
| **المجموع** | | **~26 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Hooks (useModal، useToast، useDebounce)، Utils (cn، formatters، validators) |
| **Component Tests** | كل مكون: Render، Variants، States، Interactions، Accessibility |
| **Visual Regression** | Storybook + Chromatic: جميع Variants، RTL/LTR، Dark/Light، Liturgical Themes |
| **Accessibility** | axe-core: Keyboard Nav، Focus Management، ARIA، Color Contrast |
| **Cross-browser** | Chrome، Firefox، Safari، Edge: Modal، DatePicker، RichTextEditor |
| **Mobile/Tablet** | Bottom Sheet، Touch Gestures، Virtual Keyboard، Orientation |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **UI Components** | Liturgical Theming (للـ CSS Variables)، Tailwind v4 Setup |
| **All Apps** | UI Components Library (أساس كل الصفحات) |
| **Storybook** | UI Components (للتوثيق والاختبار) |

---

## 17. Completion Criteria

- [ ] Package منشور في Monorepo، مستخدم من 4 تطبيقات
- [ ] 50+ مكون موثق في Storybook مع Controls
- [ ] جميع المكونات تدعم RTL/LTR (Logical Properties)
- [ ] جميع المكونات تدعم Dark/Light (CSS Variables)
- [ ] جميع المكونات تدعم Liturgical Theming (CSS Variables)
- [ ] Modal vs Bottom Sheet يعمل تلقائياً حسب breakpoint
- [ ] DataTable: Sort، Filter، Pagination، Selection، Export، Virtualization
- [ ] RichTextEditor (Tiptap): Tables، Images، Code Blocks، RTL، Coptic
- [ ] QR Scanner يعمل على Mobile/Desktop (Camera API)
- [ ] NationalIDInput: Validation، Auto-extract يعمل
- [ ] HighContrastToggle، FontScaler، KioskWrapper يعملون في Liturgy
- [ ] Accessibility: جميع المكونات التفاعلية تحقق WCAG 2.1 AA
- [ ] Visual Regression: 0 Unexpected Changes في Chromatic
- [ ] Bundle Size: Tree-shaking يعمل، مكونات غير مستخدمة لا تدخل في Bundle

---

## 18. Future Improvements

- [ ] **Component Playground** - محرر تفاعلي لتجربة Props
- [ ] **Figma Sync** - مزامنة Design Tokens مع Figma
- [ ] **AI Component Generator** - توليد مكونات من وصف نصي
- [ ] **Micro-frontend Support** - مكونات قابلة للتحميل الديناميكي
- [ ] **Animation Library** - Framer Motion Integration للانتقالات المتقدمة

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Shared > UI Components*
