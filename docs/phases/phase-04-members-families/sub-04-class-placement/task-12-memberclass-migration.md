# Task 12: `MemberClass` migration — إضافة `academicYearId`, `termId`, `endsAt`
Depends on: [../../phase-03-school-structure/sub-05-terms-and-timeline/task-15-term-model-and-exam-term-fk.md](../../phase-03-school-structure/sub-05-terms-and-timeline/task-15-term-model-and-exam-term-fk.md)
Goal: `MemberClass` يقبل التيرم والسنة الدراسية وتاريخ الخروج — بدل `@@unique([memberId, classId])` فقط.

## الحقيقة المثبّتة الآن (G-024 / C-24)
| الموديل | الواقع | الناقص |
|---|---|---|
| `MemberClass` | `memberId`, `classId`, `joinedAt`، `@@unique([memberId, classId])` | `academicYearId`, `termId`, `endsAt?` |
| `BR-CLS-02` | «طالب في فصل واحد في نفس السنة» | غير قابلة للتطبيق من غير `academicYearId` |

## Steps
- [ ] 1. Create branch: `git checkout -b phase-04/sub-04/task-12-memberclass-migration` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: البيانات الحالية في `member_classes` (لو فيها) — كيف نملأ `academicYearId` و`termId`؟ (التوصية: نسأل عن السنة الحالية، ونربط كلها بها، و`endsAt = null`.)
- [ ] 3. **اسأله**: `@@unique([memberId, classId, academicYearId, termId])`؟ أم الطالب يقدر يكون في نفس الفصل في تيرمين مختلفين؟ (التوصية: نعم — تيرم مختلف = عضوية جديدة.)
- [ ] 4. اعمل الـmigration: `bun run db:migrate --name add_term_academicyear_to_memberclass` — لو فيه بيانات، **اسأله** قبل أي تحويل.
- [ ] 5. حدّث `MemberClassService` عشان كل عملية `create`/`transfer` تشترط `academicYearId` + `termId`.
- [ ] 6. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 7. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 8. Tick this task in docs/PROGRESS.md.
