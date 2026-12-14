# System Architecture - معمارية النظام الشاملة

> **المرحلة**: Phase 04 - System Architecture
> **التاريخ**: 2026-11-27
> **الحالة**: مسودة للمراجعة
> **الأساس**: Phase 00-03 المعتمدة، 23 قرار تقني محسوم

---

## 1. Executive Summary - ملخص تنفيذي

نظام **Church Management Platform** يتكون من **4 تطبيقات Next.js مستقلة** تتواصل مع **Backend واحد موحد (NestJS)** عبر **REST API**، مع **Shared Packages** للمكونات المشتركة، و **PostgreSQL + Prisma** كقاعدة بيانات موحدة.

---

## 2. High-Level Architecture - المعمارية عالية المستوى

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           CHURCH MANAGEMENT PLATFORM                         │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │  Controller │  │  Deacons    │  │  Liturgy    │  │  Synaxarion │       │
│  │  (Next.js)  │  │  Website    │  │  Presentation│ │  Website    │       │
│  │             │  │  (Next.js)  │  │  (Next.js)  │  │  (Next.js)  │       │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘       │
│         │                │                │                │              │
│         └────────────────┼────────────────┼────────────────┘              │
│                          ▼                ▼                             │
│                 ┌─────────────────────────────────┐                     │
│                 │      SHARED PACKAGES (Monorepo)  │                     │
│                 │  @church/ui-components           │                     │
│                 │  @church/liturgical-theming      │                     │
│                 │  @church/api-client              │                     │
│                 │  @church/utilities               │                     │
│                 └────────────────┬────────────────┘                     │
│                                  ▼                                     │
│                 ┌─────────────────────────────────┐                     │
│                 │      NESTJS BACKEND (API)        │                     │
│                 │  ┌─────────────────────────────┐ │                     │
│                 │  │  Modules: Auth, Members,    │ │                     │
│                 │  │  Classes, Events, Exams,    │ │                     │
│                 │  │  Grades, Results, Missing,  │ │                     │
│                 │  │  Liturgy, Synaxarion,       │ │                     │
│                 │  │  Users, Roles, Notifications│ │                     │
│                 │  └─────────────────────────────┘ │                     │
│                 └────────────────┬────────────────┘                     │
│                                  ▼                                     │
│                 ┌─────────────────────────────────┐                     │
│                 │    POSTGRESQL + PRISMA ORM       │                     │
│                 │  ┌─────────────────────────────┐ │                     │
│                 │  │  Unified Schema (All Apps)  │ │                     │
│                 │  │  Multi-Church Ready (RLS)   │ │                     │
│                 │  └─────────────────────────────┘ │                     │
│                 └─────────────────────────────────┘                     │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Monorepo Structure - هيكل المونوريبو

```
church-management-platform/
├── apps/
│   ├── controller/          # Next.js App - School Management
│   ├── deacons-website/     # Next.js App - Public Website
│   ├── liturgy-presentation/ # Next.js App - Church Displays
│   └── synaxarion-website/  # Next.js App - Daily Readings
│
├── packages/
│   ├── ui-components/       # @church/ui-components (shadcn/ui based)
│   ├── liturgical-theming/  # @church/liturgical-theming (Seasonal themes)
│   ├── api-client/          # @church/api-client (TanStack Query + Ky)
│   ├── utilities/           # @church/utilities (Coptic Calendar, Validation, etc.)
│   └── api-types/           # @church/api-types (Generated from OpenAPI)
│
├── backend/
│   └── nestjs-api/          # NestJS REST API
│
├── docker/
│   ├── docker-compose.yml
│   ├── docker-compose.dev.yml
│   └── docker-compose.prod.yml
│
├── turbo.json               # Turborepo config (if using Turborepo)
├── package.json             # Root package.json with workspaces
├── tsconfig.base.json       # Base TypeScript config
└── README.md
```

### Package.json Root (Workspaces)

```json
{
  "name": "church-management-platform",
  "private": true,
  "workspaces": [
    "apps/*",
    "packages/*",
    "backend/nestjs-api"
  ],
  "scripts": {
    "dev": "turbo run dev",
    "build": "turbo run build",
    "test": "turbo run test",
    "lint": "turbo run lint",
    "db:push": "turbo run db:push",
    "db:migrate": "turbo run db:migrate"
  },
  "devDependencies": {
    "turbo": "latest",
    "typescript": "latest",
    "eslint": "latest",
    "prettier": "latest"
  }
}
```

---

## 4. Frontend Architecture - معمارية الواجهة الأمامية

### 4.1 Next.js App Structure (Per App)

