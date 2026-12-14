# User Roles & Permissions - أدوار المستخدمين والصلاحيات

> **المرحلة**: Phase 02 - Requirements Analysis
> **التاريخ**: 2026-11-27
> **الحالة**: مسودة للمراجعة
> **النطاق**: جميع التطبيقات الأربعة مع تركيز على Controller (الأكثر تعقيداً)

---

## نظرة عامة

نظام **RBAC (Role-Based Access Control)** مع **Permission-based** model:
- **Roles** = مجموعات صلاحيات محددة مسبقاً
- **Permissions** = صلاحيات ذرية (resource:action) مثل `members:create`، `attendance:kiosk`
- **User** يمكن أن يكون له Role واحد أو أكثر + **Override permissions** فردية
- **Resource-level permissions** مستقبلية (مثل: معلم يرى فصله فقط)

---

## مصفوفة الأدوار الرئيسية (Core Roles)

| Role | الوصف | التطبيقات | مستوى الوصول |
|------|--------|-----------|-------------|
| **Super Admin** | مسؤول النظام الأعلى، إعدادات المنصة، multi-church | All | Full access + system config |
| **Church Admin** | مسؤول الكنيسة الواحدة، إدارة المستخدمين، الإعدادات | All | Church-scoped admin |
| **Controller** | مسؤول مدرسة الشمامسة، إدارة شاملة للنظام المدرسي | Controller | Full Controller access |
| **Teacher** | معلم في فصل/فصول محددة، حضور، درجات، غيابات | Controller | Class-scoped |
| **Deacon** | شماس (عضو متقدم)، صلاحيات قراءة + مهام محددة | Controller, Deacons Website | Limited |
| **Student** | طالب/شمس، عرض جدوله، درجاته، حضوره | Controller, Deacons Website | Read own data |
| **Parent** | ولي أمر، عرض بيانات الأبناء، تواصل | Controller, Deacons Website | Read children data |
| **Content Editor** | محرر محتوى للموقع العام (Deacons Website) | Deacons Website | Content management |
| **Liturgy Operator** | مشغل العرض الليتورجي، إدارة المحتوى، تشغيل العرض | Liturgy | Full Liturgy access |
| **Public User** | زائر غير مسجل للمواقع العامة | Deacons Website, Synaxarion | Read public content |

---

## صلاحيات Controller التفصيلية (الأكثر تعقيداً)

### Members Module (الأعضاء)

| Permission | Super Admin | Church Admin | Controller | Teacher | Deacon | Student | Parent |
|------------|-------------|--------------|------------|---------|--------|---------|--------|
| `members:view` | ✅ | ✅ | ✅ | ✅ (own class) | ✅ | ✅ (own) | ✅ (children) |
| `members:create` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `members:edit` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ (own profile only) | ❌ |
| `members:delete` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `members:export` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `members:import` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `members:merge` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `members:manage_family` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `members:view_grades` | ✅ | ✅ | ✅ | ✅ (own class) | ❌ | ✅ (own) | ✅ (children) |
| `members:manage_classes` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |

### Classes Module (الفصول)

| Permission | Super Admin | Church Admin | Controller | Teacher | Deacon | Student | Parent |
|------------|-------------|--------------|------------|---------|--------|---------|--------|
| `classes:view` | ✅ | ✅ | ✅ | ✅ (own) | ✅ | ✅ (own) | ✅ (children) |
| `classes:create` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `classes:edit` | ✅ | ✅ | ✅ | ❌ (own class info) | ❌ | ❌ | ❌ |
| `classes:delete` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `classes:transfer_students` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `classes:manage_teachers` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `classes:communicate` | ✅ | ✅ | ✅ | ✅ (own class) | ❌ | ❌ | ❌ |

### Events Module (الفعاليات)

| Permission | Super Admin | Church Admin | Controller | Teacher | Deacon | Student | Parent |
|------------|-------------|--------------|------------|---------|--------|---------|--------|
| `events:view` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| `events:create` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `events:edit` | ✅ | ✅ | ✅ | ❌ (own events) | ❌ | ❌ | ❌ |
| `events:delete` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `events:manage_calendar_types` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `events:manage_attendance` | ✅ | ✅ | ✅ | ✅ (assigned) | ❌ | ❌ | ❌ |
| `events:manage_residents` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |

### Attendance Module (الحضور)

| Permission | Super Admin | Church Admin | Controller | Teacher | Deacon | Student | Parent |
|------------|-------------|--------------|------------|---------|--------|---------|--------|
| `attendance:view` | ✅ | ✅ | ✅ | ✅ (own class) | ✅ | ✅ (own) | ✅ (children) |
| `attendance:mark` | ✅ | ✅ | ✅ | ✅ (own class) | ❌ | ❌ | ❌ |
| `attendance:kiosk_mode` | ✅ | ✅ | ✅ | ✅ (own event) | ❌ | ❌ | ❌ |
| `attendance:qr_scan` | ✅ | ✅ | ✅ | ✅ (own event) | ❌ | ❌ | ❌ |
| `attendance:export` | ✅ | ✅ | ✅ | ✅ (own class) | ❌ | ❌ | ❌ |
| `attendance:reports` | ✅ | ✅ | ✅ | ✅ (own class) | ❌ | ❌ | ❌ |

