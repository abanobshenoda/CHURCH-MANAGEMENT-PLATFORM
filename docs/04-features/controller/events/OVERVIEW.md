# Events Management - إدارة الفعاليات (Controller)

> **الميزة**: Events Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة
> **المميزات الفريدة**: Calendar Types مع Colors، 3 Attendance Modes (All/Classes/None) مع Show Logic متغير، Repeat Patterns، Google Maps Location، Residents Permissions

---

## 1. Overview
نظام شامل لإدارة فعاليات مدرسة الشمامسة: قداسات، دروس، اجتماعات، رحلات، احتفالات. يدعم أنواع تقويم ملونة، 3 أوضاع حضور مع منطق عرض متغير، تكرار مرن، مواقع مع خرائط، وصلاحيات تعديل مقيمة.

---

## 2. Business Purpose
- تقويم مركزي لجميع فعاليات المدرسة
- ربط الفعاليات بالحضور (Attendance Sessions)
- أنواع تقويم بصرية (ألوان، أيقونات) للتمييز السريع
- 3 أوضاع حضور تحدد من يرى الفعالية ومن يسجل حضور
- تكرار مرن (يومي، أسبوعي، شهري، سنوي، مخصص)
- إدارة مواقع مع Google Maps
- صلاحيات تعديل موزعة (Residents)

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | `events:*` (جميع الفعاليات، Calendar Types، Residents) |
| **Church Admin** | `events:*` |
| **Teacher** | `events:view` (فصوله)، `events:create` (لفصوله)، `events:edit` (فعالياته)، `events:manage_attendance` (مُعين) |
| **Deacon/Student** | `events:view` (حسب Attendance Mode)، `attendance:self_checkin` |

---

## 4. User Journey

### 4.1 إنشاء فعالية جديدة (Event Creation Modal)
```
1. Events Page → "Add Event" → يفتح Modal شامل:
   
   Step 1: Basic Info
   - Event Title (AR/EN)
   - Date: Single Date أو Multi-day (From/To Date)
   - Time: From/To Time، أو "All Day"
   - Description (Tiptap Rich Text - اختياري)
   - Image Upload (مع Default Image)
   
   Step 2: Calendar Type
   - Select من Calendar Types الموجودة
   - أو "Add New Calendar Type" → Modal: Name، Color (Palette)، Icon
   - Calendar Types يظهر في Sidebar مع Edit/Delete
   
   Step 3: Attendance Mode (يحدد Show Logic)
   - Radio: All / Classes / No One
   
   إذا "All":
   - Show: Users with Accounts / Members / Public (Multi-select)
   
   إذا "Classes":
   - Classes: Multi-select Classes (Steps: اختر فصول)
   - Show: نفس خيارات Classes للـ Attendance
   
   إذا "No One":
   - Show: نفس خيارات "All" (لكن لا حضور)
   
   Step 4: Repeat Pattern
   - Does Not Repeat / Daily / Weekly / Monthly / Yearly / Custom
   - Weekly: Days Checkboxes (Sun-Sat)
   - Monthly: Day of Month أو Pattern (First Sunday، إلخ)
   - Yearly: Same Date سنوياً
   - Custom: نفس Repeat Pattern للـ Missing Students
   - End Date: Optional (Final Repeat Date)
   
   Step 5: Location
   - Location Name (Text)
   - أو "Choose on Google Maps" → Map Modal مع Search، Pin
   - يعرض: Latitude، Longitude، Place Name
   
   Step 6: Residents (Edit Permissions)
   - Checkbox: "Residents can edit"
   - إذا Yes: Multi-select Users (من يمكنه تعديل هذه الفعالية)
   - إذا No: Admin/Controller فقط
   
   Step 7: Save / Cancel
```

### 4.2 عرض الفعاليات (Events Cards View)
```
1. Events Page → Cards Grid:
   - كل Card: Calendar Type Color Bar + Image
   - Event Name
   - Repeat Pattern: "Weekly: Sun, Tue" أو "Daily" أو "Once"
   - Time: "10:00 - 12:00"
   - Repeat Indicator: "Daily" / "Weekly" Badge
   
2. Filters: Calendar Types (Multi-select)، Date Range (From/To)
3. Search: By Name
4. "Add Multi": Excel أو UI
```

