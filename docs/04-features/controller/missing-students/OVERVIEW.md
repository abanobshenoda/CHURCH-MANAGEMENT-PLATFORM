# Missing Students Management - إدارة الطلاب المتغيبين (Controller)

> **الميزة**: Missing Students Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة
> **المميزات الفريدة**: Multi-user Assignment، Status Workflow (Waiting→In Progress→Done)، Repeat Patterns، All Must Complete Logic

---

## 1. Overview
نظام متكامل لمتابعة الطلاب المتغيبين: إنشاء مهام متابعة مفصلة، تعيينها لعدة مستخدمين (Owner + معلم الفصل + أب الاعتراف)، تتبع الحالة مع منطق "الجميع يجب أن يكملوا"، وأنماط تكرار مرنة.

---

## 2. Business Purpose
- تقليل التسرب: متابعة منظمة للغياب
- توزيع المسؤولية: عدة أطراف تتابع نفس الطالب
- مساءلة: المهمة لا تكتمل إلا بتوقيع جميع المعنيين
- تحليل أنماط: تقارير الغياب، تكرار، أسباب

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | `missing:*` (جميع المهام، جميع المستخدمين) |
| **Church Admin** | `missing:*` |
| **Teacher** | `missing:create` (فصله)، `missing:edit` (مهامه)، `missing:mark_done` (مُعين) |
| **Father of Confession** | `missing:view` (مُعين)، `missing:mark_done` (مُعين) |
| **Student/Parent** | `missing:view` (ذاتهم/أبناؤهم) |

---

## 4. User Journey

### 4.1 إنشاء مهمة متابعة جديدة (Detailed Modal)
```
1. Missing Students Page → "Add New" → Modal شامل:
   
   Section 1: Owner
   - Default: Current User (Logged In)
   - يمكن تغييره: Admins، Owner Missing Student = Any Users، Controller = Same Role، Teacher = Same Teacher in Same Class
   
   Section 2: Members (الطلاب المتغيبين)
   - Multi-select Members مع Search، Filters
   
   Section 3: Missing Method
   - Radio: Visit / Phone / Message / Custom
   - Custom: Text Field للسبب المخصص
   
   Section 4: Time
   - From Time، To Time (مثال: 10:00 - 11:30)
   
   Section 5: Reason
   - Select من Saved Reasons (غياب متكرر، ظروف عائلية، مرض، إلخ)
   - "+ Add Custom Reason" → يحفظ للاستخدام المستقبلي
   
   Section 6: Status
   - Default: "Waiting"
   
   Section 7: Repeat Pattern (نفس Missing Student Modal)
   - Does Not Repeat / Weekly / Bi-weekly / Monthly / Yearly
   - Weekly: Days Checkboxes (Sun-Sat)
   - End Date: Optional (Final Repeat Date)
   
   Section 8: Comments
   - Text Area للملاحظات الإضافية
   
   Section 9: Actions (3 Buttons)
   - Save: يحفظ كـ Draft/Waiting
   - Cancel: يغلق بدون حفظ
   - Make Status Done: يظهر Confirmation:
     * "هل أكمل جميع المعينين المهمة؟"
     * يظهر أسماء المعينين مع Checkbox Done Status
     * فقط إذا جميعهم Done → يتغير Status إلى Done
```

### 4.2 قائمة المهام (Missing Students List)
```
1. Missing Students Page → Table:
   - Columns: Image، Name، Owner، Date/Time، Done Date، Reason، Type، Status، Toggle Button، Actions
   - Toggle Button: يغير Status (Waiting ↔ In Progress ↔ Done)
   - Actions: Read (View Details)، Edit، Delete
   
2. Filters: Date Range، Missing Type، Status، Reason، Owner، Classes
3. Search: Name / Mobile
4. Export: Excel
5. Reports Button → يفتح Reports Page
```

### 4.3 سير العمل (Status Workflow)
```
Waiting (جديد) 
  → User يضغط "Start" أو يفتح المهمة 
  → In Progress (قيد التنفيذ)
    → كل معين يقوم بعمله (زيارة، مكالمة، رسالة)
    → كل معين يضغط "Mark Done" على المهمة
    → النظام يتحقق: هل جميع المعينين Done؟
      → نعم: Status = Done ✅، المهمة تختفي من Pending
      → لا: يظل In Progress، يظهر من أكمل ومن لم يكمل
```

