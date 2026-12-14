# PACKAGES.md — قائمة الحزم المصححة

> **المصدر**: `docs/06-packages/PACKAGE_LIST.md` + `PACKAGE_INSTALLATION.md` + `PROJECT_STRUCTURE.md`
> **التصحيحات**: إزالة الحزم غير الموجودة، حسم البدائل المكررة، تصحيح أسماء الحزم الوهمية، توافق Tailwind v4.
> **كل أمر هنا بصيغة `bun add` مع `--cwd` للمسار الصحيح**.

---

## 1. الجذر (Root) — Dev Dependencies فقط

```bash
bun add -d -w turbo@^2.3.0 typescript@^5.6.0 eslint@^9.0.0 prettier@^3.3.0 @types/node@^22.0.0
bun add -d -w @typescript-eslint/eslint-plugin@^8.0.0 @typescript-eslint/parser@^8.0.0
bun add -d -w eslint-config-prettier@^10.0.0 eslint-plugin-prettier@^5.2.0
bun add -d -w eslint-plugin-react@^7.37.0 eslint-plugin-react-hooks@^5.0.0
bun add -d -w eslint-plugin-jsx-a11y@^6.10.0 eslint-plugin-tailwindcss@^0.5.0
```

> `turbo` v2 يستخدم `"tasks"` لا `"pipeline"` في `turbo.json`. `eslint` 9 يستخدم flat config (`eslint.config.js`).

---

## 2. Frontend مشترك — لكل 4 تطبيقات (workspace dependencies)

```bash
# Core
bun add -w react@^18.3.0 react-dom@^18.3.0 next@^14.2.0

# State & Data
bun add -w @tanstack/react-query@^5.51.0 @tanstack/react-query-devtools@^5.51.0
bun add -w zustand@^4.5.0

# Forms
bun add -w react-hook-form@^7.52.0 @hookform/resolvers@^3.9.0 zod@^3.23.0

# Tables & Charts
bun add -w @tanstack/react-table@^8.20.0 recharts@^2.12.0

# Rich Text Editor
bun add -w @tiptap/core@^2.5.0 @tiptap/extension-text-style@^2.5.0 @tiptap/extension-color@^2.5.0 @tiptap/extension-text-align@^2.5.0 @tiptap/extension-highlight@^2.5.0 @tiptap/extension-placeholder@^2.5.0 @tiptap/extension-link@^2.5.0 @tiptap/extension-image@^2.5.0 @tiptap/extension-table@^2.5.0 @tiptap/extension-table-row@^2.5.0 @tiptap/extension-table-cell@^2.5.0 @tiptap/extension-table-header@^2.5.0 @tiptap/pm@^2.5.0
bun add -w lowlight@^3.1.0

# Utilities
bun add -w date-fns@^3.6.0 date-fns-tz@^2.0.0
bun add -w clsx@^2.1.0 tailwind-merge@^2.5.0
bun add -w lucide-react@^0.441.0

# File & QR
bun add -w react-dropzone@^14.2.0 qrcode.react@^3.1.0 html5-qrcode@^2.3.8

# National ID — **اسم الحزمة الصحيح**
bun add -w egyptian-nationalid@^1.1.0
# أو: bun add -w egypt-natid@^1.0.0
# ❌ لا يوجد `egyptian-national-id` على npm (هذا اسم مكتبة Python)

# i18n
bun add -w next-intl@^3.17.0

# Motion
bun add -w framer-motion@^11.3.0 sonner@^1.5.0

# Virtualization & DnD
bun add -w @tanstack/react-virtual@^3.8.0 @dnd-kit/core@^6.1.0 @dnd-kit/sortable@^8.0.0 @dnd-kit/utilities@^3.2.0

# Maps (اختياري — إن لزم)
bun add -w @react-google-maps/api@^2.19.0

# Export
bun add -w xlsx@^0.18.5 jspdf@^2.5.0 jspdf-autotable@^3.8.0

# Crypto
bun add -w js-sha256@^0.11.0
```