```
apps/controller/ (أو أي app آخر)
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/             # Route Group: Login, Register, Forgot Password
│   │   ├── (dashboard)/        # Route Group: Protected Dashboard Routes
│   │   │   ├── members/
│   │   │   ├── classes/
│   │   │   ├── events/
│   │   │   ├── attendance/
│   │   │   ├── exams/
│   │   │   ├── results/
│   │   │   ├── missing-students/
│   │   │   ├── reports/
│   │   │   ├── calendar/
│   │   │   ├── settings/
│   │   │   └── users-roles/
│   │   ├── api/                # API Routes (Next.js API Routes للـ Server Actions إن لزم)
│   │   ├── layout.tsx          # Root Layout مع Providers
│   │   ├── page.tsx            # Landing / Redirect
│   │   └── globals.css         # Global Styles + CSS Variables
│   │
│   ├── components/             # App-specific Components
│   │   ├── ui/                 # Extended UI Components
│   │   ├── forms/              # Form Components
│   │   ├── tables/             # Table Components
│   │   └── charts/             # Chart Components
│   │
│   ├── hooks/                  # Custom React Hooks
│   │   ├── useAuth.ts
│   │   ├── useMembers.ts
│   │   ├── useAttendance.ts
│   │   └── ...
│   │
│   ├── lib/                    # Utilities & Config
│   │   ├── api-client.ts       # Configured Ky Instance
│   │   ├── query-client.ts     # TanStack Query Client
│   │   ├── auth.ts             # Auth Helpers
│   │   └── utils.ts
│   │
│   ├── providers/              # React Context Providers
│   │   ├── QueryProvider.tsx
│   │   ├── ApiProvider.tsx
│   │   ├── AuthProvider.tsx
│   │   ├── ThemeProvider.tsx
│   │   ├── RTLProvider.tsx
│   │   └── LiturgicalThemeProvider.tsx
│   │
│   ├── styles/                 # Global Styles
│   │   ├── globals.css         # Tailwind v4 CSS-first
│   │   └── variables.css       # CSS Variables للـ Theming
│   │
│   └── types/                  # TypeScript Types
│       ├── api.ts
│       ├── member.ts
│       └── ...
│
├── public/                     # Static Assets
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts          # Minimal (CSS-first approach)
└── next-env.d.ts
```

### 4.2 State Management Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    STATE MANAGEMENT LAYERS                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  1. SERVER STATE (TanStack Query)                               │
│     ├── Queries: Members, Classes, Events, Grades, etc.        │
│     ├── Mutations: Create, Update, Delete, Bulk Actions        │
│     ├── Cache: 30s staleTime, 5min gcTime                       │
│     ├── Optimistic Updates: Lists, Forms                        │
│     └── Offline Queue: IndexedDB + Background Sync              │
│                                                                 │
│  2. CLIENT STATE (React Context + Zustand)                      │
│     ├── Auth: User, Permissions, Roles, Token                   │
│     ├── Theme: Dark/Light, Liturgical Season, High Contrast    │
│     ├── Locale: AR/EN, RTL/LTR, Coptic                          │
│     ├── UI: Modals, Sidebars, Toasts, Loading States           │
│     └── Forms: React Hook Form + Zod Validation                 │
│                                                                 │
│  3. URL STATE (Next.js Router)                                  │
│     ├── Filters, Pagination, Sorting in Query Params           │
│     ├── Deep Linking Support                                    │
│     └── Shareable URLs                                          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### 4.3 Component Architecture

```
@church/ui-components (Shared Package)
├── Primitives (Radix UI based)
│   ├── Button, Input, Select, Checkbox, Radio, Switch
│   ├── Dialog, AlertDialog, Sheet, Drawer, Popover, Tooltip
│   ├── Tabs, Accordion, Separator, ScrollArea
│   ├── Avatar, Badge, Label, Separator, Skeleton
│   └── ...
│
├── Composite Components
│   ├── DataTable (Sort, Filter, Pagination, Selection, Virtualization)
│   ├── FormField (Label, Input, Error, Hint, Required)
│   ├── RichTextEditor (Tiptap with Church Extensions)
│   ├── DatePicker (Gregorian + Coptic + Hijri)
│   ├── FileUpload (Drag & Drop, Preview, Validation)
│   ├── QRCodeDisplay, QRScanner
│   ├── NationalIDInput (Egyptian Validation)
│   ├── CopticDateDisplay
│   ├── LiturgicalSeasonIndicator
│   ├── HighContrastToggle, FontScaler
│   ├── KioskModeWrapper, BroadcastChannelSync
│   └── Charts (LineChart, BarChart, PieChart, AreaChart wrappers)
│
├── Layout Components
│   ├── AppLayout (Header, Sidebar, Footer)
│   ├── DashboardLayout
│   ├── AuthLayout (Login, Register, Forgot Password)
│   └── PresentationLayout (Liturgy Specific)
│
├── Providers
│   ├── ThemeProvider (Dark/Light + Liturgical)
│   ├── RTLProvider (Direction Context)
│   ├── ToastProvider (Notifications)
│   └── QueryProvider (TanStack Query)
│
└── Hooks
    ├── useModal, useBottomSheet, useToast
    ├── useDebounce, useMediaQuery, useBroadcastChannel
    └── useOfflineQueue, useOptimisticUpdate
```

