# P11 — النشر المحلي والمجاني

> **الهدف**: تشغيل النظام بالكامل على جهازك أو VPS رخيص، مع HTTPS تلقائي، backup مجدول، ومراقبة — كلها أدوات مجانية.
> **هذا يحل مشكلة**: `docs/08-devops/DEPLOYMENT.md` الحالي يفترض بنية إنتاج ثقيلة (Blue-Green، Route53، Prometheus/Grafana مدفوعة). هذا ملف عملي لمشروعك المحلي/الصغير.
> **الزمن الواقعي**: يومان.

---

## 1. الخيار أ: على جهازك فقط (تطوير + عرض داخلي)

> هذا ما ستستخدمه 95% من الوقت.

```bash
# من الجذر
docker compose -f docker/docker-compose.yml up -d
bun run dev
```

**الوصول**:
- Controller: `http://localhost:3000`
- Deacons: `http://localhost:3002`
- Liturgy: `http://localhost:3003`
- Synaxarion: `http://localhost:3004`
- API Docs: `http://localhost:3001/api/docs`

---

## 2. الخيار ب: VPS رخيص + Docker + Nginx + Let's Encrypt

> للنشر الحقيقي للعرض أو الاستخدام الفعلي من الكنيسة. التكلفة: 0–4$/شهر.

### المتطلبات
- VPS بـ 2 GB RAM على الأقل (Hetzner CX22 = 4.15€/شهر، Oracle Cloud Free Tier = 4 OCPU + 24 GB RAM مجانًا إلى الأبد، Railway/Render free tier محدود).
- Domain (اختياري، يمكنك استخدام `duckdns.org` أو `nip.io` مجانًا).
- Docker + Docker Compose على السيرفر.

### الخطوات

#### 2.1 سيرفر Ubuntu 22.04/24.04
```bash
# على السيرفر
apt update && apt install -y docker.io docker-compose-plugin git curl
systemctl enable --now docker
usermod -aG docker $USER
# logout/login
```

#### 2.2 استنساخ المشروع
```bash
git clone https://github.com/<username>/church-management-platform.git
cd church-management-platform
```

#### 2.3 ملف `.env.production`
```bash
cp .env.example .env.production
# حرر القيم الحقيقية:
# - JWT_SECRET (64 حرف عشوائي)
# - POSTGRES_PASSWORD (قوي)
# - DATABASE_URL (postgresql://church_user:PASSWORD@postgres:5432/church_db)
# - REDIS_URL (redis://redis:6379)
# - NODE_ENV=production
# - NEXT_PUBLIC_API_URL=https://api.yourdomain.com
# - EMAIL/SMTP حقيقي إن أردت إشعارات
```

#### 2.4 `docker-compose.prod.yml`
```yaml
services:
  postgres:
    image: postgres:18-alpine
    restart: unless-stopped
    environment:
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER} -d ${POSTGRES_DB}"]
      interval: 10s; timeout: 5s; retries: 5

  redis:
    image: redis:7-alpine
    restart: unless-stopped
    command: ["redis-server", "--appendonly", "yes", "--maxmemory", "256mb"]
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]; interval: 10s; timeout: 5s; retries: 5

  backend:
    build:
      context: ../backend/nestjs-api
      dockerfile: Dockerfile.backend
    restart: unless-stopped
    env_file: .env.production
    depends_on:
      postgres: { condition: service_healthy }
      redis: { condition: service_healthy }
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3001/api/health"]
      interval: 30s; timeout: 10s; retries: 3

  controller:
    build:
      context: ../apps/controller
      dockerfile: Dockerfile.frontend
    restart: unless-stopped
    env_file: .env.production
    depends_on: [backend]
    environment:
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}

  deacons:
    build:
      context: ../apps/deacons-website
      dockerfile: Dockerfile.frontend
    restart: unless-stopped
    env_file: .env.production
    depends_on: [backend]
    environment:
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}

  liturgy:
    build:
      context: ../apps/liturgy-presentation
      dockerfile: Dockerfile.frontend
    restart: unless-stopped
    env_file: .env.production
    depends_on: [backend]
    environment:
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}

  synaxarion:
    build:
      context: ../apps/synaxarion-website
      dockerfile: Dockerfile.frontend
    restart: unless-stopped
    env_file: .env.production
    depends_on: [backend]
    environment:
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}

  nginx:
    image: nginx:alpine
    restart: unless-stopped
    ports: ["80:80", "443:443"]
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf:ro
      - ./nginx/conf.d:/etc/nginx/conf.d:ro
      - ./certbot/conf:/etc/letsencrypt:ro
      - ./certbot/www:/var/www/certbot:ro
    depends_on: [controller, deacons, liturgy, synaxarion]

  certbot:
    image: certbot/certbot
    restart: unless-stopped
    volumes:
      - ./certbot/conf:/etc/letsencrypt
      - ./certbot/www:/var/www/certbot
    entrypoint: "/bin/sh -c 'trap exit TERM; while :; do certbot renew; sleep 12h & wait $${!}; done'"

volumes:
  postgres_data:
  redis_data:
```

#### 2.5 Nginx config للمجالات الفرعية

