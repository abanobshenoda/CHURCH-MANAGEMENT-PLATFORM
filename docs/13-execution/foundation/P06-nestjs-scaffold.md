# P06 — NestJS Backend: الهيكل الأولي

> **الهدف**: خادم NestJS يعمل على `http://localhost:3001` مع Swagger و health check و اتصال Prisma ناجح.
> **مرجع**: `docs/01-architecture/PROJECT_STRUCTURE.md` §4 · `docs/01-architecture/SYSTEM_ARCHITECTURE.md`
> **الزمن الواقعي**: يوم.

---

## 1. الإنشاء

> **لا تكتب الهيكل يدويًا.** `nest new` يولّد إعدادات أدق (nest-cli.json, tsconfig صحيح, test setup جاهز).

```bash
cd backend
bunx nest new nestjs-api --package-manager bun
cd nestjs-api
```

ثم نقل الملفات الموجودة في `docs/01-architecture/PROJECT_STRUCTURE.md` §4 كمخطط، لا كنسخ:

```
src/
├── app.module.ts
├── main.ts
├── common/
│   ├── filters/global-exception.filter.ts
│   ├── pipes/zod-validation.pipe.ts
│   ├── interceptors/{logging,transform}.interceptor.ts
│   ├── middleware/request-id.middleware.ts
│   ├── guards/            # يضاف مع ميزة authentication
│   └── decorators/
├── config/
│   ├── app.config.ts
│   ├── database.config.ts
│   └── env.validation.ts
├── prisma/
│   ├── prisma.module.ts
│   └── prisma.service.ts
└── health/health.controller.ts
```

---

## 2. الحزم

راجع `docs/13-execution/PACKAGES.md` للتصحيحات (بعض أسماء `docs/06-packages/PACKAGE_LIST.md` غير صحيحة).

```bash
cd backend/nestjs-api
bun add @nestjs/config @nestjs/swagger @nestjs/terminus @nestjs/throttler @prisma/client zod helmet compression pino pino-pretty
bun add -d prisma tsx @types/express
```

**لا تثبّت الآن**: `passport*`, `bcrypt`, `argon2`, `@nestjs/jwt` — هذه تأتي في ميزة `authentication` (#2)، لا الآن. ولا تثبّت `@nestjs/platform-fastify` بجانب Express.

---

## 3. `main.ts`

```ts
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import helmet from "helmet";
import compression from "compression";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix("api/v1");
  app.use(helmet());
  app.use(compression());
  app.enableCors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3002",
      "http://localhost:3003",
      "http://localhost:3004",
    ],
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const doc = SwaggerModule.createDocument(
    app,
    new DocumentBuilder()
      .setTitle("Church Management Platform API")
      .setVersion("0.1.0")
      .addBearerAuth()
      .build(),
  );
  SwaggerModule.setup("api/docs", app, doc);

  await app.listen(process.env.API_PORT ?? 3001);
}
void bootstrap();
```

> `forbidNonWhitelisted: true` يرفض أي حقل زائد في الطلب بدل تجاهله — يمنع أخطاء شائعة في نماذج الإضافة متعددة الخطوات.

---

## 4. Prisma service

`src/prisma/prisma.service.ts`:

```ts
import { Injectable, OnModuleInit, OnModuleDestroy } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  async onModuleInit() {
    await this.$connect();
  }
  async onModuleDestroy() {
    await this.$disconnect();
  }
}
```

`app.module.ts` — الوحدة global حتى لا تُستورد في كل module:

```ts
@GlobalModule()  // في PrismaModule
```

---

## 5. Health check

```ts
@Controller("health")
export class HealthController {
  constructor(
    private readonly health: HealthIndicatorService,
    private prisma: PrismaService,
  ) {}

  @Get()
  async check() {
    const db = this.health.indicator("db");
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return db.ok();
    } catch {
      return db.down({ message: "PostgreSQL unreachable" });
    }
  }
}
```

---

## 6. التشغيل

```bash
# في نافذة 1 (من الجذر)
docker compose -f docker/docker-compose.yml up -d

# في نافذة 2
cd backend/nestjs-api && bun run start:dev
```

**تحقق**:

```bash
curl http://localhost:3001/api/health
```

**المتوقع**: `{"status":"ok","details":{"db":{"status":"up"}}}`

المتصفح: **http://localhost:3001/api/docs**

> **خطأ متوقع**: `EnvironmentVariableNotAllowed` أو DATABASE_URL فارغ. الحل: NestJS `@nestjs/config` لا يقرأ `.env` من جذر الـ monorepo افتراضيًا.
>
> ```ts
> ConfigModule.forRoot({ isGlobal: true, envFilePath: ["../../.env", ".env"] });
> ```

---

## 7. commit

```bash
git add backend
git commit -m "feat(api): scaffold nestjs with swagger prisma and health check"
git push origin develop
```

---

## بوابة إنهاء P06

- [x] `bun run start:dev` يعمل بلا أخطاء
- [x] `curl /api/health` = `status ok` و `db up`
- [x] `http://localhost:3001/api/docs` يفتح Swagger
- [x] CORS مضبوط للمنافذ 3000–3004
- [x] لم تُثبَّت أي حزمة مصادقة بعد

**التالي**: `P07-api-viewer.md`
