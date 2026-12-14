# Results Management - إدارة النتائج (Controller)

> **الميزة**: Results Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة

---

## 1. Overview
نظام عرض احترافي للنتائج: صورة الطالب، الاسم، الفصل، الحالة (Qualified/Not)، مواد مع درجات، المجموع مع النسبة، درجة السلوك، مع تصدير متعدد الصيغ واختيار الفصل الدراسي.

---

## 2. Business Purpose
- عرض نتائج واضح واحترافي للطلاب، المعلمين، الأهالي، الإدارة
- حساب تلقائي: المجموع، النسبة، حالة النجاح (Qualified)
- دعم اختيار الفصل الدراسي (Term 1/2/3/All)
- تصدير مرن: جميع الجدول أو عناصر محددة، Excel/PDF
- دمج درجة السلوك في التقييم النهائي

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | `results:*` (عرض، تصدير، تصحيح) |
| **Church Admin** | `results:*` |
| **Teacher** | `results:view` (فصله)، `results:export` (فصله) |
| **Student** | `results:view` (نتيجته فقط) |
| **Parent** | `results:view` (نتائج أبنائهم) |

---

## 4. User Journey

### 4.1 عرض النتائج (Results Display)
```
1. Results Page → يختار Term: Term 1 / Term 2 / Term 3 / All
2. يعرض Table:
   - أعمدة: Select، Image + Name، Class، Status (Qualified/Not Qualified Badge)
   - Subjects Columns: كل مادة مع Grade، Max Grade، Percentage
   - Total Grade: مجموع الدرجات
   - Percentage: (Total / Max Total) × 100
   - Behavior Degree: مع Badge (Excellent/Good/Fair/Poor)
   - Actions: View Details، Export Row
3. Filters: Class، Status (Qualified/Not)، Search by Name
4. Pagination: 25/50/100 per page
```

### 4.2 تصدير النتائج
```
1. Export Button → Modal:
   - Export Type: All Table / Selected Items
   - Format: Excel / PDF
   - Columns: All / Specific (Checkboxes)
   - Name Format: Single Column (Full Name) / Separate Columns (First, Second, Third, Fourth)
   - Include Family: Yes/No
2. Generate → Download
```

### 4.3 حالة الطالب (Qualified Logic)
```
Qualified إذا:
- مجموع النسب ≥ 50% (قابل للتكوين في Academic Year Settings)
- لا مادة < 30% (قابلة للتكوين)
- Behavior Degree ≥ 5/10 (قابلة للتكوين)

Not Qualified إذا فشل أي شرط أعلاه
```

### 4.4 تصحيح النتائج (Integration with Correction)
```
1. نتائج تظهر مع أي تصحيحات معتمدة (Correction Approved)
2. أيقونة صغيرة تشير "Corrected" مع Tooltip: التاريخ، من عدل
3. يمكن عرض History: الدرجة الأصلية → الدرجة المصححة
```

---

## 5. UI Components

| المكون | الملف | الملاحظات |
|----------|-------|-----------|
| **ResultsPage** | `pages/results/ResultsPage.tsx` | Term Selector، Filters، Table، Export |
| **ResultsTable** | `components/results/ResultsTable.tsx` | DataTable مع Subject Columns ديناميكية، Status Badges |
| **TermSelector** | `components/results/TermSelector.tsx` | Dropdown: Term 1/2/3/All مع Auto-detect |
| **ResultRow** | `components/results/ResultRow.tsx` | Row مع Expandable Details، Subject Grades، Behavior |
| **ExportModal** | `components/results/ExportModal.tsx` | Options: All/Selected، Format، Columns، Name Format، Family |
| **QualifiedBadge** | `components/results/QualifiedBadge.tsx` | Green: Qualified، Red: Not Qualified، Tooltip مع Details |
| **BehaviorBadge** | `components/results/BehaviorBadge.tsx` | Color-coded: Excellent (≥9)، Good (7-8)، Fair (5-6)، Poor (<5) |
| **SubjectGradeCell** | `components/results/SubjectGradeCell.tsx` | Grade + Max + Percentage، Color-coded |
| **ResultsStats** | `components/results/ResultsStats.tsx` | Summary Cards: Total، Qualified %، Average، Top 10 |

