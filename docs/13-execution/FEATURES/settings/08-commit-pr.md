# 08 — Commit + Pull Request

> ميزة: **الإعدادات العامة والدرسية والطقسية** · فرع: `feat/controller-settings`

**الهدف**: إغلاق الميزة بـ commit نظيف و Pull Request.

```bash
git status
git add .
git commit -m "feat(controller): settings"
git push -u origin feat/controller-settings
```

**Commit messages متوقعة أثناء العمل** — commit صغير بعد كل خطوة، لا commit واحد كبير في النهاية:

| بعد إنجاز | commit المقترح |
|---|---|
| `02-database` | `feat(controller): add settings database models` |
| `03-db-test` | `test(controller): cover settings constraints and relations` |
| `04-api` | `feat(controller): implement settings endpoints` |
| `05-api-test` | `test(controller): cover settings api cases` |
| `06-ui` | `feat(controller): implement settings ui from stitch design` |
| `07-ui-test` | `test(e2e): add settings user journey` |

**Pull Request**: `feat/controller-settings` → `develop` · Squash Merge · حذف الفرع بعد الدمج · ثم `git pull origin develop`.

**قبل فتح الـ PR** — راجع `../_TEMPLATE/REVIEW-CHECKLIST.md`:
- [ ] لا `console.log` متروك
- [ ] لا `any` في TypeScript
- [ ] لا مفتاح أو كلمة سر داخل الكود
- [ ] كل endpoint موثّق في Swagger
- [ ] اسم الفرع والـ commit يعكسان ما تم فعلاً

**مرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `docs/08-devops/COMMIT_CONVENTIONS.md` · `docs/12-project-management/DEFINITION_OF_DONE.md`