### Dev Dependencies للـ Frontend (مشتركة)

```bash
bun add -d -w vitest@^2.0.0 @testing-library/react@^16.0.0 @testing-library/jest-dom@^6.4.0
bun add -d -w @testing-library/user-event@^14.5.0 jsdom@^24.0.0
bun add -d -w playwright@^1.46.0
bun add -d -w storybook@^8.2.0 @storybook/react@^8.2.0 @storybook/addon-essentials@^8.2.0
```

---

## 3. تطبيقات محددة (لكل تطبيق package.json الخاص به)

| التطبيق | الحزم الإضافية | الأمر |
|---|---|---|
| **Controller** | `react-google-charts@^4.0.0` `react-calendar@^5.0.0` `react-big-calendar@^1.13.0` `@fullcalendar/react@^6.1.0` `@fullcalendar/daygrid@^6.1.0` `@fullcalendar/timegrid@^6.1.0` `@fullcalendar/interaction@^6.1.0` `react-signature-canvas@^1.1.0` `signature_pad@^5.0.0` | `bun add --cwd apps/controller ...` |
| **Deacons Website** | `next-seo@^6.4.0` `next-sitemap@^4.2.0` `rss@^1.2.0` `feed@^4.2.0` `reading-time@^1.5.0` `remark@^15.0.0` `rehype@^13.0.0` `unist-util-visit@^5.0.0` | `bun add --cwd apps/deacons-website ...` |
| **Liturgy** | `workbox-window@^7.1.0` `idb@^8.0.0` `broadcast-channel@^4.0.0` `socket.io-client@^4.7.0` `webrtc-adapter@^9.0.0` `simple-peer@^9.11.0` `screenfull@^6.0.0` **`react-screen-wake-lock@^3.1.0`** | `bun add --cwd apps/liturgy-presentation ...` |
| **Synaxarion** | `flexsearch@^0.7.0` **`@kbwood/world-calendars@^0.10.0`** `hijri-converter@^2.3.0` `lunr@^2.3.0` `fuse.js@^7.0.0` | `bun add --cwd apps/synaxarion-website ...` |

### تصحيحات حرجة في التطبيقات المحددة

| الحزمة الخاطئة في التوثيق | الحزمة الصحيحة | ملاحظات |
|---|---|---|
| `coptic-calendar` | `@kbwood/world-calendars` | دعم قبطي + هجري + ميلادي + آخرون، TypeScript، zero-deps |
| `wake-lock` | `react-screen-wake-lock` | `wake-lock` حزمة macOS قديمة، ليست للويب |
| `media-session` | **لا حزمة** | `navigator.mediaSession` أصلي في المتصفح (MDN Baseline) |
| `tailwindcss-animate` | **لا تستخدم** | Tailwind v4 لا يدعم إضافات v3 — اكتب الأنيميشن في CSS مباشرة |
| `@tailwindcss/forms` `@tailwindcss/aspect-ratio` | **لا تستخدم** | هذه إضافات v3 — v4 يستخدم `@theme` في CSS |
| `next.config.js` | `next.config.mjs` | Next 14+ with `type: "module"` يفضل `.mjs` |

---

## 4. Backend (NestJS)

