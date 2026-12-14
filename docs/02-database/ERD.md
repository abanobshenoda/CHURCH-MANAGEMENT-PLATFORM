# Entity Relationship Diagram (ERD) - مخطط علاقات الكيانات

> **المرحلة**: Phase 05 - Database Design
> **التاريخ**: 2026-11-27
> **الحالة**: مسودة للمراجعة
> **الأساس**: DATABASE_SCHEMA.md

---

## 1. Complete ERD - المخطط الشامل (Mermaid)

```mermaid
erDiagram
    %% ============================================================
    %% CORE & AUTHENTICATION
    %% ============================================================
    CHURCH ||--o{ USER : "has"
    CHURCH ||--o{ MEMBER : "has"
    CHURCH ||--o{ CLASS : "has"
    CHURCH ||--o{ EVENT : "has"
    CHURCH ||--o{ ACADEMIC_YEAR : "has"
    CHURCH ||--o{ EXAM : "has"
    CHURCH ||--o{ MISSING_TASK : "has"
    CHURCH ||--o{ LITURGY_CONTENT : "has"
    CHURCH ||--o{ FEAST : "has"
    CHURCH ||--o{ FAST : "has"
    CHURCH ||--o{ SAINT_PROFILE : "has"
    CHURCH ||--o{ PAGE : "has"
    CHURCH ||--o{ NEWS : "has"
    CHURCH ||--o{ NOTIFICATION : "has"
    CHURCH ||--o{ ACTIVITY_LOG : "has"
    CHURCH ||--o{ SETTING : "has"

    USER ||--o{ USER_ROLE : "has"
    ROLE ||--o{ USER_ROLE : "assigned to"
    ROLE ||--o{ ROLE_PERMISSION : "has"
    PERMISSION ||--o{ ROLE_PERMISSION : "in"
    USER ||--o{ USER_PERMISSION_OVERRIDE : "has"
    PERMISSION ||--o{ USER_PERMISSION_OVERRIDE : "in"
    USER ||--o{ REFRESH_TOKEN : "has"

    %% User to other entities (via foreign keys)
    USER ||--o{ CLASS : "owns"
    USER ||--o{ CLASS : "teaches"
    USER ||--o{ CLASS : "controls"
    USER ||--o{ MISSING_ASSIGNEE : "assigned"
    USER ||--o{ ACTIVITY_LOG : "performed"

    %% ============================================================
    %% MEMBERS & FAMILIES
    %% ============================================================
    MEMBER ||--o{ MEMBER_CLASS : "enrolled in"
    CLASS ||--o{ MEMBER_CLASS : "has"
    
    FAMILY ||--o{ FAMILY_MEMBER : "has"
    MEMBER ||--o| FAMILY_MEMBER : "belongs to"
    
    MEMBER ||--o{ ATTENDANCE_RECORD : "has"
    ATTENDANCE_SESSION ||--o{ ATTENDANCE_RECORD : "contains"
    
    MEMBER ||--o{ GRADE : "received"
    EXAM ||--o{ GRADE : "has"
    
    MEMBER ||--o{ MISSING_TASK_MEMBER : "has"
    MISSING_TASK ||--o{ MISSING_TASK_MEMBER : "for"
    
    MEMBER ||--o{ CORRECTION_REQUEST : "requested for"
    EXAM ||--o{ CORRECTION_REQUEST : "has"

    %% ============================================================
    %% CLASSES
    %% ============================================================
    CLASS ||--o{ CLASS_TEACHER : "taught by"
    USER ||--o{ CLASS_TEACHER : "teaches"
    
    EXAM ||--o{ EXAM_CLASS : "for"
    CLASS ||--o{ EXAM_CLASS : "in"

    %% ============================================================
    %% EVENTS & ATTENDANCE
    %% ============================================================
    CALENDAR_TYPE ||--o{ EVENT : "categorizes"
    EVENT ||--o{ EVENT_OCCURRENCE : "generates"
    EVENT ||--o{ ATTENDANCE_SESSION : "has"
    
    CHURCH ||--o{ CALENDAR_TYPE : "defines"

    %% ============================================================
    %% ACADEMIC
    %% ============================================================
    ACADEMIC_YEAR ||--o{ ACADEMIC_PERIOD : "contains"
    ACADEMIC_YEAR ||--o{ EXAM : "in"
    
    SUBJECT ||--o{ EXAM : "tested in"

    %% ============================================================
    %% LITURGY
    %% ============================================================
    CHURCH ||--o{ LITURGY_CONTENT : "manages"

    %% ============================================================
    %% SYNAXARION
    %% ============================================================
    CHURCH ||--o{ FEAST : "has"
    CHURCH ||--o{ FAST : "has"
    CHURCH ||--o{ SAINT_PROFILE : "has"

    %% ============================================================
    %% DEACONS WEBSITE
    %% ============================================================
    CHURCH ||--o{ PAGE : "has"
    CHURCH ||--o{ NEWS : "has"

    %% ============================================================
    %% SHARED
    %% ============================================================
    CHURCH ||--o{ NOTIFICATION : "sends"
    CHURCH ||--o{ ACTIVITY_LOG : "logs"
    CHURCH ||--o{ SETTING : "configures"

    %% Entity definitions with key attributes
    CHURCH {
        uuid id PK
        string name
        string code UK
        string address
        string phone
        string email
        string logoUrl
        boolean isActive
        datetime createdAt
        datetime updatedAt
    }

    USER {
        uuid id PK
        uuid churchId FK
        string email UK
        string passwordHash
        string firstName
        string lastName
        string phone
        string avatarUrl
        boolean isActive
        boolean emailVerified
        datetime lastLoginAt
        int failedAttempts
        datetime lockedUntil
        datetime createdAt
        datetime updatedAt
        datetime deletedAt
        int version
    }

    ROLE {
        uuid id PK
        string name UK
        string displayName
        string description
        boolean isSystem
        datetime createdAt
        datetime updatedAt
    }

    PERMISSION {
        uuid id PK
        string resource
        string action
        string displayName
        string description
        datetime createdAt
    }

    USER_ROLE {
        uuid id PK
        uuid userId FK
        uuid roleId FK
        datetime createdAt
    }

    ROLE_PERMISSION {
        uuid id PK
        uuid roleId FK
        uuid permissionId FK
        datetime createdAt
    }

    USER_PERMISSION_OVERRIDE {
        uuid id PK
        uuid userId FK
        uuid permissionId FK
        boolean granted
        datetime createdAt
    }

    REFRESH_TOKEN {
        uuid id PK
        uuid userId FK
        string tokenHash UK
        string deviceInfo
        string ipAddress
        datetime expiresAt
        boolean isRevoked
        datetime createdAt
    }

    MEMBER {
        uuid id PK
        uuid churchId FK
        string firstName
        string secondName
        string thirdName
        string fourthName
        string fullName
        string nationalId
        string nationalIdHash UK
        enum gender
        date birthDate
        enum maritalStatus
        string imageUrl
        string mobile
        string telephone
        string[] otherPhones
        string email
        string city
        string area
        string street
        string propertyNumber
        string floor
        string apartment
        string distinctiveFeatures
        string addressNotes
        float latitude
        float longitude
        string educationType
        string qualifications
        string studyPlace
        string studyYear
        string workType
        string workPlace
        boolean isDeacon
        enum deaconRank
        date ordinationDate
        string donatingBishop
        string fatherOfConfession
        int behaviorDegree
        string notes
        boolean isActive
        boolean isArchived
        datetime createdAt
        datetime updatedAt
        datetime deletedAt
        int version
    }

    FAMILY {
        uuid id PK
        uuid churchId FK
        string familyName
        string address
        string phone
        string notes
        datetime createdAt
        datetime updatedAt
    }

    FAMILY_MEMBER {
        uuid id PK
        uuid familyId FK
        uuid memberId FK UK
        string roleInFamily
        datetime createdAt
    }

    CLASS {
        uuid id PK
        uuid churchId FK
        string name
        string description
        string imageUrl
        uuid ownerId FK
        uuid controllerId FK
        boolean isActive
        datetime createdAt
        datetime updatedAt
    }

    MEMBER_CLASS {
        uuid id PK
        uuid memberId FK
        uuid classId FK
        datetime joinedAt
    }

    CLASS_TEACHER {
        uuid id PK
        uuid classId FK
        uuid userId FK
        datetime createdAt
    }

    CALENDAR_TYPE {
        uuid id PK
        string name
        string color
        string description
        datetime createdAt
    }

    EVENT {
        uuid id PK
        uuid churchId FK
        string title
        string description
        string imageUrl
        uuid calendarTypeId FK
        date startDate
        date endDate
        string startTime
        string endTime
        boolean isAllDay
        boolean isRepeated
        string repeatPattern
        int repeatInterval
        int[] repeatDays
        string attendanceMode
        string[] targetClassIds
        string locationName
        float latitude
        float longitude
        uuid createdById FK
        string[] residentUserIds
        boolean isActive
        datetime createdAt
        datetime updatedAt
    }

    EVENT_OCCURRENCE {
        uuid id PK
        uuid eventId FK
        date date
        boolean isCancelled
        string cancelReason
        datetime createdAt
    }

    ATTENDANCE_SESSION {
        uuid id PK
        uuid churchId FK
        uuid eventId FK
        string title
        date sessionDate
        datetime startTime
        datetime endTime
        boolean isOpen
        boolean isKioskMode
        datetime createdAt
    }

    ATTENDANCE_RECORD {
        uuid id PK
        uuid sessionId FK
        uuid memberId FK
        enum status
        datetime markedAt
        uuid markedBy FK
        string notes
    }

    ACADEMIC_YEAR {
        uuid id PK
        uuid churchId FK
        string name
        date startDate
        date endDate
        boolean isCurrent
        boolean isArchived
        datetime createdAt
        datetime updatedAt
    }

    ACADEMIC_PERIOD {
        uuid id PK
        uuid academicYearId FK
        string name
        date startDate
        date endDate
        int displayOrder
        datetime createdAt
    }

    SUBJECT {
        uuid id PK
        string name
        string code
        string description
        datetime createdAt
    }

    EXAM {
        uuid id PK
        uuid churchId FK
        string title
        uuid subjectId FK
        uuid academicYearId FK
        string term
        date examDate
        float maxScore
        float minScore
        float weight
        datetime createdAt
        datetime updatedAt
    }

    EXAM_CLASS {
        uuid id PK
        uuid examId FK
        uuid classId FK
    }

    GRADE {
        uuid id PK
        uuid examId FK
        uuid memberId FK
        float score
        string notes
        uuid gradedBy FK
        datetime createdAt
        datetime updatedAt
    }

    CORRECTION_REQUEST {
        uuid id PK
        uuid examId FK
        uuid memberId FK
        float oldScore
        float newScore
        string reason
        string status
        uuid requestedBy FK
        uuid reviewedBy FK
        string reviewNotes
        datetime createdAt
        datetime updatedAt
    }

    MISSING_TASK {
        uuid id PK
        uuid churchId FK
        string title
        string reason
        string missingType
        enum status
        date dueDate
        boolean isRepeated
        string repeatPattern
        datetime createdAt
        datetime updatedAt
    }

    MISSING_ASSIGNEE {
        uuid id PK
        uuid missingTaskId FK
        uuid userId FK
        boolean isCompleted
        datetime completedAt
    }

    MISSING_TASK_MEMBER {
        uuid id PK
        uuid missingTaskId FK
        uuid memberId FK
    }

    LITURGY_CONTENT {
        uuid id PK
        uuid churchId FK
        string title
        enum contentType
        int copticMonth
        int copticDay
        string season
        text textCoptic
        text textArabic
        text textEnglish
        text hymnNotes
        string audioUrl
        string imageUrl
        int displayOrder
        boolean isActive
        datetime createdAt
        datetime updatedAt
    }

    FEAST {
        uuid id PK
        uuid churchId FK
        string name
        enum feastType
        int copticMonth
        int copticDay
        text description
        text readings
        text hymns
        datetime createdAt
    }

    FAST {
        uuid id PK
        uuid churchId FK
        string name
        enum fastType
        int startMonth
        int startDay
        int endMonth
        int endDay
        text description
        text rules
        datetime createdAt
    }

    SAINT_PROFILE {
        uuid id PK
        uuid churchId FK
        string name
        string title
        int copticMonth
        int copticDay
        text biography
        text miracles
        string imageUrl
        datetime createdAt
    }

    PAGE {
        uuid id PK
        uuid churchId FK
        string title
        string slug
        text content
        boolean isPublished
        datetime publishedAt
        datetime createdAt
        datetime updatedAt
    }

    NEWS {
        uuid id PK
        uuid churchId FK
        string title
        text summary
        text content
        string imageUrl
        boolean isPublished
        datetime publishedAt
        datetime createdAt
    }

    NOTIFICATION {
        uuid id PK
        uuid churchId FK
        uuid userId FK
        string title
        text message
        enum type
        enum status
        string channel
        json payload
        datetime sentAt
        datetime readAt
        datetime createdAt
    }

    ACTIVITY_LOG {
        uuid id PK
        uuid churchId FK
        uuid userId FK
        string action
        string resourceType
        uuid resourceId
        json oldData
        json newData
        string ipAddress
        string userAgent
        datetime createdAt
    }

    SETTING {
        uuid id PK
        uuid churchId FK
        string key
        string value
        string group
        datetime createdAt
        datetime updatedAt
    }
```

