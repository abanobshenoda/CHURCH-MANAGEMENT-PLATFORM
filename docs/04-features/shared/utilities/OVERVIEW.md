# Shared Utilities - الأدوات المشتركة

> **الميزة**: Shared Utilities Package
> **التطبيق**: Shared (يستخدمه جميع التطبيقات والـ Backend)
> **الأولوية**: 🔴 Critical
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة

---

## 1. Overview
حزمة أدوات مشتركة (`@church/utilities`) تحتوي على: تواريخ (قبطي/ميلادي/هجري)، Validation (Zod Schemas مشتركة)، ملفات، تصدير/استيراد، إشعارات، معالجة أخطاء، ثوابت، Helpers.

---

## 2. Business Purpose
- **DRY**: لا تكرار للمنطق المشترك عبر 4 تطبيقات + Backend
- **Single Source of Truth**: خوارزمية التقويم القبطي في مكان واحد
- **Consistency**: نفس Validation، Formatting، Error Handling في كل مكان
- **Maintainability**: إصلاح مرة واحدة ينعكس على الجميع

---

## 3. Users and Permissions

| المستخدم | الاستخدام |
|----------|----------|
| **جميع المطورين** | `import { copticToGregorian, validateEmail, formatDate } from '@church/utilities'` |
| **Backend (NestJS)** | نفس الحزمة في Services، Pipes، Guards |
| **Frontend (Next.js)** | نفس الحزمة في Components، Hooks، Utils |

---

## 4. Package Structure

```
packages/utilities/
├── src/
│   ├── index.ts                      # Barrel Exports
│   ├── date/
│   │   ├── coptic-calendar.ts        # Core Algorithm (Shared مع Liturgy/Synaxarion)
│   │   ├── gregorian.ts              # Gregorian Helpers
│   │   ├── hijri.ts                  # Hijri Calendar (Future)
│   │   ├── formatting.ts             # formatDate، formatDateTime، relativeTime
│   │   ├── parsing.ts                # parseDate، parseDateTime
│   │   ├── ranges.ts                 # dateRange، weekRange، monthRange
│   │   └── constants.ts              # Month Names، Day Names، Eras
│   ├── validation/
│   │   ├── schemas.ts                # Zod Schemas مشتركة (Email، Phone، National ID، إلخ)
│   │   ├── egyptian-national-id.ts   # Egyptian National ID Validation + Extraction
│   │   ├── phone.ts                  # Egyptian Phone Validation
│   │   ├── email.ts                  # Email Validation
│   │   ├── password.ts               # Password Strength
│   │   └── common.ts                 # Required، Min/Max، UUID، Slug
│   ├── file/
│   │   ├── upload.ts                 # File Validation، Type Detection، Size
│   │   ├── download.ts               # Stream Download، Content-Disposition
│   │   ├── optimization.ts           # Image Optimization Config
│   │   └── mime-types.ts             # MIME Type Mapping
│   ├── export/
│   │   ├── excel.ts                  # Excel Generation (SheetJS Wrapper)
│   │   ├── pdf.ts                    # PDF Generation (pdfmake/@react-pdf/renderer)
│   │   ├── csv.ts                    # CSV Generation
│   │   └── qr.ts                     # QR Code Generation
│   ├── import/
│   │   ├── excel.ts                  # Excel Parsing + Validation
│   │   ├── csv.ts                    # CSV Parsing
│   │   └── templates.ts              # Import Templates Definitions
│   ├── notification/
│   │   ├── email.ts                  # Email Templates (MJML)، Send Function
│   │   ├── whatsapp.ts               # WhatsApp Business API Wrapper
│   │   ├── sms.ts                    # SMS Provider Wrapper
│   │   └── push.ts                   # Web Push Notifications
│   ├── error/
│   │   ├── api-error.ts              # RFC 7807 Problem Details
│   │   ├── app-error.ts              # Application Error Classes
│   │   ├── error-codes.ts            # Standardized Error Codes
│   │   └── handling.ts               # Global Error Handler، Logging
│   ├── constants/
│   │   ├── church.ts                 # Church Constants (Roles، Permissions، Statuses)
│   │   ├── liturgical.ts             # Liturgical Constants (Seasons، Feasts، Colors)
│   │   ├── academic.ts               # Academic Constants (Period Types، Grades)
│   │   └── ui.ts                     # UI Constants (Breakpoints، Z-Indices، Transitions)
│   ├── helpers/
│   │   ├── string.ts                 # slugify، truncate، capitalize، arabic/english detection
│   │   ├── array.ts                  # chunk، unique، groupBy، sortBy
│   │   ├── object.ts                 // pick، omit، deepClone، deepMerge
│   │   ├── number.ts                 // formatNumber، currency، percentage
│   │   ├── color.ts                  // hexToRgb، contrast، lighten/darken
│   │   └── async.ts                  // retry، timeout، debounce، throttle، memoize
│   └── types/
│       ├── common.ts                 # Common Type Definitions
│       ├── date.ts                   # Date Types
│       ├── api.ts                    # API Types
│       └── utility.ts                # Utility Types
├── package.json
```

