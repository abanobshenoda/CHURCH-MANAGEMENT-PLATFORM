# 08 — Commit + Pull Request

> ميزة: **تقويم السينكسار القبطي** · فرع: `feat/synaxarion-coptic-calendar`

**الهدف**: إغلاق الميزة بـ commit نظيف و Pull Request.

```bash
git status
git add .
git commit -m "feat(synaxarion): synaxarion coptic calendar"
git push -u origin feat/synaxarion-coptic-calendar
```

**Commit messages متوقعة أثناء العمل** — commit صغير بعد كل خطوة، لا commit واحد كبير في النهاية:

| بعد إنجاز | commit المقترح |
|---|---|
| `02-database` | `feat(synaxarion): add synaxarion coptic calendar database models` |
| `03-db-test` | `test(synaxarion): cover synaxarion coptic calendar constraints and relations` |
| `04-api` | `feat(synaxarion): implement synaxarion coptic calendar endpoints` |
| `05-api-test` | `test(synaxarion): cover synaxarion coptic calendar api cases` |
| `06-ui` | `feat(synaxarion): implement synaxarion coptic calendar ui from stitch design` |
| `07-ui-test` | `test(e2e): add synaxarion coptic calendar user journey` |

**Pull Request**: `feat/synaxarion-coptic-calendar` → `develop` · Squash Merge · حذف الفرع بعد الدمج · ثم `git pull origin develop`.

**قبل فتح الـ PR** — راجع `../_TEMPLATE/REVIEW-CHECKLIST.md`:
- [ ] لا `console.log` متروك
- [ ] لا `any` في TypeScript
- [ ] لا مفتاح أو كلمة سر داخل الكود
- [ ] كل endpoint موثّق في Swagger
- [ ] اسم الفرع والـ commit يعكسان ما تم فعلاً

**مرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `docs/08-devops/COMMIT_CONVENTIONS.md` · `docs/12-project-management/DEFINITION_OF_DONE.md`

