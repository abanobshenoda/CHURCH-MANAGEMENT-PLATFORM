# Liturgical Theming System - نظام الثيمات الليتورجية الموسمية

> **الميزة**: Liturgical Theming System
> **التطبيق**: Shared (مشترك بين جميع التطبيقات الأربعة)
> **الأولوية**: 🔴 Critical
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة
> **القرار التقني**: DEC-023

---

## 1. Overview
نظام ثيمات موسمية يتغير تلقائياً بناءً على **التقويم القبطي** - كل صوم وعيد له ألوانه وطابعه البصري الخاص. يطبق على جميع التطبيقات الأربعة مع نسخ **High Contrast** مخصصة لـ Liturgy Presentation.

---

## 2. Business Purpose
- **هوية بصرية ليتورجية**: يعكس الروح الكنسية في الواجهة (الصوم الكبير = أرجواني، القيامة = أبيض/ذهبي، إلخ)
- **تجربة مستخدم غامرة**: المصلون يشعرون بالموسم الليتورجي بمجرد فتح التطبيق
- **تلقائي بالكامل**: لا تدخل يدوي، يتبع التقويم القبطي بدقة
- **إمكانية وصول عالية**: نسخ High Contrast للبروجكتور/شاشات الكنيسة (WCAG AAA)
- **أداء ممتاز**: تحديث متغيرات CSS واحد ≤ 50ms، لا re-render كامل

---

## 3. Users and Permissions

| المستخدم | الصلاحيات |
|----------|-----------|
| **جميع المستخدمين** | عرض الثيم التلقائي، اختيار تفضيل (Auto/Fixed) |
| **Admin/Controller** | `theming:manage` - إنشاء/تعديل ثيمات، Manual Override، Theme Builder |
| **Liturgy Operator** | يرى High Contrast versions تلقائياً في Presentation Mode |

---

## 4. User Journey

### 4.1 Automatic Seasonal Switch (المستخدم العادي)
```
1. يفتح أي تطبيق في 15 باونة (بداية الصوم الكبير)
2. النظام يكتشف التاريخ القبطي → موسم "الصوم الكبير"
3. يطبق ثيم أرجواني/بنفسجي تلقائياً:
   - Header/Nav: أرجواني داكن
   - Buttons: أرجواني مع hover أفتح
   - Cards: خلفية بنفسجية فاتحة جداً
   - Text: رمادي داكن
4. المستخدم يرى التغيير فوراً، لا reload مطلوب
```

### 4.2 Feast Day Override (عيد سيدية)
```
1. في 29 كيهك (عيد الميلاد)
2. النظام يطبق ثيم "عيد الميلاد" ليوم واحد فقط
3. ألوان: أبيض، ذهبي، أزرق ملكي
4. أيقونات: نجمة، مجس، ملاك
4. في 30 كيهك → يعود لثيم "الصوم الصغير" (إن كان) أو الموسم الحالي
```

### 4.3 Liturgy Presentation (High Contrast)
```
1. الكاهن يفتح Presentation Mode على اللابتوب
2. النظام يكتشف: Liturgy App + Presentation Mode
3. يطبق تلقائياً نسخة **High Contrast** للثيم الحالي:
   - الصوم الكبير: خلفية سوداء `#000`، نص أبيض `#FFF`، أرجواني `#C4B5FD` للأكشن
   - القيامة: خلفية بيضاء `#FFF`، نص أسود `#000`، ذهبي `#FFD700` للأكشن
