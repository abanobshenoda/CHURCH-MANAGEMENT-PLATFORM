# Bun Setup & Configuration Guide - دليل إعداد وتهيئة Bun

> **المرحلة**: Phase 07 - Packages & Installation
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: PACKAGE_LIST.md، PACKAGE_INSTALLATION.md، DEVELOPMENT_SETUP.md

---

## 1. Overview - نظرة عامة

هذا الدليل يغطي إعداد **Bun** كـ Package Manager و Runtime رئيسي لمشروع **Church Management Platform**، مع التركيز على الأداء، التكوين المتقدم، وأفضل الممارسات.

---

## 2. Why Bun? - لماذا Bun؟

### 2.1 Performance Comparison

| العملية | npm | yarn | pnpm | **Bun** |
|----------|-----|------|------|---------|
| **Install (Cold)** | ~45s | ~38s | ~25s | **~6s** |
| **Install (Warm)** | ~12s | ~8s | ~4s | **~1.5s** |
| **Run Script** | ~800ms | ~600ms | ~400ms | **~50ms** |
| **TypeScript Run** | عبر ts-node | عبر ts-node | عبر ts-node | **Native** |
| **Test Runner** | Jest | Jest | Vitest | **Built-in** |
| **Bundler** | Webpack/Vite | Webpack/Vite | Vite | **Built-in** |

### 2.2 Key Features for This Project

| الميزة | الاستخدام في المشروع |
|---------|---------------------|
| **Native TypeScript** | لا حاجة لـ ts-node في الـ Backend |
| **Workspaces** | Monorepo Management أصلي |
| **Test Runner** | Vitest Compatible، Built-in |
| **Bundler** | Next.js يستخدم Turbopack، Bun يدعمه |
| **Node.js APIs** | Compatible 100% مع Node.js APIs |
| **SQLite/PostgreSQL** | Drivers أصلية سريعة |

---

## 3. Installation & Version Management

### 3.1 Installation Methods

```bash
# Official Installer (Recommended)
curl -fsSL https://bun.sh/install | bash

# Version Specific
curl -fsSL https://bun.sh/install | bash -s "bun-v1.1.0"

# Homebrew (macOS/Linux)
brew install oven-sh/bun/bun

# Windows (PowerShell Admin)
irm bun.sh/install.ps1 | iex

# Via npm (if already have Node)
npm install -g bun

# Docker
# FROM oven/bun:1.1-alpine
```

### 3.2 Version Management

```bash
# Check Current Version
bun --version

# Upgrade to Latest Stable
bun upgrade

# Upgrade to Canary (Latest Features)
bun upgrade --canary

# Specific Version
bun upgrade --version 1.1.0

# Downgrade
bun upgrade --version 1.0.0

# List Available Versions
bun upgrade --list
```

### 3.3 Shell Completion

```bash
# Bash
bun completions > ~/.bash_completion.d/bun

# Zsh
bun completions > ~/.zsh/completions/_bun

# Fish
bun completions > ~/.config/fish/completions/bun.fish

# PowerShell
bun completions > bun.ps1
# ثم أضف للـ Profile
```

---

## 4. Configuration Files

### 4.1 bunfig.toml (Root Configuration)

أنشئ ملف `bunfig.toml` في جذر المشروع:

```toml
# bunfig.toml - Bun Configuration
[install]
# Workspace settings
workspaces = ["apps/*", "packages/*", "backend/nestjs-api"]

# Cache settings
cache-dir = ".bun-cache"
# registry = "https://registry.npmjs.org/"

# Linking strategy
# "hardlinked" = faster, uses hardlinks
# "copy" = copies files
# "symlinked" = uses symlinks
link = "hardlinked"

# Save exact versions
save-exact = true

# Dry run by default for safety
# dry-run = false

[install.scopes]
# Private registry for church packages (if any)
# "@church" = "https://npm.church.org/"

[run]
# Default shell
shell = ["/bin/bash", "-c"]

# Environment variables for all scripts
[env]
NODE_ENV = "development"
TURBO_TELEMETRY_DISABLED = "1"

[test]
# Test runner settings
root = "."
environment = "jsdom"
include = ["**/*.{test,spec}.{ts,tsx}"]
exclude = ["node_modules", "dist", ".next", "e2e"]
coverage = true
coverageProvider = "v8"
reporter = ["text", "json", "html", "lcov"]
globals = true

[build]
# Build settings
target = "node"
outdir = "dist"
splitting = true
sourcemap = "external"
minify = true
target = "node20"

[serve]
# Development server
port = 3000
hostname = "localhost"
```

