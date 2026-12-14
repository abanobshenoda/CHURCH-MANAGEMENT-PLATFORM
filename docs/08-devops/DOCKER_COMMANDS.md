# Docker Commands Reference - مرجع أوامر Docker العملي

> **المرحلة**: Phase 09 - Docker & Infrastructure
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: DOCKER_GUIDE.md، DOCKER_SETUP.md

---

## 1. Quick Start - البدء السريع

```bash
# 1. Start Development Environment
docker compose -f docker/docker-compose.yml -f docker/docker-compose.dev.yml up -d

# 2. View Logs
docker compose -f docker/docker-compose.yml -f docker/docker-compose.dev.yml logs -f

# 3. Stop Environment
docker compose -f docker/docker-compose.yml -f docker/docker-compose.dev.yml down
```

---

## 2. Container Management - إدارة الحاويات

### 2.1 Basic Operations - العمليات الأساسية

```bash
# List Running Containers
docker ps
docker ps -a  # כולל المتوقفة

# Start/Stop/Restart
docker start church_backend
docker stop church_backend
docker restart church_backend

# Remove Container
docker rm church_backend
docker rm -f church_backend  # Force remove running

# Container Details
docker inspect church_backend
docker inspect --format='{{.NetworkSettings.IPAddress}}' church_backend
```

### 2.2 Container Logs - سجلات الحاويات

```bash
# View Logs
docker logs church_backend
docker logs -f church_backend          # Follow (live)
docker logs --tail=100 church_backend  # Last 100 lines
docker logs --since=1h church_backend  # Last hour
docker logs --until=1h church_backend  # Until 1 hour ago

# With Timestamps
docker logs -t church_backend

# Filter Logs
docker logs church_backend 2>&1 | grep ERROR
docker logs church_backend 2>&1 | grep -i error
```

### 2.3 Container Execution - تنفيذ أوامر داخل الحاوية

```bash
# Execute Command
docker exec church_backend bun run db:seed
docker exec -it church_backend sh       # Interactive Shell
docker exec -it church_backend bash     # Bash (if available)

# Run as Specific User
docker exec -u root church_backend sh
docker exec -u nodejs church_backend sh

# With Environment Variables
docker exec -e NODE_ENV=production church_backend bun run build

# Run in Background
docker exec -d church_backend bun run db:seed
```

---

## 3. Image Management - إدارة الصور

### 3.1 Building Images - بناء الصور

```bash
# Build Single Service
docker build -t church-backend -f docker/Dockerfile.backend ../backend/nestjs-api

# Build with Build Args
docker build --build-arg NODE_ENV=production -t church-backend:prod -f docker/Dockerfile.backend ../backend/nestjs-api

# Build with No Cache
docker build --no-cache -t church-backend .

# Build Multi-platform
docker buildx build --platform linux/amd64,linux/arm64 -t church-backend:latest .

# Build with Target Stage
docker build --target builder -t church-backend:builder .
```

### 3.2 Image Management

```bash
# List Images
docker images
docker images church-backend

# Remove Image
docker rmi church-backend
docker rmi -f church-backend:latest  # Force

# Remove Dangling Images
docker image prune
docker image prune -a  # All unused

# Image History
docker history church-backend
docker history church-backend --no-trunc

# Inspect Image
docker inspect church-backend:latest

# Save/Load Images
docker save church-backend:latest | gzip > church-backend.tar.gz
docker load < church-backend.tar.gz
```

### 3.3 Multi-stage Builds

```bash
# Build Specific Stage
docker build --target deps -t church-deps .
docker build --target builder -t church-builder .
docker build --target runner -t church-app .

# Build with Cache Mount
docker build --mount=type=cache,target=/root/.cache/bun .
```

---

## 4. Docker Compose Operations - عمليات Docker Compose

### 4.1 Development Environment

```bash
# Start Development Stack
docker compose -f docker/docker-compose.yml -f docker/docker-compose.dev.yml up -d

# Start Specific Services
docker compose -f docker/docker-compose.yml -f docker/docker-compose.dev.yml up -d backend controller

# View Logs
docker compose -f docker/docker-compose.yml -f docker/docker-compose.dev.yml logs -f
docker compose logs -f backend controller

# Follow Specific Service
docker compose logs -f --tail=100 backend

# Restart Services
docker compose restart backend
docker compose restart controller deacons

# Rebuild & Restart
docker compose up -d --build backend
docker compose up -d --build --force-recreate controller

# Stop Services
docker compose stop
docker compose down
docker compose down -v  # مع حذف Volumes
```

### 3.2 Production Environment

