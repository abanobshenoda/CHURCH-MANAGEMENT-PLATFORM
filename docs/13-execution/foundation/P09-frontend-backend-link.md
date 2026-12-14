# P09 — ربط Frontend ↔ Backend (أول Request حقيقي)

> **الهدف**: `apps/controller` يعرض بيانات من `backend/nestjs-api` عبر `@church/api-client` وأنواع مولّدة من OpenAPI.
> **الزمن الواقعي**: يوم واحد.

---

## 1. `@church/api-client` — Ky + TanStack Query + Interceptors

`packages/api-client/src/client/ky-client.ts`:
```ts
import ky, { KyInstance, Options, HTTPError } from 'ky';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const kyClient: KyInstance = ky.create({
  prefixUrl: `${API_URL}/api/v1`,
  credentials: 'include',
  hooks: {
    beforeRequest: [
      (request) => {
        const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
        if (token) request.headers.set('Authorization', `Bearer ${token}`);
      },
    ],
    afterResponse: [
      async (request, options, response) => {
        if (response.status === 401) {
          // محاولة تجديد التوكن
          try {
            const refresh = await ky.post(`${API_URL}/api/v1/auth/refresh`, { credentials: 'include' }).json<{ accessToken: string }>();
            localStorage.setItem('accessToken', refresh.accessToken);
            // إعادة الطلب الأصلي
            request.headers.set('Authorization', `Bearer ${refresh.accessToken}`);
            return ky(request);
          } catch {
            // فشل التجديد → logout
            if (typeof window !== 'undefined') {
              localStorage.removeItem('accessToken');
              window.location.href = '/login';
            }
          }
        }
        return response;
      },
    ],
  },
});
```

`packages/api-client/src/client/interceptors/error.interceptor.ts`:
```ts
export function handleApiError(error: unknown): string {
  if (error instanceof HTTPError) {
    const status = error.response.status;
    if (status === 400) return 'بيانات غير صحيحة';
    if (status === 401) return 'الجلسة منتهية، سجل دخولك مجددًا';
    if (status === 403) return 'ليس لديك صلاحية لهذا الإجراء';
    if (status === 404) return 'المورد غير موجود';
    if (status === 409) return 'القيمة موجودة مسبقًا';
    if (status >= 500) return 'خطأ في الخادم، حاول لاحقًا';
  }
  return 'حدث خطأ غير متوقع';
}
```

---

## 2. TanStack Query Provider — مشترك

`packages/api-client/src/providers/QueryProvider.tsx`:
```tsx
"use client";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useState } from 'react';

export function QueryProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: { staleTime: 60_000, retry: 1, refetchOnWindowFocus: false },
      mutations: { retry: 0 },
    },
  }));
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
```

---

## 3. Hooks أنواعية — مثال أول

`packages/api-client/src/queries/auth/auth.queries.ts`:
```ts
import { useQuery, useMutation } from '@tanstack/react-query';
import { kyClient } from '../client/ky-client';

export const authApi = {
  login: (data: { email: string; password: string }) =>
    kyClient.post('auth/login', { json: data }).json<{ accessToken: string; refreshToken: string; user: any }>(),
  me: () => kyClient.get('auth/me').json<any>(),
  refresh: () => kyClient.post('auth/refresh').json<{ accessToken: string }>(),
};

export function useAuth() {
  return useQuery({ queryKey: ['auth', 'me'], queryFn: authApi.me, retry: false });
}

export function useLogin() {
  return useMutation({ mutationFn: authApi.login });
}
```

> الأنواع `any` هنا مؤقتة — ستُستبدل بأنواع `packages/api-types/src/generated` بعد `bun run generate:types`.

---

## 4. ربط الـ Providers في Controller

`apps/controller/src/app/providers.tsx`:
```tsx
"use client";
import { ThemeProvider, DirProvider } from '@church/ui-components/providers';
import { QueryProvider } from '@church/api-client/providers';
import { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <ThemeProvider>
        <DirProvider>
          {children}
        </DirProvider>
      </ThemeProvider>
    </QueryProvider>
  );
}
```

---

## 5. Login Page حقيقية

