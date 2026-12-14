# Attendance Management - إدارة الحضور (Controller)

> **الميزة**: Attendance Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة
> **المميزات الفريدة**: Kiosk Mode، QR Code Scanning، Offline Queue، Multi-user Attendance، 3 Tabs (Absents/Attends/All)

---

## 1. Overview
نظام شامل لإدارة حضور الفعاليات مع دعم **Kiosk Mode** للمسح الذاتي، **QR Code Scanning** عبر كاميرا الويب، **Offline Queue** للمزامنة اللاحقة، وواجهة حضور يدوية متقدمة مع 3 تبويبات.

---

## 2. Business Purpose
- تسجيل حضور دقيق وسريع للفعاليات (قداسات، دروس، اجتماعات)
- **Kiosk Mode**: السماح للأعضاء بتسجيل حضورهم ذاتياً عبر مسح QR على بطاقاتهم
- **QR Scanner**: استخدام كاميرا اللابتوب/التابلت لمسح الكود
- **Offline Support**: يعمل بدون إنترنت، يزامن عند العودة
- تقارير حضور تفصيلية، نسب حضور، تحليل غيابات

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | `attendance:*` (جميع الفعاليات، جميع الفصول) |
| **Church Admin** | `attendance:*` |
| **Teacher** | `attendance:mark` (فصوله فقط)، `attendance:kiosk_mode` (فعاليات فصوله)، `attendance:qr_scan`، `attendance:reports` (فصوله) |
| **Deacon/Student** | `attendance:view` (ذاتهم)، `attendance:self_checkin` (via Kiosk) |

---

## 4. User Journey

### 4.1 Kiosk Mode (Self Check-in) - الاستخدام الرئيسي
```
1. Controller يفتح Event → "Enter Attendance" → يختار "Kiosk Mode"
2. النظام يطلب Camera Permission → يفتح Fullscreen Kiosk
3. يضع اللابتوب/التابلت على منصة الدخول
4. الأعضاء يمررون:
   - يمسحون QR Code على بطاقاتهم/هواتفهم
   - النظام: Validate QR → Member ID + Event ID + Signature
   - نجاح: ✅ Green Screen + صوت تأكيد + اسم العضو يظهر 3 ثوانٍ
   - فشل: ❌ Red Screen + صوت خطأ + سبب (Not in Event، Already Attended، Invalid QR)
5. Sidebar يظهر: Present (45)، Absent (12)، Last Update: Real-time
6. Controller يضغط "Finish" → Session Closed → Report Generated
```

### 4.2 QR Code Scanning (Manual Operator)
```
1. من Event Card → "Enter Attendance" → Attendance Modal
2. التبويب "Scanner" → Camera Access → Overlay مع Frame
3. العضو يقدم بطاقة QR → Operator يمسح
4. نفس Validation ك Kiosk → يضاف للحاضرين
5. مفيد لـ: أعضاء بلا بطاقات، زوار، استثناءات
```

### 4.3 Manual Attendance (Search + Add)
```
1. Attendance Modal → Tab "Manual"
2. Search: Name / Mobile / National ID → Results في Cards
3. Click Member → "Mark Present" → يضاف للحاضرين مع Timestamp
4. "Add Member Not in Event" → يفتح Member Search → يضاف للحدث + يسجل حضور
5. Bulk: Select Multiple → "Mark All Present"
```

### 4.4 Attendance Modal - 3 Tabs Structure
```
Tab 1: Absents (الغائبين)
- List: Members المتوقع حضورهم لكن لم يحضروا
- Actions: Mark Present، Contact (Call/Message)، Add Missing Task

Tab 2: Attends (الحاضرين)
- List: Members الذين حضروا مع Timestamp، Attended By
- Actions: Undo (Cancel Attendance)، View Details

Tab 3: All (الجميع)
- Combined View مع Status Badge: Present / Absent / Late
- Filters: Class، Gender، Search
- Export: Present/Absent مع Classes Filter
```

### 4.5 Offline Queue Sync
```
1. Kiosk Mode يعمل Offline (Service Worker + IndexedDB)
2. كل Scan → يخزن محلياً في Queue مع Timestamp
3. عند عودة الإنترنت → Background Sync → POST /attendance/bulk
4. Server: يعالج بالترتيب، يحل التضاربات (Duplicate، Deleted Member)
5. Result: Synced Count، Conflicts Report → Notification للـ Controller
```

