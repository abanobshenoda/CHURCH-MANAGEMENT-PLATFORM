# Stitch Prompt: Liturgy Presentation - Presentation Modes

## CONTEXT
- **Application**: Liturgy Presentation
- **Screens**: 4 Presentation Modes
- **Routes**: 
  - `/presentation/single/[playlistId]`
  - `/presentation/dual/[playlistId]`
  - `/presentation/triple/[playlistId]`
  - `/presentation/projector/[playlistId]`
- **User Role**: عرض فقط (لا تفاعل مباشر، يتم التحكم عبر Remote)
- **Parent Screen**: Control Panel → Launch Presentation

## FUNCTIONALITY
- **Primary Purpose**: عرض محتوى الليتورجيا على الشاشات/البروجكتور
- **Key Actions**: 
  - Auto-advance Slides (Timed)
  - Manual Advance (Remote/Keyboard)
  - Black Screen Toggle
  - Timer Display
  - Content Sync عبر BroadcastChannel

## LAYOUT STRUCTURE - COMMON
- **Layout**: Full-screen، No Chrome، No Scroll
- **Background**: Black (Projector) أو Dark Theme
- **Content**: Centered، Max-width بناءً على Mode
- **Overlay Controls**: Hidden افتراضياً، Show على Hover/Keypress

## STITCH PROMPT FOR GENERATION (SINGLE SCREEN)
```
Create Single Screen Presentation Mode.

LAYOUT:
- Full Screen (100vw x 100vh)، overflow: hidden
- Background: var(--bg-primary) (Dark Mode Default)
- Content Container: Flex، Flex-col، Items-center، Justify-center، h-full، w-full، p-8 lg:p-16
- Slide Renderer: 
  * Component: LiturgySlide (Receives: content، fontScale، highContrast، mode="single")
  * Max-w: 1200px (للقراءة المريحة)
  * Transition: Fade/Cross-fade بين Slides (300ms)

OVERLAY CONTROLS (Hidden، Show على Hover/Keypress 'h' أو Touch 3-finger tap):
- Bottom Bar: bg-inverse/90 backdrop-blur، Rounded-t-xl، p-4
  * Left: Slide Counter "3 / 12" (Font-mono، Text-inverse)
  * Center: Progress Bar (w-64، h-2، bg-tertiary، Fill=Primary)
  * Right: Timer (MM:SS، Countdown/Countup، Font-mono)
  * Far Right: Black Screen Toggle (Button Ghost، Icon: Square/SquareSlash)

KEYBOARD/REMOTE CONTROLS:
- Arrow Right / Space / Enter: Next Slide
- Arrow Left / Backspace: Previous Slide
- Home / End: First / Last Slide
- Number Keys: Jump to Slide (1-9)
- B: Toggle Black Screen
- T: Toggle Timer Display
- H: Toggle Help Overlay
- F: Fullscreen Toggle

TRANSITIONS:
- Slide Change: Cross-fade (300ms ease-in-out)
- Content within Slide: Stagger Entrance (Title → Text → Media)
- Black Screen: Fade to/from Black (500ms)

HIGH CONTRAST MODE (Forced ON للبروجكتور):
- Background: #000000
- Text: #FFFFFF
- Borders: #FFFFFF (3px)
- Focus Rings: 3px #FFFFFF
- Progress Bar: #FFFFFF

FONT SCALE:
- Default: 1.5x للـ Single Screen
- User Adjustable via Remote/Keyboard (+/-)

ACCESSIBILITY:
- ARIA Live Region للـ Slide Changes
- Keyboard Navigable
- Screen Reader: Announces Slide Number، Title
- Reduced Motion: Instant Transitions
```

## STITCH PROMPT FOR GENERATION (DUAL SCREEN)
```
Create Dual Screen Presentation Mode.

LAYOUT:
- Container: Flex، h-full، w-full
- Screen A (Left، 50%): Clergy View
  * Content: Full LiturgySlide مع جميع التفاصيل (Rubrics، Instructions، Musical Notation)
  * Extra: Current/Next Slide Preview، Timer ممتد، Notes
  * Background: Dark Blue Tint (var(--brand-primary)/10)
- Screen B (Right، 50%): Congregation View
  * Content: Simplified LiturgySlide (نص كبير، لا Rubrics، High Contrast)
  * Focus: النص الرئيسي فقط، أيقونات واضحة
  * Background: Black
- Divider: 1px Solid var(--border-primary) (يمكن إخفاؤه)

SYNC:
- نفس Playlist، نفس Slide Index
- Independent Scroll/Zoom غير مسموح
- Black Screen: يؤثر على Screen B فقط (Congregation)
- Timer: مشترك

RESPONSIVE: 
- Ultra-wide: Side-by-side
- Standard: Stacked (Screen B فوق Screen A) مع Tab Switcher
```

## STITCH PROMPT FOR GENERATION (TRIPLE SCREEN)
```
Create Triple Screen Presentation Mode.

LAYOUT:
- Container: Grid، 3 Columns Equal، h-full
- Screen 1 (Left): Clergy/Deacon View (Full Details)
- Screen 2 (Center): Choir/Musicians View (Musical Notation، Hymn Text، Cues)
- Screen 3 (Right): Congregation View (Simplified، Large Text، High Contrast)

CONTENT DIFFERENTIATION:
- نفس Slide Index، لكن Content Variants مختلفة لكل Screen
- Slide Data يحتوي: clergyView، choirView، congregationView
- Auto-sync عبر BroadcastChannel

USE CASE: كاتدرائية كبيرة مع شاشات منفصلة للكهنة، الجوقة، الشعب
```

## STITCH PROMPT FOR GENERATION (PROJECTOR MODE)
```
Create Projector Optimized Presentation Mode.

LAYOUT:
- Full Screen، No Chrome، Background: #000000 (Pure Black)
- Content: Centered، Max-w-[80%]، Max-h-[85%]
- LiturgySlide مع:
  * Font Scale: 2x Default ( قابلة للتعديل 1.5x - 3x)
  * High Contrast: FORCED ON
  * Simplified: لا Rubrics، لا Instructions، نص كبير فقط
  * Line Height: 2.0 للعربية
  * Letter Spacing: 0.02em للوضوح
  * Margins: Generous (Safe Area للبروجكتور)

PROJECTOR-SPECIFIC FEATURES:
- Safe Area: Content داخل 90% من الشاشة (Overscan Protection)
- Test Pattern: Button في Remote لعرض Test Pattern (Grid، Color Bars، Text)
- Keystone Correction Info: Display إذا Detected
- Lamp Hours Warning: إذا Connected إلى Projector API
- Auto-dimming: بعد 5 دقائق Inactivity (Configurable)

EMERGENCY CONTROLS:
- Triple-tap (Touch) أو Ctrl+Shift+E: Emergency Black Screen
- Hardware Remote: Dedicated Buttons (Next/Prev/Black/Menu)
- Mobile Remote: Large Touch Targets (80px min)

ACCESSIBILITY:
- Voice Announcements (اختياري): "Slide 5، Our Father"
- High Contrast: WCAG AAA (7:1)
- Large Text: Minimum 24pt على 1080p Projector
```