---

## 2. Module-Level ERDs - مخططات على مستوى الوحدات

### 2.1 Core & Auth Module

```mermaid
erDiagram
    CHURCH ||--o{ USER : "1:N"
    CHURCH ||--o{ ROLE : "shared"
    USER ||--o{ USER_ROLE : "N:M"
    ROLE ||--o{ USER_ROLE : "N:M"
    ROLE ||--o{ ROLE_PERMISSION : "N:M"
    PERMISSION ||--o{ ROLE_PERMISSION : "N:M"
    USER ||--o{ USER_PERMISSION_OVERRIDE : "1:N"
    PERMISSION ||--o{ USER_PERMISSION_OVERRIDE : "1:N"
    USER ||--o{ REFRESH_TOKEN : "1:N"
```

### 2.2 Members & Families Module

```mermaid
erDiagram
    CHURCH ||--o{ MEMBER : "1:N"
    CHURCH ||--o{ FAMILY : "1:N"
    MEMBER ||--o{ MEMBER_CLASS : "N:M"
    CLASS ||--o{ MEMBER_CLASS : "N:M"
    FAMILY ||--o{ FAMILY_MEMBER : "1:N"
    MEMBER ||--o| FAMILY_MEMBER : "1:1"
    MEMBER ||--o{ ATTENDANCE_RECORD : "1:N"
    ATTENDANCE_SESSION ||--o{ ATTENDANCE_RECORD : "1:N"
```

