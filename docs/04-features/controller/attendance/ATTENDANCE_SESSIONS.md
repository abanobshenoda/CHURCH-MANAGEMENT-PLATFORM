# Attendance Sessions - جلسات الحضور

> **الميزة الفرعية**: Attendance Sessions
> **الميزة الرئيسية**: Attendance Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
إدارة جلسات الحضور: إنشاء جلسات مربوطة بالفعاليات، جدولة، بدء/إنهاء، تقارير.

---

## 2. User Journey

```
1. Attendance Page → "Create Session"
2. Modal: Event، Date/Time، Target Classes، Mode (Kiosk/Manual/Both)
3. Save → Session في قائمة: Scheduled / Active / Ended
4. "Start Session" → يفتح Kiosk/Manual
5. "End Session" → Report Generate
```

---

## 3. Backend

```prisma
model AttendanceSession {
  id          String   @id @default(cuid())
  churchId    String
  eventId     String
  event       Event    @relation(fields: [eventId], references: [id])
  name        String?
  startTime   DateTime
  endTime     DateTime?
  status      SessionStatus @default(SCHEDULED)
  mode        AttendanceMode @default(BOTH)
  targetClasses String[]
  allowKiosk  Boolean  @default(true)
  allowManual Boolean  @default(true)
  qrSecret    String   @default(uuid())
  
  records     AttendanceRecord[]
  
  @@index([churchId, status])
  @@index([eventId])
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
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Attendance > Sessions*
