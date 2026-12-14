# P04 — قاعدة بيانات التطوير + Redis

> **الهدف**: بيئة قاعدة بيانات تعمل على جهازك وتقبل `bun run db:migrate` بلا أخطاء مصادقة.
> **المرجع**: `docs/08-devops/LOCAL_POSTGRES_SETUP.md` · `docs/08-devops/DOCKER_GUIDE.md` · `docs/08-devops/ENVIRONMENT_VARIABLES.md`
> **القرار المتخذ**: `DEC-024` — قاعدة بيانات التطوير = **PostgreSQL 18 المثبّت على الجهاز**. حاويات لـ Redis فقط. حاوية PostgreSQL للاختبارات فقط (`DEC-026`). النسخ موحّد على 18 (`DEC-025`).
> **الزمن الواقعي**: ساعة ونصف (أغلبها خطوة واحدة لإنشاء الدور والقاعدة والامتدادات).

---

## 0. ما الذي تغيّر عن الخطة الأصلية

الخطة الأصلية كانت: حاوية `postgres` على `5432`. عند التنفيذ الفعلي تبيّن أن `C:\Program Files\PostgreSQL\18` مثبّت على الجهاز وعملية `postgres` تستولي على `5432` على `0.0.0.0` و `::`، فتحاول حاوية Docker نشر المنفذ نفسه يفشل، وكل اتصال بـ `localhost:5432` يذهب إلى الخادم المحلي الذي لا يعرف `church_user`. التفاصيل والتشخيص الكامل في `DEC-024`.

**الدرس**: `P04` كان يتوقّع هذا الخطأ في جدول أخطائه (`port is already allocated: 5432 → Postgres مثبّت محليًا`)، لكنه اقترح مقاومته. القرار الآن هو العمل معه: التطوير على المحلي، والحاوية للاختبارات.

| | للتطوير | للاختبارات |
|---|---|---|
| مكان PostgreSQL | PostgreSQL 18 محلي على الجهاز | حاوية `postgres:18-alpine` |
| المنفذ | `5432` | `127.0.0.1:5433` |
| مكان البيانات | `C:\Program Files\PostgreSQL\18\data` | `tmpfs` — تختفي |
| ملف مرجعي | `LOCAL_POSTGRES_SETUP.md` | `docker/docker-compose.test.yml` |
| Redis | حاوية `redis:7-alpine` على `127.0.0.1:6379` | — |

---

## 1. `.env` الجذر (بلا تغيير)

`main-app/.env` كما هو، والقيم كلها صحيحة:

```bash
# Database
POSTGRES_USER=church_user
POSTGRES_PASSWORD=<كلمة سر محلية>
POSTGRES_DB=church_db
DATABASE_URL=postgresql://church_user:<PASSWORD>@localhost:5432/church_db?schema=public

# Redis
REDIS_URL=redis://localhost:6379

# App
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3001
API_PORT=3001

# JWT (لن يُستخدم قبل ميزة authentication)
JWT_SECRET=<32 حرفًا على الأقل — غيّره>
JWT_REFRESH_SECRET=<32 حرفًا على الأقل — غيّره>
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY_LONG=30d
JWT_REFRESH_EXPIRY_SHORT=1d
```

**توليد سر عشوائي**:

```bash
bun -e "console.log(crypto.randomBytes(32).toString('hex'))"
```

> `.env` **لا يُرفع أبدًا** إلى Git. `.env.example` يُرفع بدون قيم حقيقية. (تحقّق: `git check-ignore -v .env`)

**لا** تنشئ `.env` داخل `main-app/docker/`. أُنشئ أثناء تشخيص المشكلة لأن `docker compose` يقرأ `.env` من مجلد ملف الـ compose لا من جذر المستودع. بعد إزالة حاوية postgres لم يعد له وظيفة — احذفه لتجنّب خلط المصدرين. (`.gitignore` يغطّيه: السطر `.env` يسري على كل المستويات.)

---

## 2. تشغيل Redis فقط

```bash
cd "D:/websites/CHURCH MANAGEMENT PLATFORM/main-app/docker"
docker compose up -d
docker compose ps
```

**المتوقع**: `church_redis` بحالة `healthy` — خدمة واحدة فقط.

```bash
docker compose exec redis redis-cli ping
```

**المتوقع**: `PONG`

> `restart: unless-stopped` يجعل الحاوية تعود بعد إعادة تشغيل الجهاز — مهم لأنك ستعمل يوميًا.