---

## 5. UI Components

| المكون | الملف | الملاحظات |
|----------|-------|-----------|
| **AttendanceSessionPage** | `pages/attendance/SessionPage.tsx` | Container للجلسة |
| **KioskModeWrapper** | `components/attendance/KioskModeWrapper.tsx` | **Fullscreen**، Camera، QR Scanner، Touch Optimized، Disable Context Menu |
| **QRScanner** | `components/attendance/QRScanner.tsx` | Web Camera API، `@zxing/library`، Overlay Frame، Beep Sound |
| **AttendanceModal** | `components/attendance/AttendanceModal.tsx` | 3 Tabs: Absents/Attends/All، Search، Filters، Export |
| **AttendanceTabs** | `components/attendance/AttendanceTabs.tsx` | Tab Navigation مع Counts Badges |
| **AbsentsList** | `components/attendance/AbsentsList.tsx` | Cards مع Actions: Mark Present، Contact، Add Missing |
| **AttendsList** | `components/attendance/AttendsList.tsx` | List مع Timestamp، Attended By، Undo Button |
| **AllList** | `components/attendance/AllList.tsx` | Unified View مع Status Badges، Filters |
| **KioskSidebar** | `components/attendance/KioskSidebar.tsx` | Real-time Counts: Present/Absent، Last Scans Feed |
| **OfflineIndicator** | `components/attendance/OfflineIndicator.tsx` | Status Badge، Queue Count، Last Sync Time |
| **ScanResultToast** | `components/attendance/ScanResultToast.tsx` | Success/Error Animation، Member Name، Auto-dismiss |
| **AttendanceReports** | `components/attendance/AttendanceReports.tsx` | Statistics، Charts، Export |

---

## 6. Frontend Implementation

### 6.1 Pages & Routes
```
/attendance                    → List of Sessions (Upcoming, Ongoing, Past)
/attendance/session/:id        → AttendanceSessionPage
/attendance/session/:id/kiosk  → KioskModeWrapper (Fullscreen Route)
/attendance/session/:id/modal  → AttendanceModal (للأجهزة غير Kiosk)
/attendance/reports            → Reports Dashboard
```

### 6.2 State Management
```typescript
// stores/attendanceStore.ts
interface AttendanceState {
  // Session
  currentSession: AttendanceSession | null;
  sessionMembers: SessionMember[]; // Members في الحدث
  
  // Kiosk
  kioskMode: boolean;
  cameraPermission: 'granted' | 'denied' | 'prompt';
  scanQueue: OfflineScan[]; // للـ Offline
  
  // Modal
  modalTabs: 'absents' | 'attends' | 'all';
  searchQuery: string;
  filters: AttendanceFilters;
  
  // Real-time
  presentCount: number;
  absentCount: number;
  lastScans: ScanEvent[]; // للـ Kiosk Sidebar Feed
  
  // Actions
  startKiosk: (sessionId: string) => Promise<void>;
  scanQR: (qrData: string) => Promise<ScanResult>;
  manualMarkPresent: (memberId: string) => Promise<void>;
  undoAttendance: (recordId: string) => Promise<void>;
  syncOfflineQueue: () => Promise<SyncResult>;
  generateReport: (sessionId: string, format: ExportFormat) => Promise<Blob>;
}
```

### 6.3 QR Code Format
```typescript
// QR Data Structure (موقع في Member Card / Event Badge)
interface AttendanceQRData {
  v: 1;                    // Version
  memberId: string;        // Member CUID
  eventId: string;         // Event CUID
  sessionId?: string;      // Session CUID (اختياري)
  timestamp: number;       // Unix timestamp للإنشاء
  sig: string;             // HMAC-SHA256(secret, `${memberId}|${eventId}|${timestamp}`)
}

// Validation في Backend:
// 1. Verify HMAC Signature
// 2. Check Timestamp ليس قديماً (> 24h)
// 3. Check Member موجود، نشط، في الحدث
// 4. Check Session نشطة
// 5. Check ليس مسجل حضور بالفعل
```

