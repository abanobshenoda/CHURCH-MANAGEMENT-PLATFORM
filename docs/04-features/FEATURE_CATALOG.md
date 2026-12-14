# Feature Catalog - كتالوج الميزات

> **المرحلة**: Phase 03 - Feature Catalog
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الهيكل**: كل ميزة رئيسية في فولدر، كل ميزة فرعية في ملف منفصل

---

## نظرة عامة

هذا الكتالوج يفهرس جميع الميزات المقسمة حسب التطبيق. كل ميزة موثقة بملف منفصل يتبع الـ Template القياسي (18 قسم).

---

## هيكل المجلدات (Folder Structure)

```
docs/04-features/
├── FEATURE_CATALOG.md                    (هذا الملف - الفهرس الرئيسي)
├── BUSINESS_RULES.md                     (القواعد التجارية المجمعة)
├── FEATURE_DEPENDENCY_MAP.md             (خريطة التبعيات)
├── controller/
│   ├── members/
│   │   ├── OVERVIEW.md
│   │   ├── MEMBER_CRUD.md
│   │   ├── MEMBER_ADD_TIMELINE.md        (14-step modal)
│   │   ├── MEMBER_FILTERS.md             (16+ فلتر)
│   │   ├── MEMBER_BULK_ACTIONS.md        (7 actions)
│   │   ├── MEMBER_EXPORT.md              (8 formats)
│   │   ├── MEMBER_FAMILY.md              (Family management)
│   │   ├── MEMBER_MERGE.md
│   │   └── MEMBER_GRADES_VIEW.md
│   ├── classes/
│   │   ├── OVERVIEW.md
│   │   ├── CLASS_CRUD.md
│   │   ├── CLASS_TRANSFER.md
│   │   ├── CLASS_TEACHERS.md
│   │   ├── CLASS_COMMUNICATION.md
│   │   └── CLASS_EXPORT.md
│   ├── events/
│   │   ├── OVERVIEW.md
│   │   ├── EVENT_CRUD.md
│   │   ├── EVENT_CALENDAR_TYPES.md
│   │   ├── EVENT_ATTENDANCE_MODES.md     (3 modes)
│   │   ├── EVENT_REPEAT_PATTERNS.md
│   │   ├── EVENT_LOCATION.md
│   │   ├── EVENT_RESIDENTS.md
│   │   └── EVENT_CARD_ACTIONS.md
│   ├── attendance/
│   │   ├── OVERVIEW.md
│   │   ├── ATTENDANCE_SESSIONS.md
│   │   ├── ATTENDANCE_KIOSK_MODE.md
│   │   ├── ATTENDANCE_QR_SCAN.md
│   │   ├── ATTENDANCE_MANUAL.md
│   │   ├── ATTENDANCE_REPORTS.md
│   │   └── ATTENDANCE_HISTORY.md
│   ├── academic-years/
│   │   ├── OVERVIEW.md
│   │   ├── ACADEMIC_YEAR_CRUD.md
│   │   ├── ACADEMIC_PERIODS.md           (Study/Review/Exams/Break)
│   │   ├── ACADEMIC_TIMELINE.md
│   │   └── HISTORICAL_DATA.md
│   ├── exams/
│   │   ├── OVERVIEW.md
│   │   ├── EXAM_CRUD.md
│   │   ├── SUBJECTS_MANAGEMENT.md
│   │   ├── GRADE_ENTRY.md                (Single + Bulk)
│   │   ├── GRADE_VALIDATION.md
│   │   └── EXAM_TYPES.md
│   ├── grades/
│   │   ├── OVERVIEW.md
│   │   ├── GRADE_ENTRY_GRID.md
│   │   ├── GRADE_BULK_ENTRY.md
│   │   ├── GRADE_CALCULATION.md
│   │   └── BEHAVIOR_DEGREE.md
│   ├── results/
│   │   ├── OVERVIEW.md
│   │   ├── RESULTS_DISPLAY.md            (Professional display)
│   │   ├── TERM_SELECTION.md
│   │   ├── RESULTS_EXPORT.md
│   │   └── RESULTS_PERCENTAGE.md
│   ├── missing-students/
│   │   ├── OVERVIEW.md
│   │   ├── MISSING_TASK_CREATION.md      (Detailed modal)
│   │   ├── MISSING_MULTI_USER.md         (Multi-user assignment)
│   │   ├── MISSING_STATUS_WORKFLOW.md    (Waiting→In Progress→Done)
│   │   ├── MISSING_REPEAT_PATTERNS.md
│   │   ├── MISSING_REPORTS.md
│   │   └── MISSING_EXPORT.md
│   ├── users-roles/
│   │   ├── OVERVIEW.md
│   │   ├── USERS_CRUD.md
│   │   ├── ROLES_MANAGEMENT.md
│   │   ├── PERMISSIONS_MATRIX.md
│   │   ├── RESOURCE_PERMISSIONS.md       (Future)
│   │   └── AUDIT_TRAIL.md
│   ├── notifications/
│   │   ├── OVERVIEW.md
│   │   ├── IN_APP_NOTIFICATIONS.md       (Socket.IO)
│   │   ├── EMAIL_NOTIFICATIONS.md
│   │   ├── WHATSAPP_INTEGRATION.md
│   │   ├── NOTIFICATION_TEMPLATES.md
│   │   └── PUSH_NOTIFICATIONS.md
│   ├── reports/
│   │   ├── OVERVIEW.md
│   │   ├── DASHBOARD_REPORTS.md
│   │   ├── CUSTOM_REPORT_BUILDER.md
│   │   ├── SCHEDULED_REPORTS.md
│   │   └── EXPORT_FORMATS.md
│   ├── calendar/
│   │   ├── OVERVIEW.md
│   │   ├── EVENTS_CALENDAR.md
│   │   ├── ACADEMIC_CALENDAR.md
│   │   └── PERSONAL_CALENDAR.md
│   ├── settings/
│   │   ├── OVERVIEW.md
│   │   ├── GENERAL_SETTINGS.md
│   │   ├── ACADEMIC_SETTINGS.md
│   │   ├── NOTIFICATION_SETTINGS.md
│   │   └── APPEARANCE_SETTINGS.md
│   ├── import-export/
│   │   ├── OVERVIEW.md
│   │   ├── EXCEL_IMPORT.md
│   │   ├── IMPORT_VALIDATION.md
│   │   ├── MULTI_FORMAT_EXPORT.md        (8 formats)
│   │   └── QR_GENERATION.md
│   └── activity-logs/
│       ├── OVERVIEW.md
│       ├── AUDIT_LOGGING.md
│       ├── LOG_VIEWER.md
│       └── RETENTION_POLICY.md
├── liturgy/
│   ├── content-management/
│   │   ├── OVERVIEW.md
│   │   ├── MEDIA_UPLOAD.md
│   │   ├── CONTENT_ORGANIZATION.md       (8 content types)
│   │   ├── COPTIC_CALENDAR_INTEGRATION.md
│   │   ├── BILINGUAL_CONTENT.md          (AR/Coptic)
│   │   ├── VERSION_CONTROL.md
│   │   └── BULK_IMPORT.md
│   ├── presentation-mode/
│   │   ├── OVERVIEW.md
│   │   ├── PRESENTATION_VIEW.md
│   │   ├── DISPLAY_MODES.md              (Full/Split/Ticker)
│   │   ├── HIGH_CONTRAST_THEME.md
│   │   ├── FONT_SCALING.md
│   │   ├── KEYBOARD_SHORTCUTS.md
│   │   ├── AUTO_ADVANCE.md
│   │   └── BOOKMARKS_QUICK_JUMP.md
│   ├── multi-screen/
│   │   ├── OVERVIEW.md
│   │   ├── MULTI_SCREEN_SYNC.md
│   │   ├── SCREEN_CONFIGURATION.md       (3+ screens)
│   │   └── BROADCAST_CHANNEL.md
│   ├── remote-control/
│   │   ├── OVERVIEW.md
│   │   ├── MOBILE_REMOTE.md
│   │   ├── THUMBNAIL_NAVIGATION.md
│   │   ├── GESTURE_CONTROL.md
│   │   └── LOCAL_NETWORK_COMM.md
│   └── offline-sync/
│       ├── OVERVIEW.md
│       ├── SERVICE_WORKER.md
│       ├── INDEXEDDB_STORAGE.md
│       ├── OFFLINE_QUEUE.md
│       ├── SYNC_STRATEGY.md
│       └── THEME_OFFLINE_STORAGE.md
├── synaxarion/
│   ├── daily-readings/
│   │   ├── OVERVIEW.md
│   │   ├── DAILY_AUTO_CONTENT.md
│   │   ├── VERSES_DISPLAY.md
│   │   ├── COPTIC_WORDS.md
│   │   └── SYNAXARION_DAILY.md
│   ├── coptic-calendar/
│   │   ├── OVERVIEW.md
│   │   ├── COPTIC_GREGORIAN_CONVERTER.md
│   │   ├── FEASTS_FASTS_CALENDAR.md
│   │   ├── COPTIC_MONTHS.md
│   │   └── PARALLEL_DISPLAY.md
│   ├── advanced-search/
│   │   ├── OVERVIEW.md
│   │   ├── SEARCH_BY_SAINT.md
│   │   ├── SEARCH_BY_DATE.md             (Coptic/Gregorian)
│   │   ├── SEARCH_BY_OCCASION.md
│   │   ├── FULL_TEXT_SEARCH.md
│   │   └── SEARCH_FILTERS.md
│   ├── saint-profiles/
│   │   ├── OVERVIEW.md
│   │   ├── SAINT_BIOGRAPHY.md
│   │   ├── SAINT_FEAST_DATE.md
│   │   ├── SAINT_ICON.md
│   │   ├── SAINT_PRAYERS.md
│   │   └── SAINT_REFERENCES.md
│   └── date-converter/
│       ├── OVERVIEW.md
│       ├── COPTIC_TO_GREGORIAN.md
│       ├── GREGORIAN_TO_COPTIC.md
│       ├── DATE_VALIDATION.md
│       └── OCCASION_ON_DATE.md
├── deacons-website/
│   ├── cms/
│   │   ├── OVERVIEW.md
│   │   ├── PAGE_MANAGEMENT.md
│   │   ├── NEWS_MANAGEMENT.md
│   │   ├── EVENTS_MANAGEMENT.md
│   │   ├── MEDIA_LIBRARY.md
│   │   └── MENU_MANAGEMENT.md
│   ├── public-pages/
│   │   ├── OVERVIEW.md
│   │   ├── HOME_PAGE.md
│   │   ├── ABOUT_PAGE.md
│   │   ├── NEWS_LIST_DETAIL.md
│   │   ├── EVENTS_CALENDAR_PUBLIC.md
│   │   ├── PROGRAMS_PAGE.md
│   │   ├── GALLERY_PAGE.md
│   │   ├── CONTACT_PAGE.md
│   │   └── DONATIONS_PAGE.md
│   └── multi-lang/
│       ├── OVERVIEW.md
│       ├── AR_EN_SWITCHING.md
│       ├── RTL_LTR_SUPPORT.md
│       ├── CONTENT_TRANSLATION.md
│       └── SEO_MULTILANG.md
└── shared/
    ├── liturgical-theming/
    │   ├── OVERVIEW.md
    │   ├── SEASONAL_THEMES.md            (10 seasons)
    │   ├── FEAST_DAY_THEMES.md
    │   ├── AUTO_SWITCHING.md
    │   ├── HIGH_CONTRAST_VARIANTS.md
    │   ├── CSS_VARIABLES_SYSTEM.md
    │   ├── THEME_BUILDER_ADMIN.md
    │   ├── USER_PREFERENCES.md
    │   ├── OFFLINE_THEME_STORAGE.md
    │   └── SMOOTH_TRANSITIONS.md
    ├── authentication/
    │   ├── OVERVIEW.md
    │   ├── JWT_AUTH.md
    │   ├── REFRESH_TOKEN_ROTATION.md
    │   ├── REMEMBER_ME.md
    │   ├── FORGOT_PASSWORD.md
    │   ├── SPLASH_SCREEN.md
    │   └── RBAC_ENFORCEMENT.md
    ├── ui-components/
    │   ├── OVERVIEW.md
    │   ├── DESIGN_SYSTEM.md
    │   ├── MODAL_VS_SHEET.md
    │   ├── DATA_TABLE.md
    │   ├── FORM_COMPONENTS.md
    │   ├── RICH_TEXT_EDITOR.md           (Tiptap)
    │   ├── QR_COMPONENTS.md
    │   └── CHART_COMPONENTS.md
    ├── api-client/
    │   ├── OVERVIEW.md
    │   ├── TANSTACK_QUERY_SETUP.md
    │   ├── API_INTERCEPTORS.md
    │   ├── ERROR_HANDLING.md
    │   └── OFFLINE_MUTATIONS.md
    └── utilities/
        ├── OVERVIEW.md
        ├── DATE_UTILITIES.md             (Coptic/Gregorian/Hijri)
        ├── VALIDATION_UTILITIES.md       (Zod schemas)
        ├── FILE_UTILITIES.md
        ├── EXPORT_UTILITIES.md
        ├── NATIONAL_ID_VALIDATION.md
        └── COPTIC_CALENDAR_UTILS.md
```

