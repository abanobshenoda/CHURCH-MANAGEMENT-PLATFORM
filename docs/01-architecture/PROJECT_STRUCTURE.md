# Project Structure - هيكل المشروع

> **المرحلة**: Phase 04 - System Architecture
> **التاريخ**: 2026-11-27
> **الحالة**: مسودة للمراجعة

---

## 1. Root Directory Structure

```
church-management-platform/
├── apps/                           # Next.js Applications (Frontend)
│   ├── controller/                 # تطبيق تحكم الشمامسة (School Management)
│   ├── deacons-website/            # موقع الشمامسة العام
│   ├── liturgy-presentation/       # عرض الليتورجيا (Church Displays)
│   └── synaxarion-website/         # موقع السينكسار
│
├── packages/                       # Shared Packages (Monorepo)
│   ├── ui-components/              # @church/ui-components
│   ├── liturgical-theming/         # @church/liturgical-theming
│   ├── api-client/                 # @church/api-client
│   ├── utilities/                  # @church/utilities
│   └── api-types/                  # @church/api-types
│
├── backend/                        # NestJS Backend
│   └── nestjs-api/
│
├── docker/                         # Docker Configurations
│   ├── docker-compose.yml          # Development
│   ├── docker-compose.dev.yml      # Development Override
│   ├── docker-compose.prod.yml     # Production
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   └── .dockerignore
│
├── docs/                           # Documentation (All Phases)
│   ├── 00-overview/
│   ├── 01-architecture/
│   ├── 02-database/
│   ├── 03-applications/
│   ├── 04-features/
│   ├── 05-design-system/
│   ├── 06-packages/
│   ├── 07-utils/
│   ├── 08-devops/
│   ├── 09-testing/
│   ├── 10-security/
│   ├── 11-roadmap/
│   └── 12-project-management/
│
├── .github/                        # GitHub Workflows & Templates
│   ├── workflows/
│   │   ├── ci.yml
│   │   ├── cd.yml
│   │   └── dependabot.yml
│   ├── ISSUE_TEMPLATE/
│   └── PULL_REQUEST_TEMPLATE.md
│
├── .vscode/                        # VS Code Settings
│   ├── settings.json
│   ├── extensions.json
│   └── launch.json
│
├── turbo.json                      # Turborepo Configuration
├── package.json                    # Root Package.json (Workspaces)
├── tsconfig.base.json              # Base TypeScript Config
├── .eslintrc.js                    # ESLint Config
├── .prettierrc                     # Prettier Config
├── .gitignore
├── .env.example                    # Environment Variables Template
├── README.md
└── CHANGELOG.md
```

---

## 2. Apps Directory Structure (Per Next.js App)

