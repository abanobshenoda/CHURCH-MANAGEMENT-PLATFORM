# 08 — Commit + Pull Request

> ميزة: **مكتبة مكونات الواجهة المشتركة** · فرع: `feat/shared-ui-components`

**الهدف**: إغلاق الميزة بـ commit نظيف و Pull Request.

```bash
git status
git add .
git commit -m "feat(ui): shared ui components library"
git push -u origin feat/shared-ui-components
```

**Commit messages متوقعة أثناء العمل** — commit صغير بعد كل خطوة، لا commit واحد كبير في النهاية:

| بعد إنجاز | commit المقترح |
|---|---|
| `02-database` | `feat(ui): add ui components database models` |
| `03-db-test` | `test(ui): cover ui components constraints and relations` |
| `04-api` | `feat(ui): implement ui components endpoints` |
| `05-api-test` | `test(ui): cover ui components api cases` |
| `06-ui` | `feat(ui): implement ui components ui from stitch design` |
| `07-ui-test` | `test(e2e): add ui components user journey` |

**Pull Request**: `feat/shared-ui-components` → `develop` · Squash Merge · حذف الفرع بعد الدمج · ثم `git pull origin develop`.

**قبل فتح الـ PR** — راجع `../_TEMPLATE/REVIEW-CHECKLIST.md`:
- [ ] لا `console.log` متروك
- [ ] لا `any` في TypeScript
- [ ] لا مفتاح أو كلمة سر داخل الكود
- [ ] كل endpoint موثّق في Swagger
- [ ] اسم الفرع والـ commit يعكسان ما تم فعلاً

**مرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `docs/08-devops/COMMIT_CONVENTIONS.md` · `docs/12-project-management/DEFINITION_OF_DONE.md`

