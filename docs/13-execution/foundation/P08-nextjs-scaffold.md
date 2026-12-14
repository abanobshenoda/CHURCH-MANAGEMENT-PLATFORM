# P08 — Next.js Controller: الهيكل الأولي

> **الهدف**: تطبيق `apps/controller` يعمل على `http://localhost:3000` مع RTL كامل، Dark/Light، Design tokens من Stitch، وربط Types من الـ API.
> **المرجع**: `docs/01-architecture/PROJECT_STRUCTURE.md` §2 · `docs/05-design-system/DESIGN_SYSTEM.md` · `STITCH_PROMPTS/GLOBAL_DESIGN_PROMPT.md`
> **الزمن الواقعي**: يومان (أول scaffold + التوحيد).

---

## 1. الإنشاء

```bash
cd apps
bunx create-next-app@latest controller --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-turbopack --use-bun
```

> **`--no-turbopack`**: Turbopack لا يزال تجريبيًا مع Next.js 14 App Router، ويكسر أحياناً CSS-first في Tailwind v4.

اختر الخيارات:
- Would you like to use `src/` directory? → **Yes**
- Would you like to use Tailwind CSS? → **Yes**
- Would you like to use `import alias`? → **Yes** (كما هو `@/*`)
- Would you like to use ESLint? → **Yes**

---

## 2. Tailwind v4 — CSS-first (لا `tailwind.config.js`)

> `docs/01-architecture/PROJECT_STRUCTURE.md` يذكر `tailwind.config.ts` و `docs/06-packages/PACKAGE_LIST.md` يضع إضافات v3 (`@tailwindcss/forms`, `aspect-ratio`, `tailwindcss-animate`) — **كلاهما غير متوافق مع v4**. v4 يستخدم `@theme` في CSS.

`apps/controller/src/app/globals.css`:
```css
@import "tailwindcss";

@theme {
  --color-primary: #1e3a5f;
  --color-primary-hover: #152d4a;
  --color-secondary: #c8a95c;
  --color-secondary-hover: #b8964f;
  --color-background: #fafafa;
  --color-surface: #ffffff;
  --color-text: #1a1a1a;
  --color-text-muted: #6b7280;
  --color-border: #e5e7eb;
  --color-error: #dc2626;
  --color-success: #16a34a;
  --color-warning: #f59e0b;
  --color-info: #2563eb;

  --font-sans: "Cairo", "Inter", system-ui, sans-serif;
  --font-arabic: "Cairo", system-ui, sans-serif;

  --spacing-unit: 4px;

  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
}

@layer base {
  :root {
    --color-bg: var(--color-background);
    --color-fg: var(--color-text);
  }
  .dark {
    --color-bg: #0f172a;
    --color-fg: #f1f5f9;
    --color-surface: #1e293b;
    --color-border: #334155;
    --color-text-muted: #94a3b8;
  }
  html { scroll-behavior: smooth; }
  body { @apply bg-[var(--color-bg)] text-[var(--color-fg)] font-sans antialiased; }
}

@layer utilities {
  .rtl { direction: rtl; }
  .ltr { direction: ltr; }
}
```

**خطوط Cairo** — أضف في `apps/controller/src/app/layout.tsx`:
```tsx
import { Cairo } from 'next/font/google';
const cairo = Cairo({ subsets: ['arabic', 'latin'], variable: '--font-cairo', display: 'swap' });
```

> الألوان أعلاه **مبدئية** — ستستبدل بقيم من `Stitch Designs/Controller/Dashboard Overview/DESIGN.md` و `GLOBAL_DESIGN_PROMPT.md`. لا تكتب قيم ثابتة في الكود — كل لون يأتي من CSS variable.

---

## 3. RTL/LTR + Dark/Light — Providers

`packages/ui-components/src/providers/ThemeProvider.tsx` (مشاركة):
```tsx
"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Theme = 'light' | 'dark' | 'system';
type Direction = 'rtl' | 'ltr';

const ThemeContext = createContext<{ theme: Theme; setTheme: (t: Theme) => void } | null>(null);
const DirContext = createContext<{ dir: Direction; setDir: (d: Direction) => void } | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('system');
  useEffect(() => {
    const saved = localStorage.getItem('theme') as Theme | null;
    if (saved) setTheme(saved);
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handle = () => { if (theme === 'system') document.documentElement.classList.toggle('dark', media.matches); };
    media.addEventListener('change', handle);
    handle();
    return () => media.removeEventListener('change', handle);
  }, [theme]);
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') { root.classList.toggle('dark', window.matchMedia('(prefers-color-scheme: dark)').matches); }
    else { root.classList.toggle('dark', theme === 'dark'); }
    localStorage.setItem('theme', theme);
  }, [theme]);
  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export function DirProvider({ children }: { children: ReactNode }) {
  const [dir, setDir] = useState<Direction>('rtl');
  useEffect(() => {
    const saved = localStorage.getItem('dir') as Direction | null;
    if (saved) setDir(saved);
  }, []);
  useEffect(() => {
    document.documentElement.dir = dir;
    localStorage.setItem('dir', dir);
  }, [dir]);
  return <DirContext.Provider value={{ dir, setDir }}>{children}</DirContext.Provider>;
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be within ThemeProvider');
  return ctx;
};
export const useDir = () => {
  const ctx = useContext(DirContext);
  if (!ctx) throw new Error('useDir must be within DirProvider');
  return ctx;
};
```

