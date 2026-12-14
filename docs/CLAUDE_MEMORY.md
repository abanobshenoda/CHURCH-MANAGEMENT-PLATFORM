# CLAUDE_MEMORY.md — لوج الجلسات

**اقرأ هذا الملف أول حاجة في كل جلسة**، وبعديه [PROGRESS.md](./PROGRESS.md) و[gaps.md](./gaps.md).

## بروتوكول بداية كل جلسة
1. اقرأ `CLAUDE_MEMORY.md` (آخر 3 إدخالات على الأقل).
2. اقرأ `PROGRESS.md` → «موقعي دلوقتي».
3. اقرأ `gaps.md` → أي بند `OPEN` أو `BLOCKED` بيخص المرحلة الحالية.
4. لو Abanob قال **«re-inventory»**: ارجع جرد `docs/` من الأول (كل ملف)، وحدّث `gaps.md`، ومتكتبش أي task جديد من غير موافقة.
5. شغل docs بس في الجلسات التوثيقية. الكود في جلسات التنفيذ.

## القواعد الثابتة دي
1. الكلام مع Abanob بمصري. الكود وأسماء الملفات والمجلدات والـcommits والـbranches والمصطلحات التقنية بالإنجليزي.
2. **متخطيش خطوة ومتدمجش خطوتين.**
3. أي غموض → اقف واسأل. **متخمنش** قاعدة عمل ولا اسم ولا رقم ولا صلاحية.
4. `docs/PROGRESS.md` المصدر الوحيد للتقدم، ويتحدّث بعد كل task.
5. **متحذفش ومتعدّلش** ملفات Abanob الموجودة — ادمج فوقها بملاحظة أو اسأل.
6. كل فجوة/تعارض/فكرة جديدة تدخل `gaps.md` بتاريخ وحالة.
7. لا كتابة ملفات task من غير موافقة صريحة على الشجرة. بعد الموافقة: مرحلة واحدة في كل مرة، وبعدها وقف وملخص مصري وموافقة.
8. **لا تنسخ أي قيمة فعلية من `.env`** في ملف أو تقرير أو commit message.

## اللوج (الأحدث أول)

### 2026-12-06 — جلسة 6: كتابة phase-06 + phase-07
**طلب Abanob:** «بكتب phase-06» ثم «Continue phase-07».

**اتكتب:** `phase-06-attendance` كاملة (4 sub-phases، **12 task**) + `phase-07-follow-up-iftitad` كاملة (3 sub-phases، **9 task**). **المجموع على القرص: 98 task file** (18 + 16 + 17 + 14 + 12 + 12 + 9) في 24 sub-phase.

**phase-06 sub-phases:**
- `sub-01-session-types` (3): SessionType model، Seed 3 types + times، AbsenceCommittee
- `sub-02-recording` (4): Manual (3 Tabs + Bulk)، QR Scan (HMAC + Duplicate)، Kiosk (Fullscreen + Camera + Offline Queue)، One-record-per-session
- `sub-03-absence-percentage` (3): Absence rate service، Liturgies per term، Absence committee followup
- `sub-04-attendance-views` (2): Reports (5 types + Export)، History + Filters

**phase-07 sub-phases:**
- `sub-01-task-model` (3): ItifadTask model، Task types، Committee assignment
- `sub-02-workflow` (3): Workflow stages، Notification delivery، Committee oversight
- `sub-03-reporting` (3): Report generation، Itifad reports، Completion + fallback

**حقيقية جديدة اتأكدت منها بالحرف:**
- `AttendanceSession` بلا `sessionTypeId` (G-037)، بلا `targetClasses` (G-040)، `CalendarType` 8 أنواع ليتورجية مش مدرسية (G-039).
- `AttendanceRecord` فيه `@@unique([sessionId, memberId])` — قاعدة «واحد لكل جلسة» موجودة في الموديل.
- `ItifadTask` و`MissingTask` في الـmodels، لكن مفيش خدمة ولا UI.

**ملاحظة جودة:** في جلسة كتابة phase-07، file `task-06` و`task-07` اول مرة كتبت فيها كرّرت أسطر «اسأله:NotificationPreference» — **راجعت وعدّلت** الملفين بصورتهم النظيفة. قاعدة: بعد كتابة أي task file، تحقق إن مفيش تكرار في الخطوات.

