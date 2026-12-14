# Package Installation Guide - دليل تثبيت الحزم

> **المرحلة**: Phase 07 - Packages & Installation
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: PACKAGE_LIST.md، SYSTEM_ARCHITECTURE.md
> **Package Manager**: **Bun** ( حصرياً )
>
> ⚠️ **تحديث 2026-12-03 (`DEC-024`)**: أوامر `docker compose up -d postgres` و `docker compose exec postgres ...` في هذا الملف لم تعد تنطبق على بيئة التطوير — حاوية PostgreSQL أُزيلت من `main-app/docker/docker-compose.yml` (Redis فقط). قاعدة التطوير = PostgreSQL 18 محلي، وإعدادها في `docs/08-devops/LOCAL_POSTGRES_SETUP.md`. هذه الأوامر صحيحة للإنتاج والاختبارات فقط.

---

## 1. Overview - نظرة عامة

هذا الدليل يغطي عملية تثبيت جميع الحزم المطلوبة لمشروع **Church Management Platform** باستخدام **Bun** ك Package Manager و Runtime حصرياً.

### 1.1 Why Bun? - لماذا Bun؟

| الميزة | الفائدة |
|---------|---------|
| **Speed** | أسرع 3-10x من npm/yarn/pnpm |
| **Built-in Tools** | Bundler، Transpiler، Test Runner، Package Manager في أداة واحدة |
| **Native TypeScript** | لا حاجة لـ ts-node أو tsc منفصل |
| **Workspaces** | دعم أصلي للمونوريبو |
| **Node.js Compatible** | يدعم package.json و node_modules القياسية |
| **Hot Reload** | Fast Refresh أصلي للتطوير |

---

## 2. Prerequisites - المتطلبات المسبقة

### 2.1 System Requirements

| المكون | الحد الأدنى | الموصى به |
|---------|------------|-----------|
| **OS** | Windows 10+، macOS 12+، Linux (Ubuntu 20.04+) | أحدث الإصدارات |
| **RAM** | 8 GB | 16+ GB |
| **Disk** | 10 GB free | 20+ GB free (للـ node_modules، Docker، DB) |
| **CPU** | 4 cores | 8+ cores |

### 2.2 Required Software

| البرنامج | الإصدار | أمر التحقق |
|----------|---------|------------|
| **Bun** | >= 1.1.0 | `bun --version` |
| **Git** | >= 2.40 | `git --version` |
| **Docker** | >= 24.0 | `docker --version` |
| **Docker Compose** | >= 2.20 | `docker compose version` |
| **VS Code** | Latest | `code --version` |

### 2.3 Optional (لكن موصى به)

| الأداة | الغرض |
|--------|-------|
| **PostgreSQL Client** | `psql` للـ Database Management |
| **Redis CLI** | `redis-cli` للـ Cache Debugging |
| **TablePlus / DBeaver** | GUI للـ Database |
| **Postman / Insomnia** | API Testing |

---

## 3. Bun Installation - تثبيت Bun

### 3.1 Linux / macOS / WSL2

```bash
# الطريقة الرسمية (موصى بها)
curl -fsSL https://bun.sh/install | bash

# أو باستخدام Homebrew (macOS/Linux)
brew install oven-sh/bun/bun

# أو باستخدام npm (إذا مثبت مسبقاً)
npm install -g bun
```

### 3.2 Windows

```powershell
# PowerShell (Run as Administrator)
irm bun.sh/install.ps1 | iex

# أو باستخدام Scoop
scoop install bun

# أو باستخدام Chocolatey
choco install bun
```

### 3.3 Verify Installation - التحقق من التثبيت

```bash
# تحقق من الإصدار
bun --version
# يجب أن يكون >= 1.1.0

# تحقق من المسار
which bun  # Linux/macOS
where bun  # Windows

# اختبار سريع
bun -e "console.log('Bun works!')"
```

### 3.4 Update Bun - تحديث Bun

```bash
# تحديث لأحدث إصدار
bun upgrade

# تحديث لإصدار محدد
bun upgrade --stable  # أحدث مستقر
bun upgrade --canary  # أحدث تجريبي
```

---

## 4. Project Setup - إعداد المشروع

### 4.1 Clone Repository

