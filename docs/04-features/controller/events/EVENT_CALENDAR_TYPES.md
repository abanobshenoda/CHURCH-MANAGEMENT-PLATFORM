# Event Calendar Types - أنواع تقويم الفعاليات

> **الميزة الفرعية**: Event Calendar Types
> **الميزة الرئيسية**: Events Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
نظام أنواع تقويم للفعاليات: كل نوع له لون، أيقونة، اسم، يستخدم في الفلترة، التقويم، والتقارير.

---

## 2. Features

- **CRUD**: إنشاء، قراءة، تحديث، حذف Calendar Types
- **Color Palette**: اختيار لون من Palette محددة أو Custom Hex
- **Icons**: Lucide Icon Names لكل نوع
- **System Types**: أنواع افتراضية محمية (لا حذف)
- **Sort Order**: ترتيب العرض في الفلاتر والتقويم

---

## 3. Default System Types

| Type | Name AR | Color | Icon | Description |
|------|---------|-------|------|-------------|
| **LITURGY** | ليتورجيا/قداس | `#DC2626` (أحمر) | `Church` | قداسات، صلوات |
| **MEETING** | اجتماع | `#2563EB` (أزرق) | `Users` | اجتماعات، مجالس |
| **CLASS** | درس/حصة | `#16A34A` (أخضر) | `BookOpen` | دروس، حلقات |
| **EVENT** | فعالية/احتفال | `#7C3AED` (بنفسجي) | `Calendar` | احتفالات، مناسبات |
| **FAST** | صوم | `#92400E` (بني/برتقالي) | `Sun` | صوميات، فترات صوم |
| **OTHER** | أخرى | `#6B7280` (رمادي) | `MoreHorizontal` | متنوعات |

---

## 4. UI: Calendar Type Manager

```
Calendar Types Modal (في Add Event Modal):
- List: كل Type مع Color Badge، Icon، Name، Actions (Edit/Delete)
- "Add New" Button → Modal:
  - Name AR/EN
  - Color Picker (Palette + Custom Hex)
  - Icon Selector (Lucide Icons Searchable)
  - Sort Order Number
- System Types: Disable Delete، Disable Name Edit
```

---

## 5. Usage in Event

- **Event Card**: Color Bar على اليسار، Icon في Header
- **Calendar View**: Event Dot بلون الـ Type
- **Filters**: Multi-select Calendar Types
- **Reports**: Group by Calendar Type

---

## 6. Backend

```prisma
model CalendarType {
  id          String   @id @default(cuid())
  churchId    String
  church      Church   @relation(fields: [churchId], references: [id])
  
  nameAr      String
  nameEn      String?
  nameCoptic  String?
  
  color       String   // Hex Color
  icon        String?  // Lucide Icon Name
  
  isSystem    Boolean  @default(false)
  sortOrder   Int      @default(0)
  
  events      Event[]
  
  @@index([churchId, isSystem])
}
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Events > Calendar Types*
