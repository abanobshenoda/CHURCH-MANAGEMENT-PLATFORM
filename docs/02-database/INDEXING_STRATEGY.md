# Indexing Strategy - استراتيجية الفهرسة

> **المرحلة**: Phase 05 - Database Design
> **التاريخ**: 2026-11-27
> **الحالة**: مسودة للمراجعة
> **الأساس**: DATABASE_SCHEMA.md، RELATIONSHIPS.md

---

## 1. Overview - نظرة عامة

هذا المستند يوثق استراتيجية الفهرسة الكاملة لجميع الجداول في قاعدة البيانات. الهدف هو تحقيق **أداء استعلامات < 100ms (p95)** للعمليات الحرجة مع الحفاظ على تكلفة كتابة معقولة.

---

## 2. Index Types Used - أنواع الفهارس المستخدمة

| النوع | الاستخدام | مثال |
|------|----------|------|
| **B-Tree (Default)** | Equality، Range، Sorting | `church_id`، `created_at` |
| **Composite B-Tree** | Multi-column queries | `(church_id, is_active, is_archived)` |
| **Partial Index** | Queries with constant filter | `WHERE is_archived = false` |
| **Unique Index** | Enforce uniqueness | `(member_id, class_id)` |
| **GIN (tsvector)** | Full Text Search | `search_vector` على members |
| **GIN (JSONB)** | JSON queries | `metadata` في ActivityLog |
| **BRIN** | Large time-series tables | `created_at` على ActivityLog |

---

## 3. Table-by-Table Indexing - الفهارس لكل جدول

### 3.1 Core & Auth Tables

#### `churches`
```sql
-- Primary Key (Automatic)
PRIMARY KEY (id)

-- Unique
UNIQUE (code)

-- No additional indexes needed (small table, < 100 rows typically)
```

#### `users`
```sql
-- Primary Key
PRIMARY KEY (id)

-- Unique
UNIQUE (email)

-- Composite: Church-scoped active users (Most common query)
CREATE INDEX idx_users_church_active ON users (church_id, is_active) 
WHERE is_active = true AND deleted_at IS NULL;

-- Login lookup
CREATE INDEX idx_users_email_active ON users (email) 
WHERE is_active = true AND deleted_at IS NULL;

-- Session cleanup
CREATE INDEX idx_users_failed_attempts ON users (failed_attempts) 
WHERE failed_attempts > 0;
```

#### `roles` & `permissions`
```sql
-- Small lookup tables, PK + Unique sufficient
PRIMARY KEY (id)
UNIQUE (name)  -- for roles
UNIQUE (resource, action)  -- for permissions
```

#### `user_roles`
```sql
-- Primary Key
PRIMARY KEY (id)

-- Unique (Enforce one role assignment per user per role)
UNIQUE (user_id, role_id)

-- Lookup user's roles
CREATE INDEX idx_user_roles_user ON user_roles (user_id);

-- Lookup users with role
CREATE INDEX idx_user_roles_role ON user_roles (role_id);
```

#### `role_permissions`
```sql
PRIMARY KEY (id)
UNIQUE (role_id, permission_id)
CREATE INDEX idx_role_permissions_role ON role_permissions (role_id);
CREATE INDEX idx_role_permissions_permission ON role_permissions (permission_id);
```

#### `user_permission_overrides`
```sql
PRIMARY KEY (id)
UNIQUE (user_id, permission_id)
CREATE INDEX idx_user_perm_overrides_user ON user_permission_overrides (user_id);
```

#### `refresh_tokens`
```sql
PRIMARY KEY (id)
UNIQUE (token_hash)

-- Active tokens for user (rotation, validation)
CREATE INDEX idx_refresh_tokens_user_active ON refresh_tokens (user_id, is_revoked, expires_at) 
WHERE is_revoked = false AND expires_at > NOW();

-- Cleanup expired/revoked
CREATE INDEX idx_refresh_tokens_cleanup ON refresh_tokens (expires_at) 
WHERE is_revoked = true OR expires_at < NOW();
```