### 6.4 Camera & QR Implementation
```typescript
// hooks/useQRScanner.ts
import { BrowserMultiFormatReader } from '@zxing/library';

export function useQRScanner(onScan: (data: string) => void) {
  const readerRef = useRef<BrowserMultiFormatReader>();
  const videoRef = useRef<HTMLVideoElement>();
  
  useEffect(() => {
    readerRef.current = new BrowserMultiFormatReader();
    const constraints = { video: { facingMode: 'environment' } }; // Back camera
    
    readerRef.current.decodeFromVideoDevice(undefined, videoRef.current, (result) => {
      if (result) {
        onScan(result.getText());
        // Play success sound
        playBeep('success');
      }
    });
    
    return () => readerRef.current?.reset();
  }, [onScan]);
  
  return { videoRef };
}

// Sound Feedback
function playBeep(type: 'success' | 'error') {
  const ctx = new AudioContext();
  const oscillator = ctx.createOscillator();
  oscillator.type = 'sine';
  oscillator.frequency.value = type === 'success' ? 800 : 300;
  oscillator.connect(ctx.destination);
  oscillator.start();
  oscillator.stop(ctx.currentTime + 0.15);
}
```

---

## 7. Backend Implementation (NestJS)

### 7.1 Module Structure
```
attendance/
├── attendance.module.ts
├── controllers/
│   ├── attendance.controller.ts        # Sessions، Records، Kiosk، Reports
│   └── attendance-kiosk.controller.ts  # Kiosk-specific endpoints
├── services/
│   ├── attendance.service.ts           # Core Logic
│   ├── attendance-session.service.ts   # Session Management
│   ├── attendance-kiosk.service.ts     # Kiosk Logic (Validation، Queue)
│   ├── attendance-offline.service.ts   # Offline Sync Processing
│   ├── qr-code.service.ts              # QR Generation/Validation
│   └── attendance-report.service.ts    # Reports Generation
├── dto/
│   ├── create-session.dto.ts
│   ├── mark-attendance.dto.ts
│   ├── kiosk-scan.dto.ts
│   ├── offline-sync.dto.ts
│   ├── attendance-filters.dto.ts
│   └── attendance-report.dto.ts
├── guards/
│   ├── kiosk-mode.guard.ts             // Special guard for Kiosk
│   └── attendance-permissions.guard.ts
└── attendance.module.ts
```

### 7.2 Key Endpoints
| Method | Endpoint | الوصف | Guard |
|--------|----------|-------|-------|
| POST | `/attendance/sessions` | Create Session (Event + Date/Time + Classes) | Controller |
| GET | `/attendance/sessions` | List Sessions مع Filters | Controller |
| GET | `/attendance/sessions/:id` | Session Details مع Members | Controller |
| POST | `/attendance/sessions/:id/start` | Start Session (Kiosk/Manual) | Controller |
| POST | `/attendance/sessions/:id/end` | End Session، Generate Report | Controller |
| POST | `/attendance/sessions/:id/kiosk/scan` | **Kiosk Scan Endpoint** (Member ID + QR Sig) | KioskModeGuard |
| POST | `/attendance/sessions/:id/manual` | Manual Mark Present | Controller/Teacher |
| DELETE | `/attendance/records/:id` | Undo Attendance | Controller/Teacher |
| POST | `/attendance/offline/sync` | **Offline Queue Sync** (Bulk) | Authenticated |
| GET | `/attendance/sessions/:id/report` | Report (PDF/Excel) | Controller |
| GET | `/attendance/sessions/:id/export` | Export Records | Controller |

