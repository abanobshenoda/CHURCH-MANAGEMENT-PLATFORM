# Task 08: زراعة فصول نموذجية (development only)
Depends on: [./task-07-class-servant-and-service-head.md](./task-07-class-servant-and-service-head.md)
Goal: فصول تركيبية في بيئة التطوير تختبر المستوى + المرحلة + خادم لكل مادة مع بعض.

> **قرار Abanob (DEC-018 في سجله): Seed data = Development Only**، و`prisma/seeds/10-demo-data.ts` مكتوب عليه «بيانات تركيبية — development فقط». المهمة دي مش بيانات كنيسة حقيقية.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-03/sub-02/task-08-seed-sample-classes` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: «فصل الشهيد أبانوب» فصل حقيقي عندك؟ لو أيوه، اطلب منه اسمه بحروفه ومستواه ومرحلته. **متزرعش اسم قديس من عندك** — ده محتوى كنسي، والتوثيق نفسه طالب «مراجعة كنسية».
- [ ] 3. ازرع 4 فصول تركيبيبة على الأقل (فصل لكل مستوى) بمرحلة مختلفة، وكل واحد ليه خادم لمادة مختلفة — الغرض إثبات إن البنية تشتغل، مش تمثيل مدرسته.
- [ ] 4. الزرع في `prisma/seeds/15-sample-classes.ts` ومحمي بـ`NODE_ENV` زي بقية الـdemo data، وراعِ تسلسل الـforeign keys في `SEEDS.md` §2.
- [ ] 5. شغّل الزرع على حاوية الاختبار (5433) واختبر استعلام: «كل فصول المستوى الأول» و«خادم مادة كذا في فصل كذا».
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
