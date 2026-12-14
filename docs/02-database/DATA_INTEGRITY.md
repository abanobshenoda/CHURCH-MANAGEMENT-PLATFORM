# Data Integrity - قواعد سلامة البيانات

> **المرحلة**: Phase 05 - Database Design
> **التاريخ**: 2026-11-27
> **الحالة**: مسودة للمراجعة
> **الأساس**: DATABASE_SCHEMA.md، RELATIONSHIPS.md، INDEXING_STRATEGY.md

---

## 1. Overview - نظرة عامة

هذا المستند يوثق جميع قواعد سلامة البيانات (Data Integrity Rules) المطبقة على مستويين:
1. **Database Level** - CHECK Constraints، Triggers، Foreign Keys، Unique Constraints
2. **Application Level** - Zod Validation Schemas، Business Logic في Services

الهدف: ضمان **Consistency** و **Validity** للبيانات في جميع السيناريوهات.

---

## 2. Database-Level Constraints - قيود مستوى قاعدة البيانات

### 2.1 CHECK Constraints - قيود التحقق

#### Members Table

```sql
-- Behavior degree range (0-100)
ALTER TABLE members ADD CONSTRAINT ck_members_behavior_degree 
CHECK (behavior_degree >= 0 AND behavior_degree <= 100);

-- Mobile format (Egyptian: 11 digits starting with 01)
ALTER TABLE members ADD CONSTRAINT ck_members_mobile_format 
CHECK (mobile IS NULL OR mobile ~ '^01[0-9]{9}$');

-- National ID format (14 digits if provided)
ALTER TABLE members ADD CONSTRAINT ck_members_national_id_format 
CHECK (national_id IS NULL OR national_id ~ '^[0-9]{14}$');

-- Email format
ALTER TABLE members ADD CONSTRAINT ck_members_email_format 
CHECK (email IS NULL OR email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$');

-- Birth date not in future, not too old (< 120 years)
ALTER TABLE members ADD CONSTRAINT ck_members_birth_date_range 
CHECK (birth_date IS NULL OR (birth_date <= CURRENT_DATE AND birth_date >= CURRENT_DATE - INTERVAL '120 years'));

-- Full name not empty
ALTER TABLE members ADD CONSTRAINT ck_members_full_name_not_empty 
CHECK (first_name IS NOT NULL AND first_name <> '');

-- Address fields consistency (if city provided, area should be too)
ALTER TABLE members ADD CONSTRAINT ck_members_address_consistency 
CHECK (city IS NULL OR area IS NOT NULL);

-- Coordinates validity
ALTER TABLE members ADD CONSTRAINT ck_members_coordinates 
CHECK (
  (latitude IS NULL AND longitude IS NULL) OR 
  (latitude BETWEEN -90 AND 90 AND longitude BETWEEN -180 AND 180)
);
```

#### Classes Table

```sql
-- Class name not empty
ALTER TABLE classes ADD CONSTRAINT ck_classes_name_not_empty 
CHECK (name IS NOT NULL AND name <> '');
```

#### Events Table

```sql
-- End date >= Start date
ALTER TABLE events ADD CONSTRAINT ck_events_date_range 
CHECK (end_date IS NULL OR end_date >= start_date);

-- End time >= Start time (if both provided and not all-day)
ALTER TABLE events ADD CONSTRAINT ck_events_time_range 
CHECK (
  is_all_day = true OR 
  end_time IS NULL OR 
  start_time IS NULL OR 
  end_time >= start_time
);

-- Repeat interval positive
ALTER TABLE events ADD CONSTRAINT ck_events_repeat_interval 
CHECK (repeat_interval IS NULL OR repeat_interval > 0);

-- Attendance mode valid values
ALTER TABLE events ADD CONSTRAINT ck_events_attendance_mode 
CHECK (attendance_mode IN ('ALL', 'CLASSES', 'NONE'));

-- Target classes required if attendance_mode = 'CLASSES'
ALTER TABLE events ADD CONSTRAINT ck_events_target_classes 
CHECK (
  attendance_mode <> 'CLASSES' OR 
  (attendance_mode = 'CLASSES' AND array_length(target_class_ids, 1) > 0)
);
```

#### Attendance Session

```sql
-- End time >= Start time
ALTER TABLE attendance_sessions ADD CONSTRAINT ck_attendance_session_time 
CHECK (end_time IS NULL OR end_time >= start_time);
```

#### Academic Period

```sql
-- End date >= Start date
ALTER TABLE academic_periods ADD CONSTRAINT ck_academic_period_date_range 
CHECK (end_date >= start_date);

-- Periods don't overlap within same academic year (Trigger needed, not simple CHECK)
```

#### Exams Table

```sql
-- Max score > Min score
ALTER TABLE exams ADD CONSTRAINT ck_exams_score_range 
CHECK (max_score > min_score);

-- Weight positive
ALTER TABLE exams ADD CONSTRAINT ck_exams_weight_positive 
CHECK (weight > 0);

-- Term valid values
ALTER TABLE exams ADD CONSTRAINT ck_exams_term 
CHECK (term IN ('FIRST_TERM', 'SECOND_TERM', 'FINAL', 'MIDTERM', 'QUIZ'));
```

#### Grades Table

```sql
-- Score within exam range
ALTER TABLE grades ADD CONSTRAINT ck_grades_score_range 
CHECK (score >= 0);  -- Upper bound checked via exam max_score in application

-- No duplicate grade per exam per member (Unique constraint handles this)
```

#### Correction Requests

