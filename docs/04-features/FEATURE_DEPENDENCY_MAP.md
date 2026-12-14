# Feature Dependency Map - خريطة تبعيات الميزات

> **المرحلة**: Phase 03 - Feature Catalog
> **التاريخ**: 2026-11-27
> **الحالة**: مسودة للمراجعة
> **الغرض**: تحديد ترتيب التنفيذ بناءً على التبعيات بين الميزات

---

## مصفوفة التبعيات (Dependency Matrix)

الرموز:
- 🔴 **Blocks** = يجب إكمال الميزة A قبل البدء في الميزة B
- 🟡 **Influences** = الميزة A تؤثر على تصميم الميزة B (يمكن التوازي مع تنسيق)
- 🟢 **Independent** = لا تبعية، يمكن العمل بالتوازي

---

## 1. Shared Features (الأساس المشترك - يجب البدء بها)

| الميزة | تليها (Blocks) | تؤثر على (Influences) | مستقلة عن |
|---------|---------------|----------------------|----------|
| **Authentication (JWT + RBAC)** | جميع الميزات تقريباً | جميع الميزات | - |
| **Liturgical Theming** | جميع التطبيقات UI | جميع تطبيقات Frontend | - |
| **UI Components Library** | جميع صفحات Frontend | جميع الميزات | - |
| **API Client (TanStack Query)** | جميع استدعاءات API | جميع الميزات | - |
| **Utilities (Date, Validation, Coptic Calendar)** | Members, Events, Liturgy, Synaxarion | جميع الميزات | - |
| **Coptic Calendar Algorithm** | Liturgical Theming, Synaxarion, Liturgy | Academic Years, Events | - |

**ترتيب التنفيذ المقترح لـ Shared:**
```
1. Coptic Calendar Algorithm (لا تبعيات)
2. Authentication (JWT + RBAC) (يعتمد على Coptic Calendar للتواريخ)
3. Utilities (Date, Validation, National ID) (تعتمد على Coptic Calendar)
4. Liturgical Theming (تعتمد على Coptic Calendar + Authentication للـ user preferences)
5. UI Components Library (تعتمد على Liturgical Theming للـ CSS variables)
6. API Client (يعتمد على Authentication للـ interceptors)
```

---

## 2. Controller Features (الأكبر - يعتمد على Shared)

### Level 0: لا تبعيات داخل Controller (يمكن البدء بعد Shared)
| الميزة | تعتمد على (Shared) |
|---------|-------------------|
| **Academic Years & Periods** | Authentication, Utilities, Coptic Calendar |
| **Settings** | Authentication, UI Components |
| **Activity Logs** | Authentication, API Client |

### Level 1: تعتمد على Level 0
| الميزة | تعتمد على (Controller Level 0) | تعتمد على (Shared) |
|---------|------------------------------|-------------------|
| **Members Management** | Academic Years (للـ Year of Study), Settings | Auth, UI Components, Utilities, National ID Validation, Liturgical Theming |
| **Classes Management** | Academic Years, Members (للطلاب) | Auth, UI Components |
| **Events Management** | Academic Years, Members, Classes | Auth, UI Components, Utilities, Coptic Calendar, Liturgical Theming |

### Level 2: تعتمد على Level 1
| الميزة | تعتمد على (Controller Level 1) | تعتمد على (Shared) |
|---------|------------------------------|-------------------|
| **Attendance Management** | Events (للجلسات), Members, Classes | Auth, UI Components, Liturgical Theming, QR Components, Camera API |
| **Exams Management** | Academic Years, Classes, Members, Subjects | Auth, UI Components, Utilities |
| **Missing Students** | Members, Users/Roles, Classes, Events | Auth, UI Components, Utilities |

### Level 3: تعتمد على Level 2
| الميزة | تعتمد على (Controller Level 2) | تعتمد على (Shared) |
|---------|------------------------------|-------------------|
| **Grades Management** | Exams, Members, Classes | Auth, UI Components |
| **Results Management** | Grades, Academic Periods, Behavior Degree | Auth, UI Components, Liturgical Theming |
| **Results Correction** | Results | Auth, UI Components, Activity Logs |