**قرارات phase-06 اللي محتاجة رد Abanob (7):** G-037 (أنواع الجلسات)، G-039 (CalendarType مقابل SessionType)، G-040 (حقول AttendanceSession)، G-042 (AbsenceCommittee)، G-043 (نسبة الغياب)، G-044 (QR/Kiosk)، G-033 (test scripts).

**قرارات phase-07 اللي محتاجة رد Abanob (6):** أنواع المهام (ABSENCE/GRADE/LITURGY/COMMITTEE)، حالة المهمة (PENDING→IN_PROGRESS→COMPLETED→ESCALATED)، عدد اللجان، التصعيد (3 مراحل)، حد المهام للجنة، معايير الإغلاق.

**مفيش task اتنفذت، مفيش commit، مفيش ملف ليك اتحذف أو اتعاد كتابته.** القرارات اللي اتسجلت في `PROJECT_DECISIONS.md` بجلسات تنفيذ — همرق عليها قبل أي تنفيذ.

**الخطوة الجاية:** `phase-08-exams-grading-control` (13 sub-phase = 13 مرحلة دورة التيرم) — أو موافقة Abanob على قرارات المراحل السابقة.

---

### 2026-12-06 — جلسة 5: كتابة phase-05
**طلب Abanob:** «بكتب phase-05» بعد ما خلصت phase-04.

**اتكتب:** `phase-05-notifications` كاملة (3 sub-phases، 12 task) — In-app (Socket.IO)، Email (MJML + SendGrid + BullMQ)، WhatsApp (Business API + Opt-in + Fallback + Rate limiting)، Push (Optional)، Templates (MJML Editor + Variables + Preview + Test Send + Multi-language)، Preferences (Opt-in/Out per channel per category)، Retry logic، لجنة أعياد الميلاد (Birthday workflow + UI). **المجموع: 77 task file** (18 + 16 + 17 + 14 + 12) في 21 sub-phase.

**حقيقية جديدة اتأكدت منها بالحرف:**
- `Notification` model موجود لكن بلا `templateId`، `retryCount`، `attemptedAt` — و`NotificationTemplate` و`NotificationPreference` موديلات مفقودة (G-002).
- قنوات الإرسال صفر كود: مفيش Socket.IO، مفيش SendGrid، مفيش WhatsApp dependency، مفيش `.env.example` متغيرات — التوثيق كله مثال والنماذج في DB جاهزة.
- لجنة أعياد الميلاد: `CALENDAR_TYPES` فيه `Birthday` event، `EVENTS` فيه yearly repeat، لكن **مفيش workflow تبريكات** — لا قائمة مواليد، لا Opt-in، لا إرسال، لا Log، لا Fallback.
- `.env.example` الحالي: 15 متغير بس (DB، Redis، JWT، Seed) — مفيش WhatsApp/SendGrid/VAPID.

**قرارات phase-05 اللي محتاجة رد Abanob (6):**
1. Push: مستبعدة أم مطلوبة؟ (التوثيق Low/Optional)
2. WhatsApp Provider: Meta رسمي (Business API) ولا وسيط (Twilio/Gupshup)؟
3. SendGrid API Key: متوفر؟ ولا موفر تاني (Mailgun/SES)؟
4. VAPID Keys: نولّد دلوقتي ولا نرجّعها لحد ما Push تتقرر؟
5. Rate limiting WhatsApp: ننفّذ BullMQ queue دلوقتي (حد Meta 1000/يوم)؟
6. Opt-in default لأعياد الميلاد: الأب/الأم مشتركون افتراضيًا أم محتاجين يسجلوا أنفسهم؟

**مهمة أُضيفت للشجرة:** لا مهمة جديدة.

**مفيش task اتنفذت، مفيش commit، مفيش ملف ليك اتحذف أو اتعاد كتابته.** القرارات اللي اتسجلت في `PROJECT_DECISIONS.md` (`DEC-029…DEC-038`) بجلسة تانية — همرق عليها قبل أي تنفيذ.

**الخطوة الجاية:** موافقة Abanob على قرارات `phase-01`/`phase-02`/`phase-03`/`phase-04`/`phase-05` (أو إجابة القرارات المفتوحة) → تنفيذ `phase-01/sub-01/task-01` حرفيًا، وبعدين المراحل بالترتيب.

---

### 2026-12-06 — جلسة 4: تنفيذ `phase-01/sub-01/task-02` (حسم هدف الـmerge)

