# Database Overview - نظرة عامة على تصميم قاعدة البيانات

> **المرحلة**: Phase 05 - Database Design
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: Phase 00-04 المعتمدة، SYSTEM_ARCHITECTURE.md، PROJECT_STRUCTURE.md، FEATURE_CATALOG.md، 109 ملف ميزة

---

## 1. Executive Summary - ملخص تنفيذي

قاعدة بيانات **Church Management Platform** هي قاعدة بيانات **PostgreSQL واحدة موحدة** تخدم **4 تطبيقات Next.js** عبر **Backend واحد (NestJS + Prisma ORM)**. التصميم يتبع مبدأ **Single Source of Truth** مع دعم مستقبلي للـ **Multi-Church (Multi-Tenancy)**.

---

## 2. Design Principles - مبادئ التصميم

| المبدأ | الوصف | التبرير |
|----------|---------|----------|
| **Unified Schema** | Schema واحد لجميع التطبيقات | تجنب التكرار، سهولة الصيانة، استعلامات موحدة |
| **Soft Delete** | لا حذف فعلي، عمود `deletedAt` + `isArchived` | الحفاظ على التاريخ، استرجاع البيانات، الامتثال القانوني |
| **Audit Columns** | `createdAt`، `updatedAt`، `createdBy`، `updatedBy` على كل جدول | تتبع التغييرات، تدقيق أمني، Debugging |
| **Optimistic Locking** | حقل `version` على الكيانات الحرجة | منع تضارب التحديثات المتزامنة |
| **Row Level Security Ready** | `churchId` في كل جدول رئيسي | استعداد للـ Multi-tenancy المستقبلي |
| **Comprehensive Indexing** | فهارس مركبة ومتخصصة لكل نمط استعلام | أداء استعلامات < 100ms (p95) |
| **Naming Conventions** | snake_case للجداول والأعمدة، PascalCase للـ Models في Prisma | اتساق، قابلية القراءة، معايير PostgreSQL |
| **Enum Types** | PostgreSQL Enums للقيم الثابتة | سلامة البيانات، أداء، Type Safety |

---

## 3. Database Architecture - معمارية قاعدة البيانات

### 3.1 High-Level Schema Groups

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         UNIFIED DATABASE SCHEMA                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐          │
│  │  CORE / AUTH     │  │  CONTROLLER APP  │  │  SHARED MODULES  │          │
│  │  ─────────────   │  │  ─────────────   │  │  ─────────────   │          │
│  │ • Church         │  │ • Member         │  │ • MediaFile      │          │
│  │ • User           │  │ • Family         │  │ • ActivityLog    │          │
│  │ • Role           │  │ • MemberClass    │  │ • Setting        │          │
│  │ • Permission     │  │ • Class          │  │ • Notification   │          │
│  │ • UserRole       │  │ • ClassUser      │  │ • NotificationTemplate     │
│  │ • UserPermission │  │ • Event          │  │ • Report         │          │
│  │   Override       │  │ • EventOccurrence│  │ • ScheduledReport│          │
│  │                  │  │ • AttendanceSession│                 │          │
│  └──────────────────┘  │ • AttendanceRecord│  └──────────────────┘          │
│                        │ • AcademicYear     │                                 │
│  ┌──────────────────┐  │ • AcademicPeriod   │  ┌──────────────────┐          │
│  │  EXAMS/RESULTS   │  │ • Exam             │  │  LITURGY APP     │          │
│  │  ─────────────   │  │ • Subject          │  │  ─────────────   │          │
│  │ • Exam           │  │ • Grade            │  │ • LiturgyContent │          │
│  │ • Subject        │  │ • CorrectionRequest│  │ • MediaFile      │          │
│  │ • Grade          │  │ • MissingTask      │  │                  │          │
│  │ • CorrectionRequest│ │ • MissingAssignee  │  └──────────────────┘          │
│  │                  │  │ • MissingTaskMember│                                 │
│  └──────────────────┘  │                    │  ┌──────────────────┐          │
│                        └──────────────────┘  │  SYNAXARION APP  │          │
│                                               │  ─────────────   │          │
│  ┌──────────────────┐                        │ • Feast          │          │
│  │ DEACONS WEBSITE  │                        │ • Fast           │          │
│  │ ─────────────    │                        │ • SaintProfile   │          │
│  │ • Page           │                        │ • Commemoration  │          │
│  │ • News           │                        │ • CopticDate     │          │
│  │ • MediaFile      │                        │                  │          │
│  └──────────────────┘                        └──────────────────┘          │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Entity Count Summary