### 4.3 التفاعل مع Event Card
```
1. Click على Card → يفتح Modal مع:
   - Title
   - Actions: Reports، Members in Event، Edit، Copy Event، Enter Attendance، Delete
   - Date Range: From/To Date مع Search Button
   - Month View: Cards للأيام في الشهر الحالي مع:
     * Title، Date (مع Day Name، DD/MM/YYYY)، From/To Time
     * Number of Current Attended Members
     * Register Attend Button
   - Description مع Image
   
2. Click على Event Title في Card → Modal مفصل:
   - Image، Name، Date of this Card، Description
   - Reports، Number of Attended Members، Attend Button
   - Attend Button: يظهر/يخفي حسب Role Permission
```

### 4.4 دخول الحضور (Enter Attendance)
```
1. من Event Card → "Enter Attendance" → يفتح Attendance Modal (نفس Attendance Feature)
2. Kiosk Mode / QR Scan / Manual
3. 3 Tabs: Absents / Attends / All
```

---

## 5. UI Components

| المكون | الملف | الملاحظات |
|----------|-------|-----------|
| **EventsPage** | `pages/events/EventsPage.tsx` | Cards View، Filters، Search، Add Buttons |
| **EventCard** | `components/events/EventCard.tsx` | Color Bar، Image، Name، Repeat، Time، Click → Modal |
| **EventCardModal** | `components/events/EventCardModal.tsx` | Title، Actions، Date Range، Month View Cards، Description |
| **AddEventModal** | `components/events/AddEventModal.tsx` | **7-Step Wizard**: Basic، Calendar Type، Attendance، Repeat، Location، Residents، Confirm |
| **CalendarTypeManager** | `components/events/CalendarTypeManager.tsx` | List، Add/Edit/Delete Modal مع Color Palette |
| **AttendanceModeSelector** | `components/events/AttendanceModeSelector.tsx` | Radio: All/Classes/None مع Dynamic Show Logic |
| **RepeatPatternSelector** | `components/events/RepeatPatternSelector.tsx` | Daily/Weekly/Monthly/Yearly/Custom مع End Date |
| **LocationPicker** | `components/events/LocationPicker.tsx` | Text Input + Google Maps Modal (Search، Pin) |
| **ResidentsSelector** | `components/events/ResidentsSelector.tsx` | Checkbox + User Multi-select |
| **EventFilters** | `components/events/EventFilters.tsx` | Calendar Types (Multi)، Date Range، Search |
| **MonthViewCards** | `components/events/MonthViewCards.tsx` | Cards لكل يوم في الشهر مع Attend Button |
| **EventDetailModal** | `components/events/EventDetailModal.tsx` | Image، Name، Date، Description، Reports، Attend Button |

---

## 6. Frontend Implementation

### 6.1 Pages & Routes
```
/events                          → EventsPage (Cards، Filters)
/events/add                      → AddEventModal
/events/:id                      → EventDetailModal
/events/:id/edit                 → EditEventModal
/events/:id/attendance           → Attendance Session (Attendance Feature)
/events/calendar-types           → Calendar Types Management
/events/import                   → Import (Excel/UI)
```

### 6.2 State Management
```typescript
// stores/eventsStore.ts
interface EventsState {
  events: Event[];
  filters: EventFilters; // calendarTypes[], dateRange, search
  calendarTypes: CalendarType[];
  
  // Modals
  addEventModal: { open: boolean; step: number; data: Partial<EventCreateDto> };
  eventDetailModal: { open: boolean; eventId: string; tab: string };
  calendarTypeModal: { open: boolean; editingId?: string };
  
  // Actions
  fetchEvents: () => Promise<void>;
  fetchCalendarTypes: () => Promise<void>;
  createEvent: (data: EventCreateDto) => Promise<void>;
  updateEvent: (id: string, data: EventUpdateDto) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  copyEvent: (id: string) => Promise<void>;
  createCalendarType: (data: CalendarTypeDto) => Promise<void>;
  updateCalendarType: (id: string, data: CalendarTypeDto) => Promise<void>;
  deleteCalendarType: (id: string) => Promise<void>;
}
```

