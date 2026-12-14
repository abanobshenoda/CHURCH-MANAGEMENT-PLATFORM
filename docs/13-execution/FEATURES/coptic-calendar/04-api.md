# 04 — طبقة الـ API (NestJS)

> ميزة: **خوارزمية التقويم القبطي** · فرع: `feat/shared-coptic-calendar`

**الهدف**: NestJS module كامل لهذه الميزة.

الهيكل المطلوب في `backend/nestjs-api/src/modules/`:

```
coptic-calendar/
├── coptic-calendar.module.ts
├── coptic-calendar.controller.ts
├── coptic-calendar.service.ts
├── dto/
│   ├── create-coptic-calendar.dto.ts
│   ├── update-coptic-calendar.dto.ts
│   └── query-coptic-calendar.dto.ts
└── guards/   (إن لزم — resource-level permission)
```

**الـ endpoints الأساسية**: `/api/v1/settings (تقويم)`

كل endpoint يجب أن يكون عليه:
- `@UseGuards(JwtAuthGuard, PermissionsGuard)` + `@Permissions('...')`
- `@ApiTags` / `@ApiOperation` ليعرفه Swagger
- Zod pipe للتحقق (لا `class-validator` على نفس الـ DTO)
- تسجيل في ActivityLog لأي عملية تعديل/حذف

```bash
bun run dev          # يشغّل الـ backend
```

Swagger: **http://localhost:3001/api/docs**

- **التوثيق المرجعي لهذه الميزة**: `docs/04-features/shared/utilities/OVERVIEW.md` — يحتوي الـ18 قسم (Business Rules، Validation، Edge Cases، Completion Criteria). راجعه قبل كل خطوة.
- **التفاصيل الفرعية**: مجلد `docs/04-features/shared/utilities/` — كل ملف فيه sub-feature
- **قواعد العمل**: `docs/04-features/BUSINESS_RULES.md`
- **نموذج البيانات**: `docs/02-database/DATABASE_SCHEMA.md` — ابحث باسم النموذج
- **العلاقات**: `docs/02-database/RELATIONSHIPS.md`
- **التحقق من التبعيات**: `docs/04-features/FEATURE_DEPENDENCY_MAP.md`

