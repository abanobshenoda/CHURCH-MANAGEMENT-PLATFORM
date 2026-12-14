# 08 — Commit + Pull Request

> ميزة: **قراءات اليوم في السينكسار** · فرع: `feat/synaxarion-daily-readings`

**الهدف**: إغلاق الميزة بـ commit نظيف و Pull Request.

```bash
git status
git add .
git commit -m "feat(synaxarion): synaxarion daily readings"
git push -u origin feat/synaxarion-daily-readings
```

**Commit messages متوقعة أثناء العمل** — commit صغير بعد كل خطوة، لا commit واحد كبير في النهاية:

| بعد إنجاز | commit المقترح |
|---|---|
| `02-database` | `feat(synaxarion): add synaxarion daily readings database models` |
| `03-db-test` | `test(synaxarion): cover synaxarion daily readings constraints and relations` |
| `04-api` | `feat(synaxarion): implement synaxarion daily readings endpoints` |
| `05-api-test` | `test(synaxarion): cover synaxarion daily readings api cases` |
| `06-ui` | `feat(synaxarion): implement synaxarion daily readings ui from stitch design` |
| `07-ui-test` | `test(e2e): add synaxarion daily readings user journey` |

**Pull Request**: `feat/synaxarion-daily-readings` → `develop` · Squash Merge · حذف الفرع بعد الدمج · ثم `git pull origin develop`.

**قبل فتح الـ PR** — راجع `../_TEMPLATE/REVIEW-CHECKLIST.md`:
- [ ] لا `console.log` متروك
- [ ] لا `any` في TypeScript
- [ ] لا مفتاح أو كلمة سر داخل الكود
- [ ] كل endpoint موثّق في Swagger
- [ ] اسم الفرع والـ commit يعكسان ما تم فعلاً

**مرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `docs/08-devops/COMMIT_CONVENTIONS.md` · `docs/12-project-management/DEFINITION_OF_DONE.md`

