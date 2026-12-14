# Synaxarion Coptic Calendar - التقويم القبطي مع الموازي الميلادي

> **الميزة**: Coptic Calendar (with Gregorian Parallel)
> **التطبيق**: Synaxarion Website
> **الأولوية**: 🔴 Critical
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة
> **الخوارزمية المشتركة**: نفس خوارزمية Liturgy (DEC-017)

---

## 1. Overview
تقويم قبطي كامل تفاعلي يعرض التاريخ القبطي مع **الموازي الميلادي** دائماً، مع تمييز الأعياد السيدية، الأعياد المريمية، أعياد القديسين، والصوميات. يدعم التنقل بين الشهور/السنوات، وتحويل التواريخ في الاتجاهين.

---

## 2. Business Purpose
- مرجع يومي للتاريخ القبطي للمؤمنين
- تحويل سهل بين التقويمين (قبطي ←→ ميلادي)
- عرض بصري للمناسبات الليتورجية في كل يوم
- أساس للقراءات اليومية والسنكسار

---

## 3. Users and Permissions

| المستخدم | الصلاحيات |
|----------|-----------|
| **Public User** | `synaxarion:calendar:view` (تصفح، تحويل، بحث) |
| **Content Editor** | `synaxarion:calendar:manage` (إضافة/تعديل مناسبات - عبر Liturgy) |
| **Admin** | `synaxarion:calendar:settings` (إعدادات العرض) |

---

## 4. User Journey

### 4.1 عرض التقويم الشهري (الاستخدام الأساسي)
```
1. المستخدم يفتح /calendar → يظهر شهر قبطي حالي (مثال: توت 1740)
2. Header: "توت 1740 ش" / "سبتمبر - أكتوبر 2026"
3. شبكة التقويم: 7 أعمدة (أحد - سبت)، 5-6 صفوف
4. كل يوم يعرض:
   - رقم اليوم القبطي (كبير، في المنتصف)
   - الرقم الميلادي الموازي (صغير، أسفل) → "25 سبت"
   - Badge للمناسبة إن وجد:
     * 🔴 أحمر/ذهبي: عيد سيدية (الصليب، الميلاد، القيامة، إلخ)
     * 🔵 أزرق: عيد مريمي (الانتقال، البشارة، إلخ)
     * 🟢 أخضر: عيد قديس
     * 🟣 أرجواني: صوم (الكبير، الصغير، نينوى، الرسل، مريم)
   - أيقونة صغيرة لنوع المناسبة
5. Navigation: ← شهر سابق | الشهر الحالي | شهر تالي →
6. Year Selector: Dropdown للسنوات (1700-1800 ش)
```

### 4.2 محول التواريخ (Coptic ↔ Gregorian Converter)
```
1. في Sidebar أو Modal: "تحويل التاريخ"
2. Tab 1: قبطي → ميلادي
   - يختار: سنة قبطية، شهر (Dropdown بأسماء: توت، بابة، هاتور، كيهك، طوبة، أمشير، برمهات، برمودة، بشنس، باونة، أبيب، مسرى، نسيء)، يوم
   - يضغط "تحويل" → يظهر: "25 سبتمبر 2026 م" مع يوم الأسبوع
3. Tab 2: ميلادي → قبطي
   - Date Picker ميلادي عادي
   - يختار تاريخ → يظهر: "15 توت 1740 ش" مع يوم الأسبوع القبطي
4. زر "نسخ" للنتائج
```

### 4.3 مناسبة اليوم (Today's Occasion)
```
1. في Home Page أو Header: "اليوم: 15 توت 1740 ش / 25 سبتمبر 2026"
2. يظهر المناسبة إن وجدت:
   - "عيد الصليب (عيد سيدية)"
   - أيقونة، لون، نوع
3. رابط "عرض التفاصيل" → يفتح صفحة المناسبة
```

---

## 5. UI Components

