# 08 — Commit + Pull Request

> ميزة: **عميل الـ API (TanStack Query)** · فرع: `feat/shared-api-client`

**الهدف**: إغلاق الميزة بـ commit نظيف و Pull Request.

```bash
git status
git add .
git commit -m "feat(api): api client"
git push -u origin feat/shared-api-client
```

**Commit messages متوقعة أثناء العمل** — commit صغير بعد كل خطوة، لا commit واحد كبير في النهاية:

| بعد إنجاز | commit المقترح |
|---|---|
| `02-database` | `feat(api): add api client database models` |
| `03-db-test` | `test(api): cover api client constraints and relations` |
| `04-api` | `feat(api): implement api client endpoints` |
| `05-api-test` | `test(api): cover api client api cases` |
| `06-ui` | `feat(api): implement api client ui from stitch design` |
| `07-ui-test` | `test(e2e): add api client user journey` |

**Pull Request**: `feat/shared-api-client` → `develop` · Squash Merge · حذف الفرع بعد الدمج · ثم `git pull origin develop`.

**قبل فتح الـ PR** — راجع `../_TEMPLATE/REVIEW-CHECKLIST.md`:
- [ ] لا `console.log` متروك
- [ ] لا `any` في TypeScript
- [ ] لا مفتاح أو كلمة سر داخل الكود
- [ ] كل endpoint موثّق في Swagger
- [ ] اسم الفرع والـ commit يعكسان ما تم فعلاً

**مرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `docs/08-devops/COMMIT_CONVENTIONS.md` · `docs/12-project-management/DEFINITION_OF_DONE.md`

