# Testing Strategy — استراتيجية الاختبار

> **المرحلة**: Phase 09 - Testing Strategy
> **التاريخ**: 2026-12-01
> **الحالة**: مسودة للمراجعة
> **المطلوب في**: `docs/08-devops/BRANCH_STRATEGY.md` (يشترط تغطية >80%) و كل ميزة في `FEATURES/*/08-commit-pr.md`

---

## 1. المبادئ

1. **اختبار قبل الكود (TDD)** — كل ميزة: db test → api test → ui test. لا كود إنتاج قبل اختبار أحمر.
2. **هرم الاختبار** — Unit (سريع، معزول) > Integration (قاعدة بيانات + API) > E2E (مسار مستخدم كامل).
3. **لا mock للـ database** — اختبارات DB تستخدم Prisma ضد PostgreSQL حقيقي (Testcontainers أو حاوية منفصلة).
4. **أنواع مشتركة** — أنواع الاختبار من `packages/api-types` تضمن تطابق frontend/backend.
5. **CI Gate** — لا دمج في `develop` قبل نجاح كل الاختبارات.

---

## 2. الأدوات (مجانية كلها)

| الطبقة | الأداة | الأمر |
|---|---|---|
| **Unit/Integration (Backend)** | Vitest + @prisma/client | `bun test` |
| **Unit/Integration (Frontend)** | Vitest + React Testing Library | `bun test` |
| **E2E** | Playwright | `bunx playwright test` |
| **API Contract** | Pact (اختياري) أو OpenAPI validation | `bun run validate:api` |
| **Coverage** | c8 (مدمج في Vitest) | `bun test --coverage` |
| **Visual Regression** | Playwright + pixelmatch | `bunx playwright test --project=chromium-visual` |

---

## 3. Backend Testing

### 3.1 Unit Tests — Services/Utils
```ts
// backend/nestjs-api/test/unit/members.service.spec.ts
import { MembersService } from '../../src/modules/members/members.service';
import { PrismaService } from '../../src/prisma/prisma.service';

describe('MembersService', () => {
  let service: MembersService;
  let prisma: PrismaService;

  beforeEach(() => {
    prisma = new PrismaService(); // يستخدم test DB
    service = new MembersService(prisma);
  });

  afterEach(async () => { await prisma.$disconnect(); });

  it('creates member with national id validation', async () => {
    const dto = { firstName: 'مينا', lastName: 'سمير', nationalId: '29901011234567', ... };
    const member = await service.create(dto);
    expect(member.nationalId).toBe('29901011234567');
  });

  it('rejects invalid national id', async () => {
    await expect(service.create({ ...valid, nationalId: '123' })).rejects.toThrow(/National ID/);
  });
});
```

### 3.2 Integration Tests — API Endpoints
```ts
// backend/nestjs-api/test/integration/members.e2e-spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../../src/app.module';
import { PrismaService } from '../../src/prisma/prisma.service';

describe('MembersController (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let token: string;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = module.createNestApplication();
    prisma = app.get(PrismaService);
    await app.init();

    // login للحصول على token
    const login = await request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({ email: 'admin@test.com', password: 'password' });
    token = login.body.accessToken;
  });

  afterAll(async () => { await app.close(); });

  it('GET /members returns 200 with array', () =>
    request(app.getHttpServer())
      .get('/api/v1/members')
      .set('Authorization', `Bearer ${token}`)
      .expect(200)
      .expect(res => { expect(Array.isArray(res.body.data)).toBe(true); })
  );

  it('POST /members without auth returns 401', () =>
    request(app.getHttpServer())
      .post('/api/v1/members')
      .send({ firstName: 'Test' })
      .expect(401)
  );

  it('POST /members with invalid payload returns 400', () =>
    request(app.getHttpServer())
      .post('/api/v1/members')
      .set('Authorization', `Bearer ${token}`)
      .send({ firstName: '' })
      .expect(400)
  );
});
```

