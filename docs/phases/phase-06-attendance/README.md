# Phase 06: Attendance

## Goal
نظام حضور كامل: أنواع الجلسات (حصة فصل / تسبحة / قداس إلهي) بأوقات ثابتة + لجنة الغياب، تسجيل يدوي + QR Scan + Kiosk Mode، نسبة الغياب، لجنة الغياب تتابع — وكله مربوط بالفصل والتيرم من `phase-03`.

## ليه المرحلة دي سادسة
`phase-03` عملت الفصول والمستويات والتيرمات. `phase-04` عملت الأعضاء والعائلات. `phase-05` عملت الإشعارات (لجنة الافتقاد محتاجة تبلغ بمن لم يحضر، ونتائج الامتحانات محتاجة تبلغ). الحضور هو البيانات الأساسية اللي `phase-07` (الافتقاد) و`phase-08` (الامتحانات — إعلان غير الحاضرين) و`phase-09` (الأهلية — نسبة الحضور) كلها بتقرأ منها.

## الحقيقة المثبّتة الآن (2026-12-06، فحص `prisma/models/` + التوثيق)
| العنصر | الواقع في الكود |
|---|---|
| `AttendanceSession` | موجود: `churchId`, `eventId?`, `title`, `sessionDate`, `startTime`, `endTime?`, `isOpen`, `isKioskMode`، علاقة `records` — **بلا `sessionType`** (Class/Tasbaha/Liturgy) — G-037 |
| `AttendanceRecord` | موجود: `sessionId`, `memberId`, `status` (enum: PRESENT/ABSENT/EXCUSED/LATE)، `markedAt`, `markedBy?`، `notes?` — **بلا `recordedByType`** (Manual/QR/Kiosk) — G-038 |
| `CalendarType` | موجود: `name` (unique)، `color`، `events` — **الأنواع المزروعة 8** (Divine Liturgy، Vespers، Matins، Bible Study، Meeting، Event، Feast، Fast) — مش الأنواع المدرسية (Class/Tasbaha/Liturgy) — G-039 |
| `AttendanceStatus` enum | موجود: PRESENT، ABSENT، EXCUSED، LATE — تمام |
| `AttendanceSession` في التوثيق | فيه `mode` (MANUAL/KIOSK/BOTH)، `targetClasses`، `qrSecret` — **الموديل الفعلي أبسط** (بلا `mode`، بلا `targetClasses`، بلا `qrSecret`) — G-040 |
| `AttendanceRecord` في التوثيق | فيه `deviceInfo`، `validated` — **الموديل الفعلي أبسط** — G-041 |
| انواع الجلسات | **مفيش `SessionType` enum/موديل** — وصفك بيقول: «أنواع الحضور: حصة فصل، تسبحة، قداس إلهي — داخل أوقات ثابتة، لفصول مُعيّنة» — G-037 |
| لجنة الغياب | **مفيش** — وصفك: «الغياب (تسجل الحضور فقط، لحصص الفصل والتسبحة والقداس، داخل أوقات ثابتة ولفصول مُعيّنة)» — G-042 |
| نسبة الغياب / الحضور | **مفيش منطق حساب** — وصفك: «حضور > 50%»، «أقل من 4 قداسات» — G-003/G-043 |
| QR/Kiosk | موثّق تفصيلي في `ATTENDANCE_QR_SCAN.md` و`ATTENDANCE_KIOSK_MODE.md` — **مفيش كود** — G-044 |
| `AttendanceSession.eventId` nullable | `SET NULL` — التوثيق بيعتبر الجلسة **مربوطة بفعالية دايما** (`ATTENDANCE_SESSIONS.md` §2: Event إلزامي) — G-045 |

