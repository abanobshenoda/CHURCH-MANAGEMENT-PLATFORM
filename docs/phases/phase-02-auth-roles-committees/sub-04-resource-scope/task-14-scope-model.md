# Task 14: نموذج الـscope وربطه بالـoverride
Depends on: [../sub-03-committees/task-12-committee-permissions-matrix.md](../sub-03-committees/task-12-committee-permissions-matrix.md)
Goal: نقفل بند «Resource-Level Permissions (مستقبلي)» ونخلّي التقييد على مستوى الفصل/اللجنة/العضو حقيقي.

## الحقيقة المثبّتة الآن
- `USER_ROLES.md` §235 عنوانه **«مستقبلي – Phase 2+»** وبيصف `ResourcePermission { permission, resourceType, resourceId, scope }` كمثال TypeScript بس.
- `docs/04-features/controller/users-roles/RESOURCE_PERMISSIONS.md` (1956 بايت) عليه **«🟡 Medium (Future Phase 2+)»** وبيوصف `ResourcePermissionGuard` في قسم «Implementation (Future)» — **الكود اللي فيه مثال، مش تنفيذ**.
- `UserPermissionOverride` موديل فعليًا: `(userId, permissionId, granted)` بـ`@@unique([userId, permissionId])` — **بلا `resourceType` ولا `resourceId` ولا `scope`** (G-020).
- تحذير معماري موثّق في `docs/02-database/SEEDS.md`: `members:read` وحده **مش كافي** لتقييد الأب بسجل أبناءه — لازم resource-level أو خدمة.
- `BUSINESS_RULES.md` → `BR-AUTH-08 صلاحيات مستوى المورد: Future`.

## النموذج المقترح (محتاج موافقة Abanob)
```prisma
model ResourcePermission {
  id           String @id @default(uuid()) @db.Uuid
  userId       String @db.Uuid
  permissionId String @db.Uuid
  resourceType String            // 'class' | 'committee' | 'family' | 'term'
  resourceId   String @db.Uuid
  effect       String            // 'ALLOW' | 'DENY'
  @@unique([userId, permissionId, resourceType, resourceId])
}
```
**اسأله قبل التنفيذ:** هل الـscope بيتشتق من العلاقات الموجودة (عضو في `ClassTeacher` → يبقى ليه صلاحية على الفصل ده تلقائيًا) ولا بيتخزن صراحة في `ResourcePermission`؟ الاختيارين مقبولين معماريًا والتوصية **الاشتقاق من العلاقات** لأقل ازدواج — بس ده قراره.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-02/sub-04/task-14-scope-model` from the up-to-date main.
- [ ] 2. اقفل قرار الاشتقاق ولا تخزين صريح، وسجّله برقم جديد في `PROJECT_DECISIONS.md`.
- [ ] 3. قرّر مصير `USER_ROLES.md` §235 و`RESOURCE_PERMISSIONS.md` و`BR-AUTH-08`: يتحدّثوا بملاحظة فوق الملف إن البند بقى **منفّذ في `phase-02/sub-04`** (ملاحظة، مش حذف — قاعدة 5).
- [ ] 4. اعمل الـmigration بعد الموافقة على النموذج.
- [ ] 5. متوحّدش `UserPermissionOverride` مع `ResourcePermission` — **اسأله**:Override فردي يبقى على صلاحية كاملة، والتقييد على مورد — ولا الاتنين في جدول واحد؟
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
