# Exams & Grades Management - إدارة الامتحانات والدرجات (Controller)

> **الميزة**: Exams & Grades Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة

---

## 1. Overview
نظام شامل لإدارة الامتحانات: إنشاء امتحانات، مواد دراسية، إدخال درجات (فردي/جماعي)، التحقق من الصحة، مع ربط كامل بالسنوات والفترات الدراسية.

---

## 2. Business Purpose
- إدارة دورة حياة الامتحان كاملة: إنشاء → جدولة → إدخال درجات → تصحيح → نتائج
- دعم أنواع امتحانات متعددة: تحريري، شفهي، عملي، مشروع
- إدخال درجات مرن: فردي، جماعي (Grid)، استيراد Excel
- تحقق تلقائي: درجة ≤ قصوى، لا تكرار، طالب في الفصل الصحيح

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | `exams:*`، `grades:*` (جميع الفصول، جميع المواد) |
| **Church Admin** | `exams:*`، `grades:*` |
| **Teacher** | `exams:create` (فصوله)، `exams:edit` (امتحاناته)، `grades:enter` (فصوله)، `grades:edit` (درجاته) |
| **Student/Parent** | `exams:view` (فصلهم)، `grades:view` (درجاتهم) |

---

## 4. User Journey

### 4.1 إنشاء امتحان جديد
```
1. Exams Page → "Create Exam"
2. Modal:
   - Name: "امتحان اللغة القبطية - النصف الأول"
   - Subject: Select (أو Add New Subject)
   - Class: Multi-select (فصول متعددة لنفس الامتحان)
   - Academic Period: Dropdown (يفلتير بـ Type = EXAMS فقط)
   - Date/Time: Date، Start Time، End Time، Duration
   - Max Grade: Number (مثال: 50)
   - Exam Type: Written / Oral / Practical / Project
   - Weight: Percentage (للحساب النهائي،Default 100%)
   - Description: Instructions للطلاب/المعلمين
3. Save → يظهر في List مع Status: Scheduled / Ongoing / Completed / Graded
```

### 4.2 إدارة المواد الدراسية (Subjects)
```
1. Subjects Tab → List: Name، Code، Description، Year، Term
2. Add Subject:
   - Name (AR/EN/Coptic): "اللغة القبطية" / "Coptic Language"
   - Code: "COPT-101"
   - Description
   - Academic Year: Select
   - Term/Semester: Select (Term 1, 2, 3, أو All)
   - Default Max Grade: 50
   - Pass Mark: 25 (50%)
   - Color: للتمثيل البصري
```

### 4.3 إدخال الدرجات (Grade Entry)
```
1. Grades Page → Select: Exam، Class، Subject
2. يعرض Grid:
   - صفوف: Students (Name، Image، National ID)
   - أعمدة: Exam، Grade Input، Max Grade، Percentage، Status
   - Color Coding: Green (≥ Pass)، Yellow (Close)، Red (Fail)
   - Validation Real-time: ≤ Max Grade، ≥ 0، Numbers Only
3. Actions:
   - Save Draft (لا يحسب في النتائج)
   - Submit (يحسب، يرسل Notification للطلاب/الأهالي)
   - Bulk Fill: Fill Same Grade للصف كله
   - Import Excel: Template مع Validation
4. Teacher يرى فصوله فقط، Controller يرى الجميع
```

### 4.4 تصحيح الدرجات (Grade Correction Workflow)
```
1. طالب/ولي أمر يطلب تصحيح → Results Correction Page
2. Controller يراجع: يرى الدرجة الأصلية، سبب الطلب، ملاحظات المعلم
3. Decision: Approve / Reject / Request Re-grade
4. إذا Approve: يحدّث الدرجة → Audit Log → Notification للطالب
5. إذا Reject: يسجل السبب → Notification للطالب
6. History: جميع التصحيحات محفوظة مع من، متى، السبب
```

---

## 5. UI Components