### 3.3 Database Tests — Constraints/Relations
```ts
// backend/nestjs-api/test/db/attendance.constraints.spec.ts
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

describe('Attendance DB Constraints', () => {
  beforeAll(async () => { await prisma.$connect(); });
  afterAll(async () => { await prisma.$disconnect(); });

  it('rejects duplicate attendance for same session+member', async () => {
    const session = await prisma.attendanceSession.create({ data: {...} });
    const member = await prisma.member.create({ data: {...} });
    await prisma.attendanceRecord.create({ data: { sessionId: session.id, memberId: member.id, status: 'PRESENT' } });
    await expect(prisma.attendanceRecord.create({ data: { sessionId: session.id, memberId: member.id, status: 'ABSENT' } }))
      .rejects.toThrow(/Unique|P2002/);
  });

  it('soft delete hides record from default query', async () => {
    const rec = await prisma.attendanceRecord.create({ data: {...} });
    await prisma.attendanceRecord.update({ where: { id: rec.id }, data: { deletedAt: new Date() } });
    const found = await prisma.attendanceRecord.findUnique({ where: { id: rec.id } });
    expect(found).toBeNull(); // default scope excludes deletedAt
  });
});
```

---

## 4. Frontend Testing

### 4.1 Component Unit Tests
```tsx
// apps/controller/src/components/members/MemberCard.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { MemberCard } from './MemberCard';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

function renderWithProviders(ui: React.ReactElement) {
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

describe('MemberCard', () => {
  it('renders member name and grade', () => {
    renderWithProviders(<MemberCard member={{ firstName: 'مينا', lastName: 'سمير', grade: 'A' }} />);
    expect(screen.getByText('مينا سمير')).toBeInTheDocument();
    expect(screen.getByText('A')).toBeInTheDocument();
  });

  it('calls onEdit when edit button clicked', () => {
    const onEdit = vi.fn();
    renderWithProviders(<MemberCard member={{ id: '1', firstName: 'مينا' }} onEdit={onEdit} />);
    fireEvent.click(screen.getByRole('button', { name: /edit/i }));
    expect(onEdit).toHaveBeenCalledWith('1');
  });
});
```

### 4.2 Hook Tests
```ts
// packages/api-client/src/queries/members/members.queries.test.ts
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useMembers } from './members.queries';
import { kyClient } from '../client/ky-client';

vi.mock('../client/ky-client', () => ({
  kyClient: { get: vi.fn(() => Promise.resolve({ json: () => [{ id: '1', firstName: 'مينا' }] })) }
}));

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>{children}</QueryClientProvider>
);

describe('useMembers', () => {
  it('fetches members', async () => {
    const { result } = renderHook(() => useMembers(), { wrapper });
    await waitFor(() => expect(result.current.data).toHaveLength(1));
    expect(result.current.data[0].firstName).toBe('مينا');
  });
});
```

---

## 5. E2E Tests — Playwright

