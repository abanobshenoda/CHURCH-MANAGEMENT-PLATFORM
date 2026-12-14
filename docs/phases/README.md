# فهرس المراحل

اتكتب في 2026-12-05 · مصدر التقدم: [../PROGRESS.md](../PROGRESS.md) · الفجوات: [../gaps.md](../gaps.md)

## الترتيب وسببه في جملة
| # | المرحلة | سببها في الترتيب |
|---|---|---|
| 01 | `phase-01-foundation` | من غير repo وDB وapps شغالة، كل task بعدها هتشتغل على أساس مش متأكد منه. |
| 02 | `phase-02-auth-roles-committees` | كل مرحلة بعدها بتسأل «مين يعمل إيه»، فاللجان والصلاحيات لازم تبقى كيان قبل الـworkflows. |
| 03 | `phase-03-school-structure` | العضو بيتحط في فصل في مستوى في تيرم، فالمستقبل لازم يتعمل قبل الأعضاء. |
| 04 | `phase-04-members-families` | محتاجة الفصول والمستويات والتيرمات موجودة. |
| 05 | `phase-05-notifications` | **قدّمتها** (كانت متأخرة) لأن `افتقاد` و`الامتحانات` والتبريكات كلهم محتاجين قنوات توصيل شغالة. |
| 06 | `phase-06-attendance` | محتاجة أعضاء وجلسات وأنواع حضور (حصّة/تسبحة/قداس). |
| 07 | `phase-07-follow-up-iftitad` | بتشتغل على الغياب، فلازم الحضور قبلها والتواصل قبلها. |
| 08 | `phase-08-exams-grading-control` | بتستهلك المناهج والتعيين والحضور والتواصل، فمستعلش تتعمل قبلهم. |
| 09 | `phase-09-qualification-promotion` | محسوبة من درجات + حضور + سلوك، فلازم تبقى بعد الامتحانات والحضور. |
| 10 | `phase-10-reports` | بتُلخّص كل اللي قبلها. |
| 11 | `phase-11-public-website` | تقنيًا مستقل (بلا login) وممكن بالتوازي من بعد 01؛ حطيتها هنا لأن جدول القداسات والمحتوى محتاجين الهيكل المدرسي. |
| 12 | `phase-12-media-committee-tools` | محتاجة تخزين من 01 وصلاحيات من 02 بس؛ حطيتها متأخرة عشان تزاحمش المراحل الحرجة. **داخل الـController** (قرار Abanob). |
| 13 | `phase-13-deployment` | دايمًا في الآخر. |
| 14 | `phase-14-deferred-libraries` | Liturgy Presentation + Synaxarion + المكتبات الرقمية — **مؤجلة** بقرار Abanob 2026-12-05، ومش هتتحرك من غير موافقته. |

## الاعتماد بين المراحل
```
01 ─→ 02 ─→ 03 ─→ 04 ─→ 05 ─→ 06 ─→ 07
              │            │      │
              └────────────┴──────┴──→ 08 ─→ 09 ─→ 10
01 ─→ 12 (يحتاج 02 للصلاحيات)   01,03 ─→ 11
كلهم ─→ 13
```

