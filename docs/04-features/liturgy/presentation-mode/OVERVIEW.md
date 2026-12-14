# Liturgy Presentation Mode - وضع عرض الليتورجيا

> **الميزة**: Presentation Mode
> **التطبيق**: Liturgy Presentation
> **الأولوية**: 🔴 Critical
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة
> **المميزات الفريدة**: Multi-screen (3+)، 100% Offline، High Contrast، Font Scaling، Keyboard Shortcuts، Remote Control

---

## 1. Overview
وضع عرض محسن للشاشات الكبيرة، البروجيكتور، وشاشات الكنيسة. مصمم للعمل **100% Offline** مع مزامنة متعددة الشاشات عبر BroadcastChannel، وتحكم عن بعد من الموبايل.

---

## 2. Business Purpose
- عرض المحتوى الليتورجي أثناء القداسات والصلوات في الكنيسة
- قراءة واضحة من مسافة 10+ متر (خط كبير، High Contrast)
- لا يعتمد على الإنترنت (الكنائس غالباً بلا واي فاي موثوق)
- تحكم سلس من الموبايل/التابلت للكاهن/الخادم
- دعم شاشات متعددة: رئيسية + ترجمة + كاميرا/بروجكتور

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Liturgy Operator** | `liturgy:presentation:start`، `liturgy:presentation:control`، `liturgy:screen:manage`، `liturgy:font:scale` |
| **Priest/Deacon** | `liturgy:remote:control` (من الموبايل)، `liturgy:bookmark:jump` |
| **System** | `liturgy:offline:sync` (Background) |

---

## 4. User Journey

### 4.1 الإعداد الأسبوعي (أونلاين - في المكتب/المنزل)
```
1. Liturgy Operator يفتح Liturgy Dashboard (Online)
2. Content Management → يتأكد من محتوى الأحد القادم:
   - قداس باسيلي (عربي + قبطي)
   - قراءات: بولس، كاثوليكون، إبركسيس، إنجيل
   - تسبحة كيهك (إن كان في كيهك)
   - أجبية الساعات
3. يضغط "Sync to Offline" → Service Worker يخزن كل شيء في IndexedDB
4. مؤشر Offline: ✅ "Ready for Sunday - 2.3 GB cached"
5. يغلق اللابتوب، يأخذه للكنيسة
```

### 4.2 يوم الأحد - تشغيل العرض (Offline تماماً)
```
1. يصل الكنيسة 8:00 ص، يفتح اللابتوب (لا واي فاي)
2. يفتح Liturgy Presentation → يفتح فوراً من Cache ⚡ (لا Loading)
3. يختار "Sunday Liturgy - 15 Tout" → يفتح في Presentation Mode
4. يضبط 3 شاشات موصولة (HDMI × 3):
   - شاشة 1 (الرئيسية - أمام الكاهن): نص عربي، خط 48px، High Contrast (أبيض على أسود)
   - شاشة 2 (للشعب - ترجمة): نص قبطي، خط 36px، High Contrast
   - شاشة 3 (بروجكتور/كاميرا): نفس شاشة 1 أو Camera Feed
5. يفتح الموبايل → liturgymote.local (أو IP اللابتوب)
6. Remote Control يظهر: Thumbnails للصفحات، أقسام (قداس، إنجيل، تسبحة، أجبية)
7. أثناء القداس: ينتقل بسلاسة:
   - Agpeya (الساعة التاسعة) → Pauline → Catholic → Praxis → Gospel
   - كل انتقال: Swipe على الموبايل أو Arrow Keys على اللابتوب
8. Font Scaling: يضغط "A+" على الموبايل → يكبر الخط على جميع الشاشات فوراً
9. في التسبحة: ينتقل لـ "Tasbeha" Section → Thumbnails للقطع
10. ينتهي → يخرج → البيانات محفوظة، الجلسة جاهزة للغد
```

### 4.3 Display Modes (أوضاع العرض)
```
1. Full Screen: محتوى واحد يملأ الشاشة (افتراضي)
2. Split Screen: يسار = عربي، يمين = قبطي (للقراءات المتوازية)
3. Ticker Mode: شريط سفلي متحرك مع آية/دعاء قصير
4. Camera Overlay: كاميرا الكاهن في زاوية، محتوى في الباقي
```