### Level 4: ميزات داعمة (يمكن التوازي مع Level 2-3)
| الميزة | تعتمد على |
|---------|----------|
| **Users/Roles/Permissions** | Authentication (Shared) |
| **Notifications** | Users/Roles, Activity Logs, Email/WhatsApp providers |
| **Reports** | جميع الميزات أعلاه (تجمع البيانات) |
| **Calendar** | Events, Academic Periods, Liturgical Theming |
| **Import/Export** | Members, Classes, Events, Grades, Results |
| **Settings (Academic/Notification/Appearance)** | Users/Roles, Liturgical Theming |

---

## 3. Liturgy Features (يعتمد على Shared + Controller للمستخدمين)

### Level 0: أساس Liturgy
| الميزة | تعتمد على (Shared) | تعتمد على (Controller) |
|---------|-------------------|----------------------|
| **Content Management** | Auth, UI Components, Liturgical Theming, Coptic Calendar, Utilities, Offline Sync | Users/Roles (للـ content editors) |
| **Offline Sync (Service Worker + IndexedDB)** | API Client, Utilities | - |

### Level 1: تعتمد على Content Management
| الميزة | تعتمد على (Liturgy Level 0) | تعتمد على (Shared) |
|---------|----------------------------|-------------------|
| **Presentation Mode** | Content Management, Offline Sync | UI Components, Liturgical Theming (High Contrast), Font Scaling |
| **Multi-Screen Sync** | Presentation Mode | BroadcastChannel API |

### Level 2: تعتمد على Presentation Mode
| الميزة | تعتمد على (Liturgy Level 1) | تعتمد على (Shared) |
|---------|----------------------------|-------------------|
| **Remote Control** | Presentation Mode, Multi-Screen | Local Network Comm, UI Components |
| **High Contrast Theme** | Liturgical Theming | Presentation Mode |

---

## 4. Synaxarion Features (يعتمد على Shared + Liturgy Data)

### Level 0: أساس Synaxarion
| الميزة | تعتمد على (Shared) | تعتمد على (Liturgy) |
|---------|-------------------|---------------------|
| **Coptic Calendar (Core Algorithm)** | Coptic Calendar Algorithm (Shared) | - |
| **Daily Readings** | Coptic Calendar, UI Components, Liturgical Theming | Liturgy Content (Synaxarion data) |

### Level 1: تعتمد على Daily Readings + Coptic Calendar
| الميزة | تعتمد على (Synaxarion Level 0) | تعتمد على (Shared) |
|---------|-------------------------------|-------------------|
| **Advanced Search** | Daily Readings, Coptic Calendar | UI Components, Full-text search lib |
| **Saint Profiles** | Daily Readings (Data Source) | UI Components, Liturgical Theming |
| **Date Converter** | Coptic Calendar | UI Components |

---

## 5. Deacons Website Features (يعتمد على Shared)

### Level 0: أساس الموقع
| الميزة | تعتمد على (Shared) |
|---------|-------------------|
| **CMS (Pages, News, Events, Media, Menu)** | Auth, UI Components, Liturgical Theming, Rich Text Editor (Tiptap), Multi-lang utilities |
| **Multi-Lang (AR/EN RTL/LTR)** | UI Components, Liturgical Theming |

### Level 1: تعتمد على CMS
| الميزة | تعتمد على (Deacons Level 0) | تعتمد على (Shared) |
|---------|----------------------------|-------------------|
| **Public Pages (Home, About, News, Events, Programs, Gallery, Contact, Donations)** | CMS, Multi-Lang | UI Components, Liturgical Theming, SEO utilities |

---

## رسم بياني للتبعيات (Mermaid Diagram)

