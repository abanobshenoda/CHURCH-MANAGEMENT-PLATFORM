# Development Setup Guide - دليل إعداد بيئة التطوير

> **المرحلة**: Phase 07 - Packages & Installation
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: PACKAGE_LIST.md، PACKAGE_INSTALLATION.md، SYSTEM_ARCHITECTURE.md
>
> ⚠️ **تحديث 2026-12-03 (`DEC-024`)**: قسم قاعدة البيانات هنا يصف حاوية Docker. بيئة التطوير الفعلية صارت **PostgreSQL 18 المثبّت على الجهاز** على `5432`، و`main-app/docker/docker-compose.yml` صار Redis فقط. قبل تنفيذ أي أمر `docker compose ... postgres` على جهاز التطوير اقرأ `docs/08-devops/LOCAL_POSTGRES_SETUP.md` — تشغيل حاوية postgres محليًا سيسرق `5432` ويعيد خطأ `P1000`.

---

## 1. Overview - نظرة عامة

هذا الدليل يغطي إعداد بيئة التطوير الكاملة لمشروع **Church Management Platform** بما في ذلك:

- VS Code Configuration
- Required Extensions
- Debugging Configuration
- Git Hooks
- Development Scripts
- Code Quality Tools

---

## 2. VS Code Setup - إعداد VS Code

### 2.1 Required Extensions - الإضافات المطلوبة

أنشئ ملف `.vscode/extensions.json` في جذر المشروع:

```json
{
  "recommendations": [
    // Core TypeScript/JavaScript
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "usernamehw.errorlens",
    
    // TypeScript/Next.js
    "ms-vscode.vscode-typescript-next",
    "pmneo.tsimporter",
    "yoavbls.pretty-ts-errors",
    
    // React/Next.js
    "formulahendry.auto-rename-tag",
    "dsznajder.es7-react-js-snippets",
    "mgmcdermott.vscode-language-babel",
    
    // Database/Prisma
    "prisma.prisma",
    
    // Docker
    "ms-azuretools.vscode-docker",
    
    // Git
    "eamodio.gitlens",
    "mhutchie.git-graph",
    
    // Testing
    "vitest.explorer",
    "playwright.playwright",
    
    // Utility
    "christian-kohler.path-intellisense",
    "streetsidesoftware.code-spell-checker",
    "usernamehw.vscode-peek",
    "wayou.vscode-todo-highlight",
    
    // Language Support
    "streetsidesoftware.code-spell-checker-arabic",
    
    // File Icons
    "pkief.material-icon-theme",
    
    // Themes (Optional)
    "github.github-vscode-theme",
    "catppuccin.catppuccin-vsc"
  ],
  "unwantedRecommendations": [
    "ms-vscode.vscode-typescript-next" // إذا تسبب مشاكل، استخدم الإصدار المدمج
  ]
}
```

### 2.2 VS Code Settings - إعدادات VS Code

أنشئ ملف `.vscode/settings.json`:

```json
{
  // Editor Basics
  "editor.formatOnSave": true,
  "editor.formatOnPaste": true,
  "editor.formatOnType": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "explicit",
    "source.fixAll.stylelint": "explicit"
  },
  "editor.tabSize": 2,
  "editor.insertSpaces": true,
  "editor.detectIndentation": false,
  "editor.rulers": [100, 120],
  "editor.wordWrap": "on",
  "editor.minimap.enabled": true,
  "editor.minimap.maxColumn": 120,
  "editor.bracketPairColorization.enabled": true,
  "editor.guides.bracketPairs": "active",
  "editor.guides.indentation": true,
  "editor.stickyScroll.enabled": true,
  
  // TypeScript/JavaScript
  "typescript.updateImportsOnFileMove.enabled": "always",
  "typescript.preferences.importModuleSpecifier": "non-relative",
  "typescript.preferences.organizeImports": true,
  "javascript.updateImportsOnFileMove.enabled": "always",
  "javascript.preferences.organizeImports": true,
  
  // ESLint
  "eslint.enable": true,
  "eslint.validate": [
    "javascript",
    "javascriptreact",
    "typescript",
    "typescriptreact",
    "json",
    "jsonc"
  ],
  "eslint.lintTask.enable": true,
  "eslint.probe": [
    "javascript",
    "javascriptreact",
    "typescript",
    "typescriptreact"
  ],
  
  // Prettier
  "prettier.enable": true,
  "prettier.requireConfig": true,
  "prettier.useEditorConfig": false,
  
  // Tailwind CSS
  "tailwindCSS.includeLanguages": {
    "typescript": "typescript",
    "typescriptreact": "typescriptreact",
    "javascript": "javascript",
    "javascriptreact": "javascriptreact"
  },
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"],
    ["cx\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"]
  ],
  
  // Files
  "files.exclude": {
    "**/node_modules": true,
    "**/.git": true,
    "**/.next": true,
    "**/.turbo": true,
    "**/dist": true,
    "**/build": true,
    "**/.vercel": true,
    "**/*.log": true,
    "**/coverage": true
  },
  "files.watcherExclude": {
    "**/node_modules/**": true,
    "**/.git/**": true,
    "**/.next/**": true,
    "**/.turbo/**": true,
    "**/dist/**": true
  },
  "files.watcherInclude": [
    "**/*.ts",
    "**/*.tsx",
    "**/*.json",
    "**/*.css",
    "**/*.md"
  ],
  
  // Search
  "search.exclude": {
    "**/node_modules": true,
    "**/.git": true,
    "**/.next": true,
    "**/.turbo": true,
    "**/dist": true,
    "**/build": true,
    "**/coverage": true,
    "**/*.log": true
  },
  
  // Terminal
  "terminal.integrated.defaultProfile.linux": "bash",
  "terminal.integrated.defaultProfile.windows": "powershell",
  "terminal.integrated.defaultProfile.osx": "zsh",
  "terminal.integrated.env.linux": {
    "BUN_INSTALL": "$HOME/.bun"
  },
  "terminal.integrated.env.windows": {
    "BUN_INSTALL": "%USERPROFILE%\\.bun"
  },
  
  // Git
  "git.enableSmartCommit": true,
  "git.autofetch": true,
  "git.autorefresh": true,
  "git.decorations.enabled": true,
  "git.openRepositoryInParentFolders": "always",
  
  // Debug
  "debug.console.fontSize": 13,
  "debug.inlineValues": true,
  "debug.showBreakpointsInOverviewRuler": true,
  
  // Workbench
  "workbench.tree.indent": 12,
  "workbench.editor.enablePreview": false,
  "workbench.editor.enablePreviewFromQuickOpen": false,
  "workbench.editor.tabCloseButton": "right",
  "workbench.editor.showTabs": "multiple",
  "workbench.editor.untitled.hint": "hidden",
  "workbench.startupEditor": "none",
  "workbench.activityBar.location": "default",
  "workbench.sideBar.location": "left",
  "workbench.panel.defaultLocation": "bottom",
  
  // Extensions
  "extensions.ignoreRecommendations": false,
  "extensions.autoUpdate": true,
  "extensions.autoCheckUpdates": true,
  
  // Language Specific
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[json]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[jsonc]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[markdown]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[css]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[prisma]": {
    "editor.defaultFormatter": "prisma.prisma"
  },
  "[dockerfile]": {
    "editor.defaultFormatter": "ms-azuretools.vscode-docker"
  },
  
  // Spell Checker
  "cSpell.language": "en,ar",
  "cSpell.ignorePaths": [
    "node_modules",
    ".git",
    ".next",
    "dist",
    "build",
    "*.lock",
    "bun.lockb"
  ],
  "cSpell.words": [
    "coptic",
    "liturgical",
    "synaxarion",
    "deacons",
    "bun",
    "turbo",
    "prisma",
    "nestjs",
    "tanstack",
    "tiptap",
    "recharts",
    "zod",
    "clsx",
    "lucide",
    "framer",
    "motion",
    "sonner",
    "dnd",
    "kit",
    "vaul",
    "cmdk",
    "embla",
    "carousel",
    "radix",
    "shadcn",
    "tailwindcss",
    "postcss",
    "autoprefixer",
    "esbuild",
    "swc",
    "vite",
    "vitest",
    "playwright",
    "storybook",
    "chromatic",
    "github",
    "actions",
    "workflows",
    "docker",
    "compose",
    "kubernetes",
    "helm",
    "argo",
    "flux",
    "istio",
    "linkerd",
    "consul",
    "vault",
    "nomad",
    "terraform",
    "ansible",
    "packer",
    "vagrant",
    "vscode",
    "prettier",
    "eslint",
    "typescript",
    "javascript",
    "react",
    "nextjs",
    "nestjs",
    "prisma",
    "bun",
    "turbo",
    "monorepo",
    "workspace",
    "pnpm",
    "yarn",
    "npm",
    "node",
    "npm",
    "package",
    "json",
    "config",
    "script",
    "command",
    "terminal",
    "shell",
    "bash",
    "zsh",
    "fish",
    "powershell",
    "cmd",
    "git",
    "github",
    "gitlab",
    "bitbucket",
    "ci",
    "cd",
    "ci/cd",
    "pipeline",
    "deploy",
    "deploy",
    "production",
    "staging",
    "development",
    "environment",
    "variable",
    "secret",
    "config",
    "map",
    "kubernetes",
    "k8s",
    "helm",
    "chart",
    "release",
    "namespace",
    "pod",
    "service",
    "ingress",
    "deployment",
    "replicaset",
    "daemonset",
    "statefulset",
    "job",
    "cronjob",
    "configmap",
    "secret",
    "persistentvolume",
    "persistentvolumeclaim",
    "storageclass",
    "volume",
    "mount",
    "path",
    "hostpath",
    "emptydir",
    "nfs",
    "ceph",
    "glusterfs",
    "aws",
    "azure",
    "gcp",
    "cloud",
    "serverless",
    "lambda",
    "function",
    "api",
    "gateway",
    "rest",
    "graphql",
    "grpc",
    "protobuf",
    "openapi",
    "swagger",
    "spec",
    "documentation",
    "test",
    "unit",
    "integration",
    "e2e",
    "endtoend",
    "playwright",
    "cypress",
    "selenium",
    "puppeteer",
    "jest",
    "vitest",
    "mocha",
    "chai",
    "assert",
    "expect",
    "snapshot",
    "mock",
    "stub",
    "spy",
    "coverage",
    "istanbul",
    "nyc",
    "codecov",
    "coveralls",
    "sonarqube",
    "eslint",
    "prettier",
    "stylelint",
    "lint",
    "format",
    "fix",
    "check",
    "audit",
    "security",
    "vulnerability",
    "dependency",
    "license",
    "sbom",
    "cyclonedx",
    "spdx",
    "oss",
    "open",
    "source",
    "license",
    "compliance",
    "governance",
    "policy",
    "rule",
    "gate",
    "quality",
    "gate",
    "threshold",
    "metric",
    "kpi",
    "okr",
    "roadmap",
    "milestone",
    "sprint",
    "backlog",
    "story",
    "task",
    "bug",
    "feature",
    "epic",
    "initiative",
    "theme",
    "portfolio",
    "program",
    "project",
    "team",
    "member",
    "role",
    "permission",
    "access",
    "control",
    "rbac",
    "abac",
    "auth",
    "authentication",
    "authorization",
    "oauth",
    "oidc",
    "saml",
    "ldap",
    "active",
    "directory",
    "ad",
    "kerberos",
    "ntlm",
    "sso",
    "single",
    "sign",
    "on",
    "mfa",
    "2fa",
    "totp",
    "hotp",
    "webauthn",
    "passkey",
    "fido",
    "ctap",
    "u2f",
    "hardware",
    "token",
    "soft",
    "app",
    "authenticator",
    "google",
    "microsoft",
    "authy",
    "duo",
    "okta",
    "ping",
    "identity",
    "forge",
    "keycloak",
    "auth0",
    "fusionauth",
    "clerk",
    "supabase",
    "firebase",
    "aws",
    "cognito",
    "amazon",
    "cognito",
    "user",
    "pool",
    "identity",
    "provider",
    "social",
    "login",
    "facebook",
    "google",
    "twitter",
    "github",
    "gitlab",
    "linkedin",
    "microsoft",
    "apple",
    "amazon",
    "slack",
    "discord",
    "telegram",
    "whatsapp",
    "signal",
    "matrix",
    "element",
    "riot",
    "fluffy",
    "chat",
    "messaging",
    "notification",
    "push",
    "email",
    "sms",
    "webhook",
    "event",
    "driven",
    "architecture",
    "microservice",
    "monolith",
    "modular",
    "domain",
    "driven",
    "design",
    "ddd",
    "cqrs",
    "event",
    "sourcing",
    "saga",
    "pattern",
    "anti",
    "corruption",
    "layer",
    "hexagonal",
    "clean",
    "onion",
    "architecture",
    "solid",
    "dry",
    "kiss",
    "yagni",
    "principle",
    "law",
    "conway",
    "law",
    "mvc",
    "mvvm",
    "mvp",
    "clean",
    "architecture",
    "layered",
    "architecture",
    "component",
    "based",
    "architecture",
    "service",
    "oriented",
    "architecture",
    "soa",
    "microservice",
    "architecture",
    "serverless",
    "architecture",
    "event",
    "driven",
    "architecture",
    "eda",
    "cqrs",
    "event",
    "sourcing",
    "saga",
    "orchestration",
    "choreography",
    "pattern",
    "design",
    "pattern",
    "creational",
    "structural",
    "behavioral",
    "singleton",
    "factory",
    "builder",
    "prototype",
    "adapter",
    "bridge",
    "composite",
    "decorator",
    "facade",
    "flyweight",
    "proxy",
    "chain",
    "responsibility",
    "command",
    "interpreter",
    "iterator",
    "mediator",
    "memento",
    "observer",
    "state",
    "strategy",
    "template",
    "method",
    "visitor",
    "null",
    "object",
    "pattern",
    "dependency",
    "injection",
    "di",
    "ioc",
    "container",
    "inversion",
    "control",
    "principle",
    "interface",
    "segregation",
    "principle",
    "liskov",
    "substitution",
    "principle",
    "open",
    "closed",
    "principle",
    "single",
    "responsibility",
    "principle",
    "interface",
    "segregation",
    "principle",
    "dependency",
    "inversion",
    "principle",
    "don't",
    "repeat",
    "yourself",
    "dry",
    "keep",
    "it",
    "simple",
    "stupid",
    "kiss",
    "you",
    "ain't",
    "gonna",
    "need",
    "it",
    "yagni",
    "premature",
    "optimization",
    "is",
    "the",
    "root",
    "of",
    "all",
    "evil",
    "premature",
    "optimization",
    "is",
    "the",
    "root",
    "of",
    "all",
    "evil"
  ]
}
```

