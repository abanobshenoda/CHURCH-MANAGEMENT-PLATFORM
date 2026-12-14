# Event Residents - صلاحيات تعديل الفعالية

> **الميزة الفرعية**: Event Residents (Edit Permissions)
> **الميزة الرئيسية**: Events Management
> **التطبيق**: Controller
> **الأولوية**: 🟡 High

---

## 1. Overview
نظام صلاحيات تعديل الفعالية: إذا مفعل → مستخدمين مختارين يمكنهم التعديل، وإلا Admin/Controller فقط.

---

## 2. User Journey

```
1. Add Event Modal → Step 6: Residents
2. Checkbox: "Residents can edit this event"
3. إذا Yes: Multi-select Users (Searchable)
4. فقط المستخدمين المختارين + Admin/Controller يمكنهم Edit
```

---

## 4. Backend

```typescript
// Prisma
model EventResident {
  id        String   @id @default(cuid())
  eventId   String
  event     Event    @relation(fields: [eventId], references: [id], onDelete: Cascade)
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  addedAt   DateTime @default(now())
  addedBy   String
  
  @@unique([eventId, userId])
}
```

---

## 5. Permission Check

```typescript
// guards/event-permissions.guard.ts
@Injectable()
export class EventPermissionsGuard implements CanActivate {
  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    const eventId = request.params.id;
    const userId = request.user.id;
    
    const event = await this.eventRepo.findById(eventId);
    if (!event.residentsEnabled) return request.user.roles.includes('CONTROLLER');
    
    const isResident = await this.eventResidentRepo.exists(eventId, userId);
    return isResident || request.user.roles.includes('CONTROLLER');
  }
}
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Events > Residents*
