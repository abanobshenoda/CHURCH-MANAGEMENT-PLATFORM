# P05 — قاعدة البيانات: Schema كامل + Migration + Seed

> **الهدف**: `schema.prisma` واحد مكتمل ومعتمد قبل كتابة أي سطر NestJS.
> **هذه أهم مرحلة في المشروع كله.** خطأ هنا يتضاعف على 36 ميزة.
> **المرجع**: `docs/02-database/DATABASE_SCHEMA.md` · `RELATIONSHIPS.md` · `ERD.md` · `INDEXING_STRATEGY.md` · `DATA_INTEGRITY.md` · `DATABASE_MIGRATIONS.md`
> **الزمن الواقعي**: 4–7 أيام عمل فعلي. لا تستعجلها.

---

## 1. الفجوة الحقيقية التي يجب إغلاقها

فحص فعلي للملفين الموجودين:

| المصدر                                           | العدد                                                    |
| ------------------------------------------------ | -------------------------------------------------------- |
| `DATABASE_SCHEMA.md` — نماذج Prisma مكتوبة فعلًا | **38**                                                   |
| `DATABASE_OVERVIEW.md` §3.2 — يعلن               | **~60**                                                  |
| **الفرق**                                        | **18 نموذجًا مذكور في التوثيق وغير مكتوب في الـ schema** |

### النماذج الناقصة (يجب كتابتها في P05)

| النموذج                  | التطبيق الذي يحتاجه | ملاحظة                              |
| ------------------------ | ------------------- | ----------------------------------- |
| `MediaFile`              | Liturgy + Deacons   | مشترك — يُكتب مرة واحدة             |
| `ClassUser`              | Controller          | ربط المستخدم بالفصل (معلم/مسؤول)    |
| `EventCalendarType`      | Controller          | ربط الفعالية بنوع التقويم           |
| `EventResident`          | Controller          | المقيمين/المسؤولين عن فعالية        |
| `AttendanceDevice`       | Controller          | أجهزة QR/Kiosk                      |
| `ResultSettings`         | Controller          | إعدادات حساب النسب ودرجة السلوك     |
| `MissingTaskAction`      | Controller          | سجل إجراءات المهمة (نمط `BR-MIS-*`) |
| `NotificationTemplate`   | Controller          | قوالب الإشعارات                     |
| `NotificationPreference` | Controller          | تفضيلات كل مستخدم                   |
| `Report`                 | Controller          | تقارير محفوظة                       |
| `ScheduledReport`        | Controller          | تقارير مجدولة                       |
| `ImportJob`              | Controller          | حالة استيراد كبير                   |
| `ExportJob`              | Controller          | حالة تصدير كبير                     |
| `LiturgyMedia`           | Liturgy             | وسائط مرتبطة بمحتوى ليتورجي         |
| `LiturgyPresentation`    | Liturgy             | جلسة عرض محفوظة                     |
| `Commemoration`          | Synaxarion          | ذكرى مرتبطة بقديس/يوم               |
| `CopticDayMapping`       | Synaxarion          | تطابق اليوم القبطي بالميلادي        |

### تضارب أسماء يجب حسمه **قبل** كتابة الـ migration

| `DATABASE_SCHEMA.md` يقول | `DATABASE_OVERVIEW.md` / ميزة OVERVIEW يقول               | القرار المطلوب                                                                                  |
| ------------------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `FamilyMember`            | `MemberFamily`                                            | اختر واحدًا. التوصية: **`FamilyMember`** (مكتوب فعلًا في الـ schema، والأسماء فيه Prisma صحيحة) |
| `MissingAssignee`         | `MissingTaskAssignee` (في `missing-students/OVERVIEW.md`) | التوصية: **`MissingTaskAssignee`** أوضح، لكن يعني تعديل الـ schema الحالي                       |
| `Grade` في Exams/Results  | التوثيق يفصل Grades كميزة مستقلة                          | نموذج واحد `Grade` — لا تكرار                                                                   |
| `Setting` مشترك           | `ResultSettings` منفصل                                    | `ResultSettings` جدول مستقل (حقوله كثيرة ومنظمة)                                                |

> **لا تكتب `prisma migrate dev` قبل حسم هذين التضاربين.** تغيير اسم نموذج بعد وجود migration يعني migration يدوي + فقدان بيانات تجريبية + تعديل في كل مكان. سجّل القرار في `PROJECT_DECISIONS.md` (DEC-005).

---

## 2. حالة التوثيق الحالي — غير معتمد

كل ملفات قاعدة البيانات لا تزال مسودات:

