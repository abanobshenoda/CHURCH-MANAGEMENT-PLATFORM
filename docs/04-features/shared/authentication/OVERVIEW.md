# Authentication System - نظام المصادقة

> **الميزة**: Authentication System
> **التطبيق**: Shared (مشترك بين جميع التطبيقات)
> **الأولوية**: 🔴 Critical
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة

---

## 1. Overview
نظام مصادقة موحد (Unified Auth) لجميع التطبيقات الأربعة، مبني على **JWT مع Access/Refresh Token Rotation**، يدعم **Single Sign-On** عبر التطبيقات، مع **RBAC** مدمج و **HttpOnly Cookies** للأمان.

---

## 2. Business Purpose
- دخول موحد لجميع تطبيقات الكنيسة (Controller، Deacons Website، Liturgy، Synaxarion)
- أمان عالي: Access Token قصير (15د)، Refresh Token طويل (30ي/يوم) في HttpOnly Cookie
- دعم "Remember Me" بمرونتين: شهر أو يوم
- حماية من CSRF، XSS، Token theft
- قاعدة للـ RBAC عبر جميع التطبيقات

---

## 3. Users and Permissions

| المستخدم | الصلاحيات المطلوبة |
|----------|-------------------|
| **جميع المستخدمين** | `auth:login`، `auth:logout`، `auth:refresh`، `auth:forgot-password` |
| **Admin/Controller** | `auth:manage-users`، `auth:view-audit-logs`، `auth:impersonate` (للتشخيص) |
| **System** | `auth:validate-token` (للخدمات الداخلية) |

**الصفحات المحمية**: جميع الصفحات ما عدا Login، Splash، Forget Password، Public pages (Deacons/Synaxarion)

---

## 4. User Journey

### 4.1 Login Flow
```
1. User يفتح أي تطبيق → Splash Screen (3s skeleton)
2. لا يوجد Valid Refresh Token → Redirect إلى /login
3. Login Page: Email + Password + Remember Me checkbox
4. Submit → API /auth/login
5. نجاح → Set HttpOnly Cookies (Access + Refresh) → Redirect إلى Dashboard/Root
6. فشل → Error message (Generic: "Invalid credentials")
```

### 4.2 Auto-Login (Returning User)
```
1. User يفتح التطبيق → Splash Screen
2. يوجد Refresh Token في HttpOnly Cookie
3. صامتاً: POST /auth/refresh → Access Token جديد
4. نجاح → Redirect إلى الصفحة المطلوبة (بدون Login page)
```

### 4.3 Token Refresh (Silent)
```
1. أي API call → 401 Unauthorized (Access Token expired)
2. Interceptor يلتقط 401 → POST /auth/refresh (مع Refresh Cookie)
3. نجاح → يعيد المحاولة للطلب الأصلي مع Access Token الجديد
4. فشل → Clear cookies → Redirect إلى /login
```

### 4.4 Forget Password
```
1. Login Page → "Forget Password" → Modal
2. يدخل Email → Submit → POST /auth/forgot-password
3. نظام يرسل إيميل للإيميل الإداري مع Reset Link + Token
4. Admin يرسل للمستخدم رابط إعادة تعيين (أو نظام ذاتي مستقبلاً)
```

### 4.5 Logout
```
1. User يضغط Logout → POST /auth/logout
2. Server يبطل Refresh Token في DB → Clear HttpOnly Cookies
3. Redirect إلى /login
```

---

## 5. UI Components

| المكون | الوصف | الملف المقترح |
|----------|-------|--------------|
| **SplashScreen** | Skeleton loading 3s، يتحقق من الجلسة | `components/auth/SplashScreen.tsx` |
| **LoginForm** | Email، Password، Show/Hide، Remember Me، Submit، Forgot Link | `components/auth/LoginForm.tsx` |
| **ForgotPasswordModal** | Email field، Send button، Loading، Success state | `components/auth/ForgotPasswordModal.tsx` |
| **LanguageSwitcher** | AR/EN، يغير `locale` و `dir` | `components/auth/LanguageSwitcher.tsx` |
| **ThemeSwitcher** | Light/Dark، يحفظ في localStorage | `components/auth/ThemeSwitcher.tsx` |
| **AuthLayout** | Layout موحد لـ Login/Forgot/Splash مع Verse | `components/auth/AuthLayout.tsx` |
| **ProtectedRoute** | Wrapper يتحقق من الجلسة، Redirect للـ login | `components/auth/ProtectedRoute.tsx` |
| **TokenRefreshIndicator** | مؤشر صامت لتجديد التوكن (اختياري) | `components/auth/TokenRefreshIndicator.tsx` |

