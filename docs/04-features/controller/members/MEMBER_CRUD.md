# Member CRUD - عمليات إنشاء/قراءة/تحديث/حذف الأعضاء

> **الميزة الفرعية**: Member CRUD
> **الميزة الرئيسية**: Members Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
العمليات الأساسية لإدارة سجلات الأعضاء: إنشاء، قراءة، تحديث، حذف مع Validation شامل و Audit Trail.

---

## 2. Business Purpose
- إدارة دورة حياة سجل العضو كاملة
- ضمان سلامة البيانات عبر Validation صارم
- تتبع جميع التغييرات للتدقيق والمحاسبة

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | `members:create`، `members:read`، `members:update`، `members:delete` |
| **Church Admin** | جميع الصلاحيات أعلاه |
| **Teacher** | `members:read` (فصله فقط) |
| **Student/Parent** | `members:read` (ذاتهم/أبناؤهم فقط) |

---

## 4. User Journey

### 4.1 إنشاء عضو جديد (Create)
```
1. Members Page → "Add Member" → يفتح Modal 14-step
2. يملأ البيانات خطوة بخطوة مع Validation فوري
3. خطوة 3: National ID → Auto-extract Birthdate/Gender/Governorate
4. خطوة 12: Family Role → إذا Father → Auto-add Children
5. Save → Toast Success → يظهر في Table مع Animation
```

### 4.2 عرض تفاصيل عضو (Read)
```
1. Click على Row في Table → يفتح MemberDetailsModal
2. Tabs: Info، Family، Attendance، Grades، Missing Tasks
3. كل Tab يعرض البيانات ذات الصلة مع Actions ملائمة
```

### 4.3 تحديث عضو (Update)
```
1. من MemberDetailsModal أو Bulk Actions → "Edit"
2. Modal مع الحقول الحالية Pre-filled
3. يغير الحقول المطلوبة → Save
4. Audit Log يسجل: الحقل القديم، الجديد، من، متى
```

### 4.4 حذف عضو (Delete)
```
1. Select عضو/أعضاء → "Delete" من Bulk Actions
2. Warning Modal: "سيتم حذف X عضو، هل أنت متأكد؟"
3. Confirm → Soft Delete (Status = ARCHIVED) أو Hard Delete إذا لا بيانات مرتبطة
4. Audit Log يسجل الحذف
```

---

## 5. UI Components

| المكون | الملف | المسؤولية |
|----------|-------|------------|
| **MemberForm** | `components/members/MemberForm.tsx` | Form موحد للـ Create/Edit مع Validation |
| **MemberDetailsModal** | `components/members/MemberDetailsModal.tsx` | عرض تفصيلي مع Tabs |
| **MemberTable** | `components/members/MemberTable.tsx` | DataTable مع Inline Actions |
| **DeleteConfirmationModal** | `components/members/DeleteConfirmationModal.tsx` | تأكيد الحذف مع Count |

---

## 6. Frontend Implementation

### 6.1 State Management
```typescript
// stores/membersStore.ts
interface MembersState {
  // CRUD Mutations
  createMember: (data: MemberCreateDto) => Promise<Member>;
  updateMember: (id: string, data: MemberUpdateDto) => Promise<Member>;
  deleteMember: (id: string) => Promise<void>;
  deleteMembersBulk: (ids: string[]) => Promise<void>;
  
  // Optimistic Updates
  onCreate: (newMember) => void; // Adds to table immediately
  onUpdate: (id, changes) => void; // Updates row immediately
  onDelete: (ids) => void; // Removes rows immediately
}
```

### 6.2 Form Validation (React Hook Form + Zod)
```typescript
// components/members/MemberForm.tsx
const form = useForm<MemberCreateDto>({
  resolver: zodResolver(memberCreateSchema),
  defaultValues: { behaviorDegree: 10, hasNationalId: false },
});

const onSubmit = (data) => {
  if (data.hasNationalId) {
    // National ID Validation يحدث في Step 3
  }
  createMember(data);
};
```

---

## 7. Backend Implementation (NestJS)

### 7.1 Service Layer
```typescript
// services/members.service.ts
@Injectable()
export class MembersService {
  async create(data: MemberCreateDto, userId: string): Promise<Member> {
    // 1. Validate National ID إذا موجود
    if (data.nationalId) {
      const validation = validateEgyptianNationalId(data.nationalId);
      if (!validation.valid) throw new BadRequestException(validation.error);
      // Auto-fill birthDate, gender, governorate
    }
    
    // 2. Check Duplicates (National ID, Email, Mobile)
    await this.checkDuplicates(data);
    
    // 3. Create Member
    const member = await this.memberRepo.create({
      ...data,
      churchId: getCurrentChurchId(),
      createdBy: userId,
    });
    
    // 4. Handle Family Auto-add إذا Father
    if (data.familyRole === 'FATHER' && data.autoAddChildren) {
      await this.createFamilyMembers(member.id, data.childrenNames);
    }
    
    // 5. Audit Log
    await this.auditLogService.log({
      action: 'MEMBER_CREATED',
      entityId: member.id,
      userId,
      metadata: { memberName: member.fullName },
    });
    
    return member;
  }
  
  async update(id: string, data: MemberUpdateDto, userId: string): Promise<Member> {
    const member = await this.findById(id);
    const changes = this.detectChanges(member, data);
    
    const updated = await this.memberRepo.update(id, { ...data, updatedBy: userId });
    
    // Audit Log مع التفاصيل
    await this.auditLogService.log({
      action: 'MEMBER_UPDATED',
      entityId: id,
      userId,
      metadata: { changes },
    });
    
    return updated;
  }
  
  async delete(id: string, userId: string): Promise<void> {
    const member = await this.findById(id);
    
    // Check Dependencies
    const deps = await this.checkDependencies(id);
    if (deps.hasGrades || deps.hasAttendance || deps.hasFamily) {
      // Soft Delete
      await this.memberRepo.update(id, { 
        isActive: false, 
        archivedAt: new Date(),
        archivedBy: userId,
      });
    } else {
      // Hard Delete
      await this.memberRepo.delete(id);
    }
    
    await this.auditLogService.log({
      action: 'MEMBER_DELETED',
      entityId: id,
      userId,
      metadata: { memberName: member.fullName, softDelete: deps.hasDependencies },
    });
  }
}
```

