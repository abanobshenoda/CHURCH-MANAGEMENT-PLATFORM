# SEEDS — استراتيجية البيانات الأولية (المرجع الوحيد)

> **المرحلة**: Phase 05 - Database
> **التاريخ**: 2026-12-04
> **القرار**: `DEC-027`
> **الحالة**: مرجع معتمد — التنفيذ في P05
> **الأساس**: `DATABASE_MIGRATIONS.md` §5، `P05-database-schema.md` §5، `DATABASE_SCHEMA.md`، `PROJECT_DECISIONS.md` DEC-018

---

## 0. لماذا هذا الملف موجود؟

قبل 2026-12-04 كانت استراتيجية الـ seed موثّقة في **مكانين متعارضين**:

| | `DATABASE_MIGRATIONS.md` §5.2 | `P05-database-schema.md` §5 |
|---|---|---|
| نقطة الدخول | `prisma/seed.ts` | `prisma/seeds/index.ts` |
| الأدوار والصلاحيات | ملف واحد `02-roles-permissions.ts` | ثلاثة ملفات `02-roles` + `03-permissions` + `04-role-permissions` |
| `04-academic` (السنة الدراسية) | موجود | **مفقود** |
| `05-subjects-grades` | موجود | **مفقود** |
| `07-feasts-fasts` | موجود | **مفقود** |
| `09-users` (مستخدم تطوير) | **مفقود** | موجود |
| `coptic-calendar` | `08` | `07` |

الملفان يخطّطان لنفس الشيء بشكل مختلف، وأي تنفيذ من أحدهما يترك بيانات مطلوبة غير مُدخَلة: بدون `04-academic` لا سنة دراسية ولا فترات، وبدون `07-feasts-fasts` لا أعياد ولا أصوام، وبدون `09-users` لا يوجد مستخدم أصلًا تدخل به للتطبيق.

**هذا الملف هو المرجع الوحيد.** `DATABASE_MIGRATIONS.md` §5 أصبح pointer إليه فقط، و`P05-database-schema.md` §5 يشير إليه. لا تُضف محتوى seed في أي مكان آخر.

---

## 1. ملفات الـ smoke seed

```
backend/nestjs-api/prisma/
├── seeds/
│   ├── index.ts                  # نقطة الدخول وترتيب التنفيذ
│   ├── 01-church.ts              # كنيسة افتراضية واحدة
│   ├── 02-roles.ts               # 8 أدوار
│   ├── 03-permissions.ts         # كتالوج الصلاحيات المحدد في §6
│   ├── 04-role-permissions.ts    # مصفوفة الدور ← الصلاحية
│   ├── 05-calendar-types.ts      # 8 أنواع تقويم
│   ├── 06-liturgical-seasons.ts  # 10 مواسم ليتورجية
│   ├── 07-coptic-calendar.ts     # التحقق الديناميكي من 1900 إلى 2100
│   ├── 08-settings.ts            # إعدادات افتراضية (grouped key/value)
│   ├── 09-users.ts               # مستخدم SUPER_ADMIN واحد للتطوير
│   └── 10-demo-data.ts           # بيانات تركيبية — development فقط
```

هذا نطاق صغير لاختبار schema والعلاقات. لا يتضمن بذور السنوات الدراسية والمواد والأعياد والأصوام؛ تُضاف منفصلة عند اعتماد بياناتها. نقطة الدخول مضبوطة في `prisma.config.ts` ضمن `migrations.seed`.

---

## 2. الترتيب إلزامي — ولماذا

الترتيب ليس تنسيقًا، هو تسلسل اعتماديات (foreign keys). كسرُه يعني `Foreign key constraint fails`.

| # | الملف | يعتمد على | سبب الترتيب |
|---|---|---|---|
| 01 | church | — | بيانات الكنيسة الافتراضية |
| 02 | roles | — | أدوار النظام عامة |
| 03 | permissions | — | الصلاحيات مستقلة عن الأدوار |
| 04 | role-permissions | 02 + 03 | جدول ربط — يحتاج الطرفين موجودين |
| 05 | calendar-types | — | مستقل |
| 06 | liturgical-seasons | — | بيانات مرجعية عامة |
| 07 | coptic-calendar | — | فحص ديناميكي؛ لا يكتب صفوفًا |
| 08 | settings | 01 | `@@unique([churchId, key])` |
| 09 | users | 01 + 02 | مستخدم التطوير يحتاج الكنيسة والدور |
| 10 | demo-data | 01 + 05 + 09 | عضو/عائلة/فصل/فعالية تركيبية |