```sql
-- New score within valid range (if provided)
ALTER TABLE correction_requests ADD CONSTRAINT ck_correction_new_score 
CHECK (new_score IS NULL OR new_score >= 0);

-- Status valid values
ALTER TABLE correction_requests ADD CONSTRAINT ck_correction_status 
CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED'));
```

#### Missing Tasks

```sql
-- Status valid values
ALTER TABLE missing_tasks ADD CONSTRAINT ck_missing_task_status 
CHECK (status IN ('PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'));

-- Due date not before creation (if provided)
ALTER TABLE missing_tasks ADD CONSTRAINT ck_missing_task_due_date 
CHECK (due_date IS NULL OR due_date >= created_at::date);

-- Repeat interval positive
ALTER TABLE missing_tasks ADD CONSTRAINT ck_missing_task_repeat_interval 
CHECK (NOT is_repeated OR repeat_pattern IS NOT NULL);
```

#### Liturgy Content

```sql
-- Coptic month range (1-13)
ALTER TABLE liturgy_contents ADD CONSTRAINT ck_liturgy_coptic_month 
CHECK (coptic_month IS NULL OR (coptic_month BETWEEN 1 AND 13));

-- Coptic day range (1-30)
ALTER TABLE liturgy_contents ADD CONSTRAINT ck_liturgy_coptic_day 
CHECK (coptic_day IS NULL OR (coptic_day BETWEEN 1 AND 30));

-- Content type valid
ALTER TABLE liturgy_contents ADD CONSTRAINT ck_liturgy_content_type 
CHECK (content_type IN (
  'LITURGY_PRAYER', 'READING_PASTORAL', 'READING_PAULINE', 
  'READING_CATHOLIC', 'READING_ACTS', 'SYNTAXARION', 'HYMN',
  'DOXOLOGY', 'RESPONSORIAL', 'SERMON', 'ANNOUNCEMENT'
));
```

#### Feasts

```sql
-- Coptic date ranges
ALTER TABLE feasts ADD CONSTRAINT ck_feasts_coptic_month 
CHECK (coptic_month BETWEEN 1 AND 13);
ALTER TABLE feasts ADD CONSTRAINT ck_feasts_coptic_day 
CHECK (coptic_day BETWEEN 1 AND 30);
```

#### Fasts

```sql
-- Date ranges valid
ALTER TABLE fasts ADD CONSTRAINT ck_fasts_month_day 
CHECK (
  start_month BETWEEN 1 AND 13 AND
  start_day BETWEEN 1 AND 30 AND
  end_month BETWEEN 1 AND 13 AND
  end_day BETWEEN 1 AND 30
);
```

#### Saint Profiles

```sql
-- Coptic date ranges
ALTER TABLE saint_profiles ADD CONSTRAINT ck_saints_coptic_month 
CHECK (coptic_month BETWEEN 1 AND 13);
ALTER TABLE saint_profiles ADD CONSTRAINT ck_saints_coptic_day 
CHECK (coptic_day BETWEEN 1 AND 30);
```

#### Notifications

```sql
-- Type valid
ALTER TABLE notifications ADD CONSTRAINT ck_notifications_type 
CHECK (type IN ('IN_APP', 'EMAIL', 'WHATSAPP', 'PUSH'));

-- Status valid
ALTER TABLE notifications ADD CONSTRAINT ck_notifications_status 
CHECK (status IN ('PENDING', 'SENT', 'FAILED', 'READ'));

-- Channel valid
ALTER TABLE notifications ADD CONSTRAINT ck_notifications_channel 
CHECK (channel IN ('EMAIL', 'WHATSAPP', 'PUSH', 'IN_APP'));
```

#### Activity Logs

```sql
-- Action not empty
ALTER TABLE activity_logs ADD CONSTRAINT ck_activity_logs_action 
CHECK (action IS NOT NULL AND action <> '');

-- Resource type not empty
ALTER TABLE activity_logs ADD CONSTRAINT ck_activity_logs_resource_type 
CHECK (resource_type IS NOT NULL AND resource_type <> '');
```

#### Settings

```sql
-- Group valid
ALTER TABLE settings ADD CONSTRAINT ck_settings_group 
CHECK (group_key IN ('GENERAL', 'ACADEMIC', 'NOTIFICATION', 'APPEARANCE'));
```

---

### 2.2 Foreign Key Constraints with Actions

```sql
-- All FKs use appropriate CASCADE/SET NULL/RESTRICT
-- Already defined in Prisma schema, but here's the SQL equivalent:

-- User -> Church (CASCADE)
ALTER TABLE users ADD CONSTRAINT fk_users_church 
FOREIGN KEY (church_id) REFERENCES churches(id) ON DELETE CASCADE;

-- Member -> Church (CASCADE)
ALTER TABLE members ADD CONSTRAINT fk_members_church 
FOREIGN KEY (church_id) REFERENCES churches(id) ON DELETE CASCADE;

-- Member -> FamilyMember (CASCADE, unique member_id)
ALTER TABLE family_members ADD CONSTRAINT fk_family_members_member 
FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE;

-- Class -> User (Owner, SET NULL)
ALTER TABLE classes ADD CONSTRAINT fk_classes_owner 
FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE SET NULL;
ALTER TABLE classes ADD CONSTRAINT fk_classes_controller 
FOREIGN KEY (controller_id) REFERENCES users(id) ON DELETE SET NULL;

-- Event -> CalendarType (RESTRICT)
ALTER TABLE events ADD CONSTRAINT fk_events_calendar_type 
FOREIGN KEY (calendar_type_id) REFERENCES calendar_types(id) ON DELETE RESTRICT;

-- AttendanceSession -> Event (SET NULL)
ALTER TABLE attendance_sessions ADD CONSTRAINT fk_attendance_sessions_event 
FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE SET NULL;

-- Grade -> Exam (CASCADE), Member (CASCADE)
ALTER TABLE grades ADD CONSTRAINT fk_grades_exam 
FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE;
ALTER TABLE grades ADD CONSTRAINT fk_grades_member 
FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE;

-- All other FKs follow similar patterns
```

