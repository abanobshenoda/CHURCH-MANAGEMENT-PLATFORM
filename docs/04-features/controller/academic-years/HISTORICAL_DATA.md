# Historical Data Preservation - الحفاظ على البيانات التاريخية

> **الميزة الفرعية**: Historical Data Preservation
> **الميزة الرئيسية**: Academic Years & Periods
> **التطبيق**: Controller
> **الأولوية**: 🔴 Critical

---

## 1. Overview
ضمان عدم حذف البيانات التاريخية، أرشفة السنوات السابقة، إمكانية الاستعلام بأي سنة سابقة.

---

## 2. Rules

- **No Delete**: لا يمكن حذف سنة دراسية فيها بيانات
- **Archive Only**: سنة منتهية → Archive (Status = ARCHIVED)
- **Query Any Year**: Year Switcher في Header يسمح بالاستعلام بأي سنة
- **Data Integrity**: جميع البيانات (Members، Grades، Attendance، Exams) مرتبطة بالسنة وتبقى سليمة

---

## 3. Implementation

```typescript
// Archive Action
async archiveYear(yearId: string, userId: string) {
  const year = await this.yearRepo.findById(yearId);
  
  // Check dependencies
  const hasData = await this.checkYearDependencies(yearId);
  if (!hasData) throw new BadRequestException('لا توجد بيانات للأرشفة');
  
  // Soft Archive
  await this.yearRepo.update(yearId, { 
    status: 'ARCHIVED',
    archivedAt: new Date(),
    archivedBy: userId,
  });
  
  // Audit
  await this.auditLogService.log({ action: 'YEAR_ARCHIVED', entityId: yearId, userId });
}
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 03 - Feature Catalog | Controller > Academic Years > Historical Data*