| المكون | الملف | الملاحظات |
|----------|-------|-----------|
| **CopticCalendarPage** | `pages/synaxarion/CopticCalendarPage.tsx` | Monthly Grid، Header مع Navigation، Year/Month Selectors |
| **CalendarGrid** | `components/synaxarion/CalendarGrid.tsx` | 7×6 Grid، Day Cells مع Coptic/Gregorian، Occasion Badges |
| **DayCell** | `components/synaxarion/DayCell.tsx` | عريض: Coptic Day (Large)، Gregorian (Small)، Occasion Badge، Today Highlight |
| **DateConverter** | `components/synaxarion/DateConverter.tsx` | Dual Tabs: Coptic→Gregorian، Gregorian→Coptic، Copy Button |
| **CalendarHeader** | `components/synaxarion/CalendarHeader.tsx` | Month/Year Display، Navigation Arrows، Year/Month Dropdowns |
| **OccasionBadge** | `components/synaxarion/OccasionBadge.tsx` | Color-coded: Lordly (Red/Gold)، Marian (Blue)، Saint (Green)، Fast (Purple) |
| **TodayOccasion** | `components/synaxarion/TodayOccasion.tsx` | Header Component: Today's Date + Occasion |
| **CalendarSidebar** | `components/synaxarion/CalendarSidebar.tsx` | Quick Links: Feasts، Fasts، Saints، Converter |
| **YearMonthSelector** | `components/synaxarion/YearMonthSelector.tsx` | Dropdowns: Year (1700-1800 ش)، Month (13 شهر قبطي) |

---

## 6. Frontend Implementation

### 6.1 Pages & Routes
```
/calendar                    → Current Month
/calendar/:year/:month       → Specific Coptic Month (e.g., /calendar/1740/1)
/calendar/gregorian/:year/:month → Gregorian Month View
/converter                   → Date Converter Tool
/converter/coptic/:year/:month/:day → Direct Coptic Date
/converter/gregorian/:date   → Direct Gregorian Date
```

### 6.2 State Management
```typescript
// stores/copticCalendarStore.ts
interface CopticCalendarState {
  currentView: { year: number; month: number }; // Coptic
  selectedDate: CopticDate | null;
  occasions: Occasion[]; // Feasts, Fasts, Saints for current view
  
  // Converter
  converterInput: { coptic: CopticDate | null; gregorian: Date | null };
  converterResult: ConvertedDate | null;
  
  fetchOccasions: (year: number, month: number) => Promise<void>;
  navigateMonth: (delta: number) => void;
  navigateYear: (delta: number) => void;
  convertCopticToGregorian: (coptic: CopticDate) => Date;
  convertGregorianToCoptic: (gregorian: Date) => CopticDate;
}
```

### 6.3 Coptic Calendar Algorithm (Shared Utility)
```typescript
// packages/utilities/src/coptic-calendar.ts
// Base: 29 أغسطس 284 م = 1 توت 1 ش (Diocletian Era)

const COPTIC_EPOCH = new Date(284, 7, 29); // 29 Aug 284 AD
const COPTIC_MONTHS = [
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
];

export function isLeapCoptic(year: number): boolean {
  // كل 4 سنوات، إلا القرون غير مقسومة على 400
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

export function getCopticMonthDays(month: number, year: number): number {
  if (month === 13) return isLeapCoptic(year) ? 6 : 5;
  return 30;
}

export function gregorianToCoptic(gregorian: Date): CopticDate {
  const diffDays = Math.floor((gregorian.getTime() - COPTIC_EPOCH.getTime()) / (1000 * 60 * 60 * 24));
  const copticYear = Math.floor(diffDays / 365.25) + 1;
  let dayOfYear = diffDays % 365;
  
  // Adjust for leap years before current year
  for (let y = 1; y < copticYear; y++) {
    if (isLeapCoptic(y)) dayOfYear--;
  }
  
  let month = 0;
  while (dayOfYear >= getCopticMonthDays(month + 1, copticYear)) {
    dayOfYear -= getCopticMonthDays(month + 1, copticYear);
    month++;
  }
  
  return {
    year: copticYear,
    month: month + 1,
    day: dayOfYear + 1,
    monthName: COPTIC_MONTHS[month].name,
    monthNameCoptic: COPTIC_MONTHS[month].nameCoptic,
  };
}

export function copticToGregorian(coptic: CopticDate): Date {
  // حساب الأيام من بداية الحقبة القبطية
  let totalDays = 0;
  
  // سنوات كاملة
  for (let y = 1; y < coptic.year; y++) {
    totalDays += isLeapCoptic(y) ? 366 : 365;
  }
  
  // شهور كاملة في السنة الحالية
  for (let m = 1; m < coptic.month; m++) {
    totalDays += getCopticMonthDays(m, coptic.year);
  }
  
  // أيام في الشهر الحالي
  totalDays += coptic.day - 1;
  
  const gregorianTime = COPTIC_EPOCH.getTime() + totalDays * 24 * 60 * 60 * 1000;
  return new Date(gregorianTime);
}

// Gauss Easter Algorithm للأعياد المتحركة
export function calculateCopticEaster(year: number): Date {
  // الخوارزمية القياسية لحساب عيد القيامة القبطي
  // يعتمد على التقويم اليولياني + تصحيح
  const a = year % 19;
  const b = year % 4;
  const c = year % 7;
  const d = (19 * a + 15) % 30;
  const e = (2 * b + 4 * c + 6 * d + 6) % 7;
  const daysAfterApril = d + e;
  
  // عيد القيامة = الأحد بعد (21 أبريل + daysAfterApril) في التقويم اليولياني
  // تحويل لجرغوري...
  return new Date(/* calculated date */);
}

export function getCopticFeasts(year: number): Feast[] {
  const easter = calculateCopticEaster(year);
  const feasts: Feast[] = [];
  
  // أعياد ثابتة
  feasts.push(
    { name: 'عيد الصليب', date: { month: 1, day: 17 }, type: 'LORDLY' },
    { name: 'عيد الميلاد', date: { month: 4, day: 29 }, type: 'LORDLY' },
    { name: 'الغطاس', date: { month: 5, day: 11 }, type: 'LORDLY' },
    { name: 'التجلي', date: { month: 13, day: 13 }, type: 'LORDLY' }, // في النسيء
    // ... باقي الأعياد الثابتة
  );
  
  // أعياد متحركة (تعتمد على القيامة)
  // Jonah's Fast، الصوم الكبير، أحد الشعانين، القيامة، الصعود، العنصرة، صوم الرسل، صوم مريم
  // يتم حساب تواريخها بناءً على easter
  
  return feasts;
}
```