4. خط كبير (48px+)، تباين عالٍ للقراءة من 10 متر
```

### 4.4 User Preference Override
```
1. المستخدم يفتح Settings → Appearance
2. يختار: "Fixed: Christmas Theme" (بدلاً من Auto)
3. النظام يحفظ في localStorage → يطبق ثيم الميلاد دائماً
4. أيقونة صغيرة في Header تشير "Fixed Theme Active"
5. يمكن العودة لـ "Auto" أي وقت
```

### 4.5 Admin Theme Builder
```
1. Admin يفتح Controller → Settings → Liturgical Theming
2. يرى قائمة المواسم + الأعياد مع Preview
4. يضغط "Edit" على "Pentecost" → Color Picker يغير Primary إلى أحمر أفتح
5. Preview فوري في Modal
6. Save → يطبق فوراً على جميع التطبيقات (via shared package)
7. Export JSON → للنسخ الاحتياطي/نقل للكنيسة أخرى
```

---

## 5. UI Components

| المكون | الوصف | الاستخدام |
|----------|-------|-----------|
| **ThemeProvider** | React Context يوفر `theme`، `season`، `cssVars`، `togglePreference` | Root layout جميع التطبيقات |
| **SeasonalThemeIndicator** | أيقونة صغيرة في Header تظهر الموسم الحالي (صليب، نجمة، حمامة، إلخ) | Header جميع التطبيقات |
| **ThemePreferenceSelector** | Dropdown: Auto / Fixed Light / Fixed Dark / Fixed Seasonal | Settings، User Menu |
| **HighContrastToggle** | زر سريع لتبديل High Contrast (Liturgy فقط) | Presentation Mode Toolbar |
| **ThemeBuilderAdmin** | واجهة Admin: قائمة المواسم، Color Pickers، Preview، Import/Export | Controller Settings |
| **FeastDayBanner** | شريط علوي يظهر في الأعياد: "اليوم عيد الميلاد المجيد" | جميع التطبيقات (اختياري) |
| **CSSVariablesInjector** | Component يحقن متغيرات CSS في `:root` عند تغيير الثيم | ThemeProvider internals |

---

## 6. Frontend Implementation

### 6.1 Shared Package Structure
```
packages/liturgical-theming/
├── src/
│   ├── index.ts                    # Exports رئيسية
│   ├── types.ts                    # LiturgicalTheme، Season، FeastDay interfaces
│   ├── seasons.ts                  # تعريف 10 مواسم + أعياد ثابتة
│   ├── coptic-calendar.ts          # خوارزمية حساب الموسم من التاريخ القبطي
│   ├── css-variables.ts            # توليد CSS Custom Properties من الثيم
│   ├── theme-provider.tsx          # React Context + Provider
│   ├── hooks/
│   │   ├── useLiturgicalTheme.ts   # Hook رئيسي
│   │   ├── useThemePreference.ts   # تفضيل المستخدم
│   │   └── useHighContrast.ts      # للـ Liturgy
│   ├── components/
│   │   ├── SeasonalIndicator.tsx
│   │   ├── ThemePreferenceSelector.tsx
│   │   ├── HighContrastToggle.tsx
│   │   └── FeastDayBanner.tsx
│   └── admin/
│       ├── ThemeBuilder.tsx
│       ├── ColorPicker.tsx
│       └── ThemePreview.tsx
├── styles/
│   ├── globals.css                 # CSS Variables الأساسية
│   └── transitions.css             # Transition animations
└── package.json
```

### 6.2 CSS Variables System (Tailwind v4 CSS-first)
```css
/* packages/liturgical-theming/styles/globals.css */
:root {
  /* Base - يتم تحديثها بـ JS */
  --liturgical-primary: #6B4E8C;
  --liturgical-primary-hover: #5A3E7A;
  --liturgical-secondary: #4A306B;
  --liturgical-accent: #C4B5FD;
  --liturgical-background: #F5F0FA;
  --liturgical-surface: #EDE9F6;
  --liturgical-text: #2D1B3D;
  --liturgical-text-secondary: #5A4A6B;
  --liturgical-border: #D8C8E8;
  
  /* High Contrast Variants */
  --liturgical-hc-primary: #C4B5FD;
  --liturgical-hc-background: #000000;
  --liturgical-hc-surface: #1A1A1A;
  --liturgical-hc-text: #FFFFFF;
  --liturgical-hc-border: #C4B5FD;
  
  /* Transition */
  --liturgical-transition: 300ms ease;
}

/* تطبيق تلقائي عبر @property للـ animation */
@property --liturgical-primary {
  syntax: '<color>';
  inherits: false;
  initial-value: #6B4E8C;
}
```

### 6.3 Theme Provider Implementation
```typescript
// packages/liturgical-theming/src/theme-provider.tsx
export function LiturgicalThemeProvider({ 
  children, 
  appType, // 'controller' | 'deacons' | 'liturgy' | 'synaxarion'
  forcedHighContrast = false 
}: Props) {
  const { theme, season, isFeastDay, feastName, cssVars } = useLiturgicalTheme();
  const preference = useThemePreference(); // 'auto' | 'light' | 'dark' | 'seasonal:pascha'
  const highContrast = forcedHighContrast || useHighContrast(); // Liturgy forces true
  
  // حقن CSS Variables في :root
  useEffect(() => {
    const root = document.documentElement;
    Object.entries(cssVars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    // High Contrast overrides
    if (highContrast) {
      root.style.setProperty('--liturgical-primary', cssVars['--liturgical-hc-primary']);
      root.style.setProperty('--liturgical-background', cssVars['--liturgical-hc-background']);
      // ... باقي متغيرات HC
    }
  }, [cssVars, highContrast]);
  
  // Class على <html> للـ Tailwind dark mode
  useEffect(() => {
    document.documentElement.classList.toggle('liturgical-hc', highContrast);
    document.documentElement.dataset.liturgicalSeason = season.id;
  }, [highContrast, season.id]);
  
  return <>{children}</>;
}
```

### 6.4 Integration في كل تطبيق
```typescript
// apps/controller/src/app/layout.tsx
import { LiturgicalThemeProvider } from '@church/liturgical-theming';

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className="liturgical-theme">
      <head>
        <link rel="preload" as="style" href="/fonts/coptic.woff2" />
      </head>
      <body>
        <LiturgicalThemeProvider appType="controller">
          {children}
        </LiturgicalThemeProvider>
      </body>
    </html>
  );
}

