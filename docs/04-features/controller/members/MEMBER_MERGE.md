# Member Merge - دمج الأعضاء المكررين

> **الميزة الفرعية**: Member Merge
> **الميزة الرئيسية**: Members Management
> **التطبيق**: Controller
> **الأولوية**: 🟡 High

---

## 1. Overview
أداة اكتشاف ودمج السجلات المكررة للأعضاء بناءً على معايير متعددة: نفس الرقم القومي، نفس الإيميل، نفس رقم التليفون، أو دمج في عائلة واحدة.

---

## 2. Business Purpose
- تنظيف قاعدة البيانات من السجلات المكررة
- الحفاظ على سلامة البيانات: دمج الحضور، الدرجات، الغيابات، العائلة
- تجنب فقدان البيانات التاريخية أثناء الدمج

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | `members:merge` |
| **Church Admin** | `members:merge` |

---

## 4. User Journey

### 4.1 اكتشاف المكررين
```
1. Members Page → Bulk Actions → "Merge Members"
2. Modal يفتح مع Search: يدخل اسم/إيميل/تليفون/قومي
3. النظام يعرض النتائج المحتملة مع Match Score:
   - نفس الرقم القومي: 100%
   - نفس الإيميل: 90%
   - نفس التليفون: 85%
   - اسم مشابه + نفس تاريخ الميلاد: 70%
4. يختار Source (المدمج) و Target (المتبقي)
5. يختار Strategy: Keep Newest / Keep Most Complete / Manual Field Selection
```

### 4.2 معاينة الدمج (Merge Preview)
```
1. قبل التأكيد → Preview Modal:
   - Source Member: سيتم أرشفته/حذفه
   - Target Member: سيبقى مع البيانات المدمجة
   - Data to Merge:
     * Attendance Records: 45 سجل → Target
     * Grades: 120 درجة → Target
     * Missing Tasks: 3 مهام → Target
     * Family Members: 4 أفراد → Target
     * Classes: 3 فصول → Target
   - Conflicts: لا يوجد / يوجد (يعرض التفاصيل)
2. Confirm → Execute Merge
```

### 4.3 دمج في عائلة واحدة
```
1. Select أعضاء متعددين → "Merge into Family"
2. يختار Family Head (أو Create New Family)
2. جميع الأعضاء المختارين يصبحون أفراد في نفس العائلة
3. Address/Phone Sync مع Head
```

---

## 5. UI Components

| المكون | الملف | المسؤولية |
|----------|-------|------------|
| **MergeMembersModal** | `components/members/MergeMembersModal.tsx` | Search، Results، Preview، Strategy |
| **MergeSearch** | `components/members/MergeSearch.tsx` | Search Input، Filters، Match Scoring |
| **MergePreview** | `components/members/MergePreview.tsx` | Side-by-side Comparison، Conflict Display |
| **MergeStrategySelector** | `components/members/MergeStrategySelector.tsx` | Keep Newest / Most Complete / Manual |

---

## 6. Frontend Implementation

### 6.1 Match Scoring Algorithm
```typescript
// utils/mergeScoring.ts
export function calculateMatchScore(memberA: Member, memberB: Member): MatchScore {
  let score = 0;
  const reasons: string[] = [];
  
  // Exact Matches
  if (memberA.nationalId && memberA.nationalId === memberB.nationalId) {
    score += 100; reasons.push('نفس الرقم القومي');
  }
  if (memberA.email && memberA.email === memberB.email) {
    score += 90; reasons.push('نفس الإيميل');
  }
  if (memberA.mobile && memberA.mobile === memberB.mobile) {
    score += 85; reasons.push('نفس التليفون');
  }
  
  // Fuzzy Matches
  if (similarNames(memberA.fullName, memberB.fullName) > 0.85) {
    score += 30; reasons.push('أسماء متشابهة جداً');
  }
  if (memberA.birthDate && memberA.birthDate === memberB.birthDate) {
    score += 40; reasons.push('نفس تاريخ الميلاد');
  }
  
  return { score: Math.min(score, 100), reasons };
}
```

---

## 7. Backend Implementation

