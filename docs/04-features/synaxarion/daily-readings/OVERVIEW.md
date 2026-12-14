# Synaxarion Daily Readings - القراءات اليومية للسينكسار

> **الميزة**: Daily Readings
> **التطبيق**: Synaxarion Website
> **الأولوية**: 🔴 Critical
> **المرحلة**: Phase 03 - Feature Catalog
> **الحالة**: مسودة للمراجعة
> **مصدر البيانات**: مشترك مع Liturgy (Same DB Tables)

---

## 1. Overview
عرض **القراءة اليومية التلقائية** بناءً على التاريخ (قبطي + ميلادي): آيات كتابية (إنجيل، بولس، كاثوليكون، إبركسيس)، كلمات قبطية مع الترجمة، وسنكسار اليوم. تتغير تلقائياً كل يوم عند منتصف الليل.

---

## 2. Business Purpose
- **مصدر يومي روحي**: الزائر يجد قراءة اليوم فوراً دون بحث
- **ثنائي اللغة**: عربي + قبطي نص موازي (ليس ترجمة آلية)
- **تقويم مزدوج**: تاريخ قبطي + ميلادي موازي دائماً
- **مصدر موحد**: البيانات من Liturgy Content (Single Source of Truth)

---

## 3. Users and Permissions

| المستخدم | الصلاحيات |
|----------|-----------|
| **Public User** | `synaxarion:read:daily` (قراءة اليوم، تصفح، مشاركة) |
| **Content Editor** | `synaxarion:manage:content` (عبر Liturgy Dashboard) |
| **Admin** | `synaxarion:manage:calendar` (أعياد، صوميات) |

---

## 4. User Journey

### 4.1 القراءة اليومية الصباحية (الاستخدام الأساسي)
```
1. المستخدم يفتح synaxarion.church.org (أو الاسم الجديد)
2. Hero Section يظهر فوراً: "قراءة اليوم: 15 توت 1740 ش / 25 سبتمبر 2026"
3. الأقسام مرتبة:
   
   📖 **الآيات الكتابية**:
   - الإنجيل: متى 5: 1-12 (النص الكامل بالعربي + القبطي)
   - البولس: رومية 12: 1-8
   - الكاثوليكون: يعقوب 1: 1-12
   - الإبركسيس: أعمال 2: 1-13
   - المزمور: مزمور 118: 24-25
   
   ⛪ **الكلمات القبطية**:
   - "ⲡⲉⲛⲟⲩⲱⲧ ⲛⲉⲙ ⲡⲉⲛⲥⲱⲧⲏⲣ" (الرب معنا ومع روحنا)
   - نص قبطي + ترجمة عربية + نطق مبسط
   
   👑 **السنكسار (سيرة قديسي اليوم)**:
   - القديس مرقس الرسول (العيد)
   - سيرة مختصرة، صلاته، أيقونة
   - رابط لصفحة القديس الكاملة
   
4. Sidebar: **التقويم القبطي** مع الموازي الميلادي
   - اليوم: 15 توت 1740 ش
   - الموازي: 25 سبتمبر 2026
   - المناسبة: بداية السنة القبطية، عيد الصليب (قريب)
   - صوم/عيد: لا صوم اليوم
```

### 4.2 التنقل بين الأيام
```
1. أسهم التنقل: ← يوم أمس | اليوم | غداً →
2. تقويم صغير: يختار أي تاريخ → يظهر قراءته
3. "الذهاب للتاريخ": يدخل تاريخ ميلادي/قبطي → Go
```

### 4.3 مشاركة القراءة
```
1. يضغط أيقونة مشاركة على أي قسم
2. خيارات: نسخ الرابط، واتساب، فيسبوك، تويتر، إيميل
3. الرابط يفتح نفس القراءة مباشرة (Deep Link)
```

---

## 5. UI Components