### 2.3 Classes Module

```mermaid
erDiagram
    CHURCH ||--o{ CLASS : "1:N"
    USER ||--o{ CLASS : "owns (1:N)"
    USER ||--o{ CLASS : "teaches (N:M)"
    CLASS ||--o{ CLASS_TEACHER : "1:N"
    USER ||--o{ CLASS_TEACHER : "1:N"
    EXAM ||--o{ EXAM_CLASS : "N:M"
    CLASS ||--o{ EXAM_CLASS : "N:M"
```

### 2.4 Events & Attendance Module

```mermaid
erDiagram
    CHURCH ||--o{ EVENT : "1:N"
    CHURCH ||--o{ CALENDAR_TYPE : "1:N"
    CALENDAR_TYPE ||--o{ EVENT : "1:N"
    EVENT ||--o{ EVENT_OCCURRENCE : "1:N"
    EVENT ||--o{ ATTENDANCE_SESSION : "1:N"
    CHURCH ||--o{ ATTENDANCE_SESSION : "1:N"
    ATTENDANCE_SESSION ||--o{ ATTENDANCE_RECORD : "1:N"
    MEMBER ||--o{ ATTENDANCE_RECORD : "1:N"
```

### 2.5 Academic & Exams Module

```mermaid
erDiagram
    CHURCH ||--o{ ACADEMIC_YEAR : "1:N"
    ACADEMIC_YEAR ||--o{ ACADEMIC_PERIOD : "1:N"
    ACADEMIC_YEAR ||--o{ EXAM : "1:N"
    SUBJECT ||--o{ EXAM : "1:N"
    EXAM ||--o{ EXAM_CLASS : "N:M"
    CLASS ||--o{ EXAM_CLASS : "N:M"
    EXAM ||--o{ GRADE : "1:N"
    MEMBER ||--o{ GRADE : "1:N"
    EXAM ||--o{ CORRECTION_REQUEST : "1:N"
    MEMBER ||--o{ CORRECTION_REQUEST : "1:N"
```

