# 08 — Commit + Pull Request

> ميزة: **إدارة الطلاب الغائبين** · فرع: `feat/controller-missing-students`

**الهدف**: إغلاق الميزة بـ commit نظيف و Pull Request.

```bash
git status
git add .
git commit -m "feat(controller): missing students management"
git push -u origin feat/controller-missing-students
```

**Commit messages متوقعة أثناء العمل** — commit صغير بعد كل خطوة، لا commit واحد كبير في النهاية:

| بعد إنجاز | commit المقترح |
|---|---|
| `02-database` | `feat(controller): add missing students database models` |
| `03-db-test` | `test(controller): cover missing students constraints and relations` |
| `04-api` | `feat(controller): implement missing students endpoints` |
| `05-api-test` | `test(controller): cover missing students api cases` |
| `06-ui` | `feat(controller): implement missing students ui from stitch design` |
| `07-ui-test` | `test(e2e): add missing students user journey` |

**Pull Request**: `feat/controller-missing-students` → `develop` · Squash Merge · حذف الفرع بعد الدمج · ثم `git pull origin develop`.

**قبل فتح الـ PR** — راجع `../_TEMPLATE/REVIEW-CHECKLIST.md`:
- [ ] لا `console.log` متروك
- [ ] لا `any` في TypeScript
- [ ] لا مفتاح أو كلمة سر داخل الكود
- [ ] كل endpoint موثّق في Swagger
- [ ] اسم الفرع والـ commit يعكسان ما تم فعلاً

**مرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `docs/08-devops/COMMIT_CONVENTIONS.md` · `docs/12-project-management/DEFINITION_OF_DONE.md`