### 7.1 Merge Service
```typescript
// services/members-merge.service.ts
@Injectable()
export class MembersMergeService {
  async mergeMembers(
    sourceId: string,
    targetId: string,
    strategy: MergeStrategy,
    userId: string
  ): Promise<MergeResult> {
    const source = await this.memberRepo.findById(sourceId);
    const target = await this.memberRepo.findById(targetId);
    
    // 1. Validate
    if (sourceId === targetId) throw new BadRequestException('Cannot merge with self');
    if (source.churchId !== target.churchId) throw new BadRequestException('Different churches');
    
    // 2. Strategy: Field Resolution
    const mergedData = this.resolveFields(source, target, strategy);
    
    // 3. Transfer Relations
    await this.transferRelations(sourceId, targetId);
    
    // 4. Update Target with Merged Data
    await this.memberRepo.update(targetId, { ...mergedData, updatedBy: userId });
    
    // 5. Archive/Delete Source
    await this.memberRepo.update(sourceId, { 
      isActive: false, 
      archivedAt: new Date(),
      archivedBy: userId,
      mergedIntoId: targetId,
    });
    
    // 6. Audit Log
    await this.auditLogService.log({
      action: 'MEMBERS_MERGED',
      entityId: targetId,
      userId,
      metadata: { sourceId, targetId, strategy, mergedFields: Object.keys(mergedData) },
    });
    
    return { targetId, mergedFields: Object.keys(mergedData) };
  }
  
  private async transferRelations(sourceId: string, targetId: string) {
    // Attendance Records
    await this.attendanceRepo.updateMany({ where: { memberId: sourceId }, data: { memberId: targetId } });
    // Grades
    await this.gradeRepo.updateMany({ where: { studentId: sourceId }, data: { studentId: targetId } });
    // Missing Tasks
    await this.missingTaskRepo.updateMany({ where: { memberId: sourceId }, data: { memberId: targetId } });
    // Missing Tasks Owned
    await this.missingTaskRepo.updateMany({ where: { ownerId: sourceId }, data: { ownerId: targetId } });
    // Family Members
    await this.familyMemberRepo.updateMany({ where: { memberId: sourceId }, data: { memberId: targetId } });
    // Class Enrollments
    await this.memberClassRepo.updateMany({ where: { memberId: sourceId }, data: { memberId: targetId } });
    // Event Attendees
    await this.eventAttendeeRepo.updateMany({ where: { memberId: sourceId }, data: { memberId: targetId } });
  }
  
  private resolveFields(source: Member, target: Member, strategy: MergeStrategy): Partial<Member> {
    const merged: Partial<Member> = {};
    const fields = ['avatar', 'birthDate', 'gender', 'address', 'mobile', 'telephone', 'email', 
      'educationType', 'educationPlace', 'qualifications', 'workType', 'workPlace',
      'fatherOfConfessionId', 'isDeacon', 'deaconRank', 'ordinationDate', 'donatingBishop',
      'maritalStatus', 'behaviorDegree', 'hasNotes'];
    
    for (const field of fields) {
      const sourceVal = source[field];
      const targetVal = target[field];
      
      if (strategy === 'KEEP_NEWEST') {
        merged[field] = source.createdAt > target.createdAt ? sourceVal : targetVal;
      } else if (strategy === 'KEEP_MOST_COMPLETE') {
        merged[field] = sourceVal && !targetVal ? sourceVal : targetVal;
      } else if (strategy === 'MANUAL') {
        // سيتم التعامل معه في Frontend
      }
    }
    return merged;
  }
}
```

---

## 8. Database Requirements

```prisma
model Member {
  // ... existing
  mergedIntoId    String?   // إذا دُمج في عضو آخر
  mergedInto      Member?   @relation("MemberMerges", fields: [mergedIntoId], references: [id])
  mergedMembers   Member[]  @relation("MemberMerges")
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-MRG-01 | لا يمكن دمج عضو مع نفسه |
| BR-MRG-02 | فقط أعضاء نفس الكنيسة يمكن دمجهم |
| BR-MRG-03 | جميع العلاقات تنقل للـ Target (Attendance، Grades، Missing، Family، Classes، Events) |
| BR-MRG-03 | Source يُؤرشف (Soft Delete) مع رابط `mergedIntoId` |
| BR-MRG-04 | Audit Log يسجل: Source، Target، Strategy، Fields Merged |
| BR-MRG-05 | Conflicts: Strategy تحل التضاربات (Newest / Most Complete / Manual) |

---

## 10. Validation

Zod Schema للـ Merge Request.

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **Source له بيانات، Target لا** | Strategy تحل: Most Complete يختار Source |
| **كلاهما له قيم مختلفة لنفس الحقل** | Strategy: Newest / Most Complete / Manual |
| **Family Members في Source و Target** | يدمجون، Duplicates تُزال |
| **Source هو Family Head** | ينقل Headship للـ Target أو أكبر ابن |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | Modal، Comparison Table، Strategy Selector |
| `zod` | Validation |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **Prisma Studio** | التحقق من Relations بعد الدمج |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Merge Service (Search، Scoring، Transfer Relations، Archive) | 2.5 يوم |
| 2 | Merge Controller (Endpoints، DTOs، Validation) | 0.5 يوم |
| 3 | Frontend: Merge Modal (Search، Results، Preview، Strategy) | 2.5 يوم |
| 4 | Frontend: Preview Modal (Side-by-side، Conflicts، Strategy) | 1.5 يوم |
| 5 | Integration Testing (All Relations، Edge Cases، Conflicts) | 1.5 يوم |
| **المجموع** | | **~8 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Match Scoring، Field Resolution Strategies، Relation Transfer |
| **Integration Tests** | Merge API، All Relations Transferred، Audit Log |
| **E2E Tests** | Search Duplicates → Preview → Merge → Verify Target Has All Data |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Member Merge** | Member CRUD، All Relations (Attendance، Grades، Missing، Family، Classes، Events) |

---

## 17. Completion Criteria

- [ ] Merge Search: Match Scoring (National ID 100%، Email 90%، Phone 85%، Name+DOB 70%)
- [ ] Preview Modal: Side-by-side Comparison، Data to Merge List، Conflicts Display
- [ ] Strategies: Keep Newest / Most Complete / Manual تعمل
- [ ] All Relations Transferred: Attendance، Grades، Missing، Family، Classes، Events
- [ ] Source Archived مع `mergedIntoId`، Target Updated
- [ ] Audit Log كامل
- [ ] Unit Tests ≥ 90% Merge Logic
- [ ] E2E: Find Duplicates → Merge → Verify Target Has All Data

---

## 18. Future Improvements

- [ ] **AI Duplicate Detection** (Auto-scan للـ Suspected Duplicates)
- [ ] **Bulk Merge** (Multiple Sources → One Target)
- [ ] **Merge History** (Timeline للدمجات السابقة)
- [ ] **Undo Merge** (خلال 24 ساعة)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Members > Member Merge*
