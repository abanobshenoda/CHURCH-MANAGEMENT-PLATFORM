# Task 02: تحديث الحقائق القديمة في ملفات الـoverview
Depends on: [./task-01-progress-pointers.md](./task-01-progress-pointers.md)
Goal: ملفات الـoverview ما تقولش «لا كود ولا .git» وهي مش صحيحة.

## الحقيقة المثبتة الآن
- `docs/00-overview/PROJECT_AUDIT.md` و`EXISTING_FEATURES.md` (2026-11-26): «لا كود، لا تبعيات، لا Docker، لا اختبارات»، و«`.git` مهيأ في الجذر على `main` بلا commits»، و«`CLAUDE_MEMORY.md` ✅ موجود»، و«ملف `.docx` الأصلي غير مقروء».
- الواقع: `main-app/` repo فيه 6 commits وremote، `docker/` موجود، تبعيات مثبّتة، `docs/CLAUDE_MEMORY.md` مش موجود، والـ`.docx` **اتقرأ** (1111 فقرة).
- `docs/13-execution/MASTER-PLAN.md` و`README.md` بيقولوا «لا كود، لا `.git`». و`13-execution/README.md` §11 بيقول «14 ميزة stub» والفعلي 6 ملفات `OVERVIEW.md` أقل من 2KB.
- `docs/06-packages/PACKAGE_LIST.md` أرقام منتصف 2024 (NestJS ^10.3، Prisma ^5.14) والفعلي NestJS 11 وPrisma 7.10.1.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-01/sub-05/task-02-refresh-stale-facts` from the up-to-date main.
- [ ] 2. في أول كل ملف من دول، أضف بلوك «⚠️ Status as of 2026-12-05» يصحّح الجملة الغلط ويحيل لـ`docs/PROGRESS.md`: `PROJECT_AUDIT.md`, `EXISTING_FEATURES.md`, `MASTER-PLAN.md`, `13-execution/README.md`, `PACKAGE_LIST.md`. (قاعدة 5: ملاحظة فوق الملف، **متلغيش المكتوب**.)
- [ ] 3. سجّل في `docs/gaps.md` (G-006): تعارض نسخة Prisma — `SEEDS.md` §8 «Prisma Client v7» مقابل `PACKAGE_LIST.md` «^5.14» مقابل الفعلي 7.10.1 — والفعلي ياخد precedence لحد ما `PACKAGE_LIST.md` يتحدّث بالكامل.
- [ ] 4. سجّل في `docs/gaps.md` (G-014): `PROJECT_AUDIT.md` يصف شجرة `docs` فيها `11-roadmap` — مش موجودة.
- [ ] 5. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 6. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 7. Tick this task in docs/PROGRESS.md.
