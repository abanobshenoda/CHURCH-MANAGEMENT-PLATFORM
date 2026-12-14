# P10 — Scaffold التطبيقات الثلاثة المتبقية

> **الهدف**: `liturgy-presentation` على :3003، `synaxarion-website` على :3004، `deacons-website` على :3002 — تعمل فارغة لكنها تشتغل مع الـ monorepo وتشترك في الـ packages.
> **الزمن الواقعي**: يوم واحد.
> **استراتيجية**: نسخ scaffold `apps/controller` مع تغييرات دقيقة لكل تطبيق.

---

## 1. liturgy-presentation — ميزة العرض للشاشات الكبيرة

```bash
cd apps
bunx create-next-app@latest liturgy-presentation --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-turbopack --use-bun
```

**الاختلافات عن Controller**:
- لا Middleware حماية — هذا التطبيق **عام** (شاشات الكنيسة)
- Layout مختلف: شاشة كاملة، بدون Sidebar، خطوط ضخمة
- Provider إضافي: `HighContrastProvider` + `FontScalerProvider`
- مسار `app/remote` للتحكم من الموبايل

`apps/liturgy-presentation/src/app/globals.css` — إضافة tokens العرض:
```css
@import "tailwindcss";

@theme {
  --color-primary: #1e3a5f;
  --color-primary-hover: #152d4a;
  --color-background: #0f172a;   /* عرض داكن افتراضي */
  --color-surface: #1e293b;
  --color-text: #f1f5f9;
  --color-text-muted: #94a3b8;
  --color-border: #334155;

  --font-display: "Cairo", system-ui, sans-serif;
  --font-body: "Cairo", system-ui, sans-serif;

  --font-size-h1: clamp(3rem, 8vw, 6rem);    /* مقروء من 5 متر */
  --font-size-h2: clamp(2rem, 6vw, 4rem);
  --font-size-body: clamp(1.5rem, 4vw, 2.5rem);
  --font-size-caption: clamp(1rem, 2.5vw, 1.5rem);
}
```

