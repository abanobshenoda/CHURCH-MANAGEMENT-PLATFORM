# 08 — Commit + Pull Request

> ميزة: **الثيم الطقسي (المواسم القبطية)** · فرع: `feat/shared-liturgical-theming`

**الهدف**: إغلاق الميزة بـ commit نظيف و Pull Request.

```bash
git status
git add .
git commit -m "feat(ui): liturgical theming"
git push -u origin feat/shared-liturgical-theming
```

**Commit messages متوقعة أثناء العمل** — commit صغير بعد كل خطوة، لا commit واحد كبير في النهاية:

| بعد إنجاز | commit المقترح |
|---|---|
| `02-database` | `feat(ui): add liturgical theming database models` |
| `03-db-test` | `test(ui): cover liturgical theming constraints and relations` |
| `04-api` | `feat(ui): implement liturgical theming endpoints` |
| `05-api-test` | `test(ui): cover liturgical theming api cases` |
| `06-ui` | `feat(ui): implement liturgical theming ui from stitch design` |
| `07-ui-test` | `test(e2e): add liturgical theming user journey` |

**Pull Request**: `feat/shared-liturgical-theming` → `develop` · Squash Merge · حذف الفرع بعد الدمج · ثم `git pull origin develop`.

**قبل فتح الـ PR** — راجع `../_TEMPLATE/REVIEW-CHECKLIST.md`:
- [ ] لا `console.log` متروك
- [ ] لا `any` في TypeScript
- [ ] لا مفتاح أو كلمة سر داخل الكود
- [ ] كل endpoint موثّق في Swagger
- [ ] اسم الفرع والـ commit يعكسان ما تم فعلاً

**مرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `docs/08-devops/COMMIT_CONVENTIONS.md` · `docs/12-project-management/DEFINITION_OF_DONE.md`

