# Stitch Prompt: Controller - Login Page

## CONTEXT
- **Application**: Controller (School Management)
- **Screen**: Login Page (صفحة تسجيل الدخول)
- **Route**: `/login`
- **User Role**: Unauthenticated (Public)
- **Parent Screen**: Splash Screen (إذا غير مسجل دخول)
- **Child Screens**: Dashboard (بعد نجاح الدخول)، Forgot Password Modal

## FUNCTIONALITY
- **Primary Purpose**: مصادقة المستخدمين، دخول النظام
- **Key Actions**: 
  - إدخال Email/Password
  - Toggle "Remember Me" (30 يوم / 1 يوم)
  - نسيان كلمة المرور (Modal)
  - تبديل اللغة (AR/EN)
  - تبديل الثيم (Dark/Light)
- **Data Displayed**: Logo، Title، Verse، Form Fields، Error States
- **States**: Idle، Loading (Full-screen overlay)، Error، Success → Redirect

## LAYOUT STRUCTURE
- **Layout**: Centered Card (Max-width: 440px) على خلفية كاملة
- **Header**: 
  - Language Switcher (AR/EN) - يسار/يمين حسب RTL
  - Theme Switcher (Dark/Light) - يسار/يمين حسب RTL
- **Main Content (Card)**:
  - Logo (64px)
  - Title: "تسجيل الدخول" (Heading LG)
  - Verse للشمامسة (Body SM، Italic، في بطاقة خفيفة)
  - Email Field (Label، Input، Error)
  - Password Field (Label، Input مع Show/Hide Toggle، Error)
  - Remember Me Checkbox (Label: "أتذكرني لمدة 30 يوماً" / "أتذكرني ليوم واحد")
  - Login Button (Primary، Full-width، Loading State)
  - Forgot Password Link (يفتح Modal)
- **Footer**: Version، Church Name

## RESPONSIVE BEHAVIOR
- **Mobile (< 768px)**: Card يأخذ 90vw، Padding 24px، Header buttons stacked أو inline
- **Tablet (768-1024px)**: Card 400px، Centered
- **Desktop (1024-1536px)**: Card 440px، Centered مع خلفية decorative
- **Large/Projector (> 1920px)**: Card 480px، عناصر أكبر

## RTL/LTR SPECIFICS
- **RTL (Default)**: 
  - Language Switcher: يمين (أول عنصر)
  - Theme Switcher: يمين (بعد Language)
  - Form Labels: يمين الحقول
  - Password Toggle: يسار الحقل
  - Remember Me: Checkbox يمين، Label يسار
  - Forgot Password: يسار الكارد
- **LTR**: معكوس تماماً
- **Inputs**: `dir="ltr"` لـ Email (دائماً LTR)

## THEME VARIATIONS
- **Light Mode**: Card bg-secondary، Border border-primary، Inputs bg-primary
- **Dark Mode**: Card bg-secondary (dark)، Border border-primary (dark)
- **High Contrast**: Border 3px، Focus Ring 3px، ألوان عالية التباين
- **Liturgical Seasons**: Login Button يستخدم `--brand-primary` الموسمي، Verse color موسمي

## ACCESSIBILITY
- **ARIA**: 
  - Form: `aria-labelledby="login-title"`، `aria-describedby="login-desc"`
  - Email: `type="email"`، `autocomplete="email"`، `aria-invalid` عند خطأ
  - Password: `type="password"`، `autocomplete="current-password"`، `aria-invalid`
  - Remember Me: `role="checkbox"`، `aria-checked`
  - Button: `aria-busy="true"` أثناء Loading
  - Error Messages: `role="alert"`، `aria-live="polite"`
- **Focus Order**: Language → Theme → Email → Password → Remember Me → Login → Forgot Password
- **Keyboard**: Enter في أي حقل = Submit، Escape يغلق Modal
- **Screen Reader**: يقرأ "صفحة تسجيل الدخول، مدرسة الشمامسة"

## INTERACTIONS & ANIMATIONS
- **Entry**: Card Fade-in + Slide-up (300ms)
- **Focus**: Input Border → Focus Ring (100ms)
- **Password Toggle**: Icon يتغير بسلاسة (150ms)
- **Remember Me**: Checkbox animation (150ms spring)
- **Login Click**: 
  - Button: Loading Spinner + "جاري الدخول..." + Disabled
  - Full-screen Overlay: Fade-in (150ms) مع "جاري تسجيل الدخول"
  - Success: Checkmark animation → Redirect
  - Error: Shake animation (300ms) + Error message يظهر
- **Forgot Password Modal**: Slide-up من الأسفل (Mobile) / Fade-in + Scale (Desktop)

## DESIGN REFERENCES
- **Inspiration**: Clerk، Auth0، Vercel Login Pages
- **Brand**: Amiri للآية، Cairo للنصوص، Brand Primary للأزرار
- **Mood**: آمن، مرحب، مهني، روحي

## COMPONENTS TO REUSE
- `Card`، `Input`، `Button`، `Checkbox`، `Modal`، `AlertDialog`
- `LanguageSwitcher`، `ThemeSwitcher` (Header Components)
- `PasswordToggle` (Eye/Off Icons)
- `VerseCard`، `Logo`
- `Toast` (للأخطاء)
- `ThemeProvider`، `RTLProvider`، `LiturgicalThemeProvider`