| المكون | الملف | الملاحظات |
|----------|-------|-----------|
| **DailyReadingPage** | `pages/synaxarion/DailyReadingPage.tsx` | Hero: Date، Sections: Verses، Coptic Words، Synaxarion |
| **DateHeader** | `components/synaxarion/DateHeader.tsx` | عريض: Coptic Date + Gregorian Date، Occasion Badge، Navigation Arrows |
| **ScriptureSection** | `components/synaxarion/ScriptureSection.tsx` | إنجيل، بولس، كاثوليكون، إبركسيس، مزمور - كل في Card |
| **CopticWordsSection** | `components/synaxarion/CopticWordsSection.tsx` | كلمات قبطية: نص قبطي، ترجمة، نطق، Audio (Future) |
| **SynaxarionSection** | `components/synaxarion/SynaxarionSection.tsx` | قديسي اليوم، سيرة مختصرة، Link لصفحة كاملة |
| **CopticCalendarSidebar** | `components/synaxarion/CopticCalendarSidebar.tsx` | تقويم قبطي تفاعلي، موازي ميلادي، Feasts/Fasts Highlight |
| **DateNavigator** | `components/synaxarion/DateNavigator.tsx` | Arrows، Date Picker (Dual: Coptic/Gregorian)، Today Button |
| **ShareButtons** | `components/synaxarion/ShareButtons.tsx` | WhatsApp، Facebook، Twitter، Copy Link، Email |
| **VerseDisplay** | `components/synaxarion/VerseDisplay.tsx` | نص آية: Reference، Arabic، Coptic، Copy Button |
| **FeastBadge** | `components/synaxarion/FeastBadge.tsx` | Badge ملون للمناسبة: عيد سيدية (أحمر/ذهبي)، صوم (أرجواني)، قديس (أخضر) |

---

## 6. Frontend Implementation

### 6.1 Pages & Routes
```
/                                    → Daily Reading (اليوم)
/reading/:copticDate                 → قراءة تاريخ قبطي محدد (مثال: /reading/1740-1-15)
/reading/gregorian/:date             → قراءة تاريخ ميلادي (مثال: /reading/gregorian/2026-09-25)
/calendar                            → تقويم قبطي كامل
/calendar/:year/:month               → شهر قبطي محدد
/saint/:slug                         → صفحة قديس كاملة
/feast/:slug                         → صفحة عيد/صوم
/converter                           → محول قبطي ↔ ميلادي
```

### 6.2 State Management
```typescript
// stores/synaxarionStore.ts
interface SynaxarionState {
  // Current Reading
  currentReading: DailyReading | null;
  currentDate: { coptic: CopticDate; gregorian: Date };
  
  // Calendar
  calendarView: 'month' | 'year';
  selectedMonth: number; // Coptic Month
  selectedYear: number;  // Coptic Year
  
  // UI
  fontScale: number; // 1.0 - 2.0
  language: 'ar' | 'coptic' | 'both'; // Display Preference
  
  // Actions
  fetchReading: (copticDate: CopticDate) => Promise<void>;
  navigateDate: (direction: 'prev' | 'next' | 'today') => void;
  goToDate: (copticDate: CopticDate) => void;
  convertDate: (date: Date, from: 'gregorian' | 'coptic') => ConvertedDate;
  setFontScale: (scale: number) => void;
  setLanguage: (lang: 'ar' | 'coptic' | 'both') => void;
}
```

### 6.3 Data Structure (من Liturgy Content)
```typescript
// types/synaxarion.ts
interface DailyReading {
  date: {
    coptic: CopticDate;      // { year, month, day, monthName }
    gregorian: Date;
    dayOfWeek: string;       // بالعربي
  };
  occasion: Occasion | null; // عيد، صوم، نياحة، عادي
  
  scriptures: {
    gospel: ScriptureRef;     // { book, chapter, verses, textAr, textCoptic }
    pauline: ScriptureRef;
    catholic: ScriptureRef;
    praxis: ScriptureRef;     // إبركسيس
    psalm: ScriptureRef;
  };
  
  copticWords: CopticWord[]; // [{ coptic, arabic, transliteration, audioUrl? }]
  
  synaxarion: SynaxarionEntry[]; // [{ saintId, name, shortBio, feastType, iconUrl, detailUrl }]
  
  // للـ Sidebar
  calendarContext: {
    currentMonth: CopticMonth;
    feastsThisMonth: Feast[];
    fastsThisMonth: Fast[];
  };
}

interface CopticDate {
  year: number;      // 1740 ش
  month: number;     // 1-13 (توت، بابة، هاتور، كيهك، طوبة، أمشير، برمهات، برمودة، بشنس، باونة، أبيب، مسرى، نسيء)
  day: number;       // 1-30 (نسيء 5-6)
  monthName: string; // بالعربي
  monthNameCoptic: string; // بالقبطي
}
```

