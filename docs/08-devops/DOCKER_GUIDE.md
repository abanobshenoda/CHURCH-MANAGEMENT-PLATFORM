# Docker Guide - دليل Docker للإعداد والنشر

> **المرحلة**: Phase 09 - Docker & Infrastructure
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: SYSTEM_ARCHITECTURE.md، PROJECT_STRUCTURE.md، PACKAGE_LIST.md، BUN_SETUP.md

---

## 1. Overview - نظرة عامة

هذا الدليل يغطي إعداد **Docker** لبيئات التطوير، الاختبار، والإنتاج لمشروع **Church Management Platform**.

> ### ⚠️ تحديث 2026-12-03 — `DEC-024` / `DEC-025` / `DEC-026`
> هذا الدليل **مرجع للمعمارية والإنتاج**، وصور PostgreSQL فيه موحّدة على `postgres:18` حسب `DEC-025`.
> **لكن بيئة التطوير الفعلية على جهاز Pepoo ليست حاوية PostgreSQL**: القاعدة المحلية هي PostgreSQL 18 المثبّت على Windows على المنفذ `5432`، وملف `main-app/docker/docker-compose.yml` الحالي يحتوي على **Redis فقط**. حاوية PostgreSQL موجودة في `main-app/docker/docker-compose.test.yml` للاختبارات فقط على `127.0.0.1:5433`.
> قبل تنفيذ أي أمر من هذا الدليل على جهاز التطوير، اقرأ `docs/08-devops/LOCAL_POSTGRES_SETUP.md` و `docs/13-execution/foundation/P04-docker-database.md`. تشغيل حاوية postgres محليًا سيسرق `5432` ويعيد خطأ `P1000`.

### 1.1 Architecture Overview - نظرة عامة على المعمارية

```
┌─────────────────────────────────────────────────────────────────┐
│                      Docker Architecture                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │   Controller  │  │  Deacons     │  │  Liturgy     │         │
│  │   (Port 3000) │  │  Website     │  │  Presentation │         │
│  │   Next.js     │  │  (Port 3002) │  │  (Port 3003) │         │
│  └──────┬────────┘  └──────┬────────┘  └──────┬────────┘         │
│         │                  │                  │                  │
│         └──────────────────┼──────────────────┘                  │
│                            ▼                                    │
│                   ┌──────────────────┐                          │
│                   │   Backend API    │                          │
│                   │   NestJS         │                          │
│                   │   (Port 3001)    │                          │
│                   └────────┬─────────┘                          │
│                            ▼                                    │
│              ┌─────────────────────────┐                        │
│              │      PostgreSQL         │                        │
│              │      (Port 5432)        │                        │
│              └────────────┬────────────┘                        │
│                           ▼                                      │
│              ┌─────────────────────────┐                        │
│              │        Redis            │                        │
│              │      (Port 6379)        │                        │
│              └─────────────────────────┘                        │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. Docker Files Structure - هيكل ملفات Docker

```
docker/
├── docker-compose.yml              # Development
├── docker-compose.dev.yml          # Development Override
├── docker-compose.prod.yml         # Production
├── docker-compose.test.yml         # Testing
├── Dockerfile.backend              # NestJS Backend
├── Dockerfile.frontend             # Next.js Frontend (Multi-stage)
├── Dockerfile.frontend.dev         # Frontend Development
├── .dockerignore
├── nginx/
│   ├── nginx.conf
│   └── conf.d/
│       ├── frontend.conf
│       └── backend.conf
├── postgres/
│   ├── init/
│   │   ├── 01-extensions.sql
│   │   └── 02-permissions.sql
│   └── backup/
│       └── backup.sh
└── redis/
    └── redis.conf
```

---

## 3. Docker Compose Files - ملفات Docker Compose

### 3.1 Development Environment - بيئة التطوير

#### `docker/docker-compose.yml` (Base)

```yaml
version: '3.8'