### 4.2 Package.json Scripts Optimization

```json
{
  "scripts": {
    "dev": "turbo run dev --concurrency=10",
    "build": "turbo run build --concurrency=5",
    "test": "turbo run test --concurrency=5",
    "lint": "turbo run lint --concurrency=5",
    "typecheck": "turbo run typecheck --concurrency=5",
    
    "db:generate": "turbo run db:generate --concurrency=1",
    "db:push": "turbo run db:push --concurrency=1",
    "db:migrate": "turbo run db:migrate --concurrency=1",
    "db:seed": "turbo run db:seed --concurrency=1",
    
    "generate:types": "turbo run generate:types --concurrency=1",
    "storybook": "turbo run storybook --concurrency=1",
    
    "clean": "turbo run clean && rm -rf node_modules .turbo bun.lockb",
    "format": "prettier --write \"**/*.{ts,tsx,json,md,css}\" --cache",
    "format:check": "prettier --check \"**/*.{ts,tsx,json,md,css}\" --cache"
  }
}
```

### 4.3 Environment-Specific Configs

```toml
# bunfig.development.toml
[env]
NODE_ENV = "development"
LOG_LEVEL = "debug"
DATABASE_URL = "postgresql://church_user:password@localhost:5432/church_db"
REDIS_URL = "redis://localhost:6379"
NEXT_PUBLIC_API_URL = "http://localhost:3001"
NEXT_PUBLIC_APP_URL = "http://localhost:3000"

# bunfig.staging.toml
[env]
NODE_ENV = "staging"
LOG_LEVEL = "info"
DATABASE_URL = "postgresql://user:pass@staging-db:5432/church_db"
REDIS_URL = "redis://staging-redis:6379"
NEXT_PUBLIC_API_URL = "https://api-staging.church.com"
NEXT_PUBLIC_APP_URL = "https://staging.church.com"

# bunfig.production.toml
[env]
NODE_ENV = "production"
LOG_LEVEL = "warn"
DATABASE_URL = "postgresql://user:pass@prod-db:5432/church_db"
REDIS_URL = "redis://prod-redis:6379"
NEXT_PUBLIC_API_URL = "https://api.church.com"
NEXT_PUBLIC_APP_URL = "https://church.com"
```

---

## 5. Monorepo Workspace Configuration

### 5.1 Workspace Structure

```
church-management-platform/
├── package.json              # Root package.json with workspaces
├── bunfig.toml               # Bun config
├── turbo.json                # Turbo config
├── tsconfig.base.json        # TypeScript base config
├── apps/
│   ├── controller/           # Next.js App (Port 3000)
│   ├── deacons-website/      # Next.js App (Port 3002)
│   ├── liturgy-presentation/ # Next.js App (Port 3003)
│   └── synaxarion-website/   # Next.js App (Port 3004)
├── packages/
│   ├── ui-components/        # Shared UI Library
│   ├── liturgical-theming/   # Liturgical Theming
│   ├── api-client/           # API Client + TanStack Query
│   ├── utilities/            # Shared Utilities
│   └── api-types/            # Generated API Types
├── backend/
│   └── nestjs-api/           # NestJS Backend (Port 3001)
├── bun.lockb                 # Lockfile
└── turbo.json                # Turbo config
```