### 2.3 Launch Configuration - إعدادات التصحيح

أنشئ ملف `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug Backend (NestJS)",
      "type": "node",
      "request": "launch",
      "runtimeExecutable": "bun",
      "runtimeArgs": [
        "run",
        "start:debug",
        "--filter=backend/nestjs-api"
      ],
      "cwd": "${workspaceFolder}",
      "console": "integratedTerminal",
      "autoAttachChildProcesses": true,
      "sourceMaps": true,
      "resolveSourceMapLocations": [
        "${workspaceFolder}/**",
        "!**/node_modules/**"
      ],
      "env": {
        "NODE_ENV": "development"
      }
    },
    {
      "name": "Debug Controller (Next.js)",
      "type": "node",
      "request": "launch",
      "runtimeExecutable": "bun",
      "runtimeArgs": [
        "run",
        "dev",
        "--filter=apps/controller"
      ],
      "cwd": "${workspaceFolder}",
      "console": "integratedTerminal",
      "sourceMaps": true,
      "env": {
        "NODE_ENV": "development"
      }
    },
    {
      "name": "Debug Deacons Website (Next.js)",
      "type": "node",
      "request": "launch",
      "runtimeExecutable": "bun",
      "runtimeArgs": [
        "run",
        "dev",
        "--filter=apps/deacons-website"
      ],
      "cwd": "${workspaceFolder}",
      "console": "integratedTerminal",
      "sourceMaps": true,
      "env": {
        "NODE_ENV": "development"
      }
    },
    {
      "name": "Debug Liturgy Presentation (Next.js)",
      "type": "node",
      "request": "launch",
      "runtimeExecutable": "bun",
      "runtimeArgs": [
        "run",
        "dev",
        "--filter=apps/liturgy-presentation"
      ],
      "cwd": "${workspaceFolder}",
      "console": "integratedTerminal",
      "sourceMaps": true,
      "env": {
        "NODE_ENV": "development"
      }
    },
    {
      "name": "Debug Synaxarion Website (Next.js)",
      "type": "node",
      "request": "launch",
      "runtimeExecutable": "bun",
      "runtimeArgs": [
        "run",
        "dev",
        "--filter=apps/synaxarion-website"
      ],
      "cwd": "${workspaceFolder}",
      "console": "integratedTerminal",
      "sourceMaps": true,
      "env": {
        "NODE_ENV": "development"
      }
    },
    {
      "name": "Debug All (Turbo)",
      "type": "node",
      "request": "launch",
      "runtimeExecutable": "bun",
      "runtimeArgs": [
        "run",
        "dev"
      ],
      "cwd": "${workspaceFolder}",
      "console": "integratedTerminal",
      "sourceMaps": true,
      "env": {
        "NODE_ENV": "development"
      }
    },
    {
      "name": "Debug Tests (Vitest)",
      "type": "node",
      "request": "launch",
      "runtimeExecutable": "bun",
      "runtimeArgs": [
        "run",
        "test",
        "--filter=@church/ui-components"
      ],
      "cwd": "${workspaceFolder}",
      "console": "integratedTerminal",
      "sourceMaps": true,
      "env": {
        "NODE_ENV": "test"
      }
    },
    {
      "name": "Debug E2E Tests (Playwright)",
      "type": "node",
      "request": "launch",
      "runtimeExecutable": "bun",
      "runtimeArgs": [
        "run",
        "test:e2e",
        "--filter=apps/controller"
      ],
      "cwd": "${workspaceFolder}",
      "console": "integratedTerminal",
      "sourceMaps": true,
      "env": {
        "NODE_ENV": "test"
      }
    }
  ],
  "compounds": [
    {
      "name": "Debug Full Stack",
      "configurations": [
        "Debug Backend (NestJS)",
        "Debug Controller (Next.js)"
      ],
      "stopAll": true
    }
  ]
}
```

