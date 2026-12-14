# Academic Years & Periods - السنوات والفترات الدراسية (Controller)

> **الميزة**: Academic Years & Periods
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة
> **الأساس**: جميع الميزات الدراسية تعتمد عليها (Exams، Grades، Attendance، Reports)

---

## 1. Overview
نظام إدارة السنوات الدراسية والفترات داخل كل سنة (فترة دراسة، مراجعة، امتحانات، عطلة). يدعم سنوات متعددة مع الحفاظ على البيانات التاريخية، وسياق "السنة الحالية" في جميع أنحاء النظام.

---

## 2. Business Purpose
- تنظيم السنة الدراسية القبطية/المدارسية إلى فترات محددة
- ربط جميع البيانات الأكاديمية (امتحانات، درجات، حضور، تقارير) بالسنة والفترة الصحيحة
- الحفاظ على السجل التاريخي: لا حذف للسنوات السابقة، استعلام بأي سنة
- توفير "Current Academic Year Context" افتراضي في جميع الصفحات

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | `academic_years:*` (إنشاء، تعديل، أرشفة، فترات) |
| **Church Admin** | `academic_years:*` |
| **Teacher** | `academic_years:view` (للسياق فقط) |
| **All Users** | `academic_years:current_context` (قراءة السنة الحالية) |

---

## 4. User Journey

### 4.1 إعداد سنة دراسية جديدة
```
1. Academic Years Page → "Add Academic Year"
2. Modal:
   - Name: "2026-2027" أو "1742-1743 ش"
   - Start Date: 1 توت 1743 (أو تاريخ البداية الفعلي)
   - End Date: 30 نسيء 1743 (أو تاريخ النهاية)
   - Status: Active / Archived
   - Description: ملاحظات للسنة
3. Save → ينشئ السنة، يحول للـ Periods Setup
```

### 4.2 تعريف الفترات الدراسية (Academic Periods)
```
1. داخل Academic Year → "Manage Periods"
2. يضيف فترات بالتسلسل:
   - Period 1: "فترة الدراسة الأولى" | Type: STUDY | Start: 1 توت | End: 30 كيهك
   - Period 2: "فترة المراجعة للنصف الأول" | Type: REVIEW | Start: 1 طوبة | End: 15 طوبة
   - Period 3: "امتحانات النصف الأول" | Type: EXAMS | Start: 16 طوبة | End: 30 طوبة
   - Period 4: "عطلة منتصف السنة" | Type: BREAK | Start: 1 أمشير | End: 15 أمشير
   - Period 5: "فترة الدراسة الثانية" | Type: STUDY | ...
   - Period 6: "فترة المراجعة النهائية" | Type: REVIEW | ...
   - Period 7: "الامتحانات النهائية" | Type: EXAMS | ...
   - Period 8: "العطلة الصيفية" | Type: BREAK | ...
3. كل فترة: Name، Type، Start Date، End Date، Color (للتمثيل البصري)، Description
4. Validation: لا تداخل في التواريخ، تسلسل منطقي
5. Save → يظهر Timeline بصري للسنة
```

### 4.3 استخدام السياق الدراسي (Current Context)
```
1. Header في جميع الصفحات يظهر: "السنة الحالية: 2026-2027 | الفترة: امتحانات النصف الأول"
2. Dropdown يتيح تبديل السنة (للاستعلام التاريخي)
3. جميع الاستعلامات: Members، Classes، Exams، Grades، Attendance، Reports
   → تفلتير تلقائي بـ Current Academic Year ما لم يختار المستخدم غير ذلك
5. في Exams: "Create Exam" → Academic Period Dropdown يظهر فترات نوع EXAMS فقط
6. في Reports: "Attendance Report" → يفلتير بالفترة المختارة
```

### 4.4 الأرشفة والحفاظ على التاريخ
```
1. نهاية السنة → Controller يضغط "Archive Year"
2. السنة تصبح Archived، لا تظهر في Dropdown افتراضياً
3. جميع البيانات محفوظة: Members، Grades، Attendance، Exams، Reports
4. يمكن استعلام أي سنة سابقة عبر Year Switcher
5. لا يمكن حذف سنة فيها بيانات (Soft Archive فقط)
```

---

## 5. UI Components

| المكون | الملف | الملاحظات |
|----------|-------|-----------|
| **AcademicYearsPage** | `pages/academic/AcademicYearsPage.tsx` | List سنوات، Status Badges، Current Badge، Actions |
| **AcademicYearForm** | `components/academic/AcademicYearForm.tsx` | Modal: Name، Dates، Status، Description |
| **PeriodsManager** | `components/academic/PeriodsManager.tsx` | داخل سنة: List فترات، Add/Edit/Delete، Drag-Drop Reorder |
| **PeriodForm** | `components/academic/PeriodForm.tsx` | Modal: Name، Type، Dates، Color، Description |
| **AcademicTimeline** | `components/academic/AcademicTimeline.tsx` | Visual Timeline: فترات ملونة على خط زمني |
| **YearSwitcher** | `components/academic/YearSwitcher.tsx` | Header Dropdown: Current Year + Historical Years |
| **CurrentPeriodBadge** | `components/academic/CurrentPeriodBadge.tsx` | Header Badge: الفترة الحالية مع Color |
| **PeriodSelector** | `components/academic/PeriodSelector.tsx` | Dropdown في Forms (Exams، Reports، إلخ) |