---

## 5. Backend Architecture - معمارية الواجهة الخلفية (NestJS)

### 5.1 Module Structure

```
backend/nestjs-api/
├── src/
│   ├── app.module.ts                 # Root Module
│   ├── main.ts                       # Bootstrap
│   │
│   ├── common/                       # Shared Utilities
│   │   ├── decorators/               # @CurrentUser, @Permissions, @Roles
│   │   ├── guards/                   # JwtAuthGuard, RolesGuard, PermissionsGuard
│   │   ├── interceptors/             # TransformInterceptor, CacheInterceptor
│   │   ├── filters/                  # GlobalExceptionFilter (RFC 7807)
│   │   ├── pipes/                    # ValidationPipe (Zod), ParseUUIDPipe
│   │   ├── interceptors/             # TransformInterceptor, LoggingInterceptor
│   │   └── middleware/               # RequestIdMiddleware, LoggingMiddleware
│   │
│   ├── config/                       # Configuration
│   │   ├── app.config.ts
│   │   ├── database.config.ts
│   │   ├── jwt.config.ts
│   │   ├── redis.config.ts
│   │   ├── email.config.ts
│   │   └── whatsapp.config.ts
│   │
│   ├── modules/                      # Feature Modules
│   │   ├── auth/                     # Authentication Module
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── token.service.ts
│   │   │   ├── password.service.ts
│   │   │   ├── email.service.ts
│   │   │   ├── strategies/           # JwtStrategy, RefreshJwtStrategy
│   │   │   ├── guards/               # JwtAuthGuard, RefreshTokenGuard
│   │   │   ├── dto/                  # LoginDto, RefreshDto, ForgotPasswordDto
│   │   │   └── auth.module.ts
│   │   │
│   │   ├── users/                    # Users Management
│   │   ├── roles/                    # Roles & Permissions
│   │   ├── members/                  # Members Management
│   │   ├── classes/                  # Classes Management
│   │   ├── events/                   # Events Management
│   │   ├── attendance/               # Attendance Management
│   │   ├── academic/                 # Academic Years & Periods
│   │   ├── exams/                    # Exams & Grades
│   │   ├── results/                  # Results & Correction
│   │   ├── missing-students/         # Missing Students
│   │   ├── liturgy/                  # Liturgy Content & Presentation
│   │   ├── synaxarion/               # Synaxarion Website Data
│   │   ├── deacons-website/          # Deacons Website CMS
│   │   ├── notifications/            # Notifications (In-App, Email, WhatsApp)
│   │   ├── reports/                  # Reports & Analytics
│   │   ├── settings/                 # System Settings
│   │   ├── import-export/            # Import/Export & QR
│   │   ├── activity-logs/            # Audit Logging
│   │   └── common/                   # Shared Entities, DTOs, Utils
│   │
│   ├── prisma/                       # Prisma ORM
│   │   ├── schema.prisma             # Unified Schema
│   │   ├── migrations/               # Migration Files
│   │   └── seed.ts                   # Seed Data
│   │
│   └── utils/                        # Utility Functions
│       ├── coptic-calendar.ts
│       ├── date-utils.ts
│       ├── validation.ts
│       └── encryption.ts
│
├── test/                             # Test Files
├── package.json
├── tsconfig.json
├── nest-cli.json
└── .env.example
```

### 5.2 Authentication & Authorization Flow