---

## 4. ربط الـ Types من الـ API

```bash
cd apps/controller
bun add @church/api-types @church/api-client @church/utilities @church/ui-components @church/liturgical-theming
```

`package.json` في `apps/controller` — أضف workspace dependencies:
```json
"dependencies": {
  "@church/api-types": "workspace:*",
  "@church/api-client": "workspace:*",
  "@church/utilities": "workspace:*",
  "@church/ui-components": "workspace:*",
  "@church/liturgical-theming": "workspace:*"
}
```

`apps/controller/tsconfig.json` — أرث من الجذر:
```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

---

## 5. `src/app/providers.tsx`

```tsx
"use client";
import { ThemeProvider, DirProvider } from '@church/ui-components/providers';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useState } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: { staleTime: 1000 * 60, retry: 1 },
      mutations: { retry: 0 },
    },
  }));
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <DirProvider>
          {children}
        </DirProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
```

`src/app/layout.tsx`:
```tsx
import { Providers } from './providers';
import { cairo } from './fonts';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className={cairo.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

---

## 6. Middleware: حماية المسارات + لغة

`src/middleware.ts`:
```ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const publicPaths = ['/login', '/register', '/forgot-password'];

export function middleware(request: NextRequest) {
  const token = request.cookies.get('accessToken')?.value;
  const { pathname } = request.nextUrl;

  if (!token && !publicPaths.some(p => pathname.startsWith(p))) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
```

> لا تبنِ الـ Auth middleware هنا — ميزة `authentication` (#2) ستضيفه. هذا middleware أبسط لحماية المسارات.

---

## 7. الصفحة الأولى: Dashboard سكيليتون

`src/app/(dashboard)/layout.tsx`:
```tsx
import { Sidebar, Header } from '@church/ui-components/layout';
import { ReactNode } from 'react';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-[var(--color-bg)]">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
```

`src/app/(dashboard)/page.tsx`:
```tsx
export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">لوحة التحكم</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg">
          <p className="text-sm text-[var(--color-text-muted)]">إجمالي الأعضاء</p>
          <p className="text-3xl font-bold">—</p>
        </div>
        <div className="p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg">
          <p className="text-sm text-[var(--color-text-muted)]">الحضور اليوم</p>
          <p className="text-3xl font-bold">—</p>
        </div>
        <div className="p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg">
          <p className="text-sm text-[var(--color-text-muted)]">فعاليات هذا الأسبوع</p>
          <p className="text-3xl font-bold">—</p>
        </div>
        <div className="p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg">
          <p className="text-sm text-[var(--color-text-muted)]">مهمات غياب مفتوحة</p>
          <p className="text-3xl font-bold">—</p>
        </div>
      </div>
    </div>
  );
}
```

---

## 8. Login Page — من تصميم Stitch

`src/app/(auth)/login/page.tsx`:
```tsx
"use client";
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button, Input, Card } from '@church/ui-components/primitives';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/login', {  // سيتم استبدالها بـ api-client في ميزة auth
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (!res.ok) throw new Error('بيانات غير صحيحة');
      router.push(redirect);
      router.refresh();
    } catch (err) { setError((err as Error).message); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)] p-4">
      <Card className="w-full max-w-md p-6 space-y-4">
        <h1 className="text-2xl font-bold text-center">دخول الشمامسة</h1>
        {error && <p className="text-red-500 text-center text-sm">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">البريد الإلكتروني</label>
            <Input value={email} onChange={e => setEmail(e.target.value)} type="email" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">كلمة المرور</label>
            <Input value={password} onChange={e => setPassword(e.target.value)} type="password" required />
          </div>
          <Button type="submit" className="w-full">دخول</Button>
        </form>
      </Card>
    </div>
  );
}
```

---

## 9. تشغيل وتحقق

```bash
# من الجذر
bun run dev
```
**المتوقع**: التطبيق على `http://localhost:3000`، يعرض Dashboard (محمي) و Login.

---

## 10. commit

```bash
git add apps/controller
git commit -m "feat(controller): scaffold nextjs with rtl theming providers and design tokens"
git push origin develop
```

---

## بوابة إنهاء P08

- [ ] `http://localhost:3000` يفتح
- [ ] Login page تعمل وتوجّه للـ Dashboard
- [ ] RTL حقيقي: `document.dir === 'rtl'` والعناصر تنعكس
- [ ] Dark/Light يتغير من `localStorage` ويستمر بعد refresh
- [ ] لا أخطاء TypeScript (`bun run typecheck`)
- [ ] Fonts Cairo محملة (`cairo.variable` في html)

**التالي**: `P09-frontend-backend-link.md`