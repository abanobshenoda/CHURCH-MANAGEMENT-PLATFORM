# Task 09: إدارة المستخدمين والأدوار في الـController UI
Depends on: [./task-08-role-aggregation-and-override.md](./task-08-role-aggregation-and-override.md)
Goal: شاشة إدارة المستخدمين والأدوار والصلاحيات في `apps/controller` — أول شاشة صلاحيات حقيقية.

## المرجع التصميمي
`docs/05-design-system/STITCH_PROMPTS/01-CONTROLLER/11-USERS_ROLES.md` و`26-USERS_ROLES_MODALS.md`، والتصميم الموجود فعلًا في `Stitch Designs/Controller/` (مجالد Users & Roles). `docs/04-features/controller/users-roles/USERS_CRUD.md` و`ROLES_MANAGEMENT.md` (1139 و1312 بايت — **هيكل بس، من غير تفاصيل رحلة**) فمحتاجين قرار مش تنفيذ آلي.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-02/sub-02/task-09-users-and-roles-ui` from the up-to-date main.
  - التطبيق لازم يكون اتعمله scaffold في [phase-01/sub-02/task-05](../../phase-01-foundation/sub-02-workspaces-and-apps/task-05-scaffold-controller-app.md).
- [ ] 2. ابنِ نقاط نهاية `users` (create/read/update/deactivate) و`roles` في الـbackend محميّة بـ`@Permissions` من [task-07](./task-07-decorators-and-guard.md).
- [ ] 3. **اسأل Abanob عن حذف المستخدم**: `Soft Delete Pattern` (DEC-002) — `deletedAt` ولا `isArchived` ولا الاتنين؟ الاتنين موجودين في `User` و`Role` دلوقتي، ومفيش أي ملف بيشرح الفرق. متحذفش سطر من الـschema.
- [ ] 4. ابنِ شاشة القائمة بالفلاتر (الدور، الحالة، الكنيسة) في `apps/controller` بـRTL، ومطابقة للتصميم الموجود.
- [ ] 5. ابنِ modal تعيين/إزالة دور، وmodal الـoverride فردي — والاتنين يعرضوا **الأثر المتوقع** قبل الحفظ (مثلاً: «هتدی صلاحية `attendance:mark`»).
- [ ] 6. **متعرضش** أي زر لكتابة صلاحية يدويًا؛ الاختيار من الكتالوج بس (مهمة 06).
- [ ] 7. كل تغيير دور أو override يمر على متطلبات التدقيق في `USER_ROLES.md` §287 (من/لمن/ماذا/متى) عبر `ActivityLog` الموجود فعلًا في الـschema.
- [ ] 8. اختبار UI: مستخدم بصلاحيات ناقصة ما يشفش الأزرار — مش الأزرار تظهر وترفض.
- [ ] 9. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 10. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 11. Tick this task in docs/PROGRESS.md.