| المكون | الملف | الملاحظات |
|----------|-------|-----------|
| **ExamsPage** | `pages/exams/ExamsPage.tsx` | Tabs: Exams، Subjects، Grades، Correction |
| **ExamForm** | `components/exams/ExamForm.tsx` | Modal: جميع الحقول، Subject Select، Class Multi-select |
| **SubjectManager** | `components/exams/SubjectManager.tsx` | CRUD Subjects، Color، Year/Term Filter |
| **GradeEntryGrid** | `components/exams/GradeEntryGrid.tsx` | **DataGrid**: Rows=Students، Cols=Exams، Inline Edit، Validation |
| **GradeEntryModal** | `components/exams/GradeEntryModal.tsx` | Single Student Grade Entry مع Details |
| **BulkGradeEntry** | `components/exams/BulkGradeEntry.tsx` | Grid مع Bulk Fill، Import Excel، Draft/Submit |
| **GradeValidation** | `components/exams/GradeValidation.tsx` | Real-time: Red Border، Tooltip Error، Max Grade Warning |
| **CorrectionRequestList** | `components/exams/CorrectionRequestList.tsx` | Requests: Pending/Reviewed، Approve/Reject Actions |
| **CorrectionModal** | `components/exams/CorrectionModal.tsx` | Review: Original Grade، Request Reason، Decision، Notes |
| **ExamStatusBadge** | `components/exams/ExamStatusBadge.tsx` | Scheduled/Ongoing/Completed/Graded مع Colors |
| **SubjectSelector** | `components/exams/SubjectSelector.tsx` | Filtered by Class/Year/Term |

---

## 6. Frontend Implementation

### 6.1 Pages & Routes
```
/exams                          → ExamsPage (Tabs)
/exams/:id                      → Exam Details
/exams/:id/grades               → Grade Entry Grid
/exams/:id/grades/bulk          → Bulk Grade Entry
/exams/subjects                 → Subject Manager
/exams/correction               → Correction Requests
/exams/import                   → Import Grades (Excel)
```

### 6.2 State Management
```typescript
// stores/examsStore.ts
interface ExamsState {
  exams: Exam[];
  subjects: Subject[];
  grades: Grade[]; // Normalized by Exam+Student
  correctionRequests: CorrectionRequest[];
  
  filters: { examId: string; classId: string; subjectId: string; termId: string };
  
  // Modals
  examModal: { open: boolean; editingId?: string };
  gradeEntryModal: { open: boolean; examId: string; studentId?: string };
  correctionModal: { open: boolean; requestId: string };
  
  // Actions
  fetchExams: (params) => Promise<void>;
  createExam: (data: ExamCreateDto) => Promise<void>;
  enterGrade: (examId: string, studentId: string, grade: number) => Promise<void>;
  bulkEnterGrades: (examId: string, grades: GradeInput[]) => Promise<void>;
  requestCorrection: (examId: string, studentId: string, reason: string) => Promise<void>;
  reviewCorrection: (requestId: string, decision: 'APPROVE'|'REJECT', newGrade?: number) => Promise<void>;
}
```

### 6.3 Grade Entry Grid (Core Component)
```typescript
// components/exams/GradeEntryGrid.tsx
export function GradeEntryGrid({ examId, classId, subjectId }) {
  const { data: students } = useStudents({ classId, includeGrades: examId });
  const { mutate: saveGrade } = useMutation(saveGradeApi);
  
  return (
    <DataTable
      data={students}
      columns={[
        { key: 'avatar', header: '', render: Avatar, width: 50 },
        { key: 'name', header: 'الطالب', render: (s) => `${s.firstName} ${s.secondName}` },
        { key: 'nationalId', header: 'الرقم القومي', width: 140 },
        { 
          key: 'grade', 
          header: `الدرجة (من ${exam.maxGrade})`,
          render: (student) => (
            <GradeInput
              value={student.grades[examId]?.value}
              max={exam.maxGrade}
              onChange={(value) => saveGrade({ examId, studentId: student.id, value })}
              validation={gradeValidation}
            />
          ),
          width: 120
        },
        { key: 'percentage', header: '%', render: (s) => calcPercentage(s.grades[examId]) },
        { key: 'status', header: 'الحالة', render: GradeStatusBadge },
      ]}
      editable
      onCellEdit={handleCellEdit}
    />
  );
}

// Grade Input مع Validation فوري
function GradeInput({ value, max, onChange, validation }) {
  const [localValue, setLocalValue] = useState(value);
  const error = validation(localValue, max);
  
  return (
    <div className="relative">
      <input
        type="number"
        value={localValue}
        onChange={(e) => {
          const v = e.target.value;
          setLocalValue(v);
          if (!error) onChange(v);
        }}
        min={0}
        max={max}
        className={cn('w-full text-center', error && 'border-red-500')}
      />
      {error && <Tooltip content={error}><AlertCircle className="text-red-500 absolute right-2 top-1/2 -translate-y-1/2" /></Tooltip>}
    </div>
  );
}
```

