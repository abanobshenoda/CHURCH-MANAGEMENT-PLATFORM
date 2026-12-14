# Task 02: زراعة المستويات الأربعة
Depends on: [./task-01-level-model.md](./task-01-level-model.md)
Goal: المستويات الأربعة موجودة في القاعدة بالاسمين العربي والإنجليزي اللي قالهم Abanob.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-01/task-02-seed-four-levels` from the up-to-date main.
- [ ] 2. **الاسماء لازم تكون من Abanob (G-026)** — من غيرهم المهمة متنفّذتش. عدد 4 مستويات معروف، واسماءهم في أي مكان في `docs/` مش معروف.
- [ ] 3. أنشئ `prisma/seeds/13-levels.ts` واحترس بتسلسل الـforeign keys الإلزامي في `docs/02-database/SEEDS.md` §2 (المستوى محتاج `churchId` موجود من `01-church.ts`)، وحدّث `index.ts`.
- [ ] 4. الزرع idempotent (upsert بالـslug).
- [ ] 5. **متزرعش** أي مادة أو فصل هنا — المواد في `sub-03` والفول في `sub-02`.
- [ ] 6. شغّل الزرع على حاوية الاختبار (127.0.0.1:5433) وتأكد إن الأربعة ظهروا بـ`orderIndex` من 1 لـ4.
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