### 5.2 Root package.json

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
    "generate:types": "turbo run generate:types",
    "clean": "turbo run clean && rm -rf node_modules .turbo bun.lockb",
    "format": "prettier --write \"**/*.{ts,tsx,json,md,css}\""
  },
  "devDependencies": {
    "turbo": "^2.0.0",
    "typescript": "^5.5.0",
    "eslint": "^8.57.0",
    "prettier": "^3.3.0",
    "@types/node": "^20.14.0"
  },
  "engines": {
    "node": ">=20.0.0",
    "bun": ">=1.1.0"
  },
  "packageManager": "bun@1.1.0"
}
```

### 5.3 Turbo Configuration (turbo.json)

```json
{
  "$schema": "https://turbo.build/schema.json",
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**", "!.next/cache/**", "build/**"]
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
    "storybook": {
      "cache": false,
      "persistent": true
    },
    "clean": {
      "cache": false
    }
  },
  "globalEnv": ["NODE_ENV", "DATABASE_URL", "JWT_SECRET", "JWT_REFRESH_SECRET"],
  "globalDependencies": [".env*"]
}
```

---

## 6. Performance Optimization

### 6.1 Bun-Specific Optimizations

```toml
# bunfig.toml - Performance Settings
[install]
# Use hardlinks for faster installs (same filesystem)
link = "hardlinked"

# Cache directory (can be shared across projects)
cache-dir = ".bun-cache"

# Save exact versions for reproducibility
save-exact = true

[run]
# Use bash for script execution
shell = ["/bin/bash", "-c"]

[test]
# Parallel test execution
threads = "auto"

[build]
# Enable minification for production
minify = true
# Target modern Node.js
target = "node20"
# Enable sourcemaps for debugging
sourcemap = "external"
```

### 6.2 Turbo Concurrency Tuning

```json
{
  "scripts": {
    "dev": "turbo run dev --concurrency=10",
    "build": "turbo run build --concurrency=5",
    "test": "turbo run test --concurrency=5",
    "lint": "turbo run lint --concurrency=5",
    "typecheck": "turbo run typecheck --concurrency=5",
    "db:generate": "turbo run db:generate --concurrency=1",
    "db:push": "turbo run db:push --concurrency=1",
    "db:migrate": "turbo run db:migrate --concurrency=1",
    "test:watch": "turbo run test:watch --concurrency=10"
  }
}
```

### 6.3 Memory & Cache Management

```bash
# Clear Bun Cache
bun pm cache rm

# Clear Turbo Cache
turbo clean

# Clear All Caches
bun run clean

# Prune Unused Packages
bun pm prune

# Check Cache Size
du -sh .bun-cache
du -sh .turbo
```

### 6.4 Native Module Optimization

```bash
# For Native Modules (sharp, bcrypt, argon2, etc.)
# Bun compiles native modules automatically

# If issues with native modules:
# 1. Ensure system dependencies installed
# 2. Rebuild with: bun install --force
# 3. Or rebuild specific: bun rebuild

# For sharp (image processing):
# Bun uses libvips - ensure installed
# apt-get install -y libvips-dev  (Ubuntu/Debian)
# brew install vips  (macOS)
```

---

## 7. TypeScript with Bun

### 7.1 Native TypeScript Execution

```bash
# Run TypeScript files directly (no ts-node needed)
bun run src/index.ts

# Run with watch mode
bun --watch src/index.ts

# Run with arguments
bun run src/cli.ts --arg1 value1 --arg2 value2

# Type checking only
bunx tsc --noEmit
```

### 7.2 tsconfig.json for Bun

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
  "exclude": ["node_modules", "dist", "build", ".next", ".turbo", ".vite"]
}
```

### 7.3 Type Generation from Backend

```bash
# Generate API Types from NestJS OpenAPI Spec
bun run generate:types

# This runs:
# 1. Build Backend
# 2. Generate OpenAPI Spec
# 3. Generate TypeScript Types
# 4. Place in packages/api-types/src/generated/
```

---

## 8. Testing with Bun

### 8.1 Built-in Test Runner

```bash
# Run all tests
bun test

# Watch mode
bun test --watch

# With coverage
bun test --coverage

# Specific test file
bun test src/utils/date.test.ts

# Filter tests
bun test --filter "date formatting"

# Update snapshots
bun test --update-snapshots

# Reporter options
bun test --reporter=verbose
bun test --reporter=json
bun test --reporter=junit
```

### 8.2 Vitest Compatibility

```bash
# Bun runs Vitest natively
bunx vitest run
bunx vitest --ui
bunx vitest run --coverage
```

### 8.3 Test Configuration (vitest.config.ts)

```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['**/*.{test,spec}.{ts,tsx}'],
    exclude: ['node_modules', 'dist', '.next', 'e2e'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      exclude: ['node_modules/', '**/*.d.ts', '**/*.config.*', '**/test/**', '**/stories/**']
    },
    globals: true,
    alias: {
      '@church/ui-components': path.resolve(__dirname, '../packages/ui-components/src'),
      '@church/liturgical-theming': path.resolve(__dirname, '../packages/liturgical-theming/src'),
      '@church/api-client': path.resolve(__dirname, '../packages/api-client/src'),
      '@church/utilities': path.resolve(__dirname, '../packages/utilities/src'),
      '@church/api-types': path.resolve(__dirname, '../packages/api-types/src')
    }
  }
});
```

---

## 9. Building & Bundling

### 9.1 Bun Bundler (Experimental)

```bash
# Build for production
bun build src/index.ts --outdir dist --target node --minify --sourcemap