---

### 3.2 Members & Families Tables

#### `members` (Most Critical - High Query Volume)

```sql
-- Primary Key
PRIMARY KEY (id)

-- ============================================================
-- CRITICAL COMPOSITE INDEXES
-- ============================================================

-- 1. Main listing with filters (church-scoped, active, non-archived)
-- Covers: Dashboard, Member List, Search, Export
CREATE INDEX idx_members_church_active_archived 
ON members (church_id, is_active, is_archived, created_at DESC)
WHERE is_archived = false;

-- 2. Search by national ID hash (Unique lookup)
CREATE UNIQUE INDEX uq_members_church_national_id_hash 
ON members (church_id, national_id_hash)
WHERE national_id_hash IS NOT NULL;

-- 3. Search by mobile (Common login/search)
CREATE INDEX idx_members_church_mobile 
ON members (church_id, mobile)
WHERE mobile IS NOT NULL;

-- 4. Search by email
CREATE INDEX idx_members_church_email 
ON members (church_id, email)
WHERE email IS NOT NULL;

-- 5. Name-based search (Full name components)
CREATE INDEX idx_members_name_search 
ON members (first_name, second_name, third_name, fourth_name);

-- 6. Family lookup
CREATE INDEX idx_members_family ON members (church_id, family_id) 
WHERE family_id IS NOT NULL;

-- 7. Class enrollment (via member_classes join)
-- Covered by member_classes indexes

-- 8. Birthday queries (Dashboard birthdays today/this month)
CREATE INDEX idx_members_birthday 
ON members (church_id, EXTRACT(MONTH FROM birth_date), EXTRACT(DAY FROM birth_date))
WHERE birth_date IS NOT NULL AND is_active = true AND is_archived = false;

-- 9. Deacon queries
CREATE INDEX idx_members_deacon 
ON members (church_id, is_deacon, deacon_rank)
WHERE is_deacon = true AND is_active = true AND is_archived = false;

-- 10. Advanced filters - Gender
CREATE INDEX idx_members_gender ON members (church_id, gender) 
WHERE is_active = true AND is_archived = false;

-- 11. Marital status
CREATE INDEX idx_members_marital ON members (church_id, marital_status) 
WHERE is_active = true AND is_archived = false;

-- 12. Education/Work filters
CREATE INDEX idx_members_education ON members (church_id, education_type) 
WHERE education_type IS NOT NULL;
CREATE INDEX idx_members_work ON members (church_id, work_type) 
WHERE work_type IS NOT NULL;

-- 13. Created/Updated date ranges (Audit, Reports)
CREATE INDEX idx_members_created_at ON members (church_id, created_at DESC);
CREATE INDEX idx_members_updated_at ON members (church_id, updated_at DESC);

-- ============================================================
-- FULL TEXT SEARCH (Arabic + English)
-- ============================================================
-- Requires: ALTER TABLE members ADD COLUMN search_vector tsvector 
--           GENERATED ALWAYS AS (
--             to_tsvector('arabic', coalesce(first_name,'') || ' ' || 
--                                  coalesce(second_name,'') || ' ' || 
--                                  coalesce(third_name,'') || ' ' || 
--                                  coalesce(fourth_name,'') || ' ' || 
--                                  coalesce(mobile,'') || ' ' || 
--                                  coalesce(email,'') || ' ' || 
--                                  coalesce(national_id,''))
--           ) STORED;
CREATE INDEX idx_members_search_vector ON members USING GIN (search_vector);

-- ============================================================
-- PARTIAL INDEXES FOR SOFT DELETE PATTERN
-- ============================================================
-- All queries filter: deleted_at IS NULL AND is_archived = false
-- Partial indexes above already include WHERE clauses
```