### 7.3 Kiosk Scan Service
```typescript
// services/attendance-kiosk.service.ts
export class AttendanceKioskService {
  async processScan(sessionId: string, qrData: string, deviceInfo: DeviceInfo): Promise<ScanResult> {
    // 1. Parse & Validate QR
    const parsed = this.parseQR(qrData);
    if (!this.verifySignature(parsed)) return { success: false, reason: 'Invalid Signature' };
    
    // 2. Check Session
    const session = await this.sessionRepo.findActive(sessionId);
    if (!session) return { success: false, reason: 'Session Not Active' };
    
    // 3. Check Member
    const member = await this.memberRepo.findById(parsed.memberId);
    if (!member || !member.isActive) return { success: false, reason: 'Member Not Found/Inactive' };
    
    // 4. Check Member in Event
    const isInEvent = await this.eventMemberRepo.exists(session.eventId, member.id);
    if (!isInEvent) return { success: false, reason: 'Member Not In Event' };
    
    // 5. Check Duplicate
    const existing = await this.recordRepo.findBySessionAndMember(sessionId, member.id);
    if (existing) return { success: false, reason: 'Already Attended', record: existing };
    
    // 6. Create Record
    const record = await this.recordRepo.create({
      sessionId,
      memberId: member.id,
      markedBy: 'kiosk', // أو deviceInfo.userId إن وجد
      method: 'qr_scan',
      deviceInfo,
    });
    
    // 7. Emit Real-time Event (Socket.IO)
    this.eventEmitter.emit('attendance.marked', { sessionId, record, member });
    
    return { success: true, record, member };
  }
  
  async processOfflineQueue(queue: OfflineScan[], sessionId: string): Promise<SyncResult> {
    const results = { synced: 0, conflicts: [] as Conflict[] };
    for (const scan of queue) {
      const result = await this.processScan(sessionId, scan.qrData, scan.deviceInfo);
      if (result.success) results.synced++;
      else results.conflicts.push({ scan, reason: result.reason });
    }
    return results;
  }
}
```

---

## 8. Database Requirements (Prisma Models)

