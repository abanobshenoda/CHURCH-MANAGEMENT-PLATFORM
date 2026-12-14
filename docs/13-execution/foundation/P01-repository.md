# P01 — إنشاء المستودع (Repository)

> **Superseded path note**: أوامر `cd` في هذا الملف قد تستخدم مسارًا قديمًا غير قائم. المسار المعتمد موجود في `docs/PROGRESS.md` وهو `D:/websites/CHURCH MANAGEMENT PLATFORM/main-app` حسب `DEC-039`. لا تنفّذ المسار البديل `D:/websites/church-management-platform`.

> **الهدف**: مستودع Git حقيقي محليًا + نسخة احتياطية على GitHub + الفرعان الدائمان.
> **واقع مهم**: `docs/00-overview/PROJECT_AUDIT.md` يقول "Git repository initialized" — **هذا غير صحيح على القرص**. لا يوجد `.git`. نبدأ من الصفر.
> **الزمن الواقعي**: 30 دقيقة.

---

## 1. التهيئة

```bash
cd "D:/websites/church-management-platform"

git init
git branch -M main
```

**تحقق**:

```bash
git status
```

**المتوقع**: قائمة بـ `Assets/`, `Church websites.docx`, `Stitch Designs/`, `docs/` كـ untracked.

---

## 2. `.gitignore` — قبل أول commit

أنشئ `.gitignore` في الجذر بمحتوى `docs/01-architecture/PROJECT_STRUCTURE.md` §9، مع إضافتين ضروريتين:

```gitignore
# Dependencies
node_modules/

# Build
dist/ build/ .next/ out/ *.tsbuildinfo
.turbo/

# Environment — لا ترفع أسرار أبدًا
.env
.env.local
.env.*.local

# IDE
.idea/
*.swp

# OS
.DS_Store
Thumbs.db

# Logs & coverage
logs/ *.log
coverage/ .nyc_output/

# Docker local overrides & data
docker-compose.override.yml
postgres_data/
redis_data/

# Prisma local
*.sqlite

# Certificates & keys
*.pem

# مرفوعات كبيرة لا يجب أن تكون في Git
Assets/**/*.psd
Stitch Designs/**/*.zip
```

> `Stitch Designs/SYNAXARION/Synaxarion - Daily Readings.zip` (331KB) — فكّه الآن وضع محتواه كمجلد، وأضف `*.zip` للتجاهل. الأرشيف داخل Git يجعل المستودع ثقيلًا ولا يمكن تعديله.

**تحقق أن `.gitignore` يعمل**:

```bash
mkdir -p node_modules && touch node_modules/x.js .env
git status
```

**المتوقع**: لا يظهر `node_modules` ولا `.env`. احذف الملفين التجريبيين.

---

## 3. أول commit

```bash
git add .
git commit -m "chore(repo): initialize documentation and stitch designs"
git log --oneline
```

**المتوقع**: commit واحد.

> هذا أول commit في مشروع كبير: اجعله للتوثيق والتصميمات فقط، لا تخلطه بأي كود.

---

## 4. الفرع الدائم الثاني

```bash
git switch -c develop
git switch main
```

**تحقق**:

```bash
git branch
```

**المتوقع**: `develop` و `main`.

المسؤوليات (من `docs/08-devops/BRANCH_STRATEGY.md`):

- `main` = ما يعمل ومنشور. لا يُكتب فيه إلا عبر PR من `develop` أو `hotfix/`.
- `develop` = تكامل التطوير. كل `feat/*` يُدمج فيه.

---

## 5. GitHub (مجاني، مستودع خاص)

```bash
# أنشئ المستودع من الموقع: github.com/new
#   Name: church-management-platform
#   Private: ✔
#   لا تُنشئ README ولا .gitignore ولا license — أنت عندك واحد
git remote add origin git@github.com:<username>/church-management-platform.git
git push -u origin main
git push -u origin develop
```

**تحقق**: افتح المستودع على GitHub → تري `docs/` و `Stitch Designs/`.

> **إن ظهر خطأ `Permission denied (publickey)`**: لم تُعد مفتاح SSH. البديل الأسهل:
>
> ```bash
> git remote set-url origin https://github.com/<username>/church-management-platform.git
> git push -u origin main
> ```
>
> GitHub يطلب **Personal Access Token** بدل كلمة السر (`Settings → Developer settings → Tokens`). هذا طبيعي وليس خطأ.

---

## 6. حماية الفرعين (من واجهة GitHub)

`Settings → Branches → Add branch protection rule`:

| الفرع     | القاعدة                                            |
| --------- | -------------------------------------------------- |
| `main`    | منع push مباشر · يتطلب PR · مراجعة واحدة على الأقل |
| `develop` | منع push مباشر · يتطلب PR                          |

> حتى لو كنت المطور الوحيد: هذه الحماية تمنع أكبر خطأ في مشروع كبير — الدمج المباشر الذي يضيع العمل.

---

## 7. ما لا يجب رفعه إلى Git

- ملف `.env` أو أي مفتاح JWT أو كلمة سر قاعدة بيانات
- `Church websites.docx` — يبقى محليًا كمرجع (ارفعه إن أردت أرشفة، لكنه مصدر قابل للتغيير)
- `postgres_data/` و `redis_data/` — بيانات الحاويات

---

## بوابة إنهاء P01

- [x] `git log --oneline` يُظهر commit حقيقي
- [x] الفرعان `main` و `develop` موجودان
- [x] المستودع على GitHub ومحتواه ظاهر
- [x] branch protection مفعّل على الفرعين
- [x] `.gitignore` يمنع `node_modules` و `.env` فعليًا (تم الاختبار)

**التالي**: `P02-monorepo.md`