| Category | Models | Description |
|----------|--------|-------------|
| **Core/Auth** | 7 | Church, User, Role, Permission, UserRole, UserPermissionOverride, RefreshToken |
| **Controller - Members** | 4 | Member, Family, MemberClass, MemberFamily |
| **Controller - Classes** | 3 | Class, ClassUser, ClassTeacher |
| **Controller - Events** | 5 | Event, EventOccurrence, CalendarType, EventCalendarType, EventResident |
| **Controller - Attendance** | 3 | AttendanceSession, AttendanceRecord, AttendanceDevice |
| **Controller - Academic** | 2 | AcademicYear, AcademicPeriod |
| **Controller - Exams/Results** | 6 | Exam, Subject, Grade, ExamClass, CorrectionRequest, ResultSettings |
| **Controller - Missing Students** | 4 | MissingTask, MissingAssignee, MissingTaskMember, MissingTaskAction |
| **Controller - Users/Roles** | 3 | User, Role, Permission (shared with Core) |
| **Controller - Notifications** | 3 | Notification, NotificationTemplate, NotificationPreference |
| **Controller - Reports** | 2 | Report, ScheduledReport |
| **Controller - Import/Export** | 2 | ImportJob, ExportJob |
| **Controller - Activity Logs** | 1 | ActivityLog |
| **Liturgy** | 3 | LiturgyContent, LiturgyMedia, LiturgyPresentation |
| **Synaxarion** | 5 | Feast, Fast, SaintProfile, Commemoration, CopticDayMapping |
| **Deacons Website** | 3 | Page, News, MediaFile (shared) |
| **Shared** | 4 | MediaFile, Setting, ActivityLog, Church |
| **Total** | **~60 Models** | قاعدة بيانات شاملة موحدة |

> **ملاحظة مهمة (2026-12-14)**: العدد الحقيقي للنماذج المطبقة حالياً في الكود = **39** (وليس 56 ولا ~60).
> الـ 20 نموذج المتبقية سيتم إضافتها تدريجياً حسب مراحلها (راجع `docs/gaps.md` لتحليل الفجوات الكامل G-002).

---

## 4. Technical Stack - التقنيات المستخدمة

| المكون | التقنية | الإصدار | السبب |
|----------|---------|---------|--------|
| **Database** | PostgreSQL | 15+ | نضج، JSONB، RLS، Extensions، Performance |
| **ORM** | Prisma | 5+ | Type Safety، Migrations، Schema DSL، DX ممتاز |
| **Migration Tool** | Prisma Migrate | 5+ | Version control، Rollback، CI/CD integration |
| **Connection Pool** | PgBouncer | Latest | إدارة الاتصالات، Scalability |
| **Caching** | Redis | 7+ | Session، Rate limiting، Query cache |
| **Full Text Search** | PostgreSQL tsvector | Built-in | بحث عربي/إنجليزي، Ranking |
| **Extensions** | uuid-ossp، pgcrypto، pg_trgm، unaccent | Built-in | UUID، تشفير، Trigram search، Arabic normalization |

---

## 5. Naming Conventions - اتفاقيات التسمية

### 5.1 Database Level (PostgreSQL)