---

## 7. Backend Implementation (NestJS)

### 7.1 Module Structure
```
exams/
├── exams.module.ts
├── controllers/
│   ├── exams.controller.ts
│   ├── subjects.controller.ts
│   ├── grades.controller.ts
│   └── corrections.controller.ts
├── services/
│   ├── exams.service.ts
│   ├── subjects.service.ts
│   ├── grades.service.ts
│   ├── grade-validation.service.ts
│   ├── bulk-grade.service.ts
│   └── correction.service.ts
├── dto/
│   ├── create-exam.dto.ts
│   ├── create-subject.dto.ts
│   ├── enter-grade.dto.ts
│   ├── bulk-grade.dto.ts
│   ├── correction-request.dto.ts
│   └── correction-decision.dto.ts
├── validators/
│   ├── grade-validator.ts
│   └── exam-validator.ts
└── exams.module.ts
```

### 7.2 Key Endpoints
| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/exams` | List مع Filters (Year، Term، Class، Subject، Status) |
| POST | `/exams` | Create Exam |
| GET | `/exams/:id` | Exam Details مع Classes، Grades Stats |
| PATCH | `/exams/:id` | Update |
| DELETE | `/exams/:id` | Delete (إذا لا درجات) |
| GET | `/subjects` | Subjects List مع Filters |
| POST | `/subjects` | Create Subject |
| POST | `/exams/:id/grades` | Enter Single Grade |
| POST | `/exams/:id/grades/bulk` | **Bulk Grade Entry** (Array of Grades) |
| POST | `/exams/:id/grades/import` | Import Excel |
| GET | `/exams/:id/grades/export` | Export Grades |
| POST | `/corrections` | Request Correction (Student/Parent) |
| GET | `/corrections` | List Correction Requests (Controller) |
| PATCH | `/corrections/:id` | Decision: Approve/Reject/Re-grade |
| GET | `/exams/:id/stats` | Statistics: Average، Distribution، Pass Rate |

### 7.3 Grade Validation Service
```typescript
// services/grade-validation.service.ts
export class GradeValidationService {
  validate(grade: number, exam: Exam, student: Student): ValidationResult {
    const errors: string[] = [];
    
    // 1. Range Check
    if (grade < 0) errors.push('الدرجة لا يمكن أن تكون سالبة');
    if (grade > exam.maxGrade) errors.push(`الدرجة لا يمكن أن تتجاوز ${exam.maxGrade}`);
    
    // 2. Type Check
    if (!Number.isInteger(grade) && exam.allowDecimals === false) {
      errors.push('الدرجة يجب أن تكون عدداً صحيحاً');
    }
    
    // 3. Student Eligibility
    const enrollment = await this.enrollmentRepo.findByStudentAndClass(student.id, exam.classId);
    if (!enrollment || !enrollment.isActive) {
      errors.push('الطالب غير مسجل في هذا الفصل');
    }
    
    // 4. Duplicate Check
    const existing = await this.gradeRepo.findByExamAndStudent(exam.id, student.id);
    if (existing && existing.isSubmitted) {
      return { valid: true, warning: 'سيتم تحديث الدرجة الموجودة', isUpdate: true };
    }
    
    return { valid: errors.length === 0, errors, isUpdate: !!existing };
  }
}
```

---

## 8. Database Requirements (Prisma Models)

```prisma
model Exam {
  id            String   @id @default(cuid())
  churchId      String
  church        Church   @relation(fields: [churchId], references: [id])
  
  nameAr        String
  nameEn        String?
  
  subjectId     String
  subject       Subject  @relation(fields: [subjectId], references: [id])
  
  academicPeriodId String
  academicPeriod AcademicPeriod @relation(fields: [academicPeriodId], references: [id])
  
  // Target Classes
  targetClasses ExamClass[]
  
  // Exam Details
  examDate      DateTime
  startTime     String   // "09:00"
  endTime       String   // "11:00"
  durationMinutes Int    // 120
  
  maxGrade      Int      // 50
  passGrade     Int      @default(25) // 50%
  allowDecimals Boolean  @default(false)
  
  type          ExamType @default(WRITTEN) // WRITTEN، ORAL، PRACTICAL، PROJECT
  weight        Float    @default(100) // Percentage للوزن النهائي
  
  description   String?  @db.Text // Instructions
  
  status        ExamStatus @default(SCHEDULED) // SCHEDULED، ONGOING، COMPLETED، GRADED، CANCELLED
  
  grades        Grade[]
  corrections   CorrectionRequest[]
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  createdBy     String
  updatedBy     String?
  
  @@index([churchId, academicPeriodId, status])
  @@index([subjectId])
}