**المبدأ**: بيانات الكنيسة والوصول أولًا، ثم بيانات التقويم، ثم المستخدم، ثم بيانات الاختبار.

---

## 3. الفئات: ما يُطلب في التطوير وما يُطلب في الإنتاج

| الفئة | مطلوبة Dev | مطلوبة Prod | ملاحظة |
|---|---|---|---|
| System Roles (8) | ✅ | ✅ | `SUPER_ADMIN, ADMIN, CONTROLLER, TEACHER, DEACON, STUDENT, PARENT, VIEWER` |
| Permissions | ✅ | ✅ | الكتالوج الحالي 86 صلاحية فعلية؛ لا نضيف مفاتيح غير مرتبطة بميزات |
| Role↔Permission matrix | ✅ | ✅ | بدونها RBAC معطّل عمليًا |
| Calendar Types (8) | ✅ | ✅ | Divine Liturgy, Vespers, Matins, Bible Study, Meeting, Event, Feast, Fast |
| Liturgical Seasons (10) | ✅ | ✅ | مع ألوانها — راجع `docs/04-features/shared/liturgical-theming/OVERVIEW.md` |
| Coptic date conversion | ✅ | ✅ | ديناميكي عبر `Intl`; بلا جدول خريطة |
| Default Settings | ✅ | ✅ | `GENERAL, ACADEMIC, NOTIFICATION, APPEARANCE` |
| Users (dev) | ✅ | ❌ | مستخدم تطوير واحد؛ البريد وكلمة المرور من البيئة |
| Demo Data | ✅ | ❌ | بيانات تركيبية — ممنوعة خارج `development` (`DEC-018`) |

---

## 4. Idempotency — إعادة التشغيل بلا أخطاء

الـ seed سيُشغَّل أكثر من مرة (`db:reset`، CI، إعادة تهيئة). لذلك **لا** `create` خام.

- لكل صف ثابت: `upsert` بمفتاحه الطبيعي. مثال `permissions`: `where: { resource_action: { resource, action } }`.
- `calendar_types.name` و`liturgical_seasons.name` مفاتيح فريدة لتشغيل `upsert`.
- جداول الربط (`role_permissions`): `upsert` على `@@unique([roleId, permissionId])`، أو `createMany({ skipDuplicates: true })`.
- `settings`: `upsert` على `@@unique([churchId, key])`.
- `users`: `upsert` بالبريد الفريد.
- **لا** `deleteMany` في seed الإطلاق. حذف جماعي في seed = حذف بيانات مستخدم في بيئة حقيقية بالخطأ.

**اختبار إلزامي في P05**: شغّل `bun run db:seed` **مرتين متتاليتين**. المرة الثانية يجب أن تنتهي بنفس عدد الصفات وبلا أخطاء. إن لم تنجح، الـ seed غير idempotent وهذا خطأ Blocker.

---

## 5. بوابة بيانات التطوير التجريبية

`10-demo-data.ts` و`09-users.ts` يُغلقان بشرط (`DEC-018`):

```ts
if (process.env.NODE_ENV !== 'development') {
  console.log('Skipped demo seed');
  return;
}
```

**والسبب ليس تنظيميًا**: البيانات التجريبية في بيئة منشورة قد تكشف بيانات شخصية. بيانات هذا seed تركيبية فقط، ومع ذلك لا تعمل خارج `development`. راجع `docs/10-security/DATA_PROTECTION.md`.

كذلك `09-users.ts` لا ينشئ مستخدمًا خارج `development`. في التطوير يتطلب `SEED_ADMIN_EMAIL` و`SEED_ADMIN_PASSWORD` من `main-app/.env`، ويخزن كلمة المرور بصيغة scrypt salted، لا كنص.

---

## 6. مصفوفة الأدوار والصلاحيات

