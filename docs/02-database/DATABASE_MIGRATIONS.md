# Database Migrations - استراتيجية الترقيات والبيانات الأولية

> **المرحلة**: Phase 05 - Database Design
> **التاريخ**: 2026-11-27
> **الحالة**: مسودة للمراجعة
> **الأساس**: DATABASE_SCHEMA.md، DATA_INTEGRITY.md

---

## 1. Overview - نظرة عامة

هذا المستند يوثق استراتيجية إدارة ترقيات قاعدة البيانات (Migrations) بما في ذلك:
- **Naming Conventions** لتسمية ملفات الترحيل
- **Migration Workflow** لسير العمل
- **Seed Data** للبيانات الأولية المطلوبة
- **Rollback Procedures** لإجراءات التراجع
- **Environment Strategy** للاستراتيجيات حسب البيئة

---

## 2. Migration Naming Convention - اتفاقية تسمية الترحيلات

### 2.1 Format

```
{migration_number}_{description}_{YYYYMMDDHHMMSS}
```

### 2.2 Examples

```
001_initial_schema_20261127100000
002_add_liturgical_theming_20261128143000
003_add_synaxarion_models_20261129091500
004_add_rls_policies_20261201120000
005_fix_member_national_id_index_20261202100000
006_add_grade_correction_workflow_20261203150000
007_split_academic_periods_20261205080000
008_add_notification_templates_20261207110000
```

### 2.3 Rules

| القاعدة | الوصف |
|----------|--------|
| **Sequential Numbers** | أرقام تسلسلية (001, 002, 003...) بدون فجوات |
| **Descriptive Names** | أسماء وصفية مختصرة باللغة الإنجليزية |
| **Timestamp** | تاريخ الإنشاء (YYYYMMDDHHMMSS) للترتيب |
| **Lowercase + Underscores** | حروف صغيرة وشرطة سفلية فقط |
| **One Purpose Per Migration** | ترحيل واحد = غرض واحد (لا تجمع تغييرات غير مرتبطة) |

---

## 3. Migration Workflow - سير عمل الترحيلات

### 3.1 Development Environment

```bash
# 1. تعديل schema.prisma
# 2. إنشاء الترحيل (Development - يستخدم db push للسرعة)
bunx prisma db push

# أو لإنشاء ملف ترحيل正式:
bunx prisma migrate dev --name "add_liturgical_theming"

# 3. مراجعة الملف المولد في prisma/migrations/
# 4. اختبار التطبيق
# 5. Commit الملفات
git add prisma/migrations/20261128143000_add_liturgical_theming/
git commit -m "feat(db): add liturgical theming models"
```

### 3.2 Staging Environment

```bash
# تطبيق الترقيات المعلقة (Non-interactive)
bunx prisma migrate deploy

# التحقق من الحالة
bunx prisma migrate status
```

### 3.3 Production Environment (Blue-Green Deployment)

```bash
# 1. Backup قاعدة البيانات الحالية
pg_dump -h $PROD_DB_HOST -U $PROD_DB_USER -d $PROD_DB_NAME > backup_$(date +%Y%m%d_%H%M%S).sql

# 2. تطبيق الترقيات على نسخة (Green)
# يتم عبر CI/CD pipeline

# 3. التحقق من صحة البيانات
# تشغيل اختبارات Smoke Tests

# 4. تحويل الترافيك (Switch traffic)

# 5. مراقبة لمدة 30 دقيقة

# 6. في حالة مشاكل: Rollback سريع للترافيك لـ Blue
```

---

## 4. Migration Types - أنواع الترحيلات

### 4.1 Schema Migrations (DDL)

