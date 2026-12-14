# In-App Notifications - الإشعارات داخل التطبيق

> **الميزة الفرعية**: In-App Notifications
> **الميزة الرئيسية**: Notifications
> **التطبيق**: Controller
> **الأولوية**: 🟠 High

---

## 1. Overview
مركز إشعارات فوري (Real-time) في Header: Socket.IO، تجميع، Read/Unread، إجراءات.

---

## 2. Features

- **Real-time**: Socket.IO للاشعارات الفورية
- **Notification Center**: Dropdown في Header مع قائمة
- **Grouping**: إشعارات متشابهة في فترة قصيرة → مجمعة
- **Actions**: كل إشعار له Action (Navigate، Dismiss، Mark Read)
- **Categories**: Attendance، Grades، Missing، Events، System، Messages

---

## 3. UI

```
Header Notification Bell:
- Badge: Unread Count
- Dropdown: List مع Tabs (All، Unread، Archived)
- كل Item: Icon، Title، Time، Action Button
- "Mark All Read" Button
```

---

## 4. Backend

```typescript
// Socket.IO Gateway
@WebSocketGateway({ cors: true })
export class NotificationsGateway {
  @SubscribeMessage('subscribe')
  handleSubscribe(client: Socket, userId: string) {
    client.join(`user:${userId}`);
  }
  
  async sendNotification(userId: string, notification: Notification) {
    this.server.to(`user:${userId}`).emit('notification', notification);
  }
}
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Notifications > In-App*