**لماذا Redis حاوية وليس محليًا؟** مطلوب لـ BullMQ (طوابير المهام، التنبيهات، Jobs الخلفية). لا يوجد Redis مثبّت على جهازك ينافس المنفذ `6379`، فالحاوية هنا آمنة وأسهل. المنفذ مقيّد `127.0.0.1` حتى لا يصل إليه أي جهاز على الشبكة المحلية.

---

## 3. إعداد PostgreSQL المحلي (الخطوة الأساسية)

**كل التفاصيل في `docs/08-devops/LOCAL_POSTGRES_SETUP.md` §§2–6.** الخلاصة في ثلاثة أوامر، كل واحد منه مرة واحدة فقط:

```bash
# 1) إنشاء الدور بكلمة سر مطابقة لـ .env
"/c/Program Files/PostgreSQL/18/bin/psql.exe" -U postgres -h 127.0.0.1 \
  -c "CREATE ROLE church_user WITH LOGIN PASSWORD 'كلمة_سر_.env';"

# 2) إنشاء القاعدة بمِلكية الدور
"/c/Program Files/PostgreSQL/18/bin/psql.exe" -U postgres -h 127.0.0.1 \
  -c "CREATE DATABASE church_db OWNER church_user;"

# 3) تثبيت الامتدادات داخل church_db (بحث السينكسار — DEC-010)
"/c/Program Files/PostgreSQL/18/bin/psql.exe" -U church_user -h 127.0.0.1 -d church_db \
  -c "CREATE EXTENSION IF NOT EXISTS pg_trgm; CREATE EXTENSION IF NOT EXISTS \"uuid-ossp\";"
```

> `pg_trgm` ضروري لبحث السينكسار بدون مكتبة خارجية. ثبّته الآن لأنه صعب الإضافة بعد وجود بيانات ضخمة — والآن القاعدة فارغة تمامًا.

**لماذا يدويًا؟** داخل حاوية Docker كانت الامتدادات تُثبَّت تلقائيًا من `docker/postgres/init/01-extensions.sql` عند التهيئة الأولى. PostgreSQL المحلي لا يملك هذه الآلية. الملف بقي موجودًا ويُستخدم الآن يدويًا، ويُعاد استخدامه آليًا في حاوية الاختبارات.

**التحقق قبل الـ migration** (مطابق لطريق Prisma تمامًا):

```bash
PGPASSWORD='كلمة_سر_.env' "/c/Program Files/PostgreSQL/18/bin/psql.exe" \
  -U church_user -h 127.0.0.1 -p 5432 -d church_db \
  -c "SELECT current_user, current_database(), version();"
```

**المتوقع**: `church_user | church_db | PostgreSQL 18.x`

---

## 4. الأوامر اليومية

| الأمر | ماذا يفعل |
|---|---|
| `docker compose up -d` (من `main-app/docker`) | يشغّل Redis بالخلفية |
| `docker compose ps` | يعرض حالة Redis |
| `docker compose logs -f redis` | يقرأ اللوج حيًّا |
| `docker compose down` | يوقف الحاويات (**الـ volume يبقى** — بيانات Redis آمنة) |
| `docker compose restart redis` | إعادة تشغيل خدمة واحدة |
| `bun run db:studio` | Prisma Studio لعرض البيانات |
| `psql -U church_user -d church_db` (من `Program Files\PostgreSQL\18\bin`) | مفتاح SQL تفاعلي |

> `docker compose down -v` **لم يعد** طريقًا لإعادة تهيئة قاعدة التطوير — قاعدة التطوير لم تعد حاوية. لإعادة تهيئة محلية: `bun run db:reset` (⚠️ يمسح بيانات `church_db`) أو حذف يدوي بعد نسخ احتياطي مؤكَّد.

---

## 5. اتصال خارجي

من جهازك مباشرة عبر `psql` أو Database Client في VS Code:

```
Host: localhost   Port: 5432   User: church_user   DB: church_db
```

وهو الآن يشير فعليًا إلى PostgreSQL 18 المحلي. إن أردت إزالة أي غموض بين `::1` و `127.0.0.1`، اكتب `127.0.0.1` صراحةً — سلوك مطابق، وأقل التباسًا على Windows.

---

## 6. backup مبكر

`docker/postgres/backup/backup.sh` **محدَّث** ليعمل على PostgreSQL المحلي عبر `pg_dump.exe` (النسخة القديمة كانت `docker compose exec` ولم تعد صحيحة).