---

## 7. Backend Implementation (NestJS)

### 7.1 Module Structure
```
synaxarion/
├── coptic-calendar/
│   ├── coptic-calendar.module.ts
│   ├── controllers/
│   │   ├── calendar.controller.ts
│   │   ├── converter.controller.ts
│   │   └── occasions.controller.ts
│   ├── services/
│   │   ├── coptic-calendar.service.ts
│   │   ├── date-converter.service.ts
│   │   └── occasions.service.ts
│   └── coptic-calendar.module.ts
```

### 7.2 Key Endpoints
| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/api/synaxarion/calendar` | شهر قبطي مع المناسبات (Query: year, month) |
| GET | `/api/synaxarion/calendar/:year/:month` | شهر محدد |
| GET | `/api/synaxarion/calendar/gregorian/:year/:month` | عرض ميلادي مع موازي قبطي |
| POST | `/api/synaxarion/convert` | Convert: { copticDate } أو { gregorianDate } |
| GET | `/api/synaxarion/occasions` | قائمة جميع المناسبات للسنة |
| GET | `/api/synaxarion/occasions/feasts` | أعياد فقط |
| GET | `/api/synaxarion/occasions/fasts` | صوميات فقط |
| GET | `/api/synaxarion/occasions/saints` | أعياد قديسين |

### 7.3 Response Format
```typescript
// GET /api/synaxarion/calendar?year=1740&month=1
interface CalendarMonthResponse {
  year: number;
  month: number;
  monthName: string;
  monthNameCoptic: string;
  gregorianRange: { start: Date; end: Date };
  weeks: CalendarWeek[];
  occasions: Occasion[];
}

interface CalendarWeek {
  weekNumber: number;
  days: CalendarDay[];
}

interface CalendarDay {
  copticDay: number;
  gregorianDate: Date;
  dayOfWeek: number; // 0=Sun
  isCurrentMonth: boolean;
  isToday: boolean;
  occasion: Occasion | null;
}