```bash
# استنساخ المستودع
git clone https://github.com/your-org/church-management-platform.git
cd church-management-platform

# تحقق من البرانش
git branch -a
git checkout main
```

### 4.2 Verify Project Structure

```bash
# عرض هيكل المشروع
ls -la
# يجب أن ترى:
# ├── apps/
# │   ├── controller/
# │   ├── deacons-website/
# │   ├── liturgy-presentation/
# │   └── synaxarion-website/
# ├── packages/
# │   ├── ui-components/
# │   ├── liturgical-theming/
# │   ├── api-client/
# │   ├── utilities/
# │   └── api-types/
# ├── backend/
# │   └── nestjs-api/
# ├── turbo.json
# ├── package.json
# ├── tsconfig.base.json
# ├── .eslintrc.js
# ├── .prettierrc
# └── bun.lockb
```

---

## 5. Dependencies Installation - تثبيت التبعيات

### 5.1 Install All Dependencies (أول مرة)

```bash
# تثبيت جميع التبعيات لجميع الـ Workspaces
bun install

# هذا الأمر:
# 1. يقرأ package.json في الجذر
# 2. يثبت جميع التبعيات في node_modules.shared
# 2. ينشئ symlinks لكل workspace
# 3. ينشئ bun.lockb
```

**Expected Output:**
```bash
$ bun install
bun install v1.1.0 (abc1234)
Resolving packages...
✓ Resolved 482 packages in 2.3s
Installing packages...
✓ Installed 482 packages in 4.1s
✓ Linked 12 workspaces
elapsed 6.5s
```

### 5.2 Verify Installation

```bash
# تحقق من عدد الحزم المثبتة
bun pm ls --depth=0

# تحقق من workspaces
bun pm ls --workspaces

# تحقق من bun.lockb
ls -la bun.lockb
```

### 5.3 Install for Specific Workspace Only

```bash
# تثبيت لتطبيق محدد فقط
bun install --cwd apps/controller

# تثبيت للـ Backend فقط
bun install --cwd backend/nestjs-api

# تثبيت لحزمة مشتركة
bun install --cwd packages/ui-components
```

---

## 6. Database Setup - إعداد قاعدة البيانات

### 6.1 Start PostgreSQL & Redis (via Docker)

```bash
# تشغيل الحاويات
docker compose up -d postgres redis

# التحقق من الحالة
docker compose ps
# يجب أن ترى: postgres (healthy)، redis (healthy)

# تحقق من اللوجز
docker compose logs -f postgres
docker compose logs -f redis
```

### 6.2 Verify Database Connection

```bash
# اختبار الاتصال
docker compose exec postgres pg_isready -U church_user -d church_db

# أو باستخدام psql
docker compose exec postgres psql -U church_user -d church_db -c "SELECT version();"
```

### 6.3 Generate Prisma Client

```bash
# توليد Prisma Client (مطلوب بعد أي تغيير في schema)
bun run db:generate

# أو مباشرة
bunx prisma generate
```

**Expected Output:**
```bash
$ bun run db:generate
Environment variables loaded from .env
Prisma schema loaded from prisma/schema.prisma
Generating Prisma Client...
✓ Generated Prisma Client (5.14.0) to ./node_modules/@prisma/client in 1.2s
```

### 6.3 Push Database Schema (Development)

```bash
# مزامنة Schema مع قاعدة البيانات (بدون Migration Files)
bun run db:push

# أو مباشرة
bunx prisma db push
```

**Expected Output:**
```bash
$ bun run db:push
Environment variables loaded from .env
Prisma schema loaded from prisma/schema.prisma
Datasource "db": PostgreSQL database "church_db", schema "public" at "localhost:5432"
...
🚀  Your database is now in sync with your schema. Done in 2.4s
```

### 6.4 Run Migrations (Staging/Production)

```bash
# تطبيق الـ Migrations المسجلة
bun run db:migrate

# أو مباشرة
bunx prisma migrate deploy
```

### 6.5 Seed Database

```bash
# تعبئة البيانات الأولية
bun run db:seed

# أو مباشرة
bunx prisma db seed
```