```sql
-- مثال: إضافة جدول جديد
-- prisma/migrations/002_add_liturgical_theming/migration.sql

-- CreateEnum
CREATE TYPE "LiturgyContentType" AS ENUM (
  'LITURGY_PRAYER', 'READING_PASTORAL', 'READING_PAULINE',
  'READING_CATHOLIC', 'READING_ACTS', 'SYNTAXARION', 'HYMN',
  'DOXOLOGY', 'RESPONSORIAL', 'SERMON', 'ANNOUNCEMENT'
);

-- CreateTable
CREATE TABLE "liturgy_contents" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "church_id" UUID NOT NULL,
  "title" VARCHAR(255) NOT NULL,
  "content_type" "LiturgyContentType" NOT NULL,
  "coptic_month" INTEGER,
  "coptic_day" INTEGER,
  "season" VARCHAR(50),
  "text_coptic" TEXT,
  "text_arabic" TEXT,
  "text_english" TEXT,
  "hymn_notes" TEXT,
  "audio_url" VARCHAR(500),
  "image_url" VARCHAR(500),
  "display_order" INTEGER NOT NULL DEFAULT 0,
  "is_active" BOOLEAN NOT NULL DEFAULT true,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL,
  CONSTRAINT "liturgy_contents_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "idx_liturgy_content_type_season" 
ON "liturgy_contents" ("church_id", "content_type", "season", "is_active")
WHERE "is_active" = true;

CREATE INDEX "idx_liturgy_coptic_date" 
ON "liturgy_contents" ("church_id", "coptic_month", "coptic_day", "content_type")
WHERE "is_active" = true;

-- AddForeignKey
ALTER TABLE "liturgy_contents" ADD CONSTRAINT 
"liturgy_contents_church_id_fkey" FOREIGN KEY ("church_id") 
REFERENCES "churches"("id") ON DELETE CASCADE;
```

### 4.2 Data Migrations (DML)

```sql
-- prisma/migrations/003_seed_liturgical_seasons/migration.sql

-- بيانات المواسم الليتورجية (يجب تشغيلها بعد إنشاء الجداول)
INSERT INTO "liturgical_seasons" ("id", "name", "name_arabic", "name_english", "color", "start_month", "start_day", "end_month", "end_day", "description", "display_order") VALUES
  (gen_random_uuid(), 'ANNUNCIATION', 'البشارة', 'Annunciation', '#FFD700', 4, 7, 4, 7, 'عيد البشارة', 1),
  (gen_random_uuid(), 'NATIVITY_FAST', 'صوم الميلاد', 'Nativity Fast', '#8B4513', 11, 15, 1, 29, 'صوم الميلاد المجيد', 2),
  (gen_random_uuid(), 'NATIVITY', 'الميلاد', 'Nativity', '#FFD700', 1, 29, 1, 29, 'عيد الميلاد المجيد', 3),
  (gen_random_uuid(), 'EPIPHANY', 'الغطاس', 'Epiphany', '#00BFFF', 1, 11, 1, 11, 'عيد الغطاس', 4),
  (gen_random_uuid(), 'GREAT_LENT', 'الصوم الكبير', 'Great Lent', '#800020', 2, 1, 4, 15, 'الصوم الكبير المقدس', 5),
  (gen_random_uuid(), 'PALM_SUNDAY', 'أحد الشعانين', 'Palm Sunday', '#FF6347', 4, 1, 4, 1, 'أحد الشعانين', 6),
  (gen_random_uuid(), 'HOLY_WEEK', 'أسبوع الآلام', 'Holy Week', '#8B0000', 4, 2, 4, 8, 'أسبوع الآلام', 7),
  (gen_random_uuid(), 'RESURRECTION', 'القيامة', 'Resurrection', '#FFD700', 4, 8, 4, 8, 'عيد القيامة المجيد', 8),
  (gen_random_uuid(), 'PENTECOST', 'الخمسين', 'Pentecost', '#FF4500', 5, 28, 5, 28, 'عيد العنصرة', 9),
  (gen_random_uuid(), 'APOSTLES_FAST', 'صوم الرسل', 'Apostles Fast', '#228B22', 6, 1, 7, 12, 'صوم الرسل', 10);
```

### 4.3 Complex Migrations (Multi-step)

```sql
-- prisma/migrations/005_refactor_member_address/migration.sql

-- Step 1: Add new columns
ALTER TABLE "members" ADD COLUMN "address_city" VARCHAR(100);
ALTER TABLE "members" ADD COLUMN "address_area" VARCHAR(100);
ALTER TABLE "members" ADD COLUMN "address_street" VARCHAR(255);
ALTER TABLE "members" ADD COLUMN "address_property" VARCHAR(50);
ALTER TABLE "members" ADD COLUMN "address_floor" VARCHAR(50);
ALTER TABLE "members" ADD COLUMN "address_apartment" VARCHAR(50);

-- Step 2: Migrate data from old columns (if any)
-- UPDATE "members" SET "address_city" = "city", ... WHERE "city" IS NOT NULL;

-- Step 3: Create partial indexes
CREATE INDEX "idx_members_address_city" ON "members" ("church_id", "address_city") WHERE "address_city" IS NOT NULL;

-- Step 4: Drop old columns (in separate migration after verification)
-- ALTER TABLE "members" DROP COLUMN "city";
```