#### `families`
```sql
PRIMARY KEY (id)
CREATE INDEX idx_families_church ON families (church_id) WHERE is_archived = false;
CREATE INDEX idx_families_name ON families (church_id, family_name);
```

#### `family_members`
```sql
PRIMARY KEY (id)
UNIQUE (member_id)  -- One member = one family only

-- Family -> Members
CREATE INDEX idx_family_members_family ON family_members (family_id);

-- Member -> Family (already unique)
```

---

### 3.3 Classes Tables

#### `classes`
```sql
PRIMARY KEY (id)

-- Church-scoped active classes
CREATE INDEX idx_classes_church_active ON classes (church_id, is_active) 
WHERE is_active = true;

-- Owner/Controller/Teacher lookups
CREATE INDEX idx_classes_owner ON classes (owner_id) WHERE owner_id IS NOT NULL;
CREATE INDEX idx_classes_controller ON classes (controller_id) WHERE controller_id IS NOT NULL;
```

#### `member_classes`
```sql
PRIMARY KEY (id)
UNIQUE (member_id, class_id)  -- Prevent duplicate enrollment

-- Member's classes (Most common)
CREATE INDEX idx_member_classes_member ON member_classes (member_id);

-- Class's members
CREATE INDEX idx_member_classes_class ON member_classes (class_id);

-- Joined date for ordering
CREATE INDEX idx_member_classes_joined ON member_classes (joined_at DESC);
```

#### `class_teachers`
```sql
PRIMARY KEY (id)
UNIQUE (class_id, user_id)
CREATE INDEX idx_class_teachers_class ON class_teachers (class_id);
CREATE INDEX idx_class_teachers_user ON class_teachers (user_id);
```

---

### 3.4 Events & Calendar Tables

#### `calendar_types`
```sql
PRIMARY KEY (id)
-- Small table, PK sufficient
```

#### `events`
```sql
PRIMARY KEY (id)

-- Church-scoped date range queries (Calendar view, Upcoming events)
CREATE INDEX idx_events_church_date ON events (church_id, start_date, end_date) 
WHERE is_active = true;

-- Calendar type filter
CREATE INDEX idx_events_calendar_type ON events (calendar_type_id, start_date);

-- Upcoming events (Dashboard, Next 30 days)
CREATE INDEX idx_events_upcoming ON events (church_id, start_date) 
WHERE is_active = true AND start_date >= CURRENT_DATE;

-- Created by user
CREATE INDEX idx_events_created_by ON events (created_by_id) WHERE created_by_id IS NOT NULL;

-- Resident users (Array column - GIN)
CREATE INDEX idx_events_residents ON events USING GIN (resident_user_ids);
```

#### `event_occurrences`
```sql
PRIMARY KEY (id)
UNIQUE (event_id, date)

-- Date-based lookup (Calendar rendering)
CREATE INDEX idx_event_occurrences_date ON event_occurrences (date);
CREATE INDEX idx_event_occurrences_event_date ON event_occurrences (event_id, date);
```

---

### 3.5 Attendance Tables

#### `attendance_sessions`
```sql
PRIMARY KEY (id)

-- Church-scoped date queries
CREATE INDEX idx_attendance_sessions_church_date 
ON attendance_sessions (church_id, session_date DESC);

-- Event's sessions
CREATE INDEX idx_attendance_sessions_event 
ON attendance_sessions (event_id) WHERE event_id IS NOT NULL;

-- Kiosk mode sessions (Active)
CREATE INDEX idx_attendance_sessions_kiosk 
ON attendance_sessions (church_id, is_kiosk_mode, is_open) 
WHERE is_kiosk_mode = true AND is_open = true;
```