## معايير الخروج
- [ ] `SessionType` موديل + 3 أنواع (Class/Tasbaha/Liturgy) + أوقات ثابتة لكل نوع + تعيين لجنة الغياب لكل نوع.
- [ ] `AttendanceSession` ليه `sessionTypeId` إجباري + `allowedClasses` (Many-to-Many) + أوقات ثابتة لكل نوع.
- [ ] تسجيل يدوي (3 Tabs: Absents/Attends/All + Search + Bulk + Add Missing Task) — كما في `ATTENDANCE_MANUAL.md`.
- [ ] QR Scan: HMAC validation، timestamp check، duplicate prevention، real-time emit — كما في `ATTENDANCE_QR_SCAN.md`.
- [ ] Kiosk Mode: Fullscreen، Camera QR Scanner، Sound feedback، Offline queue (IndexedDB) → Sync — كما في `ATTENDANCE_KIOSK_MODE.md`.
- [ ] لجنة الغياب: نموذج `AbsenceCommittee` + عضوية + صلاحيات `attendance:*` + تعيين لكل نوع جلسة.
- [ ] نسبة الغياب: خدمة تحسب `absenceRate(memberId, termId, sessionTypeId?)` — питается للـ`phase-09`.
- [ ] «حضور واحد لكل جلسة» (`@@unique([sessionId, memberId])` موجود) + «Attended By» لو بالوكالة.
- [ ] تقارير الحضور: Session/Event/Member/Class/Trend + Export Excel/PDF — كما في `ATTENDANCE_REPORTS.md`.
- [ ] `docs/PROGRESS.md` محدّث، و`gaps.md` مقفولة أو محوّلة لقرارات.

## Sub-phases
| Sub-phase | عنايتها |
|---|---|
| `sub-01-session-types` | أنواع الجلسات (Class/Tasbaha/Liturgy) + أوقات ثابتة + لجنة الغياب |
| `sub-02-recording` | تسجيل يدوي + QR Scan + Kiosk Mode + قاعدة «واحد لكل جلسة» |
| `sub-03-absence-percentage` | حساب نسبة الغياب + عدد القداسات + تتابع لجنة الغياب |
| `sub-04-attendance-views` | تقارير + تاريخ الحضور + فلترة |

## Task index (title — depends on)
### sub-01-session-types
- Task 01: موديل نوع الجلسة — `../../phase-03-school-structure/sub-05-terms-and-timeline/task-15-term-model-and-exam-term-fk.md`
- Task 02: زراعة الأنواع الثلاثة + أوقات ثابتة — `sub-01/task-01`
- Task 03: لجنة الغياب (نموذج + عضوية + تعيين لكل نوع) — `sub-01/task-02`

### sub-02-recording
- Task 04: يدوي (3 Tabs + Search + Bulk + Add Missing Task) — `../sub-01-session-types/task-03`
- Task 05: QR Scan (HMAC + Timestamp + Duplicate prevention) — `sub-02/task-04`
- Task 06: Kiosk Mode (Fullscreen + Camera + Sound + Offline Queue) — `sub-02/task-05`
- Task 07: قاعدة «واحد لكل جلسة» + Attended By — `sub-02/task-06`

### sub-03-absence-percentage
- Task 08: خدمة حساب نسبة الغياب — `../sub-02-recording/task-07`
- Task 09: عدد القداسات لكل تيرم — `sub-03/task-08`
- Task 10: لجنة الغياب تتابع (Tasks + إشعارات) — `sub-03/task-09`

### sub-04-attendance-views
- Task 11: تقارير الحضور (5 أنواع + Export) — `../sub-03-absence-percentage/task-10`
- Task 12: تاريخ الحضور + فلترة — `sub-04/task-11`

## أسئلة لازم تتقفل قبل التنفيذ
1. **G-037**: الأنواع الثلاثة (Class/Tasbaha/Liturgy) — هل فيهم أنواع تانية؟ (مثلاً اجتماع خدام؟) — **اسأل Abanob**.
2. **G-039**: `CalendarType` الحالي 8 أنواع ليتورجية — الأنواع المدرسية تفضل منفصلة (`SessionType`) أم نمدد `CalendarType`؟ (التوصية: منفصل، لأن `CalendarType` مربوط بـ`Event` والليتورجيا).
3. **G-040**: `AttendanceSession` محتاج `targetClasses` (Many-to-Many)، `qrSecret`، `mode` — نضيفهم للـmigration؟
4. **G-042**: لجنة الغياب — نموذج `AbsenceCommittee` مستقل، أم نوع من `Committee` (قرار G-005: الجداول مش enums)؟ التوصية: **جدول `AbsenceCommittee` + عضوية**، عشان نعينها لكل `SessionType`.
5. **G-043**: نسبة الغياب — حسب الجلسة أم اليوم؟ والحد «4 قداسات» — للقداس بس أم لكل أنواع الجلسات؟ **اسأل Abanob**.
6. **G-044**: QR/Kiosk — `@zxing/library` للـQR، `IndexedDB` للـOffline — نثبت دلوقتي؟
