# Member Family Management - إدارة العائلات

> **الميزة الفرعية**: Member Family Management
> **الميزة الرئيسية**: Members Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
نظام إدارة العائلات: ربط الأعضاء ببعضهم (أب، أم، ابن، ابنة)، Auto-fill للبيانات المشتركة (العنوان، التليفون)، Family Tree View، ونقل Headship.

---

## 2. Business Purpose
- تمثيل الهيكل العائلي الحقيقي في البيانات
- تجنب تكرار البيانات: عنوان واحد، تليفون واحد للعائلة
- تسهيل التواصل: رسالة واحدة للعائلة تصل للجميع
- تتبع النسب: من الأب، من الأم، الإخوة

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | `members:manage_family` (Create، Edit، Delete، Transfer Headship) |
| **Church Admin** | جميع الصلاحيات |
| **Member** | `members:view_family` (عائلته فقط) |

---

## 4. User Journey

### 4.1 إضافة عضو للعائلة (أثناء Add Member - Step 12/13)
```
1. Add Member → Step 12: Family Role → يختار "Father"
2. System: "هل تريد إضافة الأبناء تلقائياً؟" → Yes
3. Step 13: يدخل أسماء الأبناء (يستخدم Second/Third/Fourth Name للأب)
4. لكل ابن: Gender، Birthdate (Optional)
5. Save → الأبناء يُضافون مع:
   - نفس Address، Telephone
   - Family Role = Son/Daughter
   - مرتبطين بنفس Family ID
```

### 4.2 Family View (من Member Details)
```
1. Member Details Modal → Tab "Family"
2. يعرض Family Tree:
   - Head: Father (Icon 👨) → Mother (Icon 👩)
   - Children: Sons (👦)، Daughters (👧) مرتبين بالعمر
3. لكل عضو: Name، Age، Role، Actions (Edit، Remove، View Profile)
3. Actions: Add Member، Remove Member، Transfer Headship
```

### 4.3 نقل رئاسة العائلة (Headship Transfer)
```
1. Family Tab → Father يموت أو يغيب
2. Click "Transfer Headship" → Modal:
   - "من سيتولى رئاسة العائلة؟"
   - Options: أكبر ابن (Auto)، أم، عضو آخر
3. Confirm → النظام يحدث:
   - Family Head = New Head
   - Address/Phone Sync مع الـ Head الجديد
   - Audit Log
```

---

## 5. UI Components

| المكون | الملف | المسؤولية |
|----------|-------|------------|
| **FamilyManager** | `components/members/FamilyManager.tsx` | Tree View، Add/Remove، Headship Transfer |
| **FamilyTree** | `components/members/FamilyTree.tsx` | Visual Tree (D3.js أو React Flow) |
| **FamilyMemberCard** | `components/members/FamilyMemberCard.tsx` | Card لكل عضو مع Role، Age، Actions |
| **AddFamilyMemberModal** | `components/members/AddFamilyMemberModal.tsx` | Add Member to Existing Family |
| **HeadshipTransferModal** | `components/members/HeadshipTransferModal.tsx` | Transfer Logic |

---

## 6. Frontend Implementation

### 6.1 Family Tree Component (React Flow)
```typescript
// components/members/FamilyTree.tsx
import { ReactFlow, Node, Edge } from 'reactflow';

interface FamilyNode extends Node {
  data: { member: Member; role: FamilyRole };
}

export function FamilyTree({ family }: { family: Family }) {
  const [nodes, setNodes] = useState<FamilyNode[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  
  useEffect(() => {
    // Build Tree: Head → Spouse → Children
    const head = family.members.find(m => m.role === 'FATHER' || m.role === 'MOTHER');
    const spouse = family.members.find(m => m.role === 'MOTHER' || m.role === 'FATHER');
    const children = family.members.filter(m => m.role === 'SON' || m.role === 'DAUGHTER');
    
    // Build Nodes & Edges
    // ...
  }, [family]);
  
  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={{ familyMember: FamilyMemberNode }}
      fitView
    />
  );
}
```

---

## 7. Backend Implementation

