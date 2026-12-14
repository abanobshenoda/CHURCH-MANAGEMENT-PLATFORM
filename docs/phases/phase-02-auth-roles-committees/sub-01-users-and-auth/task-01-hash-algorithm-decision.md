# Task 01: حسم خوارزمية الحashing
Depends on: [../../phase-01-foundation/sub-01-repo-and-git-rules/task-01-record-foundation-decisions.md](../../phase-01-foundation/sub-01-repo-and-git-rules/task-01-record-foundation-decisions.md)
Goal: قرار مكتوب واحد للحashing، والسجلات المتعارضة تتصالح بقرار صريح.

## التعارض المسجَّل (G-017 / C-17)
- `docs/12-project-management/PROJECT_DECISIONS.md` → `DEC-005 | 2026-12-01 | bcrypt فقط، لا argon2` — والسبب المكتوب: «argon2 يحتاج native bindings وتعقيد build على Windows/Docker».
- مقابل: `NFR-SEC-02` (Argon2id + min 12 chars + HaveIBeenPwned) · `BR-AUTH-05` (Argon2id) · `SYSTEM_ARCHITECTURE.md` §761 (Argon2id) · `DATABASE_OVERVIEW.md` (Argon2id عبر Auth Service) · `shared/authentication/OVERVIEW.md` §156/§199/§214/§320 (Argon2id).
- الفعلي: **مفيش أي حزمة hashing مثبّتة** — بحث في `main-app/package.json` و`backend/nestjs-api/package.json` رجع فاضي (G-016).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-02/sub-01/task-01-hash-algorithm-decision` from the up-to-date main.
- [ ] 2. اعرض على Abanob الاختيارين بميزانهما على **بيئته** (Windows للتطوير، وBun runtime): bcrypt (أسهل بناء، القرار المسجّل) ولا Argon2id (أقوى ضد GPU، مطلوب في requirements وNFRs). **متاخدهش قرارًا نيابة عنه** — دي بيانات قُصّر.
- [ ] 3. سجّل القرار في `docs/12-project-management/PROJECT_DECISIONS.md` بالترقيم الذي اختاره Abanob في `phase-01/sub-01/task-01`، واذكر صراحة ما يُلغيه أو ما يثبّته.
- [ ] 4. ثبّت الحزمة المناسبة في `backend/nestjs-api` فقط (لو bcrypt: `@node-rs/bcrypt` أو `bcrypt`; لو argon2: `argon2`) — وشغّل `bun install` وتأكد إن البناء على Windows مشتهل (DEC-005 نفسه كان بسبب هذا).
- [ ] 5. حدّث `BR-AUTH-05` و`NFR-SEC-02` بملاحظة فوق السطر في `docs/04-features/BUSINESS_RULES.md` و`docs/00-overview/NON_FUNCTIONAL_REQUIREMENTS.md` تشير لرقم القرار الجديد (ملاحظة، مش إعادة كتابة).
- [ ] 6. تأكد إن سياسة الحد الأدنى **12 حرف** موجودة في طبقة الـvalidation (مش في الـUI بس).
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
