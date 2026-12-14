# 08 — Commit + Pull Request

> ميزة: **إدارة الحضور (كيوسك + QR + يدوي)** · فرع: `feat/controller-attendance`

**الهدف**: إغلاق الميزة بـ commit نظيف و Pull Request.

```bash
git status
git add .
git commit -m "feat(controller): attendance management (kiosk + qr + manual)"
git push -u origin feat/controller-attendance
```

**Commit messages متوقعة أثناء العمل** — commit صغير بعد كل خطوة، لا commit واحد كبير في النهاية:

| بعد إنجاز | commit المقترح |
|---|---|
| `02-database` | `feat(controller): add attendance database models` |
| `03-db-test` | `test(controller): cover attendance constraints and relations` |
| `04-api` | `feat(controller): implement attendance endpoints` |
| `05-api-test` | `test(controller): cover attendance api cases` |
| `06-ui` | `feat(controller): implement attendance ui from stitch design` |
| `07-ui-test` | `test(e2e): add attendance user journey` |

**Pull Request**: `feat/controller-attendance` → `develop` · Squash Merge · حذف الفرع بعد الدمج · ثم `git pull origin develop`.

**قبل فتح الـ PR** — راجع `../_TEMPLATE/REVIEW-CHECKLIST.md`:
- [ ] لا `console.log` متروك
- [ ] لا `any` في TypeScript
- [ ] لا مفتاح أو كلمة سر داخل الكود
- [ ] كل endpoint موثّق في Swagger
- [ ] اسم الفرع والـ commit يعكسان ما تم فعلاً

**مرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `docs/08-devops/COMMIT_CONVENTIONS.md` · `docs/12-project-management/DEFINITION_OF_DONE.md`

