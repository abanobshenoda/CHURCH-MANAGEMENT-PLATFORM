# Members Management - إدارة الأعضاء (Controller)

> **الميزة**: Members Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة
> **التعقيد**: الأعلى في النظام - 14-step Add Modal، 16+ فلتر، 7 Bulk Actions، Family Management

---

## 1. Overview
نظام شامل لإدارة أعضاء مدرسة الشمامسة مع ربطهم بالعائلات، فصول، فعاليات، حضور، درجات، وغيابات. الميزة الأكثر تعقيداً في Controller.

---

## 2. Business Purpose
- قاعدة بيانات مركزية لجميع الشمامسة/الطلاب مع بيانات ديموغرافية كاملة
- ربط الأعضاء بالعائلات (أب، أم، أبناء) مع Auto-fill للبيانات المشتركة
- دعم جميع العمليات: إضافة فردية/جماعية، تصدير متعدد الصيغ، دمج مكررين
- أساس لجميع الميزات الأخرى: حضور، درجات، غيابات، فصول، تقارير

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | `members:*` (جميع الصلاحيات) |
| **Church Admin** | `members:*` |
| **Teacher** | `members:view` (فصله فقط)، `members:view_grades` (فصله)، `attendance:mark` (فصله) |
| **Deacon** | `members:view` (ذاته)، `members:edit` (بروفايل ذاته) |
| **Student** | `members:view` (ذاته)، `attendance:view` (ذاته)، `grades:view` (ذاته) |
| **Parent** | `members:view` (أبناؤه)، `attendance:view` (أبناؤه)، `grades:view` (أبناؤه) |

---

## 4. User Journey

### 4.1 إضافة عضو جديد (14-مرحلة Timeline Modal)
```
1. Members Page → "Add Member" → يفتح Modal مع Stepper (14 خطوة)
2. Step 1: Image Upload (دائري، Default للذكر/أنثى، Drag & Drop)
3. Step 2: الأسماء الأربعة (First، Second، Third، Fourth) - حقول نصية
4. Step 3: National ID
   - Checkbox "له رقم قومي" → نعم: حقل رقم قومي (Validation مصري)
   - Auto-extract: Birthdate، Gender، Governorate → يعطل الحقول المقابلة
   - لا: إدخال يدوي لـ Birthdate، Gender
5. Step 4: Address (Tabs: Form / Map)
   - Form: Street، Distinctive Features، City (Auto من ID أو أساف افتراضي)
   - Area (Select من أعضاء موجودين)، Property No، Floor، Apartment
   - Map: Google Maps Pin → يعكس على الحقول
6. Step 5: Contact
   - Mobile (11 رقم Validation)، Telephone، Email
7. Step 6: Classes (Multi-select مع بحث)
8. Step 7: Education
   - Type (Select من أعضاء)، Qualifications، Place، Year of Study (+ زر إضافة سنة)
9. Step 8: Work
   - Type، Place
10. Step 9: Father of Confession + Deacon Status
    - Father of Confession (Select + Add Button)
    - Deacon? Yes → Rank، Ordination Date، Donating Bishop
11. Step 10: Marital Status (Single، Married، Widow، Addresser)
12. Step 11: Behavior Degree (Number، Default 10)
13. Step 12: Add to Family
    - يختار دور العضو الحالي: Father / Mother / Son / Daughter
    - إذا Father → يقترح إضافة الأبناء تلقائياً (نفس الاسم الثاني/الثالث/الرابع)
14. Step 13: Family Members Auto-add
    - الأبناء يُضافون مع نفس العنوان، التليفون، العائلة
    - يمكن إضافة المزيد عبر Modal آخر
15. Save → Toast Success → يظهر في Table فوراً
```

