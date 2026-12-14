# Task 11: زراعة اللجان الـ11
Depends on: [./task-10-committee-and-membership-model.md](./task-10-committee-and-membership-model.md)
Goal: اللجان الأحد عشر موجودة في القاعدة بأسماء عربية وإنجليزية متفق عليها.

## اللجان كما كتبها Abanob
`الحان` · `قبطي` · `طقس` · `عقيدة` · `افتقاد` · `أعياد الميلاد` · `الغياب` · `البرنامج` · `متابعة سلوك الأطفال` · `الطباعة` · `الكنترول`

**11 لجنة.** لا يزيد ولا ينقص — **متجمعش** لجان المواد الأربع في لجنة واحدة، ومتقسّمش لجنة لجان أصغر من غير قوله.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-02/sub-03/task-11-seed-eleven-committees` from the up-to-date main.
- [ ] 2. أكّد على Abanob الأسماء الإنجليزية النهائية (G-005) — القائمة المقترحة: `alhan, qebty, taqs, aqida, iftitad, birthdays, absence, program, behaviour, printing, control`. **متزرعش قبل ما يوافق عليها حرفيًا**، لأنه هيكتب في كل permission string بعد كده.
- [ ] 3. أنشئ `prisma/seeds/11-committees.ts` — الترتيب بعد `10-demo-data.ts` ومراعاة تسلسل الـforeign keys الإلزامي في `docs/02-database/SEEDS.md` §2، وحدّث `index.ts`.
- [ ] 4. الزرع يكون **idempotent** (upsert بالـslug) عشان يشتغل على بيئات مختلفة من غير تكرار.
- [ ] 5. متزرعش عضوية ولا صلاحيات هنا — العضوية قرار البشري في التشغيل، والصلاحيات في [task-12](./task-12-committee-permissions-matrix.md).
- [ ] 6. شغّل الزرع على حاوية الاختبار (5433) وتحقق إن الـ11 ظهروا بالاسمين، وعلى قاعدة التطوير **بعد** قوله.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
