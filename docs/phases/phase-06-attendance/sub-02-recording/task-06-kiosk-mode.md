# Task 06: Kiosk Mode (Fullscreen + Camera + Sound + Offline Queue)
Depends on: [./task-05-qr-scan.md](./task-05-qr-scan.md)
Goal: وضع كشك الحضور: Fullscreen، Camera QR Scanner، Sound feedback، Offline queue (IndexedDB) → Sync — كما في `ATTENDANCE_KIOSK_MODE.md`.

## الحقيقة المثبّتة الآن
`ATTENDANCE_KIOSK_MODE.md` موثق تفصيليًا:
- **Fullscreen**: يمنع الخروج العرضي (Disable Context Menu، Shortcuts).
- **QR Scanner**: `@zxing/library` مع Web Camera API.
- **Sound Feedback**: Success (800Hz)، Error (300Hz).
- **Offline Queue**: IndexedDB → Background Sync.
- **Touch Optimized**: Large Buttons، High Contrast.
- Endpoint: `POST /attendance/sessions/:id/kiosk/scan` — نفس validation الـQR.

**مفيش كود منفّذ** — `@zxing/library` مش مثبّت، Service Worker مش موجود.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-06/sub-02/task-06-kiosk-mode` from the up-to-date main.
- [ ] 2. ثبّت `@zxing/library` في `apps/controller`، وابنِ `KioskScanner` component يستخدم `BrowserMultiFormatReader` من `@zxing/library`.
- [ ] 3. **Fullscreen wrapper**: `document.documentElement.requestFullscreen()`، منع Context Menu/Shortcuts (`keydown` listener)، `screen.orientation.lock('landscape')` لو ممكن.
- [ ] 4. **Camera**: `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` — الخلفية للكاميرا الخلفية في الموبايل.
- [ ] 5. **Scan loop**: `codeReader.decodeFromVideoDevice(null, videoElement, (result) => { ... })` — يرسل لـ`POST /attendance/sessions/:id/kiosk/scan`.
- [ ] 6. **Sound**: `AudioContext` → `OscillatorNode` (Success 800Hz/200ms، Error 300Hz/500ms) — **اسأل Abanob** لو عايز ملفات صوتية بدلاً من Oscillator.
- [ ] 7. **Offline Queue**: `IndexedDB` (idb library) — يخزن scans الفاشلة/المنفذة offline، `Background Sync API` أو polling عند رجوع النت → يرسل للـbackend.
- [ ] 8. **UI**: Sidebar Live Counts (Present/Absent)، زر «Finish» → `POST /attendance/sessions/:id/end` → Report.
- [ ] 9. **Touch Optimized**: Buttons ≥ 48px، High Contrast mode (من `phase-01` design system).
- [ ] 10. **اسأل Abanob**: هل الكيوسك يفتح في Tab جديد أم Modal fullscreen؟ (التوثيق Fullscreen Wrapper).
- [ ] 11. اختبر على موبايل (375px) وسطح مكتب: Scan صحيح → Green + Sound؛ Scan غلط → Red + Sound؛ Offline → Queue → Sync عند رجوع النت.
- [ ] 12. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 13. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 14. Tick this task in docs/PROGRESS.md.