---

## فهرس الميزات حسب الأولوية (Priority Index)

### 🔴 Critical (Must Have - Phase 1 Core)

| الميزة | التطبيق | الملفات | حالة |
|---------|---------|---------|------|
| **Member Management** | Controller | 9 ملفات | 📝 Pending |
| **Authentication & RBAC** | Shared | 7 ملفات | 📝 Pending |
| **Liturgical Theming** | Shared | 9 ملفات | 📝 Pending |
| **Attendance (Kiosk + QR)** | Controller | 7 ملفات | 📝 Pending |
| **Events with 3 Attendance Modes** | Controller | 7 ملفات | 📝 Pending |
| **Liturgy Presentation Mode** | Liturgy | 8 ملفات | 📝 Pending |
| **Liturgy Offline Sync** | Liturgy | 6 ملفات | 📝 Pending |
| **Synaxarion Daily Readings** | Synaxarion | 5 ملفات | 📝 Pending |
| **Synaxarion Coptic Calendar** | Synaxarion | 5 ملفات | 📝 Pending |

### 🟠 High (Should Have - Phase 1 Extended)

| الميزة | التطبيق | الملفات | حالة |
|---------|---------|---------|------|
| **Classes Management** | Controller | 6 ملفات | 📝 Pending |
| **Academic Years & Periods** | Controller | 5 ملفات | 📝 Pending |
| **Exams & Grades** | Controller | 5 ملفات | 📝 Pending |
| **Results & Correction** | Controller | 5 ملفات | 📝 Pending |
| **Missing Students** | Controller | 7 ملفات | 📝 Pending |
| **Users/Roles/Permissions** | Controller | 6 ملفات | 📝 Pending |
| **Liturgy Content Management** | Liturgy | 7 ملفات | 📝 Pending |
| **Liturgy Multi-screen** | Liturgy | 4 ملفات | 📝 Pending |
| **Liturgy Remote Control** | Liturgy | 5 ملفات | 📝 Pending |
| **Synaxarion Advanced Search** | Synaxarion | 6 ملفات | 📝 Pending |
| **Synaxarion Saint Profiles** | Synaxarion | 6 ملفات | 📝 Pending |
| **Deacons Website CMS** | Deacons | 6 ملفات | 📝 Pending |
| **Deacons Public Pages** | Deacons | 9 ملفات | 📝 Pending |

