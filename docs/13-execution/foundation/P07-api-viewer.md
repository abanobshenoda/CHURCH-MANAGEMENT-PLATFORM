# P07 — رؤية الـ APIs واختبارها (Swagger / Scalar / Postman)

> **الهدف**: أي endpoint تكتبه تراه وتنفذه من واجهة، وتصدّره كـ collection تعمل مع فريقك.
> **هذا ما طلبته صراحة**: "أوصله بالـ Postman أو أي API interface أشوف منه الـ APIs".
> **الزمن الواقعي**: ساعتان.

---

## 1. ثلاث طبقات للرؤية

| الأداة |متى تستخدمها | التكلفة |
|---|---|---|
| **Swagger UI** `/api/docs` | أثناء الكتابة السريعة — يتولّد تلقائيًا من الأكواد | 0 |
| **Scalar** | واجهة أوضح، أفضل للتنفيذ اليومي والاستعراض | 0 |
| **Postman / Bruno** | collection محفوظة، بيئات، اختبارات runs، مشاركة | 0 (Bruno مفتوح بالكامل) |

**التوصية**: Swagger للتوليد + **Bruno** أو Postman للاستخدام اليومي. Swagger UI جيد لكنه بطيء مع مئات الـ endpoints — ومشروعنا فيه 18 module.

---

## 2. Swagger — التوليد الصحيح

لكل controller:
```ts
@ApiTags('members')
@ApiBearerAuth()
@Controller('members')
export class MembersController {
  @Get()
  @ApiOperation({ summary: 'List members with filters' })
  @ApiOkResponse({ type: MemberListResponseDto })
  findAll(@Query() query: QueryMembersDto) { /* ... */ }
}
```

لكل DTO — الحقول بدون `@ApiProperty` لا تظهر في Swagger:
```ts
export class CreateMemberDto {
  @ApiProperty({ example: 'مينا', description: 'الاسم الأول' })
  firstName: string;
}
```

> **الخطأ الأكثر تكرارًا**: DTO بدون `@ApiProperty` → Swagger يعرض `object` فارغ → لا أحد يعرف ماذا يرسل. اجعل `@ApiProperty` إلزاميًا بقاعدة مراجعة.

---

## 3. Scalar — نفس المواصفات بواجهة أفضل

`main.ts` أضف:
```ts
import { apiReference } from '@scalar/nestjs-api-reference';
// ...
app.use('/api/api-ref', apiReference({ content: doc }));
```

```bash
bun add @scalar/nestjs-api-reference
```

> اسم الحزمة الصحيح **`@scalar/nestjs-api-reference`** والدالة **`apiReference`** — وليسا `@scalar/nestjs-api` / `serveScalar`. (توثيقات كثيرة على الإنترنت قديمة.)
> NestJS يوفّر تلقائيًا المواصفات الخام على `/api/docs-json` و `/api/docs-yaml` عندما يكون مسار Swagger `api/docs`.

→ **http://localhost:3001/api/api-ref**

> عندك **نفس** مواصفات OpenAPI في مكانين. لا توثّق مرتين — التوليد من نفس الـ `doc`.

---

## 4. Postman — استيراد تلقائي من OpenAPI

1. افتح Postman → **Import** → **Link**
2. الصق: `http://localhost:3001/api/docs-json`
3. Postman يولّد Collection كاملة بكل الـ endpoints والـ DTOs.

**إعداد المتغيرات** (لا تكتب localhost في 300 طلب):

Collection → Variables:
```
baseUrl   = http://localhost:3001
token     = (فارغ حتى تسجيل الدخول)
```

كل الطلب: `{{baseUrl}}/api/v1/members` و Authorization = `Bearer {{token}}`

**تعبئة التوكن تلقائيًا** — في `/auth/login` تبويب **Tests**:
```js
const body = pm.response.json();
if (body?.accessToken) pm.collectionVariables.set('token', body.accessToken);
pm.test("200 on login", () => pm.response.to.have.status(200));
```

**Environment**: أنشئ `Local` (localhost) و `Staging` لاحقًا — نفس الـ Collection، بيئة مختلفة.

