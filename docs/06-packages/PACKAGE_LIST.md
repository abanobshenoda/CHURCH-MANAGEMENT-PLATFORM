# Package List - قائمة الحزم الشاملة

> **المرحلة**: Phase 07 - Packages & Installation
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: Phase 00-06 المكتملة، SYSTEM_ARCHITECTURE.md، DESIGN_SYSTEM.md، COMPONENTS.md

---

## 1. Overview - نظرة عامة

هذا المستند يحتوي على قائمة شاملة بجميع الحزم (Packages) المطلوبة لمشروع **Church Management Platform**، مقسمة حسب:

1. **Frontend Applications** (4 تطبيقات Next.js)
2. **Backend** (NestJS API)
3. **Shared Packages** (5 مكتبات مشتركة)
4. **Development Tools** (أدوات التطوير)

جميع الحزم تستخدم **Bun** ك Package Manager و Runtime.

---

## 2. Root Package.json (Monorepo Root)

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
    "format": "prettier --write \"**/*.{ts,tsx,json,md,css}\""
  },
  "devDependencies": {
    "turbo": "^2.0.0",
    "typescript": "^5.5.0",
    "eslint": "^8.57.0",
    "prettier": "^3.3.0",
    "@types/node": "^20.14.0",
    "@typescript-eslint/eslint-plugin": "^7.0.0",
    "@typescript-eslint/parser": "^7.0.0",
    "eslint-config-prettier": "^9.0.0",
    "eslint-plugin-prettier": "^5.0.0",
    "eslint-plugin-react": "^7.34.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-tailwindcss": "^0.5.0",
    "eslint-plugin-jsx-a11y": "^6.8.0"
  },
  "engines": {
    "node": ">=20.0.0",
    "bun": ">=1.1.0"
  },
  "packageManager": "bun@1.1.0"
}
```

---

## 3. Frontend Applications (4 Next.js Apps)

### 3.1 Common Dependencies (جميع التطبيقات الأربعة)

```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    
    // UI Components (Shared Package)
    "@church/ui-components": "workspace:*",
    "@church/liturgical-theming": "workspace:*",
    "@church/api-client": "workspace:*",
    "@church/utilities": "workspace:*",
    "@church/api-types": "workspace:*",
    
    // State Management
    "@tanstack/react-query": "^5.40.0",
    "@tanstack/react-query-devtools": "^5.40.0",
    "zustand": "^4.5.0",
    
    // Forms & Validation
    "react-hook-form": "^7.51.0",
    "@hookform/resolvers": "^3.4.0",
    "zod": "^3.23.0",
    
    // Tables & Data
    "@tanstack/react-table": "^8.16.0",
    
    // Charts
    "recharts": "^2.12.0",
    
    // Rich Text Editor
    "@tiptap/react": "^2.4.0",
    "@tiptap/starter-kit": "^2.4.0",
    "@tiptap/extension-image": "^2.4.0",
    "@tiptap/extension-link": "^2.4.0",
    "@tiptap/extension-table": "^2.4.0",
    "@tiptap/extension-table-row": "^2.4.0",
    "@tiptap/extension-table-cell": "^2.4.0",
    "@tiptap/extension-table-header": "^2.4.0",
    "@tiptap/extension-placeholder": "^2.4.0",
    "@tiptap/extension-task-list": "^2.4.0",
    "@tiptap/extension-task-item": "^2.4.0",
    "@tiptap/extension-code-block-lowlight": "^2.4.0",
    "lowlight": "^3.1.0",
    
    // Date Handling
    "date-fns": "^3.6.0",
    "date-fns-tz": "^2.0.0",
    
    // Utilities
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.3.0",
    "lucide-react": "^0.400.0",
    
    // File Upload
    "react-dropzone": "^14.2.0",
    
    // QR Code
    "qrcode.react": "^3.1.0",
    "html5-qrcode": "^2.3.0",
    
    // Egyptian National ID
    "egyptian-national-id": "^1.0.0",
    
    // Internationalization
    "next-intl": "^3.13.0",
    
    // Animation
    "framer-motion": "^11.2.0",
    
    // Notifications
    "sonner": "^1.5.0",
    
    // Virtualization
    "@tanstack/react-virtual": "^3.5.0",
    
    // Drag & Drop
    "@dnd-kit/core": "^6.1.0",
    "@dnd-kit/sortable": "^8.0.0",
    "@dnd-kit/utilities": "^3.2.0",
    
    // Maps
    "@react-google-maps/api": "^2.19.0",
    
    // Export/Import
    "xlsx": "^0.18.5",
    "jspdf": "^2.5.1",
    "jspdf-autotable": "^3.8.0",
    
    // Crypto/Hash
    "js-sha256": "^0.9.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "typescript": "^5.5.0",
    "eslint": "^8.57.0",
    "prettier": "^3.3.0",
    "@tailwindcss/typography": "^0.5.10",
    "@tailwindcss/forms": "^0.5.7",
    "@tailwindcss/aspect-ratio": "^0.4.2",
    "tailwindcss-animate": "^1.0.7"
  }
}
```

### 3.2 App-Specific Additional Dependencies

#### Controller App (`apps/controller`)
```json
{
  "dependencies": {
    // Additional for Controller-specific features
    "react-google-charts": "^4.0.0",
    "react-calendar": "^5.0.0",
    "react-big-calendar": "^1.12.0",
    "fullcalendar": "^6.1.0",
    "@fullcalendar/react": "^6.1.0",
    "@fullcalendar/daygrid": "^6.1.0",
    "@fullcalendar/timegrid": "^6.1.0",
    "@fullcalendar/list": "^6.1.0",
    "@fullcalendar/interaction": "^6.1.0",
    "react-signature-canvas": "^1.0.0",
    "signature_pad": "^4.1.0"
  }
}
```

#### Deacons Website (`apps/deacons-website`)
```json
{
  "dependencies": {
    // CMS & Public Website
    "next-seo": "^6.5.0",
    "next-sitemap": "^4.2.0",
    "rss": "^1.2.2",
    "feed": "^4.2.2",
    "reading-time": "^1.5.0",
    "remark": "^15.0.0",
    "remark-html": "^16.0.0",
    "rehype-stringify": "^10.0.0",
    "rehype-slug": "^6.0.0",
    "rehype-autolink-headings": "^7.1.0",
    "rehype-external-links": "^3.0.0",
    "unist-util-visit": "^5.0.0"
  }
}
```

#### Liturgy Presentation (`apps/liturgy-presentation`)
```json
{
  "dependencies": {
    // Presentation & Offline
    "workbox-window": "^7.1.0",
    "idb": "^8.0.0",
    "broadcast-channel": "^4.17.0",
    "socket.io-client": "^4.7.0",
    "webrtc-adapter": "^8.2.0",
    "simple-peer": "^9.11.0",
    "screenfull": "^6.0.0",
    "wake-lock": "^1.1.0",
    "media-session": "^1.0.0"
  }
}
```

#### Synaxarion Website (`apps/synaxarion-website`)
```json
{
  "dependencies": {
    // Search & Calendar
    "flexsearch": "^0.7.0",
    "coptic-calendar": "^1.0.0",
    "hijri-converter": "^1.0.0",
    "lunr": "^2.3.9",
    "fuse.js": "^7.0.0"
  }
}
```

---

## 4. Backend (NestJS API)

### 4.1 `backend/nestjs-api/package.json`

```json
{
  "name": "@church/nestjs-api",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "nest build",
    "start": "nest start",
    "start:dev": "nest start --watch",
    "start:debug": "nest start --debug --watch",
    "start:prod": "node dist/main",
    "lint": "eslint \"{src,apps,libs,test}/**/*.ts\" --fix",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:cov": "jest --coverage",
    "test:debug": "node --inspect-brk -r tsconfig-paths/register -r ts-node/register node_modules/.bin/jest --runInBand",
    "test:e2e": "jest --config ./test/jest-e2e.json",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:migrate:deploy": "prisma migrate deploy",
    "prisma:studio": "prisma studio",
    "prisma:seed": "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts",
    "generate:openapi": "nest build && npx @nestjs/swagger generate-openapi"
  },
  "dependencies": {
    "@nestjs/common": "^10.3.0",
    "@nestjs/core": "^10.3.0",
    "@nestjs/platform-express": "^10.3.0",
    "@nestjs/platform-socket.io": "^10.3.0",
    "@nestjs/websockets": "^10.3.0",
    "@nestjs/jwt": "^10.2.0",
    "@nestjs/passport": "^10.0.0",
    "@nestjs/swagger": "^7.3.0",
    "@nestjs/config": "^3.2.0",
    "@nestjs/throttler": "^5.1.0",
    "@nestjs/terminus": "^10.2.0",
    "@nestjs/schedule": "^4.0.0",
    "@nestjs/bullmq": "^10.1.0",
    "@nestjs/platform-fastify": "^10.3.0",
    "@prisma/client": "^5.14.0",
    "passport": "^0.7.0",
    "passport-jwt": "^4.0.0",
    "passport-local": "^1.0.0",
    "bcrypt": "^5.1.1",
    "argon2": "^0.41.0",
    "class-validator": "^0.14.1",
    "class-transformer": "^0.5.1",
    "zod": "^3.23.0",
    "@anatine/zod-nestjs": "^3.1.0",
    "rxjs": "^7.8.0",
    "reflect-metadata": "^0.2.0",
    "helmet": "^7.1.0",
    "compression": "^1.7.4",
    "csurf": "^1.11.0",
    "rate-limiter-flexible": "^5.0.0",
    "bullmq": "^5.10.0",
    "ioredis": "^5.4.0",
    "nodemailer": "^6.9.0",
    "@sendgrid/mail": "^8.1.0",
    "whatsapp-web.js": "^1.23.0",
    "qrcode": "^1.5.3",
    "sharp": "^0.33.0",
    "pdfkit": "^0.15.0",
    "exceljs": "^4.4.0",
    "csv-parse": "^5.5.0",
    "csv-stringify": "^6.4.0",
    "uuid": "^9.0.0",
    "date-fns": "^3.6.0",
    "date-fns-tz": "^2.0.0",
    "coptic-calendar": "^1.0.0",
    "hijri-converter": "^1.0.0",
    "egyptian-national-id": "^1.0.0",
    "js-sha256": "^0.9.0",
    "pino": "^9.0.0",
    "pino-pretty": "^11.0.0"
  },
  "devDependencies": {
    "@nestjs/cli": "^10.3.0",
    "@nestjs/schematics": "^10.1.0",
    "@nestjs/testing": "^10.3.0",
    "@types/bcrypt": "^5.0.0",
    "@types/compression": "^1.7.0",
    "@types/cookie-parser": "^1.4.0",
    "@types/csurf": "^1.11.0",
    "@types/express": "^4.17.0",
    "@types/jest": "^29.5.0",
    "@types/node": "^20.14.0",
    "@types/nodemailer": "^6.4.0",
    "@types/passport-jwt": "^4.0.0",
    "@types/passport-local": "^1.0.0",
    "@types/qrcode": "^1.5.0",
    "@types/uuid": "^9.0.0",
    "@typescript-eslint/eslint-plugin": "^7.0.0",
    "@typescript-eslint/parser": "^7.0.0",
    "eslint": "^8.57.0",
    "eslint-config-prettier": "^9.0.0",
    "eslint-plugin-prettier": "^5.0.0",
    "jest": "^29.7.0",
    "prettier": "^3.3.0",
    "prisma": "^5.14.0",
    "source-map-support": "^0.5.0",
    "supertest": "^7.0.0",
    "ts-jest": "^29.1.0",
    "ts-node": "^10.9.0",
    "tsconfig-paths": "^4.2.0",
    "typescript": "^5.5.0"
  }
}
```

---

## 5. Shared Packages (5 مكتبات مشتركة)

### 5.1 `@church/ui-components` (`packages/ui-components`)

```json
{
  "name": "@church/ui-components",
  "version": "1.0.0",
  "private": true,
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "exports": {
    ".": "./src/index.ts",
    "./styles.css": "./styles.css"
  },
  "scripts": {
    "build": "tsc && vite build",
    "dev": "vite build --watch",
    "lint": "eslint src --ext .ts,.tsx",
    "test": "vitest run",
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build",
    "typecheck": "tsc --noEmit"
  },
  "peerDependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "next": "^14.2.0"
  },
  "dependencies": {
    "@radix-ui/react-accordion": "^1.1.0",
    "@radix-ui/react-alert-dialog": "^1.1.0",
    "@radix-ui/react-aspect-ratio": "^1.1.0",
    "@radix-ui/react-avatar": "^1.1.0",
    "@radix-ui/react-checkbox": "^1.1.0",
    "@radix-ui/react-collapsible": "^1.1.0",
    "@radix-ui/react-context-menu": "^2.2.0",
    "@radix-ui/react-dialog": "^1.1.0",
    "@radix-ui/react-dropdown-menu": "^2.1.0",
    "@radix-ui/react-hover-card": "^1.1.0",
    "@radix-ui/react-label": "^2.1.0",
    "@radix-ui/react-menubar": "^1.1.0",
    "@radix-ui/react-navigation-menu": "^1.2.0",
    "@radix-ui/react-popover": "^1.1.0",
    "@radix-ui/react-progress": "^1.1.0",
    "@radix-ui/react-radio-group": "^1.2.0",
    "@radix-ui/react-scroll-area": "^1.1.0",
    "@radix-ui/react-select": "^2.1.0",
    "@radix-ui/react-separator": "^1.1.0",
    "@radix-ui/react-slider": "^1.2.0",
    "@radix-ui/react-slot": "^1.1.0",
    "@radix-ui/react-switch": "^1.1.0",
    "@radix-ui/react-tabs": "^1.1.0",
    "@radix-ui/react-toast": "^1.2.0",
    "@radix-ui/react-toggle": "^1.1.0",
    "@radix-ui/react-toggle-group": "^1.1.0",
    "@radix-ui/react-tooltip": "^1.1.0",
    "@radix-ui/react-visually-hidden": "^1.1.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.3.0",
    "lucide-react": "^0.400.0",
    "embla-carousel-react": "^8.1.0",
    "react-day-picker": "^8.10.0",
    "input-otp": "^1.2.0",
    "cmdk": "^1.0.0",
    "vaul": "^0.9.0",
    "sonner": "^1.5.0",
    "recharts": "^2.12.0",
    "@tanstack/react-table": "^8.16.0",
    "@tanstack/react-virtual": "^3.5.0",
    "date-fns": "^3.6.0",
    "date-fns-tz": "^2.0.0",
    "qrcode.react": "^3.1.0",
    "html5-qrcode": "^2.3.0"
  },
  "devDependencies": {
    "@storybook/react": "^8.1.0",
    "@storybook/react-vite": "^8.1.0",
    "@storybook/addon-essentials": "^8.1.0",
    "@storybook/addon-interactions": "^8.1.0",
    "@storybook/addon-links": "^8.1.0",
    "@storybook/blocks": "^8.1.0",
    "@storybook/testing-library": "^0.2.0",
    "storybook": "^8.1.0",
    "vite": "^5.2.0",
    "vite-plugin-dts": "^3.9.0",
    "typescript": "^5.5.0",
    "vitest": "^1.6.0",
    "@testing-library/react": "^15.0.0",
    "@testing-library/jest-dom": "^6.4.0",
    "eslint": "^8.57.0",
    "prettier": "^3.3.0"
  }
}
```

### 5.2 `@church/liturgical-theming` (`packages/liturgical-theming`)

```json
{
  "name": "@church/liturgical-theming",
  "version": "1.0.0",
  "private": true,
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch",
    "lint": "eslint src --ext .ts",
    "test": "vitest run",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "coptic-calendar": "^1.0.0",
    "date-fns": "^3.6.0",
    "date-fns-tz": "^2.0.0"
  },
  "devDependencies": {
    "typescript": "^5.5.0",
    "vitest": "^1.6.0",
    "eslint": "^8.57.0",
    "prettier": "^3.3.0"
  }
}
```

### 5.3 `@church/api-client` (`packages/api-client`)

```json
{
  "name": "@church/api-client",
  "version": "1.0.0",
  "private": true,
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch",
    "lint": "eslint src --ext .ts,.tsx",
    "test": "vitest run",
    "generate": "ts-node scripts/generate.ts",
    "typecheck": "tsc --noEmit"
  },
  "peerDependencies": {
    "@tanstack/react-query": "^5.40.0",
    "ky": "^1.4.0"
  },
  "dependencies": {
    "ky": "^1.4.0",
    "@tanstack/react-query": "^5.40.0",
    "zustand": "^4.5.0",
    "date-fns": "^3.6.0",
    "date-fns-tz": "^2.0.0"
  },
  "devDependencies": {
    "typescript": "^5.5.0",
    "vitest": "^1.6.0",
    "eslint": "^8.57.0",
    "prettier": "^3.3.0"
  }
}
```

### 5.4 `@church/utilities` (`packages/utilities`)

```json
{
  "name": "@church/utilities",
  "version": "1.0.0",
  "private": true,
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch",
    "lint": "eslint src --ext .ts",
    "test": "vitest run",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "date-fns": "^3.6.0",
    "date-fns-tz": "^2.0.0",
    "coptic-calendar": "^1.0.0",
    "hijri-converter": "^1.0.0",
    "egyptian-national-id": "^1.0.0",
    "zod": "^3.23.0",
    "xlsx": "^0.18.5",
    "jspdf": "^2.5.1",
    "jspdf-autotable": "^3.8.0",
    "qrcode": "^1.5.3",
    "js-sha256": "^0.9.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.3.0",
    "lucide-react": "^0.400.0"
  },
  "devDependencies": {
    "typescript": "^5.5.0",
    "vitest": "^1.6.0",
    "eslint": "^8.57.0",
    "prettier": "^3.3.0"
  }
}
```

### 5.5 `@church/api-types` (`packages/api-types`)

```json
{
  "name": "@church/api-types",
  "version": "1.0.0",
  "private": true,
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch",
    "generate": "ts-node scripts/generate.ts",
    "lint": "eslint src --ext .ts",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "zod": "^3.23.0"
  },
  "devDependencies": {
    "typescript": "^5.5.0",
    "openapi-typescript": "^6.7.0",
    "eslint": "^8.57.0",
    "prettier": "^3.3.0"
  }
}
```

---

## 6. Development Tools Configuration

### 6.1 Turbo Configuration (`turbo.json`)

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

### 6.2 TypeScript Base Config (`tsconfig.base.json`)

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

### 6.3 ESLint Config (`.eslintrc.js`)

```javascript
module.exports = {
  root: true,
  env: {
    browser: true,
    es2022: true,
    node: true
  },
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "plugin:jsx-a11y/recommended",
    "prettier",
    "plugin:tailwindcss/recommended"
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    ecmaFeatures: {
      jsx: true
    },
    project: ["./tsconfig.json", "./packages/*/tsconfig.json", "./backend/nestjs-api/tsconfig.json"]
  },
  plugins: [
    "@typescript-eslint",
    "react",
    "react-hooks",
    "jsx-a11y",
    "prettier",
    "tailwindcss"
  ],
  rules: {
    "prettier/prettier": "error",
    "react/react-in-jsx-scope": "off",
    "react/prop-types": "off",
    "@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_" }],
    "@typescript-eslint/no-explicit-any": "warn",
    "jsx-a11y/anchor-is-valid": "off",
    "tailwindcss/no-custom-classname": "off"
  },
  ignorePatterns: ["node_modules/", "dist/", "build/", ".next/", ".turbo/", "*.config.*"]
}
```

### 6.4 Prettier Config (`.prettierrc`)

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "bracketSpacing": true,
  "arrowParens": "always",
  "endOfLine": "lf",
  "plugins": ["prettier-plugin-tailwindcss", "prettier-plugin-organize-imports"],
  "tailwindConfig": {
    "prefix": ""
  }
}
```

