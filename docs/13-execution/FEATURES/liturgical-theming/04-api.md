# 04 — طبقة الـ API (NestJS)

> ميزة: **الثيم الطقسي (المواسم القبطية)** · فرع: `feat/shared-liturgical-theming`

**الهدف**: NestJS module كامل لهذه الميزة.

الهيكل المطلوب في `backend/nestjs-api/src/modules/`:

```
liturgical-theming/
├── liturgical-theming.module.ts
├── liturgical-theming.controller.ts
├── liturgical-theming.service.ts
├── dto/
│   ├── create-liturgical-theming.dto.ts
│   ├── update-liturgical-theming.dto.ts
│   └── query-liturgical-theming.dto.ts
└── guards/   (إن لزم — resource-level permission)
```

**الـ endpoints الأساسية**: `/api/v1/settings/theme`

كل endpoint يجب أن يكون عليه:
- `@UseGuards(JwtAuthGuard, PermissionsGuard)` + `@Permissions('...')`
- `@ApiTags` / `@ApiOperation` ليعرفه Swagger
- Zod pipe للتحقق (لا `class-validator` على نفس الـ DTO)
- تسجيل في ActivityLog لأي عملية تعديل/حذف

```bash
bun run dev          # يشغّل الـ backend
```

Swagger: **http://localhost:3001/api/docs**

- **التوثيق المرجعي لهذه الميزة**: `docs/04-features/shared/liturgical-theming/OVERVIEW.md` — يحتوي الـ18 قسم (Business Rules، Validation، Edge Cases، Completion Criteria). راجعه قبل كل خطوة.
- **التفاصيل الفرعية**: مجلد `docs/04-features/shared/liturgical-theming/` — كل ملف فيه sub-feature
- **قواعد العمل**: `docs/04-features/BUSINESS_RULES.md`
- **نموذج البيانات**: `docs/02-database/DATABASE_SCHEMA.md` — ابحث باسم النموذج
- **العلاقات**: `docs/02-database/RELATIONSHIPS.md`
- **التحقق من التبعيات**: `docs/04-features/FEATURE_DEPENDENCY_MAP.md`

