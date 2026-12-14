# Stitch Prompt: Liturgy - Remote Control (Mobile Web App)

## CONTEXT
- **Application**: Liturgy Presentation
- **Screen**: Remote Control (جهاز تحكم عن بعد - Mobile Web App)
- **Route**: `/remote/[sessionId]` أو `/remote` (مع QR Code للاتصال)
- **User Role**: Priest، Deacon، Controller (Permissions: liturgy:remote_control)
- **Device**: Mobile Phone/Tablet (Local Network Connection)
- **Parent Screen**: Control Panel → "Remote Control" → QR Code

## FUNCTIONALITY
- **Primary Purpose**: التحكم في عرض الليتورجيا من الهاتف المحمول عبر الشبكة المحلية
- **Key Actions**: 
  - Next/Previous Slide
  - Go to Slide Number
  - Black Screen Toggle
  - Timer Control (Start/Pause/Reset)
  - Jump to Section (Playlist Sections)
  - Font Scale Adjustment
  - High Contrast Toggle
  - Emergency Stop
- **Connection**: WebSocket/WebRTC عبر BroadcastChannel أو Signaling Server
- **Real-time**: Sync فوري مع جميع الشاشات المتصلة

## LAYOUT STRUCTURE
- **Layout**: Mobile-First Full Screen (PWA Ready)
- **Header**: Session Name، Connection Status (Green/Red Dot)، Slide Counter، Disconnect Button
- **Main Controls**: Grid كبير للأزرار الأساسية (Touch-Friendly، 56px min)
- **Secondary Controls**: Sections، Timer، Settings
- **Footer**: Emergency Stop (كبير، أحمر)، Battery/Network Status

## RESPONSIVE BEHAVIOR
- **Mobile**: Full Screen، Portrait Optimized
- **Tablet**: Landscape Optimized، Side-by-Side Controls
- **Desktop**: غير مدعوم (Redirect إلى Control Panel)

## RTL/LTR SPECIFICS
- **RTL**: Buttons RTL Flow، Timer RTL، Navigation RTL
- **LTR**: Mirror

## THEME VARIATIONS
- **High Contrast**: Forced ON (للرؤية في الإضاءة المنخفضة)
- **Large Touch Targets**: 56px minimum
- **Dark Mode**: Default (للتوفير في البطارية)
- **Liturgical Season**: Accent Color على Active Buttons

## ACCESSIBILITY
- Voice Control Support (iOS/Android)
- Haptic Feedback على Press
- Voice Announcements: "Slide 5، Our Father" (Toggle)
- Large Text Support
- VoiceOver/TalkBack Optimized
- Emergency Stop: دائماً واضح ومتاح

## INTERACTIONS & ANIMATIONS
- Button Press: Scale(0.95) + Haptic + Sound (Toggle)
- Slide Change: Smooth Transition على جميع الشاشات
- Connection Status: Pulse Animation إذا Connecting
- Emergency Stop: Pulse Red Animation
- Battery Low: Warning Banner

## COMPONENTS TO REUSE
- `RemoteControlLayout`، `LargeButton`، `SlideCounter`، `TimerControl`، `SectionJump`، `ConnectionStatus`، `EmergencyStop`، `BatteryIndicator`، `HapticFeedback`، `VoiceAnnouncer`

---

## STITCH PROMPT FOR GENERATION