### 4.4 Multi-user Assignment Logic
```
مهمة واحدة → عدة معنيين:
- Owner (منشئ المهمة، افتراضياً المستخدم الحالي)
- Teacher (معلم الفصل - Auto-assigned إذا فصل واحد)
- Father of Confession (أب الاعتراف - Auto-assigned إذا محدد للطلاب)
- Custom Users (يمكن إضافة أي مستخدمين آخرين)

Logic: "All Must Complete"
- كل معين يرى المهمة في قائمة "My Missing Tasks"
- كل معين يجب أن يضغط "Mark Done" بشكل مستقل
- المهمة لا تنتقل لـ Done إلا بتوقيع الجميع
- Dashboard Shows: "My Missing Students التي لم أعملها" مع Count
```

---

## 5. UI Components

| المكون | الملف | الملاحظات |
|----------|-------|-----------|
| **MissingStudentsPage** | `pages/missing/MissingStudentsPage.tsx` | Table، Filters، Search، Export، Reports |
| **MissingTaskModal** | `components/missing/MissingTaskModal.tsx` | **9-Section Form** مع Owner، Members، Method، Time، Reason، Repeat، Comments، Actions |
| **MissingTaskRow** | `components/missing/MissingTaskRow.tsx` | Table Row مع Toggle Status، Actions |
| **MissingFilters** | `components/missing/MissingFilters.tsx` | Date، Type، Status، Reason، Owner، Classes |
| **StatusToggle** | `components/missing/StatusToggle.tsx` | Button: Waiting → In Progress → Done (مع Confirmation) |
| **MultiUserAssignment** | `components/missing/MultiUserAssignment.tsx` | Owner + Auto-assigned (Teacher، Father) + Custom Users |
| **RepeatPatternSelector** | `components/missing/RepeatPatternSelector.tsx` | Weekly/Bi-weekly/Monthly/Yearly مع Days، End Date |
| **SavedReasonsManager** | `components/missing/SavedReasonsManager.tsx` | Manage Saved Reasons (Add/Edit/Delete) |
| **MarkDoneConfirmation** | `components/missing/MarkDoneConfirmation.tsx` | Modal: Shows All Assignees مع Checkboxes، Only All Done = Success |
| **MissingReports** | `components/missing/MissingReports.tsx` | Statistics، Patterns، Follow-up Rates |

---

## 6. Frontend Implementation

### 6.1 Pages & Routes
```
/missing-students                    → MissingStudentsPage
/missing-students/add                → MissingTaskModal
/missing-students/:id                → Task Details (Read)
/missing-students/:id/edit           → MissingTaskModal (Edit)
/missing-students/reports            → MissingReports
```

### 6.2 State Management
```typescript
// stores/missingStore.ts
interface MissingStoreState {
  tasks: MissingTask[];
  filters: MissingFilters;
  savedReasons: string[];
  
  modal: { open: boolean; editingId?: string; step: number };
  
  fetchTasks: () => Promise<void>;
  createTask: (data: MissingTaskCreateDto) => Promise<void>;
  updateTask: (id: string, data: MissingTaskUpdateDto) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleStatus: (id: string) => Promise<void>;
  markDone: (id: string, userId: string) => Promise<void>; // Multi-user
  exportTasks: (options: ExportOptions) => Promise<Blob>;
}
```

### 6.3 Mark Done Confirmation Logic
```typescript
// components/missing/MarkDoneConfirmation.tsx
export function MarkDoneConfirmation({ task, onConfirm, onCancel }) {
  const [assigneeStatus, setAssigneeStatus] = useState<Record<string, boolean>>({});
  
  // Fetch current assignee statuses
  useEffect(() => {
    fetchAssigneeStatus(task.id).then(setAssigneeStatus);
  }, [task.id]);
  
  const allDone = Object.values(assigneeStatus).every(v => v);
  const currentUserDone = assigneeStatus[currentUserId];
  
  return (
    <Modal open onClose={onCancel}>
      <h3>تأكيد إكمال المهمة</h3>
      <p>المهمة: {task.title}</p>
      <p>المعينين ({Object.keys(assigneeStatus).length}):</p>
      <ul>
        {Object.entries(assigneeStatus).map(([userId, done]) => (
          <li key={userId}>
            <label>
              <input type="checkbox" checked={done} disabled />
              {getUserName(userId)} {done ? '✅ Done' : '⏳ Pending'}
              {userId === currentUserId && ' (أنت)'}
            </label>
          </li>
        ))}
      </ul>
      <div className="flex gap-2 justify-end">
        <Button variant="secondary" onClick={onCancel}>إلغاء</Button>
        <Button 
          variant={allDone ? 'primary' : 'secondary'} 
          onClick={allDone ? onConfirm : undefined}
          disabled={!allDone}
        >
          {allDone ? 'تأكيد الإكمال ✅' : 'انتظار باقي المعينين...'}
        </Button>
      </div>
    </Modal>
  );
}
```

