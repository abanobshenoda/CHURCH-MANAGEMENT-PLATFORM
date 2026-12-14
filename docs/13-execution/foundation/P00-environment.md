# P00 — تجهيز بيئة التطوير

> **الهدف**: كل الأدوات مثبتة ومُتحقَّق منها قبل كتابة أي سطر.
> **الزمن الواقعي**: يوم واحد.
> **نظام التشغيل**: Windows 11.

---

## 0. قبل أي شيء — احسم اسم المجلد

المجلد الحالي: `D:\websites\CHURCH MANAGEMENT PLATFORM`

**المشكلة**: المسافات في مسار المشروع تسبب مشاكل فعلية مع:

- Next.js على Windows (بعض الأدوات لا تقتبس المسار)
- Turborepo و Bun workspaces
- Docker volume mounts
- PostgreSQL init scripts

**التوصية**: أعد التسمية إلى `D:\websites\church-management-platform` قبل `git init`.

```powershell
# أغلق أي محرر مفتوح على المجلد أولاً
cd D:\websites
Rename-Item "CHURCH MANAGEMENT PLATFORM" "church-management-platform"
```

> التوثيق الداخلي يبقى كما هو. لا يوجد كود بعد، لذلك إعادة التسمية الآن مجانية تمامًا — بعدها تتطلب تعديل مسارات.
> **سجّل القرار في `docs/12-project-management/PROJECT_DECISIONS.md` (DEC-001).**

---

## 1. Git

```powershell
git --version
```

**النتيجة المتوقعة**: `git version 2.4x.windows.1`

إن لم يوجد: حمّل Git for Windows من `https://git-scm.com/download/win` وثبّته بالخيارات الافتراضية.

**تحقق إضافي**:

```powershell
git config --global user.name  "اسمك"
git config --global user.email "بريدك@example.com"
git config --global init.defaultBranch main
git config --global core.autocrlf true   # Windows: ضروري لتفادي مشاكل \r\n في ملفات .sh الخاصة بـ Docker
```

> **خطأ شائع**: إذا نسيت `core.autocrlf true`، سكربتات `backup.sh` الخاصة بـ Docker تفشل داخل الحاوية برسالة `bad interpreter: /bin/bash^M`.

---

## 2. Bun

```powershell
# تثبيت
irm https://bun.sh/install.ps1 | iex

# إغلاق PowerShell وفتحه من جديد، ثم
bun --version
```

**النتيجة المتوقعة**: رقم إصدار 1.1 أو أعلى.

**تحقق أنه المُدير المستخدم فعليًا**:

```powershell
bun pm ls
```

> **خطأ شائع**: `npm` يبقى موجودًا وقد تختلط الأوامر. كل أوامر هذا المشروع `bun …` أو `bunx …`. لا تستخدم `npm install` أبدًا داخل هذا المشروع — يخلق `package-lock.json` بجانب `bun.lock` وتظهر نسخة مكررة من React.

---

## 3. Docker Desktop

حمّله من `https://www.docker.com/products/docker-desktop/` وثبّته مع **WSL 2** (الخيار الافتراضي).

```powershell
docker --version
docker compose version
docker run --rm hello-world
```

**النتيجة المتوقعة**: `Hello from Docker!`

**تحقق أن WSL يعمل**:

```powershell
wsl --list --verbose
```

> **خطأ شائع**: Docker يعمل لكن `docker compose up` يفشل بـ `error during connect`. السبب: Docker Desktop مغلق. تأكد أن أيقونته في System Tray خضراء قبل أي أمر.

---

## 4. VS Code + الامتدادات

أنشئ المجلد لاحقًا في P03 عبر `.vscode/extensions.json` — VS Code سيقترحها تلقائيًا. حاليًا ثبّت يدويًا:

| الامتداد                            | الغرض                              |
| ----------------------------------- | ---------------------------------- |
| ESLint                              | أخطاء الكود أثناء الكتابة          |
| Prettier                            | تنسيق تلقائي عند الحفظ             |
| Prisma                              | ألوان + إكمال داخل `schema.prisma` |
| Tailwind CSS IntelliSense           | إكمال أصناف Tailwind v4            |
| Database Client (cweijan)           | استعراض Postgres بدون سطر أوامر    |
| Arabic support / Code Spell Checker | تهجئة comments                     |
| GitLens                             | من عدّل ماذا ومتى                  |
| Docker                              | إدارة الحاويات من داخل المحرر      |

```powershell
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension Prisma.prisma
code --install-extension bradlc.vscode-tailwindcss
code --install-extension cweijan.vscode-postgresql-client2
code --install-extension ms-azuretools.vscode-docker
code --install-extension eamodio.gitlens
```

**VS Code settings مهمة مسبقًا** (ستُكتب رسميًا في P03):

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "files.eol": "\n",
  "editor.tabSize": 2,
  "typescript.tsdk": "node_modules/typescript/lib"
}
```

> `"files.eol": "\n"` ضروري: ملفات `.sh` و`Dockerfile` يجب أن تُحفظ بـ LF لا CRLF.

---

## 5. أدوات مساندة

```powershell
# Node موجود مع Docker لكن Bun يكفي. تأكد فقط:
node --version    # 20+ مفضّل لأدوات تطلب Node
```

---

## بوابة إنهاء P00

- [x] `bun --version` يعمل
- [x] `docker compose version` يعمل
- [x] `docker run --rm hello-world` نجح
- [x] `git --version` يعمل و `git config user.name` مضبوط
- [x] اسم المجلد محسوم (بمسافات أو بدون) ومسجَّل كقرار
- [x] VS Code مفتوح على المجلد والامتدادات مثبتة

**التالي**: `P01-repository.md`