model Subject {
  id            String   @id @default(cuid())
  churchId      String
  church        Church   @relation(fields: [churchId], references: [id])
  
  nameAr        String
  nameEn        String?
  nameCoptic    String?
  
  code          String   // "COPT-101"
  description   String?  @db.Text
  
  academicYearId String?
  academicYear  AcademicYear? @relation(fields: [academicYearId], references: [id])
  
  term          Term?    // TERM1، TERM2، TERM3، ALL
  
  defaultMaxGrade Int    @default(50)
  passGrade       Int    @default(25)
  color           String // Hex للـ UI
  
  exams         Exam[]
  grades        Grade[]
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  @@unique([churchId, code])
  @@index([churchId, academicYearId, term])
}

model Grade {
  id            String   @id @default(cuid())
  churchId      String
  church        Church   @relation(fields: [churchId], references: [id])
  
  examId        String
  exam          Exam     @relation(fields: [examId], references: [id], onDelete: Cascade)
  
  studentId     String
  student       Member   @relation(fields: [studentId], references: [id], onDelete: Cascade)
  
  subjectId     String
  subject       Subject  @relation(fields: [subjectId], references: [id])
  
  classId       String
  class         Class    @relation(fields: [classId], references: [id])
  
  value         Float    // الدرجة الفعلية
  maxGrade      Int      // Snapshot من Exam
  percentage    Float    // محسوب: (value/maxGrade)*100
  
  status        GradeStatus @default(DRAFT) // DRAFT، SUBMITTED، CORRECTED
  
  enteredBy     String   // User ID
  enteredAt     DateTime @default(now())
  submittedAt   DateTime?
  
  // Correction
  originalValue Float?   // للتصحيح
  correctedAt   DateTime?
  correctedBy   String?
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  @@unique([examId, studentId]) // One grade per student per exam
  @@index([churchId, examId])
  @@index([studentId])
  @@index([classId])
  @@index([subjectId])
}

model CorrectionRequest {
  id              String   @id @default(cuid())
  churchId        String
  church          Church   @relation(fields: [churchId], references: [id])
  
  examId          String
  exam            Exam     @relation(fields: [examId], references: [id])
  
  studentId       String
  student         Member   @relation(fields: [studentId], references: [id])
  
  requestedBy     String   // Student/Parent User ID
  reason          String   @db.Text
  
  status          CorrectionStatus @default(PENDING) // PENDING، UNDER_REVIEW، APPROVED، REJECTED
  
  // Decision
  decidedBy       String?  // Controller User ID
  decidedAt       DateTime?
  decision        CorrectionDecision? // APPROVE، REJECT، RE_GRADE
  newGrade        Float?   // إذا RE_GRADE
  decisionNotes   String?  @db.Text
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@index([churchId, status])
  @@index([examId])
  @@index([studentId])
}

enum ExamType {
  WRITTEN
  ORAL
  PRACTICAL
  PROJECT
}

enum ExamStatus {
  SCHEDULED
  ONGOING
  COMPLETED
  GRADED
  CANCELLED
}

enum GradeStatus {
  DRAFT
  SUBMITTED
  CORRECTED
}

enum CorrectionStatus {
  PENDING
  UNDER_REVIEW
  APPROVED
  REJECTED
}

