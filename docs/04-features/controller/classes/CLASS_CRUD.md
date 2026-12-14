# Class CRUD - عمليات إنشاء/قراءة/تحديث/حذف الفصول

> **الميزة الفرعية**: Class CRUD
> **الميزة الرئيسية**: Classes Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
العمليات الأساسية لإدارة الفصول: إنشاء، قراءة، تحديث، حذف مع تعيين المعلمين/المسؤولين.

---

## 2. Business Purpose
- إدارة الفصول الدراسية وتعيين الكادر التعليمي
- ربط الطلاب بالفصول الصحيحة
- أساس لنظام الحضور والامتحانات

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | `classes:*` |
| **Church Admin** | `classes:*` |
| **Teacher** | `classes:view` (فصوله)، `classes:communicate` (فصوله) |

---

## 4. User Journey

### 4.1 إنشاء فصل جديد
```
1. Classes Page → "Add Class" → Modal:
   - Image Upload (مع Default Image)
   - Name (Required)
   - Description (Optional)
   - Select Users: Owners، Controllers، Teachers (Multi-select)
2. Save → يظهر في Table مع Student Count = 0
```

### 4.2 تعديل فصل
```
1. Click Edit على Row → Modal Pre-filled
2. يغير Name/Description/Users → Save
3. Audit Log
```

### 4.3 نقل طلاب (Transfer Students)
```
1. "Transfer Members" Button → Modal:
   - Transfer From: Select Class أو "Not in Any Class"
   - Transfer To: Select Target Class
   - Preview: عدد الطلاب المنقولين
2. Execute → Audit Log
```

---

## 5. UI Components

| المكون | الملف |
|----------|-------|
| **ClassForm** | `components/classes/ClassForm.tsx` |
| **ClassTable** | `components/classes/ClassTable.tsx` |
| **TransferModal** | `components/classes/TransferModal.tsx` |

---

## 6. Backend Implementation

```typescript
// services/classes.service.ts
@Injectable()
export class ClassesService {
  async create(data: ClassCreateDto, userId: string): Promise<Class> {
    return this.classRepo.create({ ...data, churchId: getChurchId(), createdBy: userId });
  }
  
  async transferStudents(fromClassId: string | null, toClassId: string, userId: string): Promise<TransferResult> {
    const students = fromClassId 
      ? await this.memberClassRepo.findByClass(fromClassId)
      : await this.memberRepo.findNotInAnyClass();
    
    await this.memberClassRepo.deleteMany({ classId: fromClassId });
    await this.memberClassRepo.createMany(students.map(s => ({ memberId: s.id, classId: toClassId })));
    
    return { transferred: students.length };
  }
}
```

---

## 7. Database Requirements

```prisma
model Class {
  id          String   @id @default(cuid())
  churchId    String
  church      Church   @relation(fields: [churchId], references: [id])
  
  name        String
  description String?  @db.Text
  imageUrl    String?
  
  members     MemberClass[]
  teachers    ClassUser[]  // Role = TEACHER
  owners      ClassUser[]  // Role = OWNER
  controllers ClassUser[]  // Role = CONTROLLER
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  @@index([churchId])
}

model ClassUser {
  id        String   @id @default(cuid())
  classId   String
  class     Class    @relation(fields: [classId], references: [id], onDelete: Cascade)
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  role      ClassUserRole // OWNER، CONTROLLER، TEACHER
  
  @@unique([classId, userId, role])
}
```

---

## 8. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-CLS-01 | فصل واحد يمكن أن يكون له عدة Teachers/Owners/Controllers |
| BR-CLS-02 | Student Transfer: يزيل من Source، يضيف لـ Target، Audit Log |
| BR-CLS-03 | لا حذف لفصل فيه طلاب (Archive فقط) |

---

## 9-18. (مختصر للاختصار - نفس هيكل الملفات السابقة)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Classes > Class CRUD*
