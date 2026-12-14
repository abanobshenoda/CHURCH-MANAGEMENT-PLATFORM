# Relationships Documentation - توثيق العلاقات بالتفصيل

> **المرحلة**: Phase 05 - Database Design
> **التاريخ**: 2026-11-27
> **الحالة**: مسودة للمراجعة
> **الأساس**: DATABASE_SCHEMA.md، ERD.md

---

## 1. Overview - نظرة عامة

هذا المستند يوثق جميع العلاقات بين الكيانات (Models) في قاعدة البيانات مع:
- **Cardinality** (النوع: 1:1، 1:N، N:M)
- **Cascade Rules** (قواعد الحذف المتتالي)
- **Business Logic** (المنطق التجاري)
- **Access Patterns** (أنماط الوصول الشائعة)

---

## 2. Core & Authentication Relationships - علاقات النظام الأساسي والمصادقة

### 2.1 Church ↔ User (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Church 1 ─── N User |
| **Foreign Key** | `User.churchId` → `Church.id` |
| **Cascade Delete** | CASCADE |
| **Required** | Yes (Not Null) |
| **Index** | `idx_users_church_active` |

**Business Logic:**
- كل كنيسة لديها مستخدمين خاصين بها
- عند حذف كنيسة (نادراً)، يحذف جميع مستخدميها
- المستخدم لا يمكن نقله بين كنائس (يتطلب إنشاء مستخدم جديد)

**Access Patterns:**
```sql
-- جميع مستخدمي كنيسة معينة
SELECT * FROM users WHERE church_id = $1 AND is_active = true;

-- مستخدم بالبريد الإلكتروني (Unique lookup)
SELECT * FROM users WHERE email = $1;
```

---

### 2.2 User ↔ Role (N:M via UserRole)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | User N ─── M Role |
| **Junction Table** | `user_roles` |
| **Cascade Delete** | CASCADE (both sides) |
| **Unique Constraint** | `(userId, roleId)` |

**Business Logic:**
- مستخدم واحد يمكن أن يكون له أدوار متعددة
- دور واحد يمكن أن يُعطى لمستخدمين متعددين
- الأدوار النظامية (isSystem=true) لا يمكن حذفها

**Roles Predefined:**
| Role | Description | Permissions |
|------|-------------|-------------|
| SUPER_ADMIN | صلاحيات كاملة على جميع الكنائس | All |
| ADMIN | إدارة كنيسة واحدة | Church-scoped admin |
| CONTROLLER | إدارة الشمامسة/الفصول | Members, Classes, Events, Attendance |
| TEACHER | تعليم فصل محدد | Classes (own), Grades, Attendance |
| DEACON | شماس | View own data, Events |
| STUDENT | طالب/شماس مبتدئ | View own grades, attendance |
| PARENT | ولي أمر | View children data |
| VIEWER | قراءة فقط | Read-only access |

---

### 2.3 Role ↔ Permission (N:M via RolePermission)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Role N ─── M Permission |
| **Junction Table** | `role_permissions` |
| **Cascade Delete** | CASCADE |
| **Unique Constraint** | `(roleId, permissionId)` |

**Permission Format:** `resource:action`
- Examples: `members:create`, `members:read`, `members:update`, `members:delete`, `members:export`
- Resources: `members`, `classes`, `events`, `attendance`, `exams`, `results`, `missing_students`, `users`, `roles`, `settings`, `reports`, `liturgy`, `synaxarion`, `deacons_website`

---

### 2.4 User ↔ Permission (N:M via UserPermissionOverride)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | User N ─── M Permission |
| **Junction Table** | `user_permission_overrides` |
| **Cascade Delete** | CASCADE |
| **Unique Constraint** | `(userId, permissionId)` |
| **Extra Field** | `granted` (boolean) - true = allow، false = deny |

**Business Logic:**
- يتجاوز صلاحيات الدور (Override)
- `granted=true`: إضافة صلاحية غير موجودة في الدور
- `granted=false`: منع صلاحية موجودة في الدور (Explicit Deny)
- Deny له أولوية أعلى من Allow

