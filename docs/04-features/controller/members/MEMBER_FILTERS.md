# Member Filters - فلاتر الأعضاء (16+ فلتر)

> **الميزة الفرعية**: Member Filters
> **الميزة الرئيسية**: Members Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
نظام فلاتر متقدم بـ **16+ فلتر** مع Live Update، Multi-select، Presets، و URL State Management للمشاركة/الحفظ.

---

## 2. Business Purpose
- تمكين المستخدمين من العثور على أعضاء بسرعة في آلاف السجلات
- فلاتر مركبة (AND Logic) مع تحديث فوري للجدول
- حفظ الفلاتر المفضلة كـ Presets للاستخدام المتكرر

---

## 3. Users and Permissions

| الدور | الصلاحيات |
|-------|-----------|
| **جميع الأدوار** | `members:read` + فلاتر حسب Scope |

---

## 4. User Journey

### 4.1 استخدام الفلاتر الأساسية
```
1. Members Page → Filter Panel (Sidebar أو Top Bar قابل للطي)
2. يختار فلاتر متعددة:
   - Classes: "في فصل الإعدادي" + "ليس في فصل الثانوي"
   - Gender: Male
   - Has Image: Yes
3. الجدول يحدث فوراً (Live Update، Debounced 300ms)
4. نتائج: 47 عضو يطابق المعايير
```

### 4.2 حفظ/تحميل Preset
```
1. بعد إعداد الفلاتر → يضغط "Save as Preset"
2. يدخل اسم: "طلاب الإعدادي بدون صورة"
3. يظهر في Dropdown "My Presets"
4. مستقبلاً: يختار من Dropdown → يطبق فوراً
```

### 4.3 مشاركة الفلتر (URL State)
```
1. يطبق فلاتر معقدة
2. ينسخ URL: `/members?class=prep&gender=male&hasImage=false`
3. يرسل لزميل → يفتح بنفس الفلاتر مطبقة
```

---

## 5. UI Components

| المكون | الملف | المسؤولية |
|----------|-------|------------|
| **MemberFiltersPanel** | `components/members/MemberFiltersPanel.tsx` | Container: جميع الفلاتر، Collapsible |
| **FilterGroup** | `components/members/FilterGroup.tsx` | Group: Label، Fields، Clear Button |
| **ClassFilter** | `components/members/ClassFilter.tsx` | In Classes / Not in Classes مع Search |
| **AddressFilter** | `components/members/AddressFilter.tsx` | City، Area، Street، Property Cascading |
| **DateRangeFilter** | `components/members/DateRangeFilter.tsx` | From/To مع Presets (This Month، This Year، Custom) |
| **PresetManager** | `components/members/PresetManager.tsx` | Save/Load/Delete Presets، Share URL |

---

## 6. الفلاتر الـ 16+ بالتفصيل

| # | الفلتر | النوع | التفاصيل |
|---|---------|-------|----------|
| 1 | **Classes** | Dual Multi-select | In Classes (Search)، Not in Classes (Search)، Checkbox "Doesn't in Other Classes" |
| 2 | **Address** | Cascading Selects | City → Area → Street → Property No (جميعها من بيانات الأعضاء الحالية) |
| 3 | **Gender** | Radio | Male / Female / All |
| 4 | **Has Image** | Boolean | Yes / No / All |
| 5 | **Events** | Multi-select + Date/Number | Select Events، Didn't Attend Since (Days)، Didn't Attend Since (Date) |
| 6 | **Missing Students** | Boolean | Has Missing Tasks / No Missing Tasks |
| 7 | **Birthdate/Age** | Dual Mode | **Date Mode**: From/To Date | **Years Mode**: From/To Years |
| 8 | **Created At** | Date Range | From/To Date + Presets |
| 9 | **Updated At** | Date Range | From/To Date + Presets |
| 10 | **Marital Status** | Multi-select | Single / Married / Widow / Addresser |
| 11 | **Phone** | Boolean + Search | Has Phone / No Phone / Search by Phone |
| 12 | **Education/Work** | 6 Selects | Edu Type، Edu Place، Qualifications، Year of Study، Work Type، Work Place (جميعها قيم من البيانات الحالية) |
| 13 | **Deacon Status** | Boolean | Is Deacon / Not Deacon / All |
| 14 | **Has Notes** | Boolean | Has Notes / No Notes / All |
| 15 | **Old Mass/Portion Absence** | Number Range | From/To Number |
| 16 | **Incomplete Data** | Boolean | Has Incomplete / Complete Only |