// apps/liturgy/src/app/presentation/layout.tsx
export default function PresentationLayout({ children }) {
  return (
    <LiturgicalThemeProvider appType="liturgy" forcedHighContrast={true}>
      <PresentationToolbar /> {/* يحتوي HighContrastToggle */}
      {children}
    </LiturgicalThemeProvider>
  );
}
```

---

## 7. Backend Implementation

### 7.1 API Endpoints (للـ Theme Builder Admin)
| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/api/liturgical-themes` | قائمة جميع المواسم والأعياد مع ألوانها |
| GET | `/api/liturgical-themes/current` | الثيم الحالي بناءً على التاريخ |
| POST | `/api/liturgical-themes` | إنشاء ثيم جديد (Admin) |
| PATCH | `/api/liturgical-themes/:id` | تعديل ثيم (Admin) |
| POST | `/api/liturgical-themes/:id/activate` | تفعيل Manual Override (Admin) |
| DELETE | `/api/liturgical-themes/:id/override` | إلغاء Manual Override (Admin) |
| GET | `/api/liturgical-themes/export` | Export جميع الثيمات JSON |
| POST | `/api/liturgical-themes/import` | Import ثيمات من JSON |

### 7.2 Database Model (Prisma)
```prisma
model LiturgicalTheme {
  id              String   @id @default(cuid())
  seasonId        String   @unique // 'great-lent', 'pascha', 'christmas', etc.
  nameAr          String
  nameEn          String
  nameCoptic      String?
  
  // تواريخ الموسم القبطي
  startMonth      Int      // 1-13 (القبطي)
  startDay        Int
  endMonth        Int
  endDay          Int
  
  // هل هو عيد ثابت (يوم واحد) أم موسم
  isFixedFeast    Boolean  @default(false)
  feastDateMonth  Int?     // للأعياد الثابتة
  feastDateDay    Int?
  
  // الألوان (JSON)
  colors          Json     // { primary, secondary, accent, background, surface, text, textSecondary, border, highContrast: {...} }
  
  // أيقونات (Lucide names)
  icons           String[] 
  
  // نمط خلفية اختياري (SVG data URL)
  backgroundPattern String?
  
  // Typography overrides
  typography      Json?    // { headingFontWeight, headingScale }
  
  transitionMs    Int      @default(300)
  isActive        Boolean  @default(true)
  isSystem        Boolean  @default(false) // المواسم الأساسية لا تحذف
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}

model LiturgicalThemeOverride {
  id            String   @id @default(cuid())
  themeId       String
  theme         LiturgicalTheme @relation(fields: [themeId], references: [id])
  activatedBy   String   // User ID
  activatedAt   DateTime @default(now())
  expiresAt     DateTime? // null = دائم حتى الإلغاء
  reason        String?  // سبب التجاوز
  
  @@index([themeId])
}
```

### 7.3 Coptic Calendar Service (Shared)
```typescript
// packages/liturgical-theming/src/coptic-calendar.ts
export function getCurrentSeason(copticDate: CopticDate): LiturgicalSeason {
  const { month, day } = copticDate;
  
  // التحقق من الأعياد الثابتة أولاً
  const fixedFeast = FIXED_FEASTS.find(f => f.month === month && f.day === day);
  if (fixedFeast) return fixedFeast.season;
  
  // التحقق من المواسم الموسمية
  return SEASONS.find(s => isDateInRange(month, day, s.startMonth, s.startDay, s.endMonth, s.endDay)) 
    || SEASONS.find(s => s.id === 'ordinary-time'); // fallback
}

export function getCopticDate(gregorianDate: Date = new Date()): CopticDate {
  // خوارزمية التقويم القبطي (Koiné)
  // تعتمد على: 29 أغسطس 284 م = 1 توت 1 ش
  // حساب الأيام المنقضية، ثم تحويل لشهر/يوم قبطي
}
```