| العنصر | الاتفاقية | مثال |
|----------|-----------|------|
| **Tables** | snake_case، plural | `members`، `attendance_sessions` |
| **Columns** | snake_case | `first_name`، `national_id_hash` |
| **Primary Keys** | `id` (UUID) | `id` |
| **Foreign Keys** | `{table}_id` | `member_id`، `class_id` |
| **Indexes** | `idx_{table}_{columns}` | `idx_members_church_active` |
| **Unique Constraints** | `uq_{table}_{columns}` | `uq_members_national_id_hash` |
| **Foreign Key Constraints** | `fk_{table}_{ref_table}` | `fk_members_family` |
| **Check Constraints** | `ck_{table}_{condition}` | `ck_behavior_degree_range` |
| **Enums** | `{domain}_enum` | `marital_status_enum` |
| **Sequences** | `{table}_{column}_seq` | `members_id_seq` |

### 5.2 Prisma Level (Models)

| العنصر | الاتفاقية | مثال |
|----------|-----------|------|
| **Models** | PascalCase، singular | `Member`، `AttendanceSession` |
| **Fields** | camelCase | `firstName`، `nationalIdHash` |
| **Relations** | camelCase، singular/plural | `family`، `memberClasses` |
| **Enums** | PascalCase | `MaritalStatus`، `AttendanceStatus` |

---

## 6. Core Design Patterns - أنماط التصميم الأساسية

### 6.1 Base Entity (مطبقة على جميع الجداول الرئيسية)

```prisma
// يمثل هذا النمط في Prisma عبر mixin أو تكرار صريح
model BaseEntity {
  id            String   @id @default(uuid()) @db.Uuid
  createdAt     DateTime @default(now()) @db.Timestamptz(6)
  updatedAt     DateTime @updatedAt @db.Timestamptz(6)
  createdBy     String?  @db.Uuid
  updatedBy     String?  @db.Uuid
  deletedAt     DateTime? @db.Timestamptz(6)
  isArchived    Boolean  @default(false)
  version       Int      @default(1)  // Optimistic Locking
  churchId      String   @db.Uuid     // Multi-tenancy ready
  
  @@index([churchId, isArchived])
  @@index([deletedAt])
}
```

### 6.2 Soft Delete Pattern

```typescript
// Prisma Middleware للتنفيذ التلقائي
prisma.$use(async (params, next) => {
  // Soft Delete: تحويل delete إلى update
  if (params.action === 'delete') {
    params.action = 'update';
    params.args['data'] = { 
      deletedAt: new Date(), 
      isArchived: true 
    };
  }
  
  // استبعاد المحذوفين تلقائياً من find
  if (params.action === 'findUnique' || params.action === 'findFirst') {
    params.args.where = { 
      ...params.args.where, 
      deletedAt: null, 
      isArchived: false 
    };
  }
  
  if (params.action === 'findMany') {
    if (!params.args.where) params.args.where = {};
    params.args.where.deletedAt = null;
    params.args.where.isArchived = false;
  }
  
  return next(params);
});
```

### 6.3 Audit Trail Pattern

```prisma
// ActivityLog منفصل لكل العمليات الحساسة
model ActivityLog {
  id            String   @id @default(uuid()) @db.Uuid
  churchId      String   @db.Uuid
  userId        String?  @db.Uuid
  action        String   // CREATE, UPDATE, DELETE, LOGIN, EXPORT, IMPORT, etc.
  resourceType  String   // Member, Class, Event, Grade, etc.
  resourceId    String?  @db.Uuid
  oldData       Json?    // قبل التغيير
  newData       Json?    // بعد التغيير
  ipAddress     String?
  userAgent     String?
  metadata      Json?    // معلومات إضافية: batchId، source، إلخ
  createdAt     DateTime @default(now()) @db.Timestamptz(6)
  
  @@index([churchId, createdAt])
  @@index([userId, createdAt])
  @@index([resourceType, resourceId])
}
```

---

## 7. Multi-Church (Multi-Tenancy) Strategy - استراتيجية تعدد الكنائس

### 7.1 Current Approach: Application-Level Isolation

