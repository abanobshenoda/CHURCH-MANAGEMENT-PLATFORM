# Synaxarion Date Converter - محول التواريخ القبطي ↔ الميلادي

> **الميزة الفرعية**: Date Converter (Coptic ↔ Gregorian)
> **الميزة الرئيسية**: Synaxarion Website
> **التطبيق**: Synaxarion
> **الأولوية**: 🟡 Medium
> **الخوارزمية المشتركة**: نفس خوارزمية Liturgy و Calendar (DEC-017)

---

## 1. Overview
أداة تحويل ثنائية الاتجاه بين التقويم القبطي والميلادي، مع عرض المناسبات في اليومين، ودعم النطاق الواسع (1700-1800 ش)، ونسخ النتيجة.

---

## 2. User Journey

### 2.1 تحويل قبطي → ميلادي
```
1. المستخدم يفتح /converter
2. Tab افتراضي: "قبطي → ميلادي"
3. يختار: سنة قبطية (1700-1800)، شهر (توت..النسيء)، يوم (1-30، النسيء 5/6)
4. يضغط "تحويل" أو Auto-convert
5. النتيجة: التاريخ الميلادي، يوم الأسبوع، المناسبة إن وجدت، زر نسخ
```

### 2.2 تحويل ميلادي → قبطي
```
1. Tab: "ميلادي → قبطي"
2. Date Picker ميلادي قياسي
3. يختار تاريخ → النتيجة: التاريخ القبطي، يوم الأسبوع القبطي، المناسبة
```

### 2.3 عرض المناسبات في اليوم المحول
- في كلا الاتجاهين، النتيجة تشمل المناسبة إن وجدت مع Badge ملون

---

## 3. UI Components

| المكون | الملف |
|----------|-------|
| **DateConverterPage** | `pages/synaxarion/DateConverterPage.tsx` |
| **ConverterTabs** | `components/synaxarion/ConverterTabs.tsx` |
| **CopticDateInput** | `components/synaxarion/CopticDateInput.tsx` |
| **GregorianDateInput** | `components/synaxarion/GregorianDateInput.tsx` |
| **ConversionResult** | `components/synaxarion/ConversionResult.tsx` |
| **OccasionDisplay** | `components/synaxarion/OccasionDisplay.tsx` |

---

## 4. Conversion Logic (Shared Utility)

```typescript
// packages/utilities/src/coptic-calendar.ts
// نفس الكود المستخدم في Coptic Calendar و Liturgy

export function copticToGregorian(coptic: CopticDate): ConversionResult {
  const gregorian = copticToGregorianDate(coptic);
  const occasion = getOccasionForDate(coptic);
  
  return {
    input: { type: 'coptic', value: coptic },
    output: { type: 'gregorian', value: gregorian },
    dayOfWeek: getDayName(gregorian.getDay()),
    occasion,
  };
}

export function gregorianToCoptic(gregorian: Date): ConversionResult {
  const coptic = gregorianToCopticDate(gregorian);
  const occasion = getOccasionForDate(coptic);
  
  return {
    input: { type: 'gregorian', value: gregorian },
    output: { type: 'coptic', value: coptic },
    dayOfWeek: getCopticDayName(coptic),
    occasion,
  };
}
```

---

## 5. Backend Implementation

### 5.1 Module Structure
```
synaxarion/
├── date-converter/
│   ├── date-converter.module.ts
│   ├── controllers/
│   │   └── date-converter.controller.ts
│   └── date-converter.module.ts
```

### 5.2 Key Endpoints
| Method | Endpoint | الوصف |
|--------|----------|-------|
| POST | `/api/synaxarion/convert` | Convert: { copticDate } أو { gregorianDate } |
| GET | `/api/synaxarion/convert/coptic/:year/:month/:day` | GET للـ Coptic→Gregorian |
| GET | `/api/synaxarion/convert/gregorian/:date` | GET للـ Gregorian→Coptic |

---

## 6. Database Requirements
لا نماذج جديدة، يستخدم نفس دوال `Feast`، `Fast`، `Saint` من التقويم.

---

## 7. Business Rules

| Rule ID | القاعدة |
|---------|---------|
| BR-DCV-01 | **Bidirectional**: تحويل في الاتجاهين، نفس الخوارزمية |
| BR-DCV-02 | **Accuracy**: Round-trip Coptic→Gregorian→Coptic = Original |
| BR-DCV-03 | **Range**: 1700-1800 ش (قابلة للتوسع) |
| BR-DCV-04 | **Occasion Display**: يعرض المناسبة إن وجدت في التاريخ المحول |
| BR-DCV-05 | **Shared Algorithm**: نفس كود Liturgy/Calendar (DEC-017) |
| BR-DCV-06 | **Leap Year Handling**: صحيح للنسيء (5/6 أيام) |