### 2.6 Missing Students Module

```mermaid
erDiagram
    CHURCH ||--o{ MISSING_TASK : "1:N"
    MISSING_TASK ||--o{ MISSING_ASSIGNEE : "1:N"
    USER ||--o{ MISSING_ASSIGNEE : "1:N"
    MISSING_TASK ||--o{ MISSING_TASK_MEMBER : "1:N"
    MEMBER ||--o{ MISSING_TASK_MEMBER : "1:N"
```

### 2.7 Liturgy Module

```mermaid
erDiagram
    CHURCH ||--o{ LITURGY_CONTENT : "1:N"
```

### 2.8 Synaxarion Module

```mermaid
erDiagram
    CHURCH ||--o{ FEAST : "1:N"
    CHURCH ||--o{ FAST : "1:N"
    CHURCH ||--o{ SAINT_PROFILE : "1:N"
```

### 2.9 Deacons Website Module

```mermaid
erDiagram
    CHURCH ||--o{ PAGE : "1:N"
    CHURCH ||--o{ NEWS : "1:N"
```

### 2.10 Shared Modules

```mermaid
erDiagram
    CHURCH ||--o{ NOTIFICATION : "1:N"
    CHURCH ||--o{ ACTIVITY_LOG : "1:N"
    USER ||--o{ ACTIVITY_LOG : "1:N"
    CHURCH ||--o{ SETTING : "1:N"
```

