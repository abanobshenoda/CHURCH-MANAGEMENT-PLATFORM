# Liturgy Multi-Screen - متعدد الشاشات

> **الميزة الفرعية**: Multi-Screen Support
> **الميزة الرئيسية**: Liturgy Presentation
> **التطبيق**: Liturgy
> **الأولوية**: 🔴 Critical

---

## 1. Overview
دعم 3+ شاشات متزامنة: شاشة رئيسية، شاشة ترجمة، شاشة كاميرا/بروجكتور، مع مزامنة عبر BroadcastChannel.

---

## 2. Screen Configurations

| Screen | Role | Content | Typical Setup |
|--------|------|---------|---------------|
| **Screen 1 (Primary)** | Main | Arabic Text، Large Font (48px+)، High Contrast | أمام الكاهن |
| **Screen 2 (Secondary)** | Translation | Coptic Text، Font 36px، High Contrast | للشعب |
| **Screen 3 (Tertiary)** | Camera/Overlay | Camera Feed أو نفس Screen 1 | بروجكتور/شاشة كبيرة |

---

## 3. Sync Mechanism

- **BroadcastChannel API**: Primary Screen يبث Actions (Navigate، Font Scale، High Contrast)
- **Secondary Screens**: تستقبل وتطبق فوراً (< 50ms latency)
- **Independent Config**: كل شاشة لها Font Scale، Contrast، Display Mode خاص

---

## 4. UI: Screen Config Panel

```
Screen Config Modal:
- Detect Screens Button
- Grid: Screen 1/2/3 مع Dropdowns:
  * Assigned Content: Primary / Secondary / Camera / Custom
  * Font Scale: Slider (0.8 - 2.0)
  * High Contrast: Toggle
  * Orientation: Landscape / Portrait
- Apply to All / Individual
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Liturgy > Multi-Screen*
