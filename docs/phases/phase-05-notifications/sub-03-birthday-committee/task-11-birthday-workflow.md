# Task 11: Birthday workflow (قائمة مواليد اليوم → Opt-in → WhatsApp → Log + Fallback)
Depends on: [../sub-02-templates-preferences/task-08-test-send-multilang.md](../sub-02-templates-preferences/task-08-test-send-multilang.md)
Goal: Committee أعياد الميلاد تبعث تبريكات WhatsApp للأطفال — كما في وصفك («أعياد الميلاد تشمل تبريكات WhatsApp للأطفال») و`WHATSAPP_INTEGRATION.md` Use Case.

## الحقيقة المثبّتة الآن
- `CALENDAR_TYPES` seed فيه `Birthday` event سنوي.
- `EVENTS` في التوثيق عندك `repeatPattern: Yearly` للعيد.
- **مفيش `BirthdayCommittee` workflow** — لا قائمة مواليد اليوم، لا Opt-in للأب/الأم، لا إرسال WhatsApp، لا Log، لا Fallback.
- `WHATSAPP_INTEGRATION.md` Use Case: «Attendance Reminder قبل فعالية بساعة»، «Absence Alert»، «Grade Alert»، **مفيش Birthday Greeting**.
- `WHATSAPP_INTEGRATION.md` §2: Opt-in مطلوب — الأب/الأم يوافقوا على استلام تبريكات.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-05/sub-03/task-11-birthday-workflow` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: تبريكات أعياد الميلاد — **للأبناء بس** (Children في `Member`)؟ ولا لكل الأعضاء؟ وصفك قال «للأطفال».
- [ ] 3. **اسأله عن Opt-in**: الأب/الأم يوافقوا مرة واحدة في Settings (NotificationPreference category = BIRTHDAY)، ولا كل عيد ميلاد يطلب موافقة؟ (التوصية: Opt-in واحد في Settings، `NotificationPreference` من `sub-02/task-09`).
- [ ] 4. **اسأله عن المحتوى**: نص التبريكة ثابت؟ متغير (اسم الطفل، عمره)؟ فيه Media (صورة/صوت)؟ — **متخترعهاش، اسأله**.
- [ ] 5. ابنِ `BirthdayService` في `src/notifications/services/birthday.service.ts`:
   - `getTodaysBirthdays()` → `Member` حيث `birthDate` يوم/شهر = اليوم (بدون سنة).
   - `filterOptIn(birthdays)` → يشيل اللي أبوهم/أمهم `NotificationPreference` لـ`channel=WHATSAPP` و`category=BIRTHDAY` = `enabled=false`.
   - `sendGreetings()` → لكل طفل: يولد الرسالة (Template: `birthday_greeting`)، يرسل WhatsApp لرقم الأب/الأم (`mobile` في `Member` أو `whatsappNumber` لو اتضاف — **اسأله**)، يسجل `Notification` + Log.
   - **Fallback**: لو WhatsApp فشل → يرسل Email (لو فيه Template) → Log السبب.
- [ ] 6. **Scheduler**: Cron job يومي في `00:00` (أو `08:00` بتوقيت القاهرة — `timezone: Africa/Cairo` في `.env`) — **اسأله عن التوقيت**.
- [ ] 6. لوحة Log في `apps/controller` (Birthday Committee Tab): قائمة مواليد اليوم، حالة الإرسال (Sent/Failed/Fallback/Opt-out)، زر «إعادة إرسال».
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
