# Member Grades View - عرض درجات العضو

> **الميزة الفرعية**: Member Grades View
> **الميزة الرئيسية**: Members Management
> **التطبيق**: Controller
> **الأولوية**: 🟡 High

---

## 1. Overview
عرض تفصيلي لدرجات عضو محدد: اختيار الفصل الدراسي (Term 1/2/3/All)، جدول بالمواد والدرجات، المجموع مع النسبة، حالة السلوك، مع تصدير.

---

## 2. Business Purpose
- تمكين المعلم/ولي الأمر/الإدارة من رؤية أداء طالب محدد
- مقارنة الأداء عبر الفصول الدراسية
- تصدير كشف درجات للطالب

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | `members:view_grades` (جميع الطلاب) |
| **Church Admin** | جميع الطلاب |
| **Teacher** | `members:view_grades` (فصله فقط) |
| **Student** | `grades:view` (درجاته فقط) |
| **Parent** | `grades:view` (أبناؤهم فقط) |

---

## 4. User Journey

### 4.1 عرض درجات عضو (من Member Details أو Bulk Actions)
```
1. Member Details Modal → Tab "Grades" أو Bulk Actions → "Show Current Grades"
2. يفتح GradeViewModal:
   - Header: Student Image، Name، Class، Current Status (Qualified/Not)
   - Term Selector: Term 1 / Term 2 / Term 3 / All
   - Table: Subject، Exam Type، Grade، Max Grade، Percentage، Status
   - Summary Row: Total Grade، Overall Percentage، Behavior Degree
   - Status Badge: Qualified (Green) / Not Qualified (Red)
3. Export Button → Export Modal (Same as Member Export)
```

### 4.2 تصفية حسب الفصل الدراسي
```
1. يختار Term 2 → الجدول يحدث ليظهر امتحانات Term 2 فقط
2. يختار All → يعرض جميع الامتحانات مع مجموع السنة
```

---

## 5. UI Components

| المكون | الملف | المسؤولية |
|----------|-------|------------|
| **GradeViewModal** | `components/members/GradeViewModal.tsx` | Modal مع Term Selector، Table، Summary، Export |
| **TermSelector** | `components/grades/TermSelector.tsx` | Dropdown: Term 1/2/3/All |
| **GradeTable** | `components/grades/GradeTable.tsx` | Table: Subject، Exam، Grade، Max، %، Status |
| **GradeSummary** | `components/grades/GradeSummary.tsx` | Total، Percentage، Behavior، Qualified Badge |

---

## 6. Frontend Implementation

### 6.1 State Management
```typescript
// stores/gradeViewStore.ts
interface GradeViewState {
  studentId: string | null;
  selectedTerm: Term | 'ALL';
  grades: StudentGrade[];
  summary: GradeSummary | null;
  
  fetchGrades: (studentId: string, term: Term) => Promise<void>;
  setTerm: (term: Term) => void;
  exportGrades: (options: ExportOptions) => Promise<Blob>;
}
```

### 6.2 Grade Calculation
```typescript
// utils/gradeCalculation.ts
export function calculateStudentGrades(grades: Grade[], term: Term): StudentGradeView {
  const filtered = term === 'ALL' ? grades : grades.filter(g => g.exam.academicPeriod.term === term);
  
  const bySubject = filtered.reduce((acc, grade) => {
    if (!acc[grade.subjectId]) acc[grade.subjectId] = [];
    acc[grade.subjectId].push(grade);
    return acc;
  }, {} as Record<string, Grade[]>);
  
  const subjects = Object.entries(bySubject).map(([subjectId, subjectGrades]) => {
    const totalValue = subjectGrades.reduce((sum, g) => sum + g.value, 0);
    const totalMax = subjectGrades.reduce((sum, g) => sum + g.maxGrade, 0);
    const avgPercentage = totalMax > 0 ? (totalValue / totalMax) * 100 : 0;
    
    return { subjectId, grades: subjectGrades, totalValue, totalMax, avgPercentage };
  });
  
  const totalValue = subjects.reduce((sum, s) => sum + s.totalValue, 0);
  const totalMax = subjects.reduce((sum, s) => sum + s.totalMax, 0);
  const overallPercentage = totalMax > 0 ? (totalValue / totalMax) * 100 : 0;
  
  return { subjects, totalValue, totalMax, overallPercentage };
}
```