# For browser
bun build src/client.tsx --outdir dist/public --target browser --minify

# With external dependencies
bun build src/index.ts --outdir dist --external react --external react-dom
```

### 9.2 Next.js with Turbopack

```bash
# Next.js 14+ uses Turbopack with Bun
# In next.config.js:
const nextConfig = {
  experimental: {
    turbo: {
      resolveAlias: {
        '@church/ui-components': '../packages/ui-components/src',
        '@church/liturgical-theming': '../packages/liturgical-theming/src',
        // ...
      }
    }
  }
};

# Run with Turbopack
bun run dev
# Next.js automatically uses Turbopack with Bun
```

### 9.3 NestJS Build with Bun

```bash
# NestJS Build
bun run build
# Uses NestJS CLI which uses TypeScript Compiler
# Bun speeds up the TypeScript compilation

# For faster builds, use SWC
# In nest-cli.json:
{
  "compilerOptions": {
    "plugins": ["@nestjs/swc"]
  }
}
```

---

## 10. Docker with Bun

### 10.1 Development Dockerfile

```dockerfile
# Dockerfile.dev
FROM oven/bun:1.1-alpine

WORKDIR /app

# Install system dependencies for native modules
RUN apk add --no-cache \
  python3 \
  make \
  g++ \
  linux-headers \
  vips-dev \
  sqlite-dev \
  openssl-dev \
  cairo-dev \
  pango-dev \
  jpeg-dev \
  giflib-dev \
  librsvg-dev \
  postgresql-client \
  redis

# Copy package files first for caching
COPY package.json bun.lockb ./
COPY apps/*/package.json ./apps/*/
COPY packages/*/package.json ./packages/*/
COPY backend/nestjs-api/package.json ./backend/nestjs-api/

# Install dependencies
RUN bun install --frozen-lockfile

# Copy source code
COPY . .

# Expose ports
EXPOSE 3000 3001 3002 3003 3004 3005 6006

# Start development servers
CMD ["bun", "run", "dev"]
```

### 10.2 Production Dockerfile

```dockerfile
# Dockerfile.prod
FROM oven/bun:1.1-alpine AS builder

WORKDIR /app

# Install build dependencies
RUN apk add --no-cache \
  python3 \
  make \
  g++ \
  linux-headers \
  vips-dev

# Copy package files
COPY package.json bun.lockb ./
COPY apps/*/package.json ./apps/*/
COPY packages/*/package.json ./packages/*/
COPY backend/nestjs-api/package.json ./backend/nestjs-api/