---

### 2.5 User ↔ RefreshToken (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | User 1 ─── N RefreshToken |
| **Foreign Key** | `RefreshToken.userId` → `User.id` |
| **Cascade Delete** | CASCADE |
| **Unique** | `tokenHash` |

**Business Logic:**
- كل تسجيل دخول يولد Refresh Token جديد
- Rotation: عند الاستخدام، القديم يُلغى (`isRevoked=true`) وجديد يُنشأ
- `rememberMe=true` → expires in 30 days
- `rememberMe=false` → expires in 1 day
- تنظيف دوري للـ tokens المنتهية/الملغية

---

## 3. Members & Families Relationships - علاقات الأعضاء والعائلات

### 3.1 Church ↔ Member (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Church 1 ─── N Member |
| **Foreign Key** | `Member.churchId` → `Church.id` |
| **Cascade Delete** | CASCADE |
| **Indexes** | `idx_members_church_active`, `idx_members_church_national_id`, `idx_members_church_mobile` |

**Business Logic:**
- كل عضو ينتمي للكنيسة واحدة فقط
- `nationalIdHash` unique per church (منع التكرار)
- Soft Delete: `deletedAt` + `isArchived` بدلاً من الحذف الفعلي

---

### 3.2 Member ↔ MemberClass (1:N) & Class ↔ MemberClass (1:N) → N:M

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Member N ─── M Class |
| **Junction Table** | `member_classes` |
| **Cascade Delete** | CASCADE (both sides) |
| **Unique Constraint** | `(memberId, classId)` |
| **Extra Field** | `joinedAt` |

**Business Logic:**
- عضو يمكن أن يكون في فصول متعددة
- فصل يمكن أن يحتوي أعضاء متعددين
- عند نقل عضو: إغلاق السجل القديم (تاريخ) + إنشاء سجل جديد
- تاريخ الانضمام (`joinedAt`) مهم للتقارير

---

### 3.3 Family ↔ FamilyMember (1:N) & Member ↔ FamilyMember (1:1)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Family 1 ─── N FamilyMember ─── 1 Member |
| **Foreign Keys** | `FamilyMember.familyId` → `Family.id` |
| | `FamilyMember.memberId` → `Member.id` (UNIQUE) |
| **Cascade Delete** | CASCADE |
| **Unique** | `memberId` (عضو واحد = عائلة واحدة فقط) |

**Business Logic:**
- عضو واحد ينتمي لعائلة واحدة فقط
- أدوار في العائلة: `FATHER`، `MOTHER`، `SON`، `DAUGHTER`، `OTHER`
- عند إضافة أب: الأبناء يُضافون تلقائياً لنفس العائلة مع نفس العنوان/الهاتف
- `roleInFamily` يحدد الصلاحيات (الأب/الأم يمكنهم رؤية بيانات الأبناء)

---

## 4. Classes Relationships - علاقات الفصول

### 4.1 Church ↔ Class (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Church 1 ─── N Class |
| **Foreign Key** | `Class.churchId` → `Church.id` |
| **Cascade Delete** | CASCADE |

---

### 4.2 User ↔ Class (3 Relations)

| Relation | Type | Foreign Key | Description |
|----------|------|-------------|-------------|
| **Owner** | 1:N | `Class.ownerId` → `User.id` | مسؤول الفصل الرئيسي |
| **Controller** | 1:N | `Class.controllerId` → `User.id` | مراقب/مشرف |
| **Teacher** | N:M | `ClassTeacher` | معلمون متعددون |

**Business Logic:**
- Owner: صلاحيات كاملة على الفصل (تعديل، حذف، نقل أعضاء)
- Controller: صلاحيات إدارة الحضور، الدرجات، التواصل
- Teacher: صلاحيات إدخال درجات، حضور، عرض أعضاء الفصل
- ClassTeacher junction table تدعم معلمين متعددين

---