---

## 6. Frontend Implementation

### 6.1 State Management
```typescript
// stores/memberFiltersStore.ts
interface MemberFiltersState {
  filters: MemberFilters;
  presets: FilterPreset[];
  activePresetId: string | null;
  
  // Actions
  setFilter: <K extends keyof MemberFilters>(key: K, value: MemberFilters[K]) => void;
  resetFilters: () => void;
  resetFilter: (key: keyof MemberFilters) => void;
  
  // Presets
  savePreset: (name: string) => void;
  loadPreset: (id: string) => void;
  deletePreset: (id: string) => void;
  shareUrl: () => string; // Generates URL with current filters
  
  // URL Sync
  syncFromUrl: () => void;
  syncToUrl: () => void;
}
```

### 6.2 Filter Definitions (TypeScript)
```typescript
// types/member-filters.ts
interface MemberFilters {
  // Classes
  inClassIds: string[];           // Class IDs
  notInClassIds: string[];        // Class IDs
  notInOtherClasses: boolean;     // Checkbox
  
  // Address
  cityIds: string[];
  areaIds: string[];
  street: string;
  propertyNumber: string;
  
  // Gender
  gender: 'MALE' | 'FEMALE' | 'ALL';
  
  // Image
  hasImage: boolean | null; // true/false/null(All)
  
  // Events
  eventIds: string[];
  didntAttendSinceDays: number | null;
  didntAttendSinceDate: Date | null;
  
  // Missing Students
  hasMissingTasks: boolean | null;
  
  // Birthdate/Age
  birthdateMode: 'DATE' | 'YEARS';
  birthdateFrom: Date | null;
  birthdateTo: Date | null;
  ageFrom: number | null;
  ageTo: number | null;
  
  // Dates
  createdAtFrom: Date | null;
  createdAtTo: Date | null;
  updatedAtFrom: Date | null;
  updatedAtTo: Date | null;
  
  // Marital Status
  maritalStatuses: MaritalStatus[]; // ['SINGLE', 'MARRIED', ...]
  
  // Phone
  hasPhone: boolean | null;
  phoneSearch: string;
  
  // Education/Work (Values from existing members)
  educationTypeIds: string[];
  educationPlaceIds: string[];
  qualificationIds: string[];
  yearOfStudyIds: string[];
  workTypeIds: string[];
  workPlaceIds: string[];
  
  // Deacon
  isDeacon: boolean | null;
  
  // Notes
  hasNotes: boolean | null;
  
  // Old Mass/Portion
  oldMassAbsenceFrom: number | null;
  oldMassAbsenceTo: number | null;
  
  // Incomplete Data
  hasIncompleteData: boolean | null;
}
```

### 6.3 Live Filtering with TanStack Query
```typescript
// hooks/useMemberFilters.ts
export function useMemberFilters() {
  const { filters, setFilter, resetFilters } = useMemberFiltersStore();
  const queryClient = useQueryClient();
  
  // Debounced filter changes
  const debouncedFilters = useDebounce(filters, 300);
  
  // Fetch with filters
  const { data } = useMembersList({
    ...debouncedFilters,
    page: 1, // Reset to page 1 on filter change
  });
  
  // Update URL
  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(debouncedFilters).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '' && 
          (Array.isArray(value) ? value.length > 0 : true)) {
        params.set(key, Array.isArray(value) ? value.join(',') : String(value));
      }
    });
    window.history.replaceState(null, '', `/members?${params.toString()}`);
  }, [debouncedFilters]);
  
  return { filters, setFilter, resetFilters };
}
```

---

## 7. Backend Implementation

