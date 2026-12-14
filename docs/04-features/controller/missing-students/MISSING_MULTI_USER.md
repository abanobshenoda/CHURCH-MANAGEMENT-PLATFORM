# Missing Multi-User Assignment - تعيين متعددة المستخدمين للغياب

> **الميزة الفرعية**: Missing Multi-User Assignment
> **الميزة الرئيسية**: Missing Students Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
نظام تعيين مهمة غياب واحدة لعدة مستخدمين مع منطق "All Must Complete": المهمة لا تكتمل إلا إذا جميع المعينين ضغطوا "Mark Done".

---

## 2. Assignment Logic

| Role | Auto-assign Condition |
|------|----------------------|
| **Owner** | المنشئ (Current User) - Default |
| **Teacher** | إذا Member في فصل واحد → معلم ذلك الفصل |
| **Father of Confession** | إذا Member له أب اعتراف محدد |
| **Custom** | أي مستخدمين آخرين يضيفهم Owner |

---

## 3. All Must Complete Logic

```
Task Status: WAITING → IN_PROGRESS (على أول Start) → DONE (عند اكتمال جميع المعينين)

Flow:
1. Owner يبدأ المهمة → Status = IN_PROGRESS
2. كل معين يقوم بعمله (زيارة، مكالمة، رسالة)
3. كل معين يضغط "Mark Done" على المهمة
4. النظام يتحقق: هل جميع المعينين Done؟
   - نعم: Task Status = DONE ✅
   - لا: يظل IN_PROGRESS، يظهر من أكمل ومن لم يكمل
```

---

## 4. UI: Mark Done Confirmation

```
Modal على الضغط "Mark Done":
- "هل أكمل جميع المعينين المهمة؟"
- قائمة المعينين مع Checkbox Done Status
- مثال:
  ☑ أنت (Owner) - Done
  ☑ أحمد المعلم - Pending
  ☐ الأب بطرس - Pending
- Button: "تأكيد الإكمال" (Disabled حتى جميعهم Done)
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Missing Students > Multi-User*