### 4.4 Keyboard Shortcuts (للتحكم من اللابتوب)
```
→ / Space / Page Down    : الصفحة التالية
← / Page Up              : الصفحة السابقة
Home                     : بداية القسم
End                      : نهاية القسم
1-9                      : قفز لقسم (1=قداس، 2=إنجيل، 3=تسبحة، 4=أجبية، 5=قراءات)
F                        : Toggle Fullscreen
H                        : Toggle High Contrast
+ / =                    : تكبير خط
- / _                    : تصغير خط
0                        : Reset Font Size
B                        : Bookmarks Panel
Esc                      : Exit Presentation Mode
```

---

## 5. UI Components

| المكون | الملف | الملاحظات |
|----------|-------|-----------|
| **PresentationLayout** | `pages/presentation/PresentationLayout.tsx` | Root: Toolbar، Viewport، Multi-screen Manager |
| **PresentationViewport** | `components/presentation/PresentationViewport.tsx` | **Core**: يعرض المحتوى، Font Scaling، High Contrast، Smooth Transitions |
| **MultiScreenManager** | `components/presentation/MultiScreenManager.tsx` | يكتشف شاشات، يعين محتوى لكل شاشة، Sync عبر BroadcastChannel |
| **ScreenConfigPanel** | `components/presentation/ScreenConfigPanel.tsx` | إعداد كل شاشة: Content، Font Size، Contrast، Orientation |
| **ContentRenderer** | `components/presentation/ContentRenderer.tsx` | يعرض: HTML/Markdown/PDF، Coptic Font، RTL، Pagination |
| **Toolbar** | `components/presentation/Toolbar.tsx` | Navigation، Font Scaler، High Contrast Toggle، Bookmarks، Display Mode، Exit |
| **RemoteControlServer** | `components/presentation/RemoteControlServer.tsx` | WebSocket/HTTP Server للـ Mobile Remote |
| **MobileRemoteUI** | `components/presentation/MobileRemoteUI.tsx` | Thumbnails، Sections، Navigation Buttons، Font Controls |
| **HighContrastToggle** | `components/presentation/HighContrastToggle.tsx` | زر كبير، حالة محفوظة، يطبق فوراً على جميع الشاشات |
| **FontScaler** | `components/presentation/FontScaler.tsx` | A+/A-/Reset، Persisted في localStorage، يطبق على جميع الشاشات |
| **BookmarksPanel** | `components/presentation/BookmarksPanel.tsx` | Quick Jump: Sections، Verses، Custom Bookmarks |
| **DisplayModeSelector** | `components/presentation/DisplayModeSelector.tsx` | Full/Split/Ticker/Camera Overlay |
| **OfflineIndicator** | `components/presentation/OfflineIndicator.tsx` | Status: Online/Offline، Cache Size، Last Sync، Queue |
| **KeyboardShortcutsHelp** | `components/presentation/KeyboardShortcutsHelp.tsx` | Overlay مع جميع الاختصارات (؟ key) |

---

## 6. Frontend Implementation

### 6.1 Pages & Routes
```
/liturgy/presentation              → Landing: اختر محتوى، شاشات
/liturgy/presentation/:contentId   → PresentationViewport (Main)
/liturgy/presentation/:contentId/remote  → Mobile Remote UI (خدمة محلية)
/liturgy/presentation/:contentId/config  → Screen Config
```

### 6.2 Multi-Screen Architecture
```typescript
// hooks/useMultiScreen.ts
export function useMultiScreen() {
  const [screens, setScreens] = useState<ScreenConfig[]>([]);
  const [primaryScreen, setPrimaryScreen] = useState<ScreenConfig>();
  
  // Detect screens via Screen API (Chrome/Edge) أو Manual Config
  useEffect(() => {
    if ('getScreenDetails' in window) {
      // Screen API متاح
      window.getScreenDetails().then(details => {
        setScreens(details.screens.map(s => ({
          id: `screen-${s.screenId}`,
          label: s.label || `Screen ${s.screenId}`,
          width: s.currentWidth,
          height: s.currentHeight,
          isPrimary: s.isPrimary,
          isInternal: s.isInternal,
        })));
      });
    }
  }, []);
  
  // BroadcastChannel for Sync
  const channel = useRef(new BroadcastChannel('liturgy-presentation'));
  
  const broadcast = (action: PresentationAction) => {
    channel.current.postMessage(action);
    // Apply locally too
    applyAction(action);
  };
  
  useEffect(() => {
    channel.current.onmessage = (e) => applyAction(e.data);
    return () => channel.current.close();
  }, []);
  
  return { screens, primaryScreen, broadcast, setScreenConfig };
}

// Presentation Actions
type PresentationAction = 
  | { type: 'NAVIGATE_NEXT' }
  | { type: 'NAVIGATE_PREV' }
  | { type: 'JUMP_TO', section: string, page: number }
  | { type: 'FONT_SCALE', scale: number }
  | { type: 'HIGH_CONTRAST', enabled: boolean }
  | { type: 'DISPLAY_MODE', mode: DisplayMode };
```