```
apps/controller/ (مثال - ينطبق على جميع التطبيقات)
├── src/
│   ├── app/                        # Next.js App Router
│   │   ├── (auth)/                 # Route Group: Authentication
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   ├── forgot-password/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   │
│   │   ├── (dashboard)/            # Route Group: Protected Routes
│   │   │   ├── layout.tsx          # Dashboard Layout with Sidebar/Header
│   │   │   ├── page.tsx            # Dashboard Overview
│   │   │   ├── members/
│   │   │   │   ├── page.tsx        # List
│   │   │   │   ├── add/
│   │   │   │   ├── [id]/
│   │   │   │   │   ├── page.tsx    # Detail
│   │   │   │   │   ├── edit/
│   │   │   │   │   ├── grades/
│   │   │   │   │   ├── attendance/
│   │   │   │   │   ├── missing/
│   │   │   │   │   └── family/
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
│   │   │
│   │   ├── api/                    # Next.js API Routes (إذا لزم)
│   │   │   └── webhooks/
│   │   │
│   │   ├── layout.tsx              # Root Layout
│   │   ├── page.tsx                # Landing Page / Redirect
│   │   ├── globals.css             # Global Styles + CSS Variables
│   │   └── providers.tsx           # All Providers Wrapper
│   │
│   ├── components/                 # App-Specific Components
│   │   ├── ui/                     # Extended UI Components
│   │   ├── forms/                  # Form Components
│   │   ├── tables/                 # Table Components
│   │   ├── charts/                 # Chart Components
│   │   └── modals/                 # Modal Components
│   │
│   ├── hooks/                      # Custom React Hooks
│   │   ├── useAuth.ts
│   │   ├── useMembers.ts
│   │   ├── useAttendance.ts
│   │   ├── useClasses.ts
│   │   ├── useEvents.ts
│   │   ├── useExams.ts
│   │   ├── useResults.ts
│   │   └── useMissingStudents.ts
│   │
│   ├── lib/                        # Utilities & Configuration
│   │   ├── api-client.ts           # Configured Ky Instance
│   │   ├── query-client.ts         # TanStack Query Client
│   │   ├── auth.ts                 # Auth Helpers
│   │   ├── permissions.ts          # Permission Helpers
│   │   ├── date-utils.ts           # Date Formatting
│   │   └── constants.ts            # App Constants
│   │
│   ├── providers/                  # React Context Providers
│   │   ├── QueryProvider.tsx
│   │   ├── ApiProvider.tsx
│   │   ├── AuthProvider.tsx
│   │   ├── ThemeProvider.tsx
│   │   ├── RTLProvider.tsx
│   │   └── LiturgicalThemeProvider.tsx
│   │
│   ├── styles/                     # Styles
│   │   ├── globals.css             # Tailwind v4 + CSS Variables
│   │   └── variables.css           # CSS Variables for Theming
│   │
│   └── types/                      # TypeScript Types
│       ├── api.ts
│       ├── member.ts
│       ├── class.ts
│       ├── event.ts
│       └── ...
│
├── public/                         # Static Assets
│   ├── fonts/
│   ├── images/
│   └── icons/
│
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts              # Minimal (CSS-first)
├── next-env.d.ts
└── .env.local
```

---

## 3. Packages Directory Structure

### 3.1 @church/ui-components

```
packages/ui-components/
├── src/
│   ├── index.ts                    # Barrel Exports
│   ├── components/
│   │   ├── primitives/             # Radix UI Based Primitives
│   │   │   ├── button/
│   │   │   ├── input/
│   │   │   ├── select/
│   │   │   ├── checkbox/
│   │   │   ├── radio/
│   │   │   ├── switch/
│   │   │   ├── dialog/
│   │   │   ├── sheet/
│   │   │   ├── drawer/
│   │   │   ├── popover/
│   │   │   ├── tooltip/
│   │   │   ├── tabs/
│   │   │   ├── accordion/
│   │   │   ├── separator/
│   │   │   ├── scroll-area/
│   │   │   ├── avatar/
│   │   │   ├── badge/
│   │   │   ├── label/
│   │   │   ├── skeleton/
│   │   │   └── ...
│   │   │
│   │   ├── composite/              # Composite Components
│   │   │   ├── data-table/
│   │   │   ├── form-field/
│   │   │   ├── rich-text-editor/
│   │   │   ├── date-picker/
│   │   │   ├── file-upload/
│   │   │   ├── qr-code/
│   │   │   ├── qr-scanner/
│   │   │   ├── national-id-input/
│   │   │   ├── coptic-date-display/
│   │   │   ├── liturgical-indicator/
│   │   │   ├── high-contrast-toggle/
│   │   │   ├── font-scaler/
│   │   │   ├── kiosk-wrapper/
│   │   │   └── chart-wrappers/
│   │   │
│   │   ├── layout/                 # Layout Components
│   │   │   ├── app-layout/
│   │   │   ├── dashboard-layout/
│   │   │   ├── auth-layout/
│   │   │   └── presentation-layout/
│   │   │
│   │   ├── providers/              # Context Providers
│   │   │   ├── theme-provider/
│   │   │   ├── rtl-provider/
│   │   │   ├── toast-provider/
│   │   │   └── query-provider/
│   │   │
│   │   └── hooks/                  # Shared Hooks
│   │       ├── use-modal.ts
│   │   ├── use-bottom-sheet.ts
│   │   ├── use-toast.ts
│   │   ├── use-debounce.ts
│   │   ├── use-media-query.ts
│   │   ├── use-broadcast-channel.ts
│   │   ├── use-offline-queue.ts
│   │   └── use-optimistic-update.ts
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   ├── animations.css
│   │   └── scrollbar.css
│   │
│   ├── utils/
│   │   ├── cn.ts                   # clsx + tailwind-merge
│   │   ├── formatters.ts
│   │   ├── validators.ts
│   │   └── constants.ts
│   │
│   └── types/
│       ├── component-props.ts
│       └── theme.ts
│
├── .storybook/                     # Storybook Configuration
│   ├── main.ts
│   ├── preview.ts
│   └── themes.ts
│
├── package.json
├── tsconfig.json
├── tailwind.css                    # Tailwind v4 CSS-first
├── turbo.json
└── package.json
```