```bash
cd backend/nestjs-api

# Core
bun add @nestjs/common@^10.4.0 @nestjs/core@^10.4.0 @nestjs/platform-express@^10.4.0
bun add @nestjs/platform-socket.io@^10.4.0 @nestjs/websockets@^10.4.0
bun add @nestjs/jwt@^10.2.0 @nestjs/passport@^10.0.0 @nestjs/swagger@^7.4.0
bun add @nestjs/config@^3.2.0 @nestjs/throttler@^6.0.0 @nestjs/terminus@^10.2.0
bun add @nestjs/schedule@^4.0.0 @nestjs/bullmq@^10.0.0

# Prisma
bun add @prisma/client@^5.14.0
bun add -d prisma@^5.14.0 tsx@^4.16.0

# Auth & Validation
bun add passport@^0.7.0 passport-jwt@^4.0.0 passport-local@^1.0.0
bun add bcrypt@^5.1.1
# ❌ لا تثبّت argon2 — bcrypt كافٍ وموحد، argon2 يحتاج build tools معقدة
bun add class-validator@^0.14.0 class-transformer@^0.5.0
bun add zod@^3.23.0 @anatine/zod-nestjs@^3.0.0

# Security
bun add helmet@^7.1.0 compression@^1.7.0
# ❌ لا `csurf` — deprecated، واستبدل بـ @fastify/csrf لو لزم، لكن JWT stateless لا يحتاج CSRF

# Queue & Cache
bun add bullmq@^5.8.0 ioredis@^5.4.0

# Email & WhatsApp
bun add nodemailer@^6.9.0 @sendgrid/mail@^8.1.0
# ⚠️ `whatsapp-web.js` غير رسمي، غير مستقر — ضع بديل رسمي (WhatsApp Business API) لاحقًا
# bun add whatsapp-web.js@^1.25.0  ← علّقها أو استخدم رسميًا فقط

# Utils
bun add qrcode@^1.5.0 sharp@^0.33.0 pdfkit@^0.15.0 exceljs@^4.4.0
bun add csv-parse@^5.5.0 csv-stringify@^6.4.0 uuid@^10.0.0
bun add pino@^9.0.0 pino-pretty@^11.2.0
```

### Dev Dependencies للـ Backend

```bash
bun add -d jest@^29.7.0 @types/jest@^29.5.0 ts-jest@^29.1.0 supertest@^7.0.0 @types/supertest@^6.0.0
bun add -d @types/express@^4.17.0 @types/passport-jwt@^4.0.0 @types/bcrypt@^5.0.0
bun add -d @types/nodemailer@^6.4.0 @types/qrcode@^1.5.0 @types/uuid@^10.0.0
bun add -d @types/multer@^1.4.0
```

---

## 5. الحزم المشتركة (Packages)

### `@church/ui-components`

```bash
cd packages/ui-components
bun add @radix-ui/react-accordion@^1.2.0 @radix-ui/react-alert-dialog@^1.1.0
bun add @radix-ui/react-aspect-ratio@^1.1.0 @radix-ui/react-avatar@^1.1.0
bun add @radix-ui/react-checkbox@^1.1.0 @radix-ui/react-collapsible@^1.1.0
bun add @radix-ui/react-context-menu@^2.2.0 @radix-ui/react-dialog@^1.1.0
bun add @radix-ui/react-dropdown-menu@^2.1.0 @radix-ui/react-hover-card@^1.1.0
bun add @radix-ui/react-label@^2.1.0 @radix-ui/react-menubar@^1.1.0
bun add @radix-ui/react-navigation-menu@^1.2.0 @radix-ui/react-popover@^1.1.0
bun add @radix-ui/react-progress@^1.1.0 @radix-ui/react-radio-group@^1.2.0
bun add @radix-ui/react-scroll-area@^1.1.0 @radix-ui/react-select@^2.1.0
bun add @radix-ui/react-separator@^1.1.0 @radix-ui/react-slider@^1.2.0
bun add @radix-ui/react-slot@^1.1.0 @radix-ui/react-switch@^1.1.0
bun add @radix-ui/react-tabs@^1.1.0 @radix-ui/react-toast@^1.2.0
bun add @radix-ui/react-tooltip@^1.1.0
bun add class-variance-authority@^0.7.0 embla-carousel-react@^8.2.0
bun add react-day-picker@^9.1.0 input-otp@^1.2.0 cmdk@^1.0.0 vaul@^1.1.0

# Dev
bun add -d vite@^5.3.0 vitest@^2.0.0 @testing-library/react@^16.0.0
bun add -d storybook@^8.2.0 @storybook/react@^8.2.0 @storybook/addon-essentials@^8.2.0
```