```bash
# Start Production Stack
docker compose -f docker/docker-compose.yml -f docker/docker-compose.prod.yml up -d

# Build & Deploy
docker compose -f docker/docker-compose.yml -f docker/docker-compose.prod.yml up -d --build

# Scale Services
docker compose up -d --scale backend=3

# Pull Latest Images
docker compose pull

# Update & Deploy
docker compose pull
docker compose up -d --build

# Rollback
docker compose down
docker compose up -d
```

### 3.3 Testing Environment

```bash
# Start Test Environment
docker compose -f docker/docker-compose.yml -f docker/docker-compose.test.yml up -d

# Run Tests
docker compose -f docker/docker-compose.yml -f docker/docker-compose.test.yml run --rm backend
docker compose -f docker/docker-compose.yml -f docker/docker-compose.test.yml run --rm frontend-test

# Cleanup Test Environment
docker compose -f docker/docker-compose.yml -f docker/docker-compose.test.yml down -v
```

---

## 4. Volume Management - إدارة الحجوم

```bash
# List Volumes
docker volume ls

# Inspect Volume
docker volume inspect church_postgres_data

# Create Volume
docker volume create church_backups

# Remove Volume
docker volume rm church_postgres_data
docker volume prune  # Remove unused

# Backup Volume Data
docker run --rm -v church_postgres_data:/data -v $(pwd)/backups:/backup alpine tar czf /backup/postgres_backup.tar.gz -C /data .

# Restore Volume
docker run --rm -v church_postgres_data:/data -v $(pwd)/backups:/backup alpine tar xzf /backup/backup.tar.gz -C /data

# Backup Volume to Host
docker run --rm -v church_postgres_data:/data -v $(pwd)/backups:/backup alpine tar czf /backup/backup_$(date +%Y%m%d).tar.gz -C /data .

# Copy Data Between Volumes
docker run --rm -v source_vol:/source -v dest_vol:/dest alpine cp -r /source/. /dest/
```

---

## 4. Network Management - إدارة الشبكات

```bash
# List Networks
docker network ls

# Inspect Network
docker network inspect church_network

# Create Network
docker network create --driver bridge church_network

# Connect/Disconnect Container
docker network connect church_network church_backend
docker network disconnect church_network church_backend

# Remove Network
docker network rm church_network
docker network prune  # Remove unused
```

---

## 5. Database Operations - عمليات قاعدة البيانات

### 5.1 PostgreSQL Operations

```bash
# Connect to Database
docker compose exec postgres psql -U church_user -d church_db

# Backup Database
docker compose exec postgres pg_dump -U church_user church_db | gzip > backup_$(date +%Y%m%d_%H%M%S).sql.gz

# Backup with Custom Format
docker compose exec postgres pg_dump -U church_user -d church_db -Fc -f /backup.dump

# Restore Database
gunzip -c backup.sql.gz | docker compose exec -T postgres pg_restore -U church_user -d church_db

# Restore Custom Format
docker compose exec postgres pg_restore -U church_user -d church_db /backup.dump

# Run Migrations
docker compose exec backend bunx prisma migrate deploy

# Generate Prisma Client
docker compose exec backend bunx prisma generate

# Open Prisma Studio
docker compose exec backend bunx prisma studio

# Seed Database
docker compose exec backend bun run db:seed

# Reset Database (Dev Only)
docker compose exec backend bun run db:reset
```

### 5.2 Redis Operations

```bash
# Connect to Redis
docker compose exec redis redis-cli

# Redis CLI with Password
docker compose exec redis redis-cli -a ${REDIS_PASSWORD}

# Monitor Redis
docker compose exec redis redis-cli monitor

# Redis Info
docker compose exec redis redis-cli info

# Flush Database
docker compose exec redis redis-cli flushdb
docker compose exec redis redis-cli flushall

# Keys
docker compose exec redis redis-cli keys "*"
docker compose exec redis redis-cli keys "session:*"

# Memory Usage
docker compose exec redis redis-cli info memory
```

---

## 6. Debugging & Troubleshooting - التصحيح واستكشاف الأخطاء

### 6.1 Container Debugging

```bash
# Enter Container Shell
docker compose exec -it backend sh
docker compose exec -it postgres psql -U church_user -d church_db
docker compose exec -it redis redis-cli

# Run Command in Container
docker compose exec backend bun run db:seed
docker compose exec backend bunx prisma studio

# Copy Files
docker cp church_backend:/app/package.json ./package.json
docker cp ./local-file.txt church_backend:/app/local-file.txt

# Resource Usage
docker stats church_backend
docker stats --no-stream --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}"
```

### 6.2 Log Analysis

```bash
# Search Logs
docker logs church_backend 2>&1 | grep -i error
docker logs church_backend 2>&1 | grep -i "timeout\|connection\|error"
docker logs church_backend --since=1h | grep -c "error"

# Export Logs
docker logs church_backend 2>&1 | gzip > backend_logs_$(date +%Y%m%d).log.gz

# Real-time Error Monitoring
docker logs -f church_backend 2>&1 | grep --line-buffered -i error
```