---

## 7. Backend Implementation (NestJS)

### 7.1 Module Structure
```
missing-students/
├── missing-students.module.ts
├── controllers/
│   └── missing-tasks.controller.ts
├── services/
│   ├── missing-tasks.service.ts
│   ├── missing-assignee.service.ts      # Multi-user Assignment Logic
│   ├── missing-repeat.service.ts        # Repeat Pattern Generation
│   ├── missing-reports.service.ts
│   └── missing-workflow.service.ts      # Status Workflow
├── dto/
│   ├── create-missing-task.dto.ts
│   ├── update-missing-task.dto.ts
│   ├── repeat-pattern.dto.ts
│   ├── assignee.dto.ts
│   └── mark-done.dto.ts
├── validators/
│   └── missing-task.validator.ts
└── missing-students.module.ts
```

### 7.2 Key Endpoints
| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/missing-tasks` | List مع Filters، Search، Pagination |
| POST | `/missing-tasks` | Create (9-Section Data) |
| GET | `/missing-tasks/:id` | Details مع Assignees، History، Comments |
| PATCH | `/missing-tasks/:id` | Update |
| DELETE | `/missing-tasks/:id` | Delete |
| POST | `/missing-tasks/:id/toggle-status` | Toggle: Waiting ↔ In Progress ↔ Done |
| POST | `/missing-tasks/:id/mark-done` | **Mark Done** (Multi-user: checks all assignees) |
| POST | `/missing-tasks/:id/assignees` | Add/Remove Assignees |
| GET | `/missing-tasks/reports` | Statistics، Patterns، Follow-up Rates |
| POST | `/missing-tasks/import` | Import Excel |
| GET | `/missing-tasks/export` | Export Excel |

### 7.3 Mark Done Service (Multi-user Logic)
```typescript
// services/missing-workflow.service.ts
export class MissingWorkflowService {
  async markDone(taskId: string, userId: string): Promise<MarkDoneResult> {
    const task = await this.taskRepo.findByIdWithAssignees(taskId);
    
    // 1. Update current user's status
    const assignee = task.assignees.find(a => a.userId === userId);
    if (!assignee) throw new ForbiddenException('You are not assigned to this task');
    
    assignee.status = 'DONE';
    assignee.doneAt = new Date();
    await this.assigneeRepo.save(assignee);
    
    // 2. Check if ALL assignees are DONE
    const allDone = task.assignees.every(a => a.status === 'DONE');
    
    if (allDone) {
      // 3. Update Task Status to DONE
      task.status = 'DONE';
      task.doneAt = new Date();
      await this.taskRepo.save(task);
      
      // 4. Notify Owner/Controller
      this.notificationService.send({
        userId: task.ownerId,
        type: 'MISSING_TASK_COMPLETED',
        title: 'مهمة متابعة مكتملة',
        body: `تم إكمال متابعة ${task.members.length} طالب(ة)`,
      });
    }
    
    return { 
      taskStatus: task.status, 
      allDone, 
      assigneeStatus: task.assignees.map(a => ({ userId: a.userId, status: a.status })) 
    };
  }
}
```

---

## 8. Database Requirements (Prisma Models)

```prisma
model MissingTask {
  id            String   @id @default(cuid())
  churchId      String
  church        Church   @relation(fields: [churchId], references: [id])
  
  title         String   // Auto-generated: "متابعة [Student Name] - [Reason]"
  description   String?  @db.Text
  
  ownerId       String   // User ID (Creator)
  owner         User     @relation("MissingTaskOwner", fields: [ownerId], references: [id])
  
  // Members (Students)
  members       MissingTaskMember[]
  
  // Assignment
  assignees     MissingTaskAssignee[]
  
  // Method
  method        MissingMethod // VISIT، PHONE، MESSAGE، CUSTOM
  customMethod  String?
  
  // Time
  fromTime      String   // "10:00"
  toTime        String   // "11:30"
  date          DateTime // تاريخ المهمة
  
  // Reason
  reasonId      String?
  reason        MissingReason? @relation(fields: [reasonId], references: [id])
  customReason  String?
  
  // Status
  status        MissingStatus @default(WAITING) // WAITING، IN_PROGRESS، DONE
  
  // Repeat
  repeatPattern Json?    // { type, daysOfWeek, endDate, ... }
  parentTaskId  String?  // للـ Repeated Tasks
  parentTask    MissingTask? @relation("TaskRepeats", fields: [parentTaskId], references: [id])
  childTasks    MissingTask[] @relation("TaskRepeats")
  
  // Comments
  comments      MissingComment[]
  
  // Dates
  startedAt     DateTime?
  doneAt        DateTime?
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  createdBy     String
  updatedBy     String?
  
  @@index([churchId, status, date])
  @@index([ownerId])
  @@index([parentTaskId])
}