---

## 3. Key Relationship Details - تفاصيل العلاقات الرئيسية

### 3.1 Cardinality Summary

| العلاقة | النوع | Cascade Delete | ملاحظات |
|----------|-------|----------------|---------|
| Church → User | 1:N | CASCADE | عند حذف الكنيسة، يحذف المستخدمون |
| Church → Member | 1:N | CASCADE | بيانات الأعضاء تابعة للكنيسة |
| Church → Class | 1:N | CASCADE | |
| Church → Event | 1:N | CASCADE | |
| Church → AcademicYear | 1:N | CASCADE | |
| Church → Exam | 1:N | CASCADE | |
| Church → MissingTask | 1:N | CASCADE | |
| Church → LiturgyContent | 1:N | CASCADE | |
| Church → Feast/Fast/Saint | 1:N | CASCADE | |
| Church → Page/News | 1:N | CASCADE | |
| Church → Notification | 1:N | CASCADE | |
| Church → ActivityLog | 1:N | CASCADE | |
| Church → Setting | 1:N | CASCADE | |
| User → UserRole | 1:N | CASCADE | |
| Role → UserRole | 1:N | CASCADE | |
| Role → RolePermission | 1:N | CASCADE | |
| Permission → RolePermission | 1:N | CASCADE | |
| User → PermissionOverride | 1:N | CASCADE | |
| Permission → PermissionOverride | 1:N | CASCADE | |
| User → RefreshToken | 1:N | CASCADE | |
| Member → MemberClass | 1:N | CASCADE | |
| Class → MemberClass | 1:N | CASCADE | |
| Class → ClassTeacher | 1:N | CASCADE | |
| User → ClassTeacher | 1:N | CASCADE | |
| CalendarType → Event | 1:N | RESTRICT | لا يمكن حذف نوع مستخدم |
| Event → EventOccurrence | 1:N | CASCADE | |
| Event → AttendanceSession | 1:N | SET NULL | الجلسة تبقى بدون حدث |
| AttendanceSession → AttendanceRecord | 1:N | CASCADE | |
| Member → AttendanceRecord | 1:N | CASCADE | |
| AcademicYear → AcademicPeriod | 1:N | CASCADE | |
| AcademicYear → Exam | 1:N | CASCADE | |
| Subject → Exam | 1:N | RESTRICT | المادة لا تحذف لو فيها امتحانات |
| Exam → ExamClass | 1:N | CASCADE | |
| Class → ExamClass | 1:N | CASCADE | |
| Exam → Grade | 1:N | CASCADE | |
| Member → Grade | 1:N | CASCADE | |
| Exam → CorrectionRequest | 1:N | CASCADE | |
| Member → CorrectionRequest | 1:N | CASCADE | |
| MissingTask → MissingAssignee | 1:N | CASCADE | |
| User → MissingAssignee | 1:N | CASCADE | |
| MissingTask → MissingTaskMember | 1:N | CASCADE | |
| Member → MissingTaskMember | 1:N | CASCADE | |
| Family → FamilyMember | 1:N | CASCADE | |
| Member → FamilyMember | 1:1 | CASCADE | عضو واحد = دور واحد في عائلة واحدة |