---

### 2.3 Unique Constraints Summary

| الجدول | القيد | الأعمدة | السبب |
|----------|--------|---------|-------|
| `users` | email | `email` | تسجيل دخول فريد |
| `roles` | name | `name` | أدوار فريدة |
| `permissions` | resource_action | `resource, action` | صلاحيات فريدة |
| `user_roles` | user_role | `user_id, role_id` | لا تكرار تعيين دور |
| `role_permissions` | role_permission | `role_id, permission_id` | لا تكرار صلاحية لدور |
| `user_permission_overrides` | user_permission | `user_id, permission_id` | تجاوز واحد لكل صلاحية |
| `refresh_tokens` | token_hash | `token_hash` | توكن فريد |
| `members` | church_national_id | `church_id, national_id_hash` | رقم قومي فريد لكل كنيسة |
| `member_classes` | member_class | `member_id, class_id` | لا تسجيل مزدوج |
| `class_teachers` | class_teacher | `class_id, user_id` | معلم واحد لكل فصل |
| `family_members` | member | `member_id` | عضو في عائلة واحدة فقط |
| `event_occurrences` | event_date | `event_id, date` | حدث واحد لكل تاريخ |
| `attendance_records` | session_member | `session_id, member_id` | سجل حضور واحد |
| `academic_periods` | - | - | (لا يوجد unique إضافي) |
| `exam_classes` | exam_class | `exam_id, class_id` | فصل واحد لكل امتحان |
| `grades` | exam_member | `exam_id, member_id` | درجة واحدة لكل عضو في امتحان |
| `correction_requests` | - | - | (يمكن أن يكون متعدد للعضو نفسه في امتحان مختلف) |
| `missing_assignees` | task_user | `missing_task_id, user_id` | مستخدم واحد لكل مهمة |
| `missing_task_members` | task_member | `missing_task_id, member_id` | عضو واحد لكل مهمة |
| `pages` | church_slug | `church_id, slug` | صفحة فريدة لكل كنيسة |
| `settings` | church_key | `church_id, key` | إعداد واحد لكل مفتاح |

---

## 3. Triggers - المشغلات (Triggers)

### 3.1 Updated At Trigger (Automatic)

```sql
-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply to all tables with updated_at
CREATE TRIGGER update_churches_updated_at BEFORE UPDATE ON churches
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_members_updated_at BEFORE UPDATE ON members
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ... repeat for all tables with updated_at
-- Prisma handles this via @updatedAt, but DB trigger is safety net
```

### 3.2 Academic Period Non-Overlap Trigger

```sql
CREATE OR REPLACE FUNCTION check_academic_period_overlap()
RETURNS TRIGGER AS $$
DECLARE
    overlapping_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO overlapping_count
    FROM academic_periods
    WHERE academic_year_id = NEW.academic_year_id
      AND id <> COALESCE(NEW.id, '00000000-0000-0000-0000-000000000000'::uuid)
      AND NOT (NEW.end_date < start_date OR NEW.start_date > end_date);
    
    IF overlapping_count > 0 THEN
        RAISE EXCEPTION 'Academic periods cannot overlap within the same academic year';
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_academic_period_overlap
    BEFORE INSERT OR UPDATE ON academic_periods
    FOR EACH ROW EXECUTE FUNCTION check_academic_period_overlap();
```

### 3.3 Single Current Academic Year Trigger

```sql
CREATE OR REPLACE FUNCTION ensure_single_current_academic_year()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.is_current = true THEN
        UPDATE academic_years 
        SET is_current = false, updated_at = NOW()
        WHERE church_id = NEW.church_id 
          AND is_current = true 
          AND id <> COALESCE(NEW.id, '00000000-0000-0000-0000-000000000000'::uuid);
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_single_current_academic_year
    BEFORE INSERT OR UPDATE ON academic_years
    FOR EACH ROW EXECUTE FUNCTION ensure_single_current_academic_year();
```

### 3.4 Member National ID Hash Trigger

```sql
CREATE OR REPLACE FUNCTION hash_national_id()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.national_id IS NOT NULL AND NEW.national_id <> '' THEN
        -- Use SHA-256 with salt (salt stored in app config)
        NEW.national_id_hash := encode(
            digest(NEW.national_id || current_setting('app.national_id_salt'), 'sha256'), 
            'hex'
        );
    ELSE
        NEW.national_id_hash := NULL;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_hash_national_id
    BEFORE INSERT OR UPDATE ON members
    FOR EACH ROW EXECUTE FUNCTION hash_national_id();
```

### 3.5 Full Name Generation Trigger

```sql
CREATE OR REPLACE FUNCTION generate_full_name()
RETURNS TRIGGER AS $$
BEGIN
    NEW.full_name := CONCAT_WS(' ', 
        NEW.first_name, 
        NEW.second_name, 
        NEW.third_name, 
        NEW.fourth_name
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_generate_full_name
    BEFORE INSERT OR UPDATE ON members
    FOR EACH ROW EXECUTE FUNCTION generate_full_name();
```

