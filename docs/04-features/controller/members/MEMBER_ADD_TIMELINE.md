# Member Add Timeline Modal - إضافة عضو بمراحل (14 خطوة)

> **الميزة الفرعية**: Member Add Timeline Modal
> **الميزة الرئيسية**: Members Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical
> **التعقيد**: الأعلى في النظام

---

## 1. Overview
Modal إضافة عضو جديد مقسم لـ **14 مرحلة (Steps)** في Stepper متتابع، كل مرحلة تجمع مجموعة منطقية من الحقول مع Validation فوري، Auto-save Draft، وإمكانية التنقل للخلف/الأمام.

---

## 2. Business Purpose
- تبسيط عملية معقدة (50+ حقل) بتقسيمها لمراحل منطقية
- تقليل الأخطاء عبر Validation فوري لكل مرحلة
- تحسين تجربة المستخدم: Progress Indicator، Auto-save، يمكن الإكمال لاحقاً

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **Controller** | `members:create` (وصول كامل للـ 14 خطوة) |
| **Church Admin** | جميع الصلاحيات |

---

## 4. User Journey (الـ 14 خطوة بالتفصيل)

### Step 1: الصورة الشخصية
- **UI**: Circular Dropzone مع Preview، Default Avatar (Male/Female)
- **Validation**: Image Type (JPG/PNG/WebP)، Max 5MB، Aspect Ratio 1:1
- **Auto**: Crop to Square، Generate Thumbnails (50x50, 150x150, 300x300)

### Step 2: الأسماء الأربعة
- **Fields**: First Name، Second Name، Third Name، Fourth Name (جميعها Required)
- **Validation**: Arabic/English فقط، Min 2 chars، Max 50 chars
- **Live Preview**: Full Name يظهر أعلاه

### Step 3: الرقم القومي (National ID)
- **Checkbox**: "له رقم قومي؟"
- **إذا Yes**: 
  - National ID Field (14 ديجيت، Egyptian Validation)
  - **Auto-extract**: Birthdate، Gender، Governorate → يعطل الحقول المقابلة
  - **Visual**: الحقول المعطلة تظهر مع أيقونة 🔒 و Tooltip "مستخرج من الرقم القومي"
- **إذا No**: Birthdate Picker، Gender Select (مفعلة)

### Step 4: العنوان (Tabs: Form / Map)
- **Tab Form**:
  - Street، Distinctive Features، City (Auto من National ID أو Default: أسيوط)
  - Area (Select من Areas موجودة في الأعضاء)، Property No، Floor، Apartment
- **Tab Map**: Google Maps → Click يضع Pin → يعكس على الحقول
- **Validation**: City Required، Area Required إذا مدينة لها Areas

### Step 5: الاتصال
- **Mobile**: 11 ديجيت (01XXXXXXXXX)، Egyptian Validation، Unique
- **Telephone**: Optional، Landline Format
- **Email**: Email Validation، Unique

### Step 6: الفصول (Classes)
- **Multi-select مع Search**: يعرض Class Name، Teacher، Students Count
- **Validation**: يمكن اختيار فصول متعددة، Max 10 فصول

### Step 7: التعليم
- **Fields**: Education Type (Select من قيم موجودة)، Qualifications، Place، Year of Study
- **Year of Study**: Select (Pre-K إلى Postgraduate) + "Add Custom Year" Button
- **Multiple Entries**: يمكن إضافة عدة صفوف تعليم

### Step 8: العمل
- **Fields**: Work Type (Select)، Work Place (Text)
- **Optional**: يمكن تركهما فارغين

### Step 9: أب الاعتراف + الشموسية
- **Father of Confession**: Select (من أعضاء/كهنة) + "Add New" Button
- **Deacon Checkbox**: إذا Yes → يظهر:
  - Rank (Select: قارئ، شماس، أرخن، قس، راهب، أسقف)
  - Ordination Date (Date Picker)
  - Donating Bishop (Select)

### Step 10: الحالة الاجتماعية
- **Select**: Single / Married / Widow / Addresser (مخطوب)
- **Validation**: إذا Married → Spouse Name Required (Future)

### Step 11: درجة السلوك
- **Number Input**: 0-100، Default: 10
- **Visual**: Slider مع Color Coding (Red < 50، Yellow 50-70، Green > 70)

### Step 12: إضافة للعائلة (Family Role)
- **Radio**: دور العضو الحالي: Father / Mother / Son / Daughter
- **إذا Father/Mother**: يظهر Section "إضافة الأبناء تلقائياً"
- **إذا Son/Daughter**: يختار Family موجودة أو Creates New

### Step 13: إضافة الأبناء تلقائياً (Auto-add Children)
- **يظهر فقط إذا Role = Father/Mother**
- **Logic**: يستخدم الأسماء (Second, Third, Fourth) للأبناء
- **Fields لكل ابن**: Gender، Birthdate (Optional)
- **Auto-fill**: نفس العنوان، نفس التليفون، نفس العائلة
- **يمكن إضافة/حذف أبناء** قبل الحفظ