**Expected Output:**
```bash
$ bun run db:seed
🌱 Starting database seed...
✅ Church seeded: كنيسة مار مرقس
✅ Roles & Permissions seeded
✅ Calendar Types seeded
✅ Academic Year & Periods seeded
✅ Subjects & Grade Scale seeded
✅ Liturgical Seasons seeded
✅ Feasts & Fasts seeded
✅ Coptic Calendar mapping seeded
✅ Default Settings seeded
✅ Demo Data seeded (Development only)
🎉 Seed completed successfully!
```

### 6.6 Open Prisma Studio (Optional)

```bash
# فتح واجهة Prisma Studio لإدارة البيانات
bun run db:studio

# يفتح على: http://localhost:5555
```

---

## 7. Environment Variables - متغيرات البيئة

### 7.1 Create .env Files

```bash
# نسخ ملف المثال
cp .env.example .env
cp apps/controller/.env.example apps/controller/.env
cp apps/deacons-website/.env.example apps/deacons-website/.env
cp apps/liturgy-presentation/.env.example apps/liturgy-presentation/.env
cp apps/synaxarion-website/.env.example apps/synaxarion-website/.env
cp backend/nestjs-api/.env.example backend/nestjs-api/.env
```

### 7.2 Required Environment Variables

```bash
# .env (Root)
NODE_ENV=development
DATABASE_URL="postgresql://church_user:secure_password@localhost:5432/church_db?schema=public"
POSTGRES_USER=church_user
POSTGRES_PASSWORD=secure_password
POSTGRES_DB=church_db

REDIS_URL="redis://localhost:6379"

JWT_SECRET="your-super-secret-jwt-key-min-32-chars"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-min-32-chars"
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY_LONG=30d
JWT_REFRESH_EXPIRY_SHORT=1d

# JWT Secret Generation (Run once)
# bun -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 7.3 Generate Secure Secrets

```bash
# Generate JWT Secrets
bun -e "console.log('JWT_SECRET=' + require('crypto').randomBytes(32).toString('hex'))"
bun -e "console.log('JWT_REFRESH_SECRET=' + require('crypto').randomBytes(32).toString('hex'))"

# أو باستخدام OpenSSL
openssl rand -hex 32
```

---

## 8. Development Servers - تشغيل خوادم التطوير

### 8.1 Start All Services (Recommended)

```bash
# تشغيل جميع الخدمات (Frontend + Backend + Database)
bun run dev

# هذا يشغل:
# - Turbo: ينظم الـ Tasks
# - Backend: NestJS على Port 3001
# - Controller: Next.js على Port 3000
# - Deacons: Next.js على Port 3002
# - Liturgy: Next.js على Port 3003
# - Synaxarion: Next.js على Port 3004
```

**Expected Output:**
```bash
$ bun run dev
TURBO  v2.0.0  Running tasks in 6 workspaces

[backend]    > nestjs-api@1.0.0 start:dev
[backend]    [Nest] 12345  -  Starting NestJS application...
[backend]    [Nest] 12345  -  Application is running on: http://localhost:3001

[controller] > controller@1.0.0 dev
[controller] ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
[controller] █  Next.js 14.2.0  █
[controller] █  Local:  http://localhost:3000  █
[controller] ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀

[deacons]    > deacons-website@1.0.0 dev
[deacons]    ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
[deacons]    █  Next.js 14.2.0  █
[deacons]    █  Local:  http://localhost:3002  █
[deacons]    ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀

[liturgy]    > liturgy-presentation@1.0.0 dev
[liturgy]    ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
[liturgy]    █  Next.js 14.2.0  █
[liturgy]    █  Local:  http://localhost:3003  █
[liturgy]    ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀

[synaxarion] > synaxarion-website@1.0.0 dev
[synaxarion] ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
[synaxarion] █  Next.js 14.2.0  █
[synaxarion] █  Local:  http://localhost:3004  █
[synaxarion] ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀
```

### 8.2 Start Individual Services

```bash
# Backend فقط
bun run dev --filter=backend/nestjs-api

# تطبيق محدد فقط
bun run dev --filter=apps/controller
bun run dev --filter=apps/deacons-website
bun run dev --filter=apps/liturgy-presentation
bun run dev --filter=apps/synaxarion-website

