# Shared API Client - عميل API المشترك

> **الميزة**: Shared API Client
> **التطبيق**: Shared (يستخدمه جميع تطبيقات Frontend الأربعة)
> **الأولوية**: 🔴 Critical
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة

---

## 1. Overview
عميل API موحد (`@church/api-client`) مبني على **TanStack Query** و **Ky/axios**، مع Interceptors للمصادقة، تجديد التوكن الصامت، معالجة الأخطاء، Offline Mutations، و Type-safe API calls لجميع التطبيقات الأربعة.

---

## 2. Business Purpose
- **DRY**: كود API واحد لجميع التطبيقات
- **Type Safety**: Types مشتركة من Backend (OpenAPI/Prisma)
- **Consistent Behavior**: Auth، Errors، Retry، Caching موحدة
- **Offline Support**: Mutations تنتظر الاتصال
- **Developer Experience**: Auto-complete، Documentation، Testing Utilities

---

## 3. Users and Permissions

| المستخدم | الاستخدام |
|----------|----------|
| **Frontend Developers** | استيراد `api`، `queries`، `mutations` في جميع التطبيقات |
| **Backend Developers** | مشاركة Types عبر `@church/api-types` |

---

## 4. User Journey (مطور يستخدم المكتبة)

```
1. يثبت: bun add @church/api-client @church/api-types @tanstack/react-query
2. يلف التطبيق بـ <QueryClientProvider> + <ApiProvider>
3. يستخدم في Component:
   const { data: members } = useMembersList({ filters: { classId: '...' } });
   const createMember = useCreateMember();
   
   // أو Direct API:
   const member = await api.members.get('id');
4. يحصل على: TypeScript IntelliSense، Auto-retries، Error Boundaries، Loading States
```

---

## 5. UI Components (لا يوجد - مكتبة Logic فقط)

---

## 6. Frontend Implementation

### 6.1 Package Structure
```
packages/api-client/
├── src/
│   ├── index.ts                      # Barrel Exports
│   ├── client/
│   │   ├── ky-client.ts              # Ky Instance مع Interceptors
│   │   ├── axios-client.ts           # Alternative: Axios Instance
│   │   ├── interceptors/
│   │   │   ├── auth.interceptor.ts   # Access Token Header
│   │   │   ├── refresh.interceptor.ts # Silent Refresh على 401
│   │   │   ├── error.interceptor.ts   # Error Normalization (RFC 7807)
│   │   │   └── offline.interceptor.ts # Queue Mutations Offline
│   │   └── index.ts
│   ├── queries/                      # TanStack Query Hooks
│   │   ├── auth/
│   │   │   ├── useLogin.ts
│   │   │   ├── useRefresh.ts
│   │   │   ├── useForgotPassword.ts
│   │   │   └── useMe.ts
│   │   ├── members/
│   │   │   ├── useMembersList.ts
│   │   │   ├── useMemberDetail.ts
│   │   │   ├── useMemberGrades.ts
│   │   │   └── useMemberFamily.ts
│   │   ├── classes/
│   │   │   ├── useClassesList.ts
│   │   │   └── useClassDetail.ts
│   │   ├── events/
│   │   │   ├── useEventsList.ts
│   │   │   ├── useEventDetail.ts
│   │   │   └── useAttendanceSession.ts
│   │   ├── attendance/
│   │   │   ├── useKioskScan.ts
│   │   │   ├── useManualAttendance.ts
│   │   │   └── useAttendanceReports.ts
│   │   ├── exams/
│   │   │   ├── useExamsList.ts
│   │   │   ├── useGradeEntry.ts
│   │   │   └── useResults.ts
│   │   ├── liturgy/
│   │   │   ├── useContentList.ts
│   │   │   ├── useSyncManifest.ts
│   │   │   └── usePresentationSession.ts
│   │   ├── synaxarion/
│   │   │   ├── useDailyReading.ts
│   │   │   ├── useCalendar.ts
│   │   │   ├── useSearch.ts
│   │   │   └── useSaintProfile.ts
│   │   └── deacons/
│   │       ├── useNews.ts
│   │       ├── useEvents.ts
│   │       └── usePages.ts
│   ├── mutations/                    # TanStack Query Mutations
│   │   ├── auth/
│   │   ├── members/
│   │   ├── events/
│   │   ├── attendance/
│   │   ├── exams/
│   │   └── ...
│   ├── types/
│   │   ├── api-types.ts              # Re-export من @church/api-types
│   │   ├── query-keys.ts             # Centralized Query Keys
│   │   └── error-types.ts            # RFC 7807 Error Types
│   ├── hooks/
│   │   ├── useApiClient.ts           # Access to Raw Client
│   │   ├── useOfflineQueue.ts        # Offline Mutations Queue
│   │   └── useOptimisticUpdate.ts    # Optimistic Updates Helper
│   └── providers/
│       ├── QueryProvider.tsx         # QueryClientProvider Wrapper
│       └── ApiProvider.tsx           # ApiClient Context Provider
├── package.json
```