### 6.3 Attendance Mode → Show Logic (Dynamic)
```typescript
// utils/attendanceModeLogic.ts
export function getShowOptions(attendanceMode: AttendanceMode, event: Event): ShowOption[] {
  switch (attendanceMode) {
    case 'ALL':
      return [
        { value: 'users_with_accounts', label: 'Users with Accounts' },
        { value: 'members', label: 'Members' },
        { value: 'public', label: 'Public' },
      ];
    case 'CLASSES':
      return [
        { value: 'selected_classes', label: 'Selected Classes' },
        // Show Logic يتبع نفس اختيار Classes للـ Attendance
      ];
    case 'NO_ONE':
      return [
        { value: 'users_with_accounts', label: 'Users with Accounts' },
        { value: 'members', label: 'Members' },
        { value: 'public', label: 'Public' },
      ];
  }
}

// في AddEventModal Step 3:
const showOptions = getShowOptions(formData.attendanceMode, event);
```

---

## 7. Backend Implementation (NestJS)

### 7.1 Module Structure
```
events/
├── events.module.ts
├── controllers/
│   ├── events.controller.ts
│   ├── calendar-types.controller.ts
│   └── event-occurrences.controller.ts
├── services/
│   ├── events.service.ts
│   ├── calendar-types.service.ts
│   ├── event-occurrence.service.ts    # Handles Repeat Patterns
│   ├── event-attendance.service.ts    # Links to Attendance
│   └── event-residents.service.ts     # Edit Permissions
├── dto/
│   ├── create-event.dto.ts
│   ├── update-event.dto.ts
│   ├── calendar-type.dto.ts
│   ├── repeat-pattern.dto.ts
│   ├── location.dto.ts
│   └── residents.dto.ts
├── validators/
│   ├── event-validator.ts
│   └── repeat-pattern.validator.ts
└── events.module.ts
```

### 7.2 Key Endpoints
| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/events` | List مع Filters، Search، Pagination |
| POST | `/events` | Create (7-Step Data) |
| GET | `/events/:id` | Details مع Occurrences، Members، Attendance Count |
| PATCH | `/events/:id` | Update |
| DELETE | `/events/:id` | Delete |
| POST | `/events/:id/copy` | Copy Event (جديد مع نفس البيانات) |
| GET | `/events/calendar-types` | List Calendar Types |
| POST | `/events/calendar-types` | Create Calendar Type |
| PATCH | `/events/calendar-types/:id` | Update |
| DELETE | `/events/calendar-types/:id` | Delete |
| GET | `/events/:id/occurrences` | Generated Occurrences من Repeat Pattern |
| POST | `/events/import` | Import Excel/UI |
| GET | `/events/export` | Export (Same as Members) |

### 7.3 Event Occurrence Generation (Repeat Patterns)
```typescript
// services/event-occurrence.service.ts
export class EventOccurrenceService {
  async generateOccurrences(event: Event, range: DateRange): Promise<EventOccurrence[]> {
    const occurrences: EventOccurrence[] = [];
    const { repeatPattern, startDate, endDate } = event;
    
    if (!repeatPattern || repeatPattern.type === 'NONE') {
      // Single occurrence
      return [this.createOccurrence(event, startDate)];
    }
    
    let currentDate = startDate;
    const maxDate = range.end > (endDate || range.end) ? (endDate || range.end) : range.end;
    
    while (currentDate <= maxDate) {
      if (this.matchesPattern(currentDate, repeatPattern)) {
        occurrences.push(this.createOccurrence(event, currentDate));
      }
      currentDate = this.getNextDate(currentDate, repeatPattern);
    }
    
    return occurrences;
  }
  