### 4.3 Exam ↔ ExamClass (1:N) & Class ↔ ExamClass (1:N) → N:M

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Exam N ─── M Class |
| **Junction Table** | `exam_classes` |
| **Cascade Delete** | CASCADE |
| **Unique Constraint** | `(examId, classId)` |

**Business Logic:**
- امتحان واحد يمكن أن يكون لفصول متعددة
- فصل واحد يمكن أن يكون له امتحانات متعددة
- عند إدخال درجات: يتم فلترة الأعضاء بناءً على ExamClass

---

## 5. Events & Attendance Relationships - علاقات الفعاليات والحضور

### 5.1 Church ↔ Event (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Church 1 ─── N Event |
| **Foreign Key** | `Event.churchId` → `Church.id` |
| **Cascade Delete** | CASCADE |
| **Index** | `idx_events_church_startdate` |

---

### 5.2 CalendarType ↔ Event (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | CalendarType 1 ─── N Event |
| **Foreign Key** | `Event.calendarTypeId` → `CalendarType.id` |
| **Cascade Delete** | RESTRICT (لا يمكن حذف نوع مستخدم) |

**Business Logic:**
- Calendar Types: Divine Liturgy، Vespers، Matins، Bible Study، Meeting، Event، Feast، Fast
- كل نوع له لون مميز (Hex color)
- حماية من الحذف إذا كان هناك فعاليات مرتبطة

---

### 5.3 Event ↔ EventOccurrence (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Event 1 ─── N EventOccurrence |
| **Foreign Key** | `EventOccurrence.eventId` → `Event.id` |
| **Cascade Delete** | CASCADE |
| **Unique Constraint** | `(eventId, date)` |

**Business Logic:**
- الفعاليات المتكررة تولد Occurrences تلقائياً
- يمكن إلغاء occurrence محدد (`isCancelled=true`)
- التاريخ الفعلي للفعالية = `EventOccurrence.date`

---

### 5.4 Event ↔ AttendanceSession (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Event 1 ─── N AttendanceSession |
| **Foreign Key** | `AttendanceSession.eventId` → `Event.id` |
| **Cascade Delete** | SET NULL (الجلسة تبقى حتى لو حُذف الحدث) |

**Business Logic:**
- جلسة حضور واحدة لكل occurrence (عادة)
- يمكن إنشاء جلسات يدوية بدون حدث مرتبط
- `isKioskMode` = وضع المسح الذاتي (QR/Kiosk)

---

### 5.5 AttendanceSession ↔ AttendanceRecord (1:N) & Member ↔ AttendanceRecord (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | AttendanceSession 1 ─── N AttendanceRecord ─── N Member |
| **Foreign Keys** | `AttendanceRecord.sessionId` → `AttendanceSession.id` |
| | `AttendanceRecord.memberId` → `Member.id` |
| **Cascade Delete** | CASCADE (Session → Records) |
| **Unique Constraint** | `(sessionId, memberId)` |
| **Indexes** | `idx_attendance_records_member_status`, `idx_attendance_records_session` |

**Business Logic:**
- سجل حضور واحد لكل عضو في كل جلسة
- الحالات: `PRESENT`، `ABSENT`، `EXCUSED`، `LATE`
- `markedBy` = null يعني مسح ذاتي (Kiosk/QR)
- `markedAt` يسجل وقت التسجيل الفعلي

---

## 6. Academic & Exams Relationships - علاقات السنوات الدراسية والامتحانات

### 6.1 Church ↔ AcademicYear (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Church 1 ─── N AcademicYear |
| **Foreign Key** | `AcademicYear.churchId` → `Church.id` |
| **Cascade Delete** | CASCADE |
| **Business Rule** | سنة واحدة فقط `isCurrent=true` لكل كنيسة |

---

### 6.2 AcademicYear ↔ AcademicPeriod (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | AcademicYear 1 ─── N AcademicPeriod |
| **Foreign Key** | `AcademicPeriod.academicYearId` → `AcademicYear.id` |
| **Cascade Delete** | CASCADE |
| **Order** | `displayOrder` يحدد التسلسل |
| **Business Rule** | الفترات لا تتداخل في التواريخ ضمن نفس السنة |

