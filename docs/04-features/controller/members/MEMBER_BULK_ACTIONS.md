# Member Bulk Actions - الإجراءات المجمعة للأعضاء

> **الميزة الفرعية**: Member Bulk Actions
> **الميزة الرئيسية**: Members Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
إجراءات مجمعة تُطبق على أعضاء محددين أو **على جميع الأعضاء** (إذا لم يتم تحديد أحد): إضافة للفصول، حذف من الفصول، خريطة الأعضاء، إضافة مهمة غياب، تعديل بيانات، حذف، دمج أعضاء، عرض الدرجات.

---

## 2. Business Purpose
- توفير الوقت: عمليات على مئات الأعضاء بضغطة واحدة
- مرونة: يعمل على Selection أو على الجميع (All Members)
- أمان: تأكيدات، Audit Log، Permissions Check

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | جميع Bulk Actions |
| **Church Admin** | جميع Bulk Actions |
| **Teacher** | `members:bulk_add_to_classes` (فصوله فقط)، `members:bulk_communicate` (فصله) |

---

## 4. User Journey

### 4.1 Bulk Actions Bar (يظهر عند Selection)
```
1. Member Table → Select Checkboxes (أو Select All)
2. Bulk Actions Bar يظهر أعلاه/أسفل:
   - "3 أعضاء مختارين" + Actions Dropdown
3. Actions متاحة:
   - Add to Classes
   - Delete from Classes
   - Members Map
   - Add Missing Student
   - Edit Data
   - Delete
   - Merge Members
   - Show Current Grades
```

### 4.2 No Selection = All Members
```
1. لا Select أي عضو → Actions Bar يظهر "على جميع الأعضاء (1,247 عضو)"
2. نفس Actions لكن مع Warning إضافي
2. تنفيذ → Progress Modal مع Cancel Option
```

### 4.3 مثال: Add to Classes
```
1. يختار "Add to Classes" → Modal:
   - Shows: "سيتم إضافة 3 أعضاء للفصول المختارة"
   - Multi-select Classes مع Search
   - Checkbox: "Skip if already in class"
2. Execute → Progress Bar → Toast: "تم إضافة 3 أعضاء لـ 2 فصل"
```

### 4.4 مثال: Edit Data (Multi-field)
```
1. يختار "Edit Data" → Modal:
   - Title: "تطبيق هذا التعديل على 3 أعضاء مختارين"
   - "Choose fields to edit" → Multi-select: City، Area، Phone، Class، إلخ
   - لكل حقل مختار: يظهر Input للـ Value الجديد
   - "+ Add Field" لإضافة حقل آخر
   - Update / Cancel
2. Execute → يعرض: "تم تحديث 3 أعضاء، 0 فشل"
```

---

## 5. UI Components

| المكون | الملف | المسؤولية |
|----------|-------|------------|
| **BulkActionsBar** | `components/members/BulkActionsBar.tsx` | Shows Count، Actions Dropdown، Progress |
| **BulkActionModal** | `components/members/BulkActionModal.tsx` | Generic Modal لكل Action مع Options |
| **BulkAddClassesModal** | `components/members/BulkAddClassesModal.tsx` | Class Multi-select، Options |
| **BulkEditModal** | `components/members/BulkEditModal.tsx` | Multi-field Selection + Values |
| **BulkDeleteModal** | `components/members/BulkDeleteModal.tsx` | Warning، Confirm، Force Option |
| **BulkProgressModal** | `components/members/BulkProgressModal.tsx` | Progress Bar، Cancel، Results Summary |

---

## 6. Bulk Actions Detail