### 3.6 Member Class Transfer History Trigger

```sql
-- When member leaves a class, keep history (don't delete, just mark)
-- This is handled by application logic (soft delete), but trigger ensures:
CREATE OR REPLACE FUNCTION log_member_class_transfer()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'DELETE' THEN
        INSERT INTO member_class_transfers (
            member_id, from_class_id, to_class_id, transferred_by, transferred_at
        ) VALUES (
            OLD.member_id, OLD.class_id, NULL, 
            current_setting('app.current_user_id', true)::uuid, 
            NOW()
        );
    ELSIF TG_OP = 'INSERT' AND EXISTS (
        SELECT 1 FROM member_classes 
        WHERE member_id = NEW.member_id AND class_id <> NEW.class_id
    ) THEN
        INSERT INTO member_class_transfers (
            member_id, from_class_id, to_class_id, transferred_by, transferred_at
        ) VALUES (
            NEW.member_id, 
            (SELECT class_id FROM member_classes WHERE member_id = NEW.member_id AND class_id <> NEW.class_id LIMIT 1),
            NEW.class_id,
            current_setting('app.current_user_id', true)::uuid,
            NOW()
        );
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Requires member_class_transfers table for history
```

### 3.7 Grade Validation Trigger (Cross-table)

```sql
CREATE OR REPLACE FUNCTION validate_grade_score()
RETURNS TRIGGER AS $$
DECLARE
    exam_max NUMERIC;
    exam_min NUMERIC;
BEGIN
    IF TG_OP IN ('INSERT', 'UPDATE') THEN
        SELECT max_score, min_score INTO exam_max, exam_min
        FROM exams WHERE id = NEW.exam_id;
        
        IF NEW.score < exam_min OR NEW.score > exam_max THEN
            RAISE EXCEPTION 'Grade score %.2f out of range [%.2f, %.2f]', NEW.score, exam_min, exam_max;
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_validate_grade_score
    BEFORE INSERT OR UPDATE ON grades
    FOR EACH ROW EXECUTE FUNCTION validate_grade_score();
```

### 3.8 Activity Log Auto-Populate Trigger

```sql
CREATE OR REPLACE FUNCTION auto_populate_activity_log()
RETURNS TRIGGER AS $$
DECLARE
    v_action TEXT;
    v_old_data JSONB;
    v_new_data JSONB;
BEGIN
    -- Determine action
    IF TG_OP = 'INSERT' THEN
        v_action := 'CREATE';
        v_old_data := NULL;
        v_new_data := to_jsonb(NEW);
    ELSIF TG_OP = 'UPDATE' THEN
        v_action := 'UPDATE';
        v_old_data := to_jsonb(OLD);
        v_new_data := to_jsonb(NEW);
    ELSIF TG_OP = 'DELETE' THEN
        v_action := 'DELETE';
        v_old_data := to_jsonb(OLD);
        v_new_data := NULL;
    END IF;
    
    -- Skip for certain tables (high volume, low audit value)
    IF TG_TABLE_NAME IN ('activity_logs', 'notifications', 'refresh_tokens') THEN
        RETURN NEW;
    END IF;
    
    -- Get current user from session variable
    DECLARE
        v_user_id UUID := current_setting('app.current_user_id', true)::uuid;
        v_church_id UUID := current_setting('app.current_church_id', true)::uuid;
        v_ip TEXT := current_setting('app.client_ip', true);
        v_ua TEXT := current_setting('app.user_agent', true);
    BEGIN
        INSERT INTO activity_logs (church_id, user_id, action, resource_type, resource_id, old_data, new_data, ip_address, user_agent)
        VALUES (v_church_id, v_user_id, v_action, TG_TABLE_NAME, 
                COALESCE(NEW.id, OLD.id), v_old_data, v_new_data, v_ip, v_ua);
    EXCEPTION WHEN OTHERS THEN
        -- Don't break main operation if audit fails
        RAISE NOTICE 'Activity log failed: %', SQLERRM;
    END;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to critical tables only (not all tables to avoid overhead)
CREATE TRIGGER trg_audit_members AFTER INSERT OR UPDATE OR DELETE ON members
    FOR EACH ROW EXECUTE FUNCTION auto_populate_activity_log();

CREATE TRIGGER trg_audit_grades AFTER INSERT OR UPDATE OR DELETE ON grades
    FOR EACH ROW EXECUTE FUNCTION auto_populate_activity_log();

CREATE TRIGGER trg_audit_attendance AFTER INSERT OR UPDATE OR DELETE ON attendance_records
    FOR EACH ROW EXECUTE FUNCTION auto_populate_activity_log();

-- ... other critical tables
```

### 3.9 Family Auto-Complete Trigger (When Father Added)

```sql
CREATE OR REPLACE FUNCTION auto_add_family_members()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' AND NEW.role_in_family = 'FATHER' THEN
        -- Logic: Find members with same family_id where role is SON/DAUGHTER
        -- and copy father's address/phone to them
        -- This is complex business logic, better in application service
        -- Trigger here just ensures data consistency
        UPDATE members
        SET city = NEW.city, area = NEW.area, street = NEW.street,
            property_number = NEW.property_number, floor = NEW.floor,
            apartment = NEW.apartment, telephone = NEW.telephone
        WHERE id IN (
            SELECT m.id FROM members m
            JOIN family_members fm ON m.id = fm.member_id
            WHERE fm.family_id = NEW.family_id
              AND fm.role_in_family IN ('SON', 'DAUGHTER')
              AND m.id <> NEW.member_id
        );
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_auto_family_address
    AFTER INSERT ON family_members
    FOR EACH ROW WHEN (NEW.role_in_family = 'FATHER')
    EXECUTE FUNCTION auto_add_family_members();
```

