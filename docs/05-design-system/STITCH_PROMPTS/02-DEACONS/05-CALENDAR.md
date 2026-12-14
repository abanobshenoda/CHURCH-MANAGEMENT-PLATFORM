# Stitch Prompt: Deacons Website - Calendar

## CONTEXT
- **Application**: Deacons Website
- **Screen**: Calendar (التقويم العام)
- **Route**: `/calendar`
- **User Role**: Public

## FUNCTIONALITY
- **Primary Purpose**: عرض أحداث الكنيسة، مواعيد القداسات، المناسبات
- **Key Actions**: 
  - Views: Month / Week / Day / Agenda
  - Event Sources: Church Events، Liturgical Calendar، Feasts/Fasts
  - Filters: Event Types
  - Subscribe: ICS Feed، Google Calendar، Outlook

## STITCH PROMPT FOR GENERATION
```
Create Public Calendar page for Deacons Website.

LAYOUT:
- PublicLayout + Main
- Header: View Selector (Month/Week/Day/Agenda)، Today، Date Picker، Filters، Subscribe Button
- Sidebar: Event Sources Checkboxes (Church Events، Liturgical، Feasts/Fasts، Personal إذا مسجل)
- Calendar Grid: FullCalendar-style
  * Month View: Day Cells مع Events ك Chips (Color Coded)
  * Click Event → Modal مع Details
  * Click Empty Date → Agenda View لهذا اليوم
- Agenda View: List Grouped by Date

SUBSCRIBE MODAL:
- Options: iCal Feed URL، Google Calendar Button، Outlook Button، Copy Link
- Instructions لكيفية الإضافة

LITURGICAL INTEGRATION:
- Feasts/Fasts: تظهر تلقائياً مع أيقونات مميزة
- Current Season: Highlight في Header
- Daily Readings Link: لكل يوم

RESPONSIVE: Mobile = Agenda/List، Tablet = Month Compact، Desktop = Full
THEMES: Standard + Liturgical Season Colors
ACCESSIBILITY: Keyboard Nav، Screen Reader Announcements
```