### 2.4 Tasks Configuration - مهام VS Code

أنشئ ملف `.vscode/tasks.json`:

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Install Dependencies",
      "type": "shell",
      "command": "bun install",
      "group": "build",
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": []
    },
    {
      "label": "Generate Prisma Client",
      "type": "shell",
      "command": "bun run db:generate",
      "group": "build",
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": []
    },
    {
      "label": "Push Database Schema",
      "type": "shell",
      "command": "bun run db:push",
      "group": "build",
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": []
    },
    {
      "label": "Run Migrations",
      "type": "shell",
      "command": "bun run db:migrate",
      "group": "build",
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": []
    },
    {
      "label": "Seed Database",
      "type": "shell",
      "command": "bun run db:seed",
      "group": "build",
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": []
    },
    {
      "label": "Start Dev Servers",
      "type": "shell",
      "command": "bun run dev",
      "group": "build",
      "isBackground": true,
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": {
        "pattern": ".*Local:.*http://localhost:(\\d+)",
        "background": {
          "activeOnStart": true,
          "beginsPattern": ".*Starting.*",
          "endsPattern": ".*ready.*"
        }
      }
    },
    {
      "label": "Build All",
      "type": "shell",
      "command": "bun run build",
      "group": "build",
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": []
    },
    {
      "label": "Run Tests",
      "type": "shell",
      "command": "bun run test",
      "group": "test",
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": []
    },
    {
      "label": "Run Tests with Coverage",
      "type": "shell",
      "command": "bun run test --coverage",
      "group": "test",
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": []
    },
    {
      "label": "Lint All",
      "type": "shell",
      "command": "bun run lint",
      "group": "build",
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": [
        {
          "owner": "eslint",
          "fileLocation": "relative",
          "pattern": "^(.*):(\\d+):(\\d+):\\s+(warning|error)\\s+(.*)$"
        }
      ]
    },
    {
      "label": "Format Code",
      "type": "shell",
      "command": "bun run format",
      "group": "build",
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": []
    },
    {
      "label": "Type Check",
      "type": "shell",
      "command": "bun run typecheck",
      "group": "build",
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": [
        {
          "owner": "typescript",
          "fileLocation": "relative",
          "pattern": "^(.*?)\\((\\d+),(\\d+)\\):\\s+(error|warning)\\s+TS(\\d+):\\s+(.*)$"
        }
      ]
    },
    {
      "label": "Start Docker Services",
      "type": "shell",
      "command": "docker compose up -d",
      "group": "build",
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": []
    },
    {
      "label": "Stop Docker Services",
      "type": "shell",
      "command": "docker compose down",
      "group": "build",
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": []
    },
    {
      "label": "Open Prisma Studio",
      "type": "shell",
      "command": "bun run db:studio",
      "group": "build",
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": []
    },
    {
      "label": "Generate API Types",
      "type": "shell",
      "command": "bun run generate:types",
      "group": "build",
      "presentation": {
        "reveal": "always",
        "panel": "new"
      },
      "problemMatcher": []
    }
  ]
}
```

---

## 3. Git Hooks - خطافات Git

### 3.1 Husky Configuration

```bash
# تثبيت Husky
bun add -d husky lint-staged --cwd .