| Action | الوصف | Modal Options | Permissions |
|--------|-------|---------------|-------------|
| **Add to Classes** | إضافة أعضاء لفصول | Class Multi-select، Skip Existing | Controller، Teacher (فصوله) |
| **Delete from Classes** | إزالة من فصول | Class Multi-select | Controller |
| **Members Map** | Google Maps مع Markers | Map View + List Sidebar | Controller |
| **Add Missing Student** | إنشاء مهمة غياب | Full Missing Task Modal | Controller، Teacher |
| **Edit Data** | تعديل حقول متعددة | Field Multi-select + Values | Controller |
| **Delete** | حذف (Soft/Hard) | Warning، Force Delete | Controller |
| **Merge Members** | دمج مكررين | Search Target، Strategy | Controller |
| **Show Grades** | عرض الدرجات | Term Select، Results Table | Controller، Teacher |

---

## 6. Frontend Implementation

### 6.1 State Management
```typescript
// stores/bulkActionsStore.ts
interface BulkActionsState {
  selectedIds: string[];
  selectAll: boolean; // True = All Members (minus deselected)
  deselectedIds: string[]; // عندما selectAll=true
  
  // Actions
  executeBulkAction: (action: BulkActionType, options: any) => Promise<BulkResult>;
  
  // Progress
  bulkProgress: { total: number; completed: number; failed: number; current: string } | null;
}
```

### 6.2 Generic Bulk Action Hook
```typescript
// hooks/useBulkAction.ts
export function useBulkAction(actionType: BulkActionType) {
  const { selectedIds, selectAll, deselectedIds } = useBulkActionsStore();
  const queryClient = useQueryClient();
  
  const mutation = useMutation({
    mutationFn: (options) => api.members.bulkAction(actionType, {
      ids: selectAll ? 'ALL' : selectedIds,
      excludeIds: deselectedIds,
      ...options,
    }),
    onMutate: () => {
      // Show Progress Modal
    },
    onSuccess: (result) => {
      // Toast مع Summary: "Success: 45، Failed: 2"
      queryClient.invalidateQueries({ queryKey: memberKeys.lists() });
    },
  });
  
  return { execute: mutation.mutate, progress: mutation.state };
}
```

---

## 7. Backend Implementation

### 7.1 Bulk Action Service
```typescript
// services/members-bulk.service.ts
@Injectable()
export class MembersBulkService {
  async executeBulkAction(
    churchId: string,
    action: BulkActionType,
    options: BulkActionOptions,
    userId: string
  ): Promise<BulkResult> {
    // 1. Resolve Target IDs
    const targetIds = await this.resolveTargetIds(churchId, options);
    
    // 2. Check Permissions لكل ID
    const authorizedIds = await this.checkPermissions(targetIds, action, userId);
    
    // 3. Execute in Batches (Chunk size: 100)
    const results = { success: 0, failed: 0, errors: [] as BulkError[] };
    
    for (const chunk of chunkArray(authorizedIds, 100)) {
      const chunkResults = await this.executeChunk(action, chunk, options, userId);
      results.success += chunkResults.success;
      results.failed += chunkResults.failed;
      results.errors.push(...chunkResults.errors);
    }
    
    // 4. Audit Log
    await this.auditLogService.log({
      action: `MEMBERS_BULK_${action}`,
      userId,
      metadata: { action, targetCount: targetIds.length, success: results.success, failed: results.failed },
    });
    
    return results;
  }
  
  private async executeChunk(action: BulkActionType, ids: string[], options: any, userId: string) {
    switch (action) {
      case 'ADD_TO_CLASSES':
        return this.bulkAddToClasses(ids, options.classIds, userId);
      case 'DELETE_FROM_CLASSES':
        return this.bulkDeleteFromClasses(ids, options.classIds, userId);
      case 'ADD_MISSING_STUDENT':
        return this.bulkAddMissingStudent(ids, options.missingTaskData, userId);
      case 'EDIT_DATA':
        return this.bulkEditData(ids, options.fieldUpdates, userId);
      case 'DELETE':
        return this.bulkDelete(ids, options.forceHardDelete, userId);
      case 'MERGE_MEMBERS':
        return this.bulkMergeMembers(ids, options.targetId, options.strategy, userId);
      case 'SHOW_GRADES':
        return this.bulkShowGrades(ids, options.termId);
    }
  }
}
```