---

## 6. Frontend Implementation

### 6.1 Pages & Routes
```
/ (Root) → SplashScreen → يقرر: /login أو /dashboard
/login → LoginPage (AuthLayout + LoginForm + ForgotPasswordModal)
/forgot-password → صفحة مستقلة أو Modal
/dashboard → ProtectedRoute → Dashboard
/* → ProtectedRoute → الصفحات المحمية
```

### 6.2 Hooks
```typescript
// useAuth.ts
interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
}

// useTokenRefresh.ts
// Interceptor في TanStack Query / Axios / Ky
```

### 6.3 State Management
- **React Context**: `AuthProvider` يحفظ `user`، `permissions`، `roles`
- **TanStack Query**: `useQuery(['auth', 'me'])` لجلب بيانات المستخدم
- **LocalStorage**: `theme`، `locale`، `userPreferences` (وليس tokens)

### 6.4 API Integration
```typescript
// api/auth.ts
export const authApi = {
  login: (data: LoginDto) => api.post('/auth/login', data),
  refresh: () => api.post('/auth/refresh'),
  logout: () => api.post('/auth/logout'),
  forgotPassword: (email: string) => api.post('/auth/forgot-password', { email }),
  me: () => api.get('/auth/me'),
};
```

---

## 7. Backend Implementation (NestJS)

### 7.1 Module Structure
```
auth/
├── auth.module.ts
├── controllers/
│   ├── auth.controller.ts          # POST /login, /refresh, /logout, /forgot-password
│   └── me.controller.ts            # GET /me
├── services/
│   ├── auth.service.ts             # Login logic، token generation
│   ├── token.service.ts            # JWT sign/verify، rotation
│   ├── password.service.ts         # Argon2id hash/verify
│   ├── email.service.ts            # Forget password email
│   └── session.service.ts          # Session tracking (optional)
├── guards/
│   ├── jwt-auth.guard.ts           # Access Token validation
│   ├── refresh-token.guard.ts      # Refresh Token validation
│   └── roles.guard.ts              # RBAC enforcement
├── decorators/
│   ├── current-user.decorator.ts   # @CurrentUser()
│   ├── permissions.decorator.ts    # @Permissions('members:create')
│   └── roles.decorator.ts          # @Roles('Controller')
├── strategies/
│   ├── jwt.strategy.ts             # Passport JWT strategy
│   └── refresh-jwt.strategy.ts     # Passport Refresh JWT strategy
├── dto/
│   ├── login.dto.ts
│   ├── refresh.dto.ts
│   ├── forgot-password.dto.ts
│   └── token-response.dto.ts
├── interfaces/
│   ├── token-payload.interface.ts
│   └── user-session.interface.ts
└── auth.module.ts
```

### 7.2 Key Endpoints
| Method | Endpoint | الوصف | Guard |
|--------|----------|-------|-------|
| POST | `/auth/login` | Login، يعيد Access+Refresh في HttpOnly Cookies | Public |
| POST | `/auth/refresh` | يجدد Access Token، يبدل Refresh Token (Rotation) | RefreshTokenGuard |
| POST | `/auth/logout` | يبطل Refresh Token، يمسح Cookies | JwtAuthGuard |
| POST | `/auth/forgot-password` | يرسل إيميل للإداري | Public (Rate Limited) |
| GET | `/auth/me` | يعيد بيانات المستخدم الحالي + permissions | JwtAuthGuard |

### 7.3 Token Strategy
```typescript
// Access Token: 15 دقيقة، في Header: Authorization: Bearer <token>
// Refresh Token: 30 يوم (Remember Me) أو 1 يوم، في HttpOnly Cookie: refreshToken=<token>
// Rotation: كل /refresh يبطل القديم، يولد زوج جديد
// Payload: { sub: userId, email: string, roles: string[], permissions: string[], churchId: string, type: 'access'|'refresh' }
```

### 7.4 Security Measures
- **Argon2id** для password hashing (memory-hard)
- **HttpOnly + Secure + SameSite=Strict** Cookies
- **CSRF Protection**: Double-submit cookie أو Header-based
- **Rate Limiting**: 5 req/min على /login، /forgot-password
- **Brute Force Protection**: Lock بعد 5 محاولات فاشلة (15 دقيقة)
- **Audit Log**: كل login/logout/failed attempt يسجل

---

## 8. Database Requirements (Prisma Models)