### `@church/liturgical-theming`

```bash
cd packages/liturgical-theming
bun add @kbwood/world-calendars@^0.10.0 date-fns@^3.6.0 date-fns-tz@^2.0.0
```

### `@church/api-client`

```bash
cd packages/api-client
bun add ky@^1.7.0 @tanstack/react-query@^5.51.0 zustand@^4.5.0
# ❌ لا axios — ky يكفي، axios يضيف وزنًا مكررًا
```

### `@church/utilities`

```bash
cd packages/utilities
bun add zod@^3.23.0 xlsx@^0.18.5 jspdf@^2.5.0 qrcode@^1.5.0 js-sha256@^0.11.0
bun add date-fns@^3.6.0 date-fns-tz@^2.0.0
bun add egyptian-nationalid@^1.1.0
# ❌ لا تكرّر `xlsx` `jspdf` `qrcode` `date-fns` هنا إذا كانت في frontend/backned — لكن كحزمة utilities مستقلة هذا مقبول
```

### `@church/api-types`

```bash
cd packages/api-types
bun add zod@^3.23.0
bun add -d openapi-typescript@^7.0.0
```

---

## 6. حزم مكررة/متعارضة — ملخص الحسم

| المنطقة | القرار | السبب |
|---|---|---|
| **State Management** | Zustand + TanStack Query | Redux Toolkit مذكور في CLAUDE.md لكن **غير موجود** في أي package.json — لا تضيفه |
| **HTTP Client** | `ky` فقط | `axios` مذكور في `PROJECT_STRUCTURE.md` §3.3 — لا تثبّته، ky يكفي |
| **Password Hash** | `bcrypt` فقط | `argon2` يضيف تعقيد build (native bindings) — bcrypt كافٍ وآمن |
| **Platform** | `@nestjs/platform-express` فقط | `@nestjs/platform-fastify` مذكور مع Express — لا تخلطهما |
| **CSRF** | لا `csurf` | Deprecated، JWT stateless لا يحتاج CSRF |
| **Calendars** | 1. `@kbwood/world-calendars` (قبطي+هجري+...) 2. `date-fns` (ميلادي) 3. `@fullcalendar/*` (UI component فقط في Controller) | 3 مكتبات تقويم مكررة — حسم إلى واحدة للخوارزميات، واحدة للـ UI |
| **Search** | PostgreSQL FTS (`pg_trgm`) + `flexsearch` (client-side فقط إن لزم) | 4 بدائل: flexsearch + lunr + fuse.js + Postgres FTS — Postgres FTS كافٍ ومجاني |
| **Tailwind** | **v4 CSS-first فقط** — لا `tailwind.config.js`، لا إضافات v3 | `@tailwindcss/forms` `@tailwindcss/aspect-ratio` `tailwindcss-animate` كلها v3 غير متوافقة |
| **Wake Lock** | `react-screen-wake-lock` | `wake-lock` حزمة macOS قديمة |
| **Media Session** | لا حزمة | Native API |

---

## 7. أوامر التثبيت الكاملة (نسخ ولصق)