### 6.3 Content Rendering (PDF/HTML/Markdown)
```typescript
// components/presentation/ContentRenderer.tsx
export function ContentRenderer({ content, fontScale, highContrast, copticFont }) {
  const [pages, setPages] = useState<PageContent[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  
  useEffect(() => {
    if (content.type === 'pdf') {
      // PDF.js للـ PDF rendering
      loadPDF(content.url).then(pdf => {
        const rendered = await pdf.getPages();
        setPages(rendered.map(p => ({ type: 'canvas', data: p })));
      });
    } else if (content.type === 'html') {
      // HTML مباشر مع Coptic Font
      setPages([{ type: 'html', data: content.html }]);
    } else if (content.type === 'markdown') {
      // Markdown → HTML
      setPages([{ type: 'html', data: markdownToHtml(content.md) }]);
    }
  }, [content]);
  
  return (
    <div 
      className={cn(
        'presentation-content',
        highContrast && 'high-contrast',
        `font-scale-${fontScale}` // CSS Variable
      )}
      style={{ fontSize: `${48 * fontScale}px` }} // Base 48px
    >
      {pages[currentPage]?.type === 'html' && (
        <div 
          className="prose prose-lg rtl:prose-rtl max-w-none"
          style={{ 
            fontFamily: copticFont ? '"New Athanasius", serif' : 'inherit',
            direction: 'rtl'
          }}
          dangerouslySetInnerHTML={{ __html: pages[currentPage].data }}
        />
      )}
      {pages[currentPage]?.type === 'canvas' && (
        <canvas ref={canvasRef} />
      )}
    </div>
  );
}
```

### 6.4 Offline-First (Service Worker + IndexedDB)
```typescript
// sw.js (Workbox)
import { precacheAndRoute } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { CacheFirst, StaleWhileRevalidate } from 'workbox-strategies';

precacheAndRoute(self.__WB_MANIFEST);

// Cache جميع المحتوى الليتورجي
registerRoute(
  ({ url }) => url.pathname.startsWith('/api/liturgy/content/'),
  new CacheFirst({ cacheName: 'liturgy-content', plugins: [{ cacheWillUpdate: async ({ response }) => response.ok ? response : null }] })
);

// IndexedDB for Large Content (PDFs, Images)
const db = await openDB('liturgy-offline', 1, {
  upgrade(db) {
    db.createObjectStore('content', { keyPath: 'id' });
    db.createObjectStore('thumbnails', { keyPath: 'id' });
    db.createObjectStore('sync-queue', { keyPath: 'id', autoIncrement: true });
  }
});

// Sync Queue for Offline Actions
async function queueOfflineAction(action: OfflineAction) {
  const db = await getDB();
  await db.add('sync-queue', { ...action, timestamp: Date.now() });
  registerSync('offline-sync');
}

// Background Sync
self.addEventListener('sync', (event) => {
  if (event.tag === 'offline-sync') {
    event.waitUntil(processSyncQueue());
  }
});
```

---

## 7. Backend Implementation (للإعداد والمزامنة فقط)

### 7.1 Module Structure (لإدارة المحتوى والمزامنة)
```
liturgy/
├── presentation/
│   ├── presentation.module.ts
│   ├── controllers/
│   │   ├── presentation-content.controller.ts  # Content CRUD، Sync Manifest
│   │   └── presentation-sync.controller.ts     # Offline Sync Manifest
│   ├── services/
│   │   ├── presentation-content.service.ts
│   │   ├── presentation-sync.service.ts        # Generates Manifest for SW
│   │   └── remote-control.service.ts           # WebSocket Signaling (اختياري)
│   └── dto/
│       ├── content-manifest.dto.ts
│       └── sync-manifest.dto.ts
```