---

## 6. Frontend Implementation

### 6.1 Pages & Routes
```
/academic-years                    → AcademicYearsPage
/academic-years/:id                → Year Details + Periods Manager
/academic-years/:id/periods        → Periods Manager
/academic-years/:id/timeline       → Visual Timeline
```

### 6.2 State Management
```typescript
// stores/academicStore.ts
interface AcademicState {
  years: AcademicYear[];
  currentYearId: string | null;
  currentPeriod: AcademicPeriod | null;
  
  // Modals
  yearModal: { open: boolean; editingId?: string };
  periodModal: { open: boolean; editingId?: string; yearId: string };
  
  // Actions
  fetchYears: () => Promise<void>;
  createYear: (data: YearCreateDto) => Promise<void>;
  updateYear: (id: string, data: YearUpdateDto) => Promise<void>;
  archiveYear: (id: string) => Promise<void>;
  setCurrentYear: (id: string) => void;
  createPeriod: (yearId: string, data: PeriodCreateDto) => Promise<void>;
  updatePeriod: (id: string, data: PeriodUpdateDto) => Promise<void>;
  deletePeriod: (id: string) => Promise<void>;
  reorderPeriods: (yearId: string, periodIds: string[]) => Promise<void>;
}
```

### 6.3 Current Context Provider
```typescript
// providers/AcademicContextProvider.tsx
export function AcademicContextProvider({ children }) {
  const { currentYearId, currentPeriod, setCurrentYear } = useAcademicStore();
  const [years, setYears] = useState<AcademicYear[]>([]);
  
  // Fetch years on mount
  useEffect(() => { fetchYears().then(setYears); }, []);
  
  // Auto-detect current period based on today
  useEffect(() => {
    const today = new Date();
    const currentYear = years.find(y => 
      y.startDate <= today && y.endDate >= today && y.status === 'ACTIVE'
    );
    if (currentYear && currentYear.id !== currentYearId) {
      setCurrentYear(currentYear.id);
    }
    
    const period = currentYear?.periods.find(p => 
      p.startDate <= today && p.endDate >= today
    );
    // Set in context
  }, [years, today]);
  
  return (
    <AcademicContext.Provider value={{ years, currentYear, currentPeriod, setCurrentYear }}>
      {children}
    </AcademicContext.Provider>
  );
}

// استخدام في أي Komponente:
function ExamForm() {
  const { currentYear, periods } = useAcademicContext();
  const examPeriods = periods.filter(p => p.type === 'EXAMS');
  // ...
}
```

---

## 7. Backend Implementation (NestJS)

### 7.1 Module Structure
```
academic/
├── academic.module.ts
├── controllers/
│   ├── academic-years.controller.ts
│   └── academic-periods.controller.ts
├── services/
│   ├── academic-years.service.ts
│   ├── academic-periods.service.ts
│   └── academic-context.service.ts  # Current Context Logic
├── dto/
│   ├── create-year.dto.ts
│   ├── update-year.dto.ts
│   ├── create-period.dto.ts
│   ├── update-period.dto.ts
│   └── reorder-periods.dto.ts
├── validators/
│   ├── year-validator.ts
│   └── period-validator.ts          # No Overlap، Sequence
└── academic.module.ts
```