services:
  # Database
  postgres:
    image: postgres:18-alpine
    container_name: church_postgres
    environment:
      POSTGRES_DB: church_db
      POSTGRES_USER: church_user
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./postgres/init:/docker-entrypoint-initdb.d
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U church_user -d church_db"]
      interval: 10s
      timeout: 5s
      retries: 5
      start_period: 10s
    networks:
      - church_network

  # Cache
  redis:
    image: redis:7-alpine
    container_name: church_redis
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    command: redis-server --appendonly yes --maxmemory 256mb --maxmemory-policy allkeys-lru
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - church_network

  # Backend API
  backend:
    build:
      context: ../backend/nestjs-api
      dockerfile: ../../docker/Dockerfile.backend
    container_name: church_backend
    ports:
      - "3001:3001"
    environment:
      NODE_ENV: development
      DATABASE_URL: postgresql://church_user:${POSTGRES_PASSWORD}@postgres:5432/church_db?schema=public
      REDIS_URL: redis://redis:6379
      JWT_SECRET: ${JWT_SECRET}
      JWT_REFRESH_SECRET: ${JWT_REFRESH_SECRET}
      JWT_ACCESS_EXPIRY: 15m
      JWT_REFRESH_EXPIRY_LONG: 30d
      JWT_REFRESH_EXPIRY_SHORT: 1d
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
    volumes:
      - ../backend:/app/backend
      - ../packages:/app/packages
      - /app/backend/node_modules
      - /app/packages/*/node_modules
    networks:
      - church_network
    command: bun run start:dev

  # Frontend Apps
  controller:
    build:
      context: ../apps/controller
      dockerfile: ../../docker/Dockerfile.frontend.dev
    container_name: church_controller
    ports:
      - "3000:3000"
    environment:
      NODE_ENV: development
      NEXT_PUBLIC_API_URL: http://backend:3001
      NEXT_PUBLIC_APP_URL: http://localhost:3000
    depends_on:
      - backend
    volumes:
      - ../apps/controller:/app
      - ../packages:/app/packages
      - /app/node_modules
      - /app/.next
    networks:
      - church_network
    command: bun run dev

  deacons:
    build:
      context: ../apps/deacons-website
      dockerfile: ../../docker/Dockerfile.frontend.dev
    container_name: church_deacons
    ports:
      - "3002:3002"
    environment:
      NODE_ENV: development
      NEXT_PUBLIC_API_URL: http://backend:3001
    depends_on:
      - backend
    volumes:
      - ../apps/deacons-website:/app
      - ../packages:/app/packages
      - /app/node_modules
      - /app/.next
    networks:
      - church_network
    command: bun run dev

  liturgy:
    build:
      context: ../apps/liturgy-presentation
      dockerfile: ../../docker/Dockerfile.frontend.dev
    container_name: church_liturgy
    ports:
      - "3003:3003"
    environment:
      NODE_ENV: development
      NEXT_PUBLIC_API_URL: http://backend:3001
    depends_on:
      - backend
    volumes:
      - ../apps/liturgy-presentation:/app
      - ../packages:/app/packages
      - /app/node_modules
      - /app/.next
    networks:
      - church_network
    command: bun run dev

  synaxarion:
    build:
      context: ../apps/synaxarion-website
      dockerfile: ../../docker/Dockerfile.frontend.dev
    container_name: church_synaxarion
    ports:
      - "3004:3004"
    environment:
      NODE_ENV: development
      NEXT_PUBLIC_API_URL: http://backend:3001
    depends_on:
      - backend
    volumes:
      - ../apps/synaxarion-website:/app
      - ../packages:/app/packages
      - /app/node_modules
      - /app/.next
    networks:
      - church_network
    command: bun run dev

volumes:
  postgres_data:
  redis_data:

networks:
  church_network:
    driver: bridge
```

### 3.2 Development Override - `docker/docker-compose.dev.yml`

```yaml
version: '3.8'

services:
  backend:
    environment:
      LOG_LEVEL: debug
      NODE_ENV: development
    command: bun run start:debug
    ports:
      - "3001:3001"
      - "9229:9229"  # Debug port

  controller:
    environment:
      NODE_ENV: development
      NEXT_TELEMETRY_DISABLED: 1

  deacons:
    environment:
      NODE_ENV: development
      NEXT_TELEMETRY_DISABLED: 1

  liturgy:
    environment:
      NODE_ENV: development
      NEXT_TELEMETRY_DISABLED: 1

  synaxarion:
    environment:
      NODE_ENV: development
      NEXT_TELEMETRY_DISABLED: 1
```

### 3.3 Production Environment - `docker/docker-compose.prod.yml`

```yaml
version: '3.8'

services:
  # Reverse Proxy
  nginx:
    image: nginx:alpine
    container_name: church_nginx
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf:ro
      - ./nginx/conf.d:/etc/nginx/conf.d:ro
      - ./ssl:/etc/nginx/ssl:ro
    depends_on:
      - controller
      - deacons
      - liturgy
      - synaxarion
      - backend
    networks:
      - church_network
    restart: unless-stopped

  # Database
  postgres:
    image: postgres:18-alpine
    container_name: church_postgres
    environment:
      POSTGRES_DB: church_db
      POSTGRES_USER: church_user
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./postgres/init:/docker-entrypoint-initdb.d:ro
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U church_user -d church_db"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - church_network
    restart: unless-stopped
    deploy:
      resources:
        limits:
          memory: 1G
        reservations:
          memory: 512M

  redis:
    image: redis:7-alpine
    container_name: church_redis
    command: redis-server --appendonly yes --maxmemory 512mb --maxmemory-policy allkeys-lru
    volumes:
      - redis_data:/data
    networks:
      - church_network
    restart: unless-stopped
    deploy:
      resources:
        limits:
          memory: 512M

  backend:
    build:
      context: ../backend/nestjs-api
      dockerfile: ../../docker/Dockerfile.backend
    container_name: church_backend
    environment:
      NODE_ENV: production
      DATABASE_URL: postgresql://church_user:${POSTGRES_PASSWORD}@postgres:5432/church_db?schema=public
      REDIS_URL: redis://redis:6379
      JWT_SECRET: ${JWT_SECRET}
      JWT_REFRESH_SECRET: ${JWT_REFRESH_SECRET}
      JWT_ACCESS_EXPIRY: 15m
      JWT_REFRESH_EXPIRY_LONG: 30d
      JWT_REFRESH_EXPIRY_SHORT: 1d
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_started
    networks:
      - church_network
    restart: unless-stopped
    deploy:
      resources:
        limits:
          memory: 1G
        reservations:
          memory: 512M

  # Production Frontend (Standalone Next.js)
  controller:
    build:
      context: ../apps/controller
      dockerfile: ../../docker/Dockerfile.frontend
    container_name: church_controller
    environment:
      NODE_ENV: production
      NEXT_PUBLIC_API_URL: https://api.church.com
    networks:
      - church_network
    restart: unless-stopped
    deploy:
      resources:
        limits:
          memory: 512M

  deacons:
    build:
      context: ../apps/deacons-website
      dockerfile: ../../docker/Dockerfile.frontend
    container_name: church_deacons
    environment:
      NODE_ENV: production
      NEXT_PUBLIC_API_URL: https://api.church.com
    networks:
      - church_network
    restart: unless-stopped
    deploy:
      resources:
        limits:
          memory: 512M

  liturgy:
    build:
      context: ../apps/liturgy-presentation
      dockerfile: ../../docker/Dockerfile.frontend
    container_name: church_liturgy
    environment:
      NODE_ENV: production
      NEXT_PUBLIC_API_URL: https://api.church.com
    networks:
      - church_network
    restart: unless-stopped
    deploy:
      resources:
        limits:
          memory: 1G  # Higher for media caching

  synaxarion:
    build:
      context: ../apps/synaxarion-website
      dockerfile: ../../docker/Dockerfile.frontend
    container_name: church_synaxarion
    environment:
      NODE_ENV: production
      NEXT_PUBLIC_API_URL: https://api.church.com
    networks:
      - church_network
    restart: unless-stopped
    deploy:
      resources:
        limits:
          memory: 512M

volumes:
  postgres_data:
  redis_data:

networks:
  church_network:
    driver: bridge
```

### 3.4 Testing Environment - `docker/docker-compose.test.yml`

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:18-alpine
    environment:
      POSTGRES_DB: test_church_db
      POSTGRES_USER: test_user
      POSTGRES_PASSWORD: test_password
    ports:
      - "5433:5432"
    tmpfs:
      - /var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U test_user -d test_church_db"]
      interval: 5s
      timeout: 3s
      retries: 10

  redis:
    image: redis:7-alpine
    ports:
      - "6380:6379"
    tmpfs:
      - /data

  backend:
    build:
      context: ../backend/nestjs-api
      dockerfile: ../../docker/Dockerfile.backend
    environment:
      NODE_ENV: test
      DATABASE_URL: postgresql://test_user:test_password@postgres:5432/test_church_db
      REDIS_URL: redis://redis:6379
      JWT_SECRET: test-secret-key
      JWT_REFRESH_SECRET: test-refresh-secret
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_started
    command: bun run test:ci

  frontend-test:
    build:
      context: ../apps/controller
      dockerfile: ../../docker/Dockerfile.frontend.dev
    environment:
      NODE_ENV: test
      NEXT_PUBLIC_API_URL: http://backend:3001
    depends_on:
      - backend
    command: bun run test:e2e
```

---

## 4. Dockerfiles - ملفات Dockerfile

### 4.1 Backend Dockerfile - `docker/Dockerfile.backend`

```dockerfile
# docker/Dockerfile.backend
FROM oven/bun:1.1-alpine AS base

# Install system dependencies for native modules
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    linux-headers \
    vips-dev \
    sqlite-dev \
    openssl-dev \
    cairo-dev \
    pango-dev \
    jpeg-dev \
    giflib-dev \
    librsvg-dev \
    postgresql-client \
    redis

WORKDIR /app

# Copy package files for caching
COPY package.json bun.lockb ./
COPY apps/*/package.json ./apps/*/
COPY packages/*/package.json ./packages/*/
COPY backend/nestjs-api/package.json ./backend/nestjs-api/

# Install all dependencies
RUN bun install --frozen-lockfile

# Copy source code
COPY . .

# Generate Prisma Client
RUN cd backend/nestjs-api && bunx prisma generate

# Build application
RUN bun run build

# Expose port
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=10s --retries=3 \
  CMD curl -f http://localhost:3001/api/health || exit 1

# Run application
CMD ["bun", "run", "start:prod"]
```

### 4.2 Frontend Development Dockerfile - `docker/Dockerfile.frontend.dev`

```dockerfile
# docker/Dockerfile.frontend.dev
FROM oven/bun:1.1-alpine AS base

# Install system dependencies
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    linux-headers \
    vips-dev \
    sqlite-dev \
    openssl-dev

WORKDIR /app

# Copy package files
COPY package.json bun.lockb ./
COPY apps/*/package.json ./apps/*/
COPY packages/*/package.json ./packages/*/

# Install dependencies
RUN bun install --frozen-lockfile

# Copy source
COPY . .

# Expose port
EXPOSE 3000

# Start development server
CMD ["bun", "run", "dev"]
```

### 4.3 Frontend Production Dockerfile (Multi-stage) - `docker/Dockerfile.frontend`

```dockerfile
# docker/Dockerfile.frontend
# Multi-stage build for Next.js Standalone Output

# Stage 1: Install dependencies
FROM oven/bun:1.1-alpine AS deps

RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    linux-headers \
    vips-dev

WORKDIR /app

COPY package.json bun.lockb ./
COPY apps/*/package.json ./apps/*/
COPY packages/*/package.json ./packages/*/

RUN bun install --frozen-lockfile

# Stage 2: Build application
FROM oven/bun:1.1-alpine AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate Prisma Client
RUN cd backend/nestjs-api && bunx prisma generate

# Build Next.js application
RUN bun run build

# Stage 3: Production runner
FROM oven/bun:1.1-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Install runtime dependencies only
RUN apk add --no-cache \
    vips \
    sqlite-libs \
    openssl \
    cairo \
    pango \
    jpeg \
    giflib \
    librsvg

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001 -G nodejs

# Copy built application
COPY --from=builder --chown=nextjs:nodejs /app/apps/controller/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/controller/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/packages ./packages

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["bun", "run", "start"]
```

---

## 5. Nginx Configuration - إعداد Nginx

### 5.1 Main Config - `docker/nginx/nginx.conf`

```nginx
# docker/nginx/nginx.conf
user nginx;
worker_processes auto;
error_log /var/log/nginx/error.log warn;
pid /var/run/nginx.pid;

events {
    worker_connections 1024;
    use epoll;
    multi_accept on;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    # Logging
    log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                    '$status $body_bytes_sent "$http_referer" '
                    '"$http_user_agent" "$http_x_forwarded_for"';
    access_log /var/log/nginx/access.log main;

    # Performance
    sendfile on;
    tcp_nopush on;
    tcp_nodelay on;
    keepalive_timeout 65;
    types_hash_max_size 2048;
    server_tokens off;

    # Compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types
        text/plain
        text/css
        text/xml
        text/javascript
        application/json
        application/javascript
        application/xml
        application/xml+rss
        application/javascript;

    # Rate Limiting
    limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
    limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m;

    # Upstreams
    upstream backend {
        least_conn;
        server backend:3001 max_fails=3 fail_timeout=30s;
        keepalive 32;
    }

    upstream controller {
        least_conn;
        server controller:3000 max_fails=3 fail_timeout=30s;
        keepalive 32;
    }

    upstream deacons {
        least_conn;
        server deacons:3000 max_fails=3 fail_timeout=30s;
        keepalive 32;
    }

    upstream liturgy {
        least_conn;
        server liturgy:3000 max_fails=3 fail_timeout=30s;
        keepalive 32;
    }

    upstream synaxarion {
        least_conn;
        server synaxarion:3000 max_fails=3 fail_timeout=30s;
        keepalive 32;
    }

    # Main Server Block
    server {
        listen 80;
        listen [::]:80;
        server_name church.com www.church.com;

        # Redirect HTTP to HTTPS
        return 301 https://$server_name$request_uri;
    }

    server {
        listen 443 ssl http2;
        listen [::]:443 ssl http2;
        server_name church.com www.church.com;

        # SSL Configuration
        ssl_certificate /etc/nginx/ssl/church.com.crt;
        ssl_certificate_key /etc/nginx/ssl/church.com.key;
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers HIGH:!aNULL:!MD5;
        ssl_prefer_server_ciphers on;
        ssl_session_cache shared:SSL:10m;
        ssl_session_timeout 10m;

        # Security Headers
        add_header X-Frame-Options "SAMEORIGIN" always;
        add_header X-Content-Type-Options "nosniff" always;
        add_header X-XSS-Protection "1; mode=block" always;
        add_header Referrer-Policy "strict-origin-when-cross-origin" always;
        add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https:; frame-ancestors 'self';" always;

        # Controller App (Main)
        location / {
            proxy_pass http://controller;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_cache_bypass $http_upgrade;
            proxy_read_timeout 60s;
            proxy_send_timeout 60s;
        }

        # Deacons Website
        location /deacons/ {
            proxy_pass http://deacons/;
            proxy_http_version 1.1;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Liturgy Presentation
        location /liturgy/ {
            proxy_pass http://liturgy/;
            proxy_http_version 1.1;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_read_timeout 300s;  # Long for presentation
        }

        # Synaxarion Website
        location /synaxarion/ {
            proxy_pass http://synaxarion/;
            proxy_http_version 1.1;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Backend API
        location /api/ {
            limit_req zone=api burst=20 nodelay;
            proxy_pass http://backend;
            proxy_http_version 1.1;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_read_timeout 60s;
            proxy_send_timeout 60s;
        }

        # Auth endpoints - stricter rate limiting
        location /api/auth/ {
            limit_req zone=login burst=5 nodelay;
            proxy_pass http://backend;
            proxy_http_version 1.1;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # WebSocket for Liturgy Multi-screen
        location /ws/ {
            proxy_pass http://backend;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection "upgrade";
            proxy_set_header Host $host;
            proxy_read_timeout 86400;
        }

        # Static Assets Caching
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
            access_log off;
        }

        # Health Check
        location /health {
            access_log off;
            return 200 "healthy\n";
        }
    }
}
```

### 5.2 Frontend Config - `docker/nginx/conf.d/frontend.conf`

```nginx
# docker/nginx/conf.d/frontend.conf
# Additional frontend-specific configurations

# Next.js Static Assets
location /_next/static/ {
    proxy_pass http://controller;
    expires 1y;
    add_header Cache-Control "public, immutable";
}

# Next.js Image Optimization
location /_next/image {
    proxy_pass http://controller;
    proxy_set_header Host $host;
    proxy_cache_valid 200 1y;
}

# Font Files
location ~* \.(woff|woff2|ttf|eot)$ {
    add_header Access-Control-Allow-Origin *;
    expires 1y;
    add_header Cache-Control "public, immutable";
}

# Service Worker
location /sw.js {
    proxy_pass http://controller;
    add_header Cache-Control "no-cache, no-store, must-revalidate";
}
```

### 5.3 Backend Config - `docker/nginx/conf.d/backend.conf`

```nginx
# docker/nginx/conf.d/backend.conf
# Backend-specific configurations

# API Rate Limiting
limit_req_zone $binary_remote_addr zone=api:10m rate=100r/s;
limit_req_zone $binary_remote_addr zone=auth:10m rate=10r/m;

# Backend Upstream
upstream backend_api {
    least_conn;
    server backend:3001 max_fails=3 fail_timeout=30s;
    keepalive 64;
}

# API Server
server {
    listen 3001;
    server_name api.church.com;

    # Rate Limiting
    limit_req zone=api burst=20 nodelay;

    location / {
        proxy_pass http://backend_api;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 60s;
        proxy_send_timeout 60s;
    }

    # Auth endpoints
    location /api/auth/ {
        limit_req zone=auth burst=5 nodelay;
        proxy_pass http://backend_api;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Health
    location /health {
        access_log off;
        return 200 "healthy\n";
    }
}
```

---

## 6. Database Initialization - تهيئة قاعدة البيانات

### 6.1 Extensions - `docker/postgres/init/01-extensions.sql`

```sql
-- docker/postgres/init/01-extensions.sql
-- Enable required PostgreSQL extensions

-- UUID Generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Cryptographic Functions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Trigram Similarity Search
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Full Text Search
CREATE EXTENSION IF NOT EXISTS "pg_search";

-- JSONB Functions
CREATE EXTENSION IF NOT EXISTS "jsonb_plpython3u";  -- إذا متاح

-- Performance
CREATE EXTENSION IF NOT EXISTS "pg_stat_statements";
CREATE EXTENSION IF NOT EXISTS "pg_buffercache";
```

### 6.2 Permissions - `docker/postgres/init/02-permissions.sql`

```sql
-- docker/postgres/init/02-permissions.sql
-- Setup database permissions and roles

-- Create application role
CREATE ROLE church_app WITH LOGIN PASSWORD 'secure_password';
CREATE ROLE church_readonly WITH LOGIN PASSWORD 'readonly_password';
CREATE ROLE church_migration WITH LOGIN PASSWORD 'migration_password';

-- Grant permissions to application role
GRANT CONNECT ON DATABASE church_db TO church_app;
GRANT USAGE ON SCHEMA public TO church_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO church_app;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO church_app;

-- Readonly role
GRANT CONNECT ON DATABASE church_db TO church_readonly;
GRANT USAGE ON SCHEMA public TO church_readonly;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO church_readonly;

-- Migration role (full access)
GRANT ALL PRIVILEGES ON DATABASE church_db TO church_migration;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO church_migration;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO church_migration;

-- Default privileges for future tables
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO church_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO church_app;
```

---

## 7. Redis Configuration - `docker/redis/redis.conf`

```conf
# docker/redis/redis.conf
# Redis Configuration for Church Management Platform

# Network
bind 0.0.0.0
port 6379
timeout 300
tcp-keepalive 60

# Memory Management
maxmemory 512mb
maxmemory-policy allkeys-lru
maxmemory-samples 5

# Persistence
save 900 1
save 300 10
save 60 10000
appendonly yes
appendfilename "appendonly.aof"
appendfsync everysec
no-appendfsync-on-rewrite no
auto-aof-rewrite-percentage 100
auto-aof-rewrite-min-size 64mb

# Security
requirepass ${REDIS_PASSWORD}
rename-command FLUSHDB ""
rename-command FLUSHALL ""
rename-command DEBUG ""
rename-command CONFIG "CONFIG_${RANDOM_STRING}"

# Logging
loglevel notice
logfile /var/log/redis/redis-server.log
syslog-enabled yes
syslog-ident redis

# Clients
maxclients 10000
tcp-backlog 511

# Performance
lazyfree-lazy-eviction yes
lazyfree-lazy-expire yes
lazyfree-lazy-server-del yes
replica-lazy-flush yes

# Modules (if needed)
# loadmodule /usr/lib/redis/modules/redisearch.so
# loadmodule /usr/lib/redis/modules/rejson.so
```

---

## 8. Backup & Restore - النسخ الاحتياطي والاستعادة

### 8.1 Backup Script - `docker/postgres/backup/backup.sh`

```bash
#!/bin/bash
# docker/postgres/backup/backup.sh
# PostgreSQL Backup Script

set -e

# Configuration
DB_NAME="church_db"
DB_USER="church_user"
BACKUP_DIR="/backups"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="${BACKUP_DIR}/church_db_${DATE}.sql.gz"
RETENTION_DAYS=30

# Create backup directory
mkdir -p ${BACKUP_DIR}

# Create backup
echo "Starting backup at $(date)"
pg_dump -h localhost -U ${DB_USER} -d ${DB_NAME} \
  --verbose --clean --no-owner --no-privileges \
  --format=custom --compress=9 \
  --file="${BACKUP_FILE%.gz}.dump"

# Compress
gzip -9 "${BACKUP_FILE%.gz}.dump"
mv "${BACKUP_FILE%.gz}.dump.gz" "${BACKUP_FILE}"

# Verify backup
if [ -f "${BACKUP_FILE}" ]; then
    SIZE=$(du -h "${BACKUP_FILE}" | cut -f1)
    echo "Backup completed: ${BACKUP_FILE} (${SIZE})"
else
    echo "ERROR: Backup failed!"
    exit 1
fi

# Cleanup old backups
find ${BACKUP_DIR} -name "church_db_*.sql.gz" -mtime +${RETENTION_DAYS} -delete
echo "Old backups cleaned up (older than ${RETENTION_DAYS} days)"

echo "Backup completed successfully at $(date)"
```

### 8.2 Restore Script

```bash
#!/bin/bash
# Restore Script

set -e

BACKUP_FILE=$1
DB_NAME="church_db"
DB_USER="church_user"

if [ -z "${BACKUP_FILE}" ]; then
    echo "Usage: $0 <backup_file>"
    exit 1
fi

if [ ! -f "${BACKUP_FILE}" ]; then
    echo "Backup file not found: ${BACKUP_FILE}"
    exit 1
fi

echo "Restoring from ${BACKUP_FILE}..."

# Terminate existing connections
psql -U postgres -c "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = '${DB_NAME}' AND pid <> pg_backend_pid();"

# Drop and recreate database
psql -U postgres -c "DROP DATABASE IF EXISTS ${DB_NAME};"
psql -U postgres -c "CREATE DATABASE ${DB_NAME} OWNER ${DB_USER};"

# Restore
if [[ "${BACKUP_FILE}" == *.gz ]]; then
    gunzip -c "${BACKUP_FILE}" | pg_restore -U ${DB_USER} -d ${DB_NAME} --verbose --clean --no-owner --no-privileges
else
    pg_restore -U ${DB_USER} -d ${DB_NAME} --verbose --clean --no-owner --no-privileges "${BACKUP_FILE}"
fi

echo "Restore completed successfully!"
```

---

## 8. Docker Commands Reference - مرجع أوامر Docker

### 8.1 Development Commands

```bash
# Start Development Environment
docker compose -f docker/docker-compose.yml -f docker/docker-compose.dev.yml up -d

# View Logs
docker compose -f docker/docker-compose.yml -f docker/docker-compose.dev.yml logs -f
docker compose logs -f backend
docker compose logs -f controller

# Restart Services
docker compose restart backend
docker compose restart controller

# Rebuild & Restart
docker compose up -d --build backend
docker compose up -d --build controller

# Stop & Remove
docker compose down
docker compose down -v  # مع حذف Volumes
```

### 8.2 Production Commands

```bash
# Start Production
docker compose -f docker/docker-compose.yml -f docker/docker-compose.prod.yml up -d

# Scale Services
docker compose up -d --scale backend=3

# Update & Deploy
docker compose pull
docker compose up -d --build

# Rollback
docker compose down
docker compose up -d --build
```

### 8.3 Database Operations

```bash
# Backup
docker compose exec postgres pg_dump -U church_user church_db | gzip > backup_$(date +%Y%m%d).sql.gz

# Restore
gunzip -c backup.sql.gz | docker compose exec -T postgres pg_restore -U church_user -d church_db

# Connect to DB
docker compose exec postgres psql -U church_user -d church_db

# Run Migrations
docker compose exec backend bunx prisma migrate deploy

# Prisma Studio
docker compose exec backend bunx prisma studio
```

### 8.4 Debugging

```bash
# Enter Container
docker compose exec -it backend sh
docker compose exec -it postgres psql -U church_user -d church_db

# View Resource Usage
docker stats

# Inspect Container
docker inspect church_backend

# View Container Logs
docker logs church_backend --tail 100 -f

# Execute Command in Container
docker compose exec backend bunx prisma studio
docker compose exec backend bun run db:seed
```

---

## 9. Environment Variables - متغيرات البيئة

### 9.1 Required Variables

```bash
# .env (Root)
NODE_ENV=development
DATABASE_URL=postgresql://church_user:password@localhost:5432/church_db?schema=public
POSTGRES_PASSWORD=secure_password_here
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY_LONG=30d
JWT_REFRESH_EXPIRY_SHORT=1d

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Email
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=sendgrid_api_key
EMAIL_FROM=noreply@church.com
EMAIL_FROM_NAME="Church Management"

# WhatsApp
WHATSAPP_API_URL=https://graph.facebook.com/v18.0
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id
WHATSAPP_ACCESS_TOKEN=your_whatsapp_token
WHATSAPP_VERIFY_TOKEN=your_verify_token

# Storage
STORAGE_TYPE=local
AWS_S3_BUCKET=church-files
AWS_S3_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
MINIO_ENDPOINT=http://localhost:9000

# Feature Flags
FEATURE_LITURGICAL_THEMING=true
FEATURE_OFFLINE_SYNC=true
FEATURE_MULTI_SCREEN=true
FEATURE_WHATSAPP=true
FEATURE_PUSH_NOTIFICATIONS=false

# Monitoring
SENTRY_DSN=
LOG_LEVEL=debug
```

---

## 10. Troubleshooting - استكشاف الأخطاء

### 10.1 Common Issues

| المشكلة | الحل |
|---------|-------|
| `Connection refused` to DB | تأكد من `docker compose up -d postgres` و `healthcheck` |
| `Port already in use` | `lsof -ti:3000 | xargs kill -9` |
| `Prisma Client outdated` | `docker compose exec backend bun run db:generate` |
| `Module not found` | `docker compose exec backend bun install` |
| `Permission denied` على Docker | `sudo usermod -aG docker $USER` ثم logout/login |
| `Out of memory` | زيادة `memory` في `docker-compose.prod.yml` |
| `Disk full` | `docker system prune -a --volumes` |

### 10.2 Health Checks

```bash
# Check all services
docker compose ps

# Detailed health
docker compose exec backend curl -f http://localhost:3001/api/health
docker compose exec postgres pg_isready -U church_user
docker compose exec redis redis-cli ping

# Resource usage
docker stats --no-stream
```

---

## 11. Security Best Practices - أفضل ممارسات الأمان

### 11.1 Docker Security

```dockerfile
# في Dockerfile - استخدام Non-root User
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001 -G nodejs
USER nextjs

# في docker-compose
security_opt:
  - no-new-privileges:true
read_only: true
tmpfs:
  - /tmp
  - /var/cache
  - /var/run

# Capabilities
cap_drop:
  - ALL
cap_add:
  - NET_BIND_SERVICE
```

### 11.2 Secrets Management

```yaml
# في docker-compose.prod.yml
secrets:
  jwt_secret:
    external: true
  db_password:
    external: true
  redis_password:
    external: true

services:
  backend:
    secrets:
      - jwt_secret
      - db_password
    environment:
      JWT_SECRET_FILE: /run/secrets/jwt_secret
      POSTGRES_PASSWORD_FILE: /run/secrets/db_password
```

---

## 12. Monitoring & Logging - المراقبة والتسجيل

### 12.1 Logging Configuration

```yaml
# في docker-compose.prod.yml
logging:
  driver: "json-file"
  options:
    max-size: "10m"
    max-file: "5"
    labels: "service={{.Name}},container={{.ID}}"
```

### 12.2 Log Aggregation (ELK/Loki)

```yaml
# Loki Logging Driver
logging:
  driver: loki
  options:
    loki-url: "http://loki:3100/loki/api/v1/push"
    loki-retries: "5"
    loki-batch-size: "400"
    loki-timeout: "10s"
```

---

## 13. CI/CD Integration - التكامل مع CI/CD

### 13.1 GitHub Actions Docker Build

```yaml
# .github/workflows/docker-build.yml
name: Docker Build & Push

on:
  push:
    branches: [main, develop]
    tags: ['v*']
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v3
      - name: Login to Registry
        uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}
      - name: Build & Push Backend
        uses: docker/build-push-action@v5
        with:
          context: ./backend/nestjs-api
          file: docker/Dockerfile.backend
          push: true
          tags: ghcr.io/org/church-backend:${{ github.sha }}
          cache-from: type=gha
          cache-to: type=gha,mode=max
      - name: Build & Push Frontend
        uses: docker/build-push-action@v5
        with:
          context: ./apps/controller
          file: docker/Dockerfile.frontend
          push: true
          tags: ghcr.io/org/church-controller:${{ github.sha }}
```

---

## 14. Quick Reference - مرجع سريع

```bash
# Development
docker compose -f docker/docker-compose.yml -f docker/docker-compose.dev.yml up -d
docker compose logs -f
docker compose down

# Production
docker compose -f docker/docker-compose.yml -f docker/docker-compose.prod.yml up -d
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build

# Database
docker compose exec postgres pg_dump -U church_user church_db > backup.sql
gunzip -c backup.sql.gz | docker compose exec -T postgres pg_restore -U church_user -d church_db

# Debugging
docker compose exec -it backend sh
docker compose logs -f --tail=100 backend
docker stats

# Cleanup
docker compose down -v
docker system prune -a --volumes
```

---

## 15. Checklist - قائمة التحقق

### 15.1 Pre-Deployment

- [ ] جميع Tests تمر
- [ ] Docker Images مبنية بنجاح
- [ ] Environment Variables مضبوطة
- [ ] Secrets مدارة بأمان
- [ ] Health Checks تعمل
- [ ] Resource Limits مضبوطة
- [ ] Backup Strategy موثقة
- [ ] Rollback Plan جاهز

### 15.2 Post-Deployment

- [ ] Health Checks خضراء
- [ ] Logs نظيفة
- [ ] Metrics طبيعية
- [ ] Smoke Tests تمر
- [ ] Monitoring Alerts مفعلة

---

*تم إنشاؤه في: 2026-11-27 | Phase 09 - Docker & Infrastructure*