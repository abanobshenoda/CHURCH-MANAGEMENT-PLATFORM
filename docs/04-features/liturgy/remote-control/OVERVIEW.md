# Liturgy Remote Control - التحكم عن بعد

> **الميزة الفرعية**: Remote Control
> **الميزة الرئيسية**: Liturgy Presentation
> **التطبيق**: Liturgy
> **الأولوية**: 🔴 Critical

---

## 1. Overview
تحكم في العرض الليتورجي من جهاز محمول (موبايل/تابلت) عبر الشبكة المحلية: تنقل، تكبير خط، قفز لأقسام، عرض Thumbnails.

---

## 2. Connection

- **Local Network Only**: لا إنترنت مطلوب
- **Connection**: QR Code على شاشة العرض → يمسح بالموبايل → يفتح Remote UI
- **Protocol**: WebSocket أو HTTP Polling على Local IP
- **Authentication**: Session Token مؤقت (ينتهي بانتهاء الجلسة)

---

## 3. Remote UI Features

| Feature | Description |
|---------|-------------|
| **Thumbnail Navigation** | Grid من Thumbnails للصفحات/الأقسام، Tap = Jump |
| **Section Jump** | أزرار لأقسام رئيسية: قداس، إنجيل، تسبحة، أجبية، قراءات |
| **Navigation** | Previous/Next، First/Last، Page Number Input |
| **Font Scale** | A+/A-/Reset، يطبق على جميع الشاشات فوراً |
| **High Contrast Toggle** | On/Off لجميع الشاشات |
| **Display Mode** | Full/Split/Ticker/Camera |
| **Auto-Advance Control** | Start/Stop، Speed Slider |
| **Connection Status** | Indicator: Connected/Disconnected، Reconnect Button |

---

## 4. Technical

- **WebSocket Server**: على نفس الجهاز (Port عشوائي)
- **BroadcastChannel**: يبث الأوامر للشاشات الثانوية
- **Fallback**: HTTP Long Polling إذا WebSocket غير مدعوم
- **QR Code**: يحتوي على `ws://<local-ip>:<port>/remote?token=<session-token>`

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Liturgy > Remote Control*