```
Create Liturgy Remote Control Mobile Web App.

LAYOUT:
- Full Screen PWA (Viewport: width=device-width، initial-scale=1، user-scalable=no)
- Background: #000000 (Pure Black للـ OLED، توفير البطارية)
- Safe Area Insets Support (Notch، Home Indicator)

HEADER (Sticky Top، h-16، Flex Items-center Justify-between، px-4، bg-black/90 backdrop-blur):
- Left: Session Name (Truncate، Text-white، Font-medium)
- Center: Connection Status (Flex Items-center Gap-2)
  * Dot: w-3 h-3 Rounded-full، Animated Pulse إذا Connecting
    - Green: Connected
    - Yellow: Connecting
    - Red: Disconnected
  * Text: "متصل" / "جاري الاتصال..." / "منقطع" (Text-xs، Text-gray-400)
- Right: Slide Counter (Text-lg، Font-mono، Text-white)
  * "٣ / ١٢" (Current / Total)
  * Tap → يفتح Slide Picker Modal

MAIN CONTROL GRID (Flex-1، Grid grid-cols-3 Gap-3، p-4، Safe Area Bottom):
- أزرار كبيرة (Min-h-[56px]، Min-w-[56px]، Rounded-xl، bg-white/10، border border-white/20، active:bg-white/20، Touch-friendly):
  * Row 1: Previous (Large ChevronLeft) | Black Screen (Square Icon، Toggle) | Next (Large ChevronRight)
  * Row 2: First Slide (Home Icon) | Timer Toggle (Play/Pause Icon) | Last Slide (End Icon)
  * Row 3: Jump to Section (List Icon) | Font Scale (+/-) | High Contrast (Contrast Icon، Toggle)
  * Row 4: Emergency Stop (Large، Red، bg-red-600/20، border-red-500، text-red-400) - Spans 2 cols
    * على Press: Confirm Modal → يرسل Emergency Stop لجميع الشاشات

SECONDARY CONTROLS (Collapsible، Default Open، mt-4، px-4):
- Section Jumper (Accordion):
  * Sections List: كل Section = Button (w-full، Text-left، py-3، Gap-2)
    - Section Number Badge، Title، Duration، Current Indicator (Primary Dot)
    - على Click: يرسل GoToSlide → يغلق Accordion
- Timer Control (إذا Visible):
  * Display: MM:SS (Font-mono، Text-2xl، Text-white، Tabular-nums)
  * Controls: Start/Pause (Primary)، Reset (Ghost)، +1min / -1min (Ghost-sm)
  * Mode: Countdown / Countup (Toggle)
  * Auto-hide عند Start

SETTINGS PANEL (Bottom Sheet، من Header Gear Icon):
- Font Scale: Slider (1.0x - 2.5x، Step 0.25، Live Sync)
- High Contrast: Toggle (Forced ON Default)
- Voice Announcements: Toggle (Default: Off)
- Haptic Feedback: Toggle (Default: On)
- Sound Effects: Toggle (Default: Off)
- Keep Screen On: Toggle (Wake Lock API، Default: On)
- Auto-lock Prevention: Toggle
- Connection Quality: Indicator (Excellent/Good/Poor)
- Device Info: Battery %، Network، Screen On Time

EMERGENCY STOP MODAL (على Press Emergency Button):
- Full Screen Overlay (bg-red-900/90)
- Center: Large Red Button (120px، Rounded-full، "إيقاف طارئ")
  * على Hold 2s: Confirm → يرسل Emergency Stop
  * Animation: Pulse Red، Vibration قوية
- Text: "سيتوقف العرض على جميع الشاشات فوراً"
- Cancel: "إلغاء" (Ghost، Bottom)

CONNECTION STATUS INDICATOR (دائم في Header):
- WebSocket Status: Real-time
- Latency Display: "٤٥ms" (إذا > 100ms: Warning Color)
- Reconnect Logic: Auto-reconnect مع Exponential Backoff
- Offline Queue: Actions تخزن وترسل عند Reconnect

VOICE ANNOUNCEMENTS (إذا Enabled):
- على Slide Change: "الشريحة ٥، أبانا الذي في السموات"
- على Black Screen: "شاشة سوداء"
- على Timer: "الدقيقة الأخيرة" / "انتهى الوقت"
- Language: Arabic/English/Coptic (من Settings)

PWA FEATURES:
- Manifest: Name، Icons، Shortcuts (Emergency Stop، Next Slide)
- Service Worker: Offline Cache للـ UI، Background Sync
- Install Prompt: بعد 30s Usage
- Wake Lock: يمنع Sleep أثناء الاستخدام

RESPONSIVE:
- Mobile Portrait: Grid 3 cols، Vertical Layout
- Mobile Landscape: Grid 4 cols، Horizontal Layout، Timer أكبر
- Tablet: Grid 4-5 cols، Side-by-Side Panels

RTL/LTR:
- dir="rtl" Default
- Grid Flow: RTL
- Timer Numbers: LTR (Tabular-nums)
- Icons: Directional Flipped

ACCESSIBILITY:
- Touch Targets: 56px Minimum (WCAG AAA)
- VoiceOver/TalkBack: جميع الأزرار موصوفة
- Voice Control: "Next Slide"، "Previous Slide"، "Black Screen"
- Haptic Feedback: على جميع Press (iOS/Android)
- High Contrast: Forced ON
- Large Text: يدعم System Font Scale
- Emergency Stop: دائماً Visible، Large، Red
- Screen Reader: يعلن Slide Number، Section Name
- Reduced Motion: يحترم System Setting
```