# Missing Repeat Patterns - أنماط تكرار مهام الغياب

> **الميزة الفرعية**: Missing Repeat Patterns
> **الميزة الرئيسية**: Missing Students Management
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
أنماط تكرار لمهام الغياب: Weekly، Bi-weekly، Monthly، Yearly، Custom مع Days Checkboxes و End Date.

---

## 2. Pattern Types

| Pattern | Parameters | Example |
|---------|-----------|---------|
| **Weekly** | Days Checkboxes (Sun-Sat) | كل أحد وأربعاء |
| **Bi-weekly** | Days Checkboxes + كل أسبوعين | كل اثنين جمعة |
| **Monthly** | Day of Month (1-30) | يوم 15 من كل شهر |
| **Yearly** | Month + Day | ذكرى سنوية |
| **Custom** | RRULE String | أنماط معقدة |

---

## 3. UI: Repeat Section في Task Modal

```
Repeat Section:
- Radio: Does Not Repeat / Weekly / Bi-weekly / Monthly / Yearly / Custom
- Weekly/Bi-weekly: Checkboxes Sun-Sat
- Monthly: Day of Month (1-30)
- Yearly: Month + Day
- Custom: RRULE Textarea
- End Date: Optional Date Picker (Final Repeat Date)
```

---

## 4. Generation Logic

```typescript
// يستخدم نفس محرك التكرار في Events (rrule)
function generateRepeatTasks(parentTask: MissingTask, range: DateRange): MissingTask[] {
  const occurrences: MissingTask[] = [];
  let currentDate = parentTask.date;
  
  while (currentDate <= (parentTask.repeatEndDate || range.end)) {
    if (matchesPattern(currentDate, parentTask.repeatPattern)) {
      occurrences.push(createChildTask(parentTask, currentDate));
    }
    currentDate = getNextDate(currentDate, parentTask.repeatPattern);
  }
  return occurrences;
}
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Missing Students > Repeat Patterns*