### 6.5 Tailwind CSS v4 Config (`tailwind.css` - لكل Package)

```css
@import "tailwindcss";
@import "@church/ui-components/styles.css";

@theme {
  /* Colors, Spacing, Typography defined in DESIGN_SYSTEM.md */
  --color-primary: #1B4F72;
  --color-secondary: #C0392B;
  --color-accent: #F39C12;
  /* ... جميع المتغيرات من DESIGN_SYSTEM.md */
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
    font-feature-settings: "liga" 1, "calt" 1, "kern" 1;
  }
  html {
    scroll-behavior: smooth;
  }
  :focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px var(--focus-ring-color, var(--primary-light));
    outline-offset: 2px;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
  .animate-in {
    animation: animate-in 0.2s ease-out;
  }
  .animate-out {
    animation: animate-out 0.2s ease-in;
  }
}

@keyframes animate-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes animate-out {
  from { opacity: 1; transform: translateY(0); }
  to { opacity: 0; transform: translateY(-4px); }
}
```

---

## 7. Package Installation Commands Summary

### 7.1 Initial Setup (First Time)

```bash
# 1. Install Bun (if not installed)
curl -fsSL https://bun.sh/install | bash

# 2. Verify Bun version
bun --version  # Should be >= 1.1.0

# 3. Clone repository
git clone <repository-url>
cd church-management-platform

# 4. Install all dependencies (Root + All Workspaces)
bun install

# 5. Generate Prisma Client
bun run db:generate

# 6. Push Database Schema (Development)
bun run db:push

# 7. Seed Database
bun run db:seed

# 8. Generate API Types
bun run generate:types

# 9. Start Development Servers
bun run dev
```