```typescript
// Prisma Middleware للفلترة التلقائية بـ churchId
prisma.$use(async (params, next) => {
  const churchId = getCurrentChurchId(); // من Request Context
  
  const modelsWithChurch = [
    'Member', 'Family', 'Class', 'Event', 'AttendanceSession',
    'Exam', 'Grade', 'MissingTask', 'LiturgyContent', 'Feast',
    'Page', 'News', 'Notification', 'Report', 'Setting'
  ];
  
  if (modelsWithChurch.includes(params.model || '')) {
    // إضافة churchId لجميع العمليات
    if (params.args.where) {
      params.args.where.churchId = churchId;
    } else {
      params.args.where = { churchId };
    }
    
    // للـ create: إضافة churchId للبيانات
    if (params.action === 'create' && params.args.data) {
      params.args.data.churchId = churchId;
    }
  }
  
  return next(params);
});
```

### 7.2 Future: PostgreSQL Row Level Security (RLS)

```sql
-- تفعيل RLS على الجداول الحساسة
ALTER TABLE members ENABLE ROW LEVEL SECURITY;

-- سياسة للعزل التام
CREATE POLICY member_isolation ON members
  USING (church_id = current_setting('app.current_church_id')::uuid);

-- تعيين church_id للجلسة
SET app.current_church_id = 'uuid-of-church';
```

---

## 8. Data Integrity Strategy - استراتيجية سلامة البيانات

### 8.1 Constraint Layers

| الطبقة | الوصف | أمثلة |
|----------|---------|------|
| **Database Level** | CHECK، UNIQUE، FK، NOT NULL | `national_id_hash` unique، `behavior_degree` between 0-100 |
| **Prisma Level** | Validation في Schema | `@db.VarChar(11)`، `@default(false)` |
| **Application Level** | Zod Schemas في DTOs | Validation مع رسائل خطأ عربية |
| **Business Logic** | Rules في Services | لا يمكن حذف عضو له درجات، إلخ |

### 8.2 Critical Integrity Rules

1. **Member National ID**: Unique per church، hashed في DB
2. **Grade Uniqueness**: عضو واحد + امتحان واحد + مادة واحدة = درجة واحدة
3. **Attendance Uniqueness**: عضو واحد + جلسة واحدة = سجل واحد
4. **Class Capacity**: لا يتجاوز السعة المحددة (إذا مفعلة)
5. **Academic Periods**: لا تتداخل تواريخها ضمن نفس السنة
6. **Family Hierarchy**: אב واحد، أم واحدة كحد أقصى لكل عائلة

---

## 9. Performance Strategy - استراتيجية الأداء

### 9.1 Indexing Philosophy

| نوع الفهرس | الاستخدام | مثال |
|-------------|-----------|------|
| **B-Tree (افتراضي)** | Equality، Range، Sorting | `churchId`، `createdAt` |
| **Composite B-Tree** | Multi-column queries | `(churchId, isArchived, status)` |
| **Partial Index** | استعلامات بفلتر ثابت | `WHERE isArchived = false` |
| **GIN (tsvector)** | Full Text Search | `search_vector` على members |
| **GIN (JSONB)** | استعلامات JSON | `metadata` في ActivityLog |
| **BRIN** | جداول ضخمة وقتية | `createdAt` على ActivityLog |

### 9.2 Query Optimization Rules

- ✅ **SELECT specific columns** لا `SELECT *`
- ✅ **Cursor pagination** للـ large datasets
- ✅ **Batch operations** عبر `createMany`، `updateMany`
- ✅ **Connection pooling** عبر PgBouncer
- ✅ **Read replicas** للـ reporting queries (مستقبلاً)
- ✅ **Materialized views** للـ dashboards المعقدة

---

## 10. Migration Strategy - استراتيجية الترقيات (Migrations)

### 10.1 Naming Convention

```
{migration_number}_{description}_{timestamp}
001_initial_schema_20261127100000
002_add_liturgical_theming_20261128143000
003_add_synaxarion_models_20261129091500
004_add_rls_policies_20261201120000
```

### 10.2 Migration Rules