# تهيئة Husky
bunx husky install

# إضافة pre-commit hook
bunx husky add .husky/pre-commit "bunx lint-staged"
```

### 3.2 lint-staged Configuration

أضف إلى `package.json` في الجذر:

```json
{
  "lint-staged": {
    "*.{ts,tsx,js,jsx}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{json,jsonc,md,css,html,yaml,yml}": [
      "prettier --write"
    ],
    "*.prisma": [
      "prisma format"
    ],
    "*.{ts,tsx}": [
      "tsc --noEmit --skipLibCheck"
    ]
  }
}
```

### 3.3 Commit Message Hook (اختياري)

```bash
# إضافة commit-msg hook
bunx husky add .husky/commit-msg "bunx commitlint --edit $1"
```

أضف `commitlint.config.js`:

```javascript
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'docs',
        'style',
        'refactor',
        'perf',
        'test',
        'chore',
        'revert',
        'build',
        'ci',
        'release'
      ]
    ],
    'subject-case': [2, 'always', 'sentence-case'],
    'subject-empty': [2, 'never'],
    'subject-max-length': [2, 'always', 100],
    'header-max-length': [2, 'always', 120]
  }
}
```

---

## 4. Development Scripts - نصوص التطوير

### 4.1 Package.json Scripts (Root)

```json
{
  "scripts": {
    "dev": "turbo run dev",
    "build": "turbo run build",
    "test": "turbo run test",
    "test:watch": "turbo run test:watch",
    "test:coverage": "turbo run test:coverage",
    "test:e2e": "turbo run test:e2e",
    "lint": "turbo run lint",
    "lint:fix": "turbo run lint:fix",
    "format": "turbo run format",
    "format:check": "turbo run format:check",
    "typecheck": "turbo run typecheck",
    "db:generate": "turbo run db:generate",
    "db:push": "turbo run db:push",
    "db:migrate": "turbo run db:migrate",
    "db:migrate:dev": "turbo run db:migrate:dev",
    "db:migrate:deploy": "turbo run db:migrate:deploy",
    "db:seed": "turbo run db:seed",
    "db:studio": "turbo run db:studio",
    "db:reset": "turbo run db:reset",
    "generate:types": "turbo run generate:types",
    "storybook": "turbo run storybook",
    "clean": "turbo run clean && rm -rf node_modules .turbo bun.lockb",
    "clean:all": "turbo run clean && rm -rf node_modules .turbo bun.lockb && bun install",
    "prepare": "husky install",
    "commitlint": "commitlint --edit",
    "release": "standard-version",
    "changelog": "standard-version --release-as"
  }
}
```

### 4.2 Per-Workspace Scripts Examples

#### apps/controller/package.json
```json
{
  "scripts": {
    "dev": "next dev -p 3000",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "format": "prettier --write \"**/*.{ts,tsx,json,md,css}\"",
    "format:check": "prettier --check \"**/*.{ts,tsx,json,md,css}\"",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage",
    "test:e2e": "playwright test",
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build",
    "db:generate": "prisma generate",
    "db:push": "prisma db push",
    "db:migrate": "prisma migrate dev",
    "db:migrate:deploy": "prisma migrate deploy",
    "db:seed": "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts",
    "db:studio": "prisma studio",
    "generate:types": "ts-node scripts/generate-api-types.ts"
  }
}
```

#### backend/nestjs-api/package.json
```json
{
  "scripts": {
    "build": "nest build",
    "start": "nest start",
    "start:dev": "nest start --watch",
    "start:debug": "nest start --debug --watch",
    "start:prod": "node dist/main",
    "lint": "eslint \"{src,apps,libs,test}/**/*.ts\" --fix",
    "format": "prettier --write \"**/*.{ts,json,md}\"",
    "format:check": "prettier --check \"**/*.{ts,json,md}\"",
    "typecheck": "tsc --noEmit",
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
  }
}
```

---

## 5. Code Quality Tools - أدوات جودة الكود

### 5.1 ESLint Configuration (`.eslintrc.js`)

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
    project: [
      "./tsconfig.json",
      "./packages/*/tsconfig.json",
      "./backend/nestjs-api/tsconfig.json"
    ]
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
    "tailwindcss/no-custom-classname": "off",
    "react-hooks/exhaustive-deps": "warn"
  },
  ignorePatterns: [
    "node_modules/",
    "dist/",
    "build/",
    ".next/",
    ".turbo/",
    "*.config.*",
    "*.lock",
    "bun.lockb"
  ]
}
```