### 7.2 Adding New Packages

```bash
# Add to specific workspace
bun add <package> --cwd apps/controller
bun add <package> --cwd packages/ui-components
bun add <package> --cwd backend/nestjs-api

# Add dev dependency
bun add -d <package> --cwd apps/controller

# Add to root (affects all workspaces)
bun add <package> -w
```

### 7.3 Updating Packages

```bash
# Update all packages to latest
bun update

# Update specific package
bun update <package>

# Check outdated packages
bun outdated
```

### 7.4 Common Development Commands

```bash
# Run all dev servers
bun run dev

# Run specific app
bun run dev --filter=apps/controller
bun run dev --filter=backend/nestjs-api

# Build all
bun run build

# Type check all
bun run typecheck

# Lint all
bun run lint

# Test all
bun run test

# Format code
bun run format

# Database operations
bun run db:studio     # Open Prisma Studio
bun run db:migrate    # Run migrations
bun run db:seed       # Seed database

# Generate types after backend changes
bun run generate:types

# Clean everything
bun run clean
bun install
```

---

## 8. Version Compatibility Matrix

| Package | Version | Notes |
|---------|---------|-------|
| **Bun** | >= 1.1.0 | Package Manager & Runtime |
| **Node.js** | >= 20.0.0 | Required for some native modules |
| **React** | 18.3.x | Latest stable |
| **Next.js** | 14.2.x | App Router |
| **NestJS** | 10.3.x | Latest LTS |
| **Prisma** | 5.14.x | Latest |
| **TypeScript** | 5.5.x | Strict mode |
| **Tailwind CSS** | 4.x | CSS-first |
| **TanStack Query** | 5.40.x | Server State |
| **Radix UI** | Latest | Headless UI |
| **Tiptap** | 2.4.x | Rich Text Editor |
| **TanStack Table** | 8.16.x | Data Tables |
| **Recharts** | 2.12.x | Charts |
| **Zod** | 3.23.x | Validation |
| **TanStack Query** | 5.40.x | Server State |