---

## 4. Application-Level Validation (Zod Schemas) - التحقق على مستوى التطبيق

### 4.1 Member Validation Schemas

```typescript
// packages/api-types/src/members/member.dto.ts
import { z } from 'zod';

// National ID Validation (Egyptian)
export const egyptianNationalIdSchema = z.string()
  .length(14, 'الرقم القومي يجب أن يكون 14 رقم')
  .regex(/^[0-9]{14}$/, 'الرقم القومي يجب أن يحتوي على أرقام فقط')
  .refine((id) => validateEgyptianNationalId(id), 'رقم قومي غير صحيح');

function validateEgyptianNationalId(id: string): boolean {
  // Century: 2=1900s, 3=2000s
  const century = parseInt(id[0]);
  if (![2, 3].includes(century)) return false;
  
  // Birth date: YYMMDD
  const year = parseInt(id.slice(1, 3)) + (century === 2 ? 1900 : 2000);
  const month = parseInt(id.slice(3, 5));
  const day = parseInt(id.slice(5, 7));
  
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return false;
  }
  
  // Governorate code (positions 7-8): 01-35
  const gov = parseInt(id.slice(7, 9));
  if (gov < 1 || gov > 35) return false;
  
  // Gender: odd=male, even=female (position 12)
  const genderDigit = parseInt(id[12]);
  
  // Check digit (position 13) - simplified validation
  // Full algorithm requires weighted sum
  return true;
}

// Mobile Validation (Egyptian)
export const egyptianMobileSchema = z.string()
  .regex(/^01[0-9]{9}$/, 'رقم الموبايل يجب أن يبدأ بـ 01 ويحتوي على 11 رقم');

// Member Creation (14-step timeline)
export const memberCreateSchema = z.object({
  // Step 1: Image
  imageUrl: z.string().url().optional().nullable(),
  
  // Step 2: Names
  firstName: z.string().min(1, 'الاسم الأول مطلوب').max(100),
  secondName: z.string().max(100).optional(),
  thirdName: z.string().max(100).optional(),
  fourthName: z.string().max(100).optional(),
  
  // Step 3: National ID
  hasNationalId: z.boolean(),
  nationalId: z.string().optional().nullable(),
  birthDate: z.coerce.date().optional().nullable(),
  gender: z.enum(['MALE', 'FEMALE']).optional(),
  
  // Step 4: Address
  city: z.string().max(100).optional(),
  area: z.string().max(100).optional(),
  street: z.string().max(255).optional(),
  propertyNumber: z.string().max(50).optional(),
  floor: z.string().max(50).optional(),
  apartment: z.string().max(50).optional(),
  distinctiveFeatures: z.string().optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  
  // Step 5: Contact
  mobile: egyptianMobileSchema.optional().nullable(),
  telephone: z.string().max(50).optional().nullable(),
  email: z.string().email('بريد إلكتروني غير صحيح').optional().nullable(),
  otherPhones: z.array(z.string()).optional(),
  
  // Step 6: Classes
  classIds: z.array(z.string().uuid()).optional(),
  
  // Step 7: Education
  educationType: z.string().max(100).optional(),
  qualifications: z.string().max(255).optional(),
  studyPlace: z.string().max(255).optional(),
  studyYear: z.string().max(50).optional(),
  
  // Step 8: Work
  workType: z.string().max(100).optional(),
  workPlace: z.string().max(255).optional(),
  
  // Step 9: Spiritual
  isDeacon: z.boolean().default(false),
  deaconRank: z.enum([
    'EPSALTOS', 'ARCHIDEACON', 'HYPODIACON', 'DIACON',
    'PRIEST', 'HEGUMEN', 'BISHOP', 'METROPOLITAN', 'PATRIARCH'
  ]).optional(),
  ordinationDate: z.coerce.date().optional().nullable(),
  donatingBishop: z.string().max(150).optional().nullable(),
  fatherOfConfession: z.string().max(150).optional().nullable(),
  
  // Step 10: Marital
  maritalStatus: z.enum(['SINGLE', 'MARRIED', 'WIDOW', 'DIVORCED']).default('SINGLE'),
  
  // Step 11: Behavior
  behaviorDegree: z.number().int().min(0).max(100).default(10),
  
  // Step 12: Notes
  notes: z.string().optional(),
  
  // Step 13-14: Family (handled separately)
}).refine((data) => {
  // If hasNationalId=true, nationalId required and birthDate/gender auto-derived
  if (data.hasNationalId && !data.nationalId) return false;
  if (!data.hasNationalId && (!data.birthDate || !data.gender)) return false;
  return true;
}, { message: 'بيانات الهوية غير مكتملة', path: ['nationalId'] });

// Member Update (partial)
export const memberUpdateSchema = memberCreateSchema.partial();

// Member Filters
export const memberFiltersSchema = z.object({
  churchId: z.string().uuid(),
  classIds: z.array(z.string().uuid()).optional(),
  classExclusion: z.enum(['IN', 'NOT_IN', 'NONE']).optional(),
  gender: z.enum(['MALE', 'FEMALE']).optional(),
  hasImage: z.boolean().optional(),
  eventIds: z.array(z.string().uuid()).optional(),
  eventAttendance: z.enum(['ATTENDED', 'ABSENT', 'NONE']).optional(),
  missingStatus: z.enum(['PENDING', 'COMPLETED', 'NONE']).optional(),
  birthDateFrom: z.coerce.date().optional(),
  birthDateTo: z.coerce.date().optional(),
  ageFrom: z.number().int().min(0).optional(),
  ageTo: z.number().int().max(120).optional(),
  createdAtFrom: z.coerce.date().optional(),
  createdAtTo: z.coerce.date().optional(),
  updatedAtFrom: z.coerce.date().optional(),
  updatedAtTo: z.coerce.date().optional(),
  maritalStatus: z.enum(['SINGLE', 'MARRIED', 'WIDOW', 'DIVORCED']).optional(),
  hasPhone: z.boolean().optional(),
  phoneSearch: z.string().optional(),
  educationType: z.string().optional(),
  workType: z.string().optional(),
  isDeacon: z.boolean().optional(),
  hasNotes: z.boolean().optional(),
  oldMassAbsence: z.number().int().min(0).optional(),
  incompleteData: z.boolean().optional(),
  search: z.string().optional(),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});
```

