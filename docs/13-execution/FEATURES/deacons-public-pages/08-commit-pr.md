# 08 — Commit + Pull Request

> ميزة: **الصفحات العامة لموقع الشمامسة** · فرع: `feat/deacons-public-pages`

**الهدف**: إغلاق الميزة بـ commit نظيف و Pull Request.

```bash
git status
git add .
git commit -m "feat(deacons): deacons public pages"
git push -u origin feat/deacons-public-pages
```

**Commit messages متوقعة أثناء العمل** — commit صغير بعد كل خطوة، لا commit واحد كبير في النهاية:

| بعد إنجاز | commit المقترح |
|---|---|
| `02-database` | `feat(deacons): add deacons public pages database models` |
| `03-db-test` | `test(deacons): cover deacons public pages constraints and relations` |
| `04-api` | `feat(deacons): implement deacons public pages endpoints` |
| `05-api-test` | `test(deacons): cover deacons public pages api cases` |
| `06-ui` | `feat(deacons): implement deacons public pages ui from stitch design` |
| `07-ui-test` | `test(e2e): add deacons public pages user journey` |

**Pull Request**: `feat/deacons-public-pages` → `develop` · Squash Merge · حذف الفرع بعد الدمج · ثم `git pull origin develop`.

**قبل فتح الـ PR** — راجع `../_TEMPLATE/REVIEW-CHECKLIST.md`:
- [ ] لا `console.log` متروك
- [ ] لا `any` في TypeScript
- [ ] لا مفتاح أو كلمة سر داخل الكود
- [ ] كل endpoint موثّق في Swagger
- [ ] اسم الفرع والـ commit يعكسان ما تم فعلاً

**مرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `docs/08-devops/COMMIT_CONVENTIONS.md` · `docs/12-project-management/DEFINITION_OF_DONE.md`