### Academic Years & Planning (السنوات والتخطيط)

| Permission | Super Admin | Church Admin | Controller | Teacher | Deacon | Student | Parent |
|------------|-------------|--------------|------------|---------|--------|---------|--------|
| `academic_years:view` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| `academic_years:manage` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `academic_periods:manage` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |

### Exams & Grades (الامتحانات والدرجات)

| Permission | Super Admin | Church Admin | Controller | Teacher | Deacon | Student | Parent |
|------------|-------------|--------------|------------|---------|--------|---------|--------|
| `exams:view` | ✅ | ✅ | ✅ | ✅ (own class) | ✅ | ✅ (own) | ✅ (children) |
| `exams:create` | ✅ | ✅ | ✅ | ✅ (own class) | ❌ | ❌ | ❌ |
| `exams:edit` | ✅ | ✅ | ✅ | ✅ (own exams) | ❌ | ❌ | ❌ |
| `exams:delete` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `grades:enter` | ✅ | ✅ | ✅ | ✅ (own class) | ❌ | ❌ | ❌ |
| `grades:edit` | ✅ | ✅ | ✅ | ✅ (own grades) | ❌ | ❌ | ❌ |
| `grades:view_all` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `results:view` | ✅ | ✅ | ✅ | ✅ (own class) | ✅ | ✅ (own) | ✅ (children) |
| `results:correct` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `results:approve_correction` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |

### Missing Students (الطلاب المتغيبون)

| Permission | Super Admin | Church Admin | Controller | Teacher | Deacon | Student | Parent |
|------------|-------------|--------------|------------|---------|--------|---------|--------|
| `missing:view` | ✅ | ✅ | ✅ | ✅ (own tasks) | ❌ | ❌ | ❌ (own children) |
| `missing:create` | ✅ | ✅ | ✅ | ✅ (own class) | ❌ | ❌ | ❌ |
| `missing:edit` | ✅ | ✅ | ✅ | ✅ (own tasks) | ❌ | ❌ | ❌ |
| `missing:delete` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `missing:assign_users` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `missing:mark_done` | ✅ | ✅ | ✅ | ✅ (assigned) | ❌ | ❌ | ❌ |
| `missing:reports` | ✅ | ✅ | ✅ | ✅ (own class) | ❌ | ❌ | ❌ |

### Users, Roles & Permissions (المستخدمين والأدوار)

| Permission | Super Admin | Church Admin | Controller | Teacher | Deacon | Student | Parent |
|------------|-------------|--------------|------------|---------|--------|---------|--------|
| `users:view` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `users:create` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| `users:edit` | ✅ | ✅ | ❌ | ❌ | ❌ (own profile) | ❌ (own profile) | ❌ (own profile) |
| `users:delete` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| `users:manage_roles` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| `roles:view` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `roles:manage` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| `permissions:manage` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |

### Settings & System (الإعدادات والنظام)

| Permission | Super Admin | Church Admin | Controller | Teacher | Deacon | Student | Parent |
|------------|-------------|--------------|------------|---------|--------|---------|--------|
| `settings:view` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `settings:edit_general` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| `settings:edit_academic` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `settings:edit_notifications` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `settings:edit_appearance` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| `activity_logs:view` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `backup:manage` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |

---

## صلاحيات التطبيقات الأخرى

### Deacons Website (الموقع العام)

| Permission | Super Admin | Church Admin | Content Editor | Public User |
|------------|-------------|--------------|----------------|-------------|
| `dw:view_public` | ✅ | ✅ | ✅ | ✅ |
| `dw:manage_pages` | ✅ | ✅ | ✅ | ❌ |
| `dw:manage_news` | ✅ | ✅ | ✅ | ❌ |
| `dw:manage_events` | ✅ | ✅ | ✅ | ❌ |
| `dw:manage_media` | ✅ | ✅ | ✅ | ❌ |
| `dw:manage_menu` | ✅ | ✅ | ✅ | ❌ |
| `dw:manage_donations` | ✅ | ✅ | ❌ | ❌ |
| `dw:view_analytics` | ✅ | ✅ | ❌ | ❌ |

### Liturgy Presentation (عرض الليتورجيا)

| Permission | Super Admin | Church Admin | Liturgy Operator | Public User |
|------------|-------------|--------------|------------------|-------------|
| `liturgy:view_presentation` | ✅ | ✅ | ✅ | ❌ (يتطلب login) |
| `liturgy:manage_content` | ✅ | ✅ | ✅ | ❌ |
| `liturgy:upload_media` | ✅ | ✅ | ✅ | ❌ |
| `liturgy:organize_content` | ✅ | ✅ | ✅ | ❌ |
| `liturgy:remote_control` | ✅ | ✅ | ✅ | ❌ |
| `liturgy:manage_screens` | ✅ | ✅ | ✅ | ❌ |
| `liturgy:offline_sync` | ✅ | ✅ | ✅ | ❌ |
| `liturgy:manage_calendar` | ✅ | ✅ | ✅ | ❌ |