---

## 8. Database Requirements

```prisma
// Bulk Operations تستخدم نفس النماذج مع Batch Operations
// Prisma يدعم: createMany، updateMany، deleteMany
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-BULK-01 | **Select All = All Members** ما عدا المستثنين (Deselected) |
| BR-BULK-02 | **Permissions Check** لكل Member قبل التنفيذ |
| BR-BULK-03 | **Batch Size**: 100 عضو/دفعة لتجنب Timeout |
| BR-BULK-04 | **Progress Tracking**: Real-time Updates عبر WebSocket/Polling |
| BR-BULK-05 | **Cancel Option**: يمكن إلغاء العملية באמצע (Rollback ما تم) |
| BR-BULK-06 | **Audit Log**: كل Bulk Action يسجل مرة واحدة مع Summary |
| BR-BULK-07 | **Partial Failure**: يستكمل الباقي، يسجل الأخطاء، يعرض Summary في النهاية |

---

## 10. Validation

Zod Schemas لكل Action Options.

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **10,000 عضو** | Chunking، Background Job (BullMQ) إذا > 1000 |
| **بعض الأعضاء بلا Permission** | Skip مع Log، يستكمل الباقي |
| **Network Failure באמצע** | Resume من آخر Chunk، Idempotency Keys |
| **Merge Members مع بيانات متضاربة** | Strategy: Keep Newest / Keep Most Complete / Manual |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | BulkActionsBar، ProgressModal، MultiSelect، ConfirmationModal |
| `bullmq` | Background Jobs للعمليات الكبيرة |
| `socket.io` | Real-time Progress Updates |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **BullMQ Dashboard** | مراقبة Bulk Jobs |
| **Socket.io Debug** | Progress Events |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | BulkActionsBar Component + Selection Logic | 1 يوم |
| 2 | Generic BulkActionModal + 8 Action-Specific Modals | 3 يوم |
| 3 | Bulk Service مع Chunking، Permissions، Audit | 2.5 يوم |
| 4 | Background Job Integration (BullMQ) للعمليات الكبيرة | 1.5 يوم |
| 5 | Real-time Progress (Socket.IO) | 1 يوم |
| 6 | Frontend Integration + Testing | 2 يوم |
| **المجموع** | | **~11 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Chunking Logic، Permission Check، Partial Failure Handling |
| **Integration Tests** | جميع 8 Actions مع Permissions، Audit Log |
| **E2E Tests** | Select 500 Members → Add to Classes → Verify |
| **Performance Tests** | 5000 Members Bulk Add → Time، Memory، DB Load |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Bulk Actions** | Member CRUD، Member Filters (للـ Selection)، Permissions System، Classes، Events، Missing Students، Grades |

---

## 17. Completion Criteria

- [ ] BulkActionsBar يظهر عند Selection مع Count
- [ ] Select All يعمل (All Members Logic)
- [ ] 8 Actions Modals تعمل مع Options الصحيحة
- [ ] Progress Modal مع Real-time Updates
- [ ] Cancel באמצע يعمل مع Rollback
- [ ] Partial Failure: يستكمل، يسجل Errors، يعرض Summary
- [ ] Audit Log لكل Bulk Action
- [ ] Unit Tests ≥ 90% Bulk Logic
- [ ] E2E: 1000 Members Bulk Operations

---

## 18. Future Improvements

- [ ] **Scheduled Bulk Actions** (تشغيل مستقبلي)
- [ ] **Bulk Action Templates** (قوالب محفوظة)
- [ ] **Conditional Bulk Actions** (If member matches X then do Y)
- [ ] **Undo Bulk Action** (خلال فترة زمنية)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Members > Member Bulk Actions*