```bash
cd "D:/websites/CHURCH MANAGEMENT PLATFORM/main-app"
bash docker/postgres/backup/backup.sh
```

**التحقق أن الناتج حقيقي**:

```bash
tail -5 docker/postgres/backup/dump/church_*.sql
```

**المتوقع**: `-- PostgreSQL database dump complete`.

> **لماذا كان الناتج فارغًا من قبل؟** `docker compose exec` داخل الحاوية يصل إلى PostgreSQL عبر مقبس محلي بوضع `trust` أي بلا كلمة سر، فلم يكن نجاحه دليلًا على صحة كلمة السر. النسخة الجديدة تضيف فحصًا إلزاميًا: ملف فارغ = فشل صريح مع خروج بكود خطأ، بدل صمت خطير.

**الاسترجاع**: انظر `LOCAL_POSTGRES_SETUP.md §8`. استرجاع غير مُختبَر ليس نسخًا احتياطيًا — اختبره الآن قبل وجود أي بيانات حقيقية.

---

## 7. commit

```bash
git status
git add docker .env.example
git commit -m "chore(db): use local postgres 18 for development, containers for redis and tests"
git push origin develop
```

> `git status` يجب أل يُظهر `.env` ولا `docker/.env`. إن ظهر أحدهما فلا ترفعه — راجع `.gitignore`.

---

## أخطاء متوقعة

| الخطأ | السبب | الحل |
|---|---|---|
| `P1000: Authentication failed ... church_user` | `5432` owned by الخادم المحلي، والدور غير موجود فيه | `LOCAL_POSTGRES_SETUP.md §3` — أنشئ الدور |
| `FATAL: role "church_user" does not exist` | الدور لم يُنشأ، أو أُنشئ في خادم آخر | `\du` على `127.0.0.1:5432` |
| `FATAL: password authentication failed` | كلمة سر في `.env` ≠ كلمة سر الدور | `ALTER ROLE church_user WITH PASSWORD '...';` |
| `no pg_hba.conf entry for host "127.0.0.1"` | سطر مفقود أو الخدمة لم تُعد تشغيلها | `LOCAL_POSTGRES_SETUP.md §6` |
| `port is already allocated: 5432` | لم يعد متوقعًا — لا حاوية postgres في ملف التطوير | إن ظهر، فحاوية قديمة ما زالت شغّالة: `docker rm -f church_postgres` |
| `must be superuser to create extensions` | متصل بقاعدة يملكها `postgres` | ثبّت الامتدادات `-U church_user -d church_db` |
| الحاوية لا تعمل بعد إغلاق الجهاز | Docker Desktop لم يبدأ | شغّل Docker Desktop أولًا |

---

## تنظيف بقايا الأحجام

`docker volume ls` يُظهر أحجام مشاريع سابقة (`church-system-portal_postgres_data`, `controller_postgres_data`, `deacons-church-portal_postgres_data`) وحجم `docker_postgres_data` الذي لم يعد له وظيفة. لا تُحذف تلقائيًا — انظر `LOCAL_POSTGRES_SETUP.md §9`. اترك الأحجام الثلاثة القديمة لجلسة تنظيف مقصودة بعد التأكد من محتواها.

---

## بوابة إنهاء P04

- [x] ~~`docker compose ps` يُظهر الخدمتين `healthy`~~ → **`church_redis` فقط** بحالة `healthy`
- [x] `redis-cli ping` = `PONG`
- [ ] `Get-Service` يُظهر `postgresql-x64-18` بحالة `Running`
- [ ] `church_user` و `church_db` موجودان في PostgreSQL 18 المحلي (المالك = `church_user`)
- [ ] `pg_trgm` مثبّت داخل `church_db` ويعمل (`SELECT similarity(...)`)
- [ ] اتصال TCP بكلمة سر نجح: `current_user = church_user`
- [ ] `backup.sh` أنتج ملفًا غير فارغ والاسترجاع اختُبر مرة
- [ ] `.env.example` مرفوع، `.env` غير مرفوع (`git status` يؤكد)

**ملاحظة على البوابة**: شرط «`SELECT version()` من داخل الحاوية» أُزيل — لم تعد هناك حاوية تطوير. المقابل هو شرط الاتصال TCP المحلي أعلاه، وهو الأقوى لأنه يختبر نفس طريق Prisma.

**التالي**: `P05-database-schema.md`