### 6.2 Ky Client with Interceptors
```typescript
// client/ky-client.ts
import ky, { KyInstance, Options } from 'ky';
import { getAccessToken, refreshAccessToken, clearTokens } from './token-storage';

export const createApiClient = (baseUrl: string): KyInstance => {
  return ky.create({
    prefixUrl: baseUrl,
    timeout: 30000,
    retry: {
      limit: 2,
      methods: ['GET', 'HEAD', 'PUT', 'DELETE', 'OPTIONS'],
      statusCodes: [408, 413, 429, 500, 502, 503, 504],
    },
    hooks: {
      beforeRequest: [
        async (request) => {
          const token = getAccessToken();
          if (token) {
            request.headers.set('Authorization', `Bearer ${token}`);
          }
          // Add Church ID Header
          request.headers.set('X-Church-ID', getCurrentChurchId());
        },
      ],
      afterResponse: [
        async (request, options, response) => {
          // Handle 401: Silent Refresh
          if (response.status === 401 && !request.url.includes('/auth/refresh')) {
            const refreshed = await refreshAccessToken();
            if (refreshed) {
              request.headers.set('Authorization', `Bearer ${getAccessToken()}`);
              return ky(request); // Retry original request
            } else {
              clearTokens();
              window.location.href = '/login';
            }
          }
          
          // Normalize Error Responses (RFC 7807)
          if (!response.ok) {
            const error = await response.json().catch(() => ({}));
            throw new ApiError(response.status, error);
          }
        },
      ],
    },
  });
};

// Offline Queue Interceptor
// client/interceptors/offline.interceptor.ts
export const offlineInterceptor = {
  beforeRequest: [(request) => {
    if (!navigator.onLine && request.method !== 'GET') {
      // Queue for Background Sync
      return queueOfflineMutation(request);
    }
  }],
};
```

### 6.3 TanStack Query Hooks (Example)
```typescript
// queries/members/useMembersList.ts
import { useQuery } from '@tanstack/react-query';
import { api } from '../client';
import { MemberListParams, MemberListResponse } from '@church/api-types';

export const memberKeys = {
  all: ['members'] as const,
  lists: () => [...memberKeys.all, 'list'] as const,
  list: (params: MemberListParams) => [...memberKeys.lists(), params] as const,
  detail: (id: string) => [...memberKeys.all, 'detail', id] as const,
  grades: (id: string) => [...memberKeys.all, 'grades', id] as const,
  family: (id: string) => [...memberKeys.all, 'family', id] as const,
};

export function useMembersList(params: MemberListParams = {}) {
  return useQuery({
    queryKey: memberKeys.list(params),
    queryFn: () => api.members.list(params),
    placeholderData: (previous) => previous, // Smooth pagination
    staleTime: 30_000, // 30 seconds
  });
}

// mutations/members/useCreateMember.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../../client';
import { MemberCreateDto, Member } from '@church/api-types';

export function useCreateMember() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: MemberCreateDto) => api.members.create(data),
    onMutate: async (newMember) => {
      // Optimistic Update
      await queryClient.cancelQueries({ queryKey: memberKeys.lists() });
      const previous = queryClient.getQueryData(memberKeys.lists());
      
      queryClient.setQueryData(memberKeys.lists(), (old) => ({
        ...old,
        data: [{ id: 'temp-' + Date.now(), ...newMember, status: 'creating' }, ...old?.data],
      }));
      
      return { previous };
    },
    onError: (err, newMember, context) => {
      queryClient.setQueryData(memberKeys.lists(), context?.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: memberKeys.lists() });
    },
  });
}
```