### 4.2 تصفية وبحث الأعضاء (16+ فلتر)
```
1. Members Page → Filter Panel (Collapsible Sidebar أو Top Bar)
2. يطبق فلاتر متعددة gleichzeitig:
   - Classes: In Classes / Not in Classes (مع Text Field لكل)
   - Address: City، Area، Street، Property No
   - Gender: Male / Female
   - Has Image: Yes / No
   - Events: Select Events، Didn't Attend Since (Days/Date)
   - Missing Students: Has Missing Tasks
   - Birthdate/Age: Date Range أو Years Range
   - Created/Updated At: Date Ranges
   - Marital Status: Single / Married / Widow / Addresser
   - Phone: Has/Not، Search by Phone
   - Education/Work: Type، Place، Qualifications، Year، Work، Work Place
   - Deacon: Yes / No
   - Has Notes: Yes / No
   - Old Mass/Portion Absence: Number Field
   - Incomplete Data: Select
3. Table يحدث فوراً (Live Filter)
4. يمكن حفظ Filter Preset للاستخدام المتكرر
```

### 4.3 Bulk Actions (بدون تحديد = على الجميع)
```
1. لا يحدد أي عضو → Action Header يظهر إجراءات "على الجميع"
2. Add to Classes: Modal مع عدد (All)، Multi-select Classes، Search
3. Delete from Classes: نفس المنطق
4. Members Map: Google Maps مع Markers لكل عضو، قائمة جانبية
5. Add Missing Student: Modal مفصل (Owner، Members، Method، Time، Reason، Status، Repeat، Actions)
6. Edit Data: Modal مع Multi-field Selection (يختار الحقول، يضيف قيم، Update/Cancel)
7. Delete: Warning Modal مع عدد، Confirm/Cancel
8. Merge Members: Search للعضو المكرر، Merge by Email/National ID/Phone أو Family
9. Show Current Grades: Result Modal مع Term Selection، Table مع Export
```

### 4.4 إدارة العائلات
```
1. عضو جديد يختار "Father" في Step 12
2. النظام: "هل تريد إضافة الأبناء تلقائياً؟" → Yes
3. يُفتح Modal: يدخل أسماء الأبناء (يستخدم الاسم الثاني/الثالث/الرابع للأب)
4. كل ابن: نفس العنوان، نفس التليفون، دور = Son/Daughter
5. حفظ → جميع أفراد العائلة مرتبطون، Family View يعرض الشجرة
```

---

## 5. UI Components

