# 08 — Commit + Pull Request

> ميزة: **إدارة محتوى الليتورجيا** · فرع: `feat/liturgy-content-management`

**الهدف**: إغلاق الميزة بـ commit نظيف و Pull Request.

```bash
git status
git add .
git commit -m "feat(liturgy): liturgy content management"
git push -u origin feat/liturgy-content-management
```

**Commit messages متوقعة أثناء العمل** — commit صغير بعد كل خطوة، لا commit واحد كبير في النهاية:

| بعد إنجاز | commit المقترح |
|---|---|
| `02-database` | `feat(liturgy): add liturgy content management database models` |
| `03-db-test` | `test(liturgy): cover liturgy content management constraints and relations` |
| `04-api` | `feat(liturgy): implement liturgy content management endpoints` |
| `05-api-test` | `test(liturgy): cover liturgy content management api cases` |
| `06-ui` | `feat(liturgy): implement liturgy content management ui from stitch design` |
| `07-ui-test` | `test(e2e): add liturgy content management user journey` |

**Pull Request**: `feat/liturgy-content-management` → `develop` · Squash Merge · حذف الفرع بعد الدمج · ثم `git pull origin develop`.

**قبل فتح الـ PR** — راجع `../_TEMPLATE/REVIEW-CHECKLIST.md`:
- [ ] لا `console.log` متروك
- [ ] لا `any` في TypeScript
- [ ] لا مفتاح أو كلمة سر داخل الكود
- [ ] كل endpoint موثّق في Swagger
- [ ] اسم الفرع والـ commit يعكسان ما تم فعلاً

**مرجع**: `docs/08-devops/BRANCH_STRATEGY.md` · `docs/08-devops/COMMIT_CONVENTIONS.md` · `docs/12-project-management/DEFINITION_OF_DONE.md`