```
┌────────────────────────────────────────────────────────────────────────┐
│                    AUTHENTICATION & AUTHORIZATION FLOW                  │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  LOGIN FLOW                                                            │
│  ─────────                                                              │
│  1. Client → POST /auth/login {email, password, rememberMe}           │
│  2. Server: Validate Credentials (Argon2id)                           │
│  3. Generate Tokens:                                                   │
│     ├── Access Token (15min, JWT, in Header)                          │
│     └── Refresh Token (30d/1d, HttpOnly Cookie, Rotation)            │
│  4. Set Cookies: accessToken (Header), refreshToken (HttpOnly Cookie) │
│  5. Return: { user, permissions, roles }                              │
│                                                                        │
│  SILENT REFRESH                                                        │
│  ─────────────                                                          │
│  1. Any API Call → 401 Unauthorized                                    │
│  2. Interceptor catches 401 → POST /auth/refresh (with Cookie)        │
│  6. Server: Validate Refresh Token, Rotate (New Access + New Refresh) │
│  7. Retry Original Request with New Access Token                      │
│  8. If Refresh Fails → Clear Cookies → Redirect to /login             │
│                                                                        │
│  AUTHORIZATION (RBAC + Resource-Level)                                │
│  ─────────────────────────────                                         │
│  1. @Roles('Controller') / @Permissions('members:create')             │
│  2. RolesGuard / PermissionsGuard validates                            │
│  3. Resource-Level: @ResourcePermission('class', 'members:view')      │
│  4. Deny by Default, Explicit Allow                                   │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 6. API Architecture - معمارية API

### 6.1 REST API Design Principles

| Principle | Implementation |
|-----------|----------------|
| **Versioning** | URL Path: `/api/v1/` |
| **Naming** | kebab-case for endpoints, PascalCase for DTOs |
| **HTTP Methods** | GET, POST, PATCH, DELETE (No PUT - use PATCH for partial) |
| **Status Codes** | 200, 201, 204, 400, 401, 403, 404, 409, 422, 500 |
| **Error Format** | RFC 7807 Problem Details |
| **Pagination** | Cursor-based (default) + Offset-based (optional) |
| **Filtering** | Query params: `?filter[field]=value&filter[field][$gte]=val` |
| **Sorting** | `?sort=field:asc,other:desc` |
| **Field Selection** | `?fields=id,name,email` |

### 6.2 API Endpoints Structure

```
/api/v1/
├── auth/
│   ├── POST   /login
│   ├── POST   /refresh
│   ├── POST   /logout
│   ├── POST   /forgot-password
│   ├── GET    /me
│   └── PATCH  /me
│
├── users/
│   ├── GET    /                 # List with filters, pagination
│   ├── POST   /                 # Create
│   ├── GET    /:id              # Detail
│   ├── PATCH  /:id              # Update
│   ├── DELETE /:id              # Soft Delete
│   ├── POST   /:id/roles        # Assign Roles
│   ├── DELETE /:id/roles/:roleId # Remove Role
│   └── PATCH  /:id/permissions  # Permission Override
│
├── roles/
│   ├── GET    /
│   ├── POST   /
│   ├── GET    /:id
│   ├── PATCH  /:id
│   ├── DELETE /:id
│   └── PATCH  /:id/permissions
│
├── members/
│   ├── GET    /                          # List with 16+ filters
│   ├── POST   /                          # Create (14-step data)
│   ├── GET    /:id                       # Detail with Relations
│   ├── PATCH  /:id                       # Update
│   ├── DELETE /bulk                      # Bulk Delete
│   ├── POST   /bulk-action               # 7 Bulk Actions
│   ├── GET    /:id/grades                # Grades View
│   ├── GET    /:id/family                # Family Tree
│   ├── POST   /:id/family                # Add to Family
│   ├── POST   /merge                     # Merge Members
│   ├── GET    /export                    # 8 Formats Export
│   └── POST   /import                    # Excel Import
│
├── classes/
│   ├── GET    /
│   ├── POST   /
│   ├── GET    /:id
│   ├── PATCH  /:id
│   ├── DELETE /:id
│   ├── POST   /:id/transfer              # Transfer Students
│   ├── POST   /:id/communicate           # WhatsApp/Email/Notification
│   └── GET    /:id/export
│
├── events/
│   ├── GET    /
│   ├── POST   /
│   ├── GET    /:id
│   ├── PATCH  /:id
│   ├── DELETE /:id
│   ├── POST   /:id/copy
│   ├── GET    /:id/occurrences
│   ├── GET    /calendar-types
│   ├── POST   /calendar-types
│   └── GET    /:id/attendance
│
├── attendance/
│   ├── POST   /sessions                  # Create Session
│   ├── GET    /sessions
│   ├── GET    /sessions/:id
│   ├── POST   /sessions/:id/start
│   ├── POST   /sessions/:id/end
│   ├── POST   /sessions/:id/kiosk/scan   # Kiosk QR Scan
│   ├── POST   /sessions/:id/manual       # Manual Attendance
│   ├── POST   /offline/sync              # Offline Sync
│   └── GET    /sessions/:id/report
│
├── academic/
│   ├── GET    /years
│   ├── POST   /years
│   ├── GET    /years/current
│   ├── POST   /years/:id/archive
│   ├── GET    /years/:id/periods
│   ├── POST   /years/:id/periods
│   └── PATCH  /years/:id/periods/reorder
│
├── exams/
│   ├── GET    /
│   ├── POST   /
│   ├── GET    /:id
│   ├── PATCH  /:id
│   ├── DELETE /:id
│   ├── GET    /subjects
│   ├── POST   /subjects
│   ├── POST   /:id/grades                # Single Entry
│   ├── POST   /:id/grades/bulk           # Bulk Entry
│   ├── POST   /:id/grades/import         # Excel Import
│   └── GET    /:id/grades/export
│
├── results/
│   ├── GET    /                          # With Term Filter
│   ├── GET    /:studentId                # Student Detail
│   ├── GET    /class/:classId            # Class View
│   ├── POST   /export                    # 8 Formats
│   ├── GET    /settings
│   ├── PATCH  /settings
│   ├── POST   /corrections               # Request Correction
│   ├── GET    /corrections
│   └── PATCH  /corrections/:id           # Approve/Reject/Re-grade
│
├── missing-students/
│   ├── GET    /
│   ├── POST   /                          # 9-Section Creation
│   ├── GET    /:id
│   ├── PATCH  /:id
│   ├── DELETE /:id
│   ├── POST   /:id/toggle-status
│   ├── POST   /:id/mark-done             # Multi-user Logic
│   └── GET    /reports
│
├── liturgy/
│   ├── GET    /content
│   ├── POST   /content
│   ├── GET    /content/:id
│   ├── PATCH  /content/:id
│   ├── DELETE /content/:id
│   ├── GET    /manifest                  # Sync Manifest for Offline
│   ├── POST   /sync                      # Offline Sync
│   ├── GET    /presentation/:id
│   └── GET    /remote/signaling          # WebSocket Signaling
│
├── synaxarion/
│   ├── GET    /daily                     # Today's Reading
│   ├── GET    /daily/:copticDate
│   ├── GET    /calendar                  # Month View
│   ├── GET    /calendar/:year/:month
│   ├── POST   /convert                   # Coptic ↔ Gregorian
│   ├── GET    /saints
│   ├── GET    /saints/:slug
│   └── GET    /search                    # Advanced Search
│
├── deacons-website/
│   ├── GET    /pages
│   ├── POST   /pages
│   ├── GET    /news
│   ├── POST   /news
│   ├── GET    /events
│   ├── POST   /events
│   └── GET    /media
│
├── settings/
│   ├── GET    /general
│   ├── PATCH  /general
│   ├── GET    /academic
│   ├── PATCH  /academic
│   ├── GET    /notifications
│   ├── PATCH  /notifications
│   ├── GET    /appearance
│   └── PATCH  /appearance
│
├── notifications/
│   ├── GET    /                          # In-App Notifications
│   ├── PATCH  /:id/read
│   ├── POST   /email/send
│   ├── POST   /whatsapp/send
│   └── GET    /templates
│
├── reports/
│   ├── GET    /dashboard
│   ├── POST   /custom
│   ├── GET    /scheduled
│   ├── POST   /scheduled
│   └── GET    /export
│
├── import-export/
│   ├── POST   /members/import
│   ├── GET    /members/export
│   ├── POST   /classes/import
│   ├── GET    /classes/export
│   ├── POST   /events/import
│   ├── GET    /events/export
│   ├── GET    /qr/generate
│   └── GET    /qr/cards
│
└── activity-logs/
    ├── GET    /
    └── GET    /export