### 6.4 Provider Setup
```typescript
// providers/ApiProvider.tsx
import { createApiClient } from '../client/ky-client';
import { ApiClientContext } from './ApiClientContext';

export function ApiProvider({ children, baseUrl }: { children: React.ReactNode; baseUrl: string }) {
  const client = useMemo(() => createApiClient(baseUrl), [baseUrl]);
  
  return (
    <ApiClientContext.Provider value={client}>
      {children}
    </ApiClientContext.Provider>
  );
}

// providers/QueryProvider.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        gcTime: 5 * 60 * 1000, // 5 minutes
        refetchOnWindowFocus: false,
        retry: 1,
      },
      mutations: {
        retry: 0,
      },
    },
  }));
  
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}

// Usage in App:
function App() {
  return (
    <QueryProvider>
      <ApiProvider baseUrl={import.meta.env.VITE_API_URL}>
        <LiturgicalThemeProvider>
          <AppRoutes />
        </LiturgicalThemeProvider>
      </ApiProvider>
    </QueryProvider>
  );
}
```

---

## 7. Backend Implementation (OpenAPI/Swagger Types Generation)

### 7.1 Shared Types Package
```
packages/api-types/
├── src/
│   ├── index.ts
│   ├── auth/
│   │   ├── login.dto.ts
│   │   ├── token-response.dto.ts
│   │   └── user-profile.dto.ts
│   ├── members/
│   │   ├── member.dto.ts
│   │   ├── member-filters.dto.ts
│   │   ├── member-create.dto.ts
│   │   └── member-export.dto.ts
│   ├── common/
│   │   ├── pagination.dto.ts
│   │   ├── api-error.dto.ts          // RFC 7807
│   │   └── query-params.dto.ts
│   └── ...
├── scripts/
│   └── generate-types.ts             # من OpenAPI Spec
└── package.json
```

### 7.2 OpenAPI Generation Script
```typescript
// scripts/generate-types.ts
import { writeFileSync } from 'fs';
import { generate } from '@anatine/zod-openapi';
import { OpenAPIObject } from 'openapi3-ts';

async function generateTypes() {
  // Fetch OpenAPI Spec from NestJS Backend
  const spec = await fetch(`${process.env.API_URL}/api/docs-json`).then(r => r.json());
  
  // Generate Zod Schemas + Types
  const { components } = spec as OpenAPIObject;
  const schemas = generate(components.schemas);
  
  // Write to api-types package
  writeFileSync('packages/api-types/src/generated.ts', schemas);
}

generateTypes();
```

---

## 8. Database Requirements
لا قاعدة بيانات، لكن:
- **OpenAPI Spec** من NestJS (`@nestjs/swagger`)
- **Shared Types** مولدة تلقائياً

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-API-01 | **Single Source of Truth**: Types من Backend OpenAPI Spec |
| BR-API-02 | **Auto Generation**: `bun run generate:api-types` في CI/CD |
| BR-API-03 | **Auth Interceptor**: Access Token في Header، Refresh صامت على 401 |
| BR-API-03 | **Error Normalization**: RFC 7807 Problem Details لجميع الأخطاء |
| BR-API-04 | **Offline Queue**: Mutations تخزن في IndexedDB، Sync عند عودة الاتصال |
| BR-API-05 | **Optimistic Updates**: للقوائم (Members، Events، Grades) |
| BR-API-06 | **Query Keys**: مركزي في `query-keys.ts`، Typed |
| BR-API-07 | **Caching**: Stale-while-revalidate، 30s staleTime افتراضي |

---