`docker/nginx/nginx.conf`:
```nginx
events { worker_connections 1024; }

http {
  include /etc/nginx/mime.types;
  default_type application/octet-stream;

  upstream controller { server controller:3000; }
  upstream deacons { server deacons:3002; }
  upstream liturgy { server liturgy:3003; }
  upstream synaxarion { server synaxarion:3004; }
  upstream api { server backend:3001; }

  server {
    listen 80;
    server_name yourdomain.com api.yourdomain.com deacons.yourdomain.com liturgy.yourdomain.com synaxarion.yourdomain.com;

    location /.well-known/acme-challenge/ { root /var/www/certbot; }
    location / { return 301 https://$host$request_uri; }
  }

  server {
    listen 443 ssl http2;
    server_name yourdomain.com;
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    location / { proxy_pass http://controller; include proxy_params; }
  }

  server {
    listen 443 ssl http2;
    server_name api.yourdomain.com;
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    location / { proxy_pass http://api; include proxy_params; }
  }

  server {
    listen 443 ssl http2;
    server_name deacons.yourdomain.com;
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    location / { proxy_pass http://deacons; include proxy_params; }
  }

  server {
    listen 443 ssl http2;
    server_name liturgy.yourdomain.com;
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    location / { proxy_pass http://liturgy; include proxy_params; }
  }

  server {
    listen 443 ssl http2;
    server_name synaxarion.yourdomain.com;
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    location / { proxy_pass http://synaxarion; include proxy_params; }
  }
}
```

`docker/nginx/conf.d/proxy_params`:
```nginx
proxy_set_header Host $host;
proxy_set_header X-Real-IP $remote_addr;
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
proxy_http_version 1.1;
proxy_set_header Upgrade $http_upgrade;
proxy_set_header Connection "upgrade";
proxy_read_timeout 86400;
```

#### 2.6 أول شهادة SSL
```bash
mkdir -p docker/certbot/conf docker/certbot/www
docker compose -f docker-compose.prod.yml up -d nginx
docker compose -f docker-compose.prod.yml run --rm certbot certonly --webroot -w /var/www/certbot \
  -d yourdomain.com -d api.yourdomain.com -d deacons.yourdomain.com \
  -d liturgy.yourdomain.com -d synaxarion.yourdomain.com \
  --email you@example.com --agree-tos --no-eff-email
docker compose -f docker-compose.prod.yml restart nginx
```

#### 2.7 بناء وتشغيل
```bash
docker compose -f docker-compose.prod.yml up -d --build
```

---

## 3. Backup مجدول (مجاني، يعمل محليًا وعلى السيرفر)

`docker/postgres/backup/backup.sh` (محدث لـ production):
```bash
#!/usr/bin/env bash
set -euo pipefail
TS=$(date +%Y%m%d_%H%M%S)
OUT_DIR="/backups"
mkdir -p "$OUT_DIR"
docker compose -f /path/to/project/docker/docker-compose.prod.yml exec -T postgres \
  pg_dump -U church_user -d church_db | gzip > "$OUT_DIR/church_$TS.sql.gz"
# احتفظ بآخر 30 نسخة فقط
find "$OUT_DIR" -name 'church_*.sql.gz' -mtime +30 -delete
echo "Backup: $OUT_DIR/church_$TS.sql.gz"
```

**Cron** على السيرفر:
```bash
crontab -e
# يوميًا 2:00 ص
0 2 * * * /path/to/project/docker/postgres/backup/backup.sh >> /var/log/church-backup.log 2>&1
```

**الاسترجاع**:
```bash
gunzip -c /backups/church_20261201_020000.sql.gz | docker compose -f docker-compose.prod.yml exec -T postgres psql -U church_user -d church_db
```

> **قاعدة ذهبية**: backup لم تختبر استرجاعه = لا backup. اختبر الاسترجاع مرة كل شهر على قاعدة تطوير.

---

## 4. مراقبة مجانية

| الأداة | الغرض | التثبيت |
|---|---|---|
| **Uptime Kuma** | مراقبة توافر الخدمات (HTTP, TCP, Docker) | `docker run -d --name uptime-kuma -p 3001:3001 -v uptime-kuma:/app/data louislam/uptime-kuma` |
| **Dozzle** | لوجز الحاويات في المتصفح | `docker run -d --name dozzle -p 8080:8080 -v /var/run/docker.sock:/var/run/docker.sock amir20/dozzle` |
| **Sentry (Free Tier)** | تتبع الأخطاء في Next.js/NestJS | أضف `SENTRY_DSN` في `.env` و `@sentry/nextjs` + `@sentry/node` |

> Uptime Kuma + Dozzle كافيان لمشروع بحجمك. Sentry اختياري.

---

## 5. تحديث DNS

| النوع | الاسم | القيمة |
|---|---|---|
| A | @ | IP السيرفر |
| A | api | IP السيرفر |
| A | deacons | IP السيرفر |
| A | liturgy | IP السيرفر |
| A | synaxarion | IP السيرفر |

استخدم Cloudflare (مجاني) كـ proxy إن أردت حماية DDoS + caching.

---

## 6. Rollback سريع

```bash
# ارجع صورة سابقة (كل صورة لها tag في Docker)
docker compose -f docker-compose.prod.yml pull backend:v1.2.3
docker compose -f docker-compose.prod.yml up -d backend
```

> وسم كل build بـ version: `docker build -t yourname/church-backend:v1.2.3 .` و `docker push`.

---

## 7. commit

```bash
git add docker/docker-compose.prod.yml docker/nginx docker/postgres/backup
git commit -m "chore(deploy): production docker compose with nginx letsencrypt and backup"
git push origin develop
```

---

## بوابة إنهاء P11

- [ ] `docker compose -f docker-compose.prod.yml up -d` يعمل على السيرفر
- [ ] HTTPS يعمل على كل المجالات الفرعية (قفل أخضر)
- [ ] Backup cron يعمل وينتج `.sql.gz`
- [ ] استرجاع backup مُختبَر على قاعدة تطوير
- [ ] Uptime Kuma يُظهر الخدمات خضراء
- [ ] Rollback صورة سابقة نجح

**انتهت مرحلة التأسيس.** التالي: افتح `FEATURES/coptic-calendar/README.md` وابدأ الميزة الأولى.