### 7.1 Filter DTO
```typescript
// dto/member-filters.dto.ts
export class MemberFiltersDto {
  @IsArray() @IsOptional() inClassIds?: string[];
  @IsArray() @IsOptional() notInClassIds?: string[];
  @IsBoolean() @IsOptional() notInOtherClasses?: boolean;
  
  @IsArray() @IsOptional() cityIds?: string[];
  @IsArray() @IsOptional() areaIds?: string[];
  @IsString() @IsOptional() street?: string;
  @IsString() @IsOptional() propertyNumber?: string;
  
  @IsEnum(['MALE', 'FEMALE', 'ALL']) @IsOptional() gender?: string;
  
  @IsBoolean() @IsOptional() hasImage?: boolean;
  
  @IsArray() @IsOptional() eventIds?: string[];
  @IsNumber() @IsOptional() didntAttendSinceDays?: number;
  @IsDateString() @IsOptional() didntAttendSinceDate?: string;
  
  @IsBoolean() @IsOptional() hasMissingTasks?: boolean;
  
  @IsEnum(['DATE', 'YEARS']) @IsOptional() birthdateMode?: string;
  @IsDateString() @IsOptional() birthdateFrom?: string;
  @IsDateString() @IsOptional() birthdateTo?: string;
  @IsNumber() @IsOptional() ageFrom?: number;
  @IsNumber() @IsOptional() ageTo?: number;
  
  // ... باقي الفلاتر
  
  @IsEnum(['SINGLE', 'MARRIED', 'WIDOW', 'ADDRESSER']) @IsOptional() maritalStatuses?: string[];
  
  @IsBoolean() @IsOptional() hasPhone?: boolean;
  @IsString() @IsOptional() phoneSearch?: string;
  
  // Education/Work
  @IsArray() @IsOptional() educationTypeIds?: string[];
  @IsArray() @IsOptional() educationPlaceIds?: string[];
  @IsArray() @IsOptional() qualificationIds?: string[];
  @IsArray() @IsOptional() yearOfStudyIds?: string[];
  @IsArray() @IsOptional() workTypeIds?: string[];
  @IsArray() @IsOptional() workPlaceIds?: string[];
  
  @IsBoolean() @IsOptional() isDeacon?: boolean;
  @IsBoolean() @IsOptional() hasNotes?: boolean;
  
  @IsNumber() @IsOptional() oldMassAbsenceFrom?: number;
  @IsNumber() @IsOptional() oldMassAbsenceTo?: number;
  
  @IsBoolean() @IsOptional() hasIncompleteData?: boolean;
}
```

### 7.2 Query Building (Prisma)
```typescript
// services/members.service.ts
async findWithFilters(churchId: string, filters: MemberFiltersDto, pagination: PaginationDto) {
  const where: Prisma.MemberWhereInput = { churchId, isActive: true };
  
  // Classes
  if (filters.inClassIds?.length) {
    where.classes = { some: { classId: { in: filters.inClassIds } } };
  }
  if (filters.notInClassIds?.length) {
    where.NOT = where.NOT || [];
    where.NOT.push({ classes: { some: { classId: { in: filters.notInClassIds } } } });
  }
  if (filters.notInOtherClasses) {
    where.classes = { none: {} }; // Not in any class
  }
  
  // Address
  if (filters.cityIds?.length) where.city = { in: filters.cityIds };
  if (filters.areaIds?.length) where.area = { in: filters.areaIds };
  if (filters.street) where.street = { contains: filters.street, mode: 'insensitive' };
  if (filters.propertyNumber) where.propertyNumber = { contains: filters.propertyNumber };
  
  // Gender
  if (filters.gender && filters.gender !== 'ALL') where.gender = filters.gender;
  
  // Has Image
  if (filters.hasImage !== null) where.hasImage = filters.hasImage;
  
  // Events
  if (filters.eventIds?.length) {
    where.attendanceRecords = { some: { session: { eventId: { in: filters.eventIds } } } };
  }
  if (filters.didntAttendSinceDays) {
    const cutoffDate = subDays(new Date(), filters.didntAttendSinceDays);
    where.attendanceRecords = { 
      none: { session: { date: { gte: cutoffDate } } } 
    };
  }
  
  // ... باقي الفلاتر
  
  const [data, total] = await Promise.all([
    this.memberRepo.find({ where, skip, take, orderBy: { createdAt: 'desc' } }),
    this.memberRepo.count({ where }),
  ]);
  
  return { data, total };
}
```

---

## 8. Database Requirements