---

## 8. Database Requirements

```prisma
model Member {
  // ... existing fields
  
  // Audit Fields
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  createdBy     String
  updatedBy     String?
  archivedAt    DateTime?
  archivedBy    String?
  
  @@index([churchId, isActive])
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-CRUD-01 | Create: National ID Validation مطلوب إذا `hasNationalId=true` |
| BR-CRUD-02 | Create: Duplicate Check على National ID، Email، Mobile |
| BR-CRUD-03 | Update: فقط الحقول المتغيرة تسجل في Audit Log |
| BR-CRUD-04 | Delete: Soft Delete إذا توجد بيانات مرتبطة (Grades، Attendance، Family) |
| BR-CRUD-04 | Hard Delete فقط إذا لا توجد بيانات مرتبطة مطلقاً |
| BR-CRUD-05 | جميع العمليات تسجل في Audit Log مع User ID، Timestamp، Details |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/member-crud.ts
export const memberCreateSchema = z.object({
  // ... all fields from 14-step
  hasNationalId: z.boolean().default(false),
  nationalId: z.string().optional(),
}).superRefine((data, ctx) => {
  if (data.hasNationalId && !data.nationalId) {
    ctx.addIssue({ code: 'custom', message: 'الرقم القومي مطلوب', path: ['nationalId'] });
  }
  if (data.nationalId) {
    const result = validateEgyptianNationalId(data.nationalId);
    if (!result.valid) ctx.addIssue({ code: 'custom', message: result.error, path: ['nationalId'] });
  }
});

export const memberUpdateSchema = memberCreateSchema.partial().extend({
  id: z.string().cuid(),
});

export type MemberCreateInput = z.infer<typeof memberCreateSchema>;
export type MemberUpdateInput = z.infer<typeof memberUpdateSchema>;
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **National ID مكرر** | Validation Error مع رابط للـ Merge Feature |
| **تحديث عضو له Family** | Sync Address/Phone مع العائلة إذا تغيرت |
| **حذف Member هو Family Head** | ينقل Headship لأكبر ابن، أو أرشفة العائلة |
| **Concurrent Updates** | Optimistic Locking مع Version Field |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | FormField، Modal، DataTable، Toast |
| `react-hook-form` + `@hookform/resolvers/zod` | Form Management |
| `zod` | Validation |
| `@tanstack/react-query` | Mutations، Cache Invalidation |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **React Hook Form DevTools** | Debug Form State |
| **Prisma Studio** | Database Verification |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | MemberForm Component (Create/Edit Unified) | 1.5 يوم |
| 2 | MemberDetailsModal (Tabs: Info، Family، Attendance، Grades، Missing) | 1.5 يوم |
| 3 | CRUD Mutations (Create، Update، Delete، Bulk Delete) | 1 يوم |
| 4 | Optimistic Updates + Cache Invalidation | 0.5 يوم |
| 5 | Audit Logging Integration | 0.5 يوم |
| **المجموع** | | **~5 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Validation Schemas، Change Detection، Duplicate Check |
| **Integration Tests** | Create → Read → Update → Delete Cycle |
| **E2E Tests** | Full Create Flow (14 Steps)، Edit، Delete، Bulk Delete |
| **Edge Cases** | Duplicate National ID، Family Head Transfer، Soft vs Hard Delete |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Member CRUD** | Authentication، UI Components، National ID Validation، Family Service |

---

## 17. Completion Criteria

- [ ] Create Member: 14-Step Modal يعمل مع جميع Validations
- [ ] Read: MemberDetailsModal مع 5 Tabs يعمل
- [ ] Update: Pre-filled Form، Partial Update، Audit Log
- [ ] Delete: Soft/Hard Delete Logic، Confirmation Modal، Audit Log
- [ ] Bulk Delete: Multi-select، Confirmation، Progress
- [ ] Unit Tests ≥ 90% Service Logic
- [ ] E2E: Full CRUD Cycle

---

## 18. Future Improvements

- [ ] **Inline Editing** في Table للـ Quick Edits
- [ ] **Drag-Drop Image Upload** في Form
- [ ] **Auto-save Draft** كل 30 ثانية في Modal

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Members > Member CRUD*
