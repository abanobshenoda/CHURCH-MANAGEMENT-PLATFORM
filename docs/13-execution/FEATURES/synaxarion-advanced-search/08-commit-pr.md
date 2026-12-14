# 08 — Commit + Pull Request

> ميزة: **البحث المتقدم في السينكسار** · فرع: `feat/synaxarion-advanced-search`

**الهدف**: إغلاق الميزة بـ commit نظيف و Pull Request.

```bash
git status
git add .
git commit -m "feat(synaxarion): synaxarion advanced search"
git push -u origin feat/synaxarion-advanced-search
```

**Commit messages متوقعة أثناء العمل** — commit صغير بعد كل خطوة، لا commit واحد كبير في النهاية:

| بعد إنجاز | commit المقترح |
|---|---|
| `02-database` | `feat(synaxarion): add synaxarion advanced search database models` |
| `03-db-test` | `test(synaxarion): cover synaxarion advanced search constraints and relations` |
| `04-api` | `feat(synaxarion): implement synaxarion advanced search endpoints` |
| `05-api-test` | `test(synaxarion): cover synaxarion advanced search api cases` |
| `06-ui` | `feat(synaxarion): implement synaxarion advanced search ui from stitch design` |
| `07-ui-test` | `test(e2e): add synaxarion advanced search user journey` |

**Pull Request**: `feat/synaxarion-advanced-search` → `develop` · Squash Merge · حذف الفرع بعد الدمج · ثم `git pull origin develop`.

**قبل فتح الـ PR** — راجع `../_TEMPLATE/REVIEW-CHECKLIST.md`:
- [ ] لا `console.log` متروك
- [ ] لا `any` في TypeScript
- [ ] لا مفتاح أو كلمة سر داخل الكود
- [ ] كل endpoint موثّق في Swagger
- [ ] اسم الفرع والـ commit يعكسان ما تم فعلاً

**مرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `docs/08-devops/COMMIT_CONVENTIONS.md` · `docs/12-project-management/DEFINITION_OF_DONE.md`