  private matchesPattern(date: Date, pattern: RepeatPattern): boolean {
    switch (pattern.type) {
      case 'DAILY': return true;
      case 'WEEKLY': return pattern.daysOfWeek.includes(date.getDay()); // 0=Sun
      case 'MONTHLY': 
        if (pattern.dayOfMonth) return date.getDate() === pattern.dayOfMonth;
        // Pattern: "First Sunday", "Last Friday"
        return this.matchesMonthlyPattern(date, pattern);
      case 'YEARLY': 
        return date.getMonth() === pattern.month && date.getDate() === pattern.day;
      case 'CUSTOM':
        return this.customMatcher(date, pattern);
    }
  }
}
```

---

## 8. Database Requirements (Prisma Models)

```prisma
model Event {
  id              String   @id @default(cuid())
  churchId        String
  church          Church   @relation(fields: [churchId], references: [id])
  
  titleAr         String
  titleEn         String?
  
  descriptionAr   String?  @db.Text
  descriptionEn   String?  @db.Text
  
  imageUrl        String?
  hasImage        Boolean  @default(false)
  
  // Date/Time
  startDate       DateTime
  endDate         DateTime?  // للـ Multi-day
  startTime       String?   // "10:00"
  endTime         String?   // "12:00"
  isAllDay        Boolean  @default(false)
  isMultiDay      Boolean  @default(false)
  
  // Calendar Type
  calendarTypeId  String
  calendarType    CalendarType @relation(fields: [calendarTypeId], references: [id])
  
  // Attendance Mode (يحدد Show Logic)
  attendanceMode  AttendanceMode @default(ALL) // ALL، CLASSES، NONE
  
  // Show Logic (يخزن كـ JSON للاستخدام السريع)
  showConfig      Json      // { audience: [], classes: [], ... }
  
  // Repeat Pattern
  repeatPattern   Json?     // { type, daysOfWeek, dayOfMonth, monthlyPattern, yearlyMonth, custom, endDate }
  
  // Location
  locationName    String?
  latitude        Float?
  longitude       Float?
  placeId         String?   // Google Places ID
  
  // Residents (Edit Permissions)
  residentsEnabled Boolean  @default(false)
  residents       EventResident[]
  
  // Status
  isActive        Boolean   @default(true)
  isCancelled     Boolean   @default(false)
  cancellationReason String?
  
  // Relations
  targetClasses   EventClass[]     // للـ Attendance Mode = CLASSES
  attendees       EventAttendee[]  // للـ Show = Users/Members
  occurrences     EventOccurrence[]
  attendanceSessions AttendanceSession[]
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  createdBy       String
  updatedBy       String?
  
  @@index([churchId, isActive, startDate])
  @@index([calendarTypeId])
  @@index([startDate, endDate])
}

model CalendarType {
  id          String   @id @default(cuid())
  churchId    String
  church      Church   @relation(fields: [churchId], references: [id])
  
  nameAr      String
  nameEn      String?
  nameCoptic  String?
  
  color       String   // Hex Color (e.g., "#DC2626")
  icon        String?  // Lucide Icon Name
  
  isSystem    Boolean  @default(false) // Default types لا تحذف
  sortOrder   Int      @default(0)
  
  events      Event[]
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  @@index([churchId, isSystem])
}

model EventOccurrence {
  id          String   @id @default(cuid())
  churchId    String
  eventId     String
  event       Event    @relation(fields: [eventId], references: [id], onDelete: Cascade)
  
  occurrenceDate DateTime // تاريخ محدد لهذا التكرار
  startTime   String?
  endTime     String?
  
  // Override Fields (للاستثناءات)
  titleOverride     String?
  descriptionOverride String? @db.Text
  locationOverride  String?
  cancelled         Boolean @default(false)
  cancellationReason String?
  
  attendanceSessions AttendanceSession[]
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  @@unique([eventId, occurrenceDate])
  @@index([churchId, occurrenceDate])
}

model EventResident {
  id        String   @id @default(cuid())
  eventId   String
  event     Event    @relation(fields: [eventId], references: [id], onDelete: Cascade)
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  addedAt   DateTime @default(now())
  addedBy   String
  
  @@unique([eventId, userId])
}