---

## 5. Key Utilities Detail

### 5.1 Coptic Calendar Algorithm (Core - DEC-017)
```typescript
// date/coptic-calendar.ts
// Single Source of Truth لجميع التطبيقات

const COPTIC_EPOCH = new Date(284, 7, 29); // 29 Aug 284 AD

export function gregorianToCoptic(gregorian: Date): CopticDate { /* ... */ }
export function copticToGregorian(coptic: CopticDate): Date { /* ... */ }
export function isLeapCoptic(year: number): boolean { /* ... */ }
export function getCopticMonthDays(month: number, year: number): number { /* ... */ }
export function calculateCopticEaster(year: number): Date { /* Gauss Algorithm */ }
export function getCopticFeasts(year: number): Feast[] { /* Fixed + Moving */ }
export function getCopticFasts(year: number): Fast[] { /* Fixed + Moving */ }

// Constants
export const COPTIC_MONTHS = [
  { name: 'توت', nameCoptic: 'Ⲑⲱⲟⲩⲧ', days: 30 },
  { name: 'بابة', nameCoptic: 'Ⲡⲁⲡⲁ', days: 30 },
  { name: 'هاتور', nameCoptic: 'Ϩⲁⲧⲱⲣ', days: 30 },
  { name: 'كيهك', nameCoptic: 'Ⲕⲓⲁϩⲕ', days: 30 },
  { name: 'طوبة', nameCoptic: 'Ⲧⲱⲃⲁ', days: 30 },
  { name: 'أمسير', nameCoptic: 'Ⲙⲉϣⲓⲣ', days: 30 },
  { name: 'برمهات', nameCoptic: 'Ⲡⲁⲣⲙⲟⲩⲑⲉ', days: 30 },
  { name: 'برمودة', nameCoptic: 'Ⲡⲁⲣⲙⲟⲩⲧⲉ', days: 30 },
  { name: 'بشنس', nameCoptic: 'Ⲡⲁϣⲟⲛⲥ', days: 30 },
  { name: 'باونة', nameCoptic: 'Ⲡⲁⲱⲛⲉ', days: 30 },
  { name: 'أبيب', nameCoptic: 'Ⲉⲡⲓⲡ', days: 30 },
  { name: 'مسرى', nameCoptic: 'Ⲙⲉⲥⲱⲣⲏ', days: 30 },
  { name: 'النسيء', nameCoptic: 'Ⲛⲓⲥⲓ', days: 5 }, // 6 في الكبيسة
] as const;
```

