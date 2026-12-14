# إعداد PostgreSQL 18 المحلي للتطوير

> **القرار المرجعي**: `DEC-024` (قاعدة بيانات التطوير = PostgreSQL 18 محليًا)، `DEC-025` (نسخة 18 موحّدة لكل البيئات)، `DEC-026` (حاوية PostgreSQL للاختبارات فقط).
> **الهدف**: تجهيز قاعدة بيانات التطوير على جهازك مرة واحدة، حتى يعمل `bun run db:migrate` بلا أخطاء مصادقة.
> **المرة**: إعداد واحد فقط، لا يُعاد بعد ذلك.

---

## 1. لماذا هذا الملف موجود؟

في أول محاولة migration ظهر الخطأ:

```
Error: P1000: Authentication failed against database server,
the provided database credentials for `church_user` are not valid.
```

التشخيص الكامل موثّق في `DEC-024`. باختصار: `DATABASE_URL` يشير إلى `localhost:5432`، وهذا المنفذ owned by تثبيت PostgreSQL 18 المثبّت على Windows لا بحاوية Docker. ذلك الخادم لا يعرف `church_user` أصلًا — فهو الدور الذي كنّا ننشئه داخل الحاوية. فالحل ليس تغيير كلمة سر، بل **إنشاء الدور وقاعدة البيانات والامتدادات داخل PostgreSQL 18 المحلي نفسه**.

الفرق بين الخادمين الآن:

| | للتطوير | للاختبارات |
|---|---|---|
| أين يعمل | PostgreSQL 18 محلي على جهازك | حاوية `postgres:18-alpine` |
| المنفذ | `5432` | `127.0.0.1:5433` |
| الملف المرجعي | هذا الملف | `docker/docker-compose.test.yml` |
| البيانات | دائمة، حقيقية | في `tmpfs`، تختفي |

---

## 2. التأكد أن الخدمة تعمل

**الشرح**: PostgreSQL المثبّت على Windows يعمل كخدمة. يجب أن تكون قيد التشغيل قبل أي اتصال.

```bash
powershell.exe -NoProfile -Command "Get-Service -Name 'postgres*' | Select Name,Status,StartType"
```

**النتيجة المتوقعة**: سطر باسم `postgresql-x64-18` بحالة `Running` و `StartType: Automatic`.

**التحقق**:

```bash
powershell.exe -NoProfile -Command "Get-NetTCPConnection -LocalPort 5432 -State Listen | Select LocalAddress,OwningProcess"
```

**النتيجة المتوقعة**: عمليتان (واحدة على `0.0.0.0` وواحدة على `::`) لنفس الـ PID، واسم العملية `postgres`.

**إن كانت الحالة `Stopped`**:

```bash
powershell.exe -NoProfile -Command "Start-Service -Name 'postgresql-x64-18'"
```

**خطأ شائع**: `Cannot any service because of system error` — الخدمة تحتاج تشغيلًا بصلاحيات مدير. شغّل PowerShell كـ Administrator ثم أعد الأمر.

---

## 3. إنشاء الدور `church_user`

**الشرح**: `DATABASE_URL` في `main-app/.env` يستخدم المستخدم `church_user`. هذا الدور غير موجود في PostgreSQL 18 المحلي — لذلك تفشل المصادقة. سنبنيه الآن بنفس كلمة السر المكتوبة في `.env`، بلا أي تغيير في `.env`.

**التحقق الأول — هل الدور موجود فعلًا؟**:

```bash
"/c/Program Files/PostgreSQL/18/bin/psql.exe" -U postgres -h 127.0.0.1 -c "\du"
```

يطلب كلمة سر المستخدم `postgres` (التي اخترتها أثناء تثبيت PostgreSQL 18). انظر إلى القائمة: إن ظهر `church_user` فانتقل إلى الخطوة 4 مباشرة.

**الشرح — إنشاء الدور**:

```bash
"/c/Program Files/PostgreSQL/18/bin/psql.exe" -U postgres -h 127.0.0.1 -c "CREATE ROLE church_user WITH LOGIN PASSWORD 'ضع_كلمة_سر_.env_هنا';"
```