interface Occasion {
  id: string;
  nameAr: string;
  nameCoptic: string;
  type: 'LORDLY' | 'MARIAN' | 'SAINT' | 'FAST' | 'OTHER';
  color: string; // Hex
  icon: string; // Lucide name
  descriptionAr?: string;
  date: { coptic: CopticDate; gregorian: Date };
}
```

---

## 8. Database Requirements (Prisma - مشترك مع Liturgy)

```prisma
model Feast {
  id          String   @id @default(cuid())
  churchId    String
  church      Church   @relation(fields: [churchId], references: [id])
  
  nameAr      String
  nameCoptic  String
  type        FeastType // LORDLY، MARIAN، SAINTS، FAST، OTHER
  
  // Fixed أو Moving
  isFixed     Boolean  @default(true)
  fixedMonth  Int?     // 1-13
  fixedDay    Int?     // 1-30
  
  // للـ Moving Feasts (تعتمد على القيامة)
  offsetFromEaster Int? // أيام من القيامة (سلبي = قبل، موجب = بعد)
  easterReference String? // 'EASTER'، 'PALM_SUNDAY'، إلخ
  
  descriptionAr String? @db.Text
  descriptionCoptic String? @db.Text
  readings    Json?     // قراءات العيد
  iconUrl     String?
  color       String?   // Hex للـ UI
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  @@index([churchId, type])
  @@index([fixedMonth, fixedDay])
  @@index([offsetFromEaster])
}

model Fast {
  id            String   @id @default(cuid())
  churchId      String
  nameAr        String
  nameCoptic    String
  
  // Fixed أو Moving
  isFixed       Boolean  @default(true)
  fixedStartMonth Int?
  fixedStartDay   Int?
  fixedEndMonth   Int?
  fixedEndDay     Int?
  
  // Moving
  startOffsetFromEaster Int? // سلبي = قبل القيامة
  endOffsetFromEaster   Int?
  
  descriptionAr String? @db.Text
  rulesAr       String? @db.Text // قواعد الصوم
  color         String? // أرجواني عادة
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  @@index([churchId])
}