### 5.2 Egyptian National ID Validation
```typescript
// validation/egyptian-national-id.ts
export function validateEgyptianNationalId(id: string): ValidationResult {
  // 1. Format: 14 digits
  if (!/^\d{14}$/.test(id)) return { valid: false, error: 'يجب أن يكون 14 رقم' };
  
  // 2. Century: 2 = 1900s، 3 = 2000s
  const century = parseInt(id[0]);
  if (![2, 3].includes(century)) return { valid: false, error: 'قرن غير صحيح' };
  
  // 3. Birth Date: YYMMDD (positions 1-6)
  const year = parseInt(id.slice(1, 3));
  const month = parseInt(id.slice(3, 5));
  const day = parseInt(id.slice(5, 7));
  const fullYear = century === 2 ? 1900 + year : 2000 + year;
  
  const birthDate = new Date(fullYear, month - 1, day);
  if (birthDate.getFullYear() !== fullYear || birthDate.getMonth() !== month - 1 || birthDate.getDate() !== day) {
    return { valid: false, error: 'تاريخ ميلاد غير صحيح' };
  }
  
  // 4. Governorate: positions 7-8
  const governorateCode = parseInt(id.slice(7, 9));
  if (!GOVERNORATES[governorateCode]) return { valid: false, error: 'محافظة غير صحيحة' };
  
  // 5. Serial + Gender: positions 9-13 (Odd=Male، Even=Female)
  // 6. Check Digit: position 14 (Modulus 11 Algorithm)
  const checkDigit = calculateCheckDigit(id.slice(0, 13));
  if (checkDigit !== parseInt(id[13])) return { valid: false, error: 'رقم تحقق غير صحيح' };
  
  return { 
    valid: true, 
    data: {
      birthDate,
      gender: parseInt(id[12]) % 2 === 1 ? 'MALE' : 'FEMALE',
      governorate: GOVERNORATES[governorateCode],
      age: calculateAge(birthDate),
    }
  };
}
```

### 5.3 Shared Zod Schemas
```typescript
// validation/schemas.ts
export const emailSchema = z.string().email('إيميل غير صحيح');
export const egyptianPhoneSchema = z.string().regex(/^01[0-9]{9}$/, 'موبايل مصري: 01XXXXXXXXX');
export const egyptianNationalIdSchema = z.string().length(14).regex(/^\d{14}$/).refine(validateEgyptianNationalId);
export const passwordSchema = z.string().min(12).regex(/[A-Z]/).regex(/[a-z]/).regex(/[0-9]/).regex(/[^A-Za-z0-9]/);
export const slugSchema = z.string().regex(/^[a-z0-9-]+$/);
export const uuidSchema = z.string().uuid();
export const paginationSchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().min(1).max(100).default(20),
  sort: z.string().optional(),
  order: z.enum(['asc', 'desc']).default('desc'),
});
export const dateRangeSchema = z.object({
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
}).refine(d => !d.from || !d.to || new Date(d.from) <= new Date(d.to), 'تاريخ البداية يجب أن يسبق النهاية');
```

---

## 6. Backend/Frontend Usage Examples

### NestJS Backend (Pipe/Guard)
```typescript
// pipes/validation.pipe.ts
import { egyptianNationalIdSchema } from '@church/utilities';

@Post('members')
async create(@Body(new ZodValidationPipe(createMemberSchema)) dto: CreateMemberDto) { }

// guards/national-id.guard.ts
@Injectable()
export class NationalIdGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    const nationalId = request.body.nationalId;
    const result = validateEgyptianNationalId(nationalId);
    if (!result.valid) throw new BadRequestException(result.error);
    request.nationalIdData = result.data; // Attach extracted data
    return true;
  }
}
```

### Next.js Frontend (Hook/Component)
```typescript
// hooks/useNationalId.ts
import { validateEgyptianNationalId, egyptianNationalIdSchema } from '@church/utilities';

export function useNationalId() {
  const validate = (id: string) => {
    const result = validateEgyptianNationalId(id);
    if (result.valid) {
      // Auto-fill Birthdate، Gender، Governorate
      return { valid: true, data: result.data };
    }
    return { valid: false, error: result.error };
  };
  return { validate };
}
```

---