### 4.2 Class Validation

```typescript
// packages/api-types/src/classes/class.dto.ts
export const classCreateSchema = z.object({
  name: z.string().min(1, 'اسم الفصل مطلوب').max(150),
  description: z.string().optional(),
  imageUrl: z.string().url().optional().nullable(),
  ownerId: z.string().uuid().optional().nullable(),
  controllerId: z.string().uuid().optional().nullable(),
  teacherIds: z.array(z.string().uuid()).optional(),
});

export const classUpdateSchema = classCreateSchema.partial();

export const classTransferSchema = z.object({
  fromClassId: z.string().uuid().nullable(), // null = not in any class
  toClassId: z.string().uuid(),
  memberIds: z.array(z.string().uuid()).min(1, 'اختر عضواً واحداً على الأقل'),
});
```

### 4.3 Event Validation

```typescript
// packages/api-types/src/events/event.dto.ts
export const eventCreateSchema = z.object({
  title: z.string().min(1, 'عنوان الفعالية مطلوب').max(255),
  description: z.string().optional(),
  imageUrl: z.string().url().optional().nullable(),
  calendarTypeId: z.string().uuid(),
  
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional().nullable(),
  startTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'وقت البداية غير صحيح').optional(),
  endTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'وقت النهاية غير صحيح').optional(),
  isAllDay: z.boolean().default(false),
  
  isRepeated: z.boolean().default(false),
  repeatPattern: z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY', 'CUSTOM']).optional(),
  repeatInterval: z.number().int().min(1).default(1),
  repeatDays: z.array(z.number().int().min(0).max(6)).optional(),
  
  attendanceMode: z.enum(['ALL', 'CLASSES', 'NONE']),
  targetClassIds: z.array(z.string().uuid()).optional(),
  
  locationName: z.string().max(255).optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  
  residentUserIds: z.array(z.string().uuid()).optional(),
}).refine((data) => {
  if (data.attendanceMode === 'CLASSES' && (!data.targetClassIds || data.targetClassIds.length === 0)) {
    return false;
  }
  if (data.endDate && data.endDate < data.startDate) return false;
  if (!data.isAllDay && data.startTime && data.endTime && data.endTime <= data.startTime) return false;
  return true;
}, { message: 'بيانات الفعالية غير صحيحة' });
```

### 4.4 Attendance Validation

```typescript
// packages/api-types/src/attendance/attendance.dto.ts
export const attendanceSessionCreateSchema = z.object({
  eventId: z.string().uuid().optional().nullable(),
  title: z.string().min(1).max(255),
  sessionDate: z.coerce.date(),
  startTime: z.coerce.date(),
  endTime: z.coerce.date().optional().nullable(),
  isKioskMode: z.boolean().default(false),
});

export const attendanceRecordSchema = z.object({
  sessionId: z.string().uuid(),
  memberId: z.string().uuid(),
  status: z.enum(['PRESENT', 'ABSENT', 'EXCUSED', 'LATE']),
  markedBy: z.string().uuid().optional().nullable(), // null = self scan
  notes: z.string().optional(),
});

export const attendanceKioskScanSchema = z.object({
  sessionId: z.string().uuid(),
  qrCode: z.string(), // Encrypted member ID or national ID hash
});
```

### 4.5 Exam & Grade Validation

```typescript
// packages/api-types/src/exams/exam.dto.ts
export const examCreateSchema = z.object({
  title: z.string().min(1).max(255),
  subjectId: z.string().uuid(),
  academicYearId: z.string().uuid(),
  term: z.enum(['FIRST_TERM', 'SECOND_TERM', 'FINAL', 'MIDTERM', 'QUIZ']),
  examDate: z.coerce.date(),
  maxScore: z.number().positive().default(100),
  minScore: z.number().min(0).default(50),
  weight: z.number().positive().default(1),
  classIds: z.array(z.string().uuid()).min(1, 'اختر فصلاً واحداً على الأقل'),
}).refine((data) => data.maxScore > data.minScore, {
  message: 'الدرجة القصوى يجب أن تكون أكبر من الدرجة الدنيا',
  path: ['maxScore'],
});

export const gradeEntrySchema = z.object({
  examId: z.string().uuid(),
  memberId: z.string().uuid(),
  score: z.number().min(0),
  notes: z.string().optional(),
});

export const gradeBulkEntrySchema = z.object({
  examId: z.string().uuid(),
  grades: z.array(z.object({
    memberId: z.string().uuid(),
    score: z.number().min(0),
    notes: z.string().optional(),
  })).min(1),
});

export const correctionRequestSchema = z.object({
  examId: z.string().uuid(),
  memberId: z.string().uuid(),
  newScore: z.number().min(0).optional(),
  reason: z.string().min(10, 'سبب التعديل يجب أن يكون 10 أحرف على الأقل'),
});
```