---

## 5. Seed Data Strategy - استراتيجية البيانات الأولية

> ### → المرجع الوحيد: **`docs/02-database/SEEDS.md`** (قرار `DEC-027`)
>
> هذا القسم كان يتعارض مع `P05-database-schema.md` §5 (قائمتان مختلفتان لملفات الـ seed ونقطتا دخول مختلفتان). أُلغِيَ تعويضًا بمرجع واحد.
> انظر `SEEDS.md` لـ: تنظيم ملفات smoke seed العشرة، الترتيب الإلزامي للاعتماديات، الفئات (Dev/Prod)، شرط الـ idempotency، بوابة `10-demo-data`، مصفوفة الأدوار والصلاحيات، والتحويل الديناميكي للتقويم القبطي.
>
> **ما يبقى هنا** هو §5.4 فقط — البيانات الخام (مصفوفة `PERMISSIONS` وتوزيع الأدوار) كما هي. `SEEDS.md §6` هو النص الحاكم، وهذا هو مصدرها التفصيلي.

### 5.4 Key Seed Data Examples

#### Roles & Permissions Matrix

```typescript
// prisma/seeds/02-roles-permissions.ts

const PERMISSIONS = [
  // Members
  { resource: 'members', action: 'create' },
  { resource: 'members', action: 'read' },
  { resource: 'members', action: 'update' },
  { resource: 'members', action: 'delete' },
  { resource: 'members', action: 'export' },
  { resource: 'members', action: 'import' },
  { resource: 'members', action: 'bulk_action' },
  { resource: 'members', action: 'merge' },
  { resource: 'members', action: 'view_grades' },
  { resource: 'members', action: 'manage_family' },
  
  // Classes
  { resource: 'classes', action: 'create' },
  { resource: 'classes', action: 'read' },
  { resource: 'classes', action: 'update' },
  { resource: 'classes', action: 'delete' },
  { resource: 'classes', action: 'transfer' },
  { resource: 'classes', action: 'communicate' },
  { resource: 'classes', action: 'export' },
  
  // Events
  { resource: 'events', action: 'create' },
  { resource: 'events', action: 'read' },
  { resource: 'events', action: 'update' },
  { resource: 'events', action: 'delete' },
  { resource: 'events', action: 'manage_attendance' },
  { resource: 'events', action: 'view_reports' },
  
  // Attendance
  { resource: 'attendance', action: 'create_session' },
  { resource: 'attendance', action: 'mark' },
  { resource: 'attendance', action: 'kiosk_mode' },
  { resource: 'attendance', action: 'view_reports' },
  { resource: 'attendance', action: 'export' },
  
  // Exams
  { resource: 'exams', action: 'create' },
  { resource: 'exams', action: 'read' },
  { resource: 'exams', action: 'update' },
  { resource: 'exams', action: 'delete' },
  { resource: 'exams', action: 'enter_grades' },
  { resource: 'exams', action: 'bulk_grades' },
  { resource: 'exams', action: 'import_grades' },
  { resource: 'exams', action: 'export_grades' },
  
  // Results
  { resource: 'results', action: 'read' },
  { resource: 'results', action: 'export' },
  { resource: 'results', action: 'manage_settings' },
  { resource: 'results', action: 'request_correction' },
  { resource: 'results', action: 'approve_correction' },
  
  // Missing Students
  { resource: 'missing_students', action: 'create' },
  { resource: 'missing_students', action: 'read' },
  { resource: 'missing_students', action: 'update' },
  { resource: 'missing_students', action: 'delete' },
  { resource: 'missing_students', action: 'assign' },
  { resource: 'missing_students', action: 'complete' },
  { resource: 'missing_students', action: 'view_reports' },
  
  // Users & Roles
  { resource: 'users', action: 'create' },
  { resource: 'users', action: 'read' },
  { resource: 'users', action: 'update' },
  { resource: 'users', action: 'delete' },
  { resource: 'roles', action: 'create' },
  { resource: 'roles', action: 'read' },
  { resource: 'roles', action: 'update' },
  { resource: 'roles', action: 'delete' },
  { resource: 'permissions', action: 'manage' },
  
  // Settings
  { resource: 'settings', action: 'read' },
  { resource: 'settings', action: 'update' },
  
  // Reports
  { resource: 'reports', action: 'read' },
  { resource: 'reports', action: 'create' },
  { resource: 'reports', action: 'schedule' },
  { resource: 'reports', action: 'export' },
  
  // Liturgy
  { resource: 'liturgy', action: 'create' },
  { resource: 'liturgy', action: 'read' },
  { resource: 'liturgy', action: 'update' },
  { resource: 'liturgy', action: 'delete' },
  { resource: 'liturgy', action: 'manage_presentation' },
  { resource: 'liturgy', action: 'remote_control' },
  
  // Synaxarion
  { resource: 'synaxarion', action: 'create' },
  { resource: 'synaxarion', action: 'read' },
  { resource: 'synaxarion', action: 'update' },
  { resource: 'synaxarion', action: 'delete' },
  
  // Deacons Website
  { resource: 'deacons_website', action: 'create' },
  { resource: 'deacons_website', action: 'read' },
  { resource: 'deacons_website', action: 'update' },
  { resource: 'deacons_website', action: 'delete' },
  { resource: 'deacons_website', action: 'publish' },
  
  // Notifications
  { resource: 'notifications', action: 'send' },
  { resource: 'notifications', action: 'manage_templates' },
  
  // Import/Export
  { resource: 'import_export', action: 'import' },
  { resource: 'import_export', action: 'export' },
  { resource: 'import_export', action: 'generate_qr' },
  
  // Activity Logs
  { resource: 'activity_logs', action: 'read' },
  { resource: 'activity_logs', action: 'export' },
];

const ROLE_PERMISSIONS: Record<string, string[]> = {
  SUPER_ADMIN: PERMISSIONS.map(p => `${p.resource}:${p.action}`), // All
  ADMIN: [
    // Most permissions except system-level
    ...PERMISSIONS.filter(p => !['roles', 'permissions', 'users'].includes(p.resource) || p.action === 'read')
      .map(p => `${p.resource}:${p.action}`),
  ],
  CONTROLLER: [
    'members:create', 'members:read', 'members:update', 'members:export',
    'members:bulk_action', 'members:view_grades', 'members:manage_family',
    'classes:create', 'classes:read', 'classes:update', 'classes:transfer', 'classes:communicate',
    'events:create', 'events:read', 'events:update', 'events:manage_attendance', 'events:view_reports',
    'attendance:create_session', 'attendance:mark', 'attendance:kiosk_mode', 'attendance:view_reports',
    'exams:create', 'exams:read', 'exams:update', 'exams:enter_grades', 'exams:bulk_grades',
    'results:read', 'results:export', 'results:approve_correction',
    'missing_students:create', 'missing_students:read', 'missing_students:update', 'missing_students:assign',
    'missing_students:complete', 'missing_students:view_reports',
    'reports:read', 'reports:create', 'reports:export',
    'settings:read', 'settings:update',
    'notifications:send', 'notifications:manage_templates',
    'import_export:import', 'import_export:export', 'import_export:generate_qr',
    'activity_logs:read',
  ],
  TEACHER: [
    'members:read', 'members:view_grades',
    'classes:read', 'classes:communicate',
    'attendance:create_session', 'attendance:mark', 'attendance:view_reports',
    'exams:read', 'exams:enter_grades', 'exams:bulk_grades',
    'results:read',
    'missing_students:read', 'missing_students:complete',
  ],
  DEACON: [
    'members:read', 'events:read', 'events:manage_attendance',
    'attendance:mark', 'liturgy:read', 'synaxarion:read',
  ],
  STUDENT: [
    'members:read', // own profile only (enforced in service)
    'classes:read', // own classes only
    'attendance:read', // own attendance only
    'exams:read', // own exams only
    'results:read', // own results only
  ],
  PARENT: [
    'members:read', // children only
    'attendance:read', // children only
    'exams:read', // children only
    'results:read', // children only
  ],
  VIEWER: [
    'members:read', 'classes:read', 'events:read',
    'attendance:read', 'exams:read', 'results:read',
    'reports:read', 'liturgy:read', 'synaxarion:read',
  ],
};
```