**النتيجة المتوقعة**: `CREATE ROLE`.

**التحقق**:

```bash
"/c/Program Files/PostgreSQL/18/bin/psql.exe" -U postgres -h 127.0.0.1 -c "\du church_user"
```

**النتيجة المتوقعة**: سطر واحد باسم `church_user` مع قدرات محدودة (`Cannot create role`, `Cannot create db`) — وهذا **طبيعي ومقصود**. الدور للتطبيق لا للإدارة، لذا لا نمنحه `CREATEDB` ولا `SUPERUSER`.

**أخطاء متوقعة**:

| الخطأ | السبب | الحل |
|---|---|---|
| `role "church_user" already exists` | أنشأته حاوية Docker من قبل أو حاولت سابقًا | الدور موجود داخل PG18 المحلي؟ إن ظهر في `\du` تجاهل الأمر. إن لم يظهر فالخطأ من قاعدة أخرى — أكمل مع `\du` أولًا |
| `Password authentication failed for user "postgres"` | كلمة سر غير صحيحة أو غير متذكّرة | راجع `docs/08-devops/DEVELOPMENT_SETUP.md`، أو أعد تعيين كلمة سر `postgres` من أداة pgAdmin المثبّتة مع PostgreSQL 18 |
| `psql.exe: command not found` | المسار مختلف | `ls "/c/Program Files/PostgreSQL"` — تأكد رقم النسخة داخل المجلد |

---

## 4. إنشاء قاعدة `church_db`

**الشرح**: قاعدة البيانات يملكها `church_user`. تملكه هو يعني أن `church_user` يستطيع إنشاء الكائنات (tables, indexes, extensions) داخلها بلا صلاحيات إضافية — وهو الوضع الصحيح للتطبيق.

```bash
"/c/Program Files/PostgreSQL/18/bin/psql.exe" -U postgres -h 127.0.0.1 -c "CREATE DATABASE church_db OWNER church_user;"
```

**النتيجة المتوقعة**: `CREATE DATABASE`.

**التحقق**:

```bash
"/c/Program Files/PostgreSQL/18/bin/psql.exe" -U postgres -h 127.0.0.1 -l
```

**النتيجة المتوقعة**: صف `church_db | postgres | UTF8` — العمود الثاني هنا هو المالك؛ إن ظهر `church_user` فالملكية صحيحة.

**خطأ شائع**: `ERROR: database "church_db" already exists` — القاعدة موجودة. تحقّق من مالكها:

```bash
"/c/Program Files/PostgreSQL/18/bin/psql.exe" -U postgres -h 127.0.0.1 -c "SELECT datname, pg_get_userbyid(datdba) AS owner FROM pg_database WHERE datname='church_db';"
```

إن كان المالك `postgres` لا `church_user`، صحّحها:

```bash
"/c/Program Files/PostgreSQL/18/bin/psql.exe" -U postgres -h 127.0.0.1 -c "ALTER DATABASE church_db OWNER TO church_user;"
```

> **تحذير — لا تشغّل هذا الأمر**: `DROP DATABASE church_db`. إن كان عندك أي بيانات، حذفها نهائي. كل ما في هذا الملف يبني ولا يحذف.

---

## 5. تفعيل الامتدادات داخل `church_db`

**الشرح**: البحث في السينكسار يعتمد على `pg_trgm` (قرار `DEC-010`: PostgreSQL FTS بلا مكتبة خارجية). داخل حاوية Docker كانت الامتدادات تُثبَّت تلقائيًا من `docker/postgres/init/01-extensions.sql` عند التهيئة الأولى. في PostgreSQL المحلي لا يوجد هذا Mechanism — التثبيت **يدوي ومرّة واحدة لكل قاعدة**.

الامتداد يثبَّت داخل القاعدة نفسها، لا على مستوى الخادم. لذلك يجب أن تكون متصلًا بـ `church_db`.

المسار المطلق آمن من أي مجلد:

```bash
"/c/Program Files/PostgreSQL/18/bin/psql.exe" -U church_user -h 127.0.0.1 -d church_db \
  -f "D:/websites/CHURCH MANAGEMENT PLATFORM/main-app/docker/postgres/init/01-extensions.sql"
```

**النتيجة المتوقعة**:
```
CREATE EXTENSION
CREATE EXTENSION
```

**التحقق**:

```bash
"/c/Program Files/PostgreSQL/18/bin/psql.exe" -U church_user -h 127.0.0.1 -d church_db -c "\dx"
```

**النتيجة المتوقعة**: `pg_trgm` و `uuid-ossp` في القائمة مع إصدار كل منهما.

**تحقّق عملي أن `pg_trgm` يعمل فعلًا** (هذا أهم من `\dx`):

```bash
"/c/Program Files/PostgreSQL/18/bin/psql.exe" -U church_user -h 127.0.0.1 -d church_db \
  -c "SELECT similarity('أنطونيوس','انطونيوس');"
```

**النتيجة المتوقعة**: رقم بين 0 و 1 (مثلاً `0.8...`). الفرق بين الألف المرسومة بالهمزة والألف العادية هو بالضبط ما يجعل `pg_trgm` مفيدًا للبحث العربي، وهذا اختبار عملي لا شكلي.

**ملاحظة عن `uuid-ossp`**: الامتداد مهجور رسميًا منذ PostgreSQL 13 وبقي قابلًا للتثبيت في 18. الـ schema الحالي لا يعتمد عليه — Prisma يولّد الـ UUID من جهة التطبيق عبر `@default(uuid())` في 38 موضعًا. نثبّته للتوافق فقط. إن أردت التخلّص منه لاحقًا فلا أثر له على الـ schema.

**خطأ شائع**: `ERROR: must be superuser to create extensions` — حدث لأنك متصل بقاعدة يملكها `postgres`. أعد المحاولة مع `-d church_db` ومستخدم `church_user` (المالك يستطيع).

---

## 6. التحقق النهائي قبل الـ migration

هذا الاختبار مطابق تمامًا لطريق Prisma: TCP + كلمة سر + نفس المنفذ.

```bash
PGPASSWORD='كلمة_سر_.env' "/c/Program Files/PostgreSQL/18/bin/psql.exe" \
  -U church_user -h 127.0.0.1 -p 5432 -d church_db \
  -c "SELECT current_user, current_database(), version();"
```

**النتيجة المتوقعة**:
```
 current_user | current_database |                version
--------------+------------------+--------------------------------------
 church_user  | church_db        | PostgreSQL 18.x ...
```

إن ظهر `FATAL: password authentication failed for user "church_user"` فالمشكلة في `pg_hba.conf`.

### `pg_hba.conf` — إن لزم

**الشرح**: هذا الملف يحدد من يستطيع الاتصال وبأي طريقة مصادقة. التثبيت الافتراضي لـ PostgreSQL 18 يسمح باتصال `scram-sha-256` من `127.0.0.1`، فالأرجح أنك لن تحتاج تعديلًا.

**موقعه**: `C:\Program Files\PostgreSQL\18\data\pg_hba.conf`

```bash
grep -vE "^\s*#|^\s*$" "/c/Program Files/PostgreSQL/18/data/pg_hba.conf"
```

**ما يجب أن تراه**: سطر بحالة `host  all  all  127.0.0.1/32  scram-sha-256`.

**إن كان `trust` بدل `scram-sha-256`**: هذا يعمل محليًا لكنه يفتح المنفذ بلا كلمة سر لأي برنامج على الجهاز. غيّره إلى `scram-sha-256` ثم أعد تشغيل الخدمة:

```bash
powershell.exe -NoProfile -Command "Restart-Service -Name 'postgresql-x64-18'"
```

**إن كان السطر مفقودًا**: أضفه في نهاية الملف يدويًا بمحرر نصوص (بعد سطر `# DO NOT DISABLE!`)، ثم أعد تشغيل الخدمة. لا تعدّل هذا الملف بصيغة برمجية — أخطاؤه توقف الخادم كله.

