# P03 — قواعد الكود وأدوات الجودة

> **الهدف**: أي كود لاحق يُفحص تلقائيًا. الأخطاء النمطية تُمنع قبل commit لا بعد شهر.
> **المرجع**: `docs/08-devops/COMMIT_CONVENTIONS.md` · `docs/08-devops/GIT_WORKFLOW.md`
> **الزمن الواقعي**: نصف يوم.

---

## 1. Prettier

`.prettierrc` في الجذر:

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2,
  "endOfLine": "lf"
}
```

> `endOfLine: "lf"` إلزامي — بدونها يختلف التنسيق بين جهازك (Windows/CRLF) و الحاويات (LF) ويظهر diff كامل في كل ملف.

`.prettierignore`:

```
node_modules
.next
dist
.turbo
coverage
docs/**/code.html
Stitch Designs/**
```

> `Stitch Designs/*/code.html` ملفات مولّدة من Google Stitch — لا تُعدَّل ولا تُنسَّق.

---

## 2. ESLint

> **تصحيح**: `docs/06-packages/PACKAGE_LIST.md` يستخدم `eslint ^8` مع إضافات. ESLint 9 يستخدم `eslint.config.js` (flat config). سنستخدم 9.

`eslint.config.js` في الجذر:

```js
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      "**/node_modules/**",
      "**/.next/**",
      "**/dist/**",
      "Stitch Designs/**",
    ],
  },
  ...tseslint.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_" },
      ],
      "no-console": ["warn", { allow: ["warn", "error"] }],
    },
  },
  {
    files: ["**/*.prisma.ts", "backend/**"],
    rules: { "no-console": "off" },
  },
);
```

```bash
bun add -d -w eslint @typescript-eslint/eslint-plugin @typescript-eslint/parser
```

> `no-explicit-any: error` صارم منذ البداية. في مشروع 36 ميزة، `any` واحد في نوع مشترك يتسرب لعشرات الملفات ويُلغي فائدة TypeScript.

---

## 3. Husky + commitlint — حماية الرسائل

```bash
bun add -d -w husky lint-staged @commitlint/cli @commitlint/config-conventional
bunx husky init
```

`.husky/pre-commit`:

```bash
bunx lint-staged
```

`.husky/commit-msg`:

```bash
bunx commitlint --edit "$1"
```

`package.json` الجذر أضف:

```json
"lint-staged": {
  "*.{ts,tsx}": ["eslint --fix", "prettier --write"],
  "*.{json,md,css}": ["prettier --write"]
}
```

**اختبر أنه يعمل فعليًا**:

```bash
echo "test" > t.txt && git add t.txt
git commit -m "سيئة"
```

**المتوقع**: commit **يُرفض** برسالة من commitlint. احذف `t.txt`.

> إن لم يُرفض، Husky غير مثبّت بشكل صحيح — لا ترحل للمرحلة التالية.

---

## 4. صيغة الـ commit (المعتمدة)

من `docs/08-devops/COMMIT_CONVENTIONS.md`:

```
<type>(<scope>): <description in English, imperative, lowercase>
```

**Types**: `feat` `fix` `docs` `style` `refactor` `perf` `test` `chore` `build` `ci` `revert`
**Breaking change**: `feat!`

**Scopes** المستخدمة في هذا المشروع:

| النوع   | أمثلة                                                                                                                                                                                   |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| تطبيقات | `controller` `deacons` `liturgy` `synaxarion`                                                                                                                                           |
| وحدات   | `auth` `members` `classes` `events` `attendance` `academic` `exams` `results` `missing` `users` `roles` `notifications` `reports` `calendar` `settings` `import-export` `activity-logs` |
| مشتركة  | `ui` `api` `db` `config` `docker` `ci` `deps` `utils`                                                                                                                                   |

أمثلة جاهزة موجودة في تبويب `08-commit-pr.md` لكل ميزة.

---

## 5. `.vscode/`

`.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": { "source.fixAll.eslint": "explicit" },
  "files.eol": "\n",
  "typescript.tsdk": "node_modules/typescript/lib",
  "editor.rulers": [100]
}
```

`.vscode/extensions.json`:

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "Prisma.prisma",
    "bradlc.vscode-tailwindcss",
    "eamodio.gitlens",
    "ms-azuretools.vscode-docker"
  ]
}
```

`.vscode/settings.json` يُرفع إلى Git (فريق مستقبلي يستفيد). لكن احذف من `.gitignore` السطر `.vscode/` الموجود في `PROJECT_STRUCTURE.md` — يتعارض مع رفع الإعدادات. **قرار**: نتجاهل `.vscode/*` عدا `settings.json` و `extensions.json`.

commit:

```bash
git add . && git commit -m "chore(config): eslint prettier husky commitlint and vscode settings"
```

---

## بوابة إنهاء P03

- [x] `git commit -m "سيئة"` **يُرفض** فعليًا
- [x] `bunx lint-staged` يعمل
- [x] commit جيد بصيغة صحيحة نجح
- [x] VS Code يقترح الامتدادات ويحفظ منسَّقًا

**التالي**: `P04-docker-database.md`