#### Coptic Calendar Algorithm

> 🔴 **هذا الكود خاطئ ولا يُستخدم.** اختُبر فعليًا: `11 سبتمبر 2025` يعطي `1740/3/11` بدل `1742/1/1` (خطأ سنتين وشهرين)، والخطأ تراكمي لأنه يقسم على `365.25` بثابت ولا يحسب السنة الكبيسة الميلادية ولا أيام النسيء القبطية (5 أو 6). المرجع الصحيح في `SEEDS.md §7` — استخدم `@kbwood/world-calendars` (DEC-007) لا خوارزمية يدوية. كذلك `prisma.copticDateMapping` **غير موجود** في الـ schema.

```typescript
// prisma/seeds/08-coptic-calendar.ts
// Generates Coptic date mappings for 1900-2100

const COPTIC_EPOCH = new Date('284-08-29'); // 29 August 284 AD (Gregorian)

function gregorianToCoptic(gregorian: Date): { month: number; day: number; year: number } {
  const diff = Math.floor((gregorian.getTime() - COPTIC_EPOCH.getTime()) / (1000 * 60 * 60 * 24));
  const copticYear = Math.floor(diff / 365.25) + 1;
  const dayOfYear = diff % 365;
  
  let month = Math.floor(dayOfYear / 30) + 1;
  let day = (dayOfYear % 30) + 1;
  
  // Adjust for Epagomenal days (5 or 6 days at end of year)
  if (month === 13) {
    month = 13;
    // day 1-5 or 1-6
  }
  
  return { month, day, year: copticYear };
}

function copticToGregorian(copticYear: number, month: number, day: number): Date {
  // Inverse calculation
  // ...
}

// Generate mappings for 200 years
const mappings = [];
for (let year = 1900; year <= 2100; year++) {
  for (let month = 1; month <= 13; month++) {
    const daysInMonth = month === 13 ? (isCopticLeapYear(year) ? 6 : 5) : 30;
    for (let day = 1; day <= daysInMonth; day++) {
      const gregorian = copticToGregorian(year, month, day);
      mappings.push({
        copticYear: year,
        copticMonth: month,
        copticDay: day,
        gregorianDate: gregorian,
      });
    }
  }
}

// Bulk insert
await prisma.copticDateMapping.createMany({ data: mappings, skipDuplicates: true });
```

