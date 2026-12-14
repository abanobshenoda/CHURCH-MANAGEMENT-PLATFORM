# P02 — هيكل الـ Monorepo

> **Superseded path note**: استخدم المسار المعتمد في `docs/PROGRESS.md`: `D:/websites/CHURCH MANAGEMENT PLATFORM/main-app` حسب `DEC-039`. لا تستبدل مسار المستودع الفعلي بمسار قديم أو مقترح.

> **الهدف**: إنشاء `apps/` `packages/` `backend/` بحيث يعمل `bun install` و `bun run dev` بدون أخطاء.
> **المرجع**: `docs/01-architecture/PROJECT_STRUCTURE.md`
> **الزمن الواقعي**: يوم واحد.
> **مهم**: هذه المرحلة تنشئ **هياكل فارغة تعمل**، لا ميزات. أي محاولة إضافة ميزات هنا تُفسد المرحلة.

---

## 1. المجلدات

```bash
mkdir -p apps packages backend/nestjs-api docker/.github vscode
mkdir -p apps/controller apps/deacons-website apps/liturgy-presentation apps/synaxarion-website
mkdir -p packages/ui-components packages/liturgical-theming packages/api-client packages/utilities packages/api-types
```

---

## 2. `package.json` الجذر

> **تصحيح ضروري**: `docs/01-architecture/PROJECT_STRUCTURE.md` يستخدم `"pipeline"` في `turbo.json`. Turborepo v2 يسمّيها `"tasks"`. النسخة أدناه بصيغة v2 الصحيحة.

```json
{
  "name": "church-management-platform",
  "version": "0.1.0",
  "private": true,
  "workspaces": ["apps/*", "packages/*", "backend/nestjs-api"],
  "packageManager": "bun@1.1.38",
  "engines": { "bun": ">=1.1.0" },
  "scripts": {
    "dev": "turbo run dev",
    "build": "turbo run build",
    "test": "turbo run test",
    "lint": "turbo run lint",
    "typecheck": "turbo run typecheck",
    "db:generate": "bun run --cwd backend/nestjs-api prisma generate",
    "db:push": "bun run --cwd backend/nestjs-api prisma db push",
    "db:migrate": "bun run --cwd backend/nestjs-api prisma migrate dev",
    "db:deploy": "bun run --cwd backend/nestjs-api prisma migrate deploy",
    "db:status": "bun run --cwd backend/nestjs-api prisma migrate status",
    "db:reset": "bun run --cwd backend/nestjs-api prisma migrate reset",
    "db:seed": "bun run --cwd backend/nestjs-api prisma db seed",
    "db:studio": "bun run --cwd backend/nestjs-api prisma studio",
    "generate:types": "bun run --cwd packages/api-types generate",
    "clean": "turbo run clean && rm -rf node_modules .turbo"
  },
  "devDependencies": {
    "turbo": "^2.3.0",
    "typescript": "^5.6.0",
    "prettier": "^3.3.0",
    "eslint": "^9.0.0",
    "@types/node": "^22.0.0"
  }
}
```

> `db:generate` و `db:reset` كانا مستخدمين في أوامر `docs/06-packages/PACKAGE_INSTALLATION.md` **بدون أن يكونا معرَّفَين**. الآن هما معرَّفان.

**⚠ تحذير — لا تشغّل `db:reset` إلا بعد تحذير**: `prisma migrate reset` **يحذف كل بيانات قاعدة البيانات**. استخدمه فقط على قاعدة تطوير فارغة.

---

## 3. `turbo.json`

```json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**", "!.next/cache/**"]
    },
    "dev": { "cache": false, "persistent": true },
    "test": { "outputs": ["coverage/**"] },
    "lint": {},
    "typecheck": {},
    "clean": { "cache": false }
  },
  "globalEnv": ["NODE_ENV", "DATABASE_URL", "JWT_SECRET", "REDIS_URL"]
}
```

---

## 4. `tsconfig.base.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "paths": {
      "@church/ui-components": ["packages/ui-components/src"],
      "@church/liturgical-theming": ["packages/liturgical-theming/src"],
      "@church/api-client": ["packages/api-client/src"],
      "@church/utilities": ["packages/utilities/src"],
      "@church/api-types": ["packages/api-types/src"]
    }
  },
  "exclude": ["node_modules", "dist", "build", ".next", ".turbo"]
}
```

> `noUncheckedIndexedAccess: true` — يضيفه كبار المطورين لأنه يكشف أخطاء `array[i]` غير الموجودة، وهي أخطاء متكررة في أنظمة الجداول والصفحات.

---

## 5. `package.json` أولي لكل طبقة (فارغ يعمل)

لكل مجلد في `apps/*` و `packages/*` و `backend/nestjs-api` أنشئ `package.json` بسيط:

```json
{
  "name": "@church/utilities",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "main": "./src/index.ts",
  "scripts": { "typecheck": "tsc --noEmit" }
}
```

وكل `packages/*/src/index.ts` مؤقتًا:

```ts
export const __placeholder = true;
```

**لا تنشئ تطبيقات Next.js أو NestJS هنا.** ذلك في P06 و P08 بأدواتها الرسمية — `create-next-app` و `nest new` تولّد إعدادات أدق مما يُكتب يدويًا.

---

## 6. أول تثبيت

```bash
bun install
```

**تحقق**:

```bash
bun pm ls --workspaces
```

**المتوقع**: كل workspaces ظهرت بدون أخطاء.

**تحقق TypeScript**:

```bash
bun run typecheck
```

**المتوقع**: لا أخطاء (لا كود بعد).

---

## 7. commit

```bash
git add .
git commit -m "chore(monorepo): scaffold workspaces, turbo and base tsconfig"
git push origin develop
```

---

## أخطاء متوقعة وحلها

| الخطأ                                    | السبب                                                                              | الحل                                                       |
| ---------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `Workspace not found`                    | مجلد بدون `package.json`                                                           | كل مجلد في `apps/*` `packages/*` يحتاج `package.json`      |
| `bun.lock` غير منشأ                      | `bun install` لم يُشغَّل من الجذر                                                  | شغّله من الجذر فقط                                         |
| Turborepo `pipeline is not a valid key`  | نسخة v2 مع صيغة v1                                                                 | استخدم `"tasks"`                                           |
| `Cannot find module '@church/utilities'` | الـ `paths` في tsconfig فقط تكفي للمحرر، لكن Bun يحتاج `workspace:*` في dependency | أضف `"@church/utilities": "workspace:*"` في `dependencies` |

---

## بوابة إنهاء P02

- [x] `bun install` نجح من الجذر و `bun.lock` منشأ
- [x] `bun pm ls --workspaces` يُظهر 10 workspaces
- [x] `bun run typecheck` بدون أخطاء
- [x] commit موجود على `develop`

**التالي**: `P03-code-standards.md`
