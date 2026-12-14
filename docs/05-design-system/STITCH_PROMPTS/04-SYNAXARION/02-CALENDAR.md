# Stitch Prompt: Synaxarion - Calendar View

## CONTEXT
- **Application**: Synaxarion Website
- **Screen**: Calendar (التقويم القبطي)
- **Route**: `/calendar`، `/calendar/[year]/[month]`
- **User Role**: Public

## FUNCTIONALITY
- **Primary Purpose**: عرض السنة القبطية كاملة مع الأعياد، الصوم، القديسين
- **Key Actions**: 
  - Month/Year Navigation
  - Views: Month Grid / Year Overview / Agenda List
  - Filters: Feasts، Fasts، Saints
  - Date Conversion (Coptic ↔ Gregorian ↔ Hijri)
  - Click Day → Daily Readings

## STITCH PROMPT FOR GENERATION
```
Create Coptic Calendar page for Synaxarion Website.

LAYOUT:
- PublicLayout + Main
- Header: "التقويم القبطي" + View Selector (Month/Year/Agenda) + Year/Month Navigator + Today Button + Converter Button
- Sidebar (Collapsible): Filters (Feasts، Fasts، Saints، Personal Events إذا مسجل) + Mini Gregorian Calendar

MONTH VIEW (Default):
- Grid: 7 Columns (سبت - جمعة للـ RTL)، 6 Rows
- Day Cell: Min-h-[100px]، Relative، Border، Hover:bg-tertiary
  * Coptic Day Number: Top-right (RTL)، Label-md، Current: bg-primary text-inverse
  * Gregorian Date: Top-left، Label-xs، Text-tertiary
  * Events: Flex-col Gap-1، Max 3 + "+N"
    - Event Chip: h-5، px-2، Rounded، Text-xs، bg=Type Color، Truncate
    - Types: Feast (Gold)، Fast (Brown)، Saint (Red)، Personal (Blue)
  * Click Day → Daily Readings Page (/readings/[copticDate])
- Week Headers: سبت، أحد، اثنين، ثلاثاء، أربعاء، خميس، جمعة
- Month/Year Header: Coptic Month Name + Year (Display-md)، Gregorian Range

YEAR VIEW:
- Grid: 13 Months (4 cols lg:grid-cols-4 Gap-4)
- Month Card: bg-secondary، Border، Rounded-xl، p-4
  * Header: Coptic Month Name + Gregorian Range
  * Mini Grid: 7x6 صغير، Days ك Dots
  * Dots Color: Feast=Gold، Fast=Brown، Saint=Red
  * Click Month → Month View

AGENDA VIEW:
- List Grouped by Coptic Month
- Month Header: Heading-md، Gregorian Range
- Days: List مع Events، Click → Daily Readings

FILTERS SIDEBAR:
- Checkboxes: Feasts، Fasts، Saints
- Legend: Color Dots مع Labels
- Personal Events: إذا مسجل دخول

DATE CONVERTER MODAL (من Header Button):
- Three Columns: Coptic | Gregorian | Hijri
- Each: Input مع Calendar Picker، Auto-convert على Change
- Copy Buttons لكل Format
- Bulk Convert: Textarea (One per line) → Table Results

NAVIGATION:
- Month: Prev/Next Buttons، Year Dropdown، Month Dropdown
- Year: Prev/Next Year Buttons
- Today Button: Jump to Current Month

RESPONSIVE:
- Mobile: Month = List/Agenda، Year = Stacked Cards، Navigation = Bottom Bar
- Tablet: Month Grid Compact
- Desktop: Full Grid

THEMES:
- Standard + Liturgical (Current Season Highlight)
- High Contrast: Cell Borders سميكة، Event Chips عالية التباين

RTL/LTR:
- RTL: Week Starts Saturday، Day Numbers Right
- LTR: Week Starts Sunday

ACCESSIBILITY:
- Keyboard: Arrow Keys Navigate Days، Enter Open Day
- Screen Reader: Announces Current Month، Events per Day
- Focus Visible على Day Cells
```