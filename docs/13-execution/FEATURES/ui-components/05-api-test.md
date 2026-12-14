# 05 — اختبار الـ API

> ميزة: **مكتبة مكونات الواجهة المشتركة** · فرع: `feat/shared-ui-components`

**الهدف**: رؤية الـ APIs تعمل، من وجهتين.

**1) يدوياً — Swagger (الأسرع):** افتح http://localhost:3001/api/docs ونفّذ كل endpoint.

**2) يدوياً — Scalar / Postman:** Swagger UI خفيف؛ للـ collections المستخدمة يومياً:
- **Scalar** (مجاني، UI أوضح): استورد `http://localhost:3001/api/docs-json`
- **Postman** (مجاني حتى 25 طلب/يوم بدون بطاقة): استورد نفس الـ OpenAPI JSON → يتحوّل لـ Collection تلقائياً. ضع `{{baseUrl}}` = `http://localhost:3001` و`{{token}}` من `/auth/login`.

**3) آلياً — Integration tests (supertest):** `backend/nestjs-api/test/`

```ts
it('POST /لا API — مكتبة داخل packages/ui-components creates and returns 201', async () => {
  const res = await request(app.getHttpServer())
    .post('/لا API — مكتبة داخل packages/ui-components').set('Authorization', `Bearer ${token}`).send(validPayload);
  expect(res.status).toBe(201);
});
```

**اختبارات إلزامية لكل ميزة:**
| الحالة | المتوقع |
|---|---|
| بدون token | `401` |
| token صحيح وصلاحية غير موجودة | `403` |
| payload ناقص | `400` + رسالة خطأ مفهومة بالعربي |
| قيمة مكررة | `409` أو `400` (متسق عبر المشروع) |
| id غير موجود | `404` |
| حذف soft | `200` ثم لا يظهر في القائمة |

**بوابة الخروج**: لا UI قبل نجاح كل الـ tests. **مرجع**: `docs/09-testing/INTEGRATION_TESTING.md`