```
DATABASE_SCHEMA.md      → "الحالة: مسودة للمراجعة"
DATABASE_OVERVIEW.md    → "الحالة: قيد الإنشاء"
DATABASE_MIGRATIONS.md  → "الحالة: مسودة للمراجعة"
RELATIONSHIPS.md        → "الحالة: مسودة للمراجعة"
```

جدول Deliverables في `DATABASE_OVERVIEW.md` §15 **قديم**: يقول إن `ERD.md` و `RELATIONSHIPS.md` و `INDEXING_STRATEGY.md` و `DATA_INTEGRITY.md` و `DATABASE_MIGRATIONS.md` "في الانتظار" — بينما كلها موجودة على القرص. صحّح الجدول أثناء هذه المرحلة.

---

## 3. خطوات التنفيذ بالترتيب

### 3.1 أنشئ `schema.prisma`

```bash
mkdir -p backend/nestjs-api/prisma/migrations backend/nestjs-api/prisma/seeds
bun add --cwd backend/nestjs-api @prisma/client
bun add -d --cwd backend/nestjs-api prisma tsx
```

`backend/nestjs-api/prisma/schema.prisma`:

```prisma
generator client {
  provider        = "prisma-client-js"
  previewFeatures = ["fullTextSearch"]
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

ثم انقل **كل** الـ 38 نموذجًا و 11 enum الموجودة في `docs/02-database/DATABASE_SCHEMA.md` كما هي، وأضف الـ 18 الناقصة.

### 3.2 أضف `@@map` لكل نموذج

اتفاقية `DATABASE_OVERVIEW.md` §5: الجداول `snake_case` جمع. Prisma models مفرد. اجعل التطابق صريحًا:

```prisma
model FamilyMember {
  ...
  @@map("family_members")
  @@index([familyId, memberId])
}
```

> بدون `@@map` سيعتمد Prisma على تحويله التلقائي، و`@@map` يجعل الـ SQL متوقعًا عندما تقرأ `migration.sql` أو تكتب استعلامًا يدويًا في `psql`.

### 3.3 Soft delete — سياسة واحدة للمشروع كله

من `docs/02-database/DATA_INTEGRITY.md`. طبّقها على كل نموذج قابل للحذف من واجهة المستخدم:

```prisma
model Member {
  ...
  deletedAt  DateTime?
  isArchived Boolean   @default(false)
}
```

**القاعدة المكتوبة في `DATA_INTEGRITY.md` يجب أن تُطبَّق حرفيًا**: لا `onDelete: Cascade` على بيانات تاريخية (حضور، درجات، مهام غياب). الحذف الحقيقي ممنوع في الميزات التعليمية — الأرشفة فقط.

استخدم:

- `onDelete: Restrict` للبيانات التاريخية
- `onDelete: SetNull` عندما يكون الوالد اختياريًا
- `onDelete: Cascade` فقط لبيانات تركيبية بحتة (مثل `UserRole`, `RolePermission`)

### 3.4 الفهارس

من `docs/02-database/INDEXING_STRATEGY.md` — انقلها حرفيًا إلى `@@index`. الحد الأدنى الإلزامي الآن:

```prisma
@@index([churchId, deletedAt])              // كل جدول رئيسي
@@index([churchId, firstName, lastName])    // members بحث
@@index([sessionId, memberId])  unique      // يمنع حضور مكرر
@@index([academicYearId, status])
@@index([occurrenceDate])                   // events
```

لـ بحث السينكسار (متقدم، عربي):

```prisma
model SaintProfile {
  ...
  searchVector Unsupported @db.Tsvector
  @@index([searchVector(ops: opclass("gin_tsvector_ops"))], type: gin)
}
```

> `Unsupported @db.Tsvector` لا يفهمه Prisma كاملًا لكنه يمرر للـ SQL. ستحتاج SQL يدويًا في migration لتعبئته — هذا متوقع ومقبول، وسجّله.

### 3.5 Multi-tenancy منذ البداية

`DATABASE_OVERVIEW.md` §7 يطلبها، و`PROJECT_AUDIT.md` يذكر أن التوسع لعدة كنائس مطلوب مستقبلًا.

**إلزامي الآن وليس لاحقًا**: كل جدول رئيسي فيه `churchId`.

```prisma
churchId String
church   Church @relation(fields: [churchId], references: [id])
```

إضافته لاحقًا بعد وجود بيانات = migration ضخم +回填 لكل جدول. إضافية الآن = عمود فارغ.

---

## 4. أول migration

```bash
bunx prisma validate
bunx prisma format
bun run db:migrate --name init_full_schema
```

**إلزامي قبل الاعتماد**: اقرأ الـ SQL المتولّد.

```bash
cat "$(ls -d backend/nestjs-api/prisma/migrations/*init_full_schema)/migration.sql"
```

ابحث فيه عن:

- [ ] `DROP TABLE` — **لا يجب أن يوجد أي DROP** في migration أول
- [ ] `ON DELETE CASCADE` — راجع كل واحدة، افترض أنها خطأ حتى تثبت صحتها
- [ ] عدد `CREATE TABLE` = 56 ± (38+18)
- [ ] كل `CREATE UNIQUE INDEX` متوقع
- [ ] لا `ALTER TABLE ... ALTER COLUMN ... TYPE` غير متوقع

---

## 5. الـ Seed

> ### → المرجع الوحيد: **`docs/02-database/SEEDS.md`** (قرار `DEC-027`)
>
> القائمة التي كانت هنا (10 ملفات) كانت تتعارض مع قائمة `DATABASE_MIGRATIONS.md` §5.2. أُلغيت. القائمة المعتمدة 12 ملفًا في `SEEDS.md §1`، والترتيب الإلزامي في `§2`.

قبل تنفيذ الـ seed في هذه المرحلة لازم تُنجز ثلاث حاجات أولًا:

1. **حسم النماذج الناقصة** — `SEEDS.md §7.3`: لا يوجد نموذج مواعيد قبطية في الـ schema، و`09-feasts-fasts.ts` يفترضه.
2. **ربط الـ seed بأوامر Bun** — `SEEDS.md §8`: `bun run db:seed` لا يعمل حاليًا لأن `backend/nestjs-api/package.json` بلا `prisma.seed`.
3. **الـ idempotency** — `SEEDS.md §4`: شغّل الـ seed مرتين متتاليتين واختبر أن الثانية بلا أخطاء.

> **بوابة P05 الكاملة للـ seed في `SEEDS.md §9`** — 13 بندًا، منها عدديان: `SELECT COUNT(*) FROM permissions;` ≈ 200، وكل دور له صف في `role_permissions`.

**تشغيل**:

```bash
bun run db:migrate     # الـ schema أولًا
bun run db:seed        # ثم الـ seed — راجع §8 من SEEDS.md: الأمر غير موصول بعد
bun run db:studio      # http://localhost:5555
```

---

## 6. مراجعة كنسية قبل الاعتماد

بعض القرارات ليست تقنية:

- تراتيب الشمامسة (`DeaconRank`) — راجعها مع المسؤول الكنسي
- المواسم الطقسية العشرة وتواريخها
- أسماء الأعياد والأصوام في الـ seed

**لا تعتمد الـ schema بدون هذه المراجعة.** تعديل `DeaconRank` بعد وجود 500 عضو يعني تصحيح بيانات.

---

## 7. commit

```bash
git add backend/nestjs-api/prisma
git commit -m "feat(db): complete prisma schema with 56 models and seed scripts"
git push origin develop
```

---

## بوابة إنهاء P05 — أخطر بوابة في المشروع

- [x] حسم تضارب `FamilyMember` / `MemberFamily` ومسجَّل
- [x] حسم تضارب `MissingAssignee` / `MissingTaskAssignee` ومسجَّل
- [x] كل نموذج من الـ 38 + الـ 18 الناقصة مكتوب
- [x] كل جدول رئيسي فيه `churchId`
- [x] `bunx prisma validate` بدون أخطاء
- [x] `migration.sql` مقروء بالكامل ولا يحتوي `DROP TABLE`
- [x] لا `onDelete: Cascade` على حضور / درجات / مهام غياب
- [x] smoke seed يعمل مرتين؛ مصفوفة الأدوار الحالية تحتوي 86 صلاحية موثّقة
- [x] `db:studio` يُظهر الأدوار والصلاحيات والمواسم الليتورجية
- [x] التقويم القبطي يُحسب ديناميكيًا ويُختبر على نطاق 1900–2100 بلا تخزين خريطة
- [x] بذور السنوات الدراسية والمواد والأعياد والأصوام تُنفذ لاحقًا بنطاق مستقل
- [x] `DATABASE_OVERVIEW.md` §15 محدَّث ليعكس الملفات الموجودة فعلًا
- [x] الحالة في ملفات `docs/02-database/*` تغيّرت من "مسودة للمراجعة" إلى "معتمد"

**التالي**: `P06-nestjs-scaffold.md`