### 6.4 Coptic Calendar Algorithm (Shared Utility)
```typescript
// packages/utilities/src/coptic-calendar.ts
// Base: 29 أغسطس 284 م = 1 توت 1 ش (بداية التقويم القبطي - Diocletian Era)

const COPTIC_EPOCH = new Date(284, 7, 29); // 29 Aug 284 AD (Month 7 = August)

export function gregorianToCoptic(gregorian: Date): CopticDate {
  const diffDays = Math.floor((gregorian.getTime() - COPTIC_EPOCH.getTime()) / (1000 * 60 * 60 * 24));
  const copticYear = Math.floor(diffDays / 365.25) + 1;
  let dayOfYear = diffDays % 365;
  
  // الشهور القبطية: 12 شهر × 30 يوم + نسيء (5 أو 6 أيام)
  const months = [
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
    { name: 'النسيء', nameCoptic: 'Ⲛⲓⲥⲓ', days: isLeapCoptic(copticYear) ? 6 : 5 },
  ];
  
  let month = 0;
  while (dayOfYear >= months[month].days) {
    dayOfYear -= months[month].days;
    month++;
  }
  
  return {
    year: copticYear,
    month: month + 1,
    day: dayOfYear + 1,
    monthName: months[month].name,
    monthNameCoptic: months[month].nameCoptic,
  };
}

export function copticToGregorian(coptic: CopticDate): Date {
  // الحساب العكسي
  // ...
}

export function getCopticFeasts(year: number): Feast[] {
  // الأعياد السيدية الثابتة + المتحركة (تعتمد على القيامة)
  // القيامة: حسابية (Gauss Algorithm)
  // ...
}
```

---

## 7. Backend Implementation

### 7.1 Module Structure
```
synaxarion/
├── synaxarion.module.ts
├── controllers/
│   ├── daily-reading.controller.ts    # GET /daily، /reading/:date
│   ├── calendar.controller.ts         # GET /calendar، /feasts، /fasts
│   ├── saint.controller.ts            # GET /saints، /saint/:slug
│   └── converter.controller.ts        # POST /convert (Coptic ↔ Gregorian)
├── services/
│   ├── daily-reading.service.ts       # Aggregates من Liturgy Content
│   ├── coptic-calendar.service.ts     # Algorithm، Feasts، Fasts
│   ├── saint.service.ts               # Saint Profiles
│   └── date-converter.service.ts      # Conversion Logic
├── dto/
│   ├── daily-reading-response.dto.ts
│   ├── calendar-response.dto.ts
│   ├── saint-response.dto.ts
│   └── converter.dto.ts
└── synaxarion.module.ts
```