### Step 14: مراجعة وحفظ (Review & Save)
- **Summary View**: جميع البيانات في Cards قابلة للطي
- **Edit Button**: لكل Section يرجع للخطوة المقابلة
- **Actions**: 
  - "Save Draft" → يحفظ كـ Draft (يمكن إكمال لاحقاً)
  - "Save & Continue" → يحفظ وينتقل لـ Member Details
  - "Cancel" → Confirmation إذا فيه Unsaved Changes

---

## 5. UI Components

| المكون | الملف | المسؤولية |
|----------|-------|------------|
| **AddMemberModal** | `components/members/AddMemberModal.tsx` | Container: Stepper، Navigation، Progress |
| **Stepper** | `components/members/steps/Stepper.tsx` | 14 Steps مع Progress، Navigation، Validation State |
| **Step1_Avatar** | `components/members/steps/Step1_Avatar.tsx` | Image Upload، Crop، Preview |
| **Step2_Names** | `components/members/steps/Step2_Names.tsx` | 4 Name Fields مع Live Preview |
| **Step3_NationalID** | `components/members/steps/Step3_NationalID.tsx` | Checkbox، ID Field، Auto-extract Display |
| **Step4_Address** | `components/members/steps/Step4_Address.tsx` | Tabs: Form/Map، Google Maps Integration |
| **Step5_Contact** | `components/members/steps/Step5_Contact.tsx` | Mobile، Telephone، Email Validation |
| **Step6_Classes** | `components/members/steps/Step6_Classes.tsx` | Multi-select مع Search، Chips Display |
| **Step7_Education** | `components/members/steps/Step7_Education.tsx` | Dynamic Rows، Add/Remove Education |
| **Step8_Work** | `components/members/steps/Step8_Work.tsx` | Simple Fields |
| **Step9_FatherDeacon** | `components/members/steps/Step9_FatherDeacon.tsx` | Father Select، Deacon Conditional Fields |
| **Step10_Marital** | `components/members/steps/Step10_Marital.tsx` | Select مع Conditional Spouse Field |
| **Step11_Behavior** | `components/members/steps/Step11_Behavior.tsx` | Slider، Color Coding |
| **Step12_FamilyRole** | `components/members/steps/Step12_FamilyRole.tsx` | Radio، Conditional Auto-add Section |
| **Step13_AutoChildren** | `components/members/steps/Step13_AutoChildren.tsx` | Dynamic Children List، Auto-fill Preview |
| **Step14_Review** | `components/members/steps/Step14_Review.tsx` | Collapsible Summary، Edit Buttons، Save Actions |

---

## 6. Frontend Implementation

### 6.1 State Management (Zustand/Redux)
```typescript
// stores/addMemberStore.ts
interface AddMemberState {
  currentStep: number; // 1-14
  formData: Partial<MemberCreateDto>;
  stepValidation: Record<number, boolean>;
  draftSaved: boolean;
  
  // Navigation
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  
  // Validation
  validateStep: (step: number) => boolean;
  validateAll: () => boolean;
  
  // Draft
  saveDraft: () => void;
  loadDraft: () => void;
  clearDraft: () => void;
  
  // Submit
  submit: () => Promise<void>;
}
```

### 6.2 Step Validation Logic
```typescript
// hooks/useStepValidation.ts
export function useStepValidation(step: number, data: Partial<MemberCreateDto>) {
  const validations: Record<number, (data: any) => ValidationResult> = {
    1: (d) => d.avatar ? { valid: true } : { valid: false, error: 'الصورة مطلوبة' },
    2: (d) => d.firstName && d.secondName && d.thirdName && d.fourthName 
      ? { valid: true } : { valid: false, error: 'الأسماء الأربعة مطلوبة' },
    3: (d) => {
      if (d.hasNationalId && !d.nationalId) return { valid: false, error: 'الرقم القومي مطلوب' };
      if (d.nationalId) return validateEgyptianNationalId(d.nationalId);
      if (!d.birthDate || !d.gender) return { valid: false, error: 'تاريخ الميلاد والجنس مطلوبان' };
      return { valid: true };
    },
    4: (d) => d.city && d.area ? { valid: true } : { valid: false, error: 'المدينة والمنطقة مطلوبتان' },
    5: (d) => d.mobile && /^01\d{9}$/.test(d.mobile) ? { valid: true } : { valid: false, error: 'موبايل غير صحيح' },
    6: (d) => d.classIds?.length > 0 ? { valid: true } : { valid: true }, // Optional
    // ... steps 7-14
  };
  
  return validations[step]?.(data) ?? { valid: true };
}
```

### 6.3 Auto-save Draft (localStorage + Server)
```typescript
// hooks/useDraft.ts
export function useDraft() {
  const saveDraft = (data: Partial<MemberCreateDto>, step: number) => {
    const draft = { data, step, timestamp: Date.now() };
    localStorage.setItem('addMemberDraft', JSON.stringify(draft));
    // Optional: Server Draft API
    api.members.saveDraft(draft);
  };
  
  const loadDraft = () => {
    const draft = localStorage.getItem('addMemberDraft');
    return draft ? JSON.parse(draft) : null;
  };
  
  const clearDraft = () => localStorage.removeItem('addMemberDraft');
}
```