### 3.2 @church/liturgical-theming

```
packages/liturgical-theming/
├── src/
│   ├── index.ts
│   ├── types.ts
│   ├── seasons.ts                  # 10 Liturgical Seasons Definition
│   ├── coptic-calendar.ts          # Coptic Calendar Algorithm
│   ├── css-variables.ts            # CSS Variables Generation
│   ├── theme-provider.tsx          # React Context + Provider
│   ├── hooks/
│   │   ├── use-liturgical-theme.ts
│   │   ├── use-theme-preference.ts
│   │   └── use-high-contrast.ts
│   ├── components/
│   │   ├── seasonal-indicator.tsx
│   │   ├── theme-preference-selector.tsx
│   │   ├── high-contrast-toggle.tsx
│   │   └── feast-day-banner.tsx
│   └── admin/
│       ├── theme-builder.tsx
│       ├── color-picker.tsx
│       └── theme-preview.tsx
├── styles/
│   └── globals.css
├── package.json
└── tsconfig.json
```

### 3.3 @church/api-client

```
packages/api-client/
├── src/
│   ├── index.ts
│   ├── client/
│   │   ├── ky-client.ts
│   │   ├── axios-client.ts
│   │   ├── interceptors/
│   │   │   ├── auth.interceptor.ts
│   │   │   ├── refresh.interceptor.ts
│   │   │   ├── error.interceptor.ts
│   │   │   └── offline.interceptor.ts
│   │   └── index.ts
│   ├── queries/                    # TanStack Query Hooks
│   │   ├── auth/
│   │   ├── members/
│   │   ├── classes/
│   │   ├── events/
│   │   ├── attendance/
│   │   ├── exams/
│   │   ├── results/
│   │   ├── missing-students/
│   │   ├── liturgy/
│   │   ├── synaxarion/
│   │   └── deacons/
│   ├── mutations/
│   │   ├── auth/
│   │   ├── members/
│   │   ├── classes/
│   │   ├── events/
│   │   ├── attendance/
│   │   ├── exams/
│   │   └── ...
│   ├── types/
│   │   ├── api-types.ts
│   │   ├── query-keys.ts
│   │   └── error-types.ts
│   ├── hooks/
│   │   ├── use-api-client.ts
│   │   ├── use-offline-queue.ts
│   │   └── use-optimistic-update.ts
│   └── providers/
│       ├── QueryProvider.tsx
│       └── ApiProvider.tsx
├── package.json
└── tsconfig.json
```

### 3.4 @church/utilities

```
packages/utilities/
├── src/
│   ├── index.ts
│   ├── date/
│   │   ├── coptic-calendar.ts
│   │   ├── gregorian.ts
│   │   ├── hijri.ts
│   │   ├── formatting.ts
│   │   ├── parsing.ts
│   │   ├── ranges.ts
│   │   └── constants.ts
│   ├── validation/
│   │   ├── schemas.ts
│   │   ├── egyptian-national-id.ts
│   │   ├── phone.ts
│   │   ├── email.ts
│   │   ├── password.ts
│   │   └── common.ts
│   ├── file/
│   │   ├── upload.ts
│   │   ├── download.ts
│   │   ├── optimization.ts
│   │   └── mime-types.ts
│   ├── export/
│   │   ├── excel.ts
│   │   ├── pdf.ts
│   │   ├── csv.ts
│   │   └── qr.ts
│   ├── import/
│   │   ├── excel.ts
│   │   ├── csv.ts
│   │   └── templates.ts
│   ├── notification/
│   │   ├── email.ts
│   │   ├── whatsapp.ts
│   │   ├── sms.ts
│   │   └── push.ts
│   ├── error/
│   │   ├── api-error.ts
│   │   ├── app-error.ts
│   │   ├── error-codes.ts
│   │   └── handling.ts
│   ├── constants/
│   │   ├── church.ts
│   │   ├── liturgical.ts
│   │   ├── academic.ts
│   │   └── ui.ts
│   ├── helpers/
│   │   ├── string.ts
│   │   ├── array.ts
│   │   ├── object.ts
│   │   ├── number.ts
│   │   ├── color.ts
│   │   └── async.ts
│   └── types/
│       ├── common.ts
│       ├── date.ts
│       ├── api.ts
│       └── utility.ts
├── package.json
└── tsconfig.json
```