enum CorrectionDecision {
  APPROVE
  REJECT
  RE_GRADE
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-EXM-01 | Exam ينتمي لمادة واحدة، لفترة امتحانات واحدة، لفصل/فصول متعددة |
| BR-EXM-02 | Max Grade Validation: الدرجة ≤ Max Grade، ≥ 0 |
| BR-EXM-03 | One Grade Per Student Per Exam: تحديث يحل محل القديم |
| BR-EXM-04 | Grade Entry Authorization: Controller، Teacher الفصل، Admin فقط |
| BR-EXM-05 | Bulk Entry Validation: يتحقق من جميع الصفوف قبل الحفظ |
| BR-EXM-06 | Exam Types: Written، Oral، Practical، Project - لكل نوع وزن مختلف محتمل |
| BR-EXM-07 | Correction Workflow: Request → Review → Approve/Reject/Re-grade → Audit Log |
| BR-EXM-08 | Correction Deadline: 14 يوم من نشر النتائج (قابلة للتكوين) |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/exams.ts
export const createExamSchema = z.object({
  nameAr: z.string().min(1).max(200),
  nameEn: z.string().max(200).optional(),
  subjectId: z.string().cuid(),
  academicPeriodId: z.string().cuid(),
  targetClassIds: z.array(z.string().cuid()).min(1, 'اختر فصلاً واحداً على الأقل'),
  examDate: z.string().datetime(),
  startTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/),
  endTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/),
  maxGrade: z.number().int().positive().max(1000),
  passGrade: z.number().int().nonnegative().optional(),
  allowDecimals: z.boolean().default(false),
  type: z.enum(['WRITTEN', 'ORAL', 'PRACTICAL', 'PROJECT']).default('WRITTEN'),
  weight: z.number().positive().max(100).default(100),
  description: z.string().optional(),
});

export const enterGradeSchema = z.object({
  examId: z.string().cuid(),
  studentId: z.string().cuid(),
  value: z.number().nonnegative(),
}).refine(data => data.value <= 1000, 'الدرجة كبيرة جداً');

export const bulkGradeSchema = z.object({
  examId: z.string().cuid(),
  grades: z.array(z.object({
    studentId: z.string().cuid(),
    value: z.number().nonnegative(),
  })).min(1),
});

export const correctionRequestSchema = z.object({
  examId: z.string().cuid(),
  studentId: z.string().cuid(),
  reason: z.string().min(10, 'السبب يجب أن يكون 10 أحرف على الأقل').max(1000),
});

export const correctionDecisionSchema = z.object({
  decision: z.enum(['APPROVE', 'REJECT', 'RE_GRADE']),
  newGrade: z.number().nonnegative().optional(),
  notes: z.string().max(1000).optional(),
}).refine(data => data.decision !== 'RE_GRADE' || data.newGrade !== undefined, {
  message: 'الدرجة الجديدة مطلوبة عند RE_GRADE',
  path: ['newGrade'],
});