### 2026-12-06 — جلسة 4: تنفيذ `phase-01/sub-01/task-02` (حسم هدف الـmerge)
**أول task اتنفّذت فعلًا** (السابقات كلها كتابة). شغل docs بالكامل — **مفيش تعديل كود، مفيش commit**.

**قرارين Abanob في الجلسة دي:**
1. **`develop` يفضل موجودًا على الـremote وغير مستخدم** — متشالش.
2. **خطوة 7 في مهام docs بس = تخطي commit/merge/push.** `main` لسه `8e23b15`، والفرع المؤقت `phase-01/sub-01/task-02-branch-and-merge-target` اتحذف محليًا (`git branch -D`) — مكنش اتدفع أصلًا.

**اتعدّل في docs:**
- بلوك **«Superseded by DEC-031»** فوق `docs/12-project-management/DEFINITION_OF_DONE.md` وفوق `docs/08-devops/BRANCH_STRATEGY.md` (بعد رأس الملف مباشرة، قبل §1). **ولا سطر قائم اتحذف ولا اتعدّل** (قاعدة 5).
- `G-004` → **DECIDED (2026-12-06)** وفيه الأعداد المتحقق منها + قائمة الملفات المُعلَّمة.
- الـ36 ملف `08-commit-pr.md` **متعدّلتش** — حرفيًا زي خطوة 5.
- `task-02-branch-and-merge-target.md` اتعلّم وكل خطوة تحتها الحقيقة المتحقق منها + جدول النتيجة.
- `PROGRESS.md`: جدول «حسم هدف الـmerge» + سطر لوج + «الـtask الحالية» = `task-03-project-folder-path`.

**حقائق اتأكدت بالحرف:**
- **مفيش ملف tracked في `main-app/` بيستخدم فرع `develop`.** `git grep develop` = `NODE_ENV=development` في `.env.example` والـseeds بس. **مفيش `.github/` خالص** → `develop` غير مستخدم ومش ليه أثر على البناء.
- الأعداد: `BRANCH_STRATEGY.md` 75 ذكر `develop` · `GIT_COMMANDS_REFERENCE.md` 53 · `GIT_WORKFLOW.md` 46 · `DEPLOYMENT.md` 12 · `DEVELOPMENT_SETUP.md` 9 · `CI_CD.md` 6 · `DEFINITION_OF_DONE.md` 5.
- `develop` = `6e7856a` (أول commit) · **7 خلف `main`، 0 أمامه** · متزامن مع الـremote.
- **`C-24` موجود في النوايا مش في الجدول:** جلسة 3 سطر 32 بتاعها عرّفته («`MemberClass` بلا `academicYearId`/`termId`/`endsAt` — `BR-CLS-02` مش قابلة للتطبيق») لكن الجدول واقف عند `C-23`. **استخدمت `C-25` للتعارض بتاعي** وسجّلت `G-034`. **متعدّلتش إشارات `G-021` و`G-032`.**
- `task-01` عمل **commit فاضي**: `git diff cd868f1 8e23b15` = **0 ملفات** → `G-035`.
- `bun run test` = **«No tasks were executed» / 0/0** — مفيش script `test` في أي workspace → بند 4 في `DEFINITION_OF_DONE.md` («Coverage ≥ 80/70/70») **غير قابل للتحقق** → `G-033`.
- `turbo run lint typecheck --force` (بypass الكاش) = **2/2 ناجح، 21.8s** — على `@church/nestjs-api` وحده (G-008/G-009 لسه OPEN).
- `t.txt` (10 بايت، `"test"`) tracked من `fe055d9` → `G-036`. **متحذفش.**

**4 بنى جديدة:** `G-033` `G-034` `G-035` `G-036`.

**الفرع الوحيد اللي اتحذف:** الفرع المؤقت اللي عملته أنا، بعد سؤال Abanob. **مفيش ملف له اتحذف.**

**الخطوة الجاية:** `phase-01/sub-01/task-03-project-folder-path.md`. ومفتوح يسأل Abanob قبل `phase-02`: `G-011` `G-016` `G-018` `G-019` `G-020` · وقبل `phase-03`: `G-030` (BLOCKED) `G-021` `G-026…G-029`.

### 2026-12-06 — جلسة 3: كتابة phase-03 + phase-04
**طلب Abanob:** «أكتب phase-04» بعد ما خلصت phase-03.

**اتكتب:** `phase-03-school-structure` كاملة (5 sub-phases، 17 task) + `phase-04-members-families` كاملة (4 sub-phases، 14 task). **المجموع: 65 task file** (18 + 16 + 17 + 14) في 18 sub-phase.