enum AttendanceMode {
  ALL
  CLASSES
  NONE
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-EVT-01 | Attendance Mode يحدد Show Logic: All → Users/Members/Public، Classes → Selected Classes، None → نفس All لكن لا حضور |
| BR-EVT-02 | Calendar Type: Color + Icon، يستخدم في Cards، Calendar، Reports |
| BR-EVT-03 | Repeat Patterns: Daily، Weekly (Days)، Monthly (Day/Pattern)، Yearly، Custom، مع End Date |
| BR-EVT-04 | Location: اسم + Google Maps (Lat/Lng + Place ID) |
| BR-EVT-05 | Residents: إذا مفعل → المستخدمين المختارين يعدلون، وإلا Admin/Controller فقط |
| BR-EVT-06 | Event Occurrences: تولد تلقائياً من Repeat Pattern، قابلة للتعديل فردياً (Override) |
| BR-EVT-07 | Copy Event: ينشئ حدث جديد بنفس البيانات، تاريخ جديد، Occurrences جديدة |
| BR-EVT-08 | Multi-day Event: startDate + endDate، كل يوم = Occurrence منفصلة للحضور |
| BR-EVT-09 | Cancelled Event: لا يظهر في Kiosk، لا يولد Occurrences مستقبلية |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/events.ts
export const repeatPatternSchema = z.object({
  type: z.enum(['NONE', 'DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY', 'CUSTOM']),
  daysOfWeek: z.array(z.number().int().min(0).max(6)).optional(), // 0=Sun
  dayOfMonth: z.number().int().min(1).max(31).optional(),
  monthlyPattern: z.object({
    week: z.number().int().min(1).max(5), // 1=First، 5=Last
    dayOfWeek: z.number().int().min(0).max(6),
  }).optional(),
  yearlyMonth: z.number().int().min(1).max(12).optional(),
  yearlyDay: z.number().int().min(1).max(31).optional(),
  custom: z.any().optional(), // Complex pattern
  endDate: z.string().datetime().optional(),
});

export const showConfigSchema = z.object({
  audience: z.array(z.enum(['USERS_WITH_ACCOUNTS', 'MEMBERS', 'PUBLIC'])).default([]),
  classes: z.array(z.string()).default([]), // Class IDs
});

export const createEventSchema = z.object({
  titleAr: z.string().min(1).max(200),
  titleEn: z.string().max(200).optional(),
  descriptionAr: z.string().optional(),
  descriptionEn: z.string().optional(),
  imageUrl: z.string().url().optional(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime().optional(),
  startTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/).optional(),
  endTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/).optional(),
  isAllDay: z.boolean().default(false),
  isMultiDay: z.boolean().default(false),
  calendarTypeId: z.string().cuid(),
  attendanceMode: z.enum(['ALL', 'CLASSES', 'NONE']).default('ALL'),
  showConfig: showConfigSchema.optional(),
  repeatPattern: repeatPatternSchema.optional(),
  locationName: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  placeId: z.string().optional(),
  residentsEnabled: z.boolean().default(false),
  residentUserIds: z.array(z.string().cuid()).default([]),
  targetClassIds: z.array(z.string().cuid()).default([]), // للـ CLASSES mode
});

