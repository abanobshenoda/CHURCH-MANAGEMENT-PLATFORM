# G-002: Model Gap Analysis - مقارنة نماذج الكود مقابل التوثيق

**التاريخ**: 2026-12-14  
**المصدر**: `prisma/models/*.prisma` (39 نموذج) مقابل `DATABASE_SCHEMA.md` (39 نموذج) مقابل `DATABASE_OVERVIEW.md` §3.2 (59 نموذج)

---

## ملخص الأرقام

| المصدر | عدد النماذج |
|----------|-------------|
| **الكود الفعلي** (`prisma/models/`) | **39** |
| **DATABASE_SCHEMA.md** | **39** ✅ متطابق 100% |
| **DATABASE_OVERVIEW.md §3.2** | **59** (20 زائد عن الكود/Schema) |

---

## جدول الفجوات التفصيلي

| # | اسم الموديل | في الكود؟ | في DATABASE_SCHEMA.md؟ | في DATABASE_OVERVIEW.md §3.2؟ | المرحلة المطلوبة | ملاحظات |
|---|-------------|-----------|------------------------|-------------------------------|------------------|---------|
| 1 | AcademicPeriod | ✅ | ✅ | ✅ | — | |
| 2 | AcademicYear | ✅ | ✅ | ✅ | — | |
| 3 | ActivityLog | ✅ | ✅ | ✅ | — | |
| 4 | AttendanceRecord | ✅ | ✅ | ✅ | — | |
| 5 | AttendanceSession | ✅ | ✅ | ✅ | — | |
| 6 | AttendanceDevice | ❌ | ❌ | ✅ | phase-?? | مذكور في overview فقط |
| 7 | CalendarType | ✅ | ✅ | ✅ | — | |
| 8 | Church | ✅ | ✅ | ✅ | — | |
| 9 | Class | ✅ | ✅ | ✅ | — | |
| 10 | ClassTeacher | ✅ | ✅ | ✅ | — | |
| 11 | ClassUser | ❌ | ❌ | ✅ | phase-?? | مذكور في overview كـ "ClassUser" |
| 12 | Commemoration | ❌ | ❌ | ✅ | **مؤجلة** | Synaxarion - قرار Abanob |
| 13 | CopticDayMapping | ❌ | ❌ | ✅ | **مؤجلة** | Synaxarion - قرار Abanob |
| 14 | CorrectionRequest | ✅ | ✅ | ✅ | — | |
| 15 | Event | ✅ | ✅ | ✅ | — | |
| 16 | EventCalendarType | ❌ | ❌ | ✅ | phase-?? | مذكور في overview فقط |
| 17 | EventOccurrence | ✅ | ✅ | ✅ | — | |
| 18 | EventResident | ❌ | ❌ | ✅ | phase-?? | مذكور في overview فقط |
| 19 | Exam | ✅ | ✅ | ✅ | — | |
| 20 | ExamClass | ✅ | ✅ | ✅ | — | |
| 21 | ExportJob | ❌ | ❌ | ✅ | phase-?? | Import/Export - phase-?? |
| 22 | Family | ✅ | ✅ | ✅ | — | |
| 23 | FamilyMember | ✅ | ✅ | ❌ | — | **في الكود وSchema فقط** - ناقص في OVERVIEW |
| 24 | Fast | ✅ | ✅ | ✅ | — | |
| 25 | Feast | ✅ | ✅ | ✅ | — | |
| 26 | Grade | ✅ | ✅ | ✅ | — | |
| 27 | ImportJob | ❌ | ❌ | ✅ | phase-?? | Import/Export - phase-?? |
| 28 | LiturgicalSeason | ✅ | ✅ | ❌ | — | **في الكود وSchema فقط** - ناقص في OVERVIEW |
| 29 | LiturgyContent | ✅ | ✅ | ✅ | — | |
| 30 | LiturgyMedia | ❌ | ❌ | ✅ | **مؤجلة** | Liturgy - قرار Abanob |
| 31 | LiturgyPresentation | ❌ | ❌ | ✅ | **مؤجلة** | Liturgy - قرار Abanob |
| 32 | MediaFile | ❌ | ❌ | ✅ | **phase-12** | مطلوب لأدوات اللجان الإعلامية |
| 33 | Member | ✅ | ✅ | ✅ | — | |
| 34 | MemberClass | ✅ | ✅ | ✅ | — | |
| 35 | MemberFamily | ❌ | ❌ | ✅ | phase-?? | مذكور كـ "MemberFamily" في overview |
| 36 | MissingAssignee | ✅ | ✅ | ✅ | — | |
| 37 | MissingTask | ✅ | ✅ | ✅ | — | |
| 38 | MissingTaskAction | ❌ | ❌ | ✅ | phase-?? | Missing Students - phase-?? |
| 39 | MissingTaskMember | ✅ | ✅ | ✅ | — | |
| 40 | News | ✅ | ✅ | ✅ | — | |
| 41 | Notification | ✅ | ✅ | ✅ | — | |
| 42 | NotificationPreference | ❌ | ❌ | ✅ | **phase-05** | Notifications |
| 43 | NotificationTemplate | ❌ | ❌ | ✅ | **phase-05** | Notifications |
| 44 | Page | ✅ | ✅ | ✅ | — | |
| 45 | Permission | ✅ | ✅ | ✅ | — | |
| 46 | RefreshToken | ✅ | ✅ | ✅ | — | |
| 47 | Report | ❌ | ❌ | ✅ | **phase-10** | Reports |
| 48 | ResultSettings | ❌ | ❌ | ✅ | **phase-09** | Exams/Results |
| 49 | Role | ✅ | ✅ | ✅ | — | |
| 50 | RolePermission | ✅ | ✅ | ❌ | — | **في الكود وSchema فقط** - ناقص في OVERVIEW |
| 51 | SaintProfile | ✅ | ✅ | ✅ | — | |
| 52 | ScheduledReport | ❌ | ❌ | ✅ | **phase-10** | Reports |
| 53 | Setting | ✅ | ✅ | ✅ | — | |
| 54 | Subject | ✅ | ✅ | ✅ | — | |
| 55 | User | ✅ | ✅ | ✅ | — | |
| 56 | UserPermissionOverride | ✅ | ✅ | ✅ | — | |
| 57 | UserRole | ✅ | ✅ | ✅ | — | |