### 7.1 Family Service
```typescript
// services/members-family.service.ts
@Injectable()
export class MembersFamilyService {
  async createFamily(headId: string, headRole: FamilyRole, userId: string): Promise<Family> {
    const head = await this.memberRepo.findById(headId);
    
    const family = await this.familyRepo.create({
      churchId: head.churchId,
      headId,
      address: head.address, // Copy from head
      telephone: head.telephone,
      createdBy: userId,
    });
    
    // Link Head
    await this.memberRepo.update(headId, { 
      familyId: family.id, 
      familyRole: headRole 
    });
    
    return family;
  }
  
  async addMemberToFamily(
    familyId: string, 
    memberId: string, 
    role: FamilyRole,
    autoFill: boolean,
    userId: string
  ): Promise<FamilyMember> {
    const family = await this.familyRepo.findById(familyId);
    const member = await this.memberRepo.findById(memberId);
    
    if (autoFill) {
      // Copy Address/Phone from Family Head
      await this.memberRepo.update(memberId, {
        city: family.head.city,
        area: family.head.area,
        street: family.head.street,
        propertyNumber: family.head.propertyNumber,
        telephone: family.head.telephone,
      });
    }
    
    return this.familyMemberRepo.create({
      familyId,
      memberId,
      role,
      joinedAt: new Date(),
    });
  }
  
  async transferHeadship(familyId: string, newHeadId: string, userId: string): Promise<Family> {
    const family = await this.familyRepo.findById(familyId);
    const oldHead = await this.memberRepo.findById(family.headId);
    const newHead = await this.memberRepo.findById(newHeadId);
    
    // Update Roles
    await this.memberRepo.update(oldHead.id, { familyRole: oldHead.gender === 'MALE' ? 'SON' : 'DAUGHTER' });
    await this.memberRepo.update(newHeadId, { familyRole: newHead.gender === 'MALE' ? 'FATHER' : 'MOTHER' });
    
    // Update Family Head
    const updated = await this.familyRepo.update(familyId, { headId: newHeadId });
    
    // Sync Address/Phone if changed
    if (newHead.address !== family.address) {
      await this.syncFamilyAddress(familyId, newHead);
    }
    
    // Audit Log
    await this.auditLogService.log({
      action: 'FAMILY_HEADSHIP_TRANSFERRED',
      entityId: familyId,
      userId,
      metadata: { oldHeadId: oldHead.id, newHeadId },
    });
    
    return updated;
  }
}
```

---

## 8. Database Requirements

```prisma
model Family {
  id        String   @id @default(cuid())
  churchId  String
  church    Church   @relation(fields: [churchId], references: [id])
  
  headId    String   @unique
  head      Member   @relation("FamilyHead", fields: [headId], references: [id])
  
  address   String?
  telephone String?
  
  members   FamilyMember[]
  
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  @@index([churchId])
}

model FamilyMember {
  id        String     @id @default(cuid())
  familyId  String
  family    Family     @relation(fields: [familyId], references: [id], onDelete: Cascade)
  memberId  String
  member    Member     @relation("FamilyMember", fields: [memberId], references: [id], onDelete: Cascade)
  role      FamilyRole // FATHER، MOTHER، SON، DAUGHTER
  joinedAt  DateTime   @default(now())
  
  @@unique([familyId, memberId])
  @@index([memberId])
}

enum FamilyRole {
  FATHER
  MOTHER
  SON
  DAUGHTER
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-FAM-01 | Family واحدة لكل Head (Unique Head) |
| BR-FAM-02 | Head = Father أو Mother (يمكن أن تكون أم أرملة) |
| BR-FAM-03 | Auto-fill: Address/Phone من Head للعائلة |
| BR-FAM-04 | Father Role → Auto-add Children يستخدم Second/Third/Fourth Names |
| BR-FAM-05 | Headship Transfer: Sync Address/Phone، Audit Log |
| BR-FAM-06 | لا حذف لعائلة فيها أعضاء (Archive فقط) |

---

## 10. Validation

Zod Schemas للـ Family Operations.

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **Head يموت** | Transfer Headship إلى أكبر ابن أو أم |
| **طلاق** | Split Family؟ أم Archive؟ (Policy: Archive Old، Create New) |
| **Member في عائلتين** | ممنوع (Unique Family per Member) |
| **Head بدون عنوان** | Family تنشئ بلا عنوان، يضاف لاحقاً |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `reactflow` | Family Tree Visualization |
| `@church/ui-components` | Modal، Tree، Cards |
| `zod` | Validation |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **React Flow DevTools** | Debug Tree Layout |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Prisma Models (Family، FamilyMember) + Migration | 0.5 يوم |
| 2 | Family Service (CRUD، Auto-fill، Headship Transfer) | 2 يوم |
| 3 | Family Controller (Endpoints، DTOs) | 0.5 يوم |
| 4 | Frontend: FamilyManager (Tree View، Add/Remove) | 2 يوم |
| 5 | Frontend: FamilyTree Component (React Flow) | 1.5 يوم |
| 6 | Frontend: Headship Transfer Modal | 0.5 يوم |
| 7 | Integration Testing (Auto-fill، Transfer، Sync) | 1 يوم |
| **المجموع** | | **~7.5 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Auto-fill Logic، Headship Transfer، Family Constraints |
| **Integration Tests** | Family CRUD، Add Member، Transfer Headship |
| **E2E Tests** | Create Family → Add Members → Transfer Headship → Verify Sync |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Family Management** | Member CRUD، Member Add Timeline (Step 12/13)، UI Components (Tree، Modal) |

---

## 17. Completion Criteria

- [ ] Family Creation: Head + Auto-fill Address/Phone
- [ ] Add Member to Family: Role Selection، Auto-fill Option
- [ ] Father Auto-add Children: يستخدم الأسماء، نفس Address/Phone
- [ ] Family Tree View: Visual، Roles، Ages، Actions
- [ ] Headship Transfer: Sync Address/Phone، Audit Log
- [ ] Unit Tests ≥ 90% Family Logic
- [ ] E2E: Full Family Lifecycle

---

## 18. Future Improvements

- [ ] **Family Tree Export** (PDF، Image)
- [ ] **Genealogy Charts** (أجداد، أحفاد)
- [ ] **Family Events** (أعياد ميلاد، ذكرى زواج)
- [ ] **Inheritance Calculator** (مواريث)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Members > Member Family*