### 6.3 Network Debugging

```bash
# Test Connectivity
docker compose exec backend curl -f http://postgres:5432
docker compose exec backend curl -f http://redis:6379

# DNS Resolution
docker compose exec backend nslookup postgres
docker compose exec backend nslookup redis

# Port Testing
docker compose exec backend nc -zv postgres 5432
docker compose exec backend nc -zv redis 6379

# Network Tools
docker compose exec backend netstat -tulpn
docker compose exec backend ss -tulpn
```

---

## 6. Performance Monitoring - مراقبة الأداء

```bash
# Resource Usage
docker stats
docker stats --no-stream --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.NetIO}}\t{{.BlockIO}}"

# Container Processes
docker top church_backend
docker top church_backend -eo pid,cmd

# Disk Usage
docker system df
docker system df -v

# Clean Up
docker system prune -a --volumes
docker system prune -a --volumes --filter "until=24h"
```

---

## 7. Build & Deploy Commands - أوامر البناء والنشر

### 7.1 Building Images

```bash
# Build All Services
docker compose -f docker/docker-compose.yml -f docker/docker-compose.prod.yml build

# Build Specific Service
docker compose build backend
docker compose build --no-cache controller

# Build with Build Args
docker compose build --build-arg NODE_ENV=production backend

# Parallel Build
docker compose build --parallel
```

### 7.2 Pushing Images

```bash
# Tag Images
docker tag church-backend:latest ghcr.io/org/church-backend:v1.2.0
docker tag church-controller:latest ghcr.io/org/church-controller:v1.2.0

# Push to Registry
docker push ghcr.io/org/church-backend:v1.2.0
docker push ghcr.io/org/church-controller:v1.2.0

# Push All Tags
docker push ghcr.io/org/church-backend --all-tags
```

### 7.3 Multi-platform Builds

```bash
# Setup Buildx
docker buildx create --name church-builder --use
docker buildx inspect --bootstrap

# Build Multi-platform
docker buildx build \
  --platform linux/amd64,linux/arm64 \
  -t ghcr.io/org/church-backend:v1.2.0 \
  --push \
  -f docker/Dockerfile.backend \
  ../backend/nestjs-api
```

---

## 8. CI/CD Integration - أوامر CI/CD

### 8.1 GitHub Actions Docker Commands

```yaml
# في GitHub Actions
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

## 9. Maintenance Commands - أوامر الصيانة

### 9.1 Cleanup Commands

```bash
# Remove Stopped Containers
docker container prune

# Remove Unused Images
docker image prune -a

# Remove Unused Volumes
docker volume prune

# Remove Unused Networks
docker network prune

# Complete Cleanup
docker system prune -a --volumes

# Selective Cleanup
docker system prune -a --volumes --filter "until=24h"
```

### 9.2 Disk Space Management

```bash
# Check Disk Usage
docker system df
docker system df -v

# Remove Build Cache
docker builder prune -a

# Remove Build Cache (Aggressive)
docker builder prune -a --filter "until=24h"
```

---

## 9. Security Commands - أوامر الأمان

### 9.1 Image Scanning

```bash
# Scan Image for Vulnerabilities
docker scan church-backend:latest
docker scan church-backend:latest --severity high

# Trivy Scanner
trivy image church-backend:latest
trivy image --severity HIGH,CRITICAL church-backend:latest

# SBOM Generation
syft church-backend:latest -o json > sbom.json
```

### 9.2 Content Trust

```bash
# Enable Content Trust
export DOCKER_CONTENT_TRUST=1

# Sign Image
docker trust sign church-backend:v1.2.0

# Verify Signature
docker trust inspect --pretty church-backend:v1.2.0
```

---

## 10. Quick Reference - مرجع سريع

### 10.1 Most Used Commands

| المهمة | الأمر |
|---------|-------|
| **Start Dev** | `docker compose -f docker/docker-compose.yml -f docker/docker-compose.dev.yml up -d` |
| **Stop All** | `docker compose down` |
| **View Logs** | `docker compose logs -f` |
| **Restart Service** | `docker compose restart <service>` |
| **Rebuild & Restart** | `docker compose up -d --build <service>` |
| **Run Migration** | `docker compose exec backend bunx prisma migrate deploy` |
| **Seed DB** | `docker compose exec backend bun run db:seed` |
| **Enter Container** | `docker compose exec -it backend sh` |
| **View Logs** | `docker compose logs -f --tail=100` |
| **Stop & Remove Volumes** | `docker compose down -v` |

### 3.2 Production Quick Commands

| المهمة | الأمر |
|---------|-------|
| **Deploy** | `docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build` |
| **Scale** | `docker compose up -d --scale backend=3` |
| **Update** | `docker compose pull && docker compose up -d --build` |
| **Rollback** | `docker compose down && docker compose up -d` |
| **Backup DB** | `docker compose exec postgres pg_dump -U church_user church_db \| gzip > backup.sql.gz` |
| **Restore DB** | `gunzip -c backup.sql.gz \| docker compose exec -T postgres pg_restore -U church_user -d church_db` |

---

## 11. Troubleshooting Quick Fixes - حلول سريعة للمشاكل الشائعة

```bash
# ❌ Port 3000 already in use
lsof -ti:3000 | xargs kill -9