### الجذر + Shared Packages
```bash
cd /path/to/church-management-platform

# 1) Root
bun add -d -w turbo@^2.3.0 typescript@^5.6.0 eslint@^9.0.0 prettier@^3.3.0 @types/node@^22.0.0
bun add -d -w @typescript-eslint/eslint-plugin@^8.0.0 @typescript-eslint/parser@^8.0.0
bun add -d -w eslint-config-prettier@^10.0.0 eslint-plugin-prettier@^5.2.0
bun add -d -w eslint-plugin-react@^7.37.0 eslint-plugin-react-hooks@^5.0.0
bun add -d -w eslint-plugin-jsx-a11y@^6.10.0 eslint-plugin-tailwindcss@^0.5.0

# 2) Frontend Shared (workspace)
bun add -w react@^18.3.0 react-dom@^18.3.0 next@^14.2.0
bun add -w @tanstack/react-query@^5.51.0 @tanstack/react-query-devtools@^5.51.0 zustand@^4.5.0
bun add -w react-hook-form@^7.52.0 @hookform/resolvers@^3.9.0 zod@^3.23.0
bun add -w @tanstack/react-table@^8.20.0 recharts@^2.12.0
bun add -w @tiptap/core@^2.5.0 @tiptap/extension-text-style@^2.5.0 @tiptap/extension-color@^2.5.0 @tiptap/extension-text-align@^2.5.0 @tiptap/extension-highlight@^2.5.0 @tiptap/extension-placeholder@^2.5.0 @tiptap/extension-link@^2.5.0 @tiptap/extension-image@^2.5.0 @tiptap/extension-table@^2.5.0 @tiptap/extension-table-row@^2.5.0 @tiptap/extension-table-cell@^2.5.0 @tiptap/extension-table-header@^2.5.0 @tiptap/pm@^2.5.0
bun add -w lowlight@^3.1.0
bun add -w date-fns@^3.6.0 date-fns-tz@^2.0.0 clsx@^2.1.0 tailwind-merge@^2.5.0 lucide-react@^0.441.0
bun add -w react-dropzone@^14.2.0 qrcode.react@^3.1.0 html5-qrcode@^2.3.8
bun add -w egyptian-nationalid@^1.1.0
bun add -w next-intl@^3.17.0
bun add -w framer-motion@^11.3.0 sonner@^1.5.0
bun add -w @tanstack/react-virtual@^3.8.0 @dnd-kit/core@^6.1.0 @dnd-kit/sortable@^8.0.0 @dnd-kit/utilities@^3.2.0
bun add -w xlsx@^0.18.5 jspdf@^2.5.0 jspdf-autotable@^3.8.0 js-sha256@^0.11.0

# 3) Frontend Dev Shared
bun add -d -w vitest@^2.0.0 @testing-library/react@^16.0.0 @testing-library/jest-dom@^6.4.0
bun add -d -w @testing-library/user-event@^14.5.0 jsdom@^24.0.0 playwright@^1.46.0
bun add -d -w storybook@^8.2.0 @storybook/react@^8.2.0 @storybook/addon-essentials@^8.2.0

# 4) Backend
cd backend/nestjs-api
bun add @nestjs/common@^10.4.0 @nestjs/core@^10.4.0 @nestjs/platform-express@^10.4.0
bun add @nestjs/platform-socket.io@^10.4.0 @nestjs/websockets@^10.4.0
bun add @nestjs/jwt@^10.2.0 @nestjs/passport@^10.0.0 @nestjs/swagger@^7.4.0
bun add @nestjs/config@^3.2.0 @nestjs/throttler@^6.0.0 @nestjs/terminus@^10.2.0
bun add @nestjs/schedule@^4.0.0 @nestjs/bullmq@^10.0.0
bun add @prisma/client@^5.14.0
bun add -d prisma@^5.14.0 tsx@^4.16.0
bun add passport@^0.7.0 passport-jwt@^4.0.0 passport-local@^1.0.0
bun add bcrypt@^5.1.1
bun add class-validator@^0.14.0 class-transformer@^0.5.0 zod@^3.23.0 @anatine/zod-nestjs@^3.0.0
bun add helmet@^7.1.0 compression@^1.7.0
bun add bullmq@^5.8.0 ioredis@^5.4.0
bun add nodemailer@^6.9.0 @sendgrid/mail@^8.1.0
bun add qrcode@^1.5.0 sharp@^0.33.0 pdfkit@^0.15.0 exceljs@^4.4.0
bun add csv-parse@^5.5.0 csv-stringify@^6.4.0 uuid@^10.0.0 pino@^9.0.0 pino-pretty@^11.2.0

bun add -d jest@^29.7.0 @types/jest@^29.5.0 ts-jest@^29.1.0 supertest@^7.0.0 @types/supertest@^6.0.0
bun add -d @types/express@^4.17.0 @types/passport-jwt@^4.0.0 @types/bcrypt@^5.0.0 @types/nodemailer@^6.4.0 @types/qrcode@^1.5.0 @types/uuid@^10.0.0 @types/multer@^1.4.0

# 5) UI Components
cd ../../packages/ui-components
bun add @radix-ui/react-accordion@^1.2.0 @radix-ui/react-alert-dialog@^1.1.0 @radix-ui/react-aspect-ratio@^1.1.0 @radix-ui/react-avatar@^1.1.0
bun add @radix-ui/react-checkbox@^1.1.0 @radix-ui/react-collapsible@^1.1.0 @radix-ui/react-context-menu@^2.2.0 @radix-ui/react-dialog@^1.1.0
bun add @radix-ui/react-dropdown-menu@^2.1.0 @radix-ui/react-hover-card@^1.1.0 @radix-ui/react-label@^2.1.0 @radix-ui/react-menubar@^1.1.0
bun add @radix-ui/react-navigation-menu@^1.2.0 @radix-ui/react-popover@^1.1.0 @radix-ui/react-progress@^1.1.0 @radix-ui/react-radio-group@^1.2.0
bun add @radix-ui/react-scroll-area@^1.1.0 @radix-ui/react-select@^2.1.0 @radix-ui/react-separator@^1.1.0 @radix-ui/react-slider@^1.2.0
bun add @radix-ui/react-slot@^1.1.0 @radix-ui/react-switch@^1.1.0 @radix-ui/react-tabs@^1.1.0 @radix-ui/react-toast@^1.2.0 @radix-ui/react-tooltip@^1.1.0
bun add class-variance-authority@^0.7.0 embla-carousel-react@^8.2.0 react-day-picker@^9.1.0 input-otp@^1.2.0 cmdk@^1.0.0 vaul@^1.1.0
bun add -d vite@^5.3.0 vitest@^2.0.0 @testing-library/react@^16.0.0 storybook@^8.2.0 @storybook/react@^8.2.0 @storybook/addon-essentials@^8.2.0

# 6) Liturgical Theming
cd ../liturgical-theming
bun add @kbwood/world-calendars@^0.10.0 date-fns@^3.6.0 date-fns-tz@^2.0.0

# 7) API Client
cd ../api-client
bun add ky@^1.7.0 @tanstack/react-query@^5.51.0 zustand@^4.5.0

# 8) Utilities
cd ../utilities
bun add zod@^3.23.0 xlsx@^0.18.5 jspdf@^2.5.0 qrcode@^1.5.0 js-sha256@^0.11.0 date-fns@^3.6.0 date-fns-tz@^2.0.0 egyptian-nationalid@^1.1.0

# 9) API Types
cd ../api-types
bun add zod@^3.23.0
bun add -d openapi-typescript@^7.0.0

# 10) تثبيت كامل من الجذر
cd /path/to/church-management-platform
bun install
```

---

## 8. التحقق بعد التثبيت

```bash
# من الجذر
bun pm ls --workspaces
# يجب أن تظهر 10 workspaces

bun run typecheck
# لا أخطاء TypeScript

bun run lint
# لا أخطاء ESLint

# Backend
cd backend/nestjs-api && bunx prisma validate
# "Prisma schema validation passed"
```

---

*هذا الملف هو المرجع الوحيد للحزم. `docs/06-packages/PACKAGE_LIST.md` يحتوي على أسماء غير صحيحة ولا يُستخدم للتنفيذ.*