### 3.5 @church/api-types

```
packages/api-types/
├── src/
│   ├── index.ts
│   ├── auth/
│   ├── members/
│   ├── classes/
│   ├── events/
│   ├── attendance/
│   ├── exams/
│   ├── results/
│   ├── missing-students/
│   ├── liturgy/
│   ├── synaxarion/
│   ├── deacons/
│   ├── common/
│   │   ├── pagination.ts
│   │   ├── api-error.ts
│   │   └── query-params.ts
│   └── generated/                  # Auto-generated from OpenAPI
│       └── index.ts
├── scripts/
│   └── generate-types.ts           # Generates from OpenAPI Spec
├── package.json
└── tsconfig.json
```

---

## 4. Backend Directory Structure

```
backend/nestjs-api/
├── src/
│   ├── app.module.ts
│   ├── main.ts
│   │
│   ├── common/
│   │   ├── decorators/
│   │   │   ├── current-user.decorator.ts
│   │   │   ├── permissions.decorator.ts
│   │   │   └── roles.decorator.ts
│   │   ├── guards/
│   │   │   ├── jwt-auth.guard.ts
│   │   │   ├── refresh-token.guard.ts
│   │   │   ├── roles.guard.ts
│   │   │   └── permissions.guard.ts
│   │   ├── interceptors/
│   │   │   ├── transform.interceptor.ts
│   │   │   ├── cache.interceptor.ts
│   │   │   └── logging.interceptor.ts
│   │   ├── filters/
│   │   │   └── global-exception.filter.ts
│   │   ├── pipes/
│   │   │   └── zod-validation.pipe.ts
│   │   ├── middleware/
│   │   │   ├── request-id.middleware.ts
│   │   │   └── logging.middleware.ts
│   │   └── decorators/
│   │       └── resource-permission.decorator.ts
│   │
│   ├── config/
│   │   ├── app.config.ts
│   │   ├── database.config.ts
│   │   ├── jwt.config.ts
│   │   ├── redis.config.ts
│   │   ├── email.config.ts
│   │   └── whatsapp.config.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── roles/
│   │   ├── members/
│   │   ├── classes/
│   │   ├── events/
│   │   ├── attendance/
│   │   ├── academic/
│   │   ├── exams/
│   │   ├── results/
│   │   ├── missing-students/
│   │   ├── liturgy/
│   │   ├── synaxarion/
│   │   ├── deacons-website/
│   │   ├── notifications/
│   │   ├── reports/
│   │   ├── settings/
│   │   ├── import-export/
│   │   └── activity-logs/
│   │
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── seed.ts
│   │
│   └── utils/
│       ├── coptic-calendar.ts
│       ├── date-utils.ts
│       ├── validation.ts
│       └── encryption.ts
│
├── test/
├── package.json
├── tsconfig.json
├── nest-cli.json
├── .env.example
└── README.md
```

---

## 5. Docker Directory Structure

```
docker/
├── docker-compose.yml              # Base Configuration
├── docker-compose.dev.yml          # Development Override
├── docker-compose.prod.yml         # Production Override
├── docker-compose.test.yml         # Testing Override
├── Dockerfile.backend              # NestJS Backend
├── Dockerfile.frontend             # Next.js Frontend (Multi-stage)
├── Dockerfile.postgres             # Custom Postgres (if needed)
├── .dockerignore
├── nginx/
│   ├── nginx.conf
│   └── conf.d/
│       ├── frontend.conf
│       └── backend.conf
├── postgres/
│   ├── init/
│   │   ├── 01-extensions.sql
│   │   └── 02-permissions.sql
│   └── backup/
│       └── backup.sh
└── redis/
    └── redis.conf
```

