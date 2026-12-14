# Stitch Prompt: Controller - Splash Screen

## CONTEXT
- **Application**: Controller (School Management)
- **Screen**: Splash Screen (الشاشة الافتتاحية)
- **Route**: `/` (Root - redirects to Dashboard or Login)
- **User Role**: All (Unauthenticated & Authenticated)
- **Parent Screen**: None (Entry point)
- **Child Screens**: Dashboard (إذا مسجل دخول)، Login (إذا غير مسجل)

## FUNCTIONALITY
- **Primary Purpose**: التحقق من حالة المصادقة، عرض الهوية البصرية، توجيه المستخدم
- **Key Actions**: لا إجراءات مستخدم (تلقائي)
- **Data Displayed**: Logo، Title، Subtitle، Verse، Church Name، Version، Loading Indicator
- **States**: Loading (3 ثوانٍ كحد أقصى) → Redirect

## LAYOUT STRUCTURE
- **Layout**: Centered Full-screen (Flex Center)
- **Header**: None
- **Sidebar/Nav**: None
- **Main Content**: 
  - Logo (كبير، 120px)
  - Title: "مدرسة الشمامسة" (Display LG، Brand Primary)
  - Subtitle: "نظام إدارة الاختبارات والحضور" (Body LG، Text Secondary)
  - Verse: آية يومية للشمامسة (Body MD، Italic، Text Tertiary، في بطاقة خفيفة)
  - Church Name (Label LG، Text Tertiary)
  - Version (Label SM، Text Tertiary)
  - Loading Component: Skeleton Pulse أو Spinner مع نص "جاري التحميل..."
- **Footer**: None

## RESPONSIVE BEHAVIOR
- **Mobile (< 768px)**: Stacked عمودي، Logo 80px، Padding 24px
- **Tablet (768-1024px)**: Centered، Logo 100px
- **Desktop (1024-1536px)**: Centered، Logo 120px
- **Large/Projector (> 1920px)**: Centered، Logo 150px، كل شيء أكبر

## RTL/LTR SPECIFICS
- **RTL (Default)**: اتجاه المحتوى RTL، Verse محاذاة لليمين
- **LTR**: اتجاه المحتوى LTR، Verse محاذاة لليسار
- **Logo**: لا يتغير
- **Loading**: Spinner اتجاه عقارب الساعة في ambos

## THEME VARIATIONS
- **Light Mode**: bg-primary، نص text-primary، Verse في bg-tertiary
- **Dark Mode**: bg-primary (dark)، نص text-primary (dark)، Verse في bg-tertiary (dark)
- **High Contrast**: ألوان عالية التباين، Border سميك حول الكروت
- **Liturgical Seasons**: Verse color يتغير مع الموسم، Logo glow بلون الموسم

## ACCESSIBILITY
- **ARIA**: `role="status"`، `aria-live="polite"` على Loading text
- **Focus**: لا تركيز (شاشة انتقالية)
- **Screen Reader**: يقرأ "جاري تحميل تطبيق مدرسة الشمامسة"
- **Reduced Motion**: Loading indicator ثابت (لا نبض)

## INTERACTIONS & ANIMATIONS
- **Entry**: Fade-in + Scale-in (300ms)
- **Loading**: Pulse animation على Skeleton (1.5s infinite) أو Spinner دوران
- **Verse**: Fade-in متدرج (stagger 200ms بعد Logo)
- **Exit**: Fade-out (200ms) عند التوجيه
- **Min Duration**: 3 ثوانٍ كحد أقصى (إذا auth سريع)

## DESIGN REFERENCES
- **Inspiration**: Apple App Launch Screen، Material Design Splash
- **Brand**: يستخدم Brand Colors، Logo، Amiri Font للآية
- **Mood**: هادئ، روحي، مهني

## COMPONENTS TO REUSE
- `Logo` (من @church/ui-components)
- `Skeleton` (Pulse variant)
- `Typography` (Display، Body، Label)
- `VerseCard` (Component مخصص للآيات)
- `ThemeProvider`، `RTLProvider`، `LiturgicalThemeProvider`

## STITCH PROMPT FOR GENERATION
```
Create a professional splash screen for a Church School Management System (Controller app).

VISUAL SPECIFICATIONS:
- Full-screen centered layout (min-height: 100vh, display: flex, flex-direction: column, align-items: center, justify-content: center)
- Background: var(--bg-primary) with subtle liturgical pattern overlay (opacity: 0.03)
- Logo: 120px circular/rounded container with church logo, brand-primary border (3px)
- Title: "مدرسة الشمامسة" - var(--text-display-lg), var(--font-arabic-heading), var(--brand-primary)
- Subtitle: "نظام إدارة الاختبارات والحضور" - var(--text-body-lg), var(--text-secondary)
- Verse Card: Rounded card (radius-lg) with var(--bg-tertiary) background, padding: var(--space-6)
  - Verse text: "أَحِبُّ مَسْكَنَ بَيْتِكَ وَمَكَانَ سُكْنَى مَجْدِكَ" (مز 26: 8)
  - Style: var(--text-body-md), italic, var(--text-tertiary), text-align: center, line-height: 1.8
  - Reference: var(--text-label-sm), var(--text-tertiary)
- Church Name: var(--text-label-lg), var(--text-tertiary)
- Version: "v1.0.0" - var(--text-label-sm), var(--text-tertiary)
- Loading Indicator: Centered below content, gap: var(--space-6)
  - Skeleton Pulse: 3 bars (width: 60px, height: 4px, radius-full) with stagger animation
  - OR Spinner: 24px, brand-primary, 1s linear infinite
  - Text: "جاري التحميل..." - var(--text-label-md), var(--text-tertiary)

RESPONSIVE:
- Mobile (< 768px): Logo 80px, padding 24px, verse font-size: body-sm, gap: space-4
- Tablet (768-1024px): Logo 100px
- Desktop: Logo 120px (as specified)
- Large/Projector: Logo 150px, all text sizes +1 step

THEMES:
- Light Mode: All variables from global design system
- Dark Mode: All variables from global design system (data-theme="dark")
- High Contrast: Forced borders (3px), high contrast colors (data-high-contrast="true")
- Liturgical Season Overlay: Verse card border-left: 4px solid var(--brand-primary) with seasonal color

RTL/LTR:
- dir="rtl" default, dir="ltr" for English
- All text-align: start/end (logical)
- Verse card: padding-inline-start/end
- Flex direction: column (unchanged)

ANIMATIONS:
- Entry: .animate-fade-in + .animate-scale-in (300ms)
- Verse Card: .animate-slide-up with stagger (delay: 200ms)
- Loading: .animate-pulse (skeleton) or .animate-spin (spinner) - respects prefers-reduced-motion
- Min duration: 3 seconds max before redirect
- Exit: fade-out 200ms

ACCESSIBILITY:
- role="status" aria-live="polite" on loading text
- Skip animation if prefers-reduced-motion
- Color contrast WCAG AA minimum
- Semantic HTML structure
```

## QUALITY CHECKLIST
- [ ] Logo visible و واضح
- [ ] Verse مقروء في جميع الثيمات
- [ ] Loading indicator متحرك (إلا reduced motion)
- [ ] Redirect يحدث بسلاسة
- [ ] لا Horizontal scroll
- [ ] Touch targets غير مطلوبة (شاشة تلقائية)
- [ ] يعمل في جميع الـ 8 breakpoints
- [ ] RTL/LTR صحيح
- [ ] High Contrast واضح
- [ ] Liturgical Season يظهر على Verse card