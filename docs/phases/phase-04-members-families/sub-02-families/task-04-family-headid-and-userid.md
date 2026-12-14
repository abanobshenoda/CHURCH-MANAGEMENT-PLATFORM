# Task 04: `Family.headId` و`FamilyMember.userId` للأب/الأم
Depends on: [../sub-01-member-model/task-01-member-userid-decision.md](../sub-01-member-model/task-01-member-userid-decision.md)
Goal: `Family` ليه `headId`، و`FamilyMember` للأب/الأم ليه `userId` — عشان vinculo مع `User` للصلاحية.

## الحقيقة المثبّتة الآن
| الموديل | الواقع |
|---|---|
| `Family` | فيه `headId` بس **مفيش علاقة `@relation`** على `Member` — مجرد `String` |
| `FamilyMember` | `memberId @unique`، `roleInFamily` — **مفيش `userId`** |

## Steps
- [ ] 1. Create branch: `git checkout -b phase-04/sub-02/task-04-family-headid-and-userid` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: هل `headId` يبقى `Member` واحد (الأب/الأم) ولا ممكن `User`؟ (التوصية: `Member`، والربط بـ`User` عبر `Member.userId` اللي هيتحدد في `task-01`.)
- [ ] 3. أضف `userId?` على `FamilyMember` للأدوار `FATHER` / `MOTHER` فقط — **اسأله**: هل `userId` يبقى إجباري للأب/الأم؟ (التوصية: نعم، لأن `Parent` role محتاجه.)
- [ ] 3. أصلح `Family.headId`: أضف `@relation("FamilyHead", fields: [headId], references: [id])` على `Member`.
- [ ] 4. اعمل الـmigration: `bun run db:migrate --name fix_family_relations`.
- [ ] 5. **متحذفش** بيانات عائلات حالية — **اسأله** لو فيه عائلات في قاعدة التطوير، كيف نربطها بـ`User`؟
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
