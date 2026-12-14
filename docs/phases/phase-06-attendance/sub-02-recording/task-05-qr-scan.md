# Task 05: QR Scan (HMAC + Timestamp + Duplicate prevention)
Depends on: [./task-04-manual-attendance.md](./task-04-manual-attendance.md)
Goal: مسح QR للحضور: HMAC validation، timestamp check، duplicate prevention، real-time emit — كما في `ATTENDANCE_QR_SCAN.md`.

## الحقيقة المثبّتة الآن
`ATTENDANCE_QR_SCAN.md` موثق تفصيليًا:
- **QR Format**: `{ v:1, memberId, eventId, sessionId?, timestamp, sig: HMAC-SHA256(secret, \`${memberId}|${eventId}|${timestamp}\`)}`
- **Validation Flow**: Parse → Verify HMAC → Timestamp ≤ 24h → Member exists/active/in event → Session active → Not already attended → Create Record → Emit real-time.
- **Error Codes**: INVALID_SIGNATURE, EXPIRED_QR, MEMBER_NOT_FOUND, NOT_IN_EVENT, SESSION_INACTIVE, ALREADY_ATTENDED.
- `ATTENDANCE_QR_SCAN.md` §4: Kiosk Scan Endpoint `POST /attendance/sessions/:id/kiosk/scan`.

**مفيش كود منفّذ** — `AttendanceRecord` موجود، HMAC secret مش مخزن.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-06/sub-02/task-05-qr-scan` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: HMAC secret أين يتخزن؟ (التوصية: `AttendanceSession.qrSecret` — **محتاج يضاف للموديل**، راجع G-040). نولّده عند إنشاء الجلسة.
- [ ] 3. ثبّت `@zxing/library` (QR decoding) في `apps/controller` و`crypto` في backend للـHMAC.
- [ ] 4. ابنِ `AttendanceService.validateQR(qrData, sessionId)` → يرجع `{ valid: boolean, memberId?, errorCode? }` — يطبق الـFlow في `ATTENDANCE_QR_SCAN.md` §3.
- [ ] 5. ابنِ `POST /attendance/sessions/:id/qr/scan` (Operator scan) و`POST /attendance/sessions/:id/kiosk/scan` (Self-scan) — الاتنين يستخدمان نفس الـvalidation.
- [ ] 6. **Duplicate prevention**: `AttendanceRecord.@@unique([sessionId, memberId])` موجود — الـservice يرجع `ALREADY_ATTENDED` لو موجود.
- [ ] 7. **Attended By**: `markedBy` nullable — لو الكيوسك `null`، لو الأوبريتر `userId`.
- [ ] 8. Real-time emit: `NotificationsGateway.sendNotification(userId, ...)` (من `phase-05`) لو فيه Action (مثلاً إشعار ولي الأمر).
- [ ] 9. **اسأل Abanob**: QR code generation — عند إنشاء الجلسة؟ عند إضافة عضو للفعالية؟ نولّد QR لكل عضو؟ **متولّدش من نفسك، اسأله**.
- [ ] 10. اختبر: QR صحيح → Record created؛ QR منتهي → EXPIRED_QR؛ HMAC غلط → INVALID_SIGNATURE؛ Duplicate → ALREADY_ATTENDED.
- [ ] 11. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 12. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 13. Tick this task in docs/PROGRESS.md.