---

## تحليل الفجوات

### ✅ نماذج متطابقة تماماً (36 نموذج)
الكود و `DATABASE_SCHEMA.md` متطابقان 100% (39 نموذج)، و 36 منهم موثقين في `DATABASE_OVERVIEW.md`.

### ⚠️ نماذج في الكود + Schema فقط (3 نماذج) — **تحتاج توثيق في OVERVIEW**
| الموديل | الفئة | الإجراء |
|----------|-------|---------|
| `FamilyMember` | Members | أضف إلى `DATABASE_OVERVIEW.md` §3.2 |
| `LiturgicalSeason` | Liturgy | أضف إلى `DATABASE_OVERVIEW.md` §3.2 |
| `RolePermission` | Core/Auth | أضف إلى `DATABASE_OVERVIEW.md` §3.2 |

### ❌ نماذج في OVERVIEW فقط (20 نموذج) — **ناقصة في الكود + Schema**

#### مجمعة حسب المرحلة المستقبلية:

| المرحلة | النماذج الناقصة | العدد |
|----------|-----------------|-------|
| **phase-05** (Notifications) | `NotificationTemplate`, `NotificationPreference` | 2 |
| **phase-09** (Exams/Results) | `ResultSettings` | 1 |
| **phase-10** (Reports) | `Report`, `ScheduledReport` | 2 |
| **phase-12** (Media) | `MediaFile` | 1 |
| **مؤجلة** (قرار Abanob) | `Commemoration`, `CopticDayMapping`, `LiturgyMedia`, `LiturgyPresentation` | 4 |
| **غير محددة** (Controller modules) | `AttendanceDevice`, `ClassUser`, `EventCalendarType`, `EventResident`, `ExportJob`, `ImportJob`, `MemberFamily`, `MissingTaskAction` | 8 |

**إجمالي ناقصة في الكود + Schema: 20 نموذج**

---

## نماذج متطابقة في الكود و Schema لكن بأسماء مختلفة في OVERVIEW.md

| اسم الكود/Schema | اسم OVERVIEW | ملاحظات |
|------------------|--------------|---------|
| `FamilyMember` | `MemberFamily` | نفس المفهوم، اسم مختلف في overview |
| `ClassTeacher` | `ClassUser` | `ClassUser` في overview يبدو أوسع |

---

## التوصيات

1. **فوراً**: أضف النماذج الثلاثة الناقصة في `DATABASE_OVERVIEW.md` (`FamilyMember`, `LiturgicalSeason`, `RolePermission`)
2. **Phase-05**: أضف `NotificationTemplate`, `NotificationPreference` للكود و Schema
3. **Phase-09**: أضف `ResultSettings` للكود و Schema
4. **Phase-10**: أضف `Report`, `ScheduledReport` للكود و Schema
5. **Phase-12**: أضف `MediaFile` للكود و Schema (مطلوب للـ phase-12)
6. **مؤجل**: نماذج Liturgy/Synaxarion بانتظار قرار Abanob
7. **مراجعة**: النماذج الـ 8 المتبقية في Controller modules - تحتاج قرار متى تُضاف

---

## تحديث DATABASE_OVERVIEW.md

> **ملاحظة**: العدد الحقيقي للنماذج المطبقة حالياً = **39** (وليس 56 ولا ~60).
> الـ 20 نموذج المتبقية سيتم إضافتها تدريجياً حسب مراحلها.