### 7.2 Key Endpoints (للتحضير فقط - العرض يعمل Offline)
| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/api/liturgy/presentation/manifest` | **Sync Manifest**: قائمة محتوى، Hashes، Versions للـ Service Worker |
| GET | `/api/liturgy/presentation/content/:id` | Content Data (PDF/HTML) - يتم Cache |
| POST | `/api/liturgy/presentation/sync` | Receives Offline Actions Queue (Future) |
| GET | `/api/liturgy/remote/signaling` | WebSocket Signaling للـ Remote Control (إذا مش P2P) |

### 7.3 Sync Manifest (للـ Service Worker)
```typescript
// Response: /api/liturgy/presentation/manifest
interface SyncManifest {
  version: string;           // Manifest Version
  generatedAt: string;       // ISO Date
  content: ContentManifest[]; // كل محتوى مع Hash
  themes: ThemeManifest[];   // Liturgical Themes (High Contrast)
  fonts: FontManifest[];     // Coptic Fonts URLs
}

interface ContentManifest {
  id: string;
  title: { ar: string; coptic: string };
  type: 'liturgy' | 'tasbeha' | 'readings' | 'agpeya' | 'synaxarion' | 'katamaros' | 'feasts' | 'gospel';
  copticDate: { month: number; day: number; }; // للمناسبة
  files: FileManifest[];     // PDF، HTML، Images، Audio
  hash: string;              // SHA256 للـ Cache Validation
  size: number;              // Bytes
  lastModified: string;
}

interface FileManifest {
  url: string;               // Relative URL
  type: 'pdf' | 'html' | 'image' | 'audio' | 'font';
  hash: string;
  size: number;
}
```

---

## 8. Database Requirements (Prisma)

```prisma
model LiturgyContent {
  id            String   @id @default(cuid())
  churchId      String
  church        Church   @relation(fields: [churchId], references: [id])
  
  titleAr       String
  titleCoptic   String
  titleEn       String?
  
  type          ContentType // LITURGY، TASBEHA، READINGS، AGPEYA، SYNAXARION، KATAMAROS، FEASTS، GOSPEL
  
  // Coptic Calendar Binding
  copticMonth   Int?     // 1-13
  copticDay     Int?     // 1-30
  feastId       String?  // للربط بـ Feast
  isRecurring   Boolean  @default(false) // يظهر كل سنة
  
  // Content Files
  pdfUrl        String?  // Main PDF
  htmlContent   String?  // Alternative HTML
  thumbnailUrl  String?
  
  // Structure
  sections      Json?    // [{ id, title, order, pages: [{number, content}] }]
  bookmarks     Json?    // [{ sectionId, page, label }]
  
  // Metadata
  language      Language[] @default([AR, COPTIC]) // AR، COPTIC، EN
  isActive      Boolean  @default(true)
  version       Int      @default(1)
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  createdBy     String
  
  @@index([churchId, type, isActive])
  @@index([copticMonth, copticDay])
}

enum ContentType {
  LITURGY
  TASBEHA
  READINGS
  AGPEYA
  SYNAXARION
  KATAMAROS
  FEASTS
  GOSPEL
}

enum Language {
  AR
  COPTIC
  EN
}

model PresentationSession {
  id            String   @id @default(cuid())
  churchId      String
  contentId     String
  content       LiturgyContent @relation(fields: [contentId], references: [id])
  operatorId    String   // User ID
  screens       Json     // [{screenId, config, contentSection}]
  fontScale     Float    @default(1.0)
  highContrast  Boolean  @default(true)
  displayMode   DisplayMode @default(FULLSCREEN)
  startedAt     DateTime @default(now())
  endedAt       DateTime?
  
  @@index([churchId, startedAt])
}

