# Task 02: زراعة الأنواع الثلاثة + أوقات ثابتة
Depends on: [./task-01-session-type-model.md](./task-01-session-type-model.md)
Goal: الـ3 أنواع (Class/Tasbaha/Liturgy) موجودة في القاعدة بأوقاتهم ولجان الغياب.

## Steps
- [ ] 1. Create branch: `git checkout -b phase-06/sub-01/task-02-seed-three-session-types` from the up-to-date main.
- [ ] 2. **الأسامي والأوقات لازم تكون من Abanob** (G-037) — متخترعش من نفسك. اسأله:
   - الأسماء بالعربي: «حصة فصل»، «تسبحة»، «قداس إلهي» — أقرّها؟
   - الأوقات الثابتة (مثال: حصة فصل 09:00–10:30، تسبحة 18:00–19:30، قداس 06:00–08:00) — أقرّها؟
- [ ] 3. أنشئ `prisma/seeds/18-session-types.ts` — idempotent (upsert بالـslug).
- [ ] 4. **اسأله عن لجنة الغياب لكل نوع**: كل نوع ليه لجنة غياب مستقلة؟ (التوصية: نعم — `task-03`).
- [ ] 5. شغّل الزرع على حاوية الاختبار (5433) وتأكد إن الـ3 ظهروا بالاسمين والأوقات.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