---

## 6. Documentation Directory Structure

```
docs/
├── 00-overview/
│   ├── PROJECT_DESCRIPTION.md
│   ├── PROJECT_AUDIT.md
│   ├── EXISTING_FEATURES.md
│   ├── TECHNICAL_DEBT.md
│   ├── FUNCTIONAL_REQUIREMENTS.md
│   ├── NON_FUNCTIONAL_REQUIREMENTS.md
│   ├── USER_ROLES.md
│   ├── USER_JOURNEYS.md
│   ├── SCOPE_AND_REQUIREMENTS.md
│   ├── GLOSSARY.md
│   └── PROJECT_DECISIONS.md
│
├── 01-architecture/
│   ├── SYSTEM_ARCHITECTURE.md
│   ├── PROJECT_STRUCTURE.md
│   ├── FRONTEND_ARCHITECTURE.md
│   ├── BACKEND_ARCHITECTURE.md
│   ├── API_ARCHITECTURE.md
│   ├── AUTHENTICATION_ARCHITECTURE.md
│   ├── AUTHORIZATION_ARCHITECTURE.md
│   ├── DATA_FLOW.md
│   └── SHARED_PACKAGES.md
│
├── 02-database/
│   ├── DATABASE_OVERVIEW.md
│   ├── DATABASE_SCHEMA.md
│   ├── ERD.md
│   ├── RELATIONSHIPS.md
│   ├── INDEXING_STRATEGY.md
│   ├── DATA_INTEGRITY.md
│   └── DATABASE_MIGRATIONS.md
│
├── 03-applications/
│   ├── 01-controller/
│   │   ├── OVERVIEW.md
│   │   ├── DASHBOARD.md
│   │   ├── MEMBERS.md
│   │   ├── FAMILIES.md
│   │   ├── CLASSES.md
│   │   ├── EVENTS.md
│   │   ├── ATTENDANCE.md
│   │   ├── ACADEMIC_YEARS.md
│   │   ├── ACADEMIC_PLANNING.md
│   │   ├── MISSING_STUDENTS.md
│   │   ├── EXAMS.md
│   │   ├── GRADES.md
│   │   ├── RESULTS.md
│   │   ├── RESULT_CORRECTION.md
│   │   ├── USERS.md
│   │   ├── ROLES_PERMISSIONS.md
│   │   ├── NOTIFICATIONS.md
│   │   ├── REPORTS.md
│   │   ├── CALENDAR.md
│   │   └── SETTINGS.md
│   │
│   ├── 02-deacons/
│   │   ├── OVERVIEW.md
│   │   ├── PAGES.md
│   │   ├── FEATURES.md
│   │   └── CONTENT_MANAGEMENT.md
│   │
│   ├── 03-liturgy/
│   │   ├── OVERVIEW.md
│   │   ├── PRESENTATION.md
│   │   ├── DISPLAY_MODES.md
│   │   └── CONTENT_MANAGEMENT.md
│   │
│   └── 04-synaxarion/
│       ├── OVERVIEW.md
│       ├── CONTENT_STRUCTURE.md
│       ├── SEARCH.md
│       └── CONTENT_MANAGEMENT.md
│
├── 04-features/
│   ├── FEATURE_CATALOG.md
│   ├── BUSINESS_RULES.md
│   ├── FEATURE_DEPENDENCY_MAP.md
│   └── [subdirectories per feature]/
│
├── 05-design-system/
│   ├── DESIGN_SYSTEM.md
│   ├── COMPONENTS.md
│   ├── RESPONSIVE_DESIGN.md
│   ├── RTL_LTR.md
│   ├── ACCESSIBILITY.md
│   └── STITCH_PROMPTS/
│
├── 06-packages/
│   ├── PACKAGES_OVERVIEW.md
│   ├── FRONTEND_PACKAGES.md
│   ├── BACKEND_PACKAGES.md
│   ├── DEVELOPMENT_PACKAGES.md
│   └── PACKAGE_INSTALLATION.md
│
├── 07-utils/
│   ├── SHARED_UTILITIES.md
│   ├── DATE_UTILITIES.md
│   ├── VALIDATION_UTILITIES.md
│   ├── FILE_UTILITIES.md
│   ├── EXPORT_UTILITIES.md
│   ├── IMPORT_UTILITIES.md
│   ├── NOTIFICATION_UTILITIES.md
│   ├── API_CLIENT.md
│   └── ERROR_HANDLING.md
│
├── 08-devops/
│   ├── DEVELOPMENT_SETUP.md
│   ├── BUN_SETUP.md
│   ├── GIT_WORKFLOW.md
│   ├── BRANCH_STRATEGY.md
│   ├── COMMIT_CONVENTIONS.md
│   ├── DOCKER_SETUP.md
│   ├── DOCKER_COMMANDS.md
│   ├── ENVIRONMENT_VARIABLES.md
│   ├── DEPLOYMENT.md
│   ├── CI_CD.md
│   └── BACKUP_RESTORE.md
│
├── 09-testing/
│   ├── TESTING_STRATEGY.md
│   ├── UNIT_TESTING.md
│   ├── INTEGRATION_TESTING.md
│   ├── E2E_TESTING.md
│   └── QUALITY_CHECKLIST.md
│
├── 10-security/
│   ├── SECURITY_OVERVIEW.md
│   ├── AUTH_SECURITY.md
│   ├── DATA_PROTECTION.md
│   ├── API_SECURITY.md
│   └── PERMISSIONS_SECURITY.md
│
├── 11-roadmap/
│   ├── MASTER_ROADMAP.md
│   ├── DEVELOPMENT_PHASES.md
│   ├── SUBPHASES.md
│   ├── TASK_BREAKDOWN.md
│   ├── DEPENDENCIES.md
│   ├── MILESTONES.md
│   └── PROGRESS_TRACKER.md
│
└── 12-project-management/
    ├── DEVELOPMENT_GUIDELINES.md
    ├── CODING_STANDARDS.md
    ├── DEFINITION_OF_DONE.md
    ├── CHANGELOG.md
    ├── PROJECT_PROGRESS.md
    ├── PROJECT_DECISIONS.md
    └── CLAUDE_MEMORY.md
```