---

## 7. Backend Implementation

### 7.1 Endpoint
```typescript
// controllers/members.controller.ts
@Get(':id/grades')
async getMemberGrades(
  @Param('id') id: string,
  @Query('term') term: Term,
  @CurrentUser() userId: string
): Promise<StudentGradeView> {
  // Permission Check: Controller/Admin = All، Teacher = Own Class، Student/Parent = Self/Children
  return this.membersService.getGrades(id, term, userId);
}
```

### 7.2 Service
```typescript
// services/members.service.ts
async getGrades(memberId: string, term: Term, userId: string): Promise<StudentGradeView> {
  const member = await this.memberRepo.findById(memberId);
  
  // Permission Check
  await this.checkGradePermission(member, userId);
  
  const grades = await this.gradeRepo.findByStudentAndTerm(memberId, term);
  const behaviorDegree = member.behaviorDegree;
  const settings = await this.resultSettingsRepo.findByChurch(member.churchId);
  
  return calculateStudentGrades(grades, term, behaviorDegree, settings);
}
```

---

## 8. Database Requirements

يستخدم نفس نماذج `Grade`، `Exam`، `Subject`، `AcademicPeriod`، `Member`، `ResultSettings`.

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-GRV-01 | Term Selector: Term 1/2/3/All مع Auto-detect لل الحالي |
| BR-GRV-02 | Table Columns: Subject، Exam Type، Grade، Max Grade، Percentage، Status |
| BR-GRV-03 | Percentage = (Grade / Max Grade) × 100 لكل مادة |
| BR-GRV-04 | Overall Percentage = (مجموع الدرجات / مجموع الدرجات القصوى) × 100 |
| BR-GRV-05 | Qualified Logic: Overall % ≥ 50%، كل مادة ≥ 30%، Behavior ≥ 5 (من Settings) |
| BR-GRV-06 | Behavior Degree يظهر مع Badge (Excellent/Good/Fair/Poor) |
| BR-GRV-07 | Export: Same Options كما Member Export |

---

## 10. Validation

Zod Schema للـ Query Params.

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **طالب بلا درجات في Term** | Shows "No Grades" Empty State |
| **مادة واحدة فقط** | Qualified يعتمد على هذه المادة فقط |
| **تصحيح درجات بعد العرض** | Auto-refresh أو Manual Refresh Button |
| **طالب منقول** | الدرجات تتبع الطالب |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | Modal، Table، Select، Badge، ExportModal |
| `zod` | Validation |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **React Query DevTools** | Cache Inspection |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Grade View Service (Aggregation، Calculation، Permissions) | 1.5 يوم |
| 2 | Grade View Controller (Endpoint، DTOs، Permissions) | 0.5 يوم |
| 3 | Frontend: GradeViewModal (Term Selector، Table، Summary، Export) | 2 يوم |
| 4 | Integration Testing (Permissions، Calculation Accuracy، Export) | 1 يوم |
| **المجموع** | | **~5 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Grade Calculation: Percentage، Overall، Qualified Logic |
| **Integration Tests** | Permissions (Controller/Teacher/Student/Parent) |
| **E2E Tests** | Member Details → Grades Tab → Term Switch → Export |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Member Grades View** | Member CRUD، Exams/Grades، Results، ResultSettings |

---

## 17. Completion Criteria

- [ ] GradeViewModal: Term Selector، Table، Summary، Export
- [ ] Term Selector: Term 1/2/3/All يعمل
- [ ] Table: Subject، Exam، Grade، Max، %، Status مع Color Coding
- [ ] Summary: Total Grade، Overall %، Behavior Degree، Qualified Badge
- [ ] Permissions: Controller/Admin=All، Teacher=Class، Student/Parent=Self/Children
- [ ] Export: Same Options كما Member Export
- [ ] Unit Tests ≥ 90% Calculation Logic
- [ ] E2E: Full Journey

---

## 18. Future Improvements

- [ ] **Grade Trend Chart** (Line Chart عبر الفصول)
- [ ] **Subject Weakness Analysis** (المواد الضعيفة)
- [ ] **Comparison** مع متوسط الفصل/السنة
- [ ] **Parent/Student Portal** للوصول المباشر

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Members > Member Grades View*