**خطأ شائع**: `no pg_hba.conf entry for host "127.0.0.1"` — يعني أنك أضفت سطر `host` بصيغة خاطئة أو نسيت إعادة تشغيل الخدمة. PostgreSQL يقرأ هذا الملف عند إعادة التشغيل أو بـ `SELECT pg_reload_conf();` فقط.

---

## 7. تشغيل الـ migration

من جذر `main-app`، بلا أي تغيير في `.env`:

```bash
cd "D:/websites/CHURCH MANAGEMENT PLATFORM/main-app"
bun run db:migrate --name init_full_schema
```

**ما يفعله الأمر**: `prisma migrate dev` ينشئ ملف migration من `prisma/schema.prisma` و `prisma/models/*` ثم يطبّقه على `church_db` ويسجّله في جدول `_prisma_migrations`.

**النتيجة المتوقعة**:
```
Prisma schema loaded from prisma.
Datasource "db": PostgreSQL database "church_db", schema "public" at "localhost:5432"

Your database is now in sync with your schema.
```

**التحقق**:

```bash
bun run db:status
PGPASSWORD='كلمة_سر_.env' "/c/Program Files/PostgreSQL/18/bin/psql.exe" \
  -U church_user -h 127.0.0.1 -d church_db -c "\dt"
```

**النتيجة المتوقعة**: قائمة بجداول الـ 38 نموذجًا (`members`, `families`, `attendance_sessions`, ...) بترتيب أبجدي.

**خطأ شائع بعد نجاح المصادقة**: `P3014` أو أخطاء SQL على `searchVector Unsupported("tsvector")`. الـ column في `models/saintProfile.prisma` مكتوب `Unsupported` — Prisma ينشئه لكنه لا يستطيع قراءته من Client. migration نفسه ينجح، والعمليّات على هذا العمود تُكتب SQL خامًا عبر `$queryRaw` لاحقًا (حسب `DEC-010`). لا تُزل `Unsupported` ولا تحاول استعلامه من Prisma Client.

---

## 8. النسخ الاحتياطي للنسخة المحلية

`backup.sh` القديم كان يعمل عبر `docker compose exec` — وهذا لم يعد صحيحًا، لأن قاعدة التطوير لم تعد حاوية. **المهم**: `docker compose exec` كان يصل إلى PostgreSQL عبر مقبس محلي بوضع `trust`، أي بلا كلمة سر أصلًا؛ لذلك نجاحه لم يكن دليلًا على صحة كلمة السر، ولهذا أعطى ملفًا فارغًا في إحدى المرات وملفًا ممتلئًا في أخرى.

الملف المُحدَّث: `docker/postgres/backup/backup.sh`

```bash
#!/usr/bin/env bash
# نسخ احتياطي لقاعدة التطوير المحلية (PostgreSQL 18) — DEC-024
set -euo pipefail

PG_BIN="/c/Program Files/PostgreSQL/18/bin"
TS=$(date +%Y%m%d_%H%M%S)
OUT_DIR="$(dirname "$0")/dump"
mkdir -p "$OUT_DIR"
OUT_FILE="$OUT_DIR/church_$TS.sql"

# كلمة السر من .env الجذر — لا تُكتب داخل السكربت
ENV_FILE="$(dirname "$0")/../../../.env"
DB_PASS=$(grep -E '^DATABASE_URL=' "$ENV_FILE" | sed -E 's|.*://[^:]+:([^@]+)@.*|\1|')

PGPASSWORD="$DB_PASS" "$PG_BIN/pg_dump.exe" \
  -h 127.0.0.1 -p 5432 -U church_user -d church_db \
  --format=plain --no-owner --no-privileges > "$OUT_FILE"

# تحقّق إلزامي: ملف فارغ = نسخ فاشل
if [ ! -s "$OUT_FILE" ]; then
  echo "❌ النسخ فشل: الملف فارغ — تحقق من كلمة السر وأن الخدمة تعمل"
  rm -f "$OUT_FILE"
  exit 1
fi
echo "✅ Backup written: $OUT_FILE ($(stat -c%s "$OUT_FILE") bytes)"
```