# ❌ Database connection refused
docker compose up -d postgres && sleep 5 && docker compose exec postgres pg_isready -U church_user

# ❌ Prisma Client outdated
docker compose exec backend bun run db:generate

# ❌ Module not found
docker compose exec backend bun install

# ❌ Docker permission denied
sudo usermod -aG docker $USER && newgrp docker

# ❌ Out of disk space
docker system prune -a --volumes

# ❌ Container keeps restarting
docker compose logs --tail=50 <service>

# ❌ Database locked
docker compose exec postgres psql -U church_user -c "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = 'church_db';"

# ❌ Migration failed
docker compose exec backend bunx prisma migrate resolve --rolled-back "migration_name"
```

---

## 12. Aliases & Shortcuts - الاختصارات

```bash
# أضف إلى ~/.bashrc أو ~/.zshrc

# Docker Compose
alias dcu="docker compose up -d"
alias dcd="docker compose down"
alias dcl="docker compose logs -f"
alias dcr="docker compose restart"
alias dcb="docker compose up -d --build"
alias dcp="docker compose ps"
alias dce="docker compose exec -it"

# Docker
alias di="docker images"
alias dps="docker ps"
alias dpsa="docker ps -a"
alias dlog="docker logs -f"
alias din="docker inspect"
alias dex="docker exec -it"
alias drm="docker rm -f"
alias drmi="docker rmi"
alias dprune="docker system prune -a --volumes"

# Docker Compose Shortcuts
alias dcb="docker compose up -d --build"
alias dcd="docker compose down"
alias dcdv="docker compose down -v"
alias dcl="docker compose logs -f"
alias dcr="docker compose restart"
alias dce="docker compose exec -it"
alias dcp="docker compose ps"

# Database
alias dcdb="docker compose exec postgres psql -U church_user -d church_db"
alias dcdbb="docker compose exec postgres pg_dump -U church_user church_db | gzip > backup_\$(date +%Y%m%d).sql.gz"
alias dcdbr="gunzip -c backup.sql.gz | docker compose exec -T postgres pg_restore -U church_user -d church_db"

# Bun
alias bi="bun install"
alias bd="bun run dev"
alias bb="bun run build"
alias bt="bun run test"
alias bl="bun run lint"
alias bf="bun run format"

# Project Navigation
alias cdc="cd ~/projects/church-management-platform"
```

---

## 12. Complete Command Index - فهرس الأوامر الكامل

| الفئة | الأمر | الوصف |
|--------|-------|-------|
| **Lifecycle** | `docker compose up -d`, `down`, `restart`, `stop`, `start` | دورة حياة الحاويات |
| **Building** | `docker compose build`, `build --no-cache`, `build --parallel` | بناء الصور |
| **Logs** | `logs -f`, `logs --tail=100`, `logs --since=1h` | السجلات |
| **Execution** | `exec -it`, `exec -u root`, `exec -d` | تنفيذ الأوامر |
| **Images** | `build`, `push`, `pull`, `tag`, `rmi`, `history` | إدارة الصور |
| **Containers** | `ps`, `start`, `stop`, `restart`, `rm`, `inspect` | إدارة الحاويات |
| **Volumes** | `volume ls`, `create`, `rm`, `prune`, `inspect` | إدارة الحجوم |
| **Networks** | `network ls`, `create`, `connect`, `disconnect`, `rm` | إدارة الشبكات |
| **Database** | `exec postgres psql`, `pg_dump`, `pg_restore`, `prisma migrate` | عمليات قاعدة البيانات |
| **Redis** | `exec redis redis-cli`, `monitor`, `flushdb`, `info` | عمليات Redis |
| **Debugging** | `logs`, `exec -it`, `stats`, `top`, `cp`, `diff` | التصحيح |
| **Cleanup** | `system prune`, `image prune`, `volume prune`, `network prune` | التنظيف |
| **Security** | `scan`, `trivy`, `syft`, `trust sign` | الأمان |
| **CI/CD** | `build-push-action`, `buildx`, `cache-from/to` | التكامل المستمر |

---

*تم إنشاؤه في: 2026-11-27 | Phase 09 - Docker & Infrastructure*