---

## 6. Frontend Implementation

### 6.1 Pages & Routes
```
/results                          → ResultsPage
/results/:studentId               → Student Result Detail
/results/export                   → Export Modal
/results/class/:classId           → Class Results View
```

### 6.2 State Management
```typescript
// stores/resultsStore.ts
interface ResultsState {
  results: StudentResult[]; // Aggregated per student
  selectedTerm: Term | 'ALL';
  filters: { classId: string; status: 'QUALIFIED'|'NOT_QUALIFIED'|'ALL'; search: string };
  selection: string[]; // Student IDs for bulk export
  
  // Actions
  fetchResults: (term: Term) => Promise<void>;
  setTerm: (term: Term) => void;
  exportResults: (options: ExportOptions) => Promise<Blob>;
  getStudentDetail: (studentId: string) => Promise<StudentResultDetail>;
}
```

### 6.3 Aggregated Result Calculation
```typescript
// utils/resultsCalculation.ts
export function calculateStudentResult(
  student: Member,
  grades: Grade[],
  academicPeriod: AcademicPeriod,
  behaviorDegree: number,
  settings: ResultSettings
): StudentResult {
  // Filter grades for this period
  const periodGrades = grades.filter(g => g.exam.academicPeriodId === academicPeriod.id);
  
  // Group by Subject
  const subjectGrades = periodGrades.reduce((acc, grade) => {
    if (!acc[grade.subjectId]) acc[grade.subjectId] = [];
    acc[grade.subjectId].push(grade);
    return acc;
  }, {} as Record<string, Grade[]>);
  
  // Calculate per subject (average if multiple exams)
  const subjects = Object.entries(subjectGrades).map(([subjectId, grades]) => {
    const totalValue = grades.reduce((sum, g) => sum + g.value, 0);
    const totalMax = grades.reduce((sum, g) => sum + g.maxGrade, 0);
    const avgGrade = totalValue / grades.length;
    const percentage = totalMax > 0 ? (totalValue / totalMax) * 100 : 0;
    
    return { subjectId, grades, avgGrade, totalValue, totalMax, percentage };
  });
  
  // Totals
  const totalValue = subjects.reduce((sum, s) => sum + s.totalValue, 0);
  const totalMax = subjects.reduce((sum, s) => sum + s.totalMax, 0);
  const overallPercentage = totalMax > 0 ? (totalValue / totalMax) * 100 : 0;
  
  // Qualified Check
  const qualified = 
    overallPercentage >= settings.minOverallPercentage &&
    subjects.every(s => s.percentage >= settings.minSubjectPercentage) &&
    behaviorDegree >= settings.minBehaviorDegree;
  
  return {
    student,
    subjects,
    totalValue,
    totalMax,
    overallPercentage,
    behaviorDegree,
    qualified,
    status: qualified ? 'QUALIFIED' : 'NOT_QUALIFIED',
  };
}
```

---

## 7. Backend Implementation (NestJS)

### 7.1 Module Structure
```
results/
├── results.module.ts
├── controllers/
│   └── results.controller.ts
├── services/
│   ├── results.service.ts
│   ├── results-calculation.service.ts
│   └── results-export.service.ts
├── dto/
│   ├── results-query.dto.ts
│   ├── export-options.dto.ts
│   └── result-settings.dto.ts
└── results.module.ts
```

### 7.2 Key Endpoints
| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/results` | List مع Term Filter، Class Filter، Status Filter، Search |
| GET | `/results/:studentId` | Student Result Detail (All Subjects، History) |
| GET | `/results/class/:classId` | Class Results View |
| POST | `/results/export` | Export (Excel/PDF، All/Selected، Options) |
| GET | `/results/stats` | Statistics: Qualified %، Average، Distribution، Top 10 |
| GET | `/results/settings` | Result Settings (Qualification Criteria) |
| PATCH | `/results/settings` | Update Settings (Controller) |

### 7.3 Results Calculation Service
```typescript
// services/results-calculation.service.ts
export class ResultsCalculationService {
  async getResults(churchId: string, term: Term, filters: ResultFilters): Promise<StudentResult[]> {
    // 1. Get Academic Period(s) for Term
    const periods = await this.getPeriodsForTerm(term);
    
    // 2. Get Students with Grades in these periods
    const students = await this.memberRepo.findWithGrades(churchId, periods, filters);
    
    // 3. Calculate for each student
    const results = await Promise.all(
      students.map(student => this.calculateStudentResult(student, periods))
    );
    
    // 4. Apply Filters (Status، Class، Search)
    return this.applyFilters(results, filters);
  }
  