فهارس مركبة للأداء:
```prisma
model Member {
  // ... existing
  
  @@index([churchId, isActive, gender])
  @@index([churchId, isActive, city])
  @@index([churchId, isActive, hasImage])
  @@index([churchId, isActive, isDeacon])
  @@index([churchId, isActive, createdAt])
  @@index([churchId, isActive, maritalStatus])
  @@index([churchId, isActive, hasImage, gender]) // Composite للفليترات الشائعة
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-FILTER-01 | جميع الفلاتر تعمل بـ AND Logic (يجب تحقق جميع الشروط) |
| BR-FILTER-02 | تحديث الجدول فوري (Debounced 300ms) |
| BR-FILTER-03 | Multi-select للفئات (Classes، Events، Cities، Areas، Marital Statuses) |
| BR-FILTER-04 | Date Range: From/To مع Presets (This Week، This Month، This Year، Custom) |
| BR-FILTER-05 | Birthdate/Age: Dual Mode (Date Range أو Years Range) |
| BR-FILTER-06 | Education/Work Values: مستمدة ديناميكياً من بيانات الأعضاء الحالية (Distinct Values) |
| BR-FILTER-07 | Presets: حفظ/تحميل/حذف، مستخدم محدد (User-scoped) |
| BR-FILTER-08 | URL State: الفلاتر تنعكس في URL، قابلة للمشاركة |

---

## 10. Validation

Zod Schema للـ Filters DTO مع Cross-field Validation (Date Ranges).

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **Flilter ينتج 0 نتائج** | يظهر Empty State مع "Clear Filters" Button |
| **قيم Education/Work تتغير** | Dynamic Fetch عند فتح الفلتر |
| **URL طويل جداً** | Compress أو Hash للـ Complex Filters |
| **Filter على آلاف الأعضاء** | Server-side Filtering، Indexes، Pagination |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | FilterPanel، MultiSelect، DateRangePicker، PresetManager |
| `date-fns` | Date Presets، Formatting |
| `zod` | Validation |
| `use-debounce` | Debouncing |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **React Query DevTools** | مراقبة Filter Queries |
| **Prisma Studio** | التحقق من فهارس الأداء |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Filter Types + Zod Schemas | 0.5 يوم |
| 2 | Filter Panel UI (Collapsible Sidebar) | 1.5 يوم |
| 3 | 16 Filter Components (Reusable) | 3 يوم |
| 4 | Preset Manager (Save/Load/Delete/Share) | 1.5 يوم |
| 5 | URL State Sync (PushState، Debounce) | 1 يوم |
| 5 | Backend: Prisma Query Building، Indexes | 2 يوم |
| 6 | Integration Testing (All Filters، Combinations، Performance) | 1.5 يوم |
| **المجموع** | | **~11 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Filter Logic: AND Combination، Date Ranges، Multi-select |
| **Integration Tests** | API مع جميع الفلاتر، Pagination، Sorting |
| **E2E Tests** | User Journey: Apply Filters → Save Preset → Share URL → Load |
| **Performance Tests** | 10k Members: Filter Response < 200ms، Index Usage |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Member Filters** | Member CRUD، UI Components (MultiSelect، DateRange، Select)، Member List API |

---

## 17. Completion Criteria

- [ ] 16+ Filter Components تعمل مع Live Update
- [ ] Multi-select مع Search للفئات الكبيرة (Classes، Events، Areas)
- [ ] Date Range مع Presets (This Week، Month، Year، Custom)
- [ ] Birthdate/Age Dual Mode يعمل
- [ ] Education/Work Values ديناميكية من البيانات
- [ ] Presets: Save/Load/Delete/Share يعمل
- [ ] URL State: الفلاتر في URL، قابلة للمشاركة
- [ ] Performance: < 200ms Response مع فهارس صحيحة
- [ ] Unit Tests ≥ 90% Filter Logic
- [ ] E2E: Complex Filter Combination → Save Preset → Share

---

## 18. Future Improvements

- [ ] **Saved Views** (Filters + Columns + Sort + Page Size)
- [ ] **Advanced Query Builder** (Visual: Field/Operator/Value)
- [ ] **Filter History** (Recent Filters، Most Used)
- [ ] **AI Filter Suggestions** ("Members likely to be absent")

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Members > Member Filters*