## 10. Validation
- **Zod Schemas** مولدة من OpenAPI
- **TypeScript** Strict Mode في جميع الحزم

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **Network Error في Mutation** | Offline Queue → Background Sync |
| **Token Refresh يفشل** | Clear Tokens → Redirect to Login |
| **Multiple 401 متتالية** | Queue Refresh، واحد فقط ينفذ |
| **Stale Data بعد Mutation** | `invalidateQueries` تلقائي |
| **Type Mismatch (Backend/Frontend)** | CI Fails في Generation Step |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `ky` | HTTP Client (خفيف، Modern، Interceptors) |
| `@tanstack/react-query` | Server State Management |
| `@tanstack/query-core` | Core Logic (للـ Non-React إذا احتجنا) |
| `zod` | Validation (مولدة من OpenAPI) |
| `idb` / `dexie` | IndexedDB للـ Offline Queue |
| `@anatine/zod-openapi` | Generate Zod من OpenAPI |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **TanStack Query DevTools** | Cache Inspection، Debug |
| **Ky Documentation** | Interceptors، Hooks |
| **OpenAPI Generator** | Types Generation |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | NestJS: `@nestjs/swagger` Setup، OpenAPI Spec Generation | 1 يوم |
| 2 | API Types Package: Generate Script، CI Integration | 1.5 يوم |
| 3 | Ky Client: Base، Interceptors (Auth، Refresh، Error، Offline) | 2 يوم |
| 4 | TanStack Query: QueryClient Config، Default Options | 0.5 يوم |
| 5 | Query Hooks: Auth، Members، Classes، Events، Attendance، Exams، Results | 4 يوم |
| 6 | Mutation Hooks: جميع CRUD Operations مع Optimistic Updates | 3 يوم |
| 7 | Offline Queue: IndexedDB، Background Sync، Conflict Resolution | 2.5 يوم |
| 8 | Providers: QueryProvider، ApiProvider، Error Boundaries | 1 يوم |
| 9 | Error Handling: RFC 7807 Normalization، User-friendly Messages | 1 يوم |
| 10 | Testing: Unit (Hooks)، Integration (API)، E2E (Offline Flow) | 2.5 يوم |
| 11 | Documentation: TypeDoc، Usage Examples، Migration Guide | 1 يوم |
| **المجموع** | | **~22 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Interceptors: Auth Header، Refresh Logic، Error Normalization |
| **Unit Tests** | Query Keys: Structure، Invalidation Patterns |
| **Unit Tests** | Offline Queue: Add، Process، Retry، Conflict |
| **Integration Tests** | All Hooks مع MSW (Mock Service Worker) |
| **E2E Tests** | Login → Query → Mutation → Offline → Sync |
| **Type Tests** | `tsc --noEmit` على Generated Types |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **API Client** | NestJS Backend (OpenAPI Spec)، Authentication (Token Strategy) |
| **All Frontend Apps** | API Client Package Published |

---

## 17. Completion Criteria

- [ ] NestJS Swagger: Full OpenAPI Spec مع جميع DTOs
- [ ] Types Package: Auto-generated، Published في Monorepo
- [ ] Ky Client: Interceptors تعمل (Auth، Refresh، Error، Offline)
- [ ] Query Hooks: جميع Modules (Auth، Members، Classes، Events، Attendance، Exams، Results، Liturgy، Synaxarion، Deacons)
- [ ] Mutation Hooks: Optimistic Updates، Offline Queue، Rollback
- [ ] Providers: QueryProvider، ApiProvider في جميع التطبيقات
- [ ] Error Handling: RFC 7807، User-friendly، Logging
- [ ] Type Safety: Zero `any`، Full IntelliSense
- [ ] Unit Tests ≥ 90% Interceptors، 85% Hooks
- [ ] E2E: Full App Flow مع Offline Simulation

---

## 18. Future Improvements

- [ ] **GraphQL Support** (إذا انتقلنا)
- [ ] **React Query Persist Client** (LocalStorage Cache Persistence)
- [ ] **WebSocket Hooks** للـ Real-time (Socket.IO)
- [ ] **API Mocking** للـ Development (MSW Integration)
- [ ] **Request Deduplication** تلقائي

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Shared > API Client*