  async exportResults(options: ExportOptions): Promise<Buffer> {
    const results = await this.getResults(options.churchId, options.term, options.filters);
    const selected = options.studentIds?.length ? results.filter(r => options.studentIds.includes(r.student.id)) : results;
    
    if (options.format === 'EXCEL') {
      return this.generateExcel(selected, options);
    } else {
      return this.generatePDF(selected, options);
    }
  }
}
```

---

## 8. Database Requirements

تستخدم نفس نماذج `Grade`، `Exam`، `AcademicPeriod`، `Member` مع إضافة:

```prisma
model ResultSettings {
  id                    String   @id @default(cuid())
  churchId              String
  church                Church   @relation(fields: [churchId], references: [id])
  
  minOverallPercentage  Float    @default(50)
  minSubjectPercentage  Float    @default(30)
  minBehaviorDegree     Int      @default(5)
  
  includeBehaviorInQualification Boolean @default(true)
  
  updatedAt             DateTime @updatedAt
  updatedBy             String
  
  @@unique([churchId])
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-RES-01 | Term Selection: Term 1/2/3/All (All = مجموع السنة) |
| BR-RES-02 | Qualified Logic: Overall % ≥ 50%، كل مادة ≥ 30%، Behavior ≥ 5 (قابلة للتكوين) |
| BR-RES-03 | Percentage Calculation: (مجموع الدرجات / مجموع الدرجات القصوى) × 100 |
| BR-RES-04 | Behavior Impact: يؤثر على Qualified، لا على المجموع/النسبة |
| BR-RES-05 | Corrected Grades: تظهر الدرجة المصححة، مع مؤشر "Corrected" |
| BR-RES-06 | Export: 8 Formats (Excel، Titles، Names، Names Directory، QRs، QR Card، Images، Files) |
| BR-RES-07 | Name Format: Single Column (Full) أو Separate (First/Second/Third/Fourth) |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/results.ts
export const resultsQuerySchema = z.object({
  term: z.enum(['TERM1', 'TERM2', 'TERM3', 'ALL']).default('ALL'),
  classId: z.string().cuid().optional(),
  status: z.enum(['QUALIFIED', 'NOT_QUALIFIED', 'ALL']).default('ALL'),
  search: z.string().optional(),
  page: z.number().int().positive().default(1),
  limit: z.number().int().min(1).max(100).default(25),
});

export const exportOptionsSchema = z.object({
  format: z.enum(['EXCEL', 'PDF']),
  scope: z.enum(['ALL', 'SELECTED']),
  studentIds: z.array(z.string().cuid()).optional(),
  columns: z.enum(['ALL', 'SPECIFIC']).default('ALL'),
  specificColumns: z.array(z.string()).optional(),
  nameFormat: z.enum(['SINGLE_COLUMN', 'SEPARATE_COLUMNS']).default('SINGLE_COLUMN'),
  includeFamily: z.boolean().default(false),
});

export const resultSettingsSchema = z.object({
  minOverallPercentage: z.number().min(0).max(100).default(50),
  minSubjectPercentage: z.number().min(0).max(100).default(30),
  minBehaviorDegree: z.number().int().min(0).max(100).default(5),
  includeBehaviorInQualification: z.boolean().default(true),
});

export type ResultsQueryInput = z.infer<typeof resultsQuerySchema>;
export type ExportOptionsInput = z.infer<typeof exportOptionsSchema>;
export type ResultSettingsInput = z.infer<typeof resultSettingsSchema>;
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **طالب بلا درجات في Term** | يظهر "N/A" في النسبة، Status = NOT_QUALIFIED |
| **مادة واحدة فقط في Term** | Qualified يعتمد على هذه المادة فقط |
| **تصحيح بعد نشر النتائج** | يعيد حساب تلقائي، يحدث النتيجة، Audit Log |
| **تغيير Settings منتصف السنة** | يطبق على النتائج المستقبلية، السابقة تبقى كما هي |
| **طالب منقول بين فصول** | الدرجات تتبع الطالب، تظهر في فصله الحالي مع ملاحظة |
| **Export أعداد كبيرة** | Streaming Response، Chunked Generation |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | DataTable، Modal، Select، Badge، ExportModal، Stats Cards |
| `xlsx` (SheetJS) | Excel Export |
| `@react-pdf/renderer` أو `pdfmake` | PDF Export |
| `zod` | Validation |
| `clsx` + `tailwind-merge` | Dynamic Classes |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **Excel Template** | للتحقق من Export Format |
| **PDF Preview** | للتحقق من PDF Layout |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | ResultSettings Model + Migration | 0.5 يوم |
| 2 | Results Calculation Service (Aggregation، Qualified Logic) | 2 يوم |
| 3 | Results Service (Query، Filters، Stats) | 1.5 يوم |
| 4 | Export Service (Excel/PDF، 8 Formats، Options) | 2.5 يوم |
| 4 | Results Controller (Endpoints، DTOs، Validation) | 1 يوم |
| 5 | Frontend: Results Page (Term Selector، Table، Filters، Stats) | 2 يوم |
| 6 | Frontend: Export Modal (All Options) | 1.5 يوم |
| 7 | Frontend: Student Detail View (All Subjects، History) | 1 يوم |
| 8 | Frontend: Qualified/Behavior Badges، Subject Grade Cells | 1 يوم |
| 9 | Integration Testing (Calculation Accuracy، Export Formats) | 1.5 يوم |
| 10 | E2E: Full Flow: Grades → Results → Export → Correction → Recalc | 1 يوم |
| **المجموع** | | **~15 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Calculation: Qualified Logic (All Pass/Fail Cases)، Percentage Accuracy |
| **Unit Tests** | Export: Excel Structure، PDF Layout، Name Formats، Family Option |
| **Integration Tests** | Results Query مع Filters، Stats Accuracy |
| **E2E Tests** | Grades Entered → Results Calculated → Export → Correction → Recalc |
| **Edge Cases** | No Grades، Single Subject، Behavior Boundary، Settings Change |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Results** | Exams، Grades، Academic Periods، Members، Behavior Degree |
| **Correction Integration** | Results Correction Feature |
| **Reports** | Results (Data Source) |

---

## 17. Completion Criteria

- [ ] Term Selector: Term 1/2/3/All مع Auto-detect الحالي
- [ ] Results Table: جميع الأعمدة (Image+Name، Class، Status، Subjects، Total، %، Behavior)
- [ ] Qualified Badge: Green/Red مع Tooltip يوضح المعايير
- [ ] Behavior Badge: Color-coded (Excellent/Good/Fair/Poor)
- [ ] Subject Grade Cells: Grade + Max + % مع Color Coding
- [ ] Filters: Class، Status، Search، Pagination
- [ ] Export Modal: All 8 Formats، All/Selected، Columns، Name Format، Family
- [ ] Stats Cards: Total Students، Qualified %، Average %، Top 10
- [ ] Correction Indicator: يظهر على الدرجات المصححة
- [ ] Settings: Qualification Criteria قابلة للتكوين
- [ ] Unit Tests ≥ 90% Calculation، 85% Export
- [ ] E2E: Full Flow

---

## 18. Future Improvements

- [ ] **Ranking System** (ترتيب على مستوى الفصل، السنة، المدرسة)
- [ ] **Certificate Auto-Generation** للـ Qualified
- [ ] **Parent/Student Portal** للنتائج الفورية
- [ ] **Result Analytics** (Trends، Subject Weakness، Predictions)
- [ ] **Comparative Reports** (Term vs Term، Year vs Year)
- [ ] **Custom Report Builder** للنتائج

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Results*
