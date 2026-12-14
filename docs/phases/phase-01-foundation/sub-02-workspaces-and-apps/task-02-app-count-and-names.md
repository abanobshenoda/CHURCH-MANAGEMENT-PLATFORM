# Task 02: حسم عدد التطبيقات وأسمائها ومصير المجلدات الفاضية
Depends on: [../sub-01-repo-and-git-rules/task-01-record-foundation-decisions.md](../sub-01-repo-and-git-rules/task-01-record-foundation-decisions.md)
Goal: شجرة `apps/` النهائية متفق عليها، من غير مجلدات فاضية بتوحي بوجود تطبيقات.

## الحقيقة المثبتة الآن
`apps/` فيه 4 مجلدات **فاضية تمامًا** (مفيش `package.json` ولا `src` ولا `next.config`): `controller/`, `deacons-website/`, `liturgy-presentation/`, `synaxarion-website/` — وفيه `apps/package.json` اسمه `@church/utilities` (غلط).

## القرار المسجَّل من Abanob (2026-12-05)
- أدوات لجان الإعلام (**photos / videos / writing / PowerPoint**) تبقى **جزء جوه الـController**، مش تطبيق مستقل.
- **Liturgy Presentation** و**Synaxarion**: مؤجلين («خليه بعدين»).
- الموقع العام (`deacons-website`) = أقسام المدرسة فقط، مع أماكن محجوزة للمكتبات الرقمية.

## Steps
- [x] 1. Create branch: `git checkout -b phase-01/sub-02/task-02-app-count-and-names` from the up-to-date main.
- [x] 2. كتب التوصية في `docs/gaps.md` (G-012): المجلدين `apps/liturgy-presentation` و`apps/synaxarion-website` — **احذفهم ولا يفضلوا فاضيين؟** الحذف اختيار مش قابل للعكس (الاتجاهين معاهم برومبتات Stitch و10 شاشات في `Stitch Designs/LITURGY/`) — **لازم موافقة صريحة من Abanob قبل أي حذف**. التوصية: **فضلهم زي ما هما**، وسجّل إنهم مؤجلين، عشان ما نخسرش المرجع.
- [x] 3. سجّل عدد التطبيقات النهائي في `docs/PROGRESS.md`: `apps/controller` (فييه أدوات الإعلام الأربع)، `apps/my-church-portal-website` (عام، بلا login)، والمجلدين المؤجلين.
- [x] 4. احسم أسماء التطبيقات: Abanob اختار الاسم النهائي `My Church Portal Website`، والـslug هو `my-church-portal-website`.
- [x] 5. عدّل `package.json` → `workspaces` لو اتغيّر عدد التطبيقات، واتركه حالياً على `["apps/*", "packages/*", "backend/nestjs-api"]`.
- [x] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
  - `bunx turbo run lint --force` و`bunx turbo run typecheck --force` نجحا.
  - `bun run test` نفّذ 0 test tasks وحصلت النتيجة المتوقعة حاليًا؛ مسجّل في `G-033`.
- [x] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
  - لا توجد تغييرات tracked في المستودع؛ المجلدات الفاضية غير متتبعة، لذلك لا commit ولا merge ولا remote branch.
- [x] 8. Tick this task in docs/PROGRESS.md.