---

## 7. Key Configuration Files

### 7.1 Root package.json

```json
{
  "name": "church-management-platform",
  "version": "1.0.0",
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
    "typecheck": "turbo run typecheck",
    "db:push": "turbo run db:push",
    "db:migrate": "turbo run db:migrate",
    "db:seed": "turbo run db:seed",
    "db:studio": "turbo run db:studio",
    "generate:types": "turbo run generate:types",
    "storybook": "turbo run storybook",
    "clean": "turbo run clean && rm -rf node_modules .turbo",
    "format": "prettier --write \"**/*.{ts,tsx,json,md}\""
  },
  "devDependencies": {
    "turbo": "latest",
    "typescript": "latest",
    "eslint": "latest",
    "prettier": "latest",
    "@types/node": "latest",
    "@typescript-eslint/eslint-plugin": "latest",
    "@typescript-eslint/parser": "latest",
    "eslint-config-prettier": "latest",
    "eslint-plugin-prettier": "latest",
    "eslint-plugin-react": "latest",
    "eslint-plugin-react-hooks": "latest",
    "eslint-plugin-tailwindcss": "latest"
  },
  "engines": {
    "node": ">=20.0.0",
    "bun": ">=1.0.0"
  },
  "packageManager": "bun@1.0.0"
}
```

### 7.2 turbo.json