**حقيقية جديدة اتأكدت منها بالحرف:**
- `Member` مفيهوش `userId` (G-018)، و`FamilyMember` مفيهوش `userId` للأب/الأم — ده بيوقف `task-01` و`task-04` في phase-04.
- `behaviorDegree` في `Member` (0–100، default 10) لكن `BR-RES-02` بتستخدم «≥ 5/10» — مقياسان مختلفان في نفس الملف (C-03).
- `MemberClass` بلا `academicYearId`/`termId`/`endsAt` — `BR-CLS-02` («فصل واحد في نفس السنة») مش قابلة للتطبيق (C-24).
- `CLASS_CRUD.md` `transferStudents` بيمحي التاريخ (`deleteMany` + `createMany`) بينما `DATA_INTEGRITY.md` محتاج `member_class_transfers` مش موجود (G-032).
- `Member` و`Family` و`FamilyMember` نماذجهم كاملة في الكود، بس العلاقات ناقصة (`Family.headId` بلا relation، `FamilyMember` بلا `userId`).
- الـ14 خطوة إضافة عضو (`MEMBER_ADD_TIMELINE.md`) وFamily Tree (`MEMBER_FAMILY.md`) موثقين تفصيليًا — مفيش كود.
- `NationalIdService` محتاج يتعمل قبل Step 3 (`egyptian-nationalid` package — DEC-011).

**قرارات phase-03 اللي محتاجة رد Abanob (11):**
G-026 (أسماء المستويات)، G-027 (المرحلة الدراسية جدول مستقل؟)، G-028 (المنهج بالسنة/التيرم)، G-029 (أسماء التيرمات)، G-021 (Class.studentId/teacherId)، G-030 (مسؤولية الفصل: ClassTeacher.role؟)، G-023 (Subject.churchId)، G-028 تاني (مواد production seed؟)، G-028 تالت (القالب الزمني)، G-005 (period_types جدول)، G-028 (الألحان production seed؟).

**قرارات phase-04 اللي محتاجة رد Abanob (5):**
G-018 (Member.userId: الطفل حساب مستقل؟)، G-003/السلوك (behaviorDegree: النطاق، «ممتاز»=كام، مين يعيّن؟)، G-024/C-24 (MemberClass ترحيل بيانات قديمة؟)، DEC-011 (egyptian-nationalid package هو المرجع؟)، G-006 (حالات العائلة: طلاق/أرملة/تقسيم).

**مهمة أُضيفت للشجرة:** `phase-01/sub-02/task-05-scaffold-controller-app` (محتاجة قبل phase-02 UI).

**مفيش task اتنفذت، مفيش commit، مفيش ملف ليك اتحذف أو اتعاد كتابته.** القرارات اللي اتسجلت في `PROJECT_DECISIONS.md` (`DEC-029…DEC-038`) بجلسة تانية — همرق عليها قبل أي تنفيذ.

**الخطوة الجاية:** موافقة Abanob على قرارات `phase-01`/`phase-02`/`phase-03`/`phase-04` (أو إجابة القرارات المفتوحة) → تنفيذ `phase-01/sub-01/task-01` حرفيًا، وبعدين المراحل بالترتيب.

---

### 2026-12-05 — جلسة 2: كتابة phase-02
**طلب Abanob:** «تمام» → استمر كتابة المراحل.

**اتكتب:** `phase-02-auth-roles-committees/README.md` + 4 sub-phases + **16 task file** (sub-01: 5 · sub-02: 4 · sub-03: 4 · sub-04: 3).

**مهمة أُضيفت للشجرة بعد الموافقة:** `phase-01/sub-02/task-05-scaffold-controller-app` — لأن `apps/controller` فاضي، وأول UI مطلوب في `phase-02/sub-01/task-05`. أي إضافة من النوع ده بتُسجَّل هنا وفي README المرحلة.