**Period Types:** `STUDY`، `REVIEW`، `EXAMS`، `BREAK`، `ORIENTATION`

---

### 6.3 AcademicYear ↔ Exam (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | AcademicYear 1 ─── N Exam |
| **Foreign Key** | `Exam.academicYearId` → `AcademicYear.id` |
| **Cascade Delete** | CASCADE |

---

### 6.4 Subject ↔ Exam (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Subject 1 ─── N Exam |
| **Foreign Key** | `Exam.subjectId` → `Subject.id` |
| **Cascade Delete** | RESTRICT (لا يمكن حذف مادة فيها امتحانات) |

---

### 6.5 Exam ↔ Grade (1:N) & Member ↔ Grade (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Exam 1 ─── N Grade ─── N Member |
| **Foreign Keys** | `Grade.examId` → `Exam.id` |
| | `Grade.memberId` → `Member.id` |
| **Cascade Delete** | CASCADE (Exam → Grades) |
| **Unique Constraint** | `(examId, memberId)` - درجة واحدة لكل عضو في كل امتحان |
| **Indexes** | `idx_grades_member`, `idx_grades_exam_member` |

**Business Logic:**
- درجة واحدة فقط لكل عضو في كل امتحان
- `score` بين `minScore` و `maxScore` للامتحان
- `gradedBy` يسجل من أدخل الدرجة
- تعديل الدرجة ينشئ `CorrectionRequest` إذا كان بعد النشر

---

### 6.6 Exam ↔ CorrectionRequest (1:N) & Member ↔ CorrectionRequest (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Exam 1 ─── N CorrectionRequest ─── N Member |
| **Foreign Keys** | `CorrectionRequest.examId` → `Exam.id` |
| | `CorrectionRequest.memberId` → `Member.id` |
| **Cascade Delete** | CASCADE |
| **Status Flow** | `PENDING` → `APPROVED` / `REJECTED` |

**Business Logic:**
- طلب تعديل درجة بعد النشر
- `oldScore` = الدرجة الحالية، `newScore` = المطلوبة
- `reviewedBy` = من راجع الطلب (Controller/Admin)
- عند الموافقة: تحديث `Grade.score` + تسجيل في ActivityLog

---

## 7. Missing Students Relationships - علاقات الطلاب المتغيبين

### 7.1 Church ↔ MissingTask (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Church 1 ─── N MissingTask |
| **Foreign Key** | `MissingTask.churchId` → `Church.id` |
| **Cascade Delete** | CASCADE |

---

### 7.2 MissingTask ↔ MissingAssignee (1:N) & User ↔ MissingAssignee (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | MissingTask 1 ─── N MissingAssignee ─── N User |
| **Foreign Keys** | `MissingAssignee.missingTaskId` → `MissingTask.id` |
| | `MissingAssignee.userId` → `User.id` |
| **Cascade Delete** | CASCADE |
| **Unique Constraint** | `(missingTaskId, userId)` |
| **Extra Fields** | `isCompleted`، `completedAt` |

**Business Logic (Multi-User Assignment):**
- مهمة واحدة يمكن تعيينها لمستخدمين متعددين
- كل مستخدم يعمل بشكل مستقل (`isCompleted` لكل مستخدم)
- المهمة تعتبر `COMPLETED` فقط عند إكمال جميع المعينين
- `MISSING_MULTI_USER.md` يشرح المنطق بالتفصيل

---

### 7.3 MissingTask ↔ MissingTaskMember (1:N) & Member ↔ MissingTaskMember (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | MissingTask 1 ─── N MissingTaskMember ─── N Member |
| **Foreign Keys** | `MissingTaskMember.missingTaskId` → `MissingTask.id` |
| | `MissingTaskMember.memberId` → `Member.id` |
| **Cascade Delete** | CASCADE |
| **Unique Constraint** | `(missingTaskId, memberId)` |