# Install all dependencies
RUN bun install --frozen-lockfile --production=false

# Copy source
COPY . .

# Build all applications
RUN bun run build

# Production stage
FROM oven/bun:1.1-alpine AS runner

WORKDIR /app

# Install runtime dependencies only
RUN apk add --no-cache \
  vips \
  sqlite-libs \
  openssl \
  cairo \
  pango \
  jpeg \
  giflib \
  librsvg

# Copy built applications
COPY --from=builder /app/apps/controller/.next/standalone ./apps/controller/
COPY --from=builder /app/apps/controller/public ./apps/controller/public
COPY --from=builder /app/apps/deacons-website/.next/standalone ./apps/deacons-website/
COPY --from=builder /app/apps/deacons-website/public ./apps/deacons-website/public
COPY --from=builder /app/apps/liturgy-presentation/.next/standalone ./apps/liturgy-presentation/
COPY --from=builder /app/apps/liturgy-presentation/public ./apps/liturgy-presentation/public
COPY --from=builder /app/apps/synaxarion-website/.next/standalone ./apps/synaxarion-website/
COPY --from=builder /app/apps/synaxarion-website/public ./apps/synaxarion-website/public
COPY --from=builder /app/backend/nestjs-api/dist ./backend/nestjs-api/dist
COPY --from=builder /app/backend/nestjs-api/node_modules ./backend/nestjs-api/node_modules
COPY --from=builder /app/packages/*/dist ./packages/*/dist
COPY --from=builder /app/packages/*/node_modules ./packages/*/node_modules

# Copy shared node_modules
COPY --from=builder /app/node_modules ./node_modules

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000 3001 3002 3003 3004

CMD ["sh", "-c", "bun run start:prod"]
```

### 10.3 Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  postgres:
    image: postgres:18-alpine
    environment:
      POSTGRES_DB: church_db
      POSTGRES_USER: church_user
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U church_user -d church_db"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data
    ports:
      - "6379:6379"
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  backend:
    build:
      context: .
      dockerfile: Dockerfile.dev
    ports:
      - "3001:3001"
    environment:
      DATABASE_URL: postgresql://church_user:${POSTGRES_PASSWORD}@postgres:5432/church_db
      REDIS_URL: redis://redis:6379
      JWT_SECRET: ${JWT_SECRET}
      JWT_REFRESH_SECRET: ${JWT_REFRESH_SECRET}
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
    volumes:
      - ./backend:/app/backend
      - ./packages:/app/packages
    command: bun run dev

  controller:
    build:
      context: .
      dockerfile: Dockerfile.dev
    ports:
      - "3000:3000"
    environment:
      NEXT_PUBLIC_API_URL: http://backend:3001
      DATABASE_URL: postgresql://church_user:${POSTGRES_PASSWORD}@postgres:5432/church_db
    depends_on:
      - backend
    volumes:
      - ./apps/controller:/app/apps/controller
      - ./packages:/app/packages
    command: bun run dev

  deacons:
    build:
      context: .
      dockerfile: Dockerfile.dev
    ports:
      - "3002:3002"
    environment:
      NEXT_PUBLIC_API_URL: http://backend:3001
    depends_on:
      - backend
    volumes:
      - ./apps/deacons-website:/app/apps/deacons-website
      - ./packages:/app/packages
    command: bun run dev

  liturgy:
    build:
      context: .
      dockerfile: Dockerfile.dev
    ports:
      - "3003:3003"
    environment:
      NEXT_PUBLIC_API_URL: http://backend:3001
    depends_on:
      - backend
    volumes:
      - ./apps/liturgy-presentation:/app/apps/liturgy-presentation
      - ./packages:/app/packages
    command: bun run dev

  synaxarion:
    build:
      context: .
      dockerfile: Dockerfile.dev
    ports:
      - "3004:3004"
    environment:
      NEXT_PUBLIC_API_URL: http://backend:3001
    depends_on:
      - backend
    volumes:
      - ./apps/synaxarion-website:/app/apps/synaxarion-website
      - ./packages:/app/packages
    command: bun run dev

volumes:
  postgres_data:
  redis_data:
```

