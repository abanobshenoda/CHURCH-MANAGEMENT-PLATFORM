# Task 08: تجميع الأدوار + الـoverride والحسم عند التعارض
Depends on: [./task-07-decorators-and-guard.md](./task-07-decorators-and-guard.md)
Goal: حساب صلاحية المستخدم النهائي في مكان واحد، والحسم المكتوب لما الدور يقول «أيوه» والـoverride يقول «لأ».

## الحقيقة المثبّتة الآن
- `user_roles` و`role_permissions` و`user_permission_overrides` كلها موجودة في الـschema، بس **مفيش أي كود بيقرأهم**.
- `UserPermissionOverride.granted` = `true` منح صريح / `false` رفض صريح.
- `USER_ROLES.md` §269 بيقول: «الأدوار العليا ترث صلاحيات الدنيا، يمكن إضافة deny rules للاستثناءات، Super Admin يتجاوز كل القيود» — **الشجرة والوراثة مش مطبّقين**، والوراثة دي مفهومها مش محدد (هل `Controller` ليه فعليًا صلاحيات `Teacher`؟).
- الأدوار المُزرَعة **8** مقابل **10** في `USER_ROLES.md` (G-019): `ADMIN` في الـseed مقابل **Church Admin** في التوثيق، `VIEWER` في الـseed مش موجود في التوثيق خالص، و`Public User` و`Content Editor` و`Liturgy Operator` في التوثيق ومش في الـseed.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-02/sub-02/task-08-role-aggregation-and-override` from the up-to-date main.
- [ ] 2. **اسأل Abanob عن قاعدة الحسم** واعرض التوصية: `DENY` صريح يتغلب على أي `ALLOW` من أي دور (deny-wins) — لأن `Deny by Default` في `BUSINESS_RULES.md` معناه إن الاستثناء لازم يبقى أقوى. **متنفّزش قبل موافقته.**
- [ ] 3. **اسأله عن الوراثة** (G-019 / C-23): هل الأدوار ترث فعلًا ولا كل دور قائمة صلاحيات مستقلة؟ التوصية: **قوائم مستقلة**، بدون وراثة — أخبط وأعدل وأقرب لمصفوفة اللجان اللي جاية في `sub-03`.
- [ ] 4. وثبّت اسم الدور: `ADMIN` يتحوّل لـ`CHURCH_ADMIN`؟ و`VIEWER` يفضّل `PUBLIC_USER` ولا يتشال؟ تغيير اسم الدور محتاج migration، فمتعملهوش من نفسك.
- [ ] 5. ابنِ `PermissionService.resolveUserPermissions(userId)` بيرجّع مجموعة الصلاحيات النهائية، ومختبَرة على حاوية الاختبار بأربع حالات: دور بس، دور + allow override، دور + deny override، Super Admin.
- [ ] 6. **اسأل عن `Super Admin`**: «يتجاوز كل القيود» يعني صلاحية مطلقة مش مقيدة بالكتالوج؟ ولا مجموعة صلاحيات كاملة مزروعة؟ التوصية: **مجموعة كاملة مزروعة**، عشان السوبر أدمن مش code path مختلف عن باقي العالم.
- [ ] 7. اربط `PermissionService` بالـguard من [task-07](./task-07-decorators-and-guard.md) — الاستعلام مرة واحدة لكل طلب مع cache قصير المدى، مش استعلام لكل صلاحية.
- [ ] 8. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 9. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 10. Tick this task in docs/PROGRESS.md.