```json
{
  "$schema": "https://turbo.build/schema.json",
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**", "!.next/cache/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "test": {
      "dependsOn": [],
      "outputs": ["coverage/**"]
    },
    "lint": {
      "dependsOn": []
    },
    "typecheck": {
      "dependsOn": []
    },
    "db:push": {
      "dependsOn": []
    },
    "db:migrate": {
      "dependsOn": []
    },
    "db:seed": {
      "dependsOn": []
    },
    "generate:types": {
      "dependsOn": ["backend/nestjs-api#build"]
    },
    "clean": {
      "cache": false
    }
  },
  "globalEnv": ["NODE_ENV", "DATABASE_URL", "JWT_SECRET"],
  "globalDependencies": [".env*"]
}
```

### 7.3 tsconfig.base.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "preserve",
    "strict": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "baseUrl": ".",
    "paths": {
      "@church/ui-components": ["packages/ui-components/src"],
      "@church/liturgical-theming": ["packages/liturgical-theming/src"],
      "@church/api-client": ["packages/api-client/src"],
      "@church/utilities": ["packages/utilities/src"],
      "@church/api-types": ["packages/api-types/src"]
    },
    "plugins": [
      { "name": "next" },
      { "name": "typescript-eslint" }
    ]
  },
  "exclude": ["node_modules", "dist", "build", ".next", ".turbo"]
}
```

---

## 8. Environment Variables

### 8.1 .env.example (Root)

```bash
# Application
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3001

# Database
DATABASE_URL=postgresql://church_user:password@localhost:5432/church_db?schema=public
POSTGRES_USER=church_user
POSTGRES_PASSWORD=secure_password
POSTGRES_DB=church_db

# Redis
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY_LONG=30d
JWT_REFRESH_EXPIRY_SHORT=1d

# Email
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=your-sendgrid-api-key
EMAIL_FROM=noreply@church.com
EMAIL_FROM_NAME="Church Management"

# WhatsApp
WHATSAPP_API_URL=https://graph.facebook.com/v18.0
WHATSAPP_PHONE_NUMBER_ID=your-phone-number-id
WHATSAPP_ACCESS_TOKEN=your-whatsapp-access-token
WHATSAPP_VERIFY_TOKEN=your-verify-token

# File Storage
STORAGE_TYPE=local  # or s3, minio
AWS_S3_BUCKET=church-files
AWS_S3_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
MINIO_ENDPOINT=http://localhost:9000

# Coptic Calendar
COPTIC_CALENDAR_EPOCH=284-08-29

# Feature Flags
FEATURE_LITURGICAL_THEMING=true
FEATURE_OFFLINE_SYNC=true
FEATURE_MULTI_SCREEN=true
FEATURE_WHATSAPP=true
FEATURE_PUSH_NOTIFICATIONS=false

# Monitoring
SENTRY_DSN=
LOG_LEVEL=debug
```

---

## 9. Git Ignore Rules

### 9.1 .gitignore (Root)

```gitignore
# Dependencies
node_modules/
.pnp
.pnp.js

# Build Outputs
dist/
build/
.next/
out/
*.tsbuildinfo

# Turbo
.turbo/

# Environment
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# Testing
coverage/
.nyc_output/

# Database
*.sqlite
*.db

# Docker
docker-compose.override.yml

# Misc
*.pem
.vercel
.netlify

# Turbo Repo
.turbo/
```

---

## 10. Summary

| Category | Count | Description |
|----------|-------|-------------|
| **Applications** | 4 | Next.js Apps (Controller, Deacons, Liturgy, Synaxarion) |
| **Shared Packages** | 5 | UI Components, Liturgical Theming, API Client, Utilities, API Types |
| **Backend** | 1 | NestJS API with 18 Modules |
| **Documentation** | 120+ | Markdown Files in 12 Categories |
| **Configuration** | 10+ | Package.json, Turbo, TSConfig, Docker, Git, Env |
| **Docker** | 5+ | Compose Files, Dockerfiles, Nginx, Postgres, Redis |

هذا الهيكل يدعم:
- ✅ Independent Deployment لكل تطبيق
- ✅ Shared Code عبر Packages
- ✅ Type Safety عبر API Types
- ✅ Scalability عبر Monorepo + Turborepo
- ✅ Developer Experience مع Tooling موحد
- ✅ CI/CD Ready مع GitHub Actions
- ✅ Docker Ready للـ Development/Production

---

*تم إنشاؤه في: 2026-11-27 | Phase 04 - System Architecture*