### 7.2 Key Endpoints
| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/api/synaxarion/daily` | قراءة اليوم (Auto: اليوم الحالي) |
| GET | `/api/synaxarion/daily/:copticDate` | قراءة تاريخ قبطي محدد (YYYY-M-D) |
| GET | `/api/synaxarion/daily/gregorian/:date` | قراءة تاريخ ميلادي (YYYY-MM-DD) |
| GET | `/api/synaxarion/calendar` | تقويم شهر/سنة قبطي مع أعياد/صوميات |
| GET | `/api/synaxarion/calendar/:year/:month` | شهر قبطي محدد |
| GET | `/api/synaxarion/saints` | قائمة القديسين (مع Search، Pagination) |
| GET | `/api/synaxarion/saints/:slug` | صفحة قديس كاملة |
| GET | `/api/synaxarion/feasts` | أعياد السنة (ثابتة + متحركة) |
| GET | `/api/synaxarion/fasts` | صوميات السنة |
| POST | `/api/synaxarion/convert` | Convert: Coptic ↔ Gregorian |
| GET | `/api/synaxarion/search` | بحث متقدم (Saint، Date، Occasion، Text) |

### 7.3 Data Aggregation (من Liturgy Content)
```typescript
// services/daily-reading.service.ts
export class DailyReadingService {
  async getDailyReading(copticDate: CopticDate): Promise<DailyReading> {
    // 1. Get Occasion (Feast/Fast/Saint)
    const occasion = await this.copticCalendar.getOccasion(copticDate);
    
    // 2. Get Scriptures من Liturgy Content (Katamaros/Readings)
    const scriptures = await this.liturgyContent.getReadingsForDate(copticDate, occasion);
    
    // 3. Get Coptic Words (من Agpeya/Liturgies)
    const copticWords = await this.liturgyContent.getCopticWordsForDate(copticDate);
    
    // 4. Get Synaxarion (Saint of the Day)
    const synaxarion = await this.liturgyContent.getSynaxarionForDate(copticDate);
    
    // 5. Build Response
    return {
      date: { coptic: copticDate, gregorian: this.copticToGregorian(copticDate) },
      occasion,
      scriptures,
      copticWords,
      synaxarion,
      calendarContext: await this.getCalendarContext(copticDate),
    };
  }
}
```

---

## 8. Database Requirements (Prisma - مشترك مع Liturgy)

```prisma
// نفس نماذج LiturgyContent مع إضافة فهارس للبحث
model LiturgyContent {
  id            String   @id @default(cuid())
  churchId      String
  church        Church   @relation(fields: [churchId], references: [id])
  
  titleAr       String
  titleCoptic   String
  titleEn       String?
  
  type          ContentType // SYNAXARION، KATAMAROS، READINGS، AGPEYA، إلخ
  
  // Coptic Calendar Binding
  copticMonth   Int?
  copticDay     Int?
  feastId       String?
  isRecurring   Boolean  @default(false)
  
  // Content - للنصوص الكتابية
  scriptureRef  String?  // "متى 5:1-12"
  scriptureTextAr   String?  @db.Text
  scriptureTextCoptic String? @db.Text
  
  // للكلمات القبطية
  copticWord    String?
  copticTranslation String?
  transliteration String?
  audioUrl      String?
  
  // للسنكسار
  saintName     String?
  saintBioAr    String?  @db.Text
  saintBioCoptic String? @db.Text
  saintIconUrl  String?
  saintPrayers  String?  @db.Text
  saintReferences String?
  
  // Structure
  sections      Json?
  bookmarks     Json?
  
  language      Language[] @default([AR, COPTIC])
  isActive      Boolean  @default(true)
  version       Int      @default(1)
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  createdBy     String
  
  @@index([churchId, type, isActive])
  @@index([copticMonth, copticDay, type]) // للقراءات اليومية
  @@index([saintName]) // للبحث بالقديس
  @@index([feastId])
}

