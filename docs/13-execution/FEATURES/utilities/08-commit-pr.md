# 08 — Commit + Pull Request

> ميزة: **الأدوات المشتركة (تواريخ، تحقق، تصدير)** · فرع: `feat/shared-utilities`

**الهدف**: إغلاق الميزة بـ commit نظيف و Pull Request.

```bash
git status
git add .
git commit -m "feat(utils): shared utilities"
git push -u origin feat/shared-utilities
```

**Commit messages متوقعة أثناء العمل** — commit صغير بعد كل خطوة، لا commit واحد كبير في النهاية:

| بعد إنجاز | commit المقترح |
|---|---|
| `02-database` | `feat(utils): add utilities database models` |
| `03-db-test` | `test(utils): cover utilities constraints and relations` |
| `04-api` | `feat(utils): implement utilities endpoints` |
| `05-api-test` | `test(utils): cover utilities api cases` |
| `06-ui` | `feat(utils): implement utilities ui from stitch design` |
| `07-ui-test` | `test(e2e): add utilities user journey` |

**Pull Request**: `feat/shared-utilities` → `develop` · Squash Merge · حذف الفرع بعد الدمج · ثم `git pull origin develop`.

**قبل فتح الـ PR** — راجع `../_TEMPLATE/REVIEW-CHECKLIST.md`:
- [ ] لا `console.log` متروك
- [ ] لا `any` في TypeScript
- [ ] لا مفتاح أو كلمة سر داخل الكود
- [ ] كل endpoint موثّق في Swagger
- [ ] اسم الفرع والـ commit يعكسان ما تم فعلاً

**مرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `docs/08-devops/COMMIT_CONVENTIONS.md` · `docs/12-project-management/DEFINITION_OF_DONE.md`