#### `attendance_records`
```sql
PRIMARY KEY (id)
UNIQUE (session_id, member_id)  -- One record per member per session

-- Session's records (Attendance report)
CREATE INDEX idx_attendance_records_session 
ON attendance_records (session_id, status);

-- Member's attendance history
CREATE INDEX idx_attendance_records_member 
ON attendance_records (member_id, marked_at DESC);

-- Status-based queries (Absent count, etc.)
CREATE INDEX idx_attendance_records_status 
ON attendance_records (status, marked_at DESC);

-- Marked by user (Audit)
CREATE INDEX idx_attendance_records_marked_by 
ON attendance_records (marked_by) WHERE marked_by IS NOT NULL;
```

---

### 3.6 Academic Tables

#### `academic_years`
```sql
PRIMARY KEY (id)

-- Current year lookup (Critical - frequent)
CREATE INDEX idx_academic_years_church_current 
ON academic_years (church_id, is_current) WHERE is_current = true;

-- Archived years
CREATE INDEX idx_academic_years_church_archived 
ON academic_years (church_id, is_archived, start_date DESC);
```

#### `academic_periods`
```sql
PRIMARY KEY (id)

-- Year's periods ordered
CREATE INDEX idx_academic_periods_year_order 
ON academic_periods (academic_year_id, display_order);

-- Current period lookup
CREATE INDEX idx_academic_periods_current 
ON academic_periods (academic_year_id, start_date, end_date);
```

---

### 3.7 Exams & Results Tables

#### `subjects`
```sql
PRIMARY KEY (id)
-- Small lookup table
```

#### `exams`
```sql
PRIMARY KEY (id)

-- Academic year's exams
CREATE INDEX idx_exams_year_term ON exams (academic_year_id, term, exam_date);

-- Subject's exams
CREATE INDEX idx_exams_subject ON exams (subject_id, exam_date);

-- Church-scoped
CREATE INDEX idx_exams_church ON exams (church_id, exam_date DESC);
```

#### `exam_classes`
```sql
PRIMARY KEY (id)
UNIQUE (exam_id, class_id)

-- Exam's classes
CREATE INDEX idx_exam_classes_exam ON exam_classes (exam_id);

-- Class's exams
CREATE INDEX idx_exam_classes_class ON exam_classes (class_id);
```

#### `grades` (Critical - High Volume)
```sql
PRIMARY KEY (id)
UNIQUE (exam_id, member_id)  -- One grade per member per exam

-- Exam's grades (Results entry, Reports)
CREATE INDEX idx_grades_exam ON grades (exam_id, score DESC);

-- Member's grades (Transcript, Results view)
CREATE INDEX idx_grades_member ON grades (member_id, created_at DESC);

-- Class grades (via exam_classes join + member_classes)
-- Query pattern: Exam -> ExamClass -> MemberClass -> Member -> Grade
-- This is handled via JOIN, composite indexes on join columns help

-- Score range queries (Top 10, Statistics)
CREATE INDEX idx_grades_score ON grades (exam_id, score DESC);
```

#### `correction_requests`
```sql
PRIMARY KEY (id)

-- Exam's correction requests
CREATE INDEX idx_correction_requests_exam ON correction_requests (exam_id, status);

-- Member's correction requests
CREATE INDEX idx_correction_requests_member ON correction_requests (member_id, created_at DESC);

-- Pending review (Controller/Admin dashboard)
CREATE INDEX idx_correction_requests_pending 
ON correction_requests (status, created_at) WHERE status = 'PENDING';
```

---

### 3.8 Missing Students Tables

#### `missing_tasks`
```sql
PRIMARY KEY (id)

-- Church-scoped by status (Dashboard, Lists)
CREATE INDEX idx_missing_tasks_church_status 
ON missing_tasks (church_id, status, due_date) 
WHERE status IN ('PENDING', 'IN_PROGRESS');

-- Assignee's tasks (via missing_assignees join)

-- Date range queries
CREATE INDEX idx_missing_tasks_due_date ON missing_tasks (church_id, due_date) 
WHERE due_date IS NOT NULL;
```