### 🟡 Medium (Nice to Have - Phase 1 Polish)

| الميزة | التطبيق | الملفات | حالة |
|---------|---------|---------|------|
| **Notifications** | Controller | 6 ملفات | 📝 Pending |
| **Reports** | Controller | 5 ملفات | 📝 Pending |
| **Calendar** | Controller | 4 ملفات | 📝 Pending |
| **Settings** | Controller | 5 ملفات | 📝 Pending |
| **Import/Export** | Controller | 5 ملفات | 📝 Pending |
| **Activity Logs** | Controller | 4 ملفات | 📝 Pending |
| **Synaxarion Date Converter** | Synaxarion | 5 ملفات | 📝 Pending |
| **Deacons Multi-lang** | Deacons | 5 ملفات | 📝 Pending |
| **Shared UI Components** | Shared | 8 ملفات | 📝 Pending |
| **Shared API Client** | Shared | 5 ملفات | 📝 Pending |
| **Shared Utilities** | Shared | 7 ملفات | 📝 Pending |

---

## إجمالي الملفات المتوقعة: ~180 ملف

| التطبيق | المجلدات الفرعية | عدد الملفات التقريبي |
|----------|-----------------|---------------------|
| **Controller** | 16 مجلد | ~90 ملف |
| **Liturgy** | 4 مجلدات | ~23 ملف |
| **Synaxarion** | 4 مجلدات | ~21 ملف |
| **Deacons Website** | 3 مجلدات | ~20 ملف |
| **Shared** | 4 مجلدات | ~34 ملف |
| **Root** | - | 3 ملفات (Catalog، Rules، Dependency Map) |
| **المجموع** | **31 مجلد** | **~191 ملف** |