```prisma
model AttendanceSession {
  id          String   @id @default(cuid())
  churchId    String
  church      Church   @relation(fields: [churchId], references: [id])
  eventId     String
  event       Event    @relation(fields: [eventId], references: [id])
  name        String?  // Custom name for session
  startTime   DateTime
  endTime     DateTime?
  status      SessionStatus @default(SCHEDULED) // SCHEDULED، ACTIVE، ENDED، CANCELLED
  mode        AttendanceMode @default(MANUAL) // MANUAL، KIOSK، BOTH
  targetClasses String[] // Class IDs، أو [] للجميع
  allowKiosk  Boolean  @default(true)
  allowManual Boolean  @default(true)
  qrSecret    String   @default(uuid()) // HMAC Secret للـ QR
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  createdBy   String
  endedBy     String?
  endedAt     DateTime?
  
  records     AttendanceRecord[]
  
  @@index([churchId, status])
  @@index([eventId])
  @@index([startTime])
}

model AttendanceRecord {
  id            String   @id @default(cuid())
  churchId      String
  sessionId     String
  session       AttendanceSession @relation(fields: [sessionId], references: [id], onDelete: Cascade)
  memberId      String
  member        Member   @relation(fields: [memberId], references: [id], onDelete: Cascade)
  markedAt      DateTime @default(now())
  markedBy      String   // User ID أو 'kiosk' أو 'offline-sync'
  method        AttendanceMethod // QR_SCAN، MANUAL، KIOSK_SELF، IMPORT
  deviceInfo    Json?    // { userAgent، ip، screenResolution، offline: boolean }
  isOffline     Boolean  @default(false) // تم تسجيله Offline
  syncedAt      DateTime? // когда سينك
  
  @@unique([sessionId, memberId]) // One attendance per member per session
  @@index([churchId, sessionId])
  @@index([memberId])
  @@index([markedAt])
}

enum SessionStatus {
  SCHEDULED
  ACTIVE
  ENDED
  CANCELLED
}

enum AttendanceMode {
  MANUAL
  KIOSK
  BOTH
}

enum AttendanceMethod {
  QR_SCAN
  MANUAL
  KIOSK_SELF
  IMPORT
  OFFLINE_SYNC
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-ATT-01 | Session واحدة لكل Event في نفس الوقت (لا تداخل) |
| BR-ATT-02 | Member واحد = حضور واحد لكل Session (Unique Constraint) |
| BR-ATT-03 | QR Signature: HMAC-SHA256 مع Secret لكل Session، ينتهي بـ 24 ساعة |
| BR-ATT-04 | Kiosk Mode: Fullscreen، Disable Context Menu، Disable Shortcuts (F11، Ctrl+W، إلخ) |
| BR-ATT-05 | Offline Scans: تخزن في IndexedDB، تزامن عند عودة الإنترنت (Background Sync) |
| BR-ATT-06 | Conflict Resolution: Duplicate → Skip، Deleted Member → Log، Session Ended → Reject |
| BR-ATT-07 | Manual Override: Controller/Teacher يمكنهم Undo Attendance (مع Audit Log) |
| BR-ATT-08 | Real-time Updates: Socket.IO يبث `attendance.marked` للـ Sidebar Counts |
| BR-ATT-09 | Sound Feedback: Success (800Hz)، Error (300Hz) - Web Audio API |
| BR-ATT-10 | Attendance Modes من Event: All/Classes/None تحدد من يمكنه الحضور |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/attendance.ts
export const kioskScanSchema = z.object({
  qrData: z.string().min(1, 'QR Data مطلوب'),
  deviceInfo: z.object({
    userAgent: z.string(),
    screenResolution: z.string().optional(),
    timezone: z.string().optional(),
  }).optional(),
});

export const manualAttendanceSchema = z.object({
  memberIds: z.array(z.string()).min(1, 'اختر عضواً واحداً على الأقل'),
  method: z.enum(['MANUAL', 'QR_SCAN']).default('MANUAL'),
  markedBy: z.string().optional(), // User ID
});

export const offlineSyncSchema = z.object({
  sessionId: z.string(),
  scans: z.array(z.object({
    qrData: z.string(),
    timestamp: z.number(), // Client timestamp
    deviceInfo: z.object({
      userAgent: z.string(),
      screenResolution: z.string().optional(),
    }).optional(),
  })).min(1),
});

export type KioskScanInput = z.infer<typeof kioskScanSchema>;
export type ManualAttendanceInput = z.infer<typeof manualAttendanceSchema>;
export type OfflineSyncInput = z.infer<typeof offlineSyncSchema>;
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **Camera Permission Denied** | Fallback: Manual Entry Modal مع رسالة توضيحية |
| **QR تالف/قديم** | Error Toast مع سبب: "Invalid/Expired QR" |
| **Member محذوف أثناء الجلسة** | Skip، Log Conflict، Notification للـ Controller |
| **Session منتهية لكن Kiosk مفتوح** | Auto-close مع رسالة "Session Ended" |
| **Network 끊김 أثناء Kiosk** | Switch to Offline Mode، Indicator أحمر، Queue محلي |
| **Multiple Scans سريعاً** | Debounce 500ms، Duplicate Check في Backend |
| **Camera لا تدعم facingMode: environment** | Fallback إلى Front Camera مع تعليمات "اعكس الكاميرا" |
| **High DPI Screens** | Canvas Scaling للـ QR Scanner |
| **Battery/Low Power** | Warning عند < 20%، اقتراح شحن |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@zxing/library` | QR Code Scanning (Web Camera API) |
| `qrcode` | QR Code Generation (للـ Member Cards، Event Badges) |
| `socket.io-client` | Real-time Updates للـ Sidebar Counts |
| `@church/ui-components` | KioskWrapper، QRScanner، Modal، Toast، DataTable، Badge |
| `@church/liturgical-theming` | High Contrast Theme للـ Kiosk |
| `idb` أو `dexie` | IndexedDB Wrapper للـ Offline Queue |
| `workbox` | Service Worker للـ Offline Caching |
| `zod` | Validation |
| `date-fns` | Timestamp Formatting |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **Chrome DevTools Device Toolbar** | اختبار Camera، Touch، Mobile View |
| **Webcam Test Sites** | اختبار Camera Permissions، Facing Modes |
| **QR Code Generator** | إنشاء QR Codes للاختبار |
| **Lighthouse PWA Audit** | Offline Capability Audit |
| **Network Throttling** | محاكاة Offline/Slow Network |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Prisma Models (AttendanceSession، AttendanceRecord) + Migration | 0.5 يوم |
| 2 | QR Code Service (Generation، Validation، HMAC) | 1 يوم |
| 3 | Attendance Session Service (CRUD، Start/End، Status) | 1.5 يوم |
| 4 | Kiosk Scan Service (Core Logic، Validation، Conflict Resolution) | 2 يوم |
| 5 | Offline Sync Service (Queue Processing، Conflict Resolution) | 1.5 يوم |
| 6 | Attendance Controller (Endpoints، Guards، DTOs) | 1 يوم |
| 7 | Socket.IO Gateway (Real-time `attendance.marked` Events) | 1 يوم |
| 8 | Frontend: Attendance Session Page، Modal (3 Tabs) | 2 يوم |
| 9 | Frontend: KioskModeWrapper (Fullscreen، Camera، Scanner) | 3 يوم |
| 10 | Frontend: QRScanner Component (`@zxing/library`) | 1.5 يوم |
| 11 | Frontend: Offline Queue (IndexedDB، Background Sync) | 2 يوم |
| 12 | Frontend: Real-time Sidebar (Socket.IO، Counts، Feed) | 1 يوم |
| 13 | Frontend: Reports، Export | 1 يوم |
| 14 | Integration Testing (Kiosk، Manual، Offline، Sync) | 2 يوم |
| 15 | E2E Testing: Full Kiosk Flow، Offline→Online Sync | 1.5 يوم |
| 16 | Performance: 500 Concurrent Scans، Camera Stress Test | 1 يوم |
| **المجموع** | | **~23 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | QR Service: Valid/Invalid Signature، Expired، Tampered، Offline Queue Processing |
| **Integration Tests** | Session CRUD، Kiosk Scan، Manual Mark، Undo، Offline Sync، Reports |
| **E2E Tests** | Full Kiosk Flow: Start → 50 Scans → End → Report |
| **E2E Tests** | Offline: Disconnect → 20 Scans → Connect → Sync → Verify |
| **Edge Cases** | Duplicate Scans، Deleted Members، Expired QR، Network Flakiness |
| **Performance** | 100 Concurrent Kiosk Scans، Camera Frame Rate، Memory Leaks |
| **Accessibility** | Kiosk: High Contrast، Large Touch Targets، Screen Reader Labels |
| **Camera Tests** | Different Devices (Laptop، Tablet، Phone)، Lighting Conditions |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Attendance** | Authentication، UI Components (KioskWrapper، QRScanner، Modal)، Liturgical Theming (High Contrast)، Events، Members، Classes |
| **Kiosk Mode** | Camera API Support، QR Scanner Library، Offline Storage |
| **Offline Sync** | Service Worker، IndexedDB، Background Sync API |
| **Reports** | Attendance Data، Members، Classes |