### 7.2 Key Endpoints
| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/academic-years` | List مع Status، Current Badge |
| POST | `/academic-years` | Create Year |
| GET | `/academic-years/:id` | Year Details مع Periods، Timeline |
| PATCH | `/academic-years/:id` | Update |
| PATCH | `/academic-years/:id/archive` | Archive Year |
| GET | `/academic-years/current` | **Current Year Context** (للـ Header) |
| POST | `/academic-years/:id/periods` | Create Period |
| PATCH | `/academic-periods/:id` | Update Period |
| DELETE | `/academic-periods/:id` | Delete Period |
| PATCH | `/academic-years/:id/periods/reorder` | Drag-Drop Reorder |
| GET | `/academic-years/:id/timeline` | Timeline Data للـ Visualization |

### 7.3 Context Service
```typescript
// services/academic-context.service.ts
export class AcademicContextService {
  async getCurrentContext(churchId: string): Promise<AcademicContext> {
    const today = new Date();
    
    // Find active year containing today
    const currentYear = await this.yearRepo.findFirst({
      where: {
        churchId,
        status: 'ACTIVE',
        startDate: { lte: today },
        endDate: { gte: today },
      },
      include: { periods: { orderBy: { startDate: 'asc' } } },
    });
    
    if (!currentYear) {
      // Fallback: latest active year
      return this.getLatestActiveYear(churchId);
    }
    
    // Find current period
    const currentPeriod = currentYear.periods.find(p => 
      p.startDate <= today && p.endDate >= today
    );
    
    return {
      year: currentYear,
      period: currentPeriod,
      allPeriods: currentYear.periods,
      isInExamPeriod: currentPeriod?.type === 'EXAMS',
      isInStudyPeriod: currentPeriod?.type === 'STUDY',
      isInBreak: currentPeriod?.type === 'BREAK',
    };
  }
}
```

---

## 8. Database Requirements (Prisma Models)

```prisma
model AcademicYear {
  id          String   @id @default(cuid())
  churchId    String
  church      Church   @relation(fields: [churchId], references: [id])
  
  name        String   // "2026-2027" أو "1743-1744 ش"
  nameCoptic  String?  // "1743-1744 ش"
  
  startDate   DateTime
  endDate     DateTime
  
  status      YearStatus @default(ACTIVE) // ACTIVE، ARCHIVED
  description String?  @db.Text
  
  periods     AcademicPeriod[]
  
  // Settings
  defaultGradingScale GradingScale @default(PERCENTAGE)
  passingGrade  Int      @default(50)
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  createdBy   String
  updatedBy   String?
  
  @@index([churchId, status])
  @@index([startDate, endDate])
}

model AcademicPeriod {
  id          String   @id @default(cuid())
  churchId    String
  church      Church   @relation(fields: [churchId], references: [id])
  
  yearId      String
  year        AcademicYear @relation(fields: [yearId], references: [id], onDelete: Cascade)
  
  name        String   // "فترة الدراسة الأولى"
  nameEn      String?
  nameCoptic  String?
  
  type        PeriodType // STUDY، REVIEW، EXAMS، BREAK، CUSTOM
  
  startDate   DateTime
  endDate     DateTime
  
  color       String   // Hex للتمثيل البصري (Study=Green، Exams=Red، Break=Blue، Review=Orange)
  icon        String?  // Lucide Icon
  description String?  @db.Text
  
  sortOrder   Int      @default(0)
  
  // Relations
  exams       Exam[]
  gradeEntries GradeEntry[]
  reports     Report[]
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  @@unique([yearId, sortOrder])
  @@index([yearId, startDate])
  @@index([type])
}

enum YearStatus {
  ACTIVE
  ARCHIVED
}