## STITCH PROMPT FOR GENERATION
```
Create a professional login page for a Church School Management System (Controller app).

LAYOUT:
- Full-screen background: var(--bg-primary) with subtle geometric pattern (opacity: 0.02)
- Centered Card: max-width 440px, width 90vw, background var(--bg-secondary), border 1px var(--border-primary), radius-xl, shadow-elevation-3, padding: var(--space-8)
- Header (Top-right RTL / Top-left LTR): Flex gap-2
  - LanguageSwitcher: Segmented control (AR/EN), size-sm, current locale highlighted
  - ThemeSwitcher: Icon button (Sun/Moon), size-sm, tooltip on hover

CARD CONTENT (Vertical Stack, gap: var(--space-6)):
1. Logo: 64px, centered, brand-primary tint
2. Title: "تسجيل الدخول" - heading-lg, text-primary, text-align: center, font-arabic-heading
3. Verse Card: radius-md, bg-tertiary, padding: var(--space-4)
   - Text: "كُونُوا مُسْتَعِدِّينَ كُلَّ حِينٍ" (لو 12: 35) - body-sm, italic, text-tertiary, text-align: center, line-height: 1.8
4. Form (Vertical Stack, gap: var(--space-4)):
   - Email Field:
     * Label: "البريد الإلكتروني" - label-md, required asterisk
     * Input: type=email, autocomplete=email, placeholder="name@church.org", leftIcon=MailIcon, dir="ltr"
     * Error: "بريد إلكتروني غير صحيح" - error-sm, text-error, role=alert
   - Password Field:
     * Label: "كلمة المرور" - label-md, required asterisk
     * Input Wrapper: relative
       - Input: type=password, autocomplete=current-password, placeholder="••••••••", dir="ltr"
       - Toggle Button: absolute inset-inline-end-3, EyeIcon/EyeOffIcon, ghost-sm, aria-label="إظهار/إخفاء كلمة المرور"
     * Error: "كلمة المرور غير صحيحة" - error-sm, text-error, role=alert
   - Remember Me Row: Flex items-center justify-content-between
     * Checkbox: size-md, label="أتذكرني" (إذا checked: "لمدة 30 يوماً" / unchecked: "ليوم واحد")
       - Custom styled: border-primary, checked:bg-primary, checked:border-primary, focus:ring-3 focus:ring-primary-light
     * Forgot Password Link: ghost-sm, text-primary, text-decoration: none, hover:underline
5. Login Button: Primary, full-width, height-lg, text-button-lg
   - Default: "دخول" + LeftIcon=LogInIcon
   - Loading: Spinner (20px) + "جاري الدخول..." + disabled + aria-busy=true
   - Full-screen Overlay (when loading): fixed inset-0, bg-overlay, backdrop-blur-sm, z-index-critical
     * Centered: Spinner (32px, brand-primary) + "جاري تسجيل الدخول..." (body-lg, text-inverse)
6. Footer: Flex justify-center gap-4, text-label-sm, text-tertiary
   - Version: "v1.0.0"
   - Church Name

RESPONSIVE:
- Mobile (< 768px): Card padding: space-6, header buttons: icon-only, verse card: padding: space-3
- Tablet: Card 400px
- Desktop: Card 440px (as specified)
- Large: Card 480px, all sizes +1 step

THEMES:
- Light/Dark: All variables from global design system
- High Contrast: Card border: 3px solid, Input border: 2px solid, Focus ring: 3px solid, Button border: 2px solid
- Liturgical Season: Login button bg=var(--brand-primary) seasonal, Verse card border-left: 4px solid var(--brand-primary)

RTL/LTR:
- dir="rtl" on html, dir="ltr" on email/password inputs
- Header: RTL = right side, LTR = left side
- Form: Labels inline-start, Icons inline-end
- Checkbox: RTL = checkbox inline-start, label inline-end
- Forgot Password: RTL = inline-start, LTR = inline-end

ANIMATIONS:
- Card Entry: .animate-fade-in + .animate-slide-up (300ms, stagger children 50ms)
- Input Focus: border-color + box-shadow (100ms ease-out)
- Password Toggle: icon swap .transition-fast (150ms)
- Checkbox: .animate-scale-in spring (150ms)
- Login Click: 
  * Button: Spinner .animate-spin, text change, disabled
  * Overlay: .animate-fade-in (150ms)
  * Error: .animate-shake (300ms, 3 shakes)
  * Success: Checkmark .animate-scale-in spring → redirect
- Forgot Password Modal: Mobile=Sheet (bottom, full), Desktop=Modal (center, size-md)

ACCESSIBILITY:
- Form: aria-labelledby="login-title" aria-describedby="login-desc"
- Email: type=email autocomplete=email aria-invalid={!!error}
- Password: type=password autocomplete=current-password aria-invalid={!!error}
- Remember Me: role=checkbox aria-checked={checked}
- Button: aria-busy={loading}
- Errors: role=alert aria-live=polite
- Focus Order: Language → Theme → Email → Password → Remember Me → Login → Forgot Password
- Enter key submits form
- Escape closes modal
- Skip link to main content
```

## QUALITY CHECKLIST
- [ ] Email/Password validation يعمل بصرياً
- [ ] Password Toggle يعمل
- [ ] Remember Me يغير النص ديناميكياً
- [ ] Loading State: Button + Overlay متزامنين
- [ ] Error State: Shake + Message واضح
- [ ] Forgot Password Modal يفتح بشكل صحيح (Sheet Mobile / Modal Desktop)
- [ ] Language/Theme Switchers في Header يعملان
- [ ] Verse Card تظهر الآية الصحيحة
- [ ] جميع الثيمات (Light/Dark/High Contrast/Seasonal) تعمل
- [ ] RTL/LTR صحيح تماماً
- [ ] Focus Order منطقي
- [ ] Enter Key = Submit
- [ ] لا Horizontal Scroll
- [ ] Touch Targets ≥ 44px على Mobile