---

## 17. Completion Criteria

- [ ] Prisma Models تعمل، Migration نظيفة
- [ ] QR Generation/Validation: HMAC Signature، Expiry، Member Binding
- [ ] Kiosk Mode: Fullscreen، Camera Access، QR Scanner، Touch Optimized
- [ ] Scan Flow: Success (Green + Sound + Name)، Error (Red + Sound + Reason)
- [ ] Real-time Sidebar: Present/Absent Counts، Live Feed Updates
- [ ] 3 Tabs Modal: Absents/Attends/All مع Search، Filters، Actions
- [ ] Offline Queue: IndexedDB Storage، Background Sync عند عودة الإنترنت
- [ ] Conflict Resolution: Duplicate Skip، Deleted Member Log، Session Ended Reject
- [ ] Sound Feedback: Success 800Hz، Error 300Hz
- [ ] High Contrast Theme: مفعل افتراضياً في Kiosk، WCAG AAA
- [ ] Reports: Statistics، Charts، Export (PDF/Excel)
- [ ] Unit Tests ≥ 90% Services
- [ ] E2E Tests: Kiosk Flow، Offline Sync، Manual Attendance

---

## 18. Future Improvements

- [ ] **Face Recognition** بديل/إضافة لـ QR (WebAssembly TensorFlow.js)
- [ ] **NFC Support** للبطاقات الذكية (Web NFC API)
- [ ] **Multi-Kiosk Sync** لعدة أجهزة دخول في نفس الحدث
- [ ] **Geo-fencing** للتحقق من وجود العضو في موقع الكنيسة
- [ ] **Attendance Analytics** (ML: توقع الغياب، أنماط الحضور)
- [ ] **Parent Notifications** آلي عند غياب ابنهم (WhatsApp/Email)
- [ ] **Badge Printing** تكامل مع طابعات بطاقات (Brother، Zebra)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Attendance*