> البيانات الخام (مصفوفة `PERMISSIONS` وتوزيع `ROLE_PERMISSIONS`) موثّقة في `DATABASE_MIGRATIONS.md` §5.4، وتُنفَّذ في ثلاثة ملفات:
> - `02-roles.ts` ← أسماء الأدوار الثمانية فقط
> - `03-permissions.ts` ← مصفوفة `PERMISSIONS`
> - `04-role-permissions.ts` ← `ROLE_PERMISSIONS` + ربطها بالأدوار
>
> أي مرجع قديم يقول `02-roles-permissions.ts` (ملف واحد) مهجور — بما فيه تعليق `DATABASE_MIGRATIONS.md` §5.4 نفسه.

تذكر بعض الوثائق «نحو 200» صلاحية، لكن المصفوفة المعرّفة فعليًا في §5.4 تحتوي 86 زوجًا `resource:action`. يستخدم seed هذه القائمة الموثّقة ولا يخترع صلاحيات لا تقابل وظائف معتمدة.

الـ resources المغطّاة: `members, classes, events, attendance, exams, results, missing_students, users, roles, permissions, settings, reports, liturgy, synaxarion, deacons_website, notifications, import_export, activity_logs`.

**`SUPER_ADMIN`**: كل الصلاحيات — `PERMISSIONS.map(p => `${p.resource}:${p.action}`)`.

**`ADMIN`**: كل شيء ما عدا مستوى النظام:

```ts
ADMIN: [
  ...PERMISSIONS
    .filter(p => !['roles', 'permissions', 'users'].includes(p.resource) || p.action === 'read')
    .map(p => `${p.resource}:${p.action}`),
]
```

**`CONTROLLER`** (المشرف — صاحب الشاشة الرئيسية):

```
members:create,read,update,export,bulk_action,view_grades,manage_family
classes:create,read,update,transfer,communicate
events:create,read,update,manage_attendance,view_reports
attendance:create_session,mark,kiosk_mode,view_reports
exams:create,read,update,enter_grades,bulk_grades
results:read,export,approve_correction
missing_students:create,read,update,assign,complete,view_reports
reports:read,create,export
settings:read,update
notifications:send,manage_templates
import_export:import,export,generate_qr
activity_logs:read
```

**`TEACHER`**:

```
members:read,view_grades
classes:read,communicate
attendance:create_session,mark,view_reports
exams:read,enter_grades,bulk_grades
results:read
missing_students:read,complete
```

**`DEACON`**:

```
members:read, events:read, events:manage_attendance,
attendance:mark, liturgy:read, synaxarion:read
```

**`STUDENT`** و**`PARENT`** — قراءة فقط، والتقييد على ملكية السجل **ليس** في مصفوفة الصلاحيات بل في طبقة الـ service:

```
STUDENT: members:read (نفسه), classes:read (فصوله), attendance:read (حضوره), exams:read (فحوصه), results:read (نتائجه)
PARENT:  members:read (أبناءه), attendance:read (أبناءه), exams:read (أبناءه), results:read (أبناءه)
```

> **تحذير معماري موثّق**: `members:read` في المصفوفة وحده لا يمنع أبًا من قراءة سجل طفل آخر. التقييد يجب أن يُنفَّذ في NestJS service أو resource-level permission — انظر `docs/10-security/PERMISSIONS_SECURITY.md` و `AUTHORIZATION_ARCHITECTURE.md`. المصفوفة تُجيب «هل يُسمح بهذا الفعل؟» لا «أي صف مسموح؟».

**`VIEWER`**:

```
members:read, classes:read, events:read, attendance:read, exams:read,
results:read, reports:read, liturgy:read, synaxarion:read
```

---

## 7. التقويم القبطي — تصحيح إلزامي

### 7.1 الخوارزمية المكتوبة في `DATABASE_MIGRATIONS.md` §5.4 **خاطئة**

اختبرتها فعليًا على تواريخ معروفة:

| التاريخ الميلادي | نتيجة الخوارزمية في الوثيقة | الصحيح |
|---|---|---|
| 11 سبتمبر 2025 | سنة 1740، شهر 3، يوم 11 | **1742 / 1 (ثوت) / 1** — رأس السنة القبطية |
| 11 سبتمبر 2026 | 1741 / 3 / 11 | **1743 / 1 / 1** |
| 4 ديسمبر 2026 | 1742 / 6 / 5 | **1743 / 3 / 25** |