enum PeriodType {
  STUDY
  REVIEW
  EXAMS
  BREAK
  CUSTOM
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-ACA-01 | سنة دراسية واحدة نشطة (ACTIVE) في الوقت نفسه |
| BR-ACA-02 | فترات نفس السنة لا تتداخل في التواريخ (No Overlap) |
| BR-ACA-03 | تسلسل الفترات: Start Date فترة N+1 = End Date فترة N + 1 Day |
| BR-ACA-04 | أنواع الفترات ثابتة: STUDY، REVIEW، EXAMS، BREAK، CUSTOM |
| BR-ACA-05 | كل فترة لها Color ثابت: Study=Green، Review=Orange، Exams=Red، Break=Blue |
| BR-ACA-06 | لا حذف لسنة فيها بيانات (Archive فقط) |
| BR-ACA-07 | Current Context: Auto-detect بناءً على Today، Manual Override متاح |
| BR-ACA-08 | جميع الاستعلامات الأكاديمية تفلتير بـ Current Year افتراضياً |
| BR-ACA-09 | Exams تنشأ فقط في فترات نوع EXAMS |
| BR-ACA-10 | Historical Data: جميع السنوات محفوظة، قابلة للاستعلام عبر Year Switcher |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/academic.ts
export const createYearSchema = z.object({
  name: z.string().min(1).max(50),
  nameCoptic: z.string().max(50).optional(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  description: z.string().optional(),
}).refine(data => new Date(data.startDate) < new Date(data.endDate), {
  message: "تاريخ البداية يجب أن يكون قبل تاريخ النهاية",
  path: ["endDate"],
});

export const createPeriodSchema = z.object({
  name: z.string().min(1).max(100),
  nameEn: z.string().max(100).optional(),
  nameCoptic: z.string().max(100).optional(),
  type: z.enum(['STUDY', 'REVIEW', 'EXAMS', 'BREAK', 'CUSTOM']),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
  icon: z.string().optional(),
  description: z.string().optional(),
  sortOrder: z.number().int().default(0),
}).refine(data => new Date(data.startDate) < new Date(data.endDate), {
  message: "تاريخ البداية يجب أن يكون قبل تاريخ النهاية",
  path: ["endDate"],
});

export const reorderPeriodsSchema = z.object({
  periodIds: z.array(z.string().cuid()).min(1),
});

export type CreateYearInput = z.infer<typeof createYearSchema>;
export type CreatePeriodInput = z.infer<typeof createPeriodSchema>;
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **لا توجد سنة نشطة تغطي اليوم** | Fallback: أحدث سنة نشطة، Warning في Header |
| **فترات متداخلة** | Validation يمنع الحفظ، يظهر التداخل |
| **فجوة بين فترات** | مسموح (مثل عطلات)، لكن يظهر في Timeline |
| **سنة دراسية قصيرة/طويلة** | مرن: يمكن أن تكون 10-14 شهر |
| **تغيير Current Year يدوياً** | يحفظ في localStorage، يسود على Auto-detect |
| **Period Type = CUSTOM** | Color/Icon مطلوب، يظهر في جميع Dropdowns |
| **Exam في فترة غير EXAMS** | Validation يمنع، يظهر فترات EXAMS فقط |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | YearSwitcher، PeriodSelector، Timeline، Badge، Modal |
| `@church/liturgical-theming` | Period Colors تتكامل مع Seasonal Theming |
| `date-fns` | Date Comparisons، Formatting |
| `zod` | Validation |
| `clsx` + `tailwind-merge` | Dynamic Classes |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **Timeline Visualization** | Mermaid/Visx للـ Academic Timeline |
| **Date-fns** | Date Math، Comparisons |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Prisma Models (AcademicYear، AcademicPeriod) + Migration | 0.5 يوم |
| 2 | Academic Years Service (CRUD، Archive، Current Context) | 1.5 يوم |
| 3 | Academic Periods Service (CRUD، Validation: No Overlap، Sequence) | 1.5 يوم |
| 4 | Academic Context Service (Auto-detect، Manual Override، Caching) | 1 يوم |
| 5 | Academic Years Controller (Endpoints، DTOs، Guards) | 1 يوم |
| 6 | Frontend: Academic Years Page (List، Status، Actions) | 1 يوم |
| 7 | Frontend: Year Form، Period Form، Timeline Visualization | 2 يوم |
| 8 | Frontend: Year Switcher (Header)، Current Period Badge | 1 يوم |
| 9 | Frontend: Period Selector في Exams/Grades/Reports Forms | 0.5 يوم |
| 10 | Integration Testing (Context Propagation، Auto-detect) | 1 يوم |
| 11 | E2E: Full Year Setup → Periods → Exams → Grades → Reports | 1 يوم |
| **المجموع** | | **~11 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Period Validation: No Overlap، Sequence، Date Boundaries |
| **Unit Tests** | Current Context: Auto-detect، Manual Override، Fallback |
| **Integration Tests** | Year/Period CRUD، Context Propagation في جميع الميزات |
| **E2E Tests** | Setup Year → Periods → Create Exam في فترة EXAMS → Verify Filter |
| **Edge Cases** | No Active Year، Gap Between Periods، Manual Override Persistence |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Academic Years** | Authentication، UI Components، Liturgical Theming (Period Colors) |
| **Exams** | Academic Years (للفترات من نوع EXAMS) |
| **Grades** | Academic Years (للفترات) |
| **Reports** | Academic Years (للسياق) |
| **Attendance** | Academic Years (للسياق) |

---

## 17. Completion Criteria

- [ ] Academic Year CRUD: Create، Update، Archive (لا Delete)
- [ ] Periods: CRUD مع Validation (No Overlap، Sequence، Types)
- [ ] Visual Timeline: فترات ملونة على خط زمني، Drag-Drop Reorder
- [ ] Current Context: Auto-detect بناءً على Today، Manual Override في Header
- [ ] Year Switcher: Dropdown في Header مع Historical Years
- [ ] Period Selector: في Exams/Grades/Reports Forms (يفلتير بـ Type)
- [ ] جميع الاستعلامات الأكاديمية تفلتير بـ Current Year افتراضياً
- [ ] Archive Year: Soft Archive، البيانات محفوظة، قابلة للاستعلام
- [ ] Unit Tests ≥ 90% Validation Logic، Context Service
- [ ] Integration Tests: Context يعمل في Exams، Grades، Attendance، Reports

---

## 18. Future Improvements

- [ ] **Multi-Track Years** (مسار علمي، مسار أدبي، مسار مهني)
- [ ] **Dynamic Period Types** (Admin-defined Period Types)
- [ ] **Academic Calendar Export** (iCal، PDF، Google Calendar Sync)
- [ ] **Period Templates** (قوالب سنوات: ابتدائي، إعدادي، ثانوي)
- [ ] **Automatic Year Rollover** (في تاريخ محدد → Archive Old، Activate New)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Academic Years*