---

## 11. CI/CD with Bun

### 11.1 GitHub Actions Workflow

```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

env:
  TURBO_TELEMETRY_DISABLED: 1

jobs:
  lint-and-typecheck:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
        with:
          bun-version: 1.1.0
      - name: Install dependencies
        run: bun install --frozen-lockfile
      - name: Lint
        run: bun run lint
      - name: Type Check
        run: bun run typecheck
      - name: Format Check
        run: bun run format:check

  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:18
        env:
          POSTGRES_DB: test_db
          POSTGRES_USER: test
          POSTGRES_PASSWORD: test
        ports: ["5432:5432"]
        options: >-
          --health-cmd "pg_isready -U test"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
      redis:
        image: redis:7-alpine
        ports: ["6379:6379"]
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
        with:
          bun-version: 1.1.0
      - name: Install dependencies
        run: bun install --frozen-lockfile
      - name: Generate Prisma Client
        run: bun run db:generate
      - name: Run Migrations
        run: bun run db:migrate
        env:
          DATABASE_URL: postgresql://test:test@localhost:5432/test_db
      - name: Run Tests
        run: bun run test
        env:
          DATABASE_URL: postgresql://test:test@localhost:5432/test_db
          REDIS_URL: redis://localhost:6379

  build:
    needs: [lint-and-typecheck, test]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
        with:
          bun-version: 1.1.0
      - name: Install dependencies
        run: bun install --frozen-lockfile
      - name: Generate Types
        run: bun run generate:types
      - name: Build All
        run: bun run build
      - name: Upload Build Artifacts
        uses: actions/upload-artifact@v4
        with:
          name: build-output
          path: |
            apps/**/.next
            apps/**/dist
            backend/**/dist
            packages/**/dist
          retention-days: 7

  deploy-staging:
    needs: build
    if: github.ref == 'refs/heads/develop'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
      - name: Deploy to Staging
        run: ./deploy.sh staging
        env:
          DEPLOY_KEY: ${{ secrets.STAGING_DEPLOY_KEY }}

  deploy-production:
    needs: build
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
      - name: Deploy to Production
        run: ./deploy.sh production
        env:
          DEPLOY_KEY: ${{ secrets.PRODUCTION_DEPLOY_KEY }}
```

---

## 12. Troubleshooting Bun Issues

### 12.1 Common Issues & Solutions

| المشكلة | السبب | الحل |
|---------|-------|-------|
| `bun: command not found` | PATH غير مضاف | أعد تشغيل Terminal، أو `export PATH="$HOME/.bun/bin:$PATH"` |
| `bun install` fails | Lockfile corrupt | `rm bun.lockb node_modules -rf && bun install` |
| Native module error | Missing system deps | Install system deps (see Section 2.3) |
| `bun test` hangs | Infinite loop in test | Check for async operations without await |
| `bun build` fails | TypeScript errors | Run `bunx tsc --noEmit` first |
| Out of memory | Large monorepo | Increase Node memory: `NODE_OPTIONS="--max-old-space-size=8192"` |

### 12.2 Debug Mode

```bash
# Enable Bun Debug Logs
BUN_DEBUG=1 bun install
BUN_DEBUG=1 bun test
BUN_DEBUG=1 bun build

# Verbose Output
bun install --verbose
bun test --verbose
bun build --verbose
```

### 12.3 Profiling Bun

```bash
# Profile Install
bun install --profile

# Profile Test
bun test --profile

# Profile Build
bun build --profile

# Output: .bun-profile.json (analyze with Chrome DevTools)
```

---

## 13. Migration from npm/yarn/pnpm

### 13.1 Migration Checklist