`apps/controller/src/app/(auth)/login/page.tsx`:
```tsx
"use client";
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLogin } from '@church/api-client/queries/auth/auth.queries';
import { Button, Input, Card, Alert } from '@church/ui-components/primitives';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const login = useLogin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await login.mutateAsync({ email, password });
      localStorage.setItem('accessToken', res.accessToken);
      localStorage.setItem('refreshToken', res.refreshToken);
      router.push(redirect);
      router.refresh();
    } catch (err) {
      // خطأ معالج في interceptor
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)] p-4">
      <Card className="w-full max-w-md p-6 space-y-4">
        <h1 className="text-2xl font-bold text-center">دخول الشمامسة</h1>
        {login.isError && <Alert variant="destructive">بيانات غير صحيحة</Alert>}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">البريد الإلكتروني</label>
            <Input value={email} onChange={e => setEmail(e.target.value)} type="email" required disabled={login.isPending} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">كلمة المرور</label>
            <Input value={password} onChange={e => setPassword(e.target.value)} type="password" required disabled={login.isPending} />
          </div>
          <Button type="submit" className="w-full" disabled={login.isPending}>
            {login.isPending ? 'جاري الدخول...' : 'دخول'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
```

---

## 6. أول بيانات حقيقية في Dashboard

`apps/controller/src/app/(dashboard)/page.tsx`:
```tsx
"use client";
import { useQuery } from '@tanstack/react-query';
import { kyClient } from '@church/api-client/client/ky-client';
import { Card } from '@church/ui-components/primitives';

async function fetchStats() {
  const [members, attendance, events, missing] = await Promise.all([
    kyClient.get('members/stats').json<{ total: number }>(),
    kyClient.get('attendance/stats/today').json<{ present: number }>(),
    kyClient.get('events/stats/week').json<{ count: number }>(),
    kyClient.get('missing-tasks/stats/open').json<{ open: number }>(),
  ]);
  return { members: members.total, attendance: attendance.present, events: events.count, missing: missing.open };
}

export default function Dashboard() {
  const { data, isLoading, error } = useQuery({ queryKey: ['dashboard', 'stats'], queryFn: fetchStats });

  const statCard = (label: string, value: number | string) => (
    <Card className="p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg">
      <p className="text-sm text-[var(--color-text-muted)]">{label}</p>
      <p className="text-3xl font-bold">{value}</p>
    </Card>
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">لوحة التحكم</h1>
      {isLoading && <p>جاري التحميل...</p>}
      {error && <p className="text-red-500">فشل تحميل الإحصائيات</p>}
      {data && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {statCard('إجمالي الأعضاء', data.members)}
          {statCard('الحضور اليوم', data.attendance)}
          {statCard('فعاليات هذا الأسبوع', data.events)}
          {statCard('مهمات غياب مفتوحة', data.missing)}
        </div>
      )}
    </div>
  );
}
```

> الـ endpoints `/members/stats` إلخ غير موجودة بعد — ستُبنى مع ميزات `members`، `attendance`، `events`، `missing-students`. هذه الصفحة **مؤقتة** للتأكد أن الربط يعمل. لا تكتب endpoints وهمية في الـ backend — اختبر بـ `curl` مباشرة على endpoints حقيقية عندما تُبنى.

---

## 7. اختبار End-to-End حقيقي

```bash
# نافذة 1: Backend
cd backend/nestjs-api && bun run start:dev

# نافذة 2: Frontend
cd apps/controller && bun run dev

# اختبار يدوي من المتصفح:
# 1. افتح http://localhost:3000 → يُحوّل للـ Login
# 2. سجل دخول (سيفشل لأن auth endpoint غير موجود بعد — هذا متوقع)
# 3. افتح DevTools → Network → تأكد أن الطلب ذهب لـ http://localhost:3001/api/v1/auth/login
```

**الهدف هنا**: رؤية الطلب يخرج من Next.js ويصل NestJS (حتى لو رد 404). هذا يؤكد أن `API_URL` و `kyClient` و CORS مضبوطون.

> `curl -X POST http://localhost:3001/api/v1/auth/login -H "Content-Type: application/json" -d '{"email":"x","password":"y"}'`  
> → `{"statusCode":404,"message":"Cannot POST /api/v1/auth/login"}` — **هذا نجاح** (المسار غير موجود، لكن الخادم رد).

---

## 8. commit

```bash
git add packages/api-client apps/controller
git commit -m "feat(api-client): ky client with refresh interceptor and query hooks"
git push origin develop
```

---

## بوابة إنهاء P09

- [ ] `packages/api-client` ينبني (`bun run typecheck` أخضر)
- [ ] الطلب من Login page يصل للـ backend (DevTools Network)
- [ ] CORS لا يمنع الطلب
- [ ] Interceptor يضيف `Authorization` header عندما يوجد token في localStorage
- [ ] الأنواع المولّدة (`packages/api-types`) تُستورد بدون أخطاء TypeScript

**التالي**: `P10-other-apps-scaffold.md`