export type CreateExamInput = z.infer<typeof createExamSchema>;
export type EnterGradeInput = z.infer<typeof enterGradeSchema>;
export type BulkGradeInput = z.infer<typeof bulkGradeSchema>;
export type CorrectionRequestInput = z.infer<typeof correctionRequestSchema>;
export type CorrectionDecisionInput = z.infer<typeof correctionDecisionSchema>;
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **طالب منقول أثناء الامتحانات** | الدرجة تذهب مع الطالب للفصل الجديد، أو تُنسخ |
| **امتحان ملغي بعد إدخال درجات** | Soft Cancel: الدرجات محفوظة، Status = CANCELLED |
| **تصحيح بعد الموعد النهائي** | Controller يمكنه تجاوز الموعد مع Audit Log |
| **درجة عشرية في امتحان لا يسمح** | Validation يرفض، أو يقرب حسب إعدادات |
| **طالب معفي من مادة** | Exemption Flag في Enrollment، لا يظهر في Grade Entry |
| **Import Excel مع أخطاء** | Row-level Report، Skip Valid Rows Option |
| **معلم يدخل درجات لفصل ليس له** | Permission Guard يمنع، Audit Log |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | DataTable (Editable)، Modal، FormField، Select، Badge، Toast |
| `@tanstack/react-query` | Mutations، Optimistic Updates، Invalidation |
| `xlsx` (SheetJS) | Excel Import/Export |
| `zod` | Validation |
| `date-fns` | Date Formatting |
| `clsx` + `tailwind-merge` | Dynamic Classes |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **React Hook Form DevTools** | Debug Grade Entry Forms |
| **TanStack Query DevTools** | Cache Inspection |
| **Excel Template Generator** | إنشاء Template للـ Import |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Prisma Models (Exam، Subject، Grade، CorrectionRequest) + Migration | 1 يوم |
| 2 | Subjects Service (CRUD، Code Unique، Year/Term Filter) | 1 يوم |
| 3 | Exams Service (CRUD، Target Classes، Status Transitions) | 1.5 يوم |
| 4 | Grade Validation Service (Range، Eligibility، Duplicate، Decimal) | 1.5 يوم |
| 5 | Grades Service (Single Entry، Bulk Entry، Import، Export) | 2 يوم |
| 6 | Correction Service (Request، Review، Decision، Audit) | 1.5 يوم |
| 7 | Exams Controller (Endpoints، DTOs، Guards، Validation) | 1.5 يوم |
| 8 | Frontend: Exams Page (Tabs: Exams، Subjects، Grades، Correction) | 1.5 يوم |
| 9 | Frontend: Exam Form (Subject Select، Class Multi-select، Period Filter) | 1.5 يوم |
| 10 | Frontend: Grade Entry Grid (Editable DataTable، Real-time Validation) | 3 يوم |
| 11 | Frontend: Bulk Grade Entry (Grid، Import Excel، Draft/Submit) | 2 يوم |
| 12 | Frontend: Correction Workflow (Request List، Review Modal، Decision) | 1.5 يوم |
| 13 | Frontend: Subject Manager (CRUD، Color، Filters) | 1 يوم |
| 14 | Integration Testing (All Flows، Validation، Permissions) | 2 يوم |
| 15 | E2E Tests: Full Exam Lifecycle → Grades → Correction → Results | 1.5 يوم |
| **المجموع** | | **~23 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Grade Validation: Range، Eligibility، Duplicate، Decimal، Update vs Create |
| **Unit Tests** | Exam Status Transitions: Scheduled → Ongoing → Completed → Graded |
| **Integration Tests** | Exam CRUD، Grade Entry (Single/Bulk)، Import/Export، Correction |
| **E2E Tests** | Create Exam → Enter Grades (Teacher) → Submit → Student Views → Correction Request |
| **Edge Cases** | Transfer Student، Cancelled Exam، Late Correction، Decimal Handling |
| **Performance** | 500 Students Bulk Grade Entry، Import 1000 Rows |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Exams** | Academic Years (Periods)، Classes، Subjects، Members، Authentication |
| **Grades** | Exams، Members، Classes |
| **Corrections** | Exams، Grades، Notifications |
| **Results** | Exams، Grades، Academic Periods، Behavior Degree |

---

## 17. Completion Criteria

- [ ] Exam CRUD: جميع الحقول، Subject Select، Class Multi-select، Period Filter (EXAMS only)
- [ ] Subject Management: Code Unique، Year/Term، Color، Default Max/Pass Grade
- [ ] Grade Entry Grid: Editable DataTable، Real-time Validation (Red Border + Tooltip)
- [ ] Single Grade Entry: Modal مع Student Details، Max Grade Display
- [ ] Bulk Grade Entry: Grid، Fill Down، Import Excel (Template + Validation)، Draft/Submit
- [ ] Validation: ≤ Max Grade، ≥ 0، Integer/Decimal، Student in Class، Duplicate Handling
- [ ] Correction Workflow: Student Request → Controller Review → Approve/Reject/Re-grade → Audit
- [ ] Statistics: Average، Distribution، Pass Rate، Per Class/Subject
- [ ] Export: Excel، PDF للدرجات والتقارير
- [ ] Unit Tests ≥ 90% Validation، 85% Services
- [ ] E2E Tests: Full Lifecycle

---

## 18. Future Improvements

- [ ] **Question Bank** (أسئلة، إجابات، Difficulty، Tags)
- [ ] **Online Exam Taking** (طلاب يدخلون إجابات، Auto-grade للـ MCQ)
- [ ] **Rubric-based Grading** للـ Projects/Practical
- [ ] **Grade Analytics** (Trends، Predictions، At-risk Students)
- [ ] **Parent/Student Portal** للدرجات الفورية
- [ ] **Certificate Generation**.auto عند النجاح

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Exams*
