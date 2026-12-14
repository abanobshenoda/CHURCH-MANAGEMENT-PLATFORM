# 08 — Commit + Pull Request

> ميزة: **السنوات والفترات الدراسية** · فرع: `feat/controller-academic-years`

**الهدف**: إغلاق الميزة بـ commit نظيف و Pull Request.

```bash
git status
git add .
git commit -m "feat(academic): academic years & periods"
git push -u origin feat/controller-academic-years
```

**Commit messages متوقعة أثناء العمل** — commit صغير بعد كل خطوة، لا commit واحد كبير في النهاية:

| بعد إنجاز | commit المقترح |
|---|---|
| `02-database` | `feat(academic): add academic years database models` |
| `03-db-test` | `test(academic): cover academic years constraints and relations` |
| `04-api` | `feat(academic): implement academic years endpoints` |
| `05-api-test` | `test(academic): cover academic years api cases` |
| `06-ui` | `feat(academic): implement academic years ui from stitch design` |
| `07-ui-test` | `test(e2e): add academic years user journey` |

**Pull Request**: `feat/controller-academic-years` → `develop` · Squash Merge · حذف الفرع بعد الدمج · ثم `git pull origin develop`.

**قبل فتح الـ PR** — راجع `../_TEMPLATE/REVIEW-CHECKLIST.md`:
- [ ] لا `console.log` متروك
- [ ] لا `any` في TypeScript
- [ ] لا مفتاح أو كلمة سر داخل الكود
- [ ] كل endpoint موثّق في Swagger
- [ ] اسم الفرع والـ commit يعكسان ما تم فعلاً

**مرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `docs/08-devops/COMMIT_CONVENTIONS.md` · `docs/12-project-management/DEFINITION_OF_DONE.md`