model MissingTaskAssignee {
  id            String   @id @default(cuid())
  churchId      String
  taskId        String
  task          MissingTask @relation(fields: [taskId], references: [id], onDelete: Cascade)
  userId        String
  user          User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  role          AssigneeRole // OWNER، TEACHER، FATHER_CONFESSION، CUSTOM
  status        AssigneeStatus @default(PENDING) // PENDING، IN_PROGRESS، DONE
  startedAt     DateTime?
  doneAt        DateTime?
  assignedAt    DateTime @default(now())
  assignedBy    String
  
  @@unique([taskId, userId])
  @@index([userId, status])
}

model MissingTaskMember {
  id        String   @id @default(cuid())
  taskId    String
  task      MissingTask @relation(fields: [taskId], references: [id], onDelete: Cascade)
  memberId  String
  member    Member   @relation(fields: [memberId], references: [id], onDelete: Cascade)
  
  @@unique([taskId, memberId])
}

model MissingReason {
  id        String   @id @default(cuid())
  churchId  String
  nameAr    String
  nameEn    String?
  isSystem  Boolean  @default(false) // System reasons لا تحذف
  sortOrder Int      @default(0)
  
  tasks     MissingTask[]
  
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

enum MissingMethod {
  VISIT
  PHONE
  MESSAGE
  CUSTOM
}

enum MissingStatus {
  WAITING
  IN_PROGRESS
  DONE
}

enum AssigneeRole {
  OWNER
  TEACHER
  FATHER_CONFESSION
  CUSTOM
}

enum AssigneeStatus {
  PENDING
  IN_PROGRESS
  DONE
}

enum MissingComment {
  // Comments model إذا نحتاج
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-MIS-01 | Owner Default = Current User، يمكن تغييره لـ Admin/Teacher/Father |
| BR-MIS-02 | Auto-assign Teacher إذا Member في فصل واحد |
| BR-MIS-03 | Auto-assign Father of Confession إذا محدد لـ Member |
| BR-MIS-04 | Status Workflow: WAITING → IN_PROGRESS (على أول Start) → DONE (عند اكتمال الكل) |
| BR-MIS-05 | **All Must Complete**: المهمة لا تكتمل إلا إذا جميع المعينين Done |
| BR-MIS-06 | Repeat Patterns: Weekly (Days)، Bi-weekly، Monthly، Yearly، Custom مع End Date |
| BR-MIS-07 | Saved Reasons: قابلة لإعادة الاستخدام، مع Custom Reason |
| BR-MIS-08 | Toggle Button: WAITING ↔ IN_PROGRESS ↔ DONE (مع Confirmation للـ DONE) |
| BR-MIS-09 | Mark Done Confirmation: يظهر جميع المعينين مع Status، Only All Done = Success |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/missing.ts
export const repeatPatternSchema = z.object({
  type: z.enum(['NONE', 'WEEKLY', 'BI_WEEKLY', 'MONTHLY', 'YEARLY', 'CUSTOM']),
  daysOfWeek: z.array(z.number().int().min(0).max(6)).optional(),
  dayOfMonth: z.number().int().min(1).max(31).optional(),
  endDate: z.string().datetime().optional(),
});

export const assigneeSchema = z.object({
  userId: z.string().cuid(),
  role: z.enum(['OWNER', 'TEACHER', 'FATHER_CONFESSION', 'CUSTOM']),
});

export const createMissingTaskSchema = z.object({
  memberIds: z.array(z.string().cuid()).min(1),
  ownerId: z.string().cuid().optional(), // Default: current user
  method: z.enum(['VISIT', 'PHONE', 'MESSAGE', 'CUSTOM']),
  customMethod: z.string().optional(),
  fromTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/),
  toTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/),
  date: z.string().datetime(),
  reasonId: z.string().cuid().optional(),
  customReason: z.string().optional(),
  repeatPattern: repeatPatternSchema.optional(),
  assignees: z.array(assigneeSchema).optional(), // Auto-filled إذا لم يُرسل
  comments: z.string().optional(),
});

