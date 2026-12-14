# Attendance Kiosk Mode - وضع كشك الحضور

> **الميزة الفرعية**: Attendance Kiosk Mode
> **الميزة الرئيسية**: Attendance Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
وضع كشك الحضور (Kiosk Mode): شاشة كاملة للمسح الذاتي، QR Code Scanning عبر كاميرا الويب، Touch-friendly، يعمل Offline مع مزامنة لاحقة.

---

## 2. User Journey

```
1. Attendance Session → "Start Kiosk"
2. يفتح Fullscreen Kiosk Wrapper
3. Camera Permission → QR Scanner نشط
4. الأعضاء يمررون QR Codes → Instant Validation
5. Success: Green + Sound + Name (3sec)
6. Error: Red + Sound + Reason
6. Sidebar: Live Counts (Present/Absent)
7. "Finish" → End Session → Report
```

---

## 3. Key Features

- **Fullscreen**: يمنع الخروج العرضي (Disable Context Menu، Shortcuts)
- **QR Scanner**: `@zxing/library` مع Web Camera API
- **Sound Feedback**: Success (800Hz)، Error (300Hz)
- **Offline Queue**: IndexedDB → Background Sync
- **Touch Optimized**: Large Buttons، High Contrast

---

## 4. Backend

```typescript
// Kiosk Scan Endpoint
POST /attendance/sessions/:id/kiosk/scan
Body: { qrData: string, deviceInfo: DeviceInfo }
Response: { success: boolean, record?: AttendanceRecord, reason?: string }
```

---

## 4-18. (مختصر)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Attendance > Kiosk Mode*