| قاعدة | الوصف |
|----------|---------|
| **لا تعديل migrations المطبقة** | إنشاء migration جديد للتصحيح |
| **Backward Compatible** | إضافة أعمدة nullable أو مع default |
| **Data Migrations منفصلة** | `prisma migrate deploy` ثم script منفصل للبيانات |
| **Rollback Plan** | كل migration له `down` أو خطة تراجع موثقة |
| **CI/CD Integration** | `prisma migrate deploy` في pipeline |

### 10.3 Environment Strategy

| البيئة | استراتيجية |
|----------|------------|
| **Development** | `prisma db push` (سريع، لا تاريخ) |
| **Staging** | `prisma migrate deploy` (كاملة) |
| **Production** | `prisma migrate deploy` + Blue-Green |

---

## 11. Seed Data Strategy - استراتيجية البيانات الأولية

### 11.1 Required Seeds (للتطوير والاختبار)

| البيانات | الوصف |
|----------|--------|
| **Church** | كنيسة افتراضية واحدة |
| **Roles** | SuperAdmin، Admin، Controller، Teacher، Deacon، Student، Parent، Viewer |
| **Permissions** | مصفوفة كاملة (Resource + Action) |
| **Calendar Types** | Divine Liturgy، Vespers، Matins، Bible Study، Meeting، Event، Feast، Fast |
| **Academic Year** | سنة حالية + سابقة |
| **Academic Periods** | Study، Review، Exams، Break |
| **Subjects** | مواد افتراضية للكتاب المقدس، الطقوس، الألحان، إلخ |
| **Grades Scale** | مقياس الدرجات (0-100، أو A-F) |
| **Behavior Degrees** | افتراضي 10 |
| **Liturgical Seasons** | 10 مواسم قبطية مع ألوان |
| **Feasts/Fasts** | الأعياد والصوم الثابتة والنسبية |
| **Coptic Calendar Mapping** | خريطة التواريخ القبطية ↔ الميلادية |

### 11.2 Seed Organization

> ⚠️ الشجرة أدناه **مهجورة** — نسخة ثالثة من قائمة الـ seed (9 ملفات، تفتقد المستخدم والإعدادات). المرجع الوحيد المعتمد: **`docs/02-database/SEEDS.md` §1** (12 ملفًا، نقطة الدخول `seeds/index.ts`) — قرار `DEC-027`.

```
prisma/
├── seed.ts                 # Main entry point
├── seeds/
│   ├── 01-church.ts
│   ├── 02-roles-permissions.ts
│   ├── 03-calendar-types.ts
│   ├── 04-academic.ts
│   ├── 05-subjects-grades.ts
│   ├── 06-liturgical-seasons.ts
│   ├── 07-feasts-fasts.ts
│   ├── 08-coptic-calendar.ts
│   └── 09-demo-data.ts     # بيانات تجريبية للتطوير فقط
```

---

## 12. Backup & Recovery - النسخ الاحتياطي والاستعادة

| المكون | الاستراتيجية | التكرار | RPO | RTO |
|----------|-------------|---------|-----|-----|
| **PostgreSQL** | pg_basebackup + WAL Archiving | يومي كامل + كل 6 ساعات تدريجي | 1 ساعة | 4 ساعات |
| **Redis** | AOF + RDB Snapshots | كل ساعة | 1 ساعة | 2 ساعة |
| **Files (S3/MinIO)** | Cross-region Replication + Versioning | مستمر | 0 | 1 ساعة |
| **Application Code** | Git (GitHub) + Docker Images | عند كل commit | 0 | 30 دقيقة |
| **Configuration** | GitOps (Sealed Secrets) | عند كل تغيير | 0 | 15 دقيقة |

### 12.1 Restore Commands

```bash
# استعادة قاعدة البيانات
pg_restore -d church_db -U church_user -h localhost backup.dump

# استعادة Point-in-Time Recovery
pg_basebackup -D /restore/path -h source_host -U replicator
# ثم تشغيل مع recovery.signal و restore_command
```

---

## 13. Monitoring & Maintenance - المراقبة والصيانة

### 13.1 Key Metrics to Monitor