#### `missing_assignees`
```sql
PRIMARY KEY (id)
UNIQUE (missing_task_id, user_id)

-- User's assigned tasks (My Missing Students)
CREATE INDEX idx_missing_assignees_user_status 
ON missing_assignees (user_id, is_completed, missing_task_id);

-- Task's assignees
CREATE INDEX idx_missing_assignees_task ON missing_assignees (missing_task_id);
```

#### `missing_task_members`
```sql
PRIMARY KEY (id)
UNIQUE (missing_task_id, member_id)

-- Task's members
CREATE INDEX idx_missing_task_members_task ON missing_task_members (missing_task_id);

-- Member's missing tasks
CREATE INDEX idx_missing_task_members_member ON missing_task_members (member_id);
```

---

### 3.9 Liturgy Table

#### `liturgy_contents`
```sql
PRIMARY KEY (id)

-- Type + Season queries (Presentation mode)
CREATE INDEX idx_liturgy_content_type_season 
ON liturgy_contents (church_id, content_type, season, is_active) 
WHERE is_active = true;

-- Coptic date lookup (Daily readings)
CREATE INDEX idx_liturgy_coptic_date 
ON liturgy_contents (church_id, coptic_month, coptic_day, content_type) 
WHERE is_active = true;

-- Display order
CREATE INDEX idx_liturgy_display_order 
ON liturgy_contents (church_id, content_type, display_order);
```

---

### 3.10 Synaxarion Tables

#### `feasts`
```sql
PRIMARY KEY (id)

-- Coptic date lookup (Today's feast)
CREATE INDEX idx_feasts_coptic_date ON feasts (church_id, coptic_month, coptic_day);

-- Type filter
CREATE INDEX idx_feasts_type ON feasts (feast_type);
```

#### `fasts`
```sql
PRIMARY KEY (id)

-- Date range (Current fast)
CREATE INDEX idx_fasts_date_range ON fasts (church_id, start_month, start_day, end_month, end_day);

-- Type filter
CREATE INDEX idx_fasts_type ON fasts (fast_type);
```

#### `saint_profiles`
```sql
PRIMARY KEY (id)

-- Coptic date lookup (Today's saint)
CREATE INDEX idx_saints_coptic_date ON saint_profiles (church_id, coptic_month, coptic_day);

-- Name search (Full text)
ALTER TABLE saint_profiles ADD COLUMN search_vector tsvector 
GENERATED ALWAYS AS (to_tsvector('arabic', coalesce(name,'') || ' ' || coalesce(biography,''))) STORED;
CREATE INDEX idx_saints_search ON saint_profiles USING GIN (search_vector);
```

---

### 3.11 Deacons Website Tables

#### `pages`
```sql
PRIMARY KEY (id)
UNIQUE (church_id, slug)

-- Published pages
CREATE INDEX idx_pages_church_published ON pages (church_id, is_published) WHERE is_published = true;
```

#### `news`
```sql
PRIMARY KEY (id)

-- Published news ordered by date
CREATE INDEX idx_news_church_published ON news (church_id, is_published, published_at DESC) 
WHERE is_published = true;
```

---

### 3.12 Shared Tables

#### `notifications`
```sql
PRIMARY KEY (id)

-- User's notifications (In-app notification center)
CREATE INDEX idx_notifications_user_status 
ON notifications (church_id, user_id, status, created_at DESC);

-- Broadcast notifications (user_id IS NULL)
CREATE INDEX idx_notifications_broadcast 
ON notifications (church_id, created_at DESC) WHERE user_id IS NULL;

-- Pending sends (Background job)
CREATE INDEX idx_notifications_pending 
ON notifications (status, created_at) WHERE status = 'PENDING';

-- Channel-specific
CREATE INDEX idx_notifications_channel ON notifications (channel, status) WHERE status = 'PENDING';
```