---

## 7. Backend Implementation

### 7.1 Draft API
```typescript
// controllers/members.controller.ts
@Post('draft')
async saveDraft(@Body() draft: MemberDraftDto, @CurrentUser() userId: string) {
  return this.membersService.saveDraft(userId, draft);
}

@Get('draft')
async getDraft(@CurrentUser() userId: string) {
  return this.membersService.getDraft(userId);
}

@Delete('draft')
async clearDraft(@CurrentUser() userId: string) {
  return this.membersService.clearDraft(userId);
}
```

---

## 8. Database Requirements

```prisma
model MemberDraft {
  id        String   @id @default(cuid())
  userId    String   @unique
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  data      Json     // Partial MemberCreateDto
  step      Int      @default(1)
  updatedAt DateTime @updatedAt
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-TIMELINE-01 | لا يمكن الانتقال للخطوة التالية إلا إذا الخطوة الحالية Valid |
| BR-TIMELINE-02 | Auto-save Draft كل 30 ثانية + عند تغيير الخطوة |
| BR-TIMELINE-03 | National ID: إذا موجود → يعطل Birthdate/Gender/Governorate |
| BR-TIMELINE-04 | Father Role: Auto-add Children مع نفس Address/Phone |
| BR-TIMELINE-05 | Draft يحفظ محلياً (localStorage) وعلى السيرفر |
| BR-TIMELINE-06 | يمكن استئناف الـ Draft من أي جهاز (Server Draft) |
| BR-TIMELINE-07 | Draft يمسح تلقائياً بعد Submit ناجح |

---

## 10. Validation

Zod Schemas لكل خطوة + Cross-field Validation في Step 14 (Review).

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **إغلاق Modal بالخطأ** | Draft محفوظ، استئناف من آخر خطوة |
| **انقطاع إنترنت** | LocalStorage Draft، Sync عند عودة الاتصال |
| **National ID غير صحيح** | Error في Step 3، لا يمكن التقدم |
| **Father مع أبناء كثر** | Dynamic List، Max 20 ابن |
| **Session Expired أثناء الـ Wizard** | JWT Refresh صامت، يستمر |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | Stepper، FormField، ImageUpload، Select، DatePicker، Slider، Map |
| `react-hook-form` + `@hookform/resolvers/zod` | Form Management |
| `zod` | Step Validation |
| `@zxing/library` | National ID QR Scan (Future) |
| `google-maps` أو `leaflet` | Address Map Tab |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **React Hook Form DevTools** | Debug Step Forms |
| **Storybook** | تطوير كل Step Component منفصل |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | AddMemberModal Container + Stepper Navigation | 1 يوم |
| 2 | 14 Step Components (كل خطوة كـ Component منفصل) | 7 يوم |
| 3 | Step Validation Logic + Cross-step Dependencies | 2 يوم |
| 4 | Auto-save Draft (localStorage + Server API) | 1.5 يوم |
| 5 | National ID Auto-extract Integration | 1 يوم |
| 6 | Father Auto-add Children Logic | 1.5 يوم |
| 7 | Step 14 Review/Summary مع Edit Navigation | 1 يوم |
| 8 | Integration Testing (All 14 Steps، Edge Cases) | 2 يوم |
| **المجموع** | | **~17 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | كل Step Validation، National ID Extraction، Father Auto-children |
| **Integration Tests** | Full 14-Step Flow، Draft Save/Load، Resume |
| **E2E Tests** | Complete Wizard → Submit → Verify Member Created |
| **Edge Cases** | Browser Close → Resume، Network Failure → Local Draft، Concurrent Users |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Add Timeline** | Member CRUD، National ID Validation، Family Service، UI Components (Stepper، FormField، ImageUpload، Map) |

---

## 17. Completion Criteria

- [ ] 14 Step Components جميعها تعمل مع Validation
- [ ] Stepper Navigation: Next/Prev/GoToStep مع Validation Gate
- [ ] National ID: Auto-extract يعمل، يعطل الحقول الصحيحة
- [ ] Father Role: Auto-add Children مع Same Address/Phone
- [ ] Auto-save Draft: كل 30ث + On Step Change، LocalStorage + Server
- [ ] Draft Resume: من أي جهاز، نفس الخطوة، نفس البيانات
- [ ] Step 14 Review: Collapsible Sections، Edit Buttons ترجع للخطوة الصحيحة
- [ ] Submit: Creates Member، Clears Draft، Redirects to Details
- [ ] Unit Tests ≥ 90% Validation Logic
- [ ] E2E: Full 14-Step Flow يعمل بدون أخطاء

---

## 18. Future Improvements

- [ ] **AI-assisted Form Filling** (OCR للبطاقة الشخصية)
- [ ] **Progressive Web App** للـ Wizard (Offline Capable)
- [ ] **Voice Input** للحقول النصية
- [ ] **Smart Suggestions** بناءً على بيانات أعضاء مشابهين

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Members > Member Add Timeline*