---

## 9. Native Dependencies (Require System Libraries)

بعض الحزم تحتاج مكتبات نظام:

```bash
# Ubuntu/Debian
sudo apt-get update && sudo apt-get install -y \
  python3 make g++ \
  libvips-dev \
  libsqlite3-dev \
  libssl-dev \
  libcairo2-dev \
  libpango1.0-dev \
  libjpeg-dev \
  libgif-dev \
  librsvg2-dev

# macOS (via Homebrew)
brew install vips python3 make gcc openssl cairo pango libjpeg giflib librsvg

# Windows
# Use Bun's built-in toolchain أو تشغل في WSL2
```

---

## 10. Docker Development Dependencies

```dockerfile
# Dockerfile.dev (للـ Development)
FROM oven/bun:1.1-alpine

WORKDIR /app

# Install system dependencies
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
  librsvg-dev

# Copy package files
COPY package.json bun.lockb ./
COPY apps/*/package.json ./apps/*/
COPY packages/*/package.json ./packages/*/
COPY backend/nestjs-api/package.json ./backend/nestjs-api/

# Install dependencies
RUN bun install --frozen-lockfile

# Copy source
COPY . .

EXPOSE 3000 3001 3002 3003 3004 3005 6006

CMD ["bun", "run", "dev"]
```

---

## 11. CI/CD Dependencies (GitHub Actions)

```yaml
# .github/workflows/ci.yml dependencies
# Uses: oven-sh/setup-bun@v1
# Cache: bun, node_modules, turbo, prisma
```

---

## 12. Summary - إجمالي الحزم

| الفئة | عدد الحزم | حزم Production | حزم Development |
|--------|-----------|----------------|-----------------|
| **Root** | 22 | 0 | 22 |
| **Controller App** | ~75 | 65 | 10 |
| **Deacons Website** | ~65 | 55 | 10 |
| **Liturgy Presentation** | ~70 | 60 | 10 |
| **Synaxarion Website** | ~60 | 50 | 10 |
| **Backend (NestJS)** | ~85 | 70 | 15 |
| **UI Components** | ~55 | 45 | 10 |
| **Liturgical Theming** | ~8 | 5 | 3 |
| **API Client** | ~12 | 8 | 4 |
| **Utilities** | ~20 | 15 | 5 |
| **API Types** | ~5 | 3 | 2 |
| **المجموع** | **~482** | **~376** | **~106** |

---

*تم إنشاؤه في: 2026-11-27 | Phase 07 - Packages & Installation*