الخطأ = سنتان كاملان وشهران. سببه أن الخوارزمية تستخدم `diff / 365.25` و `diff % 365` — تقسيم ثابت لا يحسب السنة الكبيسة الميلادية ولا أيام النسيء القبطية (5 أو 6). الخطأ **يتراكم** ولا يظهر فورًا، وهذا أخطر ما فيه: بحث السينكسار وتذكارات الأعياد ستُظهر تواريخ خاطئة بعد سنوات من التشغيل.

### 7.2 ما يفعله seed

لا يكتب seed خوارزمية يدوية ولا يخزّن خريطة 1900–2100. يستخدم `Intl.DateTimeFormat` مع تقويم Coptic للتحقق من التواريخ المرجعية ومن صلاحية كل يوم في النطاق. التحويل الفعلي يبقى ديناميكيًا، ولا تُنشأ نحو 73 ألف صف في قاعدة البيانات.

يتحقق الملف من نقطتين مرجعيتين: `2025-09-11` = `1742/1/1` و`2026-12-04` = `1743/3/25`، ثم يفحص كل يوم بين 1900 و2100.

### 7.3 النماذج

أُضيف `LiturgicalSeason` لتخزين أسماء المواسم وألوانها وبيان ما إذا كانت مواعيدها متحركة. لا يوجد `CopticDateMapping` عمدًا: التواريخ القبطية تُحسب ديناميكيًا.

---

## 8. كيفية التشغيل

```bash
cd "D:/websites/CHURCH MANAGEMENT PLATFORM/main-app"
bun run db:migrate        # أو db:push محليًا لمزامنة schema أثناء التطوير
bun run db:seed           # ثم الـ seed
bun run db:studio         # تحقق بصري — http://localhost:5555
```

يتطلب تشغيل مستخدم التطوير إضافة `SEED_ADMIN_EMAIL` و`SEED_ADMIN_PASSWORD` (بطول 12 محرفًا على الأقل) إلى `main-app/.env`. يُنشئ Prisma Client v7 عبر PostgreSQL adapter المسجل في workspace.

### مراجع قديمة يجب أل تتّبعها

هذه الملفات ما زالت تعرض أوامر seed خاطئة (`ts-node ... prisma/seed.ts`) وهي **مهجورة** — لا تُنفَّذ:

| الملف | ما فيه |
|---|---|
| `06-packages/PACKAGE_LIST.md` §prisma scripts | `ts-node --compiler-options {"module":"CommonJS"} prisma/seed.ts` — `ts-node` غير مثبّت أصلًا، و`tsconfig` الخاص بالمشروع `moduleResolution: Bundler` |
| `08-devops/DEVELOPMENT_SETUP.md` §scripts | نفس الأمر مرتين |
| `02-database/DATABASE_MIGRATIONS.md` §9.2 | `tsx prisma/seed.ts` — الأداة صحيحة لكن المسار مهجور |
| `02-database/DATABASE_OVERVIEW.md` §شجرة prisma | قائمة 9 ملفات — مُعلَّمة مهجورة في مكانها |

---

## 9. قائمة تحقق إنهاء الـ Seed

- [ ] `prisma/seeds/index.ts` موجود، وهو نقطة الدخول الوحيدة
- [ ] ملفات seed العشرة موجودة بأسمائها أعلاه
- [ ] الترتيب يطابق §2
- [ ] كل seed يستخدم `upsert` / `skipDuplicates` — §4
- [ ] `bun run db:seed` يعمل مرتين متتاليتين بلا أخطاء وبلا تكرار صفوف
- [ ] `10-demo-data.ts` مغلق بشرط `NODE_ENV`
- [ ] الأدوار الثمانية مدخّلة، وكل دور له صلاحيات (§6)
- [ ] عدد الصلاحيات المُدخَلة يساوي 86 — تحقق: `SELECT COUNT(*) FROM permissions;`
- [ ] مصفوفة `role_permissions` غير فارغة لكل دور: `SELECT role_id, COUNT(*) FROM role_permissions GROUP BY role_id;`
- [ ] المواسم العشرة بألوانها
- [ ] مستخدم تطوير واحد بدور `SUPER_ADMIN`، وكلمة سره hashed لا نصًا
- [ ] فحص التقويم القبطي يمر على 73,414 يومًا دون تخزين خريطة
- [ ] `bun run db:studio` يُظهر البيانات مقروءة

---

*مرجع معتمد — `DEC-027`. كل تعديل على استراتيجية الـ seed يُسجَّل هنا لا في ملف آخر.*