---

## 4. Visual Reference - مرجع بصري سريع

### 4.1 Core Entities (Most Connected)

```
                    ┌─────────────┐
                    │   CHURCH    │◄────────── Root Entity
                    └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        ▼                  ▼                  ▼
   ┌─────────┐        ┌─────────┐        ┌─────────┐
   │  USER   │        │ MEMBER  │        │ CLASS   │
   └────┬────┘        └────┬────┘        └────┬────┘
        │                  │                  │
        ▼                  ▼                  ▼
   ┌─────────┐        ┌─────────┐        ┌─────────┐
   │  ROLE   │        │FAMILY   │        │EXAM     │
   └─────────┘        └─────────┘        └─────────┘
```

### 4.2 Event-Attendance Flow

```
EVENT (1) ──────► EVENT_OCCURRENCE (N)
  │
  └──► ATTENDANCE_SESSION (N) ──► ATTENDANCE_RECORD (N) ◄── MEMBER (N)
```

### 4.3 Exam-Grades Flow

```
ACADEMIC_YEAR (1) ──► EXAM (N) ──► GRADE (N) ◄── MEMBER (N)
       │                  │
       ▼                  ▼
  ACADEMIC_PERIOD    EXAM_CLASS (N:M)
       (N)                  │
                            ▼
                         CLASS (N)
```

---

## 5. Indexing Reference - مرجع الفهارس (من INDEXING_STRATEGY.md)

| الجدول | الفهارس الأساسية |
|----------|------------------|
| `members` | `(churchId, isActive, isArchived)`, `(churchId, nationalIdHash)`, `(churchId, mobile)`, `(firstName, secondName, thirdName, fourthName)` |
| `attendance_records` | `(sessionId, memberId) UNIQUE`, `(memberId, status)` |
| `grades` | `(examId, memberId) UNIQUE`, `(memberId)` |
| `events` | `(churchId, startDate)`, `(calendarTypeId)` |
| `activity_logs` | `(churchId, createdAt)`, `(userId, createdAt)`, `(resourceType, resourceId)` |
| `missing_tasks` | `(churchId, status)` |

---

*تم إنشاؤه في: 2026-11-27 | Phase 05 - Database Design*