---

## 6. Rollback Procedures - إجراءات التراجع

### 6.1 Schema Rollback

```bash
# Rollback last migration (Development only)
bunx prisma migrate reset --force

# Rollback specific migration (Production - manual)
# 1. Create down migration manually
# 2. Apply with caution

# Example: Rollback adding a column
-- down migration
ALTER TABLE "members" DROP COLUMN IF EXISTS "address_city";
ALTER TABLE "members" DROP COLUMN IF EXISTS "address_area";
-- ... etc

# 3. Verify data integrity after rollback
```

### 6.2 Data Rollback

```sql
-- For data migrations, create explicit down scripts

-- Example: Rollback seed data
DELETE FROM "liturgical_seasons" WHERE "name" IN (
  'ANNUNCIATION', 'NATIVITY_FAST', 'NATIVITY', 'EPIPHANY',
  'GREAT_LENT', 'PALM_SUNDAY', 'HOLY_WEEK', 'RESURRECTION',
  'PENTECOST', 'APOSTLES_FAST'
);

DELETE FROM "calendar_types" WHERE "name" IN (
  'Divine Liturgy', 'Vespers', 'Matins', 'Bible Study',
  'Meeting', 'Event', 'Feast', 'Fast'
);

-- Reset sequences if needed
SELECT setval('members_id_seq', (SELECT MAX(id) FROM members));
```

### 6.3 Emergency Rollback Plan

| السيناريو | الإجراء | RTO |
|-----------|---------|-----|
| **Migration fails mid-way** | `prisma migrate resolve --rolled-back <migration_name>` ثم إصلاح | 15 min |
| **Data corruption after migration** | Restore from pg_dump backup | 30 min |
| **Performance regression** | Drop problematic index, analyze query plan | 10 min |
| **Constraint violation** | Disable constraint, fix data, re-enable | 20 min |

---

## 7. Environment-Specific Strategies - استراتيجيات حسب البيئة

### 7.1 Development

```bash
# Fast iteration - no migration files
bunx prisma db push

# When schema stable, create migration
bunx prisma migrate dev --name "feature_name"

# Reset database completely
bunx prisma migrate reset --force
bunx prisma db seed
```

### 7.2 Staging

```bash
# Exact production simulation
bunx prisma migrate deploy

# Verify
bunx prisma migrate status

# Run tests
bun test
```

### 7.3 Production

