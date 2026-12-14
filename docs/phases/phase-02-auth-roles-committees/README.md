# Phase 02: Auth, Roles and Permissions per Committee

## Goal
نبنّي نظام المصادقة والصلاحيات بحيث كل واحدة من اللجان الأحد عشر تبقى كيان ليه صلاحيات وworkflow خاص — من غير ما نكتب قاعدة واحدة بصلاحيات مكتوبة جوه الكود.

## ليه المرحلة دي تاني مرحلة
كل مرحلة بعد كده بتسأل «مين يعمل إيه»: الخدام بيتعيين في `phase-03`، والحضور بيسجّله لجنة الغياب في `phase-06`، والأسئلة بتراجعها لجان المواد في `phase-08`، والتظلمات بتحلّها الكنترول. من غير نموذج لجنة وصلاحيات على مستوى المورد، كل مرحلة من دول هتحتاج تعديل في نظام الصلاحيات بعدين.

## الحقيقة المثبتة الآن (2026-12-05، تم الفحص على القرص)
| البند | الواقع |
|---|---|
| الموديلات | `users`, `roles`, `permissions`, `user_roles`, `role_permissions`, `user_permission_overrides`, `refresh_tokens`, `church` — **كلهم موجودين** في `prisma/models/` |
| مصادقة | **صفر**: مفيش `@nestjs/jwt`، لا `jose`، لا `bcrypt`، لا `argon2`، لا `passport` · مفيش مجلد `src/auth/` · `src/common/guards/` **فاضي** · `src/common/decorators/` **فاضي** (G-016) |
| الأدوار المُزرَعة | **8**: `SUPER_ADMIN, ADMIN, CONTROLLER, TEACHER, DEACON, STUDENT, PARENT, VIEWER` مقابل **10** أسماء في `USER_ROLES.md` (G-019) |
| كتالوج الصلاحيات | `prisma/seeds/03-permissions.ts`: 18 resource × ~90 action بصيغة `PERMISSION_GROUPS` |
| اللجان | **صفر**. كلمة «لجنة» لا تظهر في الـ548 ملف |
| `UserPermissionOverride` | `(userId, permissionId, granted)` — **بلا scope** (G-020) |
| `Member` ↔ `User` | **مفيش علاقة** (G-018) |
| Resource-Level Permissions | متعلّم عليها «مستقبلي – Phase 2+» في `USER_ROLES.md` §235 |
| Hashing | تعارض bcrypt/Argon2id (C-17 / G-017) — **محتاج قرار Abanob** |

## معايير الخروج
- [ ] تسجيل دخول/خروج شغال بـ access token قصير + refresh token في HttpOnly Cookie مع rotation، والقيمة من `BR-AUTH-01/02/03` (15 دقيقة / 30 يوم مع Remember Me / يوم واحد بدونها).
- [ ] الحashing محسوم بقرار مكتوب من Abanob (bcrypt ولا Argon2id) ومنفّذ حسب القرار.
- [ ] الـguard والـdecorators (`@Roles`, `@Permissions`) موجودين فعليًا في `src/common/` ومُغطّين endpoints.
- [ ] موديل `Committee` موجود ومزروع بـ**11 لجنة**، وعضوية اللجنة لها بداية ونهاية.
- [ ] مصفوفة صلاحيات لكل لجنة مكتوبة ومراجَعة من Abanob **قبل** الزراعة.
- [ ] `UserPermissionOverride` ليه scope محدد (عالمي / لجنة / فصل / عضو) أو موثّق ليه عالمي كفاية.
- [ ] تقييد الأب بسجل أبناءه منفّذ على مستوى الخدمة، مش صلاحية عامة — حسب تحذير `SEEDS.md`.
- [ ] كل صلاحية جديدة مسجّلة في كتالوج الصلاحيات، و**مفيش رقم صلاحية مكتوب حرفي في الـcode** (Deny by Default).
- [ ] اختبارات integration على حاوية الاختبار (5433) بتغطي: دخول فاشل 5 مرات → قفل، rotation، رفض صلاحية، قبول override.
- [ ] `docs/PROGRESS.md` محدّث، وكل بند جديد في `gaps.md` اتقفل أو اتحوّل لقرار.

## Sub-phases
| Sub-phase | عنايتها |
|---|---|
| `sub-01-users-and-auth` | المستخدم، كلمة السر، الـtokens، القفل، شاشة الدخول |
| `sub-02-permissions-core` | الكتالوج، تجميع الأدوار، الـoverride، الـguard والـdecorators |
| `sub-03-committees` | نموذج اللجنة + اللجان الـ11 + مصفوفة صلاحيات لكل لجنة |
| `sub-04-resource-scope` | بديل «Resource-Level = Future»: تقييد على مستوى الفصل/العضو/اللجنة |

## Task index (title — depends on)
### sub-01-users-and-auth
- Task 01: حسم خوارزمية الحashing — `../../phase-01-foundation/sub-01-repo-and-git-rules/task-01-record-foundation-decisions.md`
- Task 02: موديل المستخدم وحقول القفل — `./task-01-hash-algorithm-decision.md`
- Task 03: إصدار access + refresh tokens مع rotation — `sub-01/task-02`
- Task 04: نقاط نهاية login / logout / refresh / me — `sub-01/task-03`
- Task 05: شاشة الدخول في الـController — `sub-01/task-04`

### sub-02-permissions-core
- Task 06: مراجعة كتالوج الصلاحيات وتوسيعه للّجان — `../sub-01-users-and-auth/task-04-auth-endpoints.md`
- Task 07: الـdecorators والـguard — `sub-02/task-06`
- Task 08: تجميع الأدوار + الـoverride والحسم عند التعارض — `sub-02/task-07`
- Task 09: إدارة المستخدمين والأدوار في الـController UI — `sub-02/task-08`

### sub-03-committees
- Task 10: نموذج اللجنة والعضوية — `../sub-02-permissions-core/task-08-role-aggregation-and-override.md`
- Task 11: زراعة اللجان الـ11 — `sub-03/task-10`
- Task 12: مصفوفة صلاحيات لكل لجنة — `sub-03/task-11`
- Task 13: شاشة اللجان والعضوية في الـController — `sub-03/task-12`

### sub-04-resource-scope
- Task 14: نموذج الـscope وربطه بالـoverride — `../sub-03-committees/task-12-committee-permissions-matrix.md`
- Task 15: حارس مستوى الفصل — `sub-04/task-14`
- Task 16: تقييد الوالد بسجل أبناءه — `sub-04/task-14`

## الأسئلة اللي لازم تتقفل قبل التنفيذ
1. **G-017**: bcrypt (كما قرر `DEC-005` في `PROJECT_DECISIONS.md`) ولا Argon2id (كما تطلب `NFR-SEC-02` و`BR-AUTH-05`)؟
2. **G-019**: `Content Editor` و`Liturgy Operator` يفضلوا أدوار ولا يتشالوا مع تأجيل Liturgy/Synaxarion؟
3. **G-005**: الأسماء الإنجليزية النهائية للّجان الـ11.
4. **G-018**: الطفل بيشوف نتيجته بحساب مستقل ولا عبر الوصي؟
5. **G-015**: `tenant_id + RLS` من النهارده ولا كنيسة واحدة بس؟ (القرار المبدئي: كنيسة واحدة — بس الـ`churchId` موجود في `User` بالفعل، فمحتاج تأكيد شكله.)