### 5.2 Prettier Configuration (`.prettierrc`)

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
  "plugins": [
    "prettier-plugin-tailwindcss",
    "prettier-plugin-organize-imports"
  ],
  "overrides": [
    {
      "files": "*.prisma",
      "options": {
        "parser": "prisma"
      }
    },
    {
      "files": "*.md",
      "options": {
        "proseWrap": "always"
      }
    }
  ]
}
```

### 5.3 TypeScript Configuration

#### tsconfig.base.json (Root)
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

#### apps/controller/tsconfig.json
```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "incremental": true,
    "plugins": [
      { "name": "next" }
    ],
    "plugins": [
      { "name": "next" }
    ]
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### 5.4 Vitest Configuration (`vitest.config.ts`)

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

### 5.5 Jest Configuration (Backend) (`backend/nestjs-api/jest.config.js`)

```javascript
module.exports = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: 'src',
  testRegex: '.*\\.spec\\.ts$',
  transform: {
    '^.+\\.(t|j)s$': 'ts-jest'
  },
  collectCoverageFrom: [
    '**/*.(t|j)s',
    '!**/*.module.ts',
    '!**/*.entity.ts',
    '!**/*.dto.ts',
    '!**/*.interface.ts',
    '!**/*.enum.ts',
    '!**/main.ts',
    '!**/*.spec.ts'
  ],
  coverageDirectory: '../coverage',
  testEnvironment: 'node',
  moduleNameMapper: {
    '^@church/(.*)$': '<rootDir>/../packages/$1/src'
  },
  setupFilesAfterAll: ['<rootDir>/../test/jest.setup.ts']
};
```