```bash
# 1. Remove old lockfiles
rm package-lock.json yarn.lock pnpm-lock.yaml

# 2. Remove node_modules
rm -rf node_modules

# 3. Install with Bun
bun install

# 4. Update package.json scripts
# Replace npm/yarn/pnpm with bun

# 5. Update CI/CD
# Replace npm/yarn/pnpm with bun

# 6. Update Dockerfiles
# Use oven/bun base image

# 7. Update Documentation
# Update README, CONTRIBUTING.md
```

### 13.2 Script Migration Examples

| npm/yarn | Bun Equivalent |
|----------|----------------|
| `npm install` | `bun install` |
| `npm run dev` | `bun run dev` |
| `npm run build` | `bun run build` |
| `npm run test` | `bun run test` |
| `npm run lint` | `bun run lint` |
| `npx prisma generate` | `bunx prisma generate` |
| `npx tsc --noEmit` | `bunx tsc --noEmit` |
| `npx vitest run` | `bunx vitest run` |

---

## 14. Best Practices Summary

### 14.1 Do's ✅

- استخدم `bun install` بدلاً من `npm install`
- استخدم `bun run` بدلاً من `npm run`
- استخدم `bunx` بدلاً من `npx`
- استخدم `bun test` للاختبارات
- استخدم `bunfig.toml` للتكوين
- استخدم `bun.lockb` للـ Lockfile
- استخدم `--frozen-lockfile` في CI/CD
- استخدم Workspaces للمونوريبو
- استخدم Turbo للـ Build Orchestration

### 14.2 Don'ts ❌

- لا تخلط بين Bun و npm/yarn في نفس المشروع
- لا تحذف `bun.lockb` يدوياً
- لا تستخدم `npm install` في مشروع Bun
- لا تنسخ `node_modules` بين البيئات
- لا تستخدم `package-lock.json` أو `yarn.lock`

---

## 15. Resources & References

| المورد | الرابط |
|--------|--------|
| **Bun Documentation** | https://bun.sh/docs |
| **Bun API Reference** | https://bun.sh/docs/api |
| **Bunfig.toml Reference** | https://bun.sh/docs/bunfig |
| **Workspaces** | https://bun.sh/docs/workspaces |
| **Testing** | https://bun.sh/docs/cli/test |
| **Building** | https://bun.sh/docs/bundler |
| **TypeScript** | https://bun.sh/docs/runtime/typescript |
| **Debugging** | https://bun.sh/docs/debugging |
| **Performance** | https://bun.sh/docs/runtime/performance |
| **Docker** | https://bun.sh/guides/ecosystem/docker |
| **CI/CD** | https://bun.sh/guides/ecosystem/ci |
| **Migration Guide** | https://bun.sh/guides/migration |
| **Discord Community** | https://discord.gg/bun |
| **GitHub Issues** | https://github.com/oven-sh/bun/issues |

---

## 16. Quick Reference Card

```bash
# Installation
bun install                    # Install all dependencies
bun install --frozen-lockfile  # CI/CD safe install
bun add <pkg>                  # Add dependency
bun add -d <pkg>               # Add dev dependency
bun remove <pkg>               # Remove dependency
bun upgrade                    # Upgrade Bun itself

# Running
bun run <script>               # Run package.json script
bun run dev                    # Start dev servers
bun run build                  # Build all
bun run test                   # Run tests
bun run lint                   # Lint code
bun run typecheck              # Type check
bun run format                 # Format code

# Database
bun run db:generate            # Generate Prisma Client
bun run db:push                # Push schema (dev)
bun run db:migrate             # Run migrations
bun run db:seed                # Seed database
bun run db:studio              # Open Prisma Studio

# Development
bun run dev                    # Start all dev servers
bun --watch src/index.ts       # Watch mode
bunx vitest --ui               # Vitest UI

# Maintenance
bun upgrade                    # Upgrade Bun
bun pm cache rm                # Clear cache
bun pm prune                   # Remove unused packages
turbo clean                    # Clean turbo cache
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 07 - Packages & Installation*