---

## 8. Database Requirements

| النموذج | الحقول الرئيسية | الفهارس |
|---------|----------------|---------|
| **LiturgicalTheme** | id, seasonId(unique), nameAr/En/Coptic, start/end month/day, isFixedFeast, colors(JSON), icons[], backgroundPattern, typography(JSON), transitionMs, isActive, isSystem | @@unique([seasonId]), @@index([isActive]) |
| **LiturgicalThemeOverride** | id, themeId, activatedBy, activatedAt, expiresAt, reason | @@index([themeId]), @@index([activatedAt]) |

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-THEME-01 | التبديل التلقائي في منتصف الليل (Africa/Cairo) |
| BR-THEME-02 | الأعياد الثابتة تطبق ثيم يوم واحد، ثم يعود للموسم |
| BR-THEME-03 | تفضيل المستخدم (Auto/Fixed) يسود على Auto-switch |
| BR-THEME-04 | Liturgy Presentation يستخدم حصراً High Contrast variants |
| BR-THEME-05 | جميع الثيمات مخزنة في IndexedDB للـ Offline (Liturgy) |
| BR-THEME-06 | انتقال 300ms ease، احترام prefers-reduced-motion |
| BR-THEME-07 | Admin Override يسجل في Activity Log مع السبب |
| BR-THEME-08 | المواسم النظامية (isSystem=true) لا يمكن حذفها |
| BR-THEME-09 | ألوان High Contrast يجب أن تحقق WCAG AAA (7:1) |
| BR-THEME-10 | خط القبطي مدعوم في جميع الثيمات (font-family fallback) |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/liturgical-theming.ts
export const themeColorsSchema = z.object({
  primary: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  secondary: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  accent: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  background: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  surface: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  text: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  textSecondary: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  border: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  highContrast: z.object({
    primary: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    background: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    text: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  }),
});

export const liturgicalThemeSchema = z.object({
  seasonId: z.string().min(1),
  nameAr: z.string().min(1),
  nameEn: z.string().min(1),
  nameCoptic: z.string().optional(),
  startMonth: z.number().int().min(1).max(13),
  startDay: z.number().int().min(1).max(30),
  endMonth: z.number().int().min(1).max(13),
  endDay: z.number().int().min(1).max(30),
  isFixedFeast: z.boolean().default(false),
  feastDateMonth: z.number().int().min(1).max(13).optional(),
  feastDateDay: z.number().int().min(1).max(30).optional(),
  colors: themeColorsSchema,
  icons: z.array(z.string()).min(1),
  backgroundPattern: z.string().optional(),
  typography: z.object({
    headingFontWeight: z.number().int().min(100).max(900).optional(),
    headingScale: z.number().positive().optional(),
  }).optional(),
  transitionMs: z.number().int().positive().default(300),
});
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **تاريخ قبطي غير صالح** | Fallback لـ "Ordinary Time" مع Log error |
| **تداخل موسم وعيد ثابت** | العيد الثابت له أولوية (يوم واحد) |
| **تغيير التوقيت الصيفي/الشتوي** | يستخدم Africa/Cairo timezone ثابت |
| **Liturgy Offline** | يقرأ الثيم من IndexedDB، يطبق فوراً |
| **Theme Builder: ألوان غير متطابقة** | Validation يمنع الحفظ، يظهر تحذير تباين |
| **Manual Override منتهي الصلاحية** | يعود تلقائياً لـ Auto |
| **Multiple Feasts نفس اليوم** | أولوية: سيدية > سيديه > قديسين > عادي |
| **prefers-reduced-motion** | يلغي Transitions، يطبق فوراً |

---

## 12. Required Packages

