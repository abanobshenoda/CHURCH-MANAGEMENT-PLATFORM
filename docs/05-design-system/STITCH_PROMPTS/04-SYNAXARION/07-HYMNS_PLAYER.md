# Stitch Prompt: Synaxarion - Hymns Audio Player

## CONTEXT
- **Application**: Synaxarion Website
- **Component**: Hymns Audio Player (مشغل الألحان الصوتي)
- **Usage**: Saint Profile، Daily Readings، Feasts، Hymns Directory
- **User Role**: Public

## FUNCTIONALITY
- **Primary Purpose**: تشغيل الألحان والترتيلات الكنسية مع تحكم كامل
- **Key Features**:
  - Playlist Support (Multiple Hymns)
  - Audio Visualization (Waveform، Spectrum)
  - Lyrics Sync (Highlight الحالية)
  - Speed Control
  - Download
  - Share
  - Background Play (PWA)
  - Sleep Timer

## STITCH PROMPT FOR GENERATION

```
Create Hymns Audio Player Component for Synaxarion Website.

PLAYER STATES:
- Collapsed (Bottom Bar، Fixed، h-20): Title، Play/Pause، Progress، Expand
- Expanded (Modal/Sheet، Full Height): Full Controls، Playlist، Lyrics، Waveform
- Mini (Inline في Cards): Play/Pause فقط، Duration

EXPANDED PLAYER LAYOUT (Sheet/Modal، Max-h-[90vh]):
- Header (Sticky Top، Flex Items-center Justify-between، p-4، bg-secondary، Border-b):
  * Left: Back Button (إذا Modal)
  * Center: Hymn Title (Heading-sm، Truncate)
  * Right: Close/Minimize Button
- Main Content (Flex-1، Overflow-y-auto، p-4، Space-y-6):

=== WAVEFORM SECTION ===
- Canvas (Full Width، h-32، bg-tertiary، Rounded-lg):
  * Waveform Bars (Animated أثناء Play)
  * Playhead: Vertical Line (Primary، Animated)
  * Click/Drag → Seek
  * Hover: Time Tooltip
  * Regions: Verse/Chorus/Refrain Markers (Colored Segments)

=== CONTROLS SECTION (Flex Items-center Justify-center Gap-4، Flex-wrap) ===
- Previous/Next Track (Ghost، Large Icons)
- Play/Pause (Primary، Large، 56px، Loading State)
- Speed: Select (0.5x / 0.75x / 1x / 1.25x / 1.5x / 2x)
- Repeat: Off / One / All (Toggle Icons)
- Shuffle: Toggle
- Sleep Timer: Button → Modal (10/20/30/60/90 min / Custom / Off)

=== PROGRESS BAR (w-full، mt-4) ===
- Slider (h-2، Rounded-full، bg-tertiary، Thumb: w-4 h-4 Rounded-full Primary)
- Time Display: Current / Duration (Font-mono، Text-sm، Text-tertiary)
- Click على Bar → Seek

=== LYRICS SECTION (Collapsible، Default Open) ===
- Header: "الكلمات" + Toggle Sync (On/Off)
- Content (Max-h-64، Overflow-y-auto):
  * إذا Synced: Auto-scroll إلى Current Line، Highlight Current (Primary، Bold)
  * Lines: كل سطر = Div (py-1، Text-base، Text-secondary، Hover:bg-tertiary)
    - Current: Text-primary، Font-bold، Border-l-4 Primary
    - Click Line → Seek to Time
  * إذا لا Lyrics: "لا توجد كلمات متاحة" + "أضف كلمات" Button (إذا Editor)

=== PLAYLIST SECTION (Collapsible) ===
- Header: "قائمة التشغيل" (Count) + Sort/Shuffle/Repeat Buttons
- List (Max-h-64، Overflow-y-auto):
  * Item: Flex Items-center Justify-between Gap-3، p-3، Rounded-lg، Hover:bg-tertiary
    - Number، Title، Duration
    * Current: bg-primary/10، Border-l-4 Primary
    - Playing: Animation (Equalizer Bars)
    - Click → Play
    - Menu: Add to Queue، Remove، Download، Share

COLLAPSED BAR (Fixed Bottom، h-20، bg-secondary، Border-t، Flex Items-center Justify-between، px-4):
- Left: Artwork (h-12 w-12، Rounded، Object-cover) + Title/Artist
- Center: Controls (Prev، Play/Pause، Next، Progress Bar صغير)
- Right: Volume Slider، Expand Button (Full Screen Icon)

MINI PLAYER (Inline في Cards):
- Flex Items-center Gap-2
- Play/Pause Button (32px)
- Duration: "3:45"
- على Hover: يظهر Progress Bar صغير

BACKGROUND PLAY (PWA):
- Service Worker: Media Session API
- Lock Screen Controls: Play/Pause، Next/Prev، Seek
- Notification: Title، Artwork، Controls
- Background Audio: يستمر عند إغلاق Tab

VOICE COMMANDS (إذا Supported):
- "Play hymn"، "Pause"، "Next"، "Volume up"
- "Play [Hymn Name]"

RESPONSIVE:
- Mobile: Expanded = Sheet (Bottom، Full Height)، Collapsed = Fixed Bottom Bar
- Tablet/Desktop: Modal أو Sidebar
- Desktop: يمكن أن يكون Sidebar Permanent

RTL/LTR: RTL Default، Controls RTL Flow
ACCESSIBILITY:
- Keyboard: Space=Play/Pause، Arrows=Seek/Volume، M=Mute
- Screen Reader: يعلن Time، Track Change، Lyrics Sync
- VoiceOver/TalkBack: جميع Controls موصوفة
- High Contrast: Forced ON Option
- Reduced Motion: يحترم System Setting
```