**حقيقة جديدة اتأكدت منها بالحرف:**
- **سجلان مستقلان لـ`DEC-`**: `PROJECT_DECISIONS.md` (DEC-001…018 + 024…028) مقابل `SYSTEM_ARCHITECTURE.md` §16 (DEC-001…023) — معاني مختلفة تمامًا لنفس الأرقام. `DEC-005` = bcrypt في الأول وBun Workspaces في التاني. `DEC-017` = CSP في الأول والتقاوم القبطي في التاني. **الجرد الأول كان بيقول DEC-005 = Bun Workspaces — ده كان غلط مني واتصحّح.**
- `USER_ROLES.md` §191: 19 فئة صلاحيات · §217: 11 إجراء قياسي · §235: «Resource-Level Permissions (مستقبلي)» · §257: تعيين أدوار تلقائي · §269: شجرة توريث · §287: متطلبات تدقيق. والـseed (`prisma/seeds/03-permissions.ts`) بياخد أسماء تانية خالص → C-20، C-21، C-22، C-23.
- `src/common/guards/` و`src/common/decorators/` **فاضيين**، و**مفيش `src/auth/`**، ومفيش أي حزمة auth (jwt/bcrypt/argon2/passport) → G-016.
- `Member` **بلا أي علاقة بـ`User`** → G-018، وده اللي بيوقف `task-16`.
- الأدوار المزروعة 8 مقابل 10 في التوثيق → G-019. `UserPermissionOverride` بلا scope → G-020.
- تعارض bcrypt مقابل Argon2id (C-17 / G-017) **محتاج قرار Abanob** قبل `phase-02/sub-01/task-01`.

**اللجنة كيان ولا دور؟** طرحتها في `phase-02/sub-03/task-10` مع توصية (كيان منفصل) ومستنية قراره. ومهمة `task-12` فيها جدول المستخرج من وصفه وكل خلية ❓ محدّدة — **متنفّذتش قبل ما يقفلها**.

**مفيش task اتنفذت، مفيش commit، مفيش ملف ليك اتحذف.**

**الخطوة الجاية:** موافقة Abanob على قرارات `phase-01` (ترقيم `DEC-`، مسار المجلد، مصير `develop`، مصير مجلدات Liturgy/Synaxarion) → تنفيذ `phase-01/sub-01/task-01` حرفيًا، وبعدين `phase-03`.

### 2026-12-05 — جلسة الجرد والبناء (session 1)
**اتعمل:** جرد كامل لـ`docs/` (548 ملف `.md` في 94 مجلد) + `main-app/` + `Stitch Designs/` (124 ملف) + `Assets/logo.png` + استخراج `Church websites.docx` (1111 فقرة، بالإنجليزي تقريبًا، وفيه نصين: وصف Abanob الأصلي للـ4 مواقع + الـMaster Prompt اللي منه تولّد التوثيق). خمس مجموعات قراءة متوازية. **مفيش ملف اتكتب في الخطوة 0.**

**القرارات اللي Abanob اخدها في الجلسة دي:** (اتكررت في `PROGRESS.md` — 10 قرارات: قواعد الحضور عنده · Liturgy/Synaxarion مؤجلين · أدوات الإعلام جوه الـController · git زي ما هو · merge على main · الخطة القديمة جنب الجديدة · الفترات جوه كل تيرم · كنيسة واحدة · كود-أسماء إنجليزي · الموقع العام = المدرسة فقط مع فراغات مكتبات).

**اتكتب:** `docs/PROGRESS.md` · `docs/gaps.md` (15 بند `G-` + 16 تعارض `C-` + فجوات دورة التيرم الـ13) · `docs/CLAUDE_MEMORY.md` · `docs/phases/phase-01-foundation/README.md` + 5 sub-phase + **17 task file**.

**حقيقة مثبّتة اتعرفت في الجلسة:** `docs/` بره المستودع · `prisma/migrations/` فاضي · `apps/` فاضي · `packages/` من غير `package.json` · 7 ملفات صفر بايت في `backend/nestjs-api/src/` + interceptor باسم `{logging,transform}.interceptor.ts` · commitlint مثبّت ومش مربوط · Prisma فعلي 7.10.1 مقابل `PACKAGE_LIST.md` بـ5.14 · حزمتين TypeScript في نفس `package.json` · كلمة «لجنة» لا تظهر في الـ548 ملف.

**مفتوح في آخر الجلسة:** G-003 (قواعد Abanob للتأهيل والحضور) · G-005 (أسماء اللجان) · G-010 (ترقيم `DEC-`) · G-012 (مصير مجلدات Liturgy/Synaxarion الفاضية) · G-004 (`develop` يتشال ولا يفضل).

**حدودTooling:** `stgeorgesaman.com` مش أوصل من البيئة دي (`ECONNREFUSED` 443) — مسجل في G-013، ومتاخدتش أقسامه من الذهن.

**الخطوة الجاية:** تنفيذ `phase-01/sub-01/task-01-record-foundation-decisions.md`.