export type CreateEventInput = z.infer<typeof createEventSchema>;
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **Repeat Pattern مع End Date في الماضي** | لا يولد Occurrences، Warning |
| **Event Occurrence في عيد/عطلة** | يظهر normalmente، المستخدم يقرر إلغاء يدوياً |
| **تعديل Occurrence مفردة** | Override Fields: Title، Description، Location، Cancelled |
| **حذف Event له Occurrences مستقبلية** | Soft Delete: يلغي Occurrences، أرشفة |
| **Calendar Type مستخدم في Events** | يمنع الحذف، يسمح بأرشفة (isSystem=false) |
| **Resident مستخدم محذوف** | Auto-remove من Residents، Log |
| **Google Maps API Limit** | Fallback: Manual Lat/Lng Entry |
| **Timezone Issues** | جميع التواريخ UTC في DB، عرض في Africa/Cairo |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | EventCard، Modal، CalendarTypeManager، LocationPicker، RepeatPatternSelector |
| `@church/liturgical-theming` | Calendar Type Colors، Seasonal Theming |
| `date-fns` | Date Manipulation، Recurrence Rules |
| `rrule` | Recurrence Rule Engine (لـ Repeat Patterns المعقدة) |
| `@googlemaps/js-api-loader` | Google Maps Integration |
| `zod` | Validation |
| `clsx` + `tailwind-merge` | Dynamic Classes |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **RRULE Generator** | اختبار Recurrence Rules |
| **Google Maps Platform** | Places API، Geocoding، Maps Embed |
| **Postman** | API Testing للـ Repeat Patterns |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Prisma Models (Event، CalendarType، EventOccurrence، EventResident) + Migration | 1 يوم |
| 2 | Calendar Types Service (CRUD، Colors، Icons، System Types) | 1 يوم |
| 3 | Events Service (CRUD، Filters، Pagination) | 1.5 يوم |
| 4 | Repeat Pattern Engine (rrule، Occurrence Generation، Overrides) | 2.5 يوم |
| 5 | Attendance Mode Logic (Show Config، Dynamic UI) | 1.5 يوم |
| 6 | Location Service (Google Maps، Geocoding، Place Details) | 1.5 يوم |
| 7 | Residents Service (Edit Permissions، Validation) | 1 يوم |
| 8 | Events Controller (Endpoints، DTOs، Guards، Validation) | 1.5 يوم |
| 9 | Frontend: Events Page (Cards، Filters، Search، Add Buttons) | 2 يوم |
| 10 | Frontend: Add/Edit Event Modal (7-Step Wizard) | 3 يوم |
| 11 | Frontend: Event Card Modal (Actions، Month View، Details) | 2 يوم |
| 12 | Frontend: Calendar Type Manager (Add/Edit/Delete، Color Palette) | 1 يوم |
| 13 | Frontend: Month View Cards (Daily Events مع Attend Button) | 1.5 يوم |
| 14 | Integration Testing (Repeat Patterns، Occurrences، Overrides) | 2 يوم |
| 15 | E2E Tests: Full Event Lifecycle، Attendance Integration | 1.5 يوم |
| **المجموع** | | **~24 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Repeat Pattern Engine: جميع الأنماط، Edge Cases، Leap Years، End Dates |
| **Unit Tests** | Attendance Mode Logic: Show Config لكل Mode، Dynamic UI |
| **Unit Tests** | Occurrence Generation: Single، Multi-day، Repeating، Overrides |
| **Integration Tests** | Event CRUD، Calendar Types، Occurrences، Residents، Attendance Link |
| **E2E Tests** | Create Event مع Repeat → Check Occurrences → Attend → Report |
| **E2E Tests** | Copy Event → Verify New Occurrences → Edit Override |
| **Edge Cases** | Cancelled Occurrence، Modified Override، Deleted Event مع Future Occurrences |
| **Performance** | 1000 Events مع Repeat → Occurrence Generation Speed |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Events** | Authentication، UI Components، Liturgical Theming، Members، Classes، Attendance |
| **Calendar Types** | UI Components (Color Palette) |
| **Attendance Integration** | Events (Source)، Attendance Feature (Target) |
| **Reports** | Events، Attendance Data |

---

## 17. Completion Criteria

- [ ] Calendar Types: CRUD، Colors، Icons، System Types Protected
- [ ] Event Creation: 7-Step Wizard، جميع الحقول، Validation
- [ ] Repeat Patterns: Daily/Weekly/Monthly/Yearly/Custom، End Date، Occurrence Generation
- [ ] Attendance Modes: All/Classes/None مع Dynamic Show Logic
- [ ] Location: Text + Google Maps (Search، Pin، Place Details)
- [ ] Residents: Edit Permissions، Checkbox Toggle، User Selection
- [ ] Event Cards: Color Bar، Image، Repeat Badge، Click → Modal
- [ ] Event Card Modal: Actions (Reports، Members، Edit، Copy، Attendance، Delete)
- [ ] Month View: Daily Cards مع Attend Button، Date Navigation
- [ ] Copy Event: ينشئ جديد مع Occurrences جديدة
- [ ] Override Occurrence: Title، Description، Location، Cancelled
- [ ] Unit Tests ≥ 90% Repeat Engine، 85% Services
- [ ] E2E Tests: Event Lifecycle، Attendance Integration

---

## 18. Future Improvements

- [ ] **Recurring Exceptions** (Skip specific dates، Move dates)
- [ ] **Event Series** (Group related events، Unified Registration)
- [ ] **Waitlist** للفعاليات الممتلئة
- [ ] **Resource Booking** (قاعات، معدات، سيارات)
- [ ] **Email/SMS Reminders** آلية قبل الفعالية
- [ ] **Conflict Detection** (نفس القاعة، نفس الوقت، نفس المعلم)
- [ ] **Public Event Pages** للـ Deacons Website

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Events*