```mermaid
graph TD
    %% Shared Foundation
    CA[Coptic Calendar Algorithm] --> AUTH[Authentication JWT+RBAC]
    CA --> UTIL[Utilities]
    CA --> LT[Liturgical Theming]
    
    AUTH --> UIC[UI Components Library]
    AUTH --> API[API Client]
    
    LT --> UIC
    UTIL --> MEM[Members Management]
    UTIL --> EVT[Events Management]
    UTIL --> ACAD[Academic Years]
    
    %% Controller Level 0
    ACAD --> MEM
    ACAD --> CLS[Classes Management]
    ACAD --> EVT
    SET[Settings] --> MEM
    SET --> CLS
    LOG[Activity Logs] --> ALL
    
    %% Controller Level 1
    MEM --> CLS
    MEM --> EVT
    CLS --> EVT
    
    %% Controller Level 2
    EVT --> ATT[Attendance Management]
    MEM --> ATT
    CLS --> ATT
    ACAD --> EXM[Exams Management]
    MEM --> EXM
    CLS --> EXM
    MEM --> MIS[Missing Students]
    USR[Users/Roles] --> MIS
    CLS --> MIS
    EVT --> MIS
    
    %% Controller Level 3
    EXM --> GRD[Grades Management]
    MEM --> GRD
    CLS --> GRD
    GRD --> RES[Results Management]
    ACAD --> RES
    BEH[Behavior Degree] --> RES
    RES --> COR[Results Correction]
    LOG --> COR
    
    %% Controller Level 4 (Parallel)
    USR --> NOT[Notifications]
    LOG --> NOT
    ALL --> REP[Reports]
    EVT --> CAL[Calendar]
    ACAD --> CAL
    MEM --> IMP[Import/Export]
    CLS --> IMP
    EVT --> IMP
    GRD --> IMP
    RES --> IMP
    
    %% Liturgy
    LT --> LCM[Liturgy Content Management]
    CA --> LCM
    UTIL --> LCM
    AUTH --> LCM
    UIC --> LCM
    LCM --> OFF[Offline Sync]
    OFF --> PRES[Presentation Mode]
    LCM --> PRES
    LT --> PRES
    UIC --> PRES
    PRES --> MULTI[Multi-Screen Sync]
    MULTI --> REM[Remote Control]
    PRES --> REM
    LT --> HC[High Contrast Theme]
    PRES --> HC
    
    %% Synaxarion
    CA --> CCAL[Synaxarion Coptic Calendar]
    LCM --> DR[Daily Readings]
    CCAL --> DR
    LT --> DR
    UIC --> DR
    DR --> AS[Advanced Search]
    CCAL --> AS
    UIC --> AS
    DR --> SP[Saint Profiles]
    LT --> SP
    CCAL --> DC[Date Converter]
    UIC --> DC
    
    %% Deacons Website
    LT --> DW_CMS[Deacons CMS]
    UIC --> DW_CMS
    AUTH --> DW_CMS
    TI[Tiptap Editor] --> DW_CMS
    ML[Multi-Lang] --> DW_CMS
    DW_CMS --> DW_PUB[Deacons Public Pages]
    ML --> DW_PUB
    LT --> DW_PUB
    UIC --> DW_PUB
```

---

## ترتيب التنفيذ المقترح (Implementation Phases)

### Phase 3A: Foundation (أسابيع 1-2)
```
1. Coptic Calendar Algorithm (Shared)
2. Authentication JWT+RBAC (Shared)
3. Utilities: Date, Validation, National ID (Shared)
4. Liturgical Theming (Shared) - يعتمد على 1,2,3
5. UI Components Library (Shared) - يعتمد على 4
6. API Client - TanStack Query (Shared) - يعتمد على 2
```

### Phase 3B: Controller Core (أسابيع 3-6)
```
7. Academic Years & Periods (Controller) - يعتمد على 1,3
8. Settings (Controller) - يعتمد على 2,5
9. Members Management (Controller) - يعتمد على 2,3,4,5,6,7,8
10. Classes Management (Controller) - يعتمد على 7,9
11. Events Management (Controller) - يعتمد على 1,3,4,5,7,9,10
```