```

### 6.3 Error Response Format (RFC 7807)

```json
{
  "type": "https://api.church.com/errors/validation-error",
  "title": "Validation Failed",
  "status": 422,
  "detail": "One or more validation errors occurred",
  "instance": "/api/v1/members",
  "errors": [
    {
      "field": "nationalId",
      "message": "الرقم القومي يجب أن يكون 14 رقم",
      "code": "INVALID_FORMAT"
    },
    {
      "field": "mobile",
      "message": "رقم الموبايل يجب أن يبدأ بـ 01",
      "code": "INVALID_FORMAT"
    }
  ]
}
```

---

## 7. Database Architecture - معمارية قاعدة البيانات

### 7.1 Unified Schema Strategy

```
┌─────────────────────────────────────────────────────────────────────┐
│                    UNIFIED DATABASE SCHEMA                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  Single PostgreSQL Database + Prisma ORM                            │
│  ├── Single Schema for All 4 Applications                           │
│  ├── Multi-Church Ready (Row Level Security Ready)                  │
│  ├── Soft Deletes (Archived, Not Hard Deleted)                      │
│  ├── Audit Columns (createdAt, updatedAt, createdBy, updatedBy)     │
│  ├── Optimistic Locking (Version Field for Critical Entities)       │
│  └── Comprehensive Indexing Strategy                                │
│                                                                      │
│  Key Models:                                                         │
│  ├── Church (Multi-tenancy Root)                                    │
│   ├── User, Role, Permission (Auth & Authz)                        │
│   ├── Member, Family, MemberClass (Controller Core)                │
│   ├── Class, ClassUser (Owner/Controller/Teacher)                  │
│   ├── Event, EventOccurrence, CalendarType (Events)                │
│   ├── AttendanceSession, AttendanceRecord (Attendance)             │
│   ├── AcademicYear, AcademicPeriod (Academic)                      │
│   ├── Exam, Subject, Grade, CorrectionRequest (Exams/Results)      │
│   ├── MissingTask, MissingAssignee (Missing Students)              │
│   ├── LiturgyContent, MediaFile (Liturgy)                          │
│   ├── Feast, Fast, SaintProfile (Synaxarion)                       │
│   ├── Page, News, MediaFile (Deacons Website)                      │
│   ├── Notification, NotificationTemplate (Notifications)           │
│   ├── Report, ScheduledReport (Reports)                            │
│   ├── MediaFile, ActivityLog (Shared)                              │
│   └── Setting (Key-Value Settings)                                 │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### 7.2 Key Relationships

