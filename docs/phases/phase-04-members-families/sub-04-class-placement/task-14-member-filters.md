# Task 14: فلترة الأعضاء (16+ معيار + Search)
Depends on: [./task-13-member-class-placement.md](./task-13-member-class-placement.md)
Goal: Members List مع فلترة وبحث كما في `MEMBER_FILTERS.md` — 16+ معيار.

## الحقيقة المثبّتة الآن
`MEMBER_FILTERS.md` عندك الفلاتر دي (مختصر):
| الفلتر | النوع |
|---|---|
| الاسم (4 أسماء) | Text Search |
| الرقم القومي | Exact / Contains |
| المدينة / المنطقة | Select |
| المستوى التعليمي | Select (من `BR-MEM-09`) |
| الفصل | Select (من `MemberClass`) |
| النوع | Select (MALE/FEMALE) |
| الحالة الاجتماعية | Select |
| رتبة الشماس | Select (DeaconRank) |
| درجة السلوك | Range (Min/Max) |
| تاريخ الميلاد | Date Range |
| الحالة (نشط/مؤرشف) | Boolean |
| له حساب User | Boolean (G-018) |
| في عائلة / مش في عائلة | Boolean |
| أب اعتراف | Select |
| شماس / مش شماس | Boolean |
| **Search شامل** | Text على كل الحقول |

## Steps
- [ ] 1. Create branch: `git checkout -b phase-04/sub-04/task-14-member-filters` from the up-to-date main.
- [ ] 2. راجع `MEMBER_FILTERS.md` بالحرف وعمم الفلاتر على كل حقول `Member` + `MemberClass` + `FamilyMember`.
- [ ] 3. نفّذ `MembersFilterService` يبني `WHERE` clause ديناميكي من كائن الفلاتر — **متعملش** فلتر ثابت في الكود.
- [ ] 4. ابنِ UI في `apps/controller`: Filter Sidebar/Bar + Search Input + Active Filters Chips + Clear All.
- [ ] 5. **اسأل Abanob**: هل الفلترة بـServer-side (DB) فقط، أم Client-side للكميات الصغيرة؟ (التوصية: Server-side دايمًا، مع debounce على الـSearch).
- [ ] 6. اختبر: فلترين أو تلاتة مع بعض (مثلاً: مدينة + فصل + سلوك ≥ 80) + Search نصي — وتأكد إن الـSQL مش بيبقى ثقيل (Indexing Strategy في `docs/02-database/INDEXING_STRATEGY.md` مطلوب).
- [ ] 7. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 8. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 9. Tick this task in docs/PROGRESS.md.