# Package مشترك فقط
bun run dev --filter=@church/ui-components
```

### 8.3 Access URLs

| التطبيق | URL | الوصف |
|----------|-----|--------|
| **Controller** | http://localhost:3000 | School Management |
| **Deacons Website** | http://localhost:3002 | Public CMS |
| **Liturgy Presentation** | http://localhost:3003 | Church Displays |
| **Synaxarion Website** | http://localhost:3004 | Daily Readings |
| **Backend API** | http://localhost:3001 | NestJS REST API |
| **API Docs (Swagger)** | http://localhost:3001/api/docs | API Documentation |
| **Prisma Studio** | http://localhost:5555 | Database GUI |

---

## 9. Build & Production - البناء والإنتاج

### 9.1 Build All Applications

```bash
# بناء جميع التطبيقات للإنتاج
bun run build

# هذا ينفذ:
# - TypeScript Compilation
# - Next.js Build (Static + Server)
# - NestJS Build
# - Shared Packages Build
# - Type Generation
```

**Expected Time:** 2-5 دقائق حسب الجهاز

### 9.3 Build Specific Application

```bash
# بناء تطبيق محدد
bun run build --filter=apps/controller
bun run build --filter=backend/nestjs-api

# بناء حزمة مشتركة
bun run build --filter=@church/ui-components
```

### 9.4 Production Deployment Commands

```bash
# Build للـ Docker Production
docker compose -f docker-compose.yml -f docker-compose.prod.yml build

# Push Images
docker compose push

# Deploy
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

---

## 10. Testing - الاختبارات

### 10.1 Run All Tests

```bash
# تشغيل جميع الاختبارات
bun run test

# مع Coverage
bun run test --coverage
```

### 10.2 Test Specific Workspace

```bash
# اختبار تطبيق محدد
bun run test --filter=apps/controller
bun run test --filter=backend/nestjs-api
bun run test --filter=@church/ui-components

# Test في Watch Mode
bun run test --filter=apps/controller --watch
```

### 10.3 E2E Tests

```bash
# Backend E2E
bun run test:e2e --filter=backend/nestjs-api

# Frontend E2E (Playwright)
bun run test:e2e --filter=apps/controller
```

---

## 11. Linting & Formatting - التنسيق والفحص

### 11.1 Lint All

```bash
# فحص جميع الكود
bun run lint

# إصلاح تلقائي
bun run lint -- --fix
```

### 11.2 Format Code

```bash
# تنسيق جميع الملفات
bun run format

# Check فقط (بدون تعديل)
bun run format --check
```

### 10.3 Type Checking

```bash
# فحص الأنواع لجميع الـ Workspaces
bun run typecheck

# لتطبيق محدد
bun run typecheck --filter=apps/controller
```

---

## 12. Database Operations - عمليات قاعدة البيانات

### 12.1 Common Commands

```bash
# Generate Prisma Client
bun run db:generate

# Push Schema (Dev)
bun run db:push

# Run Migrations
bun run db:migrate

# Create Migration
bunx prisma migrate dev --name "add_new_feature"

# Reset Database (Dev Only!)
bun run db:reset

# Seed
bun run db:seed

# Studio
bun run db:studio
```

### 12.2 Migration Workflow

```bash
# 1. تعديل schema.prisma
# 2. إنشاء Migration
bunx prisma migrate dev --name "descriptive_name"

# 3. مراجعة الملف المولد في prisma/migrations/
# 4. Commit التغييرات
git add .
git commit -m "feat(db): add new feature migration"

# 5. Deploy إلى Staging/Prod
bunx prisma migrate deploy
```

---

## 13. Common Issues & Troubleshooting - المشاكل الشائعة

### 13.1 Bun Issues

| المشكلة | الحل |
|---------|-------|
| `bun: command not found` | أعد تشغيل Terminal، أو أضف Bun للـ PATH |
| `bun install` fails | احذف `node_modules` و `bun.lockb` ثم `bun install` |
| Version mismatch | `bun upgrade` |
| Native module errors | تأكد من تثبيت System Dependencies (Section 2.3) |

### 13.2 Database Issues