### 5.1 Setup
```ts
// apps/controller/playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    locale: 'ar-EG',
    timezoneId: 'Africa/Cairo',
  },
  projects: [
    { name: 'chromium-rtl', use: { ...devices['Desktop Chrome'], locale: 'ar-EG' } },
    { name: 'chromium-ltr', use: { ...devices['Desktop Chrome'], locale: 'en-US' } },
    { name: 'mobile-rtl', use: { ...devices['iPhone 12'], locale: 'ar-EG' } },
  ],
  webServer: {
    command: 'bun run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

### 5.2 E2E Test — Happy Path
```ts
// apps/controller/e2e/member-journey.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Member Management Journey', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name=email]', 'admin@test.com');
    await page.fill('[name=password]', 'password');
    await page.click('button[type=submit]');
    await expect(page).toHaveURL('/');
  });

  test('create member → appears in list → edit → delete', async ({ page }) => {
    await page.goto('/members');
    await page.click('button:has-text("إضافة عضو")');

    // 14-step wizard — test critical fields only
    await page.fill('[name=firstName]', 'يوسف');
    await page.fill('[name=lastName]', 'خالد');
    await page.fill('[name=nationalId]', '30001011234567');
    await page.click('button:has-text("حفظ وإنهاء")');

    await expect(page.locator('text=تم إضافة العضو بنجاح')).toBeVisible();
    await expect(page.locator('text=يوسف خالد')).toBeVisible();

    // Edit
    await page.click('button[aria-label="تعديل يوسف"]');
    await page.fill('[name=firstName]', 'يوسف المعدل');
    await page.click('button:has-text("حفظ")');
    await expect(page.locator('text=يوسف المعدل')).toBeVisible();

    // Delete (soft)
    await page.click('button[aria-label="حذف يوسف"]');
    await page.click('button:has-text("تأكيد")');
    await expect(page.locator('text=يوسف المعدل')).not.toBeVisible();
  });
});
```

### 5.3 Visual Regression
```ts
// apps/controller/e2e/visual/rtl-dark.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Visual: RTL + Dark Mode', () => {
  test('dashboard matches screenshot', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('theme', 'dark');
      localStorage.setItem('dir', 'rtl');
      location.reload();
    });
    await expect(page).toHaveScreenshot('dashboard-rtl-dark.png', {
      maxDiffPixels: 100,
      threshold: 0.2,
    });
  });
});
```

---

## 6. تغطية الكود (Coverage)

| الطبقة | الهدف الأدنى | الأمر |
|---|---|---|
| Backend Unit | 80% | `bun test --coverage` |
| Backend Integration | 70% (endpoints الحرجة 100%) | `bun test --coverage` |
| Frontend Unit | 70% | `bun test --coverage` |
| E2E | المسارات الحرجة 100% | `bunx playwright test` |

**CI Gate**: `bun run test` يفشل إذا coverage < الهدف.

---

## 7. قاعدة بيانات الاختبار

### 7.1 حاوية اختبار منفصلة

الملف الحقيقي: `main-app/docker/docker-compose.test.yml` — `postgres:18-alpine`، بـ `tmpfs`، والمنفذ `127.0.0.1:5433:5432` (مقيّد بالمحلّ حتى لا يصل إليه أحد من الشبكة). يُعيد استخدام `docker/postgres/init/01-extensions.sql` حتى تحتوي قاعدة الاختبار على `pg_trgm` مثل التطوير، وتُختبر استعلامات البحث فعليًا.

```bash
# قبل الاختبارات (من جذر main-app)
docker compose -f docker/docker-compose.test.yml up -d
DATABASE_URL='postgresql://church_user:test_password@127.0.0.1:5433/church_db_test?schema=public' bun run db:deploy
bun test
docker compose -f docker/docker-compose.test.yml down
```

> `tmpfs` يجعل قاعدة الاختبار في الذاكرة — سريعة جدًا وتختفي عند الإيقاف، فلا تتلوث قاعدة التطوير أبدًا.
> **تحذير**: لا توجّه `DATABASE_URL` التطويري إلى `5433`. التطوير على PostgreSQL 18 المحلي (`5432`) — DEC-024.

---

## 8. CI/CD Integration

`docs/08-devops/CI_CD.md` يحدد:
```yaml
# .github/workflows/ci.yml
jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:18-alpine
        env: { POSTGRES_USER: church_user, POSTGRES_PASSWORD: test, POSTGRES_DB: church_db_test }
        ports: [5432:5432]
        options: --health-cmd="pg_isready" --health-interval=10s --health-timeout=5s --health-retries=5
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
      - run: bun install
      - run: bun run typecheck
      - run: bun run lint
      - run: bun test --coverage
      - run: bunx playwright install --with-deps chromium
      - run: bunx playwright test
```

---

## 9. قوائم التحقق (Checklists) لكل ميزة

موجودة في `FEATURES/<feature>/08-commit-pr.md` و `_TEMPLATE/REVIEW-CHECKLIST.md`:

- [ ] Unit tests للـ service تمر
- [ ] Integration tests للـ endpoints تمر (200, 401, 403, 400, 409, 404)
- [ ] DB constraints tests تمر
- [ ] Component tests تمر
- [ ] Hook tests تمر
- [ ] E2E happy path يمر
- [ ] Visual regression (RTL, Dark, Mobile) يمر
- [ ] Coverage >= الهدف
- [ ] لا `console.log` ولا `any` في الكود الجديد
- [ ] Swagger موثّق لكل endpoint جديد

---

## 10. المراجع

- `docs/08-devops/BRANCH_STRATEGY.md` — يشترط الاختبارات قبل الدمج
- `docs/08-devops/CI_CD.md` — pipeline
- `docs/12-project-management/DEFINITION_OF_DONE.md` — معيار الإنهاء
- `FEATURES/<feature>/03-db-test.md` — اختبارات DB للميزة
- `FEATURES/<feature>/05-api-test.md` — اختبارات API للميزة
- `FEATURES/<feature>/07-ui-test.md` — اختبارات UI للميزة