```bash
# Blue-Green Deployment
# 1. Deploy new version to Green (with migrations)
# 2. Run migrations on Green DB
bunx prisma migrate deploy

# 3. Health checks + Smoke tests
# 4. Switch traffic
# 5. Monitor

# If rollback needed:
# - Switch traffic back to Blue (instant)
# - Investigate Green
```

### 7.4 CI/CD Pipeline Integration

```yaml
# .github/workflows/ci.yml
jobs:
  migrate:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:18
        env:
          POSTGRES_DB: test_db
          POSTGRES_USER: test
          POSTGRES_PASSWORD: test
        ports: ["5432:5432"]
        options: >-
          --health-cmd "pg_isready -U test"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
    
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
      - run: bun install
      
      # Generate Prisma Client
      - run: bunx prisma generate
      
      # Run migrations
      - run: bunx prisma migrate deploy
        env:
          DATABASE_URL: postgresql://test:test@localhost:5432/test_db
      
      # Run tests
      - run: bun test
      
      # Verify migration status
      - run: bunx prisma migrate status
```

---

## 8. Migration Checklist - قائمة التحقق من الترحيلات

### 8.1 Pre-Migration

- [ ] جميع التغييرات في `schema.prisma` صحيحة
- [ ] تم تشغيل `bunx prisma validate`
- [ ] تم إنشاء الترحيل بـ `bunx prisma migrate dev --name "..."`
- [ ] تم مراجعة ملف `migration.sql` المولد
- [ ] تم اختبار الترحيل محلياً (`db push` أو `migrate dev`)
- [ ] تم تشغيل الاختبارات والتأكد من عدم كسرها
- [ ] للبيانات الحساسة: وجود down migration أو خطة تراجع

### 8.2 During Migration (Production)

- [ ] Backup قاعدة البيانات مكتمل ومختبر
- [ ] فريق التطوير جاهز للمراقبة
- [ ] نافذة الصيانة معلنة (إن لزم)
- [ ] ميزة Feature Flags للميزات الجديدة معطلة افتراضياً
- [ ] مراقبة logs و metrics أثناء وبعد الترحيل

### 8.3 Post-Migration

- [ ] التحقق من `prisma migrate status` = لا توجد ترحيلات معلقة
- [ ] تشغيل Smoke Tests على الوظائف الحرجة
- [ ] التحقق من أداء الاستعلامات الحرجة (< 100ms p95)
- [ ] التحقق من صحة البيانات (Spot checks)
- [ ] تحديث التوثيق إن لزم
- [ ] إغلاق نافذة الصيانة

---

## 9. Prisma Configuration - إعدادات Prisma

### 9.1 schema.prisma Generator Config

```prisma
generator client {
  provider        = "prisma-client-js"
  output          = "../packages/api-types/src/generated/prisma"
  previewFeatures = ["fullTextSearch", "fullTextIndex", "mongoDb"] // if needed
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
  // Optional: connection pool settings
  // connection_limit = 20
  // pool_timeout = 10
}
```

### 9.2 Package.json Scripts

```json
{
  "scripts": {
    "db:generate": "prisma generate",
    "db:push": "prisma db push",
    "db:migrate:dev": "prisma migrate dev",
    "db:migrate:deploy": "prisma migrate deploy",
    "db:migrate:status": "prisma migrate status",
    "db:migrate:reset": "prisma migrate reset --force",
    "db:seed": "tsx prisma/seed.ts",
    "db:studio": "prisma studio",
    "db:format": "prisma format",
    "db:validate": "prisma validate",
    "db:diff": "prisma migrate diff"
  }
}
```

---

## 10. Troubleshooting Common Issues - استكشاف الأخطاء الشائعة

### 10.1 "Migration failed: relation already exists"

```bash
# السبب: محاولة إنشاء جدول موجود مسبقاً
# الحل: 
bunx prisma migrate resolve --rolled-back "migration_name"
# ثم تعديل migration.sql لإضافة IF NOT EXISTS
# أو حذف الجدول يدوياً إذا كان فارغاً
```

### 10.2 "Unique constraint violation on seed"

```bash
# السبب: تشغيل seed مرتين
# الحل: استخدام skipDuplicates في createMany
await prisma.model.createMany({ data: [...], skipDuplicates: true });
```

### 10.3 "Foreign key constraint fails"

```bash
# السبب: بيانات يتيمة (orphaned records)
# الحل: تنظيف البيانات قبل الترحيل
DELETE FROM child_table WHERE parent_id NOT IN (SELECT id FROM parent_table);
```

