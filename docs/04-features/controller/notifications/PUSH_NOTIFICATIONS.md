# Push Notifications - إشعارات المتصفح

> **الميزة الفرعية**: Push Notifications
> **الميزة الرئيسية**: Notifications
> **التطبيق**: Controller
> **الأولوية**: 🟢 Low (Optional)

---

## 1. Overview
إشعارات متصفح (Web Push) للمستخدمين المشتركين: Service Worker، VAPID Keys، Subscription Management.

---

## 2. Features

- **VAPID Keys**:生成和管理
- **Subscription**: طلب الإذن، حفظ Subscription في DB
- **Payload**: Title، Body، Icon، Actions، Data
- **TTL**: Time To Live للرسالة
- **Unsubscribe**: إدارة الاشتراكات

---

## 3. Implementation

```typescript
// Service Worker
self.addEventListener('push', (event) => {
  const data = event.data.json();
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: data.icon,
      actions: data.actions,
      data: data.data,
    })
  );
});
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Notifications > Push*