| المشكلة | الحل |
|---------|-------|
| `Connection refused` | تأكد من تشغيل Docker: `docker compose up -d` |
| `Authentication failed` | تحقق من `POSTGRES_PASSWORD` في `.env` |
| `Database does not exist` | شغل `bun run db:push` أو `db:migrate` |
| `Migration failed` | تحقق من `prisma/migrations/`، أصلح يدوياً إذا لزم |

### 13.3 Port Conflicts

| البورت | الخدمة | الحل إذا مشغول |
|------|-------|----------------|
| 3000 | Controller | `lsof -ti:3000 | xargs kill -9` |
| 3001 | Backend | `lsof -ti:3001 | xargs kill -9` |
| 3002 | Deacons | `lsof -ti:3002 | xargs kill -9` |
| 3003 | Liturgy | `lsof -ti:3003 | xargs kill -9` |
| 3004 | Synaxarion | `lsof -ti:3004 | xargs kill -9` |
| 5432 | PostgreSQL | غير البورت في `docker-compose.yml` |
| 6379 | Redis | غير البورت في `docker-compose.yml` |

### 13.4 TypeScript/Build Errors

| الخطأ | الحل |
|-------|-------|
| `Cannot find module` | `bun install` ثم `bun run generate:types` |
| `Type error` | أصلح الكود، أو أضف `@ts-ignore` مؤقتاً |
| `Build failed` | `bun run clean` ثم `bun install` ثم `bun run build` |

---

## 14. Useful Aliases & Shortcuts

أضف إلى `~/.bashrc` أو `~/.zshrc` أو PowerShell Profile:

```bash
# Bun Aliases
alias bi="bun install"
alias bu="bun upgrade"
alias br="bun run"
alias bd="bun run dev"
alias bb="bun run build"
alias bt="bun run test"
alias bl="bun run lint"
alias bf="bun run format"
alias bc="bun run typecheck"
alias bdb="bun run db:push"
alias bdm="bun run db:migrate"
alias bds="bun run db:seed"
alias bdst="bun run db:studio"

# Git Aliases
alias gs="git status"
alias ga="git add"
alias gc="git commit -m"
alias gp="git push"
alias gl="git pull"
alias gco="git checkout"
alias gcb="git checkout -b"

# Docker Aliases
alias dcu="docker compose up -d"
alias dcd="docker compose down"
alias dcl="docker compose logs -f"
alias dcp="docker compose ps"

# Project Navigation
alias cdc="cd ~/projects/church-management-platform"
alias cda="cd ~/projects/church-management-platform/apps/controller"
alias cdb="cd ~/projects/church-management-platform/backend/nestjs-api"
```

---

## 15. Verification Checklist - قائمة التحقق

بعد الانتهاء من التثبيت، تأكد من:

- [ ] `bun --version` >= 1.1.0
- [ ] `bun install` يكتمل بدون أخطاء
- [ ] `docker compose up -d` يعمل و `postgres` و `redis` healthy
- [ ] `bun run db:generate` يكتمل
- [ ] `bun run db:push` يكتمل
- [ ] `bun run db:seed` يكتمل
- [ ] `bun run dev` يشغل جميع الخدمات
- [ ] جميع URLs تعمل (3000-3004، 3001، 5555)
- [ ] `bun run test` يمر
- [ ] `bun run lint` يمر
- [ ] `bun run typecheck` يمر
- [ ] `bun run build` يكتمل بنجاح

---

## 16. Next Steps - الخطوات التالية

بعد اكتمال التثبيت بنجاح:

1. **افتح التطبيقات** في المتصفح وتأكد من عملها
2. **استكشف Prisma Studio** على http://localhost:5555
3. **راجع Swagger API Docs** على http://localhost:3001/api/docs
4. **ابدأ التطوير** - راجع `DEVELOPMENT_SETUP.md` لإعداد VS Code
5. **اقرأ `ARCHITECTURE.md`** لفهم المعمارية

---

## 17. Support - الدعم

إذا واجهت مشاكل:

1. راجع هذا الدليل - قسم Troubleshooting
2. تحقق من GitHub Issues
3. راجع Bun Documentation: https://bun.sh/docs
4. راجع NestJS Documentation: https://docs.nestjs.com
5. راجع Next.js Documentation: https://nextjs.org/docs

---

*تم إنشاؤه في: 2026-11-27 | Phase 07 - Packages & Installation*