# Task 06: Committee oversight
Depends on: [./task-05-notification-delivery.md](./task-05-notification-delivery.md)
Goal: اللجنة (الافتقاد) بتتابع المهام: تعيين، إكمال، تصعيد، وسجل تدقيق — من غير منطق أسماء لجان مكتوب في الكود (قرار G-005).

## Steps
- [ ] 1. Create branch: `git checkout -b phase-07/sub-02/task-06-committee-oversight` from the up-to-date main.
- [ ] 2. **اسأل Abanob**: هل المهمة الواحدة ليه **لجنة واحدة** ولا ممكن لجنتين (مثلاً الافتقاد + الغياب)؟ ده يحدد `ItifadTaskAssignment` (task-03) — **متحسمش لوحدك**.
- [ ] 3. **اسأله عن التصعيد**: بعد كام مرحلة بلا إكمال يتصعّد المهمة؟ (التوصية: 3 مراحل بلا إكمال → تصعيد لأعلى مسؤولية). **متحسمش لوحدك**.
- [ ] 4. **اسأله**: هل ليه حد أقصى للمهام الشغالة لكل عضو لجنة؟ (التوصية: لا حد في النطاق الحالي، إلا لو قال).
- [ ] 5. نفّذ `ItifadOversightService` بطرق: `getAssignedTasks(committeeId, filters)`، `completeTask(taskId, userId, notes)`، `escalateTask(taskId, userId, reason)`، `getTaskHistory(taskId)`.
- [ ] 6. **متعملش** `if (committee.slug === 'iftitad')` في أي مكان — العمل على `committeeId` + مصفوفة الصلاحيات من `phase-02/sub-03`.
- [ ] 7. كل إجراء (تعيين/إكمال/تصعيد) يسجّل في `ActivityLog` — للتدقيق.
- [ ] 8. UI في `apps/controller`: لوحة لجنة الافتقاد — قائمة المهام (حالة/أولوية/مستند)، أزرار إكمال/تصعيد، الفلاتر.
- [ ] 9. اختبر على حاوية الاختبار: مهمة → اكتملت → `ActivityLog`؛ مهمة → تصعيد بعد 3 مراحل → إشعار.
- [ ] 10. Verify: run tests, lint and type-check. All must pass. If anything fails, fix it, do not skip.
- [ ] 11. Commit with a clear message, merge into main, delete the branch locally and remotely.
- [ ] 12. Tick this task in docs/PROGRESS.md.