**Business Logic:**
- مهمة غياب واحدة يمكن أن تشمل أعضاء متعددين
- عضو واحد يمكن أن يكون في مهام غياب متعددة
- حالة المهمة (`status`) تنطبق على جميع الأعضاء المذكورين

---

## 8. Liturgy Relationships - علاقات الليتورجيا

### 8.1 Church ↔ LiturgyContent (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Church 1 ─── N LiturgyContent |
| **Foreign Key** | `LiturgyContent.churchId` → `Church.id` |
| **Cascade Delete** | CASCADE |
| **Indexes** | `(churchId, contentType, season)`, `(copticMonth, copticDay)` |

**Business Logic:**
- المحتوى الليتورجي خاص بكل كنيسة (قد يختلف في النصوص/الألحان)
- `contentType` يحدد نوع المحتوى: PRAYER، READING، HYMN، SYNTAXARION، SERMON، إلخ
- `copticMonth` + `copticDay` للربط بالتقويم القبطي
- يدعم 3 لغات: قبطي، عربي، إنجليزي

---

## 9. Synaxarion Relationships - علاقات السينكسار

### 9.1 Church ↔ Feast/Fast/SaintProfile (1:N each)

| العلاقة | النوع |
|----------|-------|
| Church ↔ Feast | 1:N |
| Church ↔ Fast | 1:N |
| Church ↔ SaintProfile | 1:N |

**Common Fields:**
- `copticMonth` (1-13)، `copticDay` (1-30) - للتقويم القبطي
- `createdAt` للترتيب

**Feast Specific:**
- `feastType`: LORD_MAJOR، LORD_MINOR، ST_MARY، MARTYR، APOSTLE، GENERAL
- `readings`، `hymns` نصوص الليتورجيا الخاصة بالعيد

**Fast Specific:**
- `fastType`: GREAT_LENT، FAST_HOLY_APOSTLES، FAST_ST_MARY، FAST_NATIVITY، NINEVEH_FAST، WEDNESDAY_FRIDAY، SPECIAL
- `startMonth`/`startDay`، `endMonth`/`endDay` للتقويم القبطي
- `rules` قواعد الصوم (انقطاعي، نباتي، سمك، إلخ)

**SaintProfile Specific:**
- `title`: القديس، الشهيد، البابا، المعترف، إلخ
- `biography` السيرة، `miracles` المعجزات

---

## 10. Deacons Website Relationships - علاقات موقع الشمامسة

### 10.1 Church ↔ Page/News (1:N each)

| العلاقة | النوع | Unique Constraint |
|----------|-------|-------------------|
| Church ↔ Page | 1:N | `(churchId, slug)` |
| Church ↔ News | 1:N | - |

**Business Logic:**
- Pages: محتوى ثابت (من نحن، الخدمات، الجدول، إلخ) - `slug` للـ URL
- News: أخبار/إعلانات - `publishedAt` للتاريخ، `isPublished` للنشر
- كلاهما يدعم محتوى غني (Rich Text)

---

## 11. Shared Module Relationships - علاقات الوحدات المشتركة

### 11.1 Church ↔ Notification (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Church 1 ─── N Notification |
| **Foreign Key** | `Notification.churchId` → `Church.id` |
| **Cascade Delete** | CASCADE |
| **Index** | `(churchId, userId, status)` |

**Business Logic:**
- `userId` = null يعني إشعار عام (Broadcast)
- `type`: IN_APP، EMAIL، WHATSAPP، PUSH
- `status`: PENDING، SENT، FAILED، READ
- `payload` JSON للبيانات الإضافية (links، action buttons، إلخ)

---

### 11.2 Church ↔ ActivityLog (1:N) & User ↔ ActivityLog (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Church 1 ─── N ActivityLog ─── N User |
| **Foreign Keys** | `ActivityLog.churchId` → `Church.id` |
| | `ActivityLog.userId` → `User.id` (SET NULL on delete) |
| **Cascade Delete** | CASCADE (Church)، SET NULL (User) |
| **Indexes** | `(churchId, createdAt)`، `(userId, createdAt)`، `(resourceType, resourceId)` |