```
Church (1) ──────< User (N)
Church (1) ──────< Member (N)
Church (1) ──────< Class (N)
Church (1) ──────< Event (N)
Church (1) ──────< AcademicYear (N)
Church (1) ──────< LiturgyContent (N)
Church (1) ──────< Feast/Fast/Saint (N)

User (1) ──────< UserRole (N) >──── (1) Role
Role (1) ──────< RolePermission (N) >──── (1) Permission
User (1) ──────< UserPermissionOverride (N) >──── (1) Permission

Member (1) ──────< MemberClass (N) >──── (1) Class
Member (1) ──────< FamilyMember (N) >──── (1) Family
Family (1) ──────< FamilyMember (N) >──── (1) Member

Event (1) ──────< EventOccurrence (N)
Event (1) ──────< AttendanceSession (N)
AttendanceSession (1) ──────< AttendanceRecord (N) >──── (1) Member

Exam (1) ──────< Grade (N) >──── (1) Member
Exam (1) ──────< ExamClass (N) >──── (1) Class
Subject (1) ──────< Exam (N)

MissingTask (1) ──────< MissingAssignee (N) >──── (1) User
MissingTask (N) ──────< MissingTaskMember (N) >──── (1) Member

LiturgyContent (1) ──────< MediaFile (N)
Synaxarion (uses LiturgyContent where type=SYNAXARION)
```

### 7.3 Multi-Church (Multi-Tenancy) Strategy

```typescript
// Row Level Security (RLS) Ready - Future Implementation
// Current: Church ID in every query (Application-level isolation)
// Future: PostgreSQL RLS Policies

// Prisma Middleware for Automatic Church Filtering
prisma.$use(async (params, next) => {
  if (params.model && ['Member', 'Class', 'Event', ...].includes(params.model)) {
    if (params.args.where) {
      params.args.where.churchId = getCurrentChurchId();
    }
  }
  return next(params);
});
```

### 7.4 Indexing Strategy

| Table | Indexes |
|-------|---------|
| **Member** | `churchId + isActive`, `churchId + nationalIdHash`, `churchId + mobile`, `churchId + email`, `familyId`, `firstName + secondName + thirdName + fourthName` |
| **Event** | `churchId + isActive + startDate`, `calendarTypeId`, `startDate + endDate` |
| **AttendanceRecord** | `churchId + sessionId`, `memberId`, `markedAt` |
| **Grade** | `churchId + examId`, `studentId`, `classId`, `subjectId` |
| **AttendanceSession** | `churchId + status`, `eventId`, `startTime` |
| **ActivityLog** | `churchId + createdAt`, `userId`, `resourceType + resourceId` |
| **LiturgyContent** | `churchId + type + isActive`, `copticMonth + copticDay + type` |
| **Feast** | `churchId + type`, `fixedMonth + fixedDay`, `offsetFromEaster` |

---

## 8. Shared Packages Architecture

### 8.1 Package Dependency Graph

```
                    ┌─────────────────┐
                    │  @church/api-types │  (Generated from OpenAPI)
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
       ┌────────────┐ ┌────────────┐ ┌────────────┐
       │@church/api │ │@church/    │ │@church/    │
       │  -client   │ │utilities   │ │liturgical- │
       │            │ │            │ │theming     │
       └─────┬──────┘ └─────┬──────┘ └─────┬──────┘
           │               │               │
           └───────────────┼───────────────┘
                           ▼
                    ┌────────────┐
                    │@church/ui- │
                    │components  │
                    └────────────┘
```

### 8.2 Package Details

| Package | Purpose | Key Exports |
|---------|---------|-------------|
| **@church/api-types** | TypeScript Types from OpenAPI | DTOs, Enums, Interfaces, Query Keys |
| **@church/api-client** | HTTP Client + TanStack Query | `api`, `useMembersList`, `useCreateMember`, `queryKeys` |
| **@church/utilities** | Shared Logic | `copticCalendar`, `validateNationalId`, `formatDate`, `exportExcel` |
| **@church/liturgical-theming** | Seasonal Themes | `ThemeProvider`, `useLiturgicalTheme`, `SEASONS`, `cssVariables` |
| **@church/ui-components** | UI Component Library | `Button`, `DataTable`, `Modal`, `FormField`, `RichTextEditor`, `DatePicker` |
| **@church/api-types** | Generated Types | Auto-generated from NestJS OpenAPI Spec |

---

## 9. Security Architecture

### 9.1 Authentication Security

| Measure | Implementation |
|---------|----------------|
| **Password Hashing** | Argon2id (memory-hard, configurable) |
| **Access Token** | JWT RS256, 15min expiry, in Authorization Header |
| **Refresh Token** | HttpOnly Secure Cookie, 30d/1d, Rotation on each use |
| **Token Rotation** | Each refresh invalidates old, issues new pair |
| **Brute Force Protection** | 5 failed attempts → 15min lockout, IP-based |
| **Session Management** | Single session option, Device tracking |
| **Password Policy** | Min 12 chars, complexity, HaveIBeenPwned check |