### Synaxarion Website (موقع السينكسار)

| Permission | Super Admin | Church Admin | Content Editor | Public User |
|------------|-------------|--------------|----------------|-------------|
| `synaxarion:view_public` | ✅ | ✅ | ✅ | ✅ |
| `synaxarion:manage_content` | ✅ | ✅ | ✅ | ❌ |
| `synaxarion:manage_calendar` | ✅ | ✅ | ✅ | ❌ |
| `synaxarion:advanced_search` | ✅ | ✅ | ✅ | ✅ |
| `synaxarion:export_content` | ✅ | ✅ | ✅ | ✅ (محدود) |

---

## Permission Categories (فئات الصلاحيات - للـ UI)

```
members.*          → Members Management
classes.*          → Classes Management
events.*           → Events Management
attendance.*       → Attendance Management
academic_years.*   → Academic Years
academic_periods.* → Academic Periods
exams.*            → Exams Management
grades.*           → Grades Management
results.*          → Results Management
missing.*          → Missing Students
users.*            → Users Management
roles.*            → Roles Management
permissions.*      → Permissions Management
settings.*         → Settings
activity_logs.*    → Activity Logs
backup.*           → Backup/Restore
dw.*               → Deacons Website
liturgy.*          → Liturgy Presentation
synaxarion.*       → Synaxarion Website
```

---

## Permission Actions (إجراءات الصلاحيات القياسية)

| Action | الوصف |
|--------|-------|
| `view` | عرض/قراءة |
| `create` | إنشاء جديد |
| `edit` | تعديل موجود |
| `delete` | حذف |
| `export` | تصدير بيانات |
| `import` | استيراد بيانات |
| `manage` | إدارة شاملة (create+edit+delete+config) |
| `assign` | تعيين/ربط (مستخدمين، فصول، إلخ) |
| `mark` | تعليم (حضور، done، إلخ) |
| `approve` | موافقة (تصحيح، طلبات) |
| `view_all` | عرض جميع البيانات (ليس مقيداً بالنطاق) |

---

## Resource-Level Permissions (مستقبلي - Phase 2+)

للدعم المستقبلي لـ **Multi-church** و **Class-scoped** permissions:

```typescript
// مثال: معلم يرى فصله فقط
interface ResourcePermission {
  permission: 'members:view';
  resourceType: 'class';
  resourceId: 'class-uuid';
  scope: 'own' | 'all' | 'assigned';
}

// مثال: كنيسة محددة في multi-tenancy
interface TenantPermission {
  permission: 'members:create';
  tenantId: 'church-uuid';
}
```

---

## Default Role Assignments (تعيين الأدوار الافتراضي)

| عند إنشاء مستخدم جديد | الدور الافتراضي |
|----------------------|----------------|
| أول مستخدم في النظام | Super Admin |
| مستخدم جديد لكنيسة موجودة | لا دور (يعينه Church Admin) |
| طالب مسجل في فصل | Student (auto-assigned) |
| ولي أمر مضاف لطالب | Parent (auto-assigned) |
| معلم مضاف لفصل | Teacher (auto-assigned) |

---

## Permission Inheritance (توريث الصلاحيات)

```
Super Admin
  └── Church Admin
        └── Controller
              ├── Teacher (class-scoped)
              └── Deacon (limited)
        ├── Content Editor (Deacons Website)
        └── Liturgy Operator
```

- الأدوار العليا ترث صلاحيات الدنيا
- يمكن إضافة `deny` rules للاستثناءات
- `Super Admin` يتجاوز كل القيود

---

## Audit Requirements for Roles/Permissions (متطلبات التدقيق)

| الحدث | يسجل؟ | التفاصيل |
|-------|--------|-----------|
| Role assignment/removal | ✅ | من، لمن، الدور، متى |
| Permission override | ✅ | من، لمن، الصلاحية، allow/deny |
| Role creation/edit/deletion | ✅ | التفاصيل الكاملة |
| Permission matrix change | ✅ | قبل/بعد |
| Bulk role changes | ✅ | قائمة المستخدمين المتأثرين |

---

## Next Steps (الخطوات التالية)

1. **مراجعة مع المستخدم** - تأكيد المصفوفة، إضافة أدوار مفقودة
2. **إنشاء USER_JOURNEYS.md** - رحلات المستخدمين لكل دور
3. **إنشاء SCOPE_AND_REQUIREMENTS.md** - نطاق المشروع
4. **الانتقال إلى Phase 03: Feature Catalog** - تفصيل كل ميزة

---

*تم إنشاؤه في: 2026-11-27 | Phase 02 - Requirements Analysis*