**Business Logic:**
- تسجيل جميع العمليات الحساسة
- `action`: CREATE، UPDATE، DELETE، LOGIN، EXPORT، IMPORT، BULK_ACTION، إلخ
- `resourceType`: Member، Class، Event، Exam، Grade، إلخ
- `oldData`/`newData` JSON للـ diff
- لا يحذف أبداً (Append-only) - للتدقيق والامتثال

---

### 11.3 Church ↔ Setting (1:N)

| الخاصية | القيمة |
|----------|--------|
| **Cardinality** | Church 1 ─── N Setting |
| **Foreign Key** | `Setting.churchId` → `Church.id` |
| **Cascade Delete** | CASCADE |
| **Unique Constraint** | `(churchId, key)` |

**Setting Groups:**
- `GENERAL`: اسم الكنيسة، العنوان، معلومات التواصل
- `ACADEMIC`: إعدادات السنة الدراسية، مقياس الدرجات، حد النجاح
- `NOTIFICATION`: إعدادات الإيميل، واتساب، Push
- `APPEARANCE`: الثيم، الألوان، الشعار، الثيم الليتورجي

---

## 12. Relationship Matrix Summary - مصفوفة العلاقات المختصرة

| من الجدول | إلى الجدول | النوع | Cascade | Unique Together |
|------------|------------|-------|---------|-----------------|
| Church | User | 1:N | CASCADE | - |
| Church | Member | 1:N | CASCADE | - |
| Church | Class | 1:N | CASCADE | - |
| Church | Event | 1:N | CASCADE | - |
| Church | AcademicYear | 1:N | CASCADE | - |
| Church | Exam | 1:N | CASCADE | - |
| Church | MissingTask | 1:N | CASCADE | - |
| Church | LiturgyContent | 1:N | CASCADE | - |
| Church | Feast | 1:N | CASCADE | - |
| Church | Fast | 1:N | CASCADE | - |
| Church | SaintProfile | 1:N | CASCADE | - |
| Church | Page | 1:N | CASCADE | (churchId, slug) |
| Church | News | 1:N | CASCADE | - |
| Church | Notification | 1:N | CASCADE | - |
| Church | ActivityLog | 1:N | CASCADE | - |
| Church | Setting | 1:N | CASCADE | (churchId, key) |
| User | UserRole | 1:N | CASCADE | (userId, roleId) |
| Role | UserRole | 1:N | CASCADE | (userId, roleId) |
| Role | RolePermission | 1:N | CASCADE | (roleId, permissionId) |
| Permission | RolePermission | 1:N | CASCADE | (roleId, permissionId) |
| User | UserPermissionOverride | 1:N | CASCADE | (userId, permissionId) |
| Permission | UserPermissionOverride | 1:N | CASCADE | (userId, permissionId) |
| User | RefreshToken | 1:N | CASCADE | tokenHash |
| Member | MemberClass | 1:N | CASCADE | (memberId, classId) |
| Class | MemberClass | 1:N | CASCADE | (memberId, classId) |
| Family | FamilyMember | 1:N | CASCADE | - |
| Member | FamilyMember | 1:1 | CASCADE | memberId |
| User | Class (Owner) | 1:N | SET NULL | - |
| User | Class (Controller) | 1:N | SET NULL | - |
| Class | ClassTeacher | 1:N | CASCADE | - |
| User | ClassTeacher | 1:N | CASCADE | (classId, userId) |
| CalendarType | Event | 1:N | RESTRICT | - |
| Event | EventOccurrence | 1:N | CASCADE | (eventId, date) |
| Event | AttendanceSession | 1:N | SET NULL | - |
| AttendanceSession | AttendanceRecord | 1:N | CASCADE | - |
| Member | AttendanceRecord | 1:N | CASCADE | (sessionId, memberId) |
| AcademicYear | AcademicPeriod | 1:N | CASCADE | - |
| AcademicYear | Exam | 1:N | CASCADE | - |
| Subject | Exam | 1:N | RESTRICT | - |
| Exam | ExamClass | 1:N | CASCADE | - |
| Class | ExamClass | 1:N | CASCADE | (examId, classId) |
| Exam | Grade | 1:N | CASCADE | - |
| Member | Grade | 1:N | CASCADE | (examId, memberId) |
| Exam | CorrectionRequest | 1:N | CASCADE | - |
| Member | CorrectionRequest | 1:N | CASCADE | - |
| MissingTask | MissingAssignee | 1:N | CASCADE | (missingTaskId, userId) |
| User | MissingAssignee | 1:N | CASCADE | (missingTaskId, userId) |
| MissingTask | MissingTaskMember | 1:N | CASCADE | (missingTaskId, memberId) |
| Member | MissingTaskMember | 1:N | CASCADE | (missingTaskId, memberId) |

