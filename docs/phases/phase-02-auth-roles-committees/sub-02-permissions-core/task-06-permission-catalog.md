# Task 06: مراجعة كتالوج الصلاحيات وتوسيعه للّجان
Depends on: [../sub-01-users-and-auth/task-04-auth-endpoints.md](../sub-01-users-and-auth/task-04-auth-endpoints.md)
Goal: كتالوج صلاحيات واحد بأسماء واحدة — دلوقتي فيه **تلاتة أسماء مختلفة** لنفس الأشياء.

## التعارضات المثبّتة (2026-12-05)
| # | التعارض |
|---|---|
| C-20 | `USER_ROLES.md` §191 بيسمّي 19 فئة (`academic_years.*`, `academic_periods.*`, `grades.*`, `missing.*`, `dw.*`, `backup.*`) والـseed فيه **18** resource بأسماء تانية (`missing_students`, `deacons_website`, `reports`, `notifications`, `import_export`) و**بلا** `academic_years` / `academic_periods` / `grades` / `backup` |
| C-21 | `USER_ROLES.md` §217 محددة **11 إجراء قياسي** (`view, create, edit, delete, export, import, manage, assign, mark, approve, view_all`) — والـseed بيستخدم `read` بدل `view` و`update` بدل `edit` و**~35 إجراء تاني** (`bulk_action`, `merge`, `view_grades`, `manage_family`, `communicate`, `transfer`, `manage_attendance`, `view_reports`, `create_session`, `kiosk_mode`, `enter_grades`, `bulk_grades`, `import_grades`, `export_grades`, `manage_settings`, `request_correction`, `approve_correction`, `complete`, `schedule`, `manage_presentation`, `remote_control`, `publish`, `send`, `manage_templates`, `generate_qr`) |
| — | `DATABASE_OVERVIEW.md` و`BUSINESS_RULES.md` بيقولوا **86 صلاحية** — والفعلي في الـseed ≈ 90، ومفيش أي ملف بيجيب الرقم الصحيح |

## Steps
- [ ] 1. Create branch: `git checkout -b phase-02/sub-02/task-06-permission-catalog` from the up-to-date main.
- [ ] 2. استخرج التلاتة قوائم بالحرف: أسماء الـresources والإجراءات من `prisma/seeds/03-permissions.ts`، ومن `USER_ROLES.md` §191+§217، ومن أي قائمة في `docs/04-features/controller/users-roles/PERMISSIONS_MATRIX.md`.
- [ ] 3. **اسأل Abanob يسمّي**: (أ) الأسماء القياسية للـresources — توصيتي: أسماء مفردة ثابتة بالكود (`member`, `class`, `subject`, `curriculum`, `term`, `attendance_session`, `exam`, `question`, `grade`, `result`, `complaint`, `committee`, `media_asset`, …) تتوافق مع أسماء الموديلات اللي هتظهر في `phase-03`. (ب) مجموعة الإجراءات — توصيتي: `view, create, update, delete, export, import, manage, assign, approve` (9) وإلغاء `view_all` لصالح الـscope في `sub-04`. **متوحّدش من نفسك** — الأسماء دي هتتكتب في كل endpoint.
- [ ] 4. بعد القرار: أعد كتابة `prisma/seeds/03-permissions.ts` بالكتالوج الجديد، وسجّل العدد النهائي في `docs/PROGRESS.md`.
- [ ] 5. أعد كتابة مصفوفة `04-role-permissions.ts` لتتوافق (المصفوفة الحالية 4128 بايت ومبنية على الأسماء القديمة).
- [ ] 6. **متزرعش** أي صلاحية تخص اللجان هنا — اللجان وبتاعتها في `sub-03` بعد ما Abanob يصادق على مصفوفة اللجنة.
- [ ] 7. سجّل في `gaps.md` أي صلاحية موجودة في التوثيق ومش محتاجاها دلوقتي (مثل `liturgy.*` و`synaxarion.*` مع التأجيل) وحالتها.
- [ ] 8. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 9. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 10. Tick this task in docs/PROGRESS.md.