#### `activity_logs` (High Volume - Time Series)
```sql
PRIMARY KEY (id)

-- Church-scoped time-range queries (Audit reports)
CREATE INDEX idx_activity_logs_church_time 
ON activity_logs (church_id, created_at DESC);

-- User's activity
CREATE INDEX idx_activity_logs_user_time 
ON activity_logs (user_id, created_at DESC) WHERE user_id IS NOT NULL;

-- Resource audit trail
CREATE INDEX idx_activity_logs_resource 
ON activity_logs (resource_type, resource_id, created_at DESC) WHERE resource_id IS NOT NULL;

-- Action type filter
CREATE INDEX idx_activity_logs_action ON activity_logs (action, created_at DESC);

-- ============================================================
-- BRIN INDEX FOR LARGE TIME-SERIES TABLE
-- ============================================================
-- ActivityLog grows indefinitely, BRIN is more space-efficient
-- for time-ordered data with correlation to physical storage
CREATE INDEX idx_activity_logs_brin_created ON activity_logs USING BRIN (created_at);

-- JSONB metadata queries (GIN)
CREATE INDEX idx_activity_logs_metadata ON activity_logs USING GIN (old_data, new_data);
```

#### `settings`
```sql
PRIMARY KEY (id)
UNIQUE (church_id, key)

-- Group filter
CREATE INDEX idx_settings_group ON settings (church_id, group_key);
```

---

## 4. Index Maintenance Strategy - صيانة الفهارس

### 4.1 Monitoring Queries

```sql
-- Index usage statistics
SELECT 
    schemaname, tablename, indexname, 
    idx_tup_read, idx_tup_fetch, idx_scan
FROM pg_stat_user_indexes
WHERE schemaname = 'public'
ORDER BY idx_scan DESC;

-- Unused indexes (candidates for removal)
SELECT 
    schemaname, tablename, indexname, 
    pg_size_pretty(pg_relation_size(indexrelid)) as size
FROM pg_stat_user_indexes
WHERE idx_scan = 0 AND schemaname = 'public'
ORDER BY pg_relation_size(indexrelid) DESC;

-- Index bloat
SELECT 
    schemaname, tablename, indexname,
    pg_size_pretty(pg_relation_size(indexrelid)) as size,
    round(100 * (pg_relation_size(indexrelid) - pg_relation_size(indrelid)) / 
          nullif(pg_relation_size(indexrelid), 0), 2) as bloat_pct
FROM pg_stat_user_indexes
WHERE schemaname = 'public'
ORDER BY bloat_pct DESC;
```

### 4.2 Maintenance Schedule

| المهمة | التكرار | الأمر |
|---------|---------|------|
| **ANALYZE** | يومي (autovacuum) | تلقائي |
| **VACUUM** | يومي (autovacuum) | تلقائي |
| **REINDEX CONCURRENTLY** | أسبوعي للفهرس المنتفخة | `REINDEX INDEX CONCURRENTLY idx_name` |
| **Statistics Update** | بعد bulk operations | `ANALYZE table_name` |
| **Unused Index Review** | شهري | Query above |

### 4.3 Index Naming Convention

```sql
-- Pattern: idx_{table}_{columns}_{type?}
-- Examples:
idx_members_church_active_archived
idx_members_church_national_id_hash
uq_members_church_national_id_hash
idx_attendance_records_session_status
idx_activity_logs_church_time_brin
```

---

## 5. Performance Benchmarks - معايير الأداء المستهدفة