---

## 6. Project Structure for Development

```
church-management-platform/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml
│   │   ├── cd.yml
│   │   └── dependabot.yml
│   ├── ISSUE_TEMPLATE/
│   └── PULL_REQUEST_TEMPLATE.md
├── .husky/
│   ├── pre-commit
│   └── commit-msg
├── .vscode/
│   ├── extensions.json
│   ├── settings.json
│   ├── launch.json
│   └── tasks.json
├── apps/
│   ├── controller/
│   ├── deacons-website/
│   ├── liturgy-presentation/
│   └── synaxarion-website/
├── packages/
│   ├── ui-components/
│   ├── liturgical-theming/
│   ├── api-client/
│   ├── utilities/
│   └── api-types/
├── backend/
│   └── nestjs-api/
├── docker/
│   ├── docker-compose.yml
│   ├── docker-compose.dev.yml
│   ├── docker-compose.prod.yml
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   └── .dockerignore
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── turbo.json
├── package.json
├── tsconfig.base.json
├── .eslintrc.js
├── .prettierrc
├── .prettierignore
├── .gitignore
├── .env.example
├── bun.lockb
├── turbo.json
├── README.md
└── CHANGELOG.md
```

---

## 7. Debugging Tips - نصائح التصحيح

### 7.1 Debugging Next.js Applications

```bash
# 1. استخدم VS Code Debug Configuration
# 2. ضع Breakpoints في الكود
# 3. ابدأ Debug Session من Run & Debug Panel

# للـ Console Logs في Server Components:
console.log('Server:', data); // يظهر في Terminal

# للـ Client Components:
console.log('Client:', data); // يظهر في Browser Console
```

### 7.2 Debugging NestJS Backend

```bash
# 1. استخدم VS Code Debug Configuration "Debug Backend (NestJS)"
# 2. الـ Debug Port افتراضياً: 9229
# 3. Swagger متاح على: http://localhost:3001/api/docs

# للـ Logs:
logger.log('Info message');
logger.error('Error message', error.stack);
logger.warn('Warning message');
logger.debug('Debug message'); // فقط إذا LOG_LEVEL=debug
```

### 7.3 Debugging Prisma

```bash
# Prisma Studio للـ Database Visualization
bun run db:studio

# Query Logging في Development
# في prisma/schema.prisma:
generator client {
  provider = "prisma-client-js"
  previewFeatures = ["fullTextSearch", "fullTextIndex"]
}

# في Application:
const prisma = new PrismaClient({
  log: [
    { emit: 'event', level: 'query' },
    { emit: 'stdout', level: 'error' },
    { emit: 'stdout', level: 'warn' }
  ]
});

prisma.$on('query', (e) => {
  console.log('Query:', e.query);
  console.log('Duration:', e.duration, 'ms');
});
```

### 7.4 Debugging Tests

```bash
# Vitest UI
bun run test --ui

# Vitest Watch Mode
bun run test:watch

# Debug Specific Test
# في VS Code: اضغط على "Debug" بجانب الاختبار في Test Explorer

# Playwright Debug
bun run test:e2e --debug
# أو
npx playwright test --debug
```

---

## 8. Performance Profiling - تحليل الأداء

### 8.1 Next.js Analytics

```bash
# Next.js Build Analysis
ANALYZE=true bun run build

# أو استخدم @next/bundle-analyzer
# في next.config.js:
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true'
});
module.exports = withBundleAnalyzer(nextConfig);
```

### 8.2 React DevTools Profiler

1. افتح React DevTools في Browser
2. انتقل إلى Profiler Tab
3. اضغط Record
4. تفاعل مع التطبيق
5. اضغط Stop
6. حلل الـ Flamegraph و Ranked Charts

### 8.3 Database Query Analysis

```sql
-- في PostgreSQL:
-- Enable query logging
ALTER SYSTEM SET log_statement = 'all';
ALTER SYSTEM SET log_min_duration_statement = 0;
SELECT pg_reload_conf();

-- تحليل الاستعلامات البطيئة
SELECT * FROM pg_stat_statements 
ORDER BY mean_exec_time DESC 
LIMIT 20;

-- Index Usage
SELECT * FROM pg_stat_user_indexes 
WHERE idx_scan = 0;
```

