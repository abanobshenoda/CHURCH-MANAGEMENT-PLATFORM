# Task 03: إصدار access + refresh tokens مع rotation
Depends on: [./task-02-user-model-and-lockout.md](./task-02-user-model-and-lockout.md)
Goal: نظام الـtokens زي ما هو مكتوب في `BR-AUTH-01/02/03` — من غير ما نختار صيغة ولا مدة من عندنا.

## القواعد المطبّقة (من `docs/04-features/BUSINESS_RULES.md`)
- `BR-AUTH-01`: Access Token 15 دقيقة، يتجدد تلقائيًا عبر Refresh.
- `BR-AUTH-02`: Remember Me = 30 يوم، بدونها = يوم واحد، **HttpOnly Cookie فقط**.
- `BR-AUTH-03`: كل استخدام للـRefresh بيولّد زوج جديد (Access + Refresh) والقديم يُبطل (rotation).

## الحقيقة المثبتة الآن
- `prisma/models/refreshToken.prisma` موجود: `userId`, `tokenHash @unique`, `deviceInfo?`, `ipAddress?`, `expiresAt`, `isRevoked` — يعني التخزين معدّى، والمنطق صفر.
- `.env.example` فيه `JWT_SECRET`, `JWT_REFRESH_SECRET`, `JWT_ACCESS_EXPIRY`, `JWT_REFRESH_EXPIRY_LONG`, `JWT_REFRESH_EXPIRY_SHORT` — **5 متغيرات جاهزة والـvalidation صفر بايت** (`src/config/env.validation.ts`).
- مفيش حزمة JWT مثبّتة (G-016).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-02/sub-01/task-03-token-issuance-and-rotation` from the up-to-date main.
- [ ] 2. **اسأل Abanob عن خوارزمية التوقيع**: `SYSTEM_ARCHITECTURE.md` بتقول RS256 (مفتاح عام/خاص)، لكن `.env.example` معاه `JWT_SECRET` (HS256). الاختيار قرار أمان — متفرضش. لو RS256: محتاجين توليد مفاتيح وأماكن تخزينها، وده يضيف بند في `docs/08-devops/ENVIRONMENT_VARIABLES.md`.
- [ ] 3. ثبّت مكتبة التوقيع في `backend/nestjs-api` (`@nestjs/jwt` مع NestJS 11، أو `jose`) وسجّل الاختيار واسبابه في `PROJECT_DECISIONS.md` برقم جديد.
- [ ] 4. نفّذ `src/config/env.validation.ts` فعليًا بالـzod على المتغيرات الخمسة (راجع `phase-01/sub-04/task-04`) وحدّد المدد من القواعد لا من الافتراضات: 15 دقيقة / 30 يوم / يوم واحد.
- [ ] 5. اعمل `src/auth/` بالمفصول: `password.service.ts` (حسب قرار [task-01](./task-01-hash-algorithm-decision.md)) و`token.service.ts` و`auth.service.ts`.
- [ ] 6. نفّذ rotation: عند استخدام refresh → `isRevoked = true` للقديم + إنشاء صف جديد، واحفظ `tokenHash` (مش الـtoken نفسه) و`deviceInfo`/`ipAddress`.
- [ ] 7. نفّذ Cookie attributes: `HttpOnly`, `Secure`, `SameSite` — **اسأل** عن `SameSite` المناسب (Lax ولا Strict) لأن ده بيأثر على الـfrontend.
- [ ] 8. اختبار تكامل: refresh مستخدم **مرتين** بنفس الـtoken → المرة التانية لازم تترفض.
- [ ] 9. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 10. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 11. Tick this task in docs/PROGRESS.md.