```prisma
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  passwordHash  String    // Argon2id
  firstName     String
  lastName      String
  phone         String?
  avatar        String?
  isActive      Boolean   @default(true)
  lastLoginAt   DateTime?
  failedAttempts Int      @default(0)
  lockedUntil   DateTime?
  churchId      String
  church        Church    @relation(fields: [churchId], references: [id])
  roles         UserRole[]
  permissions   UserPermissionOverride[]
  sessions      Session[]
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  @@index([email])
  @@index([churchId])
}

model Session {
  id           String   @id @default(cuid())
  userId       String
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  refreshToken String   @unique // Hashed
  userAgent    String?
  ip           String?
  expiresAt    DateTime
  revokedAt    DateTime?
  createdAt    DateTime @default(now())
  
  @@index([userId])
  @@index([refreshToken])
}

model Role {
  id          String   @id @default(cuid())
  name        String   @unique // 'SuperAdmin', 'ChurchAdmin', 'Controller', 'Teacher', etc.
  description String?
  permissions RolePermission[]
  users       UserRole[]
  isSystem    Boolean  @default(false) // لا يمكن حذف الأدوار النظامية
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Permission {
  id          String   @id @default(cuid())
  name        String   @unique // 'members:create', 'attendance:kiosk', etc.
  resource    String   // 'members', 'attendance', etc.
  action      String   // 'create', 'read', 'update', 'delete', 'kiosk', etc.
  description String?
  roles       RolePermission[]
  createdAt   DateTime @default(now())
}

model UserRole {
  userId String
  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  roleId String
  role   Role   @relation(fields: [roleId], references: [id], onDelete: Cascade)
  assignedAt DateTime @default(now())
  assignedBy String? // User ID who assigned
  
  @@id([userId, roleId])
}

model RolePermission {
  roleId       String
  role         Role       @relation(fields: [roleId], references: [id], onDelete: Cascade)
  permissionId String
  permission   Permission @relation(fields: [permissionId], references: [id], onDelete: Cascade)
  
  @@id([roleId, permissionId])
}

model UserPermissionOverride {
  id            String @id @default(cuid())
  userId        String
  user          User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  permissionId  String
  permission    Permission @relation(fields: [permissionId], references: [id], onDelete: Cascade)
  effect        PermissionEffect // ALLOW أو DENY
  resourceId    String? // للـ Resource-level permissions مستقبلاً
  resourceType  String? // 'class', 'church', etc.
  createdAt     DateTime @default(now())
  
  @@unique([userId, permissionId, resourceId, resourceType])
}

enum PermissionEffect {
  ALLOW
  DENY
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-AUTH-01 | Access Token = 15 دقيقة، في Header |
| BR-AUTH-02 | Refresh Token = 30 يوم (Remember Me) أو 1 يوم، في HttpOnly Cookie |
| BR-AUTH-03 | Token Rotation: كل Refresh يبطل القديم، يولد جديد |
| BR-AUTH-04 | Password: Argon2id، min 12 char، HaveIBeenPwned check |
| BR-AUTH-05 | Failed Login: 5 محاولات → Lock 15 دقيقة |
| BR-AUTH-06 | Logout: يبطل Refresh Token في DB، يمسح Cookies |
| BR-AUTH-07 | Rate Limit: /login = 5/min/IP، /forgot-password = 3/hour/IP |
| BR-AUTH-08 | Single Session (اختياري): Login جديد يبطل جلسات أخرى |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/auth.ts
export const loginSchema = z.object({
  email: z.string().email('إيميل غير صحيح'),
  password: z.string().min(1, 'كلمة المرور مطلوبة'),
  rememberMe: z.boolean().default(false),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('إيميل غير صحيح'),
});

export const refreshSchema = z.object({
  // لا body، يقرأ من Cookie
});

export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **Access Token منتهي، Refresh Token صالح** | Silent refresh عبر Interceptor، يعيد المحاولة |
| **Refresh Token منتهي/مبطل** | Clear Cookies، Redirect إلى /login مع رسالة "Session expired" |
| **User محذوف/معطل أثناء الجلسة** | Middleware يتحقق من `isActive` في كل طلب محمي |
| **تغيير كلمة المرور** → يبطل جميع Refresh Tokens للمستخدم |
| **تغيير الأدوار/الصلاحيات** → Access Token القادم يعكس التغيير (15 دقيقة max) |
| **Network Error أثناء Refresh** | Retry مع Exponential backoff (3 محاولات)، ثم Logout |
| **Multiple Tabs** | Shared Worker أو BroadcastChannel لتنسيق Refresh واحد |
| **Clock Skew** | Server time هو المرجع، tokens تحتوي `iat`، `exp` |

---

## 12. Required Packages

| الحزمة | الغرض | نوع التبعية |
|---------|-------|-------------|
| `@nestjs/jwt` | JWT sign/verify | Production |
| `@nestjs/passport` | Passport integration | Production |
| `passport-jwt` | JWT Strategy | Production |
| `argon2` | Password hashing (Argon2id) | Production |
| `@nestjs/throttler` | Rate limiting | Production |
| `jose` | JWT verification في Edge/Middleware | Production |
| `zod` | Validation schemas | Production |
| `@tanstack/react-query` | Server state management | Production |
| `ky` أو `axios` | HTTP client مع Interceptors | Production |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **jwt.io** | Debug JWT tokens |
| **Argon2id Calculator** | اختبار قوة التشفير |
| **OWASP ZAP** | Security scanning للـ Auth endpoints |
| **Postman/Insomnia** | اختبار API endpoints |
| **Redis Inspector** | مراقبة Sessions/Rate limits |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | إنشاء Prisma Models (User, Session, Role, Permission, etc.) | 0.5 يوم |
| 2 | NestJS Auth Module構造 + DTOs + Validation | 1 يوم |
| 3 | Password Service (Argon2id hash/verify) | 0.5 يوم |
| 4 | Token Service (JWT sign/verify، rotation، payload) | 1 يوم |
| 5 | Passport Strategies (JWT + Refresh JWT) | 1 يوم |
| 6 | Auth Controller (Login، Refresh، Logout، Forgot، Me) | 1 يوم |
| 7 | Guards (JwtAuth، RefreshToken، Roles) + Decorators | 1 يوم |
| 8 | Email Service (Forget Password template) | 0.5 يوم |
| 9 | Rate Limiting + Brute Force Protection | 0.5 يوم |
| 10 | Frontend: Splash، Login، Forgot Password Pages | 2 يوم |
| 11 | Frontend: Auth Context، Hooks، Interceptors | 1.5 يوم |
| 12 | Frontend: Protected Route، Language/Theme Switchers | 0.5 يوم |
| 13 | Integration Testing (Login، Refresh، Logout، Edge cases) | 1 يوم |
| 14 | Security Audit (Token handling، Cookies، CSRF) | 0.5 يوم |
| **المجموع** | | **~12 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | TokenService: sign/verify/rotation، PasswordService: hash/verify، Validation schemas |
| **Integration Tests** | Login flow، Refresh flow، Logout، Forgot Password، Rate limiting، Brute force |
| **E2E Tests** | Full login → dashboard → navigate → auto-refresh → logout → login again |
| **Security Tests** | Token theft simulation، CSRF attempts، XSS في login fields، Timing attacks |
| **Load Tests** | 1000 concurrent login، Token refresh تحت الحمل |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **جميع الميزات** | Authentication (أساس كل شيء) |
| **RBAC/Permissions** | Auth Module + User/Role/Permission Models |
| **Session Management** | Auth + Session Model |
| **Audit Logs** | Auth (لربط الـ User ID) |

---

## 17. Completion Criteria

- [ ] جميع Prisma Models منشأة و Migration تعمل
- [ ] Login/Logout/Refresh تعمل End-to-End
- [ ] HttpOnly Cookies مضبوطة صحيحاً (Secure، SameSite)
- [ ] Token Rotation تعمل (Refresh يبطل القديم)
- [ ] Rate Limiting و Brute Force Protection فعالة
- [ ] Forget Password يرسل إيميل للإداري
- [ ] Frontend: Splash (3s)، Login، Forgot Password تعمل
- [ ] Auto-login يعمل (Refresh Token موجود → دخول صامت)
- [ ] Interceptor يتعامل مع 401 بصمت ويعيد المحاولة
- [ ] Unit Tests ≥ 90% للـ Services
- [ ] Integration Tests لجميع Endpoints
- [ ] Security Audit يمر (لا vulnerabilities حرجة)
- [ ] Documentation: API (Swagger)، Frontend (Storybook)

---

## 18. Future Improvements

- [ ] **MFA/2FA** (TOTP، SMS، Email)
- [ ] **Passkeys/WebAuthn** (Passwordless)
- [ ] **Social Login** (Google، Microsoft، Apple)
- [ ] **Impersonation** (Admin يدخل كمستخدم للتشخيص)
- [ ] **Device Management** (عرض الجلسات النشطة، إلغاء جلسة محددة)
- [ ] **Adaptive MFA** (بناءً على مخاطر: موقع جديد، جهاز جديد)
- [ ] **Passwordless Magic Links**
- [ ] **SSO/SAML/OIDC** للمؤسسات الكبيرة

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Shared > Authentication*