**التشغيل**:

```bash
cd "D:/websites/CHURCH MANAGEMENT PLATFORM/main-app"
bash docker/postgres/backup/backup.sh
```

**التحقق أن الملف حقيقي**:

```bash
tail -5 docker/postgres/backup/dump/church_*.sql
```

**النتيجة المتوقعة**: `-- PostgreSQL database dump complete`.

**استرجاع** — ⚠️ **تحذار**: `pg_restore` / `psql` فوق قاعدة موجودة قد يكرّر الكائنات أو يفشل على تعارض أسماء. الاسترجاع الآمن في قاعدة فارغة فقط:

```bash
PGPASSWORD='كلمة_سر_.env' "/c/Program Files/PostgreSQL/18/bin/psql.exe" \
  -U church_user -h 127.0.0.1 -d church_db \
  -f "docker/postgres/backup/dump/church_XXXX.sql"
```

> استرجاع غير مُختبَر ليس نسخًا احتياطيًا. اختبر الاسترجاع مرة واحدة الآن، قبل وجود أي بيانات حقيقية.

---

## 9. تنظيف أحجام Docker القديمة (اختياري لكن موصى به)

`docker volume ls` يُظهر:

```
church-system-portal_postgres_data
controller_postgres_data
deacons-church-portal_postgres_data
docker_postgres_data
docker_redis_data
```

الأربعة الأولى بقايا محاولات سابقة للمنصة بأسماء compose مختلفة، و `docker_postgres_data` لم يعد له وظيفة بعد `DEC-026` ( حاوية التطوير أُزيلت). لا تُحذف تلقائيًا — تحقّق أولًا أنها لا تهمك:

```bash
docker volume inspect docker_postgres_data
```

**إن تأكدت أنها غير مطلوبة** (بعد أن تصبح قاعدة التطوير المحلية تعمل وتُهاجر بنجاح):

```bash
docker compose -f docker/docker-compose.yml down
docker volume rm docker_postgres_data
```

> **تحذير**: `docker volume rm` لا رجوع فيه. لا تشغّله قبل أن يعمل `bun run db:migrate` على PostgreSQL المحلي وتتأكد أن `psql -c "\dt"` يُظهر الجداول. الأحجام الثلاثة الأخرى اتركها لجلسة تنظيف مقصودة — لا أعرف محتواها.

---

## 10. ملاحظة عن Redis

في `docker/docker-compose.yml` أصبح نشر Redis `127.0.0.1:6379:6379` بدل `6379:6379`. الفارق أن Redis صار يستمع على المحلّ فقط، فلا يصل إليه أي جهاز آخر على الشبكة المحلية. `REDIS_URL=redis://localhost:6379` في `.env` يعمل كما هو بلا تغيير. Redis مطلوب لـ BullMQ (طوابير المهام والخلفيات) وبقي حاوية لأنه لا ينافس شيئًا مثبّتًا محليًا.

---

## بوابة الإنهاء

- [ ] `Get-Service` يُظهر `postgresql-x64-18` بحالة `Running`
- [ ] `\du` يُظهر `church_user` بقدرات محدودة (لا SUPERUSER)
- [ ] `church_db` موجود ومالكه `church_user`
- [ ] `\dx` في `church_db` يُظهر `pg_trgm` و `uuid-ossp`
- [ ] `SELECT similarity('أنطونيوس','انطونيوس')` رجع رقمًا (لا خطأ)
- [ ] الاتصال عبر TCP بكلمة سر نجح (`current_user = church_user`)
- [ ] `bun run db:migrate --name init_full_schema` نجح وأنشأ `prisma/migrations/1xxxx_init_full_schema/migration.sql`
- [ ] `psql -c "\dt"` يُظهر جداول الـ schema
- [ ] `backup.sh` أنتج ملفًا غير فارغ، والاسترجاع اختُبر مرة
- [ ] `git status` يُظهر `.env` و `docker/.env` غير مرفوعين

**التالي**: `P05-database-schema.md` — مراجعة الـ schema قبل أي seed.