### Phase 3C: Controller Advanced (أسابيع 7-10)
```
12. Attendance Management (Controller) - يعتمد على 5,6,9,10,11
13. Exams Management (Controller) - يعتمد على 5,7,9,10
14. Grades Management (Controller) - يعتمد على 9,10,12,13
15. Results Management (Controller) - يعتمد على 7,13,14
16. Results Correction (Controller) - يعتمد على 15,6
17. Missing Students (Controller) - يعتمد على 2,5,9,10,11,16
18. Users/Roles/Permissions (Controller) - يعتمد على 2
```

### Phase 3D: Controller Supporting (أسابيع 11-12)
```
19. Notifications (Controller) - يعتمد على 17,18,6
20. Reports (Controller) - يعتمد على جميع ما سبق
21. Calendar (Controller) - يعتمد على 4,7,11
22. Import/Export (Controller) - يعتمد على 9,10,11,13,15
23. Activity Logs (Controller) - يعتمد على 2,6
```

### Phase 3E: Liturgy (أسابيع 13-15)
```
24. Liturgy Content Management (Liturgy) - يعتمد على 2,4,5,1,18
25. Offline Sync (Liturgy) - يعتمد على 6,24
26. Presentation Mode (Liturgy) - يعتمد على 5,4,25,24
27. Multi-Screen Sync (Liturgy) - يعتمد على 26
28. Remote Control (Liturgy) - يعتمد على 26,27
29. High Contrast Theme (Liturgy) - يعتمد على 4,26
```

### Phase 3F: Synaxarion (أسابيع 16-17)
```
30. Synaxarion Coptic Calendar (Synaxarion) - يعتمد على 1
31. Daily Readings (Synaxarion) - يعتمد على 24,30,4,5
32. Advanced Search (Synaxarion) - يعتمد على 31,30,5
33. Saint Profiles (Synaxarion) - يعتمد على 31,4,5
34. Date Converter (Synaxarion) - يعتمد على 30,5
```

### Phase 3G: Deacons Website (أسابيع 18-19)
```
35. Deacons CMS (Deacons Website) - يعتمد على 2,4,5,25
36. Multi-Lang AR/EN (Deacons Website) - يعتمد على 4,5
37. Deacons Public Pages (Deacons Website) - يعتمد على 35,36,4,5
```

### Phase 3H: Polish & Integration (أسبوع 20)
```
38. Integration Testing جميع الميزات
39. Performance Optimization
40. Documentation Finalization
```

---

## Critical Path (المسار الحرج)

أطول مسار يعتمد على التسلسل:
```
Coptic Calendar → Auth → Liturgical Theming → UI Components → 
Members → Events → Attendance → Grades → Results → Correction
= 11 خطوة متسلسلة = المسار الحرج
```

**التقدير الزمني للمسار الحرج**: ~10-12 أسبوع

---

## Parallelization Opportunities (فرص التوازي)

يمكن العمل بالتوازي على:
- **Shared Foundation** (1-6) - فريق واحد
- **Controller Level 0** (7,8) - بعد Shared
- **Liturgy Content Management** (24) - بعد Shared، بالتوازي مع Controller Level 1
- **Synaxarion Coptic Calendar** (30) - بعد Coptic Calendar Algorithm، بالتوازي
- **Deacons CMS** (35) - بعد Shared، بالتوازي مع Controller Level 2-3

---

## Risk Areas (مناطق مخاطر التبعيات)

| المنطقة | المخاطر | التخفيف |
|---------|---------|---------|
| **Members → Events → Attendance → Grades → Results** | سلسلة طويلة، أي تأخير يتضخم | ابدأ Members مبكراً، prototype Attendance مبكراً |
| **Liturgy Offline Sync** | معقد تقنياً، يؤثر على Presentation | POC مبكر في Phase 3A |
| **Coptic Calendar Algorithm** | أساس للكثير، خطأ فيه يتضاعف | Unit tests شاملة، مراجعة كنسية |
| **Liturgical Theming** | يؤثر على UI جميع التطبيقات | CSS variables approach، testing مبكر |

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog*