## 7. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-UTL-01 | **Single Source**: Coptic Calendar Algorithm في `@church/utilities` فقط |
| BR-UTL-02 | **Shared Validation**: جميع Zod Schemas مشتركة بين Frontend/Backend |
| BR-UTL-03 | **National ID**: Validation + Extraction في مكان واحد |
| BR-UTL-04 | **Constants**: جميع الثيمات، الأدوار، الحالات في `constants/` |
| BR-UTL-05 | **Error Handling**: RFC 7807 موحد عبر `error/` |
| BR-UTL-06 | **Versioning**: Utilities Package منفصل، Versioned، Published |

---

## 8. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `zod` | Validation Schemas |
| `date-fns` | Date Manipulation |
| `rrule` | Recurrence Rules |
| `sharp` | Image Optimization (Node) |
| `xlsx` (SheetJS) | Excel Import/Export |
| `pdfmake` أو `@react-pdf/renderer` | PDF Generation |
| `qrcode` | QR Generation |
| `mjml` | Email Templates |
| `clsx` + `tailwind-merge` | Dynamic Classes |

---

## 9. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Package Setup: `@church/utilities` مع TypeScript، Tests، Build | 1 يوم |
| 2 | Coptic Calendar Algorithm (Core) مع Tests شاملة | 2 يوم |
| 3 | Date Utilities: Formatting، Parsing، Ranges، Constants | 1.5 يوم |
| 4 | Validation: Shared Zod Schemas، National ID، Phone، Email | 2 يوم |
| 5 | File Utilities: Upload Validation، Optimization، MIME Types | 1.5 يوم |
| 6 | Export/Import: Excel، PDF، CSV، QR، Templates | 2.5 يوم |
| 7 | Notification: Email (MJML)، WhatsApp، SMS، Push Wrappers | 2 يوم |
| 8 | Error Handling: RFC 7807، App Errors، Error Codes | 1 يوم |
| 9 | Constants: Church، Liturgical، Academic، UI | 1 يوم |
| 10 | Helpers: String، Array، Object، Number، Color، Async | 1.5 يوم |
| 11 | Types Export: Common Types، API Types | 0.5 يوم |
| 12 | Testing: Unit Tests لجميع Utilities | 2 يوم |
| 13 | Documentation: TypeDoc، Usage Examples | 1 يوم |
| **المجموع** | | **~20 يوم** |

---

## 10. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Coptic Calendar: 200 سنة، Leap Years، Feasts، Fasts، Easter |
| **Unit Tests** | National ID: Valid/Invalid، Extraction (Birthdate، Gender، Governorate) |
| **Unit Tests** | Validation Schemas: جميع Edge Cases |
| **Unit Tests** | Date Formatting/Parsing: Locales، Timezones |
| **Unit Tests** | Export/Import: Excel Round-trip، PDF Generation |
| **Integration Tests** | Backend Pipe + Frontend Hook يستخدمون نفس Schema |

---

## 11. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **جميع الميزات** | Utilities Package (Foundation) |
| **Coptic Calendar** | Utilities (Core Algorithm) |
| **National ID Validation** | Utilities (Validation) |
| **Shared Constants** | Utilities (Constants) |

---

## 12. Completion Criteria

- [ ] Package `@church/utilities` منشور في Monorepo
- [ ] Coptic Calendar Algorithm: 100% Accuracy لـ 200 سنة
- [ ] National ID: Validation + Extraction يعمل في Frontend/Backend
- [ ] Shared Zod Schemas: مستخدمة في جميع Validation Points
- [ ] Date Utilities: Formatting، Parsing، Ranges تعمل
- [ ] Export/Import: Excel، PDF، CSV، QR تعمل
- [ ] Error Handling: RFC 7807 موحد
- [ ] Constants: جميع الثيمات، الأدوار، الحالات معرفة
- [ ] Unit Tests ≥ 95% Coverage لجميع Utilities
- [ ] TypeScript: Strict Mode، Zero `any`

---

## 13. Future Improvements

- [ ] **Hijri Calendar** كامل
- [ ] **AI Validation** (Smart Suggestions)
- [ ] **Internationalization** لمزيد من اللغات
- [ ] **Performance Monitoring** Utilities

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Shared > Utilities*