| الاستعلام | الفهرس المستخدم | الهدف (p95) |
|-----------|----------------|-------------|
| Member list with filters | `idx_members_church_active_archived` + filters | < 50ms |
| Member search by name | `idx_members_search_vector` (GIN) | < 100ms |
| Member lookup by national ID | `uq_members_church_national_id_hash` | < 5ms |
| Member lookup by mobile | `idx_members_church_mobile` | < 5ms |
| Attendance session records | `idx_attendance_records_session` | < 30ms |
| Member attendance history | `idx_attendance_records_member` | < 30ms |
| Exam grades (results) | `idx_grades_exam` + `idx_grades_member` | < 50ms |
| Upcoming events (30 days) | `idx_events_upcoming` | < 20ms |
| Calendar month view | `idx_event_occurrences_date` | < 30ms |
| User's missing tasks | `idx_missing_assignees_user_status` | < 20ms |
| Liturgy daily content | `idx_liturgy_coptic_date` | < 10ms |
| Synaxarion daily | `idx_feasts_coptic_date` + `idx_saints_coptic_date` | < 10ms |
| Activity log audit | `idx_activity_logs_church_time` + BRIN | < 100ms |
| Notification center | `idx_notifications_user_status` | < 30ms |

---

## 6. PostgreSQL Configuration Recommendations

```postgresql
# postgresql.conf optimizations for indexing performance

# Memory (adjust based on RAM)
shared_buffers = 25% of RAM           # e.g., 4GB for 16GB RAM
effective_cache_size = 75% of RAM     # e.g., 12GB for 16GB RAM
work_mem = 64MB                       # Per operation (sort, hash, bitmap)
maintenance_work_mem = 1GB            # For VACUUM, CREATE INDEX

# Parallelism
max_parallel_workers_per_gather = 4
max_parallel_workers = 8
parallel_setup_cost = 1000
parallel_tuple_cost = 0.1

# Autovacuum (Critical for index health)
autovacuum = on
autovacuum_max_workers = 4
autovacuum_naptime = 30s
autovacuum_vacuum_threshold = 50
autovacuum_vacuum_scale_factor = 0.1
autovacuum_analyze_threshold = 50
autovacuum_analyze_scale_factor = 0.05

# For large tables (activity_logs)
autovacuum_vacuum_cost_delay = 10ms
autovacuum_vacuum_cost_limit = 1000

# WAL
wal_level = replica
max_wal_senders = 10
wal_keep_size = 1GB

# Logging (for slow query detection)
log_min_duration_statement = 100ms
log_statement = 'none'
log_duration = off
```

---

## 7. Migration Considerations - اعتبارات الترحيل

### 7.1 Creating Indexes on Production (CONCURRENTLY)

```sql
-- ALWAYS use CONCURRENTLY for production tables
CREATE INDEX CONCURRENTLY idx_members_church_active_archived 
ON members (church_id, is_active, is_archived, created_at DESC)
WHERE is_archived = false;

-- For unique constraints
CREATE UNIQUE INDEX CONCURRENTLY uq_members_church_national_id_hash 
ON members (church_id, national_id_hash)
WHERE national_id_hash IS NOT NULL;

-- Then add constraint using the index
ALTER TABLE members 
ADD CONSTRAINT uq_members_church_national_id_hash 
UNIQUE USING INDEX uq_members_church_national_id_hash;
```

### 7.2 Dropping Indexes

```sql
-- Use CONCURRENTLY to avoid locks
DROP INDEX CONCURRENTLY IF EXISTS idx_old_name;
```

---

## 8. Summary - ملخص الفهارس الحرجة

| الجدول | الفهارس الحرجة (Must Have) | الفهارس الداعمة (Nice to Have) |
|--------|---------------------------|-------------------------------|
| **members** | church_active_archived, national_id_hash, mobile, search_vector | name_search, birthday, gender, marital, education, work, created_at, updated_at, deacon |
| **attendance_records** | session, member | status, marked_by |
| **grades** | exam, member, score | - |
| **events** | church_date, upcoming, calendar_type | created_by, residents |
| **event_occurrences** | date, event_date | - |
| **missing_assignees** | user_status | task |
| **liturgy_contents** | type_season, coptic_date | display_order |
| **activity_logs** | church_time (BRIN), user_time, resource, action | metadata (GIN) |
| **notifications** | user_status, broadcast, pending, channel | - |

---

*تم إنشاؤه في: 2026-11-27 | Phase 05 - Database Design*