## حالة كل مرحلة
| # | المرحلة | README | sub-phases | tasks | حالة |
|---|---|---|---|---|---|
| 01 | foundation | ✅ [موجود](./phase-01-foundation/README.md) | 5 | **18** ✅ مكتوبة | 🟡 جارية |
| 02 | auth-roles-committees | ✅ [موجود](./phase-02-auth-roles-committees/README.md) | 4 | **16** ✅ مكتوبة | 🟡 مكتوبة — قرارات محتاجة Abanob قبل التنفيذ |
| 03 | school-structure | ✅ [موجود](./phase-03-school-structure/README.md) | 5 | **17** ✅ مكتوبة | 🟡 مكتوبة — 11 قرار محتاج Abanob قبل التنفيذ |
| 04 | members-families | ✅ [موجود](./phase-04-members-families/README.md) | 4 | **14** ✅ مكتوبة | 🟡 مكتوبة — 5 قرارات محتاجة Abanob قبل التنفيذ |
| 05 | notifications | ✅ [موجود](./phase-05-notifications/README.md) | 3 | **12** ✅ مكتوبة | 🟡 مكتوبة — 6 قرارات محتاجة Abanob قبل التنفيذ |
| 06 | attendance | ✅ [موجود](./phase-06-attendance/README.md) | 4 | **12** ✅ مكتوبة | 🟡 مكتوبة — 7 قرارات محتاجة Abanob قبل التنفيذ |
| 07 | follow-up-iftitad | ✅ [موجود](./phase-07-follow-up-iftitad/README.md) | 3 | **9** ✅ مكتوبة | 🟡 مكتوبة — قرارات محتاجة Abanob قبل التنفيذ |
| 08 | exams-grading-control | ⬜ | 13 | 37 مخطط | ⬜ |
| 09 | qualification-promotion | ⬜ | 3 | 10 مخطط | ⬜ **BLOCKED** (G-003) |
| 10 | reports | ⬜ | 3 | 8 مخطط | ⬜ |
| 11 | public-website | ⬜ | 4 | 12 مخطط | ⬜ |
| 12 | media-committee-tools | ⬜ | 6 | 12 مخطط | ⬜ |
| 13 | deployment | ⬜ | 3 | 8 مخطط | ⬜ |
| 14 | deferred-libraries | 🔵 | — | — | 🔵 مؤجلة |

المكتوب فعلًا: **98 task** (18 + 16 + 17 + 14 + 12 + 12 + 9) في 24 sub-phase. الإجمالي المخطط: ~172 task في 13 مرحلة + مرحلة مؤجلة.

## Skeleton المراحل اللي لسه متكتبتش
> العناوين دي معتمدة في الشجرة اللي وافق عليها Abanob. ملف `README.md` وقائمة الـtasks لكل مرحلة بتتكتب **لما المرحلة تبدأ**. (المراحل 01–07 اتكتبوا خلاص.)

- **08** 13 sub-phase = 13 مرحلة دورة التيرم: `sub-01-term-preparation` · `sub-02-servant-assignment` · `sub-03-term-start` · `sub-04-exam-writing` · `sub-05-committee-review` · `sub-06-approval-and-printing` · `sub-07-venue-and-invigilators` · `sub-08-running-exams` · `sub-09-grading-and-entry` · `sub-10-make-up-exams` · `sub-11-results-display` · `sub-12-complaints` · `sub-13-class-term-report`
- **09** `sub-01-rules-engine` (rule set قابل للضبط — **من غير hard-code**) · `sub-02-level-rules` · `sub-03-promotion`
- **10** `sub-01-dashboards` · `sub-02-fixed-reports` · `sub-03-export`
- **11** `sub-01-information-architecture` · `sub-02-core-pages` · `sub-03-content-management` · `sub-04-internationalisation`
- **12** `sub-01-media-storage` · `sub-02-photos-tool` · `sub-03-videos-tool` · `sub-04-writing-tool` · `sub-05-powerpoint-tool` · `sub-06-permissions`
- **13** `sub-01-environment` · `sub-02-ci-cd` · `sub-03-release`

## قالب كل task file
```
# Task NN: <title>
Depends on: <رابط نسبي لملف task سابق، أو "none">
Goal: جملة واحدة.
Steps:
- [ ] 1. Create branch: git checkout -b <phase-NN>/<sub-NN>/<task-NN>-<short-name> from the up-to-date main.
- [ ] 2..N   خطوات مرقمة checkbox، وأي خطوة بتستخدم مخرجات task قبله تربط بملفه بمسار نسبي.
- [ ] N+1    Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] N+2    Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] N+3    Tick this task in docs/PROGRESS.md.
```