### 10.4 "Lock timeout during migration"

```bash
# السبب: جدول كبير، عملية تأخذ وقتاً طويلاً
# الحل: 
-- 1. استخدام CONCURRENTLY للفهرسة
CREATE INDEX CONCURRENTLY ...

-- 2. زيادة timeout
SET lock_timeout = '30min';
SET statement_timeout = '30min';

-- 3. تقسيم الترحيل إلى خطوات أصغر
```

### 10.5 "Drift detected" (Schema out of sync)

```bash
# السبب: تغييرات يدوية في DB لم تعكس في Prisma
# الحل:
bunx prisma db pull  # يسحب schema الحالي إلى prisma/schema.prisma
# ثم مراجعة التغييرات وإنشاء migration
bunx prisma migrate dev --name "sync_drift"
```

---

## 11. Monitoring & Alerting - المراقبة والتنبيهات

### 11.1 Migration Metrics to Track

| Metric | Target | Alert Threshold |
|--------|--------|-----------------|
| **Migration Duration** | < 5 min | > 15 min |
| **Migration Success Rate** | 100% | < 100% |
| **Rollback Count** | 0 | > 0 |
| **Drift Detection** | 0 | > 0 |
| **Schema Validation Errors** | 0 | > 0 |

### 11.2 Alerting Rules

```yaml
# Prometheus alerts
- alert: MigrationFailed
  expr: increase(migration_failed_total[5m]) > 0
  for: 1m
  labels:
    severity: critical
  annotations:
    summary: "Database migration failed"
    
- alert: MigrationDurationHigh
  expr: histogram_quantile(0.95, migration_duration_seconds_bucket) > 300
  for: 5m
  labels:
    severity: warning
  annotations:
    summary: "Migration taking longer than expected"
```

---

## 12. Summary - ملخص استراتيجية الترحيلات

| الجانب | التوصية |
|---------|---------|
| **Naming** | `{number}_{description}_{timestamp}` |
| **Dev Workflow** | `db push` للسرعة، `migrate dev` للـ commits |
| **Staging/Prod** | `migrate deploy` فقط |
| **Seed Data** | 10 ملفات منظمة، Demo data للـ Dev فقط |
| **Rollback** | Down migrations يدوية، Blue-Green للـ Prod |
| **CI/CD** | `migrate deploy` في pipeline مع اختبارات |
| **Monitoring** | Duration، Success rate، Drift detection |
| **Emergency** | pg_dump backup، Traffic switch < 5 min |

---

## 13. Phase 05 Deliverables Complete - اكتمال مخرجات المرحلة الخامسة

| الملف | الوصف | الحالة |
|--------|---------|--------|
| `DATABASE_OVERVIEW.md` | مبادئ التصميم، الاستراتيجيات، المعمارية | ✅ مكتمل |
| `DATABASE_SCHEMA.md` | Prisma Schema كامل (60+ Models، Enums، Relations) | ✅ مكتمل |
| `ERD.md` | مخطط علاقات الكيانات (Mermaid) | ✅ مكتمل |
| `RELATIONSHIPS.md` | تفصيل العلاقات (Cardinality، Cascade، Business Rules) | ✅ مكتمل |
| `INDEXING_STRATEGY.md` | فهارس مفصلة لكل جدول، Performance targets | ✅ مكتمل |
| `DATA_INTEGRITY.md` | CHECK Constraints، Triggers، Zod Validation، Business Rules | ✅ مكتمل |
| `DATABASE_MIGRATIONS.md` | هذا الملف - الترحيلات، Seed، Rollback، CI/CD | ✅ مكتمل |

---

## 14. Next Phase Preview - معاينة المرحلة التالية

**Phase 06 - UI/UX & Google Stitch Design**

بناءً على قاعدة البيانات المصممة، المرحلة القادمة ستغطي:
1. `DESIGN_SYSTEM.md` - نظام التصميم الكامل
2. `COMPONENTS.md` - مكتبة المكونات
3. `RESPONSIVE_DESIGN.md` - السلوك المتجاوب
4. `RTL_LTR.md` - دعم العربية/الإنجليزية
5. `STITCH_PROMPTS/GLOBAL_DESIGN_PROMPT.md` - برومبت التصميم العالمي
6. **Individual Stitch Prompts** لكل شاشة في التطبيقات الأربعة

---

*تم إنشاؤه في: 2026-11-27 | Phase 05 - Database Design*