### 9.2 API Security

| Measure | Implementation |
|---------|----------------|
| **Rate Limiting** | 100 req/min/user (API), 5 req/min/IP (Auth), Adaptive |
| **CORS** | Strict origins, credentials: true |
| **Security Headers** | CSP, HSTS, X-Frame-Options, X-Content-Type-Options |
| **Input Validation** | Zod schemas on all DTOs, Sanitization |
| **SQL Injection** | Prisma ORM (Parameterized queries) |
| **File Upload** | Type validation, Size limits, Virus scan (ClamAV), Outside web root |

### 9.3 Data Protection

| Measure | Implementation |
|---------|----------------|
| **Encryption at Rest** | AES-256 for backups, TLS 1.3 in transit |
| **PII Protection** | National ID hashed in DB, Encrypted sensitive fields |
| **Children Data** | Extra encryption, Restricted access, Audit trail |
| **GDPR/PDPL** | Right to deletion, Data portability, Consent tracking |
| **Audit Logging** | All sensitive actions logged with User, IP, Timestamp |

---

## 10. Infrastructure & DevOps

### 10.1 Docker Architecture

```yaml
# docker-compose.yml (Development)
services:
  postgres:
    image: postgres:18-alpine
    environment:
      POSTGRES_DB: church_db
      POSTGRES_USER: church_user
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports: ["5432:5432"]
    healthcheck: pg_isready -U church_user

  redis:
    image: redis:7-alpine
    ports: ["6379:6379"]
    volumes: [redis_data:/data]

  backend:
    build: ./backend/nestjs-api
    ports: ["3001:3001"]
    environment:
      DATABASE_URL: postgresql://church_user:${POSTGRES_PASSWORD}@postgres:5432/church_db
      REDIS_URL: redis://redis:6379
      JWT_SECRET: ${JWT_SECRET}
      JWT_REFRESH_SECRET: ${JWT_REFRESH_SECRET}
    depends_on:
      postgres: { condition: service_healthy }
      redis: { condition: service_started }
    volumes:
      - ./backend:/app
      - /app/node_modules

  frontend-controller:
    build: ./apps/controller
    ports: ["3000:3000"]
    environment:
      NEXT_PUBLIC_API_URL: http://backend:3001
    volumes:
      - ./apps/controller:/app
      - /app/node_modules
      - /app/.next

  # ... similar for other frontends

volumes:
  postgres_data:
  redis_data:
```

### 10.2 CI/CD Pipeline

```yaml
# .github/workflows/ci.yml
jobs:
  lint-and-typecheck:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
      - run: bun install
      - run: bun run lint
      - run: bun run typecheck

  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:18
        env: { POSTGRES_DB: test_db }
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
      - run: bun install
      - run: bun run test

  build:
    needs: [lint-and-typecheck, test]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
      - run: bun install
      - run: bun run build
      - uses: docker/build-push-action@v5
        with: { push: true, tags: church/app:latest }

  deploy:
    needs: build
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - run: ./deploy.sh production
```

---

## 11. Monitoring & Observability

| Layer | Tools | Metrics |
|-------|-------|---------|
| **Application** | Pino (Structured Logs), OpenTelemetry | Request latency, Error rate, Business metrics |
| **Infrastructure** | Prometheus + Grafana | CPU, Memory, Disk, Network, DB Connections |
| **Database** | pg_stat_statements, PgBouncer | Slow queries, Connection pool, Cache hit ratio |
| **Frontend** | Web Vitals, Sentry | FCP, LCP, CLS, JS Errors |
| **Business** | Custom Events | User actions, Feature usage, Conversion funnels |

### 11.1 Logging Strategy

```typescript
// Structured JSON Logging (Pino)
logger.info({
  event: 'MEMBER_CREATED',
  userId: 'usr_123',
  memberId: 'mem_456',
  churchId: 'ch_1',
  metadata: { source: 'bulk-import', batchId: 'batch_789' },
  timestamp: new Date().toISOString(),
  traceId: 'trace_abc123',
  spanId: 'span_def456'
});
```

---

## 12. Disaster Recovery & Backup

| Component | Strategy | RPO | RTO |
|-----------|----------|-----|-----|
| **PostgreSQL** | Daily Full + 6hr Incremental + WAL Archiving | 1hr | 4hr |
| **Redis** | AOF + RDB Snapshots | 1hr | 2hr |
| **File Storage (S3/MinIO)** | Cross-region Replication + Versioning | 0 | 1hr |
| **Application Code** | Git (GitHub) + Docker Images | 0 | 30min |
| **Configuration** | GitOps (Sealed Secrets) | 0 | 15min |

---

## 13. Performance Targets

