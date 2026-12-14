# Resource-Level Permissions - صلاحيات مستوى المورد

> **الميزة الفرعية**: Resource-Level Permissions
> **الميزة الرئيسية**: Users, Roles & Permissions
> **التطبيق**: Controller
> **الأولوية**: 🟡 Medium (Future Phase 2+)

---

## 1. Overview
نظام صلاحيات على مستوى المورد الفردي: معلم يرى فصله فقط، كنيسة ترى بيانات كنيستها فقط (Multi-tenancy).

---

## 2. Model

```typescript
interface ResourcePermission {
  permission: string;           // 'members:view'
  resourceType: 'class' | 'church' | 'family' | 'event';
  resourceId: string;           // UUID of the resource
  scope: 'own' | 'assigned' | 'all' | 'church';
  effect: 'ALLOW' | 'DENY';
}
```

---

## 3. Use Cases

| Scenario | Resource Permission |
|----------|---------------------|
| معلم يرى فصله فقط | `members:view` + resourceType: 'class' + resourceId: class-uuid + scope: 'own' |
| كنيسة ترى بيانات كنيستها | `members:view` + resourceType: 'church' + resourceId: church-uuid + scope: 'church' |
| أب اعتراف يرى مريديه فقط | `missing:view` + resourceType: 'family' + resourceId: family-uuid + scope: 'assigned' |

---

## 3. Implementation (Future)

```typescript
// Guard
@Injectable()
export class ResourcePermissionGuard implements CanActivate {
  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const resourceId = request.params.id;
    const resourceType = this.getResourceType(request.route.path);
    
    return this.resourcePermissionService.check(
      user.id,
      `${resourceType}:${request.method.toLowerCase()}`,
      resourceType,
      resourceId
    );
  }
}
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Users & Roles > Resource Permissions*
