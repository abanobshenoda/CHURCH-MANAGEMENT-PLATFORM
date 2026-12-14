# Task 07: قاعدة «واحد لكل جلسة» + Attended By
Depends on: [./task-06-kiosk-mode.md](./task-06-kiosk-mode.md)
Goal: فرض `unique([sessionId, memberId])` + حقل `markedBy` (User ID) للوكالة — كما في `BR-EVT-07` و`ATTENDANCE_QR_SCAN.md`.

## الحقيقة المثبّتة الآن
- `AttendanceRecord.@@unique([sessionId, memberId])` **موجود في الموديل**.
- `markedBy String? @db.Uuid` **موجود** — `null` للكيوسك/الذات، `userId` للأوبريتر.
- `BR-EVT-07`: «حضور واحد لكل جلسة».
- `ATTENDANCE_QR_SCAN.md`: «Attended by» يسجل في الـrecord.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-06/sub-02/task-07-one-record-per-session` from the up-to-date main.
- [ ] 2. تأكد إن الـunique constraint شغال: محاولة إنشاء record تاني لنفس `sessionId` + `memberId` → يرجع خطأ واضح.
- [ ] 3. في `AttendanceService` (اليدوي، QR، Kiosk): كلهم يستعملوا نفس دالة `createRecord` اللي تتعامل مع الـunique constraint وترجع خطأ `ALREADY_ATTENDED` موحد.
- [ ] 3. **Attended By**: في اليدوي/QR الأوبريتر → `markedBy = operatorUserId`، في Kiosk/QR ذاتي → `markedBy = null`.
- [ ] 4. شاشة «الحضور بالوكالة» في Manual Tab: خادم الفصل يختار عضو + يختار «Attended By: [اسم الوكيل]» — **اسأل Abanob** هل الوكيل عضو تاني في نفس الفصل، أم أي مستخدم؟
- [ ] 5. اختبر: نفس العضو يحاول يحضر تاني → يرفض؛ وكيل يسجل لعضو تاني → ينجح مع `markedBy`؛ Kiosk يسجل → `markedBy = null`.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