---

## 5. Business Logic Validation Rules - قواعد التحقق في منطق العمل

### 5.1 Member Business Rules

| القاعدة | الوصف | مستوى التنفيذ |
|----------|--------|--------------|
| **Unique National ID per Church** | لا يمكن أن يكون لعضوين نفس الرقم القومي في نفس الكنيسة | DB (Unique) + App |
| **Family Hierarchy** | أب واحد كحد أقصى، أم واحدة كحد أقصى لكل عائلة | App Service |
| **Auto Family Address** | عند إضافة أب، الأبناء يحصلون على نفس العنوان/الهاتف | Trigger + App |
| **Deacon Rank Requires Ordination Date** | إذا wasDeacon=true، ordinationDate مطلوب | App Validation |
| **Behavior Degree Default** | افتراضي 10، نطاق 0-100 | DB (Default + Check) |
| **Soft Delete Only** | لا حذف فعلي للأعضاء، فقط أرشفة | App Service + Middleware |

### 5.2 Class Business Rules

| القاعدة | الوصف |
|----------|--------|
| **Transfer Validation** | لا يمكن نقل عضو لفصل هو فيه بالفعل |
| **Capacity Check** | (إذا مفعلة) لا يتجاوز السعة القصوى |
| **Teacher Assignment** | معلم واحد يمكن أن يدرس فصولاً متعددة |
| **Owner Required** | كل فصل يجب أن يكون له Owner |

### 5.3 Event Business Rules

| القاعدة | الوصف |
|----------|--------|
| **Calendar Type Protected** | لا يمكن حذف نوع تقويم مستخدم في فعاليات |
| **Repeat Pattern Validation** | النمط المتكرر يجب أن يكون صحيحاً للمنطق |
| **Attendance Mode Consistency** | إذا CLASSES، targetClassIds مطلوبة |
| **Resident Permissions** | Residents يمكنهم تعديل الفعالية فقط |

### 5.4 Attendance Business Rules

| القاعدة | الوصف |
|----------|--------|
| **Session Uniqueness** | سجل واحد لكل (Session + Member) |
| **Kiosk Self-Scan** | markedBy = null للمسح الذاتي |
| **Closed Session** | جلسة مغلقة (isOpen=false) لا تقبل سجلات جديدة |
| **Retroactive Entry** | السماح بالتسجيل لجلسات سابقة (بضوابط) |

### 5.5 Exam & Grade Business Rules

| القاعدة | الوصف |
|----------|--------|
| **One Grade Per Exam Per Member** | درجة واحدة لكل عضو في كل امتحان |
| **Score Range** | الدرجة بين minScore و maxScore للامتحان |
| **Correction After Publish** | تعديل بعد النشر → CorrectionRequest مطلوب |
| **Bulk Entry Validation** | التحقق من جميع الدرجات قبل الحفظ |

### 5.6 Missing Students Business Rules

| القاعدة | الوصف |
|----------|--------|
| **Multi-Assignee Completion** | المهمة مكتملة فقط عند إكمال جميع المعينين |
| **Status Workflow** | PENDING → IN_PROGRESS → COMPLETED/CANCELLED |
| **Repeat Pattern** | نفس منطق تكرار الفعاليات |
| **Owner Assignment** | Owner واحد على الأقل مطلوب |

---

## 6. Data Migration Integrity - سلامة البيانات أثناء الترحيل

### 6.1 Pre-Migration Checks

```sql
-- Check for data that will violate new constraints
-- Run BEFORE applying migrations

-- 1. Duplicate national IDs
SELECT church_id, national_id_hash, COUNT(*)
FROM members
WHERE national_id_hash IS NOT NULL
GROUP BY church_id, national_id_hash
HAVING COUNT(*) > 1;

-- 2. Members in multiple families
SELECT member_id, COUNT(*)
FROM family_members
GROUP BY member_id
HAVING COUNT(*) > 1;

-- 3. Duplicate member-class enrollments
SELECT member_id, class_id, COUNT(*)
FROM member_classes
GROUP BY member_id, class_id
HAVING COUNT(*) > 1;

-- 4. Duplicate attendance records
SELECT session_id, member_id, COUNT(*)
FROM attendance_records
GROUP BY session_id, member_id
HAVING COUNT(*) > 1;

-- 5. Duplicate grades
SELECT exam_id, member_id, COUNT(*)
FROM grades
GROUP BY exam_id, member_id
HAVING COUNT(*) > 1;

-- 6. Overlapping academic periods
SELECT ap1.id, ap2.id, ap1.academic_year_id
FROM academic_periods ap1
JOIN academic_periods ap2 ON ap1.academic_year_id = ap2.academic_year_id
  AND ap1.id < ap2.id
  AND NOT (ap1.end_date < ap2.start_date OR ap1.start_date > ap2.end_date);

-- 7. Orphaned records (FK violations)
SELECT 'members' as table_name, 'church_id' as column, COUNT(*)
FROM members m LEFT JOIN churches c ON m.church_id = c.id WHERE c.id IS NULL
UNION ALL
SELECT 'attendance_records', 'session_id', COUNT(*)
FROM attendance_records ar LEFT JOIN attendance_sessions s ON ar.session_id = s.id WHERE s.id IS NULL
UNION ALL
SELECT 'grades', 'exam_id', COUNT(*)
FROM grades g LEFT JOIN exams e ON g.exam_id = e.id WHERE e.id IS NULL
UNION ALL
SELECT 'grades', 'member_id', COUNT(*)
FROM grades g LEFT JOIN members m ON g.member_id = m.id WHERE m.id IS NULL;
```