`apps/liturgy-presentation/src/app/layout.tsx`:
```tsx
import { Providers } from './providers';
import { cairo } from './fonts';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className={`${cairo.className} font-display text-[var(--font-size-body)]`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

`apps/liturgy-presentation/src/app/page.tsx` — شاشة اختبار:
```tsx
export default function PresentationHome() {
  return (
    <div className="flex h-screen items-center justify-center bg-[var(--color-background)] p-8 text-center">
      <div className="max-w-4xl">
        <h1 className="text-[var(--font-size-h1)] font-bold mb-4">ليتورجيا</h1>
        <p className="text-[var(--font-size-h2)] text-[var(--color-text-muted)]">
          عرض الليتورجيا — جاهز للشاشات والبروجيكتور
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {['Single', 'Dual', 'Triple'].map((mode) => (
            <div key={mode} className="p-6 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg">
              <h3 className="text-[var(--font-size-body)] font-semibold">{mode} Screen</h3>
              <p className="text-[var(--color-text-muted)]">غير مفعل — ميزة <code>liturgy-presentation-mode</code></p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

---

## 2. synaxarion-website — موقع عام للقراءات والقديسين

```bash
cd apps
bunx create-next-app@latest synaxarion-website --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-turbopack --use-bun
```

**الاختلافات**:
- موقع **عام تماماً** — لا تسجيل دخول، لا حماية
- SEO حاسم: `next-seo` + `next-sitemap`
- SSG/ISR للصفحات الثابتة (قراءات اليوم، ملفات القديسين)
- RTL/LTR + عربي/إنجليزي (next-intl)

`apps/synaxarion-website/src/app/globals.css`:
```css
@import "tailwindcss";

@theme {
  --color-primary: #1e3a5f;
  --color-primary-hover: #152d4a;
  --color-secondary: #c8a95c;
  --color-background: #fafafa;
  --color-surface: #ffffff;
  --color-text: #1a1a1a;
  --color-text-muted: #6b7280;
  --color-border: #e5e7eb;
}
```

`apps/synaxarion-website/src/app/page.tsx`:
```tsx
export default function SynaxarionHome() {
  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">السينكسار</h1>
          <nav className="flex gap-4 text-sm">
            <a href="/daily" className="hover:text-[var(--color-primary)]">قراءات اليوم</a>
            <a href="/saints" className="hover:text-[var(--color-primary)]">القديسون</a>
            <a href="/calendar" className="hover:text-[var(--color-primary)]">التقويم</a>
            <a href="/search" className="hover:text-[var(--color-primary)]">بحث</a>
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-12 text-center">
        <h2 className="text-4xl font-bold mb-4">قراءات اليوم والقديسون</h2>
        <p className="text-[var(--color-text-muted)] text-lg mb-8 max-w-2xl mx-auto">
          موقع السينكسار يقدّم القراءات اليومية، سير القديسين، والتقويم القبطي — مجانًا وللجميع.
        </p>
        <div className="grid gap-4 md:grid-cols-3 max-w-3xl mx-auto">
          <a href="/daily" className="p-6 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg hover:border-[var(--color-primary)] transition">
            <h3 className="text-xl font-semibold mb-2">قراءات اليوم</h3>
            <p className="text-[var(--color-text-muted)]">القراءات، الأعياد، والأصوام</p>
          </a>
          <a href="/saints" className="p-6 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg hover:border-[var(--color-primary)] transition">
            <h3 className="text-xl font-semibold mb-2">القديسون</h3>
            <p className="text-[var(--color-text-muted)]">سير، أعياد، وتذكارات</p>
          </a>
          <a href="/calendar" className="p-6 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg hover:border-[var(--color-primary)] transition">
            <h3 className="text-xl font-semibold mb-2">التقويم القبطي</h3>
            <p className="text-[var(--color-text-muted)]">تحويل التواريخ، المناسبات</p>
          </a>
        </div>
      </main>
    </div>
  );
}
```

---

## 3. deacons-website — موقع المدرسة العام

```bash
cd apps
bunx create-next-app@latest deacons-website --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-turbopack --use-bun
```

**الاختلافات**:
- CMS pages + News + Media
- next-intl للمسارات: `/ar/...` و `/en/...`
- `next-seo` + `next-sitemap`
- لوحة تحكم `/admin` محمية (تستخدم `authentication` من `packages/api-client`)

`apps/deacons-website/src/app/globals.css` — نفس الألوان:
```css
@import "tailwindcss";

@theme {
  --color-primary: #1e3a5f;
  --color-primary-hover: #152d4a;
  --color-secondary: #c8a95c;
  --color-background: #fafafa;
  --color-surface: #ffffff;
  --color-text: #1a1a1a;
  --color-text-muted: #6b7280;
  --color-border: #e5e7eb;
}
```

`apps/deacons-website/src/app/[locale]/page.tsx` — صفحة رئيسية:
```tsx
import { Metadata } from 'next';
import Link from 'next/link';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: 'مدرسة الشمامسة', description: 'موقع مدرسة الشمامسة الرسمي' };
}

export default function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isAr = locale === 'ar';
  return (
    <html lang={locale} dir={isAr ? 'rtl' : 'ltr'}>
      <body className="min-h-screen bg-[var(--color-background)]">
        <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold">مدرسة الشمامسة</h1>
            <nav className="flex gap-4 text-sm">
              <Link href={`/${locale}/about`} className="hover:text-[var(--color-primary)]">عن المدرسة</Link>
              <Link href={`/${locale}/news`} className="hover:text-[var(--color-primary)]">أخبار</Link>
              <Link href={`/${locale}/events`} className="hover:text-[var(--color-primary)]">فعاليات</Link>
              <Link href={`/${locale}/programs`} className="hover:text-[var(--color-primary)]">برامج</Link>
              <Link href={`/${locale}/contact`} className="hover:text-[var(--color-primary)]">تواصل</Link>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-12">
          <section className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">{isAr ? 'مرحبًا بكم في مدرسة الشمامسة' : 'Welcome to Deacons School'}</h2>
            <p className="text-[var(--color-text-muted)] text-lg max-w-2xl mx-auto">
              {isAr ? 'نقدم التعليم الكنسي المتكامل للشمامسة من جميع الأعمار، ببرامج معتمدة ومعلمين مؤهلين.' : 'We provide comprehensive ecclesiastical education for deacons of all ages with certified programs and qualified teachers.'}
            </p>
          </section>
        </main>
      </body>
    </html>
  );
}
```

---

## 4. تحديث monorepo configs لكل تطبيق

كل `apps/*/package.json`:
```json
{
  "name": "liturgy-presentation",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3003",
    "build": "next build",
    "start": "next start -p 3003",
    "lint": "next lint",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@church/ui-components": "workspace:*",
    "@church/liturgical-theming": "workspace:*",
    "@church/api-client": "workspace:*",
    "@church/utilities": "workspace:*",
    "@church/api-types": "workspace:*",
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0"
  },
  "devDependencies": {
    "@types/node": "^22.0.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "typescript": "^5.6.0",
    "eslint": "^9.0.0",
    "prettier": "^3.3.0"
  }
}
```

> **منافذ مختلفة**: كل تطبيق على منفذ منفصل. Controller = 3000، Deacons = 3002، Liturgy = 3003، Synaxarion = 3004.

`apps/liturgy-presentation/tsconfig.json`:
```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": { "baseUrl": ".", "paths": { "@/*": ["src/*"] } },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

(نفسه للثلاثة، غيّر الاسم فقط).

---

## 5. `turbo.json` — أضف الـ tasks للمنافذ

```json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "dev": { "cache": false, "persistent": true },
    "build": { "dependsOn": ["^build"], "outputs": [".next/**", "!.next/cache/**"] },
    "test": { "outputs": ["coverage/**"] },
    "lint": {},
    "typecheck": {}
  },
  "globalEnv": ["NODE_ENV", "DATABASE_URL", "JWT_SECRET", "REDIS_URL"]
}
```

---

## 6. تشغيل الكل معًا

```bash
bun install
bun run dev
```

**المتوقع في 4 نوافذ/تبويبات**:
- `apps/controller` → http://localhost:3000
- `apps/deacons-website` → http://localhost:3002
- `apps/liturgy-presentation` → http://localhost:3003
- `apps/synaxarion-website` → http://localhost:3004
- `backend/nestjs-api` → http://localhost:3001/api/docs

> **نصيحة**: استخدم `tmux` أو `screen` أو 4 نوافذ terminal. Turborepo `dev` مع `persistent: true` يشغلهم معًا، لكن رؤية اللوجز منفصلة أسهل للتصحيح.

---

## 7. commit

```bash
git add apps/liturgy-presentation apps/synaxarion-website apps/deacons-website
git commit -m "feat(apps): scaffold liturgy, synaxarion, deacons apps sharing packages"
git push origin develop
```

---

## بوابة إنهاء P10

- [ ] الأربعة تطبيقات تعمل مع `bun run dev`
- [ ] كل تطبيق على منفذه الخاص
- [ ] RTL/LTR يعمل في كل تطبيق
- [ ] Dark/Light يعمل في كل تطبيق
- [ ] `@church/ui-components` و `@church/api-client` مستوردة وتعمل
- [ ] لا أخطاء TypeScript عبر الـ monorepo (`bun run typecheck`)
- [ ] Swagger على :3001/api/docs مفتوح

**التالي**: ميزة **#1: `coptic-calendar`** — ابدأ من `docs/13-execution/FEATURES/coptic-calendar/README.md`

---

## ملخص المراحل التأسيسية (P00–P10) — للمراجعة السريعة

| المرحلة | الملف | الحالة |
|---|---|---|
| P00 | بيئة التطوير | ⬜ |
| P01 | مستودع Git | ⬜ |
| P02 | Monorepo | ⬜ |
| P03 | أدوات الجودة | ⬜ |
| P04 | Docker DB | ⬜ |
| P05 | Schema + Seed | ⬜ |
| P06 | NestJS | ⬜ |
| P07 | API Viewer | ⬜ |
| P08 | Next.js Controller | ⬜ |
| P09 | Frontend ↔ Backend | ⬜ |
| P10 | التطبيقات الثلاثة | ⬜ |

> لا تبدأ أي ميزة قبل أن تكون كل العلامات خضراء. التأسيس غير المستقر = إعادة كتابة ميزات لاحقًا.