> Postman مجاني: 25 طلب API/يوم في الخطة المجانية تكفي للتنفيذ اليدوي المحلي. لو تجاوزت: **Bruno** مفتوح المصدر بالكامل وبدون حساب.

---

## 5. Bruno (بديل مفتوح بالكامل — موصى به لمشروعك)

Bruno ليس حزمة تُثبَّت داخل المشروع: **تطبيق سطح مكتب** + CLI منفصل.

1. ثبّت التطبيق من `https://www.usebruno.com/downloads`
2. الـ CLI (اختياري، للاستيراد الآلي و CI):
```bash
bun add -g @usebruno/cli
bru --version
```

Bruno يخزّن الـ requests كملفات نصية داخل المستودع:
```
apis/
├── bruno.json
├── auth/
│   ├── login.yml
│   └── refresh.yml
└── members/
    ├── list.yml
    └── create.yml
```

**هذه ميزة كبيرة**: الـ requests تدخل Git، تُراجع، وتُشارك — بعكس Postman الذي يخزنها في حسابه السحابي. لمشروع توثيقه كامل، Bruno أنسب.

**استيراد من مواصفات المشروع مباشرة**:
```bash
bru import openapi \
  --source http://localhost:3001/api/docs-json \
  --output ./apis \
  --collection-name "church-management" \
  --group-by tags
```
أو من التطبيق: `Collection → Import → OpenAPI → URL`.

**تشغيل المجموعة كاملًا آليًا** (هذا يصبح اختبار تكامل سريع):
```bash
bru run --env local
```

> `bun add -g` استثناء نادر مسموح به هنا — الأداة تُستخدم من الخارج وليست جزءًا من التطبيق. لا تكرره مع حزم أخرى.

---

## 6. قائمة اختبارات يدوية إلزامية لكل endpoint

ضعها في `apis/CHECKLIST.md` واملأها أثناء العمل:

| الحالة | متوقع | ✔ |
|---|---|---|
| طلب صحيح كامل | 200/201 + payload صحيح | |
| بدون Authorization | 401 + رسالة مفهومة | |
| token منتهي | 401 (وعلى العميل أن يجرّب refresh) | |
| صلاحية ناقصة | 403 | |
| حقل مطلوب ناقص | 400 + اسم الحقل بالعربي/الإنجليزي | |
| حقل زائد غير معروف | 400 (`forbidNonWhitelisted`) | |
| قيمة مكررة (unique) | 409 أو 400 — **مunit عبر المشروع** | |
| id غير موجود | 404 وليس 500 | |
| id بصيغة غير صحيحة | 400 وليس 500 | |
| حذف soft ثم list | لا يظهر | |

> **404 بدل 500** عند id غير موجود — أكثر خطأ يقع فيه من يبني APIs لأول مرة: Prisma يرمي `P2025` و NestJS يحوّله 500. عالجها في `GlobalExceptionFilter`.

---

## 7. توليد أنواع TypeScript من المواصفات

`packages/api-types`:
```bash
bun add -d openapi-typescript
```
`packages/api-types/package.json`:
```json
"scripts": { "generate": "openapi-typescript http://localhost:3001/api/docs-json -o src/generated/index.ts" }
```

```bash
# الـ backend شغّال
bun run generate:types
```

> **هذا يمنع أكثر مشكلة في مشروع فيه frontend و backend منفصلان**: أنواع الواجهة لا تطابق الـ API فعلًا. التوليد آلي، وأي اختلاف يظهر كخطأ TypeScript فورًا.

---

## 8. commit

```bash
git add apis backend/nestjs-api/src packages/api-types
git commit -m "feat(api): add swagger scalar and openapi type generation"
git push origin develop
```

---

## بوابة إنهاء P07

- [ ] Swagger يعرض health endpoint بـ DTO ظاهر (ليس object فارغ)
- [ ] Scalar يفتح ويعرض نفس المواصفات
- [ ] Collection مستورَدة من `http://localhost:3001/api/docs-json` وتنفّذ طلبًا فعليًا
- [ ] `bun run generate:types` أنتج `packages/api-types/src/generated/index.ts` غير فارغ
- [ ] `apis/CHECKLIST.md` موجود وستُستخدم لكل ميزة

**التالي**: `P08-nextjs-scaffold.md`