| Metric | Target | Measurement |
|--------|--------|-------------|
| **API Response (p95)** | ≤ 200ms | APM |
| **Page Load (FCP)** | ≤ 3s | Web Vitals |
| **Liturgy Presentation Load** | ≤ 5s (offline) | Manual Test |
| **Concurrent Users** | 500 (Controller), 1000 (Public) | Load Test |
| **Database Query (p95)** | ≤ 100ms | pg_stat_statements |
| **Real-time Latency** | ≤ 100ms | Socket.IO Monitoring |
| **Offline Sync** | ≤ 30s | Integration Test |
| **Bundle Size (JS)** | ≤ 250KB gzipped | Bundle Analyzer |
| **Cache Hit Rate** | ≥ 90% | Redis/Next.js Metrics |

---

## 14. Development Workflow

### 14.1 Git Workflow

```
main (Protected)
  ↑
develop (Integration)
  ↑
feature/* (Feature Branches)
bugfix/* (Bug Fixes)
hotfix/* (Production Hotfixes)
release/* (Release Preparation)
```

### 14.2 Commit Convention (Conventional Commits)

```
feat(members): add 14-step member creation wizard
fix(attendance): resolve kiosk QR scan duplicate issue
refactor(auth): improve refresh token rotation logic
docs(api): update OpenAPI spec for members endpoints
chore(deps): update dependencies to latest
perf(database): add composite index for member search
test(members): add e2e tests for member creation flow
```

### 14.3 Branch Protection Rules

- **main**: Require PR, 2 approvals, CI passing, Linear history
- **develop**: Require PR, 1 approval, CI passing
- **feature/***: Require CI passing
- **No direct pushes** to main/develop

---

## 15. Migration Strategy (If Applicable)

| Phase | Activity | Timeline |
|-------|----------|----------|
| **Phase 1** | Data Discovery & Profiling | Week 1-2 |
| **Phase 2** | Schema Mapping & Transformation Rules | Week 3-4 |
| **Phase 3** | Migration Scripts Development | Week 5-6 |
| **Phase 4** | Test Migration (Staging) | Week 7 |
| **Phase 5** | Production Migration (Blue-Green) | Week 8 |
| **Phase 6** | Validation & Rollback Plan | Week 9 |

---

## 16. Appendix: Key Decisions Summary (from Phase 00-03)

| ID | Decision | Rationale |
|----|----------|-----------|
| DEC-001 | NestJS over Next.js Server Actions | User explicit requirement, Separation of concerns |
| DEC-002 | Bun over npm/yarn/pnpm | Performance, Native TypeScript, Workspaces |
| DEC-003 | Arabic Documentation | User requirement, Team accessibility |
| DEC-004 | Git main branch | Modern standard |
| DEC-005 | Bun Workspaces | Native, Fast, Compatible |
| DEC-006 | REST + Swagger | Simplicity, Tooling, Caching |
| DEC-007 | shadcn/ui Custom | Flexibility, Ownership, Arabic/RTL support |
| DEC-008 | Tailwind v4 CSS-first | No config file, Modern, Performance |
| DEC-009 | REST API (not Action Servers) | User explicit, Separation of concerns |
| DEC-010 | Skeleton Loading (3s) | UX Best Practice, 10s is too long |
| DEC-011 | Access(15min)+Refresh(30d/1d) HttpOnly | Security Best Practice |
| DEC-012 | Egyptian National ID Library | Reliability, Maintenance |
| DEC-013 | Web-based Kiosk/QR | No Native App, Browser APIs sufficient |
| DEC-014 | Apps 2/3/4 Detailed Scope | Defined in Phase 02 |
| DEC-015 | Liturgy 100% Offline | Church Environment Requirement |
| DEC-016 | BroadcastChannel for Multi-screen | Native, No Server Required |
| DEC-017 | Shared Coptic Calendar Algorithm | Consistency, Single Source of Truth |
| DEC-018 | Synaxarion Data from Liturgy | DRY, Single Source of Truth |
| DEC-019 | Multi-language per App | App-specific Requirements |
| DEC-020 | Mobile Web Remote Control | No Native App, Local Network |
| DEC-021 | High Contrast for Liturgy | Projector/Display Readability |
| DEC-022 | Modal (Desktop) / Sheet (Mobile) | UX Best Practice from .docx |
| DEC-023 | Liturgical Theming (10 Seasons) | User Request, Cultural Relevance |

---

## 17. Next Steps (Phase 05 - Database Design)

بناءً على هذه المعمارية، المرحلة القادمة (Phase 05) ستقوم بـ:

1. **تفصيل Prisma Schema الكامل** مع جميع Models، Relations، Enums
2. **ERD Diagram** باستخدام Mermaid
3. **Indexing Strategy** مفصلة لكل جدول
5. **Migration Strategy** و Naming Conventions
6. **Seed Data** للـ Development/Testing
7. **Soft Delete Strategy** و Audit Columns
8. **RLS Policies** للـ Multi-tenancy المستقبلي

---

*تم إنشاؤه في: 2026-11-27 | Phase 04 - System Architecture*