### 6.2 Migration Scripts Template

```sql
-- Migration: 005_add_member_constraints.sql
-- Step 1: Clean data
-- Step 2: Add constraints with NOT VALID
-- Step 3: Validate constraints
-- Step 4: Mark constraints as VALID

-- Example: Adding unique constraint on national_id_hash
BEGIN;

-- 1. Clean duplicates (keep first, archive rest)
WITH duplicates AS (
  SELECT id, ROW_NUMBER() OVER (PARTITION BY church_id, national_id_hash ORDER BY created_at) as rn
  FROM members WHERE national_id_hash IS NOT NULL
)
UPDATE members SET is_archived = true, deleted_at = NOW()
WHERE id IN (SELECT id FROM duplicates WHERE rn > 1);

-- 2. Add constraint NOT VALID
ALTER TABLE members 
ADD CONSTRAINT uq_members_church_national_id_hash 
UNIQUE (church_id, national_id_hash) NOT VALID;

-- 3. Validate (will fail if duplicates remain)
ALTER TABLE members VALIDATE CONSTRAINT uq_members_church_national_id_hash;

COMMIT;
```

---

## 7. Testing Data Integrity - اختبار سلامة البيانات

### 7.1 Unit Tests for Constraints

```typescript
// tests/data-integrity/member.constraints.test.ts
describe('Member Data Integrity', () => {
  it('should reject duplicate national ID in same church', async () => {
    await createMember({ nationalId: '12345678901234' });
    await expect(createMember({ nationalId: '12345678901234' }))
      .rejects.toThrow('Unique constraint violation');
  });

  it('should reject invalid mobile format', async () => {
    await expect(createMember({ mobile: '0123456789' }))
      .rejects.toThrow('CHECK constraint');
  });

  it('should reject behavior degree > 100', async () => {
    await expect(createMember({ behaviorDegree: 101 }))
      .rejects.toThrow('CHECK constraint');
  });

  it('should auto-generate full name', async () => {
    const member = await createMember({
      firstName: 'أحمد', secondName: 'محمد', thirdName: 'علي', fourthName: 'حسن'
    });
    expect(member.fullName).toBe('أحمد محمد علي حسن');
  });

  it('should hash national ID', async () => {
    const member = await createMember({ nationalId: '12345678901234' });
    expect(member.nationalIdHash).toBeDefined();
    expect(member.nationalIdHash).not.toBe('12345678901234');
    expect(member.nationalIdHash.length).toBe(64); // SHA-256 hex
  });
});
```

### 7.2 Integration Tests for Business Rules

```typescript
// tests/data-integrity/family.business-rules.test.ts
describe('Family Business Rules', () => {
  it('should auto-assign children address when father added', async () => {
    const father = await createMember({ /* ... */ });
    const child = await createMember({ /* ... */ });
    
    await addToFamily(father.id, 'FATHER');
    await addToFamily(child.id, 'SON', father.familyId);
    
    // Child should inherit father's address
    const updatedChild = await getMember(child.id);
    expect(updatedChild.city).toBe(father.city);
    expect(updatedChild.telephone).toBe(father.telephone);
  });

  it('should prevent two fathers in same family', async () => {
    const father1 = await createMember({ gender: 'MALE' });
    const father2 = await createMember({ gender: 'MALE' });
    
    await addToFamily(father1.id, 'FATHER');
    await expect(addToFamily(father2.id, 'FATHER', father1.familyId))
      .rejects.toThrow('Family already has a father');
  });
});
```

---

## 8. Summary - ملخص قواعد سلامة البيانات

| الفئة | العدد | الأمثلة |
|--------|-------|---------|
| **CHECK Constraints** | 35+ | نطاقات القيم، تنسيقات، تواريخ |
| **Unique Constraints** | 20+ | مفاتيح طبيعية، منع التكرار |
| **Foreign Keys** | 40+ | سلامة مرجعية، Cascade/Set Null/Restrict |
| **Triggers** | 10+ | Updated_at، Audit، Business Logic |
| **Application Validations** | 50+ | Zod Schemas، Custom Rules |
| **Cross-table Rules** | 15+ | Grade validation، Family hierarchy |

---

## 9. Enforcement Checklist - قائمة التحقق من التنفيذ

- [ ] جميع CHECK constraints مضافة في Prisma migration
- [ ] جميع Unique constraints معرفة
- [ ] جميع FKs مع إجراءات صحيحة (CASCADE/SET NULL/RESTRICT)
- [ ] Triggers للوظائف الحرجة (audit، hash، full_name، overlap)
- [ ] Zod schemas لكل DTO في @church/api-types
- [ ] Business logic في Services يطبق القواعد المعقدة
- [ ] Unit tests للـ constraints
- [ ] Integration tests للـ business rules
- [ ] Pre-migration data cleaning scripts جاهزة
- [ ] Post-migration validation queries

---

*تم إنشاؤه في: 2026-11-27 | Phase 05 - Database Design*