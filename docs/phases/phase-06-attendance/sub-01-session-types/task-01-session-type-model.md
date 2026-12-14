# Task 01: موديل نوع الجلسة
Depends on: [../../phase-03-school-structure/sub-05-terms-and-timeline/task-15-term-model-and-exam-term-fk.md](../../phase-03-school-structure/sub-05-terms-and-timeline/task-15-term-model-and-exam-term-fk.md)
Goal: `SessionType` موديل + 3 أنواع (Class/Tasbaha/Liturgy) + أوقات ثابتة + ربط لجنة الغياب.

## الحقيقة المثبّتة الآن (G-037 / G-039 / G-040)
| المكان | الواقع |
|---|---|
| `prisma/models/` | **مفيش `SessionType` موديل** |
| `CalendarType` | 8 أنواع ليتورجية (Divine Liturgy, Vespers, Matins, Bible Study, Meeting, Event, Feast, Fast) — **مربوط بـ`Event`، مش بالفصل/المدرسة** |
| `AttendanceSession` | بلا `sessionTypeId`، بلا `targetClasses`، بلا `qrSecret`، بلا `mode` |
| وصف Abanob | «أنواع الحضور: حصة فصل، تسبحة، قداس إلهي — داخل أوقات ثابتة، لفصول مُعيّنة» |

## النموذج المقترح (محتاج موافقة Abanob — G-037)
```prisma
model SessionType {
  id           String   @id @default(uuid()) @db.Uuid
  churchId     String   @db.Uuid
  church       Church   @relation(fields: [churchId], references: [id], onDelete: Cascade)
  slug         String   @db.VarChar(60)    // class_session, tasbaha, divine_liturgy
  nameAr       String   @db.VarChar(150)   // حصة فصل، تسبحة، قداس إلهي
  description  String?
  startTime    DateTime @db.Timestamptz(6) // وقت بداية ثابت (مثال: 09:00)
  endTime      DateTime @db.Timestamptz(6)  // وقت نهاية ثابت (مثال: 10:30)
  isActive     Boolean  @default(true)
  // لجنة الغياب المالكة للنوع ده
  absenceCommitteeId String? @db.Uuid
  absenceCommittee  Committee? @relation(fields: [absenceCommitteeId], references: [id], onDelete: SetNull)
  // الفصول المسموحة (Many-to-Many)
  allowedClasses Class[] @relation("SessionTypeAllowedClasses")
  @@unique([churchId, slug])
  @@map("session_types")
}
```

**ملاحظة هامة:** `CalendarType` الحالي مخصص لليتورجيا/الأحداث — الأنواع المدرسية تفضل **منفصلة** (`SessionType`) لأن `CalendarType` مربوط بـ`Event` والليتورجيا (G-039).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-06/sub-01/task-01-session-type-model` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: هل الـ3 أنواع (Class/Tasbaha/Liturgy) بس، ولا فيه أنواع تانية (اجتماع خدام، اجتماع آباء، نشاط شباب، ...)? **متضيفش من نفسك**.
- [ ] 3. **اسأله عن الأوقات الثابتة**: هل لكل نوع وقت واحد ثابت لكل الكنيسة، أم يختلف حسب الفصل/المستوى؟ (التوصية: وقت ثابت لكل نوع، والفرع يخصّص لو محتاج).
- [ ] 4. **اسأله عن لجنة الغياب**: كل نوع جلسة ليه لجنة غياب واحدة؟ أم ممكن لجنة واحدة تغطي أكتر من نوع؟ (التوصية: واحد لواحد، عشان المسؤولية واضحة).
- [ ] 5. **اسأله عن `CalendarType`**: هل نمدده ليشمل الأنواع المدرسية، أم نفضل `SessionType` منفصل؟ (التوصية: منفصل — `CalendarType` مربوط بـ`Event` والليتورجيا).
- [ ] 6. اعمل الـmigration: `bun run db:migrate --name add_session_types`.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
