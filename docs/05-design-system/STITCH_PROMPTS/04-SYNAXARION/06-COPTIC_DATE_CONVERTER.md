# Stitch Prompt: Synaxarion - Coptic Date Converter

## CONTEXT
- **Application**: Synaxarion Website
- **Screen**: Coptic Date Converter (محول التواريخ القبطية/الميلادية/الهجرية)
- **Route**: `/converter` أو Modal في Header
- **User Role**: Public

## FUNCTIONALITY
- **Primary Purpose**: تحويل التواريخ بين التقويمات الثلاثة (قبطي، ميلادي، هجري)
- **Key Actions**: 
  - تحويل فوري بين التقويمات
  - تحويل دفعي (Bulk) من قائمة تواريخ
  - عرض التقويم القبطي للشهر/السنة
  - حفظ التحويلات المفضلة

## LAYOUT STRUCTURE
- **Layout**: PublicLayout أو Modal
- **Header**: Title، Language Switcher، Theme Toggle
- **Main**: Three-Column Converter (Coptic | Gregorian | Hijri)
- **Sidebar**: Coptic Calendar Mini، Saved Conversions، Help

## STITCH PROMPT FOR GENERATION

```
Create Coptic Date Converter for Synaxarion Website.

LAYOUT:
- PublicLayout أو Modal (Size: xl)
- Header: "محول التواريخ القبطية" + Close (إذا Modal)

MAIN CONVERTER (Three Columns، Gap-6، Equal Width):
- كل Column: Card (bg-secondary، Border، Rounded-xl، p-6)
- Column Header: Flex Items-center Justify-between
  * Icon + Title: 
    - Coptic: CrossIcon + "القبطي" (Gold Accent)
    - Gregorian: CalendarIcon + "الميلادي" (Blue Accent)
    - Hijri: MoonIcon + "الهجري" (Green Accent)
  * Copy Button: "نسخ" + CopyIcon
- Input Fields (حسب التقويم):
  * Coptic: Year (Number، 1-10000)، Month (Select 1-13 مع أسماء: توت، بابة، هاتور...)، Day (Number 1-30، 13th Month=5/6)
  * Gregorian: DatePicker (Single Date، Year/Month/Day Inputs)
  * Hijri: Year (Number)، Month (Select 1-12 مع أسماء)، Day (Number 1-29/30)
- Auto-convert: على أي تغيير → يملأ الحقول الأخرى فوراً
- Validation: Invalid Dates → Red Border + Error Message

BULK CONVERTER (Accordion، أسفل Converter):
- Textarea: "أدخل التواريخ (سطر لكل تاريخ)"
  * Format Detection: Auto-detect (Coptic: Y-M-D، Gregorian: Y-M-D، Hijri: Y-M-D)
  * أو Format Selector: Radio (Coptic/Gregorian/Hijri)
- Button: "تحويل الكل" → Progress → Results Table
- Results Table:
  * Columns: Input، Coptic، Gregorian، Hijri، Status
  * Export: Excel، CSV، Copy All

COPTIC CALENDAR MINI (Sidebar):
- Current Month Grid (7x6)
- Highlighted: Today، Feasts (Gold Dot)، Fasts (Brown Dot)، Saints (Red Dot)
- Navigation: Prev/Next Month، Year Selector
- Click Day → يملأ Converter

SAVED CONVERSIONS (LocalStorage، Sidebar):
- List: "29 طوبة 1742 = 29 يناير 2026 = 10 رجب 1447"
- Actions: Copy، Delete، Load to Converter

HELP SECTION (Accordion):
- شرح التقويم القبطي (13 شهر، 30 يوم + نسيء)
- أسماء الأشهر القبطية مع المعاني
- خوارزمية التحويل (مبسط)
- Links: Wiki، 공식 Documentation

RESPONSIVE:
- Mobile: Columns = Stacked (Tabs: Coptic | Gregorian | Hijri)
- Tablet: 2 Columns + 1 Stacked
- Desktop: 3 Columns

RTL/LTR: RTL Default
THEMES: Standard + Liturgical (Seasonal Accents)
ACCESSIBILITY: DatePicker Keyboard Nav، Screen Reader للتواريخ، Live Region للنتائج
```