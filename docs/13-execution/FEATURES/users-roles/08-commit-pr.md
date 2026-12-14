# 08 — Commit + Pull Request

> ميزة: **إدارة المستخدمين والأدوار والصلاحيات** · فرع: `feat/controller-users-roles`

**الهدف**: إغلاق الميزة بـ commit نظيف و Pull Request.

```bash
git status
git add .
git commit -m "feat(users): users, roles & permissions ui"
git push -u origin feat/controller-users-roles
```

**Commit messages متوقعة أثناء العمل** — commit صغير بعد كل خطوة، لا commit واحد كبير في النهاية:

| بعد إنجاز | commit المقترح |
|---|---|
| `02-database` | `feat(users): add users roles database models` |
| `03-db-test` | `test(users): cover users roles constraints and relations` |
| `04-api` | `feat(users): implement users roles endpoints` |
| `05-api-test` | `test(users): cover users roles api cases` |
| `06-ui` | `feat(users): implement users roles ui from stitch design` |
| `07-ui-test` | `test(e2e): add users roles user journey` |

**Pull Request**: `feat/controller-users-roles` → `develop` · Squash Merge · حذف الفرع بعد الدمج · ثم `git pull origin develop`.

**قبل فتح الـ PR** — راجع `../_TEMPLATE/REVIEW-CHECKLIST.md`:
- [ ] لا `console.log` متروك
- [ ] لا `any` في TypeScript
- [ ] لا مفتاح أو كلمة سر داخل الكود
- [ ] كل endpoint موثّق في Swagger
- [ ] اسم الفرع والـ commit يعكسان ما تم فعلاً

**مرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `docs/08-devops/COMMIT_CONVENTIONS.md` · `docs/12-project-management/DEFINITION_OF_DONE.md`

