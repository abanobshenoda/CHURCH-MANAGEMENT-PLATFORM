# Event Location - موقع الفعالية

> **الميزة الفرعية**: Event Location
> **الميزة الرئيسية**: Events Management
> **التطبيق**: Controller
> **الأولوية**: 🟡 High

---

## 1. Overview
إدارة موقع الفعالية: اسم نصي أو اختيار على Google Maps مع Search و Pin.

---

## 2. User Journey

```
1. Add Event Modal → Step 5: Location
2. Radio: "Add Location Name" أو "Choose on Google Maps"
3. إذا Maps: يفتح Modal مع Map، Search Box، Pin Placement
3. النتيجة: Latitude، Longitude، Place Name، Formatted Address
```

---

## 3. UI Components

| المكون | الملف |
|----------|-------|
| **LocationPicker** | `components/events/LocationPicker.tsx` |

---

## 4. Backend

```typescript
// dto/location.dto.ts
export class LocationDto {
  @IsString() @IsOptional() name?: string;
  @IsNumber() @IsOptional() latitude?: number;
  @IsNumber() @IsOptional() longitude?: number;
  @IsString() @IsOptional() placeId?: string; // Google Places ID
  @IsString() @IsOptional() formattedAddress?: string;
}
```

---

## 5. Required Packages

| الحزمة | الغرض |
|---------|-------|
| `@googlemaps/js-api-loader` | Google Maps Integration |

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Events > Location*