---

## 8. Validation (Zod Schemas)

```typescript
// schemas/date-converter.ts
export const copticDateInputSchema = z.object({
  year: z.number().int().min(1700).max(1800),
  month: z.number().int().min(1).max(13),
  day: z.number().int().min(1).max(30).refine((day, ctx) => {
    // Validation مفصلة في Service
    return true;
  }),
});

export const gregorianDateInputSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), // YYYY-MM-DD
});

export const converterRequestSchema = z.union([
  z.object({ copticDate: copticDateInputSchema }),
  z.object({ gregorianDate: gregorianDateInputSchema }),
]);

export type CopticDateInput = z.infer<typeof copticDateInputSchema>;
export type GregorianDateInput = z.infer<typeof gregorianDateInputSchema>;
export type ConverterRequestInput = z.infer<typeof converterRequestSchema>;
```

---

## 9. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **النسيء (الشهر 13)** | يوم 1-5 (6 في الكبيسة)، Validation صحيح |
| **تاريخ قبل 284 م** | خطأ: "التقويم القبطي يبدأ من 284 م" |
| **سنة كبيسة قبطية** | النسيء = 6 أيام، الحساب صحيح |
| **Round-trip Accuracy** | Coptic→Gregorian→Coptic = Original (Unit Test) |
| **عيد متحرك في التاريخ المحول** | يعرض المناسبة الصحيحة (من Feast Calculation) |

---

## 9. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | ConverterTabs، CopticDateInput، GregorianDateInput، ConversionResult |
| `date-fns` | Date Formatting |
| `zod` | Validation |
| `clsx` + `tailwind-merge` | Dynamic Classes |

---

## 10. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **Red Book** | مرجع التواريخ الرسمية |
| **Gauss Easter Algorithm** | للأعياد المتحركة |

---

## 11. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | استخدام خوارزمية Coptic Calendar المشتركة (مكتملة في Calendar Feature) | 0 يوم |
| 2 | Date Converter Service (Bidirectional، Occasion Lookup) | 1 يوم |
| 3 | Date Converter Controller (Endpoints، DTOs، Validation) | 0.5 يوم |
| 4 | Frontend: Converter Page (Dual Tabs، Inputs، Result Panel) | 2 يوم |
| 5 | Frontend: Occasion Display مع Color Coding | 1 يوم |
| 6 | Frontend: Copy Button، Share، Deep Links | 0.5 يوم |
| 7 | Integration Testing (Accuracy، Edge Cases، Leap Years) | 1.5 يوم |
| 8 | E2E: Round-trip Tests، Occasion Display | 1 يوم |
| **المجموع** | | **~7 يوم** |

---

## 12. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Conversion: 1000 Random Dates، Round-trip Accuracy، Leap Years |
| **Unit Tests** | Occasion Lookup: Fixed Feasts، Moving Feasts، Fasts، Saints |
| **Integration Tests** | API Endpoints: Both Directions، Validation، Error Handling |
| **E2E Tests** | User Journey: Convert → View Occasion → Copy → Share |
| **Accuracy Tests** | مقارنة مع Red Book لـ 50 تاريخ معروف |

---

## 13. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Date Converter** | Coptic Calendar Algorithm (Shared Utility)، Feast/Fast Data |

---

## 14. Completion Criteria

- [ ] Dual Tabs: Coptic→Gregorian / Gregorian→Coptic
- [ ] Coptic Input: Year/Month/Day Selectors مع Validation
- [ ] Gregorian Input: Date Picker قياسي
- [ ] Auto-convert على تغيير أي حقل
- [ ] Result Panel: التاريخ المحول، يوم الأسبوع، المناسبة
- [ ] Occasion Badge: Color-coded (Lordly/Marian/Saint/Fast)
- [ ] Copy Button: ينسخ التاريخ المنسق
- [ ] Deep Links: `/converter/coptic/1740/1/15` يعمل
- [ ] Shared Algorithm: نفس كود Calendar/Liturgy
- [ ] Unit Tests ≥ 95% Conversion Accuracy، 90% Occasion Lookup

---

## 15. Future Improvements

- [ ] **Batch Conversion** (قائمة تواريخ → جدول نتائج)
- [ ] **iCal Export** للنتيجة
- [ ] **Widget Embed** للمواقع الأخرى
- [ ] **Voice Input** للتاريخ

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Synaxarion > Date Converter*
