# 04 — طبقة الـ API (NestJS)

> ميزة: **نظام إدارة محتوى موقع الشمامسة** · فرع: `feat/deacons-cms`

**الهدف**: NestJS module كامل لهذه الميزة.

الهيكل المطلوب في `backend/nestjs-api/src/modules/`:

```
deacons-cms/
├── deacons-cms.module.ts
├── deacons-cms.controller.ts
├── deacons-cms.service.ts
├── dto/
│   ├── create-deacons-cms.dto.ts
│   ├── update-deacons-cms.dto.ts
│   └── query-deacons-cms.dto.ts
└── guards/   (إن لزم — resource-level permission)
```

**الـ endpoints الأساسية**: `/api/v1/pages, /api/v1/news`

كل endpoint يجب أن يكون عليه:
- `@UseGuards(JwtAuthGuard, PermissionsGuard)` + `@Permissions('...')`
- `@ApiTags` / `@ApiOperation` ليعرفه Swagger
- Zod pipe للتحقق (لا `class-validator` على نفس الـ DTO)
- تسجيل في ActivityLog لأي عملية تعديل/حذف

```bash
bun run dev          # يشغّل الـ backend
```

Swagger: **http://localhost:3001/api/docs**

- **التوثيق المرجعي لهذه الميزة**: `docs/04-features/deacons-website/cms/OVERVIEW.md` — يحتوي الـ18 قسم (Business Rules، Validation، Edge Cases، Completion Criteria). راجعه قبل كل خطوة.
- **التفاصيل الفرعية**: مجلد `docs/04-features/deacons-website/cms/` — كل ملف فيه sub-feature
- **قواعد العمل**: `docs/04-features/BUSINESS_RULES.md`
- **نموذج البيانات**: `docs/02-database/DATABASE_SCHEMA.md` — ابحث باسم النموذج
- **العلاقات**: `docs/02-database/RELATIONSHIPS.md`
- **التحقق من التبعيات**: `docs/04-features/FEATURE_DEPENDENCY_MAP.md`