---

## Template المعياري لكل Feature File (18 قسم)

كل ملف ميزة يجب أن يحتوي على الأقسام الـ 18 التالية:

```markdown
# Feature Name

### 1. Overview
ما الذي تفعله هذه الميزة؟

### 2. Business Purpose
لماذا نحتاجها؟ ما القيمة التجارية؟

### 3. Users and Permissions
من يستخدمها؟ ما الصلاحيات المطلوبة؟

### 4. User Journey
رحلة المستخدم الكاملة خطوة بخطوة

### 5. UI Components
قائمة جميع المكونات المطلوبة

### 6. Frontend Implementation
الصفحات، المكونات، hooks، API integration

### 7. Backend Implementation
NestJS module، controllers، services، DTOs، endpoints

### 8. Database Requirements
Models، fields، relations، constraints

### 9. Business Rules
المنطق والشروط التجارية

### 10. Validation
متطلبات التحقق (Zod schemas)

### 11. Edge Cases
السيناريوهات الاستثنائية

### 12. Required Packages
الحزم المطلوبة وأغراضها

### 13. Helpful Tools
أدوات مجانية مفيدة

### 14. Implementation Steps
تقسيم لمهام صغيرة مرتبة

### 15. Testing
كيف نختبر الميزة

### 16. Dependencies
ميزات أخرى يجب إنجازها أولاً

### 17. Completion Criteria
متى تعتبر الميزة مكتملة

### 18. Future Improvements
تحسينات محتملة مستقبلاً
```

---

## خطة الإنشاء (Creation Plan)

سأقوم بإنشاء الملفات بالترتيب التالي:

1. **أولاً**: Root files (FEATURE_CATALOG.md ✅، BUSINESS_RULES.md، FEATURE_DEPENDENCY_MAP.md)
2. **ثانياً**: Shared features (Authentication، Liturgical Theming، UI Components، API Client، Utilities) - الأساس المشترك
3. **ثالثاً**: Controller features (الأكبر - Members أولاً، ثم Attendance، Events، إلخ)
4. **رابعاً**: Liturgy features (Presentation Mode، Offline Sync، Multi-screen، Remote Control، Content Management)
5. **خامساً**: Synaxarion features (Daily Readings، Coptic Calendar، Search، Profiles)
6. **سادساً**: Deacons Website features (CMS، Public Pages، Multi-lang)

---

## Next Steps (الخطوات التالية)

1. إنشاء `BUSINESS_RULES.md` و `FEATURE_DEPENDENCY_MAP.md`
2. البدء في إنشاء ملفات الميزات المشتركة (Shared)
3. مراجعة مع المستخدم بعد كل مجموعة رئيسية

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog*
