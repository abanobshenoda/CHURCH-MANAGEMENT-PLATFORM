# Task 02: تشغيل typecheck على كل الـworkspaces
Depends on: [./task-01-eslint-prettier-root.md](./task-01-eslint-prettier-root.md)
Goal: `bun run typecheck` يغطي كل كود موجود ويخرج بنتيجة معروفة.

## الحقيقة المثبتة الآن
- إصدار TypeScript الرسمي الموحد هو `5.9.3`.
- الـ7 workspaces لديها `typecheck` scripts تستخدم `tsc --noEmit --project tsconfig.json`.
- ملفات إعداد كل workspace ترث من `tsconfig.base.json` مباشرة أو عبر `backend/nestjs-api/tsconfig.json`.
- `backend/nestjs-api/tsconfig.json` يتضمن `src/**/*.ts`؛ وتم التأكد أن interceptor files داخلة في برنامج TypeScript.

## Steps
- [x] 1. التحقق من أن `main` محدث ونظيف. لم يُنشأ فرع لأن التنفيذ البرمجي كان موجودًا بالفعل ولا توجد تغييرات كود مطلوبة؛ قرار تخطي commit لمهمة docs-only مسجل في G-035.
- [x] 2. التحقق من TypeScript `5.9.3` ومن امتداد إعدادات الـworkspaces إلى `tsconfig.base.json`.
- [x] 3. تشغيل `bun run typecheck` وتسجيل النتيجة في G-009: 7/7 workspaces ناجحة، دون أخطاء.
- [x] 4. لم تظهر أخطاء TypeScript تحتاج إصلاحًا.
- [x] 5. تأكيد أن backend يشمل `src/**/*.ts`؛ `--listFilesOnly` أكد إدراج `logging.interceptor.ts` و`transform.interceptor.ts`.
- [x] 6. Verify: `bunx turbo run typecheck --force` = 7/7؛ `bun run lint` = 7/7؛ `bun run test` لا ينفّذ tasks لعدم وجود test scripts (G-033).
- [x] 7. لا branch أو commit أو merge: لا توجد تغييرات كود، و`docs/` خارج المستودع؛ تنفيذ قرار Abanob الخاص بهذه المهمة في G-035.
- [x] 8. تحديث `docs/PROGRESS.md`.