| Metric | Target | Tool |
|--------|--------|------|
| **Connection Pool Usage** | < 80% | PgBouncer stats |
| **Query Latency (p95)** | < 100ms | pg_stat_statements |
| **Cache Hit Ratio** | > 99% | pg_stat_database |
| **Deadlocks** | 0/min | pg_locks |
| **Table Bloat** | < 20% | pgstattuple |
| **Index Usage** | > 90% | pg_stat_user_indexes |
| **Replication Lag** | < 1s | pg_stat_replication |

### 13.2 Maintenance Tasks

| المهمة | التكرار | الأمر |
|---------|---------|------|
| **VACUUM ANALYZE** | يومي (autovacuum) | تلقائي |
| **REINDEX CONCURRENTLY** | أسبوعي للفهرس المستهلكة | `REINDEX INDEX CONCURRENTLY idx_name` |
| **Statistics Update** | بعد bulk operations | `ANALYZE table_name` |
| **Partition Maintenance** | شهري (إذا partitioned) | detach/attach partitions |
| **Backup Verification** | أسبوعي | `pg_restore --list backup.dump` |

---

## 14. Security Considerations - اعتبارات الأمان

### 14.1 Data Protection

| البيانات الحساسة | الحماية |
|-----------------|---------|
| **National ID** | Hash (SHA-256 + Salt) في DB، لا يخزن نصياً |
| **Passwords** | Argon2id (عبر Auth Service، لا في DB مباشرة) |
| **Refresh Tokens** | Hash في DB، HttpOnly Cookie في Client |
| **PII (هواتف، عناوين)** | تشفير AES-256 للأعمدة الحساسة |
| **Children Data** | تشفير إضافي، وصول مقيد، تدقيق كامل |
| **Audit Logs** | Immutable (Append-only)، تشفير النسخ الاحتياطية |

### 14.2 Access Control

```sql
-- Roles للمصادقة على مستوى DB
CREATE ROLE church_app WITH LOGIN PASSWORD '...';
CREATE ROLE church_readonly WITH LOGIN PASSWORD '...';
CREATE ROLE church_migration WITH LOGIN PASSWORD '...';

-- Grants
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO church_app;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO church_readonly;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO church_migration;
```

---

## 15. Phase 05 Deliverables - مخرجات المرحلة الخامسة

| الملف | الوصف | الحالة |
|--------|---------|--------|
| `DATABASE_OVERVIEW.md` | هذا الملف - المبادئ والاستراتيجيات | ✅ مكتمل |
| `DATABASE_SCHEMA.md` | Prisma Schema كامل مع جميع الـ 60+ Model | 🔄 قيد الإنشاء |
| `ERD.md` | مخطط ERD باستخدام Mermaid | ⏳ في الانتظار |
| `RELATIONSHIPS.md` | تفصيل العلاقات مع رسوم بيانية | ⏳ في الانتظار |
| `INDEXING_STRATEGY.md` | فهارس مفصلة لكل جدول | ⏳ في الانتظار |
| `DATA_INTEGRITY.md` | Constraints، Triggers، Validation Rules | ⏳ في الانتظار |
| `DATABASE_MIGRATIONS.md` | خطة الترقيات، Naming، Seed Data | ⏳ في الانتظار |

---

## 16. Next Steps - الخطوات التالية

1. **إنشاء `DATABASE_SCHEMA.md`** - Prisma Schema كامل مع جميع Models، Enums، Relations
2. **إنشاء `ERD.md`** - مخطط علاقات الكيانات باستخدام Mermaid
3. **إنشاء `RELATIONSHIPS.md`** - تفصيل كل علاقة مع Cardinality، Cascade، Business Rules
4. **إنشاء `INDEXING_STRATEGY.md`** - فهارس مركبة، جزئية، GIN، BRIN لكل جدول
5. **إنشاء `DATA_INTEGRITY.md`** - CHECK Constraints، Triggers، Application-level Validation
6. **إنشاء `DATABASE_MIGRATIONS.md`** - Migration Plan، Seed Scripts، Rollback Procedures

---

*تم إنشاؤه في: 2026-11-27 | Phase 05 - Database Design*