enum FeastType {
  LORDLY      // أعياد السيدية
  MARIAN      // أعياد العذراء
  SAINTS      // أعياد القديسين
  FAST        // صوميات
  OTHER       // مناسبات أخرى
}
```

---

## 9. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-CAL-01 | **Dual Display**: كل مكان يعرض التاريخ → قبطي + ميلادي موازي |
| BR-CAL-02 | **Leap Year**: السنة القبطية الكبيسة = النسيء 6 أيام (كل 4 سنوات إلا قرون غير مقسومة على 400) |
| BR-CAL-03 | **Feast Calculation**: الأعياد المتحركة تحسب من القيامة (Gauss Algorithm) |
| BR-CAL-04 | **Color Coding**: Lordly=Red/Gold، Marian=Blue، Saint=Green، Fast=Purple |
| BR-CAL-05 | **Converter Accuracy**: Bidirectional، Round-trip = Identity |
| BR-CAL-06 | **Shared Algorithm**: نفس خوارزمية Liturgy (DEC-017) |
| BR-CAL-07 | **Range Support**: 1700-1800 ش (قابلة للتوسع) |
| BR-CAL-08 | **Occasion Priority**: سيدية > مريمية > قديسين > صوميات > عادي |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/coptic-calendar.ts
export const copticDateSchema = z.object({
  year: z.number().int().min(1700).max(1800),
  month: z.number().int().min(1).max(13),
  day: z.number().int().min(1).max(30).refine((day, ctx) => {
    // Detailed validation في Service
    return true;
  }),
});

export const gregorianDateSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), // YYYY-MM-DD
});

export const calendarQuerySchema = z.object({
  year: z.number().int().min(1700).max(1800).optional(),
  month: z.number().int().min(1).max(13).optional(),
  gregorianYear: z.number().int().min(1900).max(2100).optional(),
  gregorianMonth: z.number().int().min(1).max(12).optional(),
});

export const converterSchema = z.union([
  z.object({ copticDate: copticDateSchema }),
  z.object({ gregorianDate: gregorianDateSchema }),
]);

export type CopticDateInput = z.infer<typeof copticDateSchema>;
export type CalendarQueryInput = z.infer<typeof calendarQuerySchema>;
export type ConverterInput = z.infer<typeof converterSchema>;
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **النسيء (الشهر 13)** | 5 أيام (6 في الكبيسة)، عرض خاص |
| **تاريخ قبل 284 م** | خطأ: "التقويم القبطي يبدأ من 284 م" |
| **سنة كبيسة قبطية** | كل 4 سنوات، إلا القرون غير مقسومة على 400 |
| **عيد متحرك في سنة كبيسة** | يحسب من القيامة، القيامة تتأثر بالكبيسة |
| **Converter Round-trip** | Coptic → Gregorian → Coptic = Original |
| **أيام الشهر 30/31 ميلادي** | التحويل يتعامل معها تلقائياً |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | CalendarGrid، DayCell، DateConverter، OccasionBadge، YearMonthSelector |
| `date-fns` | Date Formatting، Locale (ar-EG) |
| `zod` | Validation |
| `clsx` + `tailwind-merge` | Dynamic Classes |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **Red Book (الكتاب الأحمر)** | المرجع الكنسي الرسمي للتقويم |
| **Gauss Easter Algorithm** | حساب القيامة |
| **Coptic Calendar References** | Coptic Orthodox Calendar |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Coptic Calendar Algorithm (Shared Utility) - Leap Years، Feasts، Fasts، Easter | 2 يوم |
| 2 | Prisma Models (Feast، Fast) + Migration | 0.5 يوم |
| 3 | Calendar Service (Month View، Occasions، Navigation) | 1.5 يوم |
| 4 | Date Converter Service (Bidirectional، Leap Years، Validation) | 1.5 يوم |
| 5 | Occasions Service (Feasts، Fasts، Saints، Colors/Icons) | 1 يوم |
| 6 | Calendar Controller (Endpoints، DTOs، Validation) | 1 يوم |
| 7 | Frontend: Calendar Page (Monthly Grid، Navigation، Dual Dates) | 2.5 يوم |
| 8 | Frontend: Date Converter Tool (Dual Tabs، Copy، Validation) | 1.5 يوم |
| 9 | Frontend: Occasion Badges، Color Coding، Icons | 1 يوم |
| 10 | Frontend: Calendar Sidebar (Quick Links، Converter) | 1 يوم |
| 11 | Integration Testing (All Years 1700-1800، Leap Years، Feasts) | 2 يوم |
| 12 | E2E: Year Navigation، Feast Days، Converter Accuracy | 1.5 يوم |
| **المجموع** | | **~16 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Coptic Calendar: 100 سنة، Leap Years، Fixed/Moving Feasts، Easter Calculation |
| **Unit Tests** | Date Converter: Coptic→Gregorian، Gregorian→Coptic، Round-trip Accuracy |
| **Unit Tests** | Feast Calculation: Fixed Dates، Moving Dates (Easter-based)، Priority |
| **Integration Tests** | API Endpoints: Calendar، Converter، Occasions |
| **E2E Tests** | Year Navigation: 1700-1800 ش، جميع المواسم، أعياد متحركة |
| **Accuracy Tests** | مقارنة مع Red Book لـ 10 سنوات |
| **Visual Regression** | Calendar Grid، Converter، Badges في جميع الثيمات الموسمية |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Coptic Calendar** | Coptic Calendar Algorithm (Shared) |
| **Daily Readings** | Coptic Calendar (للتاريخ اليومي) |
| **Advanced Search** | Coptic Calendar (Date Range Filter) |
| **Liturgy Presentation** | Coptic Calendar (Content Binding) |

---

## 17. Completion Criteria

- [ ] Coptic Calendar Algorithm: دقيق 100% لـ 100 سنة، Leap Years، Easter Calculation
- [ ] Monthly Calendar: Grid 7×6، Dual Dates (Coptic Large + Gregorian Small)، Occasion Badges
- [ ] Navigation: Month/Year Dropdowns، Arrows، Today Button
- [ ] Date Converter: Dual Tabs (Coptic→Gregorian، Gregorian→Coptic)، Copy Button
- [ ] Occasion Badges: Color-coded (Lordly/Marian/Saint/Fast)، Icons، Tooltips
- [ ] Feast Calculation: Fixed + Moving (Easter-based) صحيحة للأعوام 1700-1800
- [ ] Fast Display: فترات الصوم مميزة بلون أرجواني
- [ ] Shared Algorithm: نفس كود Liturgy (DEC-017)
- [ ] Unit Tests ≥ 95% Calendar Algorithm، 90% Converter
- [ ] Accuracy: يتطابق مع Red Book الرسمي

---

## 18. Future Improvements

- [ ] **iCal Export** للتقويم القبطي
- [ ] **Google Calendar Sync** للتواريخ القبطية
- [ ] **Widget Embed** للمواقع الأخرى
- [ ] **Apple/Google Calendar Integration** للـ Moving Feasts
- [ ] **Historical Events** في كل يوم (نياحة قديسين، تكريس كنائس، إلخ)

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Synaxarion > Coptic Calendar*