| الحزمة | الغرض | نوع |
|---------|-------|-----|
| `@church/liturgical-theming` | Shared package (internal) | Production |
| `lucide-react` | أيقونات المواسم (Cross، Star، Dove، Crown، إلخ) | Production |
| `date-fns` | معالجة التواريخ، locales | Production |
| `zod` | Validation schemas | Production |
| `@tanstack/react-query` | Cache الثيمات، Admin mutations | Production |
| `clsx` أو `tailwind-merge` | Dynamic class names | Production |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **WebAIM Contrast Checker** | التحقق من نسب التباين WCAG |
| **Adobe Color / Coolors** | إنشاء باليت ألوان متناسقة |
| **Figma/Stitch** | تصميم Preview للثيمات |
| **Browser DevTools** | فحص CSS Variables، محاكاة préfère-reduced-motion |
| **Lighthouse** | Audit Accessibility للثيمات |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | إنشاء Shared Package `@church/liturgical-theming` مع Types | 1 يوم |
| 2 | تنفيذ Coptic Calendar Algorithm (حساب المواسم) | 1.5 يوم |
| 3 | تعريف 10 مواسم + أعياد ثابتة مع ألوان/Anyقونات | 1 يوم |
| 4 | CSS Variables System + Transition Animations | 1 يوم |
| 5 | ThemeProvider React Context + Hooks | 1.5 يوم |
| 6 | UI Components (Indicator، Preference Selector، High Contrast Toggle) | 1 يوم |
| 7 | Integration في 4 تطبيقات (Root Layout) | 1 يوم |
| 8 | Liturgy: High Contrast Variants + forcedHighContrast | 1 يوم |
| 9 | Admin Theme Builder (Controller Settings) | 2 يوم |
| 10 | Backend API (CRUD، Override، Export/Import) | 1.5 يوم |
| 11 | Prisma Models + Migration | 0.5 يوم |
| 12 | Offline Storage (IndexedDB) للـ Liturgy | 1 يوم |
| 13 | Testing: جميع المواسم، Feast Days، Edge Cases | 1.5 يوم |
| 14 | Documentation: Storybook للـ Components | 0.5 يوم |
| **المجموع** | | **~16 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Coptic Calendar: جميع المواسم، أعياد ثابتة، Edge dates، Leap years |
| **Unit Tests** | Theme Colors: Contrast ratios (WCAG AA/AAA)، Color format validation |
| **Integration Tests** | ThemeProvider: Auto-switch، Manual Override، User Preference، High Contrast |
| **E2E Tests** | Controller: عام كامل يتغير الثيمات تلقائياً |
| **E2E Tests** | Liturgy: Presentation Mode → High Contrast 적용، Offline يعمل |
| **Visual Regression** | Chromatic/Storybook: جميع الثيمات في Light/Dark/HC |
| **Accessibility** | axe-core: جميع الثيمات تحقق WCAG AA، HC تحقق AAA |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Liturgical Theming** | Coptic Calendar Algorithm (Shared Utility) |
| **All Apps UI** | Liturgical Theming (ThemeProvider في Root) |
| **Liturgy Presentation** | Liturgical Theming (High Contrast Variants) |
| **Admin Theme Builder** | Liturgical Theming + Authentication + UI Components |

---

## 17. Completion Criteria

- [ ] Shared Package منشور في Monorepo، مستخدم من 4 تطبيقات
- [ ] 10 مواسم + 15+ عيد ثابت معرفة مع ألوان/Anyقونات
- [ ] التبديل التلقائي يعمل: يتغير الثيم في منتصف الليل دون تدخل
- [ ] الأعياد الثابتة تطبق ليوم واحد ثم تعود للموسم
- [ ] Liturgy Presentation: High Contrast مفعل افتراضياً، يعمل Offline
- [ ] User Preference: Auto/Fixed Light/Dark/Seasonal محفوظ في localStorage
- [ ] Admin Theme Builder: إنشاء/تعديل/Preview/Export/Import تعمل
- [ ] CSS Variables: تحديث واحد ≤ 50ms، لا Layout Shift
- [ ] Transitions: 300ms سmooth، يحترم prefers-reduced-motion
- [ ] Accessibility: جميع الثيمات WCAG AA، HC تحقق AAA
- [ ] Unit Tests ≥ 95% لـ Coptic Calendar، Theme Logic
- [ ] Visual Regression Tests لجميع الثيمات في جميع التطبيقات

---

## 18. Future Improvements

- [ ] **Advanced Animation Editor** - محرر انتقالات مخصص بين الثيمات
- [ ] **User-Created Themes** - المستخدمين ينشئون ثيماتهم الخاصة
- [ ] **Theme Marketplace** - متجر ثيمات كنسي
- [ ] **AI-Generated Themes** - توليد ثيمات بناءً على صورة/أيقونة
- [ ] **Seasonal Content Suggestions** - اقتراح محتوى ليتورجي مناسب للموسم
- [ ] **Multi-Church Themes** - كل كنيسة لها ثيمات مخصصة (Phase 3 Multi-tenancy)
- [ ] **Liturgical Year Export** - تقويم السنة الليتورجية PDF/ICAL مع الثيمات

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Shared > Liturgical Theming*