model Feast {
  id          String   @id @default(cuid())
  churchId    String
  nameAr      String
  nameCoptic  String
  type        FeastType // LORDLY، MARIAN، SAINTS، FAST، OTHER
  
  // Fixed أو Moving (تعتمد على القيامة)
  isFixed     Boolean  @default(true)
  fixedMonth  Int?     // 1-13
  fixedDay    Int?     // 1-30
  
  // للـ Moving Feasts
  offsetFromEaster Int? // أيام من القيامة (سلبي = قبل، موجب = بعد)
  
  descriptionAr String? @db.Text
  descriptionCoptic String? @db.Text
  readings    Json?     // قراءات العيد
  iconUrl     String?
  color       String?   // للـ UI
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  @@index([churchId, type])
  @@index([fixedMonth, fixedDay])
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
| BR-SYN-01 | **Auto Daily**: الصفحة الرئيسية تظهر قراءة اليوم تلقائياً (بدون Parameters) |
| BR-SYN-02 | **Data Source**: جميع البيانات من `LiturgyContent` (Same DB as Liturgy) |
| BR-SYN-03 | **Dual Calendar**: كل مكان يعرض التاريخ → قبطي + ميلادي موازي |
| BR-SYN-04 | **Bilingual Content**: عربي + قبطي نص موازي، ليس ترجمة آلية |
| BR-SYN-05 | **Feast Calculation**: الأعياد المتحركة تحسب من القيامة (Gauss Algorithm) |
| BR-SYN-06 | **Leap Year**: السنة القبطية الكبيسة = النسيء 6 أيام (كل 4 سنوات إلا قرون غير مقسومة على 400) |
| BR-SYN-07 | **Midnight Switch**: القراءة تتغير في منتصف الليل (Africa/Cairo) |
| BR-SYN-08 | **Search Scope**: يشمل السير، الصلوات، الأيقونات، المراجع، التواريخ |
| BR-SYN-09 | **Coptic Font**: خط "New Athanasius" محمل، Fallback موجود |
| BR-SYN-10 | **No Audio (Phase 1)**: Audio للخطة المستقبلية فقط |

---

## 10. Validation (Zod Schemas)

```typescript
// schemas/synaxarion.ts
export const copticDateSchema = z.object({
  year: z.number().int().positive(),
  month: z.number().int().min(1).max(13),
  day: z.number().int().min(1).max(30).refine((day, ctx) => {
    // Validation لأيام الشهر (النسيء 5/6)
    return true; // Detailed check في Service
  }),
});

export const gregorianDateSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), // YYYY-MM-DD
});

export const searchSchema = z.object({
  q: z.string().optional(),           // Full-text search
  saint: z.string().optional(),       // Saint name/slug
  date: z.string().optional(),        // Coptic or Gregorian
  occasion: z.string().optional(),    // Feast/Fast name
  type: z.enum(['SAINT', 'FEAST', 'FAST', 'SCRIPTURE']).optional(),
  month: z.number().int().min(1).max(13).optional(),
  year: z.number().int().positive().optional(),
  page: z.number().int().positive().default(1),
  limit: z.number().int().min(1).max(100).default(20),
});

export type CopticDateInput = z.infer<typeof copticDateSchema>;
export type SearchInput = z.infer<typeof searchSchema>;
```

---

## 11. Edge Cases

| السيناريو | المعالجة |
|------------|----------|
| **النسيء (الشهر 13)** | 5 أيام (6 في الكبيسة)، Reading خاصة |
| **تاريخ قبل 284 م** | خطأ: "التقويم القبطي يبدأ من 284 م" |
| **سنة كبيسة قبطية** | كل 4 سنوات، إلا القرون غير مقسومة على 400 |
| **عيد متحرك في كبيسة** | يحسب من القيامة، القيامة تتأثر بالكبيسة |
| **بحث بلا نتائج** | Empty State مع اقتراحات: "جرب البحث بـ..." |
| **خط قبطي غير مدعوم** | Fallback: Noto Sans Coptic (Google Fonts) |
| **Deep Link لتاريخ قديم** | يعمل، يقرأ من قاعدة البيانات التاريخية |

---

## 12. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@church/ui-components` | DateHeader، ScriptureSection، CalendarSidebar، ShareButtons |
| `@church/liturgical-theming` | Seasonal Theming للصفحة |
| `date-fns` | Date Formatting، Locale (ar-EG) |
| `zod` | Validation |
| `@tanstack/react-query` | Caching، Prefetching للتواريخ المجاورة |
| `clsx` + `tailwind-merge` | Dynamic Classes |

---

## 13. Helpful Tools

| الأداة | الغرض |
|--------|-------|
| **Coptic Calendar References** | المراجع الكنسية للتحقق من التواريخ |
| **Gauss Easter Algorithm** | حساب القيامة للأعياد المتحركة |
| **Noto Sans Coptic Font** | Fallback Font |
| **Storybook** | Component Development |

---

## 14. Implementation Steps

| الخطوة | الوصف | التقدير |
|---------|-------|---------|
| 1 | Coptic Calendar Algorithm (Shared Utility) - Leap Years، Feasts، Fasts | 2 يوم |
| 2 | Prisma Models (Feast، Fast، LiturgyContent indexes) + Migration | 0.5 يوم |
| 3 | Daily Reading Service (Aggregation من LiturgyContent) | 2 يوم |
| 4 | Calendar Service (Month/Year View، Feasts/Fasts Highlight) | 1.5 يوم |
| 5 | Saint Service (Profiles، Search) | 1.5 يوم |
| 6 | Date Converter Service (Coptic ↔ Gregorian) | 1 يوم |
| 7 | Search Service (Full-text، Multi-criteria) | 2 يوم |
| 8 | Synaxarion Controller (Endpoints، DTOs، Validation) | 1.5 يوم |
| 9 | Frontend: Daily Reading Page (Hero، Sections، Sidebar) | 2.5 يوم |
| 10 | Frontend: Calendar (Interactive، Dual Dates، Navigation) | 2 يوم |
| 11 | Frontend: Saint Profiles، Feast Pages | 1.5 يوم |
| 12 | Frontend: Date Converter Tool | 1 يوم |
| 13 | Frontend: Advanced Search Page | 1.5 يوم |
| 14 | Integration Testing (All Dates، Feasts، Leap Years) | 2 يوم |
| 15 | E2E: Year Navigation، Feast Days، Converter Accuracy | 1.5 يوم |
| **المجموع** | | **~23 يوم** |

---

## 15. Testing

| نوع الاختبار | السيناريوهات |
|--------------|--------------|
| **Unit Tests** | Coptic Calendar: 100 سنة، Leap Years، Fixed/Moving Feasts، Easter Calculation |
| **Unit Tests** | Date Converter: Coptic→Gregorian، Gregorian→Coptic، Round-trip Accuracy |
| **Unit Tests** | Daily Reading Aggregation: Scriptures، Coptic Words، Synaxarion، Occasion |
| **Integration Tests** | API Endpoints: Daily، Calendar، Search، Converter، Saints |
| **E2E Tests** | Year Navigation: 1700-1800 ش، جميع المواسم، أعياد متحركة |
| **Accuracy Tests** | مقارنة مع مرجع كنسي رسمي (Red Book) لـ 10 سنوات |
| **Search Tests** | Full-text، Multi-criteria، Pagination، Highlighting |
| **Visual Regression** | Daily Page، Calendar، Saint Profile في جميع الثيمات الموسمية |

---

## 16. Dependencies

| الميزة | يجب أن تكتمل أولاً |
|---------|-------------------|
| **Daily Readings** | Liturgy Content (Data Source)، Coptic Calendar Algorithm، Liturgical Theming |
| **Calendar** | Coptic Calendar Algorithm، Liturgical Theming |
| **Search** | Daily Readings، Saint Data، Full-text Index |
| **Saint Profiles** | Liturgy Content (Synaxarion Type) |
| **Date Converter** | Coptic Calendar Algorithm |

---

## 17. Completion Criteria

- [ ] Coptic Calendar Algorithm: دقيق 100% لـ 200 سنة، Leap Years، Easter Calculation
- [ ] Daily Reading Page: Auto-load اليوم، جميع الأقسام (Scriptures، Coptic Words، Synaxarion)
- [ ] Dual Dates: كل مكان يظهر قبطي + ميلادي
- [ ] Bilingual: عربي + قبطي نص موازي في جميع الأقسام
- [ ] Calendar: Interactive، Month/Year، Feasts/Fasts Highlighted، Navigation
- [ ] Saint Profiles: سيرة، عيد، أيقونة، صلوات، مراجع، Link من Daily Reading
- [ ] Date Converter: Bidirectional، Accurate، Handles Leap Years
- [ ] Advanced Search: Saint، Date، Occasion، Text، Filters، Pagination
- [ ] Feast Calculation: Fixed + Moving (Easter-based) صحيحة
- [ ] Liturgical Theming: يطبق تلقائياً على الصفحة
- [ ] Unit Tests ≥ 95% Calendar Algorithm، 90% Services
- [ ] Accuracy: يتطابق مع المرجع الكنسي الرسمي (Red Book)

---

## 18. Future Improvements

- [ ] **Audio Readings** للآيات والكلمات القبطية
- [ ] **Daily Notification** (PWA Push، Email) للقراءة اليومية
- [ ] **Reading Plans** (خطة قراءة سنوية، صومية)
- [ ] **Parallel Translations** (إنجليزية، فرنسية، إلخ)
- [ ] **Commentary/Exegesis** للقراءات (آباء الكنيسة)
- [ ] **Mobile App** مع Offline Daily Reading
- [ ] **Widget/Embed** للمواقع الأخرى

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Synaxarion > Daily Readings*