export type CreateMissingTaskInput = z.infer<typeof createMissingTaskSchema>;
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **معين محذوف/معطل** | Auto-remove من Assignees، Log، Notify Owner |
| **مهمة متكررة مع End Date في الماضي** | لا يولد مهام جديدة، Warning |
| **Mark Done من مستخدم غير معين** | Forbidden، Audit Log |
| **جميع المعينين Done لكن Owner لم يضغط** | Auto-transition عند آخر Done |
| **تعديل Assignees بعد Start** | مسموح، الجديدة تبدأ PENDING |
| **تكرار مع عطلة رسمية** | يولد مهمة، المستخدم يقرر إلغاء |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | Modal (9 Sections)، DataTable، Toggle، Multi-select، RepeatPatternSelector |
| `rrule` | Repeat Pattern Engine |
| `zod` | Validation |
| `date-fns` | Date Handling |
| `clsx` + `tailwind-merge` | Dynamic Classes |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **RRULE Tester** | اختبار Repeat Patterns |
| **Postman** | API Testing للـ Workflow |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Prisma Models (MissingTask، Assignee، Member، Reason، Comment) + Migration | 1 يوم |
| 2 | Missing Tasks Service (CRUD، Filters، Status Toggle) | 1.5 يوم |
| 3 | Assignee Service (Auto-assign Teacher/Father، Multi-user، All Must Complete) | 2 يوم |
| 4 | Repeat Service (Pattern Generation، Child Tasks، End Date) | 1.5 يوم |
| 5 | Workflow Service (Status Transitions، Mark Done Logic، Notifications) | 1.5 يوم |
| 6 | Missing Tasks Controller (Endpoints، DTOs، Guards، Validation) | 1 يوم |
| 7 | Frontend: Missing Students Page (Table، Filters، Search، Export) | 1.5 يوم |
| 8 | Frontend: Add/Edit Task Modal (9 Sections، Stepper) | 3 يوم |
| 9 | Frontend: Mark Done Confirmation (Multi-user Status Display) | 1.5 يوم |
| 10 | Frontend: Repeat Pattern Selector، Saved Reasons Manager | 1 يوم |
| 11 | Frontend: Reports (Statistics، Patterns) | 1 يوم |
| 12 | Integration Testing (Workflow، Repeat، Multi-user، Permissions) | 2 يوم |
| 13 | E2E Tests: Full Lifecycle، Multi-user Completion، Repeat Generation | 1.5 يوم |
| **المجموع** | | **~20 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Workflow: WAITING→IN_PROGRESS→DONE، Mark Done Multi-user Logic |
| **Unit Tests** | Repeat Pattern: Generation، Child Tasks، End Date، Overrides |
| **Integration Tests** | Task CRUD، Assignee Management، Status Transitions، Repeat |
| **E2E Tests** | Create Task → Assign 3 Users → Each Marks Done → Task = DONE |
| **E2E Tests** | Repeat Task → Check Child Tasks Generated → Modify Override |
| **Edge Cases** | Deleted Assignee، Late Mark Done، Concurrent Mark Done |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Missing Students** | Members، Users/Roles، Classes، Events، Notifications |
| **Repeat Engine** | rrule Library |
| **Reports** | Missing Tasks Data |
| **Dashboard Blocks** | Missing Students Counts |

---

## 17. Completion Criteria

- [ ] Create Task Modal: 9 Sections، جميع الحقول، Validation، Auto-assign Teacher/Father
- [ ] Table: جميع الأعمدة، Filters (Date، Type، Status، Reason، Owner، Classes)، Search، Export
- [ ] Status Toggle: WAITING ↔ IN_PROGRESS ↔ DONE يعمل
- [ ] Multi-user Assignment: Owner + Auto Teacher/Father + Custom، All Must Complete Logic
- [ ] Mark Done Confirmation: يظهر جميع المعينين مع Status، Only All Done = Success
- [ ] Repeat Patterns: Weekly/Bi-weekly/Monthly/Yearly/Custom، End Date، Child Tasks
- [ ] Saved Reasons: Add/Edit/Delete، يستخدم في Reason Dropdown
- [ ] Reports: Statistics، Patterns، Follow-up Rates
- [ ] Unit Tests ≥ 90% Workflow Logic، 85% Repeat Engine
- [ ] E2E Tests: Full Lifecycle، Multi-user Completion

---

## 18. Future Improvements

- [ ] **Escalation Rules** (إذا لم يكمل في X أيام → ينبه المشرف)
- [ ] **Mobile App** للمعنيين (Push Notification، Offline Mark Done)
- [ ] **AI Risk Scoring** (تنبؤ بالطلاب المعرضين للتسرب)
- [ ] **Integration مع WhatsApp** لإرسال رسائل جاهزة للمعنيين
- [ ] **Geo-tracking** للـ Visit Method (تأكيد الموقع)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Missing Students*
