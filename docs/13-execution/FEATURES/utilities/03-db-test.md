# 03 — اختبار قاعدة البيانات

> ميزة: **الأدوات المشتركة (تواريخ، تحقق، تصدير)** · فرع: `feat/shared-utilities`

**الهدف**: إثبات أن البيانات صحيحة قبل كتابة أي API.

اختبارات يجب أن تغطي:
1. **Constraints**: رفض القيم المكررة، رفض null في حقل مطلوب.
2. **Relations**: حذف والد لا يترك أطفال معلّقين (تأكد من `onDelete` الصحيح).
3. **Soft delete**: السجل المحذوف soft لا يظهر في الاستعلامات الافتراضية ويظهر في الاسترجاع.
4. **Indexes**: `EXPLAIN ANALYZE` على أكثر استعلامين استخداماً — يجب ألا يكون Seq Scan على جدول كبير.
5. **Transactions**: عملية متعددة الخطوات تنجح كاملة أو ترتد كاملة.

```bash
# فحص حي عبر psql داخل الحاوية
docker compose exec postgres psql -U church_user -d church_db

-- مثال: فحص الفهارس
\di+

-- مثال: فحص قيد التكرار
SELECT column_name, constraint_name FROM information_schema.table_constraints
WHERE table_name = 'related_table';
```

**Unit test (Prisma + Vitest/Jest)** في `backend/nestjs-api/test/db/`:

```ts
it('rejects duplicate الأدوات المشتركة (تواريخ، تحقق، تصدير)', async () => {
  await prisma.x.create({ data: baseData });
  await expect(prisma.x.create({ data: baseData })).rejects.toThrow(/Unique|P2002/);
});
```

**بوابة الخروج**: لا تنتقل للـ API قبل نجاح كل اختبارات قاعدة البيانات.

**مرجع**: `docs/09-testing/TESTING_STRATEGY.md` · `docs/02-database/DATA_INTEGRITY.md`