---

## 13. Critical Business Rules by Relationship - قواعد العمل الحرجة لكل علاقة

### 13.1 Member-Class (Enrollment Rules)
- عضو لا يمكن أن يكون في نفس الفصل مرتين
- نقل عضو: إنشاء سجل جديد + تواريخ، لا تعديل السجل القديم
- فصل محذوف (archived) لا يقبل أعضاء جدد

### 13.2 Family-Member (Hierarchy Rules)
- عضو واحد = عائلة واحدة فقط (unique memberId)
- أب واحد كحد أقصى، أم واحدة كحد أقصى لكل عائلة
- الأبناء يرثون عنوان/هاتف الأب عند إضافتهم

### 13.3 Exam-Grade (Grading Rules)
- درجة واحدة لكل (Exam + Member)
- الدرجة بين minScore و maxScore للامتحان
- تعديل بعد النشر → CorrectionRequest مطلوب

### 13.4 Attendance (Uniqueness Rules)
- سجل واحد لكل (Session + Member)
- Kiosk/QR self-scan → `markedBy` = null
- جلسة مغلقة (`isOpen=false`) لا تقبل سجلات جديدة

### 13.5 MissingTask-Assignee (Multi-user Completion)
- مهمة واحدة → مستخدمين متعددين
- كل مستخدم يكمل بشكل مستقل
- المهمة = COMPLETED فقط عند إكمال الجميع

---

## 14. Query Patterns - أنماط الاستعلامات الشائعة

### 14.1 Member with Relations
```sql
-- عضو مع فصوله وعائلته
SELECT m.*, 
  json_agg(DISTINCT jsonb_build_object('class', c.*, 'joinedAt', mc.joinedAt)) as classes,
  json_agg(DISTINCT jsonb_build_object('family', f.*, 'role', fm.roleInFamily)) as family
FROM members m
LEFT JOIN member_classes mc ON m.id = mc.member_id
LEFT JOIN classes c ON mc.class_id = c.id
LEFT JOIN family_members fm ON m.id = fm.member_id
LEFT JOIN families f ON fm.family_id = f.id
WHERE m.church_id = $1 AND m.id = $2
GROUP BY m.id;
```

### 14.2 Attendance Report
```sql
-- تقرير حضور لجلسة مع بيانات الأعضاء
SELECT ar.*, m.first_name, m.second_name, m.third_name, m.fourth_name, m.mobile, m.image_url
FROM attendance_records ar
JOIN members m ON ar.member_id = m.id
WHERE ar.session_id = $1 AND m.church_id = $2
ORDER BY m.first_name, m.second_name;
```

### 14.3 Exam Results with Grades
```sql
-- نتائج امتحان مع درجات الأعضاء
SELECT e.*, g.score, m.first_name, m.second_name, m.third_name, m.fourth_name
FROM exams e
LEFT JOIN grades g ON e.id = g.exam_id
LEFT JOIN members m ON g.member_id = m.id
WHERE e.church_id = $1 AND e.academic_year_id = $2
ORDER BY e.exam_date, m.first_name;
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 05 - Database Design*