# Attendance QR Scan - مسح رمز QR للحضور

> **الميزة الفرعية**: Attendance QR Scan
> **الميزة الرئيسية**: Attendance Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
مسح رمز QR للحضور: يدوي (Operator) أو ذاتي (Kiosk)، مع Validation كامل، Offline Support.

---

## 2. QR Code Format

```typescript
interface AttendanceQRData {
  v: 1;                    // Version
  memberId: string;        // Member CUID
  eventId: string;         // Event CUID
  sessionId?: string;      // Session CUID (اختياري)
  timestamp: number;       // Unix timestamp
  sig: string;             // HMAC-SHA256(secret, `${memberId}|${eventId}|${timestamp}`)
}
```

---

## 3. Validation Flow

```
1. Scan QR → Parse JSON
2. Verify HMAC Signature
3. Check Timestamp ليس قديماً (> 24h)
4. Check Member موجود، نشط، في الحدث
5. Check Session نشطة
6. Check ليس مسجل حضور بالفعل
7. Create Record → Emit Real-time Event
```

---

## 4. Error Codes

| Code | Reason | User Message |
|------|--------|--------------|
| INVALID_SIGNATURE | Invalid HMAC | "رمز QR غير صالح" |
| EXPIRED_QR | Timestamp > 24h | "رمز QR منتهي الصلاحية" |
| MEMBER_NOT_FOUND | Member deleted/inactive | "العضو غير موجود" |
| NOT_IN_EVENT | Member not in event | "العضو ليس في هذه الفعالية" |
| SESSION_INACTIVE | Session ended/cancelled | "جلسة الحضور غير نشطة" |
| ALREADY_ATTENDED | Duplicate | "تم تسجيل الحضور مسبقاً" |

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Attendance > QR Scan*