---

## 9. Environment-Specific Configurations

### 9.1 Development (.env.development)
```bash
NODE_ENV=development
LOG_LEVEL=debug
DATABASE_URL=postgresql://church_user:password@localhost:5432/church_db
REDIS_URL=redis://localhost:6379
JWT_SECRET=dev-secret-key
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 9.2 Staging (.env.staging)
```bash
NODE_ENV=staging
LOG_LEVEL=info
DATABASE_URL=postgresql://user:pass@staging-db:5432/church_db
REDIS_URL=redis://staging-redis:6379
JWT_SECRET=staging-secret-key
NEXT_PUBLIC_API_URL=https://api-staging.church.com
NEXT_PUBLIC_APP_URL=https://staging.church.com
```

### 9.3 Production (.env.production)
```bash
NODE_ENV=production
LOG_LEVEL=warn
DATABASE_URL=postgresql://user:pass@prod-db:5432/church_db
REDIS_URL=redis://prod-redis:6379
JWT_SECRET=super-secret-production-key
NEXT_PUBLIC_API_URL=https://api.church.com
NEXT_PUBLIC_APP_URL=https://church.com
```

---

## 10. Troubleshooting Common Issues

| المشكلة | الحل |
|----------|-------|
| `Module not found` | `bun install` ثم `bun run generate:types` |
| `Port already in use` | `lsof -ti:PORT | xargs kill -9` |
| `Prisma Client outdated` | `bun run db:generate` |
| `Type errors after pull` | `bun run typecheck` ثم أصلح الأخطاء |
| `ESLint errors` | `bun run lint:fix` |
| `Prettier conflicts` | `bun run format` |
| `Tests failing` | `bun run test --reporter=verbose` |
| `Build fails` | `bun run clean && bun install && bun run build` |
| `Docker permission denied` | `sudo usermod -aG docker $USER` ثم logout/login |
| `Database connection refused` | `docker compose up -d postgres` وتحقق من `.env` |

---

## 11. Useful Resources - موارد مفيدة

### 11.1 Documentation Links

| الأداة | الرابط |
|--------|--------|
| **Bun** | https://bun.sh/docs |
| **Turbo** | https://turbo.build/repo/docs |
| **Next.js** | https://nextjs.org/docs |
| **NestJS** | https://docs.nestjs.com |
| **Prisma** | https://www.prisma.io/docs |
| **TanStack Query** | https://tanstack.com/query/latest |
| **Radix UI** | https://www.radix-ui.com |
| **Tiptap** | https://tiptap.dev |
| **Tailwind CSS v4** | https://tailwindcss.com/docs |
| **TypeScript** | https://www.typescriptlang.org/docs |
| **Vitest** | https://vitest.dev |
| **Playwright** | https://playwright.dev |
| **Storybook** | https://storybook.js.org |
| **Docker** | https://docs.docker.com |
| **PostgreSQL** | https://www.postgresql.org/docs |

### 11.2 Internal Documentation

| المستند | المسار |
|----------|--------|
| System Architecture | `docs/01-architecture/SYSTEM_ARCHITECTURE.md` |
| Database Schema | `docs/02-database/DATABASE_SCHEMA.md` |
| API Documentation | `http://localhost:3001/api/docs` (عند تشغيل Backend) |
| Component Library | `docs/05-design-system/COMPONENTS.md` |
| Design System | `docs/05-design-system/DESIGN_SYSTEM.md` |
| Stitch Prompts | `docs/05-design-system/STITCH_PROMPTS/` |
| Package List | `docs/06-packages/PACKAGE_LIST.md` |
| Installation Guide | `docs/06-packages/PACKAGE_INSTALLATION.md` |

---

## 12. Onboarding Checklist for New Developers

- [ ] Clone Repository
- [ ] Install Bun (`curl -fsSL https://bun.sh/install | bash`)
- [ ] Install VS Code + Extensions (`.vscode/extensions.json`)
- [ ] Copy `.env.example` to `.env` and configure
- [ ] Run `bun install`
- [ ] Start Docker Services (`docker compose up -d`)
- [ ] Run `bun run db:generate`
- [ ] Run `bun run db:push`
- [ ] Run `bun run db:seed`
- [ ] Run `bun run dev`
- [ ] Verify all URLs work (3000-3004, 3001, 5555)
- [ ] Open Prisma Studio (`bun run db:studio`)
- [ ] Read Architecture Documentation
- [ ] Review Component Library
- [ ] Run Tests (`bun run test`)
- [ ] Make first commit with Conventional Commits

---

*تم إنشاؤه في: 2026-11-27 | Phase 07 - Packages & Installation*