| المكون | الملف | الملاحظات |
|----------|-------|-----------|
| **MembersPage** | `pages/members/MembersPage.tsx` | Container: Toolbar، Filters، Table، Pagination |
| **MemberTable** | `components/members/MemberTable.tsx` | DataTable مع Selection، Actions Column، Virtualization |
| **MemberFilters** | `components/members/MemberFilters.tsx` | 16+ فلتر، Collapsible، Presets، Live Update |
| **AddMemberModal** | `components/members/AddMemberModal.tsx` | **14-Step Stepper**، كل Step = Component منفصل |
| **MemberFormSteps/** | `components/members/steps/` | 14 مكون فرعي لكل خطوة |
| **MemberDetailsModal** | `components/members/MemberDetailsModal.tsx` | View/Edit، Tabs: Info، Family، Attendance، Grades، Missing |
| **FamilyManager** | `components/members/FamilyManager.tsx` | Tree View، Add/Remove، Auto-fill |
| **BulkActionsBar** | `components/members/BulkActionsBar.tsx` | يظهر عند Selection أو "All" |
| **ExportModal** | `components/members/ExportModal.tsx` | 8 Formats، Columns، Name Format، Family Option |
| **MergeMembersModal** | `components/members/MergeMembersModal.tsx` | Search، Preview، Confirm |
| **MemberMap** | `components/members/MemberMap.tsx` | Google Maps، Markers، Sidebar List |
| **MissingStudentQuickAdd** | `components/members/MissingStudentQuickAdd.tsx` | من Bulk Actions |
| **GradeViewModal** | `components/members/GradeViewModal.tsx` | Term Selection، Results Table، Export |

---

## 6. Frontend Implementation

### 6.1 Pages & Routes
```
/members                    → MembersPage (List + Filters)
/members/add                → AddMemberModal (في Route منفصلة أو Modal)
/members/:id                → MemberDetailsModal
/members/import             → Import Page (Excel/CSV)
/members/export             → Export Modal
/members/merge              → Merge Page
/members/map                → Map Page
/members/:id/grades         → GradeViewModal
```

### 6.2 State Management
```typescript
// stores/membersStore.ts (Zustand أو Redux Toolkit)
interface MembersState {
  // List
  members: Member[];
  filters: MemberFilters;
  pagination: PaginationState;
  selection: string[]; // Selected IDs
  
  // Modals
  addMemberModal: { open: boolean; step: number; data: Partial<Member> };
  detailsModal: { open: boolean; memberId: string; tab: string };
  exportModal: { open: boolean; options: ExportOptions };
  bulkActionModal: { open: boolean; action: BulkActionType; data: any };
  
  // Actions
  setFilters: (filters: MemberFilters) => void;
  fetchMembers: () => Promise<void>;
  addMember: (data: MemberCreateDto) => Promise<void>;
  updateMember: (id: string, data: MemberUpdateDto) => Promise<void>;
  deleteMembers: (ids: string[]) => Promise<void>;
  bulkAction: (action: BulkActionType, data: any) => Promise<void>;
  exportMembers: (options: ExportOptions) => Promise<Blob>;
}
```

### 6.3 API Integration (TanStack Query)
```typescript
// api/members.ts
export const membersApi = {
  list: (params: MemberListParams) => api.get('/members', { params }),
  get: (id: string) => api.get(`/members/${id}`),
  create: (data: MemberCreateDto) => api.post('/members', data),
  update: (id: string, data: MemberUpdateDto) => api.patch(`/members/${id}`, data),
  delete: (ids: string[]) => api.delete('/members/bulk', { data: { ids } }),
  bulkAction: (action: string, data: any) => api.post('/members/bulk-action', { action, ...data }),
  export: (options: ExportOptions) => api.get('/members/export', { params: options, responseType: 'blob' }),
  import: (file: File) => api.post('/members/import', file, { headers: { 'Content-Type': 'multipart/form-data' } }),
  merge: (sourceId: string, targetId: string, strategy: MergeStrategy) => api.post('/members/merge', { sourceId, targetId, strategy }),
  getGrades: (id: string, termId?: string) => api.get(`/members/${id}/grades`, { params: { termId } }),
  getFamily: (id: string) => api.get(`/members/${id}/family`),
};
```

---

## 7. Backend Implementation (NestJS)

### 7.1 Module Structure
```
members/
├── members.module.ts
├── controllers/
│   ├── members.controller.ts           # CRUD، Bulk، Export، Import، Merge، Grades، Family
│   └── members-public.controller.ts    # للـ Public API إن وجد
├── services/
│   ├── members.service.ts              # Core CRUD Logic
│   ├── members-family.service.ts       # Family Logic (Auto-add، Tree)
│   ├── members-export.service.ts       # 8 Export Formats Generation
│   ├── members-import.service.ts       # Excel Import + Validation
│   ├── members-merge.service.ts        # Merge Logic (Deduplication)
│   ├── national-id.service.ts          # Egyptian National ID Validation + Extraction
│   └── members-bulk.service.ts         # Bulk Actions (Add to Classes، etc.)
├── dto/
│   ├── create-member.dto.ts            # 14-step Data Structure
│   ├── update-member.dto.ts
│   ├── member-filters.dto.ts           # 16+ Filter Fields
│   ├── export-options.dto.ts
│   ├── import-template.dto.ts
│   ├── bulk-action.dto.ts
│   ├── merge-members.dto.ts
│   └── family-member.dto.ts
├── validators/
│   ├── national-id.validator.ts        # Egyptian National ID Algorithm
│   ├── member-create.validator.ts      # Cross-field Validation
│   └── family.validator.ts             # Family Constraints
├── guards/
│   └── member-permissions.guard.ts     # Class-scoped، Family-scoped
└── members.module.ts
```

### 7.2 Key Endpoints
| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/members` | List مع Filters، Pagination، Sorting |
| GET | `/members/:id` | Details مع Relations (Family، Classes، Attendance، Grades، Missing) |
| POST | `/members` | Create (14-step Data) |
| PATCH | `/members/:id` | Update (Partial) |
| DELETE | `/members/bulk` | Bulk Delete |
| POST | `/members/bulk-action` | Add to Classes، Delete from Classes، Add Missing، Edit، Merge |
| GET | `/members/export` | Export (8 Formats) |
| POST | `/members/import` | Import Excel/CSV مع Validation |
| POST | `/members/merge` | Merge Two Members |
| GET | `/members/:id/grades` | Grades مع Term Filter |
| GET | `/members/:id/family` | Family Tree |

### 7.3 National ID Service (Egyptian)
```typescript
// services/national-id.service.ts
export class NationalIdService {
  // Validation: 14 ديجيت، Check Digit، تاريخ صحيح، محافظة صحيحة
  validate(nationalId: string): NationalIdValidationResult;
  
  // Extraction: Birthdate، Gender، Governorate، Age
  extract(nationalId: string): ExtractedNationalIdData;
  
  // Governorates Mapping
  private readonly GOVERNORATES = {
    '01': 'Cairo', '02': 'Alexandria', '03': 'Port Said', '04': 'Suez',
    '11': 'Damietta', '12': 'Dakahlia', '13': 'Sharqia', '14': 'Qalyubia',
    '15': 'Kafr El Sheikh', '16': 'Gharbia', '17': 'Monufia', '18': 'Beheira',
    '19': 'Ismailia', '21': 'Giza', '22': 'Beni Suef', '23': 'Fayoum',
    '24': 'Minya', '25': 'Asyut', '26': 'Sohag', '27': 'Qena',
    '28': 'Aswan', '29': 'Luxor', '31': 'Red Sea', '32': 'New Valley',
    '33': 'Matrouh', '34': 'North Sinai', '35': 'South Sinai',
    '88': 'Foreign' // للمصريين بالخارج
  };
}
```

---

## 8. Database Requirements (Prisma Models)

```prisma
model Member {
  id              String    @id @default(cuid())
  churchId        String
  church          Church    @relation(fields: [churchId], references: [id])
  
  // الأسماء الأربعة
  firstName       String
  secondName      String
  thirdName       String
  fourthName      String
  
  // National ID
  nationalId      String?   @unique // مشفر في DB
  nationalIdHash  String?   // للبحث/الدمج
  hasNationalId   Boolean   @default(false)
  
  // Demographics
  birthDate       DateTime?
  gender          Gender    // MALE، FEMALE
  governorate     String?
  city            String?
  area            String?
  street          String?
  propertyNumber  String?
  floorNumber     String?
  apartmentNumber String?
  distinctiveFeatures String?
  
  // Location (Map)
  latitude        Float?
  longitude       Float?
  
  // Contact
  mobile          String?   @unique // 11 digits
  telephone       String?
  email           String?   @unique
  
  // Media
  avatar          String?   // URL
  hasImage        Boolean   @default(false)
  
  // Education
  educationType   String?
  educationPlace  String?
  qualifications  String?
  educationYears  Json?     // Array of years
  
  // Work
  workType        String?
  workPlace       String?
  
  // Church Specific
  fatherOfConfessionId String?
  fatherOfConfession   Member? @relation("FatherOfConfession", fields: [fatherOfConfessionId], references: [id])
  isDeacon        Boolean   @default(false)
  deaconRank      String?
  ordinationDate  DateTime?
  donatingBishop  String?
  
  // Status
  maritalStatus   MaritalStatus // SINGLE، MARRIED، WIDOW، ADDRESSER
  behaviorDegree  Int         @default(10)
  isActive        Boolean     @default(true)
  incompleteData  Boolean     @default(false)
  
  // Relations
  classes         MemberClass[]
  familyMembers   FamilyMember[] @relation("FamilyMember")
  familyHead      Family?       @relation("FamilyHead", fields: [familyId], references: [id])
  familyId        String?
  familyRole      FamilyRole?   // FATHER، MOTHER، SON، DAUGHTER
  
  // Attendance, Grades, Missing, etc.
  attendanceRecords AttendanceRecord[]
  grades          Grade[]
  missingTasks    MissingTask[] @relation("MissingTaskMember")
  missingOwned    MissingTask[] @relation("MissingTaskOwner")
  
  // Audit
  createdAt       DateTime    @default(now())
  updatedAt       DateTime    @updatedAt
  createdBy       String?
  updatedBy       String?
  
  @@index([churchId, isActive])
  @@index([churchId, nationalIdHash])
  @@index([churchId, mobile])
  @@index([churchId, email])
  @@index([familyId])
  @@index([firstName, secondName, thirdName, fourthName])
}

model Family {
  id          String   @id @default(cuid())
  churchId    String
  church      Church   @relation(fields: [churchId], references: [id])
  headId      String   @unique // Father أو Mother
  head        Member   @relation("FamilyHead", fields: [headId], references: [id])
  members     FamilyMember[]
  address     String?  // مشترك
  telephone   String?  // مشترك
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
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

enum Gender {
  MALE
  FEMALE
}

enum MaritalStatus {
  SINGLE
  MARRIED
  WIDOW
  ADDRESSER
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
| BR-MEM-01 | National ID صحيح → Auto-extract Birthdate، Gender، Governorate، يعطل الحقول |
| BR-MEM-02 | National ID Validation: خوارزمية مصرية (Check Digit، Date، Governorate) |
| BR-MEM-03 | Four Names مطلوبة للأقباط |
| BR-MEM-04 | Family Auto-add: Father → الأبناء بأسماء الوالد (2nd/3rd/4th) + نفس العنوان/تليفون |
| BR-MEM-05 | Family Constraints: أب واحد، أم واحدة، أبناء متعددون، لا دور مكرر |
| BR-MEM-06 | Merge Criteria: نفس National ID أو Email أو Phone |
| BR-MEM-07 | Deacon = Yes → حقول إلزامية: Rank، Ordination Date، Donating Bishop |
| BR-MEM-08 | Behavior Degree: Default 10، Range 0-100 |
| BR-MEM-09 | Education Years: من Pre-K إلى University، قابل للإضافة |
| BR-MEM-10 | Incomplete Data Flag: لا صورة، لا موبايل، لا إيميل، لا عنوان، لا فصل |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/members.ts
export const nationalIdSchema = z.string()
  .length(14, 'الرقم القومي 14 رقم')
  .regex(/^\d{14}$/, 'أرقام فقط')
  .refine(validateEgyptianNationalId, 'رقم قومي غير صحيح');

export const memberCreateSchema = z.object({
  // Step 1: Image
  avatar: z.instanceof(File).optional(),
  
  // Step 2: Names
  firstName: z.string().min(1, 'مطلوب'),
  secondName: z.string().min(1, 'مطلوب'),
  thirdName: z.string().min(1, 'مطلوب'),
  fourthName: z.string().min(1, 'مطلوب'),
  
  // Step 3: National ID
  hasNationalId: z.boolean(),
  nationalId: z.string().optional(),
  birthDate: z.date().optional(),
  gender: z.enum(['MALE', 'FEMALE']).optional(),
  
  // Step 4: Address
  city: z.string().min(1, 'مطلوب'),
  area: z.string().optional(),
  street: z.string().optional(),
  propertyNumber: z.string().optional(),
  floorNumber: z.string().optional(),
  apartmentNumber: z.string().optional(),
  distinctiveFeatures: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  
  // Step 5: Contact
  mobile: z.string().regex(/^01\d{9}$/, 'موبايل مصري 11 رقم').optional(),
  telephone: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
  
  // Step 6: Classes
  classIds: z.array(z.string()).default([]),
  
  // Step 7: Education
  educationType: z.string().optional(),
  educationPlace: z.string().optional(),
  qualifications: z.string().optional(),
  educationYears: z.array(z.string()).default([]),
  
  // Step 8: Work
  workType: z.string().optional(),
  workPlace: z.string().optional(),
  
  // Step 9: Father of Confession + Deacon
  fatherOfConfessionId: z.string().optional(),
  isDeacon: z.boolean().default(false),
  deaconRank: z.string().optional(),
  ordinationDate: z.date().optional(),
  donatingBishop: z.string().optional(),
  
  // Step 10: Marital Status
  maritalStatus: z.enum(['SINGLE', 'MARRIED', 'WIDOW', 'ADDRESSER']),
  
  // Step 11: Behavior
  behaviorDegree: z.number().int().min(0).max(100).default(10),
  
  // Step 12-14: Family
  familyRole: z.enum(['FATHER', 'MOTHER', 'SON', 'DAUGHTER']).optional(),
  autoAddChildren: z.boolean().default(false),
  childrenNames: z.array(z.object({
    firstName: z.string(),
    secondName: z.string(),
    thirdName: z.string(),
    fourthName: z.string(),
    gender: z.enum(['MALE', 'FEMALE']),
  })).optional(),
}).superRefine((data, ctx) => {
  // Cross-field validation
  if (data.hasNationalId && !data.nationalId) {
    ctx.addIssue({ code: 'custom', message: 'الرقم القومي مطلوب', path: ['nationalId'] });
  }
  if (data.isDeacon && (!data.deaconRank || !data.ordinationDate || !data.donatingBishop)) {
    ctx.addIssue({ code: 'custom', message: 'حقول الشماس مطلوبة', path: ['deaconRank'] });
  }
});

export type MemberCreateInput = z.infer<typeof memberCreateSchema>;
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **National ID مكرر** | Merge Modal يظهر، يقترح دمج أو رفض |
| **Mobile/Email مكرر** | نفس منطق Merge |
| **حذف عضو له عائلة** | ينقل Headship لأكبر ابن، أو ي الأرشفة |
| **عضو في فصول متعددة سنوات مختلفة** | مسموح (تاريخي)، فصل واحد للسنة الحالية |
| **تغيير Family Role** | يعيد حساب Headship، Address/Phone Sync |
| **Import Excel مع بيانات ناقصة** | Row-level Validation، Error Report، Skip/Abort Options |
| **Export أعداد كبيرة** | Streaming Response، Chunked Processing |
| **Bulk Edit على آلاف الأعضاء** | Background Job (BullMQ)، Progress Tracking |
| **Member بدون فصل** | يظهر في "Not in Any Class" Filter |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | DataTable، Modal، FormField، Select، DatePicker، FileUpload، Avatar، Badge، Button، Toast |
| `@church/liturgical-theming` | Seasonal Theming للمكونات |
| `@tanstack/react-query` | Server State، Mutations، Invalidation |
| `react-hook-form` + `@hookform/resolvers/zod` | Form Management |
| `zod` | Validation |
| `date-fns` | Date Formatting |
| `xlsx` (SheetJS) | Excel Import/Export |
| `@zxing/library` | QR Scanning (للـ Member Card) |
| `qrcode` | QR Generation (للـ Export) |
| `google-maps` أو `leaflet` | Member Map |
| `clsx` + `tailwind-merge` | Dynamic Classes |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **React Hook Form DevTools** | Debug Forms |
| **TanStack Query DevTools** | Cache Inspection |
| **Prisma Studio** | Database Visualization |
| **Postman** | API Testing |
| **Storybook** | Component Development |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Prisma Models (Member، Family، FamilyMember) + Migration | 1 يوم |
| 2 | National ID Service (Validation + Extraction) | 1.5 يوم |
| 3 | Members Service (CRUD، Filters، Pagination) | 2 يوم |
| 4 | Family Service (Auto-add، Tree، Constraints) | 1.5 يوم |
| 5 | Export Service (8 Formats) | 2 يوم |
| 6 | Import Service (Excel + Validation + Rollback) | 2 يوم |
| 7 | Merge Service (Deduplication Logic) | 1.5 يوم |
| 8 | Bulk Actions Service (7 Actions) | 2 يوم |
| 9 | Members Controller (Endpoints، Guards، DTOs) | 1.5 يوم |
| 10 | Frontend: Members Page (Table، Filters، Toolbar) | 2 يوم |
| 11 | Frontend: Add Member Modal (14-Step Stepper) | 4 يوم |
| 12 | Frontend: Member Details Modal (Tabs) | 1.5 يوم |
| 13 | Frontend: Family Manager (Tree، Auto-add) | 1.5 يوم |
| 14 | Frontend: Bulk Actions، Export، Import، Merge Modals | 2 يوم |
| 15 | Frontend: Member Map (Google Maps/Leaflet) | 1 يوم |
| 16 | Integration Testing (All Flows) | 2 يوم |
| 17 | Performance Testing (Large Datasets، Virtualization) | 1 يوم |
| **المجموع** | | **~29 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | National ID Service (Valid/Invalid، Extraction)، Family Logic (Auto-add، Constraints) |
| **Integration Tests** | CRUD، Filters، Bulk Actions، Export/Import، Merge |
| **E2E Tests** | Add Member Full Flow (14 Steps)، Bulk Edit، Family Creation، Merge |
| **Edge Cases** | Duplicate National ID، Invalid Data Import، Large Dataset Export |
| **Performance** | 10k Members: List Load، Filter، Search، Virtualization |
| **Accessibility** | Modal Navigation، Form Labels، Color Contrast |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Members** | Authentication، UI Components، Liturgical Theming، Utilities (National ID، Date) |
| **Classes** | Members (للطلاب) |
| **Events** | Members، Classes |
| **Attendance** | Members، Events، Classes |
| **Exams/Grades** | Members، Classes، Academic Periods |
| **Missing Students** | Members، Users، Classes، Events |
| **Reports** | Members (Data Source) |

---

## 17. Completion Criteria

- [ ] Prisma Models تعمل، Migration نظيفة
- [ ] National ID Validation يعمل: Valid/Invalid، Extraction صحيح
- [ ] Add Member 14-Step Modal: جميع الخطوات، Validation، Auto-save Draft
- [ ] Family Auto-add: Father → الأبناء بأسماء صحيحة، نفس العنوان/تليفون
- [ ] 16+ Filter: يعمل Live، Multi-select، Presets
- [ ] Bulk Actions (7): تعمل على Selection و "All"
- [ ] Export 8 Formats: Excel، Titles، Names، Names Directory، QRs، QR Card، Images، Files
- [ ] Import Excel: Template، Validation، Error Report، Rollback
- [ ] Merge Members: بالـ ID/Email/Phone، Family Merge
- [ ] Member Details Modal: Info، Family، Attendance، Grades، Missing Tabs
- [ ] Member Map: Markers، Sidebar، Search
- [ ] Unit Tests ≥ 90% Services، Integration Tests All Endpoints
- [ ] E2E Tests: Critical Flows (Add، Bulk، Family، Merge)

---

## 18. Future Improvements

- [ ] **Face Recognition** للصور (Auto-tag في Events)
- [ ] **Smart Duplicate Detection** (ML-based: parecido أسماء، عناوين، تواريخ)
- [ ] **Member Portal** (Self-service: تحديث بيانات، عرض حضور، درجات)
- [ ] **Mobile App** للـ Members (Offline Sync)
- [ ] **Family Tree Visualization** (Interactive D3.js)
- [ ] **Communication Hub** (SMS، WhatsApp، Email، Push من Member Profile)
- [ ] **Document Management** (شهادات، صور، مستندات مرفقة بالعضو)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Members*