enum DisplayMode {
  FULLSCREEN
  SPLIT_SCREEN
  TICKER
  CAMERA_OVERLAY
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-PRES-01 | **100% Offline**: العرض يعمل بدون إنترنت، Service Worker + IndexedDB |
| BR-PRES-02 | **Multi-Screen Sync**: BroadcastChannel، Primary Screen يتحكم، الباقي يتبع |
| BR-PRES-03 | **High Contrast Mandatory**: Presentation Mode يستخدم High Contrast افتراضياً |
| BR-PRES-04 | **Font Scaling Global**: تغيير الخط يطبق على جميع الشاشات فوراً |
| BR-PRES-05 | **Remote Control Local Only**: شبكة محلية فقط (mDNS أو IP مباشر) |
| BR-PRES-06 | **Keyboard Shortcuts**: تعمل في Fullscreen، لا تتعارض مع Browser |
| BR-PRES-07 | **Smooth Transitions**: 300ms بين الصفحات/الأقسام، لا Flash |
| BR-PRES-08 | **Coptic Font Support**: خط "New Athanasius" أو مشابه، Fallback موجود |
| BR-PRES-09 | **Content Pagination**: PDF/HTML مقسم لصفحات، Navigation سلس |
| BR-PRES-10 | **Session Persistence**:_fontScale، High Contrast، Current Page محفوظة في localStorage |
| BR-PRES-11 | **Offline Indicator**: يظهر حالة Cache، آخر Sync، حجم البيانات |
| BR-PRES-12 | **Auto-Sync on Online**: عند عودة الإنترنت، يحدث Manifest، يحمّل محتوى جديد |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/liturgy-presentation.ts
export const contentManifestSchema = z.object({
  id: z.string(),
  titleAr: z.string().min(1),
  titleCoptic: z.string().min(1),
  type: z.enum(['LITURGY', 'TASBEHA', 'READINGS', 'AGPEYA', 'SYNAXARION', 'KATAMAROS', 'FEASTS', 'GOSPEL']),
  copticMonth: z.number().int().min(1).max(13).optional(),
  copticDay: z.number().int().min(1).max(30).optional(),
  files: z.array(z.object({
    url: z.string().url(),
    type: z.enum(['pdf', 'html', 'image', 'audio', 'font']),
    hash: z.string().length(64), // SHA256
    size: z.number().positive(),
  })).min(1),
  sections: z.array(z.object({
    id: z.string(),
    title: z.string(),
    order: z.number().int(),
    pages: z.array(z.object({
      number: z.number().int(),
      content: z.string(), // HTML or Page Reference
    })),
  })).optional(),
});

export const screenConfigSchema = z.object({
  screenId: z.string(),
  label: z.string(),
  assignedContent: z.enum(['primary', 'secondary', 'camera', 'custom']).default('primary'),
  fontScale: z.number().positive().default(1.0),
  highContrast: z.boolean().default(true),
  orientation: z.enum(['landscape', 'portrait']).default('landscape'),
});

export type ContentManifestInput = z.infer<typeof contentManifestSchema>;
export type ScreenConfigInput = z.infer<typeof screenConfigSchema>;
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **شاشة تنفصل أثناء العرض** | BroadcastChannel يفقدها، Primary يستمر، عند إعادة الاتصال → Re-sync |
| **PDF كبير جداً (> 100MB)** | Streaming PDF.js، تحميل صفحات عند الطلب (Lazy) |
| **خط قبطي غير محمل** | Fallback: Noto Sans Coptic، أو Unicode Font |
| **Memory Pressure على اللابتوب** | تفريغ صفحات PDF غير مرئية، Limit Cache Size |
| **تغيير دقة الشاشة** | Re-render مع الأبعاد الجديدة، Font Scale محفوظ |
| **Multiple Presentation Tabs** | BroadcastChannel ينسق، Tab واحد Primary |
| **Remote Control يفقد الاتصال** | Heartbeat كل 5s، بعد 15s → يظهر "Disconnected" |
| **Battery Critical** | Warning، اقتراح تقليل Brightness، حفظ State |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `pdfjs-dist` | PDF Rendering في المتصفح |
| `broadcast-channel` | Multi-tab/window Sync (أو Native API) |
| `idb` / `dexie` | IndexedDB Wrapper |
| `workbox` | Service Worker Generation |
| `socket.io-client` | Remote Control Signaling |
| `qrcode` | QR Code للـ Remote Connection |
| `@church/ui-components` | Toolbar، FontScaler، HighContrastToggle، Bookmarks |
| `@church/liturgical-theming` | High Contrast Themes، Seasonal Colors |
| `clsx` + `tailwind-merge` | Dynamic Classes |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **Chrome DevTools** | Application Tab: Service Worker، IndexedDB، Cache Storage |
| **Lighthouse PWA Audit** | Offline Capability، Installability |
| **Screen API Polyfill** | اختبار Multi-screen على شاشة واحدة |
| **Network Throttling** | محاكاة Offline/Slow |
| **Remote Debugging** | Chrome://inspect للـ Mobile Remote |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Prisma Models (LiturgyContent، PresentationSession) + Migration | 0.5 يوم |
| 2 | Content Management API (CRUD، Manifest Generation) | 2 يوم |
| 3 | Service Worker Setup (Workbox، Precaching، Runtime Caching) | 2 يوم |
| 4 | IndexedDB Schema + Sync Queue | 1.5 يوم |
| 5 | PresentationViewport Component (Core Rendering) | 3 يوم |
| 6 | MultiScreenManager (Screen API، BroadcastChannel) | 2 يوم |
| 7 | ContentRenderer (PDF.js، HTML، Markdown، Coptic Font) | 3 يوم |
| 8 | Toolbar + Navigation (Keyboard Shortcuts، Font Scaler، High Contrast) | 2 يوم |
| 9 | Remote Control (WebSocket/P2P، Mobile UI، QR Connection) | 3 يوم |
| 10 | Display Modes (Full/Split/Ticker/Camera) | 1.5 يوم |
| 11 | Bookmarks/Quick Jump + Sections Navigation | 1 يوم |
| 12 | Offline Sync (Background Sync، Conflict Resolution) | 2 يوم |
| 13 | High Contrast Variants Integration (Liturgical Theming) | 1 يوم |
| 13 | Testing: Offline، Multi-screen، Remote، Performance | 2 يوم |
| 14 | E2E: Full Sunday Flow (Setup → Sync → Present → End) | 1.5 يوم |
| **المجموع** | | **~27 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | ContentRenderer: PDF/HTML/Markdown، Pagination، Coptic Font |
| **Unit Tests** | MultiScreenManager: BroadcastChannel، Screen Config، Sync Actions |
| **Unit Tests** | Service Worker: Cache Strategies، Manifest Validation، Offline Queue |
| **Integration Tests** | Content Sync: Manifest → Download → Cache → Verify Hash |
| **E2E Tests** | Full Flow: Setup Content → Sync Offline → 3 Screens → Remote Control → Present |
| **E2E Tests** | Offline: Disconnect → Present 2 Hours → Connect → Auto-Sync |
| **Performance** | PDF 500 Pages: Navigation Speed، Memory Usage، Frame Rate |
| **Multi-screen** | 3+ Screens: Sync Latency < 50ms، Independent Config |
| **Remote Control** | Mobile → Desktop: Navigation، Font Scale، Section Jump |
| **Accessibility** | High Contrast: WCAG AAA، Font Scaling: 48px → 120px |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Presentation Mode** | Liturgical Theming (High Contrast)، UI Components (Toolbar، FontScaler)، Coptic Calendar، Offline Sync، Content Management |
| **Remote Control** | Presentation Mode، WebSocket Signaling، QR Code |
| **Multi-Screen** | Presentation Mode، BroadcastChannel، Screen API |
| **Content Management** | Liturgy Content API، File Upload، Coptic Calendar |

---

## 17. Completion Criteria

- [ ] Content Management: CRUD، Manifest Generation، File Upload يعمل
- [ ] Service Worker: Precaches Manifest، Caches Content، Offline Works
- [ ] IndexedDB: Stores Content، Thumbnails، Sync Queue
- [ ] PresentationViewport: رندر PDF/HTML، Font Scaling، High Contrast، Smooth Transitions
- [ ] Multi-Screen: 3+ Screens Detected، Independent Config، BroadcastChannel Sync < 50ms
- [ ] Remote Control: Mobile Connects via QR، Thumbnails، Navigation، Font Scale يعمل على جميع الشاشات
- [ ] Display Modes: Full/Split/Ticker/Camera تعمل
- [ ] Keyboard Shortcuts: جميع الاختصارات تعمل في Fullscreen
- [ ] Offline: 2+ Hours Presentation بدون إنترنت، Auto-Sync عند الاتصال
- [ ] High Contrast: WCAG AAA، يعمل مع جميع الثيمات الموسمية
- [ ] Coptic Font: "New Athanasius" محمل، Fallback موجود
- [ ] Performance: 60fps Navigation، < 200ms Page Switch، Memory < 500MB
- [ ] Unit Tests ≥ 90% Core Logic
- [ ] E2E Tests: Sunday Flow كامل

---

## 18. Future Improvements

- [ ] **Video Streaming** للبث المباشر (WebRTC)
- [ ] **Audio Playback** للألحان والترانيم (مع Sync)
- [ ] **AI Content Suggestions** بناءً على اليوم الليتورجي
- [ ] **Multi-Church Sync** للمحتوى المشترك (Phase 3)
- [ ] **Gesture Control** على الشاشة اللمسية (Swipe، Pinch)
- [ ] **Projector Keystone Correction** رقمي
- [ ] **Auto-Advance with Timing** للقراءات الموقوتة

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Liturgy > Presentation Mode*
