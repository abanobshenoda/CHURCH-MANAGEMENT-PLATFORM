# Deployment Strategy - استراتيجية النشر

> **المرحلة**: Phase 09 - Docker & Infrastructure
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: DOCKER_GUIDE.md، DOCKER_COMMANDS.md، ENVIRONMENT_VARIABLES.md، SYSTEM_ARCHITECTURE.md

---

## 1. Overview - نظرة عامة

هذا الدليل يغطي استراتيجية النشر الكاملة لمشروع **Church Management Platform** عبر جميع البيئات: Development، Staging، و Production.

### 1.1 Deployment Architecture - معمارية النشر

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         Deployment Pipeline                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐  │
│  │  Code   │───▶│  Build  │───▶│  Test   │───▶│ Staging │───▶│Production│  │
│  │  Push   │    │  Images │    │  Suite  │    │ Deploy  │    │ Deploy  │  │
│  └─────────┘    └─────────┘    └─────────┘    └─────────┘    └─────────┘  │
│       │            │            │            │            │                │
│       ▼            ▼            ▼            ▼            ▼                │
│  GitHub         Docker         Unit/Int/    Docker          Blue-Green    │
│  Actions        Hub/           E2E Tests    Compose         Deployment    │
│                 GHCR                                                                 │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 1.2 Deployment Targets - أهداف النشر

| البيئة | الغرض | التحديث | التوفر |
|---------|-------|---------|--------|
| **Development** | التطوير المحلي | مستمر | فريق التطوير |
| **Staging** | اختبار التكامل | عند كل Push لـ develop | QA، Product Owner |
| **Production** | البيئة الحية | عند Release | المستخدمون النهائيون |

---

## 2. CI/CD Pipeline - خط أنابيب CI/CD

### 2.1 GitHub Actions Workflow

```yaml
# .github/workflows/ci-cd.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
    tags: ['v*']
  pull_request:
    branches: [main, develop]

env:
  REGISTRY: ghcr.io
  IMAGE_NAME: ${{ github.repository }}
  TURBO_TELEMETRY_DISABLED: 1

jobs:
  # ==========================================
  # LINT & TYPE CHECK
  # ==========================================
  lint-and-typecheck:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
        with:
          bun-version: 1.1.0
      - name: Install dependencies
        run: bun install --frozen-lockfile
      - name: Lint
        run: bun run lint
      - name: Type Check
        run: bun run typecheck
      - name: Format Check
        run: bun run format:check

  # ==========================================
  # TEST
  # ==========================================
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:18
        env:
          POSTGRES_DB: test_church_db
          POSTGRES_USER: test
          POSTGRES_PASSWORD: test
        ports: ["5432:5432"]
        options: >-
          --health-cmd "pg_isready -U test"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
      redis:
        image: redis:7-alpine
        ports: ["6379:6379"]
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
        with:
          bun-version: 1.1.0
      - name: Install dependencies
        run: bun install --frozen-lockfile
      - name: Generate Prisma Client
        run: bun run db:generate
      - name: Run Migrations
        run: bun run db:migrate
        env:
          DATABASE_URL: postgresql://test:test@localhost:5432/test_church_db
      - name: Run Tests
        run: bun run test
        env:
          DATABASE_URL: postgresql://test:test@localhost:5432/test_church_db
          REDIS_URL: redis://localhost:6379

  # ==========================================
  # BUILD
  # ==========================================
  build:
    needs: [lint-and-typecheck, test]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
        with:
          bun-version: 1.1.0
      - name: Install dependencies
        run: bun install --frozen-lockfile
      - name: Generate Prisma Client
        run: bun run db:generate
      - name: Generate API Types
        run: bun run generate:types
      - name: Build All
        run: bun run build
      - name: Upload Build Artifacts
        uses: actions/upload-artifact@v4
        with:
          name: build-output
          path: |
            apps/**/.next
            apps/**/dist
            backend/**/dist
            packages/**/dist
          retention-days: 7

  # ==========================================
  # DOCKER BUILD & PUSH
  # ==========================================
  docker-build:
    needs: build
    runs-on: ubuntu-latest
    if: github.event_name == 'push' || github.event_name == 'workflow_dispatch'
    steps:
      - uses: actions/checkout@v4
      - uses: docker/setup-buildx-action@v3
      - name: Login to GHCR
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
          tags: ghcr.io/${{ github.repository }}/backend:${{ github.sha }}
          cache-from: type=gha
          cache-to: type=gha,mode=max
      - name: Build & Push Controller
        uses: docker/build-push-action@v5
        with:
          context: ./apps/controller
          file: docker/Dockerfile.frontend
          push: true
          tags: ghcr.io/${{ github.repository }}/controller:${{ github.sha }}
          cache-from: type=gha
          cache-to: type=gha,mode=max
      - name: Build & Push Deacons
        uses: docker/build-push-action@v5
        with:
          context: ./apps/deacons-website
          file: docker/Dockerfile.frontend
          push: true
          tags: ghcr.io/${{ github.repository }}/deacons:${{ github.sha }}
      - name: Build & Push Liturgy
        uses: docker/build-push-action@v5
        with:
          context: ./apps/liturgy-presentation
          file: docker/Dockerfile.frontend
          push: true
          tags: ghcr.io/${{ github.repository }}/liturgy:${{ github.sha }}
      - name: Build & Push Synaxarion
        uses: docker/build-push-action@v5
        with:
          context: ./apps/synaxarion-website
          file: docker/Dockerfile.frontend
          push: true
          tags: ghcr.io/${{ github.repository }}/synaxarion:${{ github.sha }}

  # ==========================================
  # DEPLOY STAGING
  # ==========================================
  deploy-staging:
    needs: docker-build
    if: github.ref == 'refs/heads/develop'
    runs-on: ubuntu-latest
    environment: staging
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to Staging
        run: ./scripts/deploy.sh staging
        env:
          DEPLOY_KEY: ${{ secrets.STAGING_DEPLOY_KEY }}
          STAGING_SERVER: ${{ secrets.STAGING_SERVER }}
          DEPLOY_USER: ${{ secrets.DEPLOY_USER }}

  # ==========================================
  # DEPLOY PRODUCTION
  # ==========================================
  deploy-production:
    needs: docker-build
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to Production
        run: ./scripts/deploy.sh production
        env:
          DEPLOY_KEY: ${{ secrets.PRODUCTION_DEPLOY_KEY }}
          PRODUCTION_SERVER: ${{ secrets.PRODUCTION_SERVER }}
          DEPLOY_USER: ${{ secrets.DEPLOY_USER }}
```

### 2.2 Pipeline Stages Summary

| المرحلة | الشرط | المهام | الوقت المتوقع |
|----------|--------|-------|--------------|
| **Lint & Typecheck** | Always | ESLint, TypeScript, Prettier | ~2 min |
| **Test** | Always | Unit, Integration, E2E | ~5 min |
| **Build** | After Lint+Test | Compile, Generate Types | ~3 min |
| **Docker Build** | After Build | Build & Push Images | ~5 min |
| **Deploy Staging** | Push to develop | Auto-deploy to Staging | ~3 min |
| **Deploy Production** | Push to main / Tag | Manual Approval + Deploy | ~5 min |

---

## 3. Deployment Strategies - استراتيجيات النشر

### 3.1 Blue-Green Deployment (Production)

```bash
#!/bin/bash
# scripts/deploy-blue-green.sh

set -e

ENVIRONMENT=$1  # production
CURRENT_COLOR=$(docker compose -f docker-compose.yml -f docker-compose.prod.yml ps --format json | jq -r '.[] | select(.Service=="nginx") | .Labels["color"]' | head -1)

if [ "$CURRENT_COLOR" = "blue" ]; then
    NEW_COLOR="green"
    NEW_PORT=3000
    OLD_PORT=3001
else
    NEW_COLOR="blue"
    NEW_PORT=3001
    OLD_PORT=3000
fi

echo "Current: $CURRENT_COLOR, Deploying to: $NEW_COLOR"

# 1. Deploy new version to inactive color
docker compose -f docker-compose.yml -f docker-compose.prod.yml \
  --env-file .env.production \
  --profile $NEW_COLOR up -d --build

# 2. Health Check
for i in {1..30}; do
  if curl -f http://localhost:${NEW_PORT}/health; then
    echo "New version healthy!"
    break
  fi
  sleep 2
done

# 3. Switch Traffic (Update Nginx)
sed -i "s/server backend:${OLD_PORT}/server backend:${NEW_PORT}/" /etc/nginx/conf.d/backend.conf
nginx -s reload

# 4. Verify
sleep 5
if curl -f https://church.com/health; then
  echo "Switch successful!"
  
  # 5. Stop old version
  docker compose stop backend-${CURRENT_COLOR}
  
  # 6. Update Current Color Marker
  echo $NEW_COLOR > /etc/church/current_color
  
  echo "✅ Blue-Green deployment successful!"
else
  echo "❌ Health check failed, rolling back..."
  docker compose stop backend-${NEW_COLOR}
  exit 1
fi
```

### 3.2 Rolling Update (Alternative)

```yaml
# docker-compose.prod.yml - Rolling Update Strategy
services:
  backend:
    deploy:
      replicas: 3
      update_config:
        parallelism: 1
        delay: 10s
        order: start-first
        failure_action: rollback
        monitor: 30s
        max_failure_ratio: 0.3
      restart_policy:
        condition: on-failure
        delay: 5s
        max_attempts: 3
      resources:
        limits:
          memory: 1G
        reservations:
          memory: 512M
```

### 3.3 Canary Deployment (Advanced)

```yaml
# Nginx Canary Configuration
# في nginx.conf
split_clients "$remote_addr" $canary {
    5% "canary";
    95% "stable";
}

server {
    location /api/ {
        set $target "stable";
        if ($canary = "canary") {
            set $target "canary";
        }
        proxy_pass http://backend_${target};
    }
}

# Backend Services
services:
  backend-stable:
    image: church-backend:v1.1.0
    deploy:
      replicas: 3
  
  backend-canary:
    image: church-backend:v1.2.0-rc1
    deploy:
      replicas: 1
```

---

## 4. Environment-Specific Deployment - النشر حسب البيئة

### 4.1 Development Deployment

```bash
#!/bin/bash
# scripts/deploy-dev.sh

echo "🚀 Deploying to Development..."

# 1. Pull latest
git pull origin develop

# 2. Install dependencies
bun install

# 2. Generate Prisma Client
bun run db:generate

# 3. Push Schema (Dev only)
bun run db:push

# 4. Seed (optional)
bun run db:seed

# 5. Start Dev Servers
bun run dev
```

```yaml
# docker-compose.dev.yml additions
services:
  backend:
    command: bun run start:debug
    ports:
      - "3001:3001"
      - "9229:9229"  # Debug port
    environment:
      LOG_LEVEL: debug
      
  controller:
    command: bun run dev
    environment:
      NEXT_TELEMETRY_DISABLED: 1
```

### 4.2 Staging Deployment

```bash
#!/bin/bash
# scripts/deploy-staging.sh

set -e

echo "🚀 Deploying to Staging..."

# 1. Pull latest develop
git fetch origin
git checkout develop
git pull origin develop

# 2. Build images
docker compose -f docker-compose.yml -f docker-compose.staging.yml build

# 2. Run migrations
docker compose -f docker-compose.yml -f docker-compose.staging.yml run --rm backend bun run db:migrate

# 3. Deploy
docker compose -f docker-compose.yml -f docker-compose.staging.yml up -d

# 3. Health checks
sleep 10
curl -f https://staging.church.com/health || exit 1

# 4. Run smoke tests
npm run test:smoke -- --baseUrl=https://staging.church.com

# 4. Notify
curl -X POST $SLACK_WEBHOOK -d '{"text":"✅ Staging deployed successfully!"}'

echo "✅ Staging deployment complete!"
```

```yaml
# docker-compose.staging.yml
services:
  backend:
    environment:
      NODE_ENV: staging
      LOG_LEVEL: info
    deploy:
      replicas: 2
      resources:
        limits:
          memory: 1G
          
  controller:
    environment:
      NEXT_PUBLIC_API_URL: https://api-staging.church.com
    deploy:
      replicas: 2
```

### 4.3 Production Deployment

```bash
#!/bin/bash
# scripts/deploy-production.sh

set -e

VERSION=$1  # e.g., v1.2.0

if [ -z "$VERSION" ]; then
  echo "Usage: $0 <version>"
  exit 1
fi

echo "🚀 Deploying Production Version: $VERSION"

# 1. Pre-deployment Checks
echo "🔍 Running pre-deployment checks..."
./scripts/pre-deploy-check.sh

# 2. Blue-Green Deploy
echo "🔄 Starting Blue-Green deployment..."
./scripts/deploy-blue-green.sh production

# 3. Post-deployment Verification
echo "✅ Verifying deployment..."
./scripts/post-deploy-check.sh

# 4. Smoke Tests
echo "🧪 Running smoke tests..."
npm run test:smoke -- --baseUrl=https://church.com

# 5. Update DNS (if needed)
# aws route53 change-resource-record-sets ...

# 5. Notify
curl -X POST $SLACK_WEBHOOK -d '{"text":"✅ Production v'$VERSION' deployed successfully!"}'

echo "✅ Production deployment complete!"
```

```bash
#!/bin/bash
# scripts/pre-deploy-check.sh

echo "🔍 Pre-deployment Checks..."

# 1. Check required env vars
required_vars=("JWT_SECRET" "JWT_REFRESH_SECRET" "DATABASE_URL" "REDIS_URL")
for var in "${vars[@]}"; do
  if [ -z "${!var}" ]; then
    echo "❌ Missing: $var"
    exit 1
  fi
done

# 2. Check Docker images exist
for img in backend controller deacons liturgy synaxarion; do
  if ! docker image inspect ghcr.io/org/church-$img:$VERSION >/dev/null 2>&1; then
    echo "❌ Image not found: church-$img:$VERSION"
    exit 1
  fi
done

# 3. Database backup
echo "📦 Creating database backup..."
./scripts/backup-db.sh

# 4. Check disk space
DISK_USAGE=$(df / | awk 'NR==2 {print $5}' | sed 's/%//')
if [ $DISK_USAGE -gt 80 ]; then
  echo "⚠️ Disk usage > 80%: ${DISK_USAGE}%"
fi

echo "✅ Pre-deployment checks passed"
```

```bash
#!/bin/bash
# scripts/post-deploy-check.sh

echo "✅ Post-deployment verification..."

# 1. Health Checks
services=("controller" "deacons" "liturgy" "synaxarion" "backend")
for svc in "${services[@]}"; do
  if curl -f https://church.com/health/$svc; then
    echo "✅ $svc healthy"
  else
    echo "❌ $svc unhealthy"
    exit 1
  fi
done

# 2. API Smoke Test
curl -f https://api.church.com/api/v1/health || exit 1

# 3. Database connectivity
docker compose exec backend bunx prisma db execute --stdin <<< "SELECT 1;" || exit 1

# 4. Critical User Flow
# - Login
# - Create Member
# - Create Event
# - Record Attendance

echo "✅ All post-deployment checks passed"
```

---

## 5. Database Migration Strategy - استراتيجية ترحيل قاعدة البيانات

### 5.1 Migration Workflow

```bash
#!/bin/bash
# scripts/migrate-db.sh

set -e

ENVIRONMENT=$1  # development|staging|production

echo "🗄️ Running database migrations for $ENVIRONMENT..."

# 1. Backup (Production only)
if [ "$ENVIRONMENT" = "production" ]; then
  echo "📦 Creating pre-migration backup..."
  ./scripts/backup-db.sh pre-migration-$(date +%Y%m%d-%H%M%S)
fi

# 2. Run Migrations
echo "🔄 Running migrations..."
docker compose -f docker-compose.yml -f docker-compose.${ENVIRONMENT}.yml \
  exec -T backend bunx prisma migrate deploy

# 3. Verify
echo "✅ Verifying migration..."
docker compose exec backend bunx prisma migrate status

# 4. Post-migration verification
if [ "$ENVIRONMENT" = "production" ]; then
  # Verify critical data
  docker compose exec backend bun run scripts/verify-migration.js
fi

echo "✅ Migration complete"
```

### 5.2 Migration Best Practices

```markdown
## Database Migration Guidelines

### 1. Naming Convention
- Format: `YYYYMMDDHHMMSS_description`
- Example: `20261127100000_add_member_national_id_index`

### 2. Migration Types
- **Additive**: Add columns, tables, indexes (Safe)
- **Modifying**: Change column types, constraints (Careful)
- **Destructive**: Drop columns, tables (Dangerous - requires downtime)

### 3. Safety Rules
- ✅ Always backup before migration (Production)
- ✅ Test migrations in Staging first
- ✅ Use transactions for multi-step migrations
- ✅ Add indexes concurrently (PostgreSQL: CREATE INDEX CONCURRENTLY)
- ✅ Avoid locking tables for long periods
- ❌ Never drop columns in same migration as adding
- ❌ Never rename columns without alias period

### 4. Rollback Plan
- Every migration must have rollback plan
- Test rollback in Staging
- Document rollback steps in migration file

### 5. Example Safe Migration
```sql
-- Safe: Add column with default
ALTER TABLE members ADD COLUMN national_id_hash VARCHAR(255);
CREATE INDEX CONCURRENTLY idx_members_national_id_hash ON members(national_id_hash);

-- Safe: Add index concurrently
CREATE INDEX CONCURRENTLY idx_members_church_active ON members(church_id, is_active);

-- Careful: Change column type (requires steps)
-- 1. Add new column
-- 2. Copy data
-- 3. Switch reads
-- 4. Drop old column (separate migration)
```
```

---

## 6. Rollback Procedures - إجراءات التراجع

### 6.1 Application Rollback

```bash
#!/bin/bash
# scripts/rollback.sh

set -e

VERSION=$1  # Version to rollback to (e.g., v1.1.0)

if [ -z "$VERSION" ]; then
  echo "Usage: $0 <version-to-rollback-to>"
  exit 1
fi

echo "🔄 Rolling back to version $VERSION..."

# 1. Verify version exists
if ! git tag -l | grep -q "^$VERSION$"; then
  echo "❌ Version $VERSION not found"
  exit 1
fi

# 2. Blue-Green Rollback (if applicable)
CURRENT_COLOR=$(cat /etc/church/current_color 2>/dev/null || echo "blue")
if [ "$CURRENT_COLOR" = "blue" ]; then
  PREVIOUS_COLOR="green"
else
  PREVIOUS_COLOR="blue"
fi

# Check if previous version is still running
if docker compose ps | grep -q "backend-${PREVIOUS_COLOR}"; then
  echo "🔄 Switching back to $PREVIOUS_COLOR..."
  sed -i "s/backend:${CURRENT_COLOR_PORT}/backend:${PREVIOUS_COLOR_PORT}/" /etc/nginx/conf.d/backend.conf
  nginx -s reload
  docker compose stop backend-${CURRENT_COLOR}
  echo $PREVIOUS_COLOR > /etc/church/current_color
else
  # 3. Full Rollback via Tag
  echo "🔄 Deploying version $VERSION..."
  git checkout $VERSION
  ./scripts/deploy-production.sh $VERSION
fi

# 4. Database Rollback (if needed)
if [ "$2" = "--with-db" ]; then
  echo "🗄️ Rolling back database..."
  ./scripts/rollback-db.sh $VERSION
fi

echo "✅ Rollback to $VERSION complete"
```

### 6.2 Database Rollback

```bash
#!/bin/bash
# scripts/rollback-db.sh

set -e

TARGET_MIGRATION=$1  # Migration name to rollback to

if [ -z "$TARGET_MIGRATION" ]; then
  echo "Usage: $0 <target_migration_name>"
  exit 1
fi

echo "🔄 Rolling back database to migration: $TARGET_MIGRATION..."

# 1. Verify migration exists
if ! docker compose exec backend bunx prisma migrate status | grep -q "$TARGET_MIGRATION"; then
  echo "❌ Migration $TARGET_MIGRATION not found"
  exit 1
fi

# 2. Rollback
docker compose exec backend bunx prisma migrate resolve --rolled-back "$TARGET_MIGRATION"

# 3. Verify
docker compose exec backend bunx prisma migrate status

echo "✅ Database rolled back to $TARGET_MIGRATION"
```

### 6.3 Emergency Rollback Checklist

```markdown
## Emergency Rollback Checklist

### Application Rollback
- [ ] Identify last stable version (git tag)
- [ ] Verify Docker image exists for that version
- [ ] Execute Blue-Green switch or full redeploy
- [ ] Verify health checks pass
- [ ] Run smoke tests
- [ ] Update monitoring/alerting
- [ ] Notify team

### Database Rollback
- [ ] Identify target migration
- [ ] Verify backup exists (pre-migration)
- [ ] Execute Prisma rollback
- [ ] Verify data integrity
- [ ] Run data validation scripts
- [ ] Update application if schema changed

### Communication
- [ ] Alert on-call engineer
- [ ] Post in #incidents Slack channel
- [ ] Update status page
- [ ] Notify stakeholders
- [ ] Schedule post-mortem

### Post-Rollback
- [ ] Verify all services healthy
- [ ] Run full test suite
- [ ] Check error rates
- [ ] Monitor for 30 minutes
- [ ] Document incident
```

---

## 7. Monitoring & Observability - المراقبة والرصد

### 7.1 Health Checks

```bash
#!/bin/bash
# scripts/health-check.sh

SERVICES=("controller" "deacons" "liturgy" "synaxarion" "backend" "postgres" "redis")

echo "🏥 Health Check Report - $(date)"
echo "=================================="

for service in "${SERVICES[@]}"; do
  if docker compose ps | grep -q "$service.*Up"; then
    # HTTP Health Check
    case $service in
      "backend")
        if curl -sf http://localhost:3001/api/health >/dev/null; then
          echo "✅ $service: Healthy"
        else
          echo "❌ $service: Unhealthy (HTTP)"
        fi
        ;;
      "postgres")
        if docker compose exec postgres pg_isready -U church_user >/dev/null 2>&1; then
          echo "✅ $service: Healthy"
        else
          echo "❌ $service: Unhealthy"
        fi
        ;;
      "redis")
        if docker compose exec redis redis-cli ping | grep -q PONG; then
          echo "✅ $service: Healthy"
        else
          echo "❌ $service: Unhealthy"
        fi
        ;;
      *)
        # HTTP Services
        PORT_MAP=("controller:3000" "deacons:3002" "liturgy:3003" "synaxarion:3004")
        for mapping in "${PORT_MAP[@]}"; do
          IFS=':' read -r svc port <<< "$mapping"
          if [ "$svc" = "$service" ]; then
            if curl -sf "http://localhost:$port/health" >/dev/null; then
              echo "✅ $service: Healthy"
            else
              echo "❌ $service: Unhealthy"
            fi
          fi
        done
        ;;
    esac
  else
    echo "❌ $service: Container Down"
  fi
done

echo "=================================="
```

### 7.2 Monitoring Stack (Prometheus + Grafana)

```yaml
# docker-compose.monitoring.yml
version: '3.8'

services:
  prometheus:
    image: prom/prometheus:latest
    ports:
      - "9090:9090"
    volumes:
      - ./prometheus/prometheus.yml:/etc/prometheus/prometheus.yml
      - prometheus_data:/prometheus
    command:
      - '--config.file=/etc/prometheus/prometheus.yml'
      - '--storage.tsdb.path=/prometheus'
      - '--web.console.libraries=/usr/share/prometheus/console_libraries'
      - '--web.console.templates=/usr/share/prometheus/consoles'

  grafana:
    image: grafana/grafana:latest
    ports:
      - "3001:3000"
    environment:
      GF_SECURITY_ADMIN_USER: admin
      GF_SECURITY_ADMIN_PASSWORD: ${GRAFANA_PASSWORD}
      GF_INSTALL_PLUGINS: grafana-piechart-panel
    volumes:
      - grafana_data:/var/lib/grafana
      - ./grafana/dashboards:/etc/grafana/provisioning/dashboards
      - ./grafana/datasources:/etc/grafana/provisioning/datasources
    depends_on:
      - prometheus

  loki:
    image: grafana/loki:latest
    ports:
      - "3100:3100"
    volumes:
      - ./loki/config.yml:/etc/loki/local-config.yaml
      - loki_data:/loki
    command: -config.file=/etc/loki/local-config.yaml

  promtail:
    image: grafana/promtail:latest
    volumes:
      - /var/log:/var/log
      - ./promtail/config.yml:/etc/promtail/config.yml
    depends_on:
      - loki

volumes:
  prometheus_data:
  grafana_data:
  loki_data:
```

### 7.3 Key Metrics to Monitor

```markdown
## Key Metrics Dashboard

### Application Metrics
- **Response Time**: p50, p95, p99 (< 200ms target)
- **Error Rate**: < 0.1%
- **Throughput**: Requests/second
- **Availability**: > 99.9%

### Infrastructure Metrics
- **CPU Usage**: < 70%
- **Memory Usage**: < 80%
- **Disk Usage**: < 80%
- **Network I/O**: Normal range
- **Disk I/O**: Normal range

### Database Metrics
- **Connection Pool**: < 80% utilized
- **Query Latency**: p95 < 100ms
- **Slow Queries**: 0
- **Deadlocks**: 0
- **Replication Lag**: < 1s

### Business Metrics
- **Active Users**: Daily/Monthly
- **Attendance Rate**: > 80%
- **Exam Completion**: > 90%
- **Member Growth**: Monthly trend

### Alerting Rules
```yaml
# Prometheus Alert Rules
groups:
  - name: church-alerts
    rules:
      - alert: HighErrorRate
        expr: rate(http_requests_total{status=~"5.."}[5m]) > 0.05
        for: 2m
        labels:
          severity: critical
        annotations:
          summary: "High error rate detected"
          
      - alert: HighResponseTime
        expr: histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m])) > 1
        for: 5m
        labels:
          severity: warning
        annotations:
          summary: "High response time"
          
      - alert: DatabaseDown
        expr: pg_up == 0
        for: 1m
        labels:
          severity: critical
        annotations:
          summary: "PostgreSQL is down"
          
      - alert: HighMemoryUsage
        expr: (container_memory_usage_bytes / container_spec_memory_limit_bytes) > 0.85
        for: 5m
        labels:
          severity: warning
        annotations:
          summary: "Container memory usage high"
```
```

---

## 8. Security Deployment - النشر الآمن

### 8.1 Security Checklist

```markdown
## Security Deployment Checklist

### Pre-Deployment
- [ ] All secrets in Secret Manager (not in code)
- [ ] TLS 1.2+ enforced
- [ ] Security headers configured
- [ ] Rate limiting enabled
- [ ] CORS properly configured
- [ ] CSP headers set
- [ ] Dependencies scanned for vulnerabilities
- [ ] Container images scanned (Trivy)
- [ ] Base images updated
- [ ] Non-root user in containers

### Network Security
- [ ] Private networks for internal services
- [ ] Database not exposed publicly
- [ ] Redis not exposed publicly
- [ ] Internal communication encrypted
- [ ] Firewall rules minimal
- [ ] WAF configured (if applicable)

### Access Control
- [ ] RBAC implemented
- [ ] Principle of least privilege
- [ ] Service accounts with minimal permissions
- [ ] Audit logging enabled
- [ ] Regular access reviews

### Compliance
- [ ] Data encryption at rest
- [ ] Data encryption in transit
- [ ] PII handling documented
- [ ] Audit logs retained
- [ ] Backup encryption verified
```

### 8.2 Security Scanning in Pipeline

```yaml
# .github/workflows/security-scan.yml
name: Security Scan

on:
  push:
    branches: [main, develop]
  schedule:
    - cron: '0 2 * * *'  # Daily at 2 AM

jobs:
  trivy-scan:
    name: Trivy Vulnerability Scan
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run Trivy
        uses: aquasecurity/trivy-action@master
        with:
          scan-type: 'fs'
          scan-ref: '.'
          format: 'sarif'
          output: 'trivy-results.sarif'
      - name: Upload to GitHub Security
        uses: github/codeql-action/upload-sarif@v3
        with:
          sarif_file: 'trivy-results.sarif'

  dependency-check:
    name: Dependency Check
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Check Dependencies
        run: bun audit --audit-level=high
      - name: Check for outdated packages
        run: bun outdated --depth=0

  container-scan:
    name: Container Scan
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build Images
        run: docker compose -f docker-compose.yml -f docker-compose.prod.yml build
      - name: Scan Images
        uses: aquasecurity/trivy-action@master
        with:
          image-ref: 'ghcr.io/org/church-backend:${{ github.sha }}'
          severity: 'HIGH,CRITICAL'
          exit-code: '1'
```

---

## 9. Backup & Disaster Recovery - النسخ الاحتياطي واستعادة الكارثة

### 9.1 Backup Strategy

```markdown
## Backup Strategy

### Database Backups
| النوع | التكرار | الاحتفاظ | الموقع |
|------|---------|----------|-------|
| Full Backup | يومي (2 AM) | 30 يوم | S3 / MinIO |
| Incremental | كل 6 ساعات | 7 أيام | S3 / MinIO |
| WAL Archiving | مستمر | 30 يوم | S3 / MinIO |
| Pre-Migration | قبل كل Migration | 90 يوم | S3 / MinIO |

### File Storage Backups
| النوع | التكرار | الاحتفاظ | الموقع |
|------|---------|----------|-------|
| User Uploads | يومي | 30 يوم | S3 Cross-region |
| Application Code | لكل Deploy | غير محدود | Git/GitHub |
| Configuration | لكل تغيير | غير محدود | Git/Secrets Manager |

### Backup Verification
- **Weekly**: Test restore من Full Backup
- **Monthly**: Full DR Drill
- **Quarterly**: Full RTO/RTO Test
```

### 9.2 Backup Scripts

```bash
#!/bin/bash
# scripts/backup-full.sh

set -e

BACKUP_DIR="/backups"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="church_db"
DB_USER="church_user"

echo "📦 Starting full backup at $(date)"

# 1. Database Backup
echo "🗄️ Backing up database..."
docker compose exec -T postgres pg_dump -U church_user -d church_db \
  --format=custom --compress=9 --file="/tmp/backup_${DATE}.dump"

docker cp church_postgres:/tmp/backup_${DATE}.dump "${BACKUP_DIR}/db_${DATE}.dump"

# 2. Compress
gzip -9 "${BACKUP_DIR}/db_${DATE}.dump"

# 3. Upload to S3/MinIO
aws s3 cp "${BACKUP_DIR}/db_${DATE}.dump.gz" "s3://church-backups/database/db_${DATE}.dump.gz"

# 4. File Storage Backup
echo "📁 Backing up file storage..."
tar -czf "${BACKUP_DIR}/files_${DATE}.tar.gz" -C /app/storage .
aws s3 cp "${BACKUP_DIR}/files_${DATE}.tar.gz" "s3://church-backups/files/files_${DATE}.tar.gz"

# 3. Configuration Backup
echo "⚙️ Backing up configuration..."
tar -czf "${BACKUP_DIR}/config_${DATE}.tar.gz" \
  docker/docker-compose.yml \
  docker/docker-compose.prod.yml \
  .env.production \
  docker/nginx/ \
  docker/postgres/init/

aws s3 cp "${BACKUP_DIR}/config_${DATE}.tar.gz" "s3://church-backups/config/config_${DATE}.tar.gz"

# 4. Cleanup local (keep last 7 days)
find ${BACKUP_DIR} -name "*.gz" -mtime +7 -delete
find ${BACKUP_DIR} -name "*.dump" -mtime +7 -delete

# 4. Verify
aws s3 ls s3://church-backups/database/ | grep "${DATE}"
aws s3 ls s3://church-backups/files/ | grep "${DATE}"

echo "✅ Backup completed at $(date)"
```

### 9.3 Disaster Recovery Plan

```markdown
## Disaster Recovery Plan (DRP)

### Recovery Time Objective (RTO): 4 hours
### Recovery Point Objective (RPO): 1 hour

### Scenario 1: Database Corruption
1. Stop application: `docker compose stop backend controller deacons liturgy synaxarion`
2. Restore latest clean backup: `./scripts/restore-db.sh latest`
3. Run migrations: `docker compose exec backend bunx prisma migrate deploy`
4. Start application: `docker compose up -d`
4. Verify: `./scripts/health-check.sh`
**Estimated Time**: 2 hours

### Scenario 2: Complete Server Loss
1. Provision new server (Terraform/Ansible): 30 min
2. Deploy Docker & dependencies: 15 min
3. Restore database from S3: 45 min
5. Deploy application: 30 min
6. DNS switch: 15 min
7. Verify: 15 min
**Estimated Time**: 2.5 hours

### Scenario 3: Region Outage
1. Failover to DR region (DNS switch): 5 min
2. Verify DR environment: 15 min
3. Update DNS: 5 min
**Estimated Time**: 25 minutes

### Recovery Contacts
- Primary: DevOps Lead - +20-xxx-xxx-xxxx
- Secondary: Backend Lead - +20-xxx-xxx-xxxx
- Database Admin: +20-xxx-xxx-xxxx
- Cloud Provider Support: AWS/Enterprise Support
```

---

## 10. Rollout Plan - خطة الطرح

### 10.1 Release Timeline

```markdown
## Release Timeline (Monthly Release Cycle)

### Week 1: Development Complete
- Feature freeze
- Code freeze
- Final QA in Staging

### Week 2: Release Preparation
- Monday: Create Release Branch
- Tuesday: Final QA, Performance Testing
- Wednesday: Security Scan
- Thursday: Create Release Candidate
- Friday: RC Testing

### Week 3: Release Week
- Monday: Final RC Approval
- Tuesday: Production Deploy (Blue-Green)
- Wednesday: Post-deploy Monitoring
- Thursday: Smoke Tests + User Acceptance
- Friday: Release Announcement

### Week 4: Stabilization
- Monitor metrics
- Address any issues
- Plan next sprint
```

### 10.2 Release Checklist

```markdown
## Release Checklist

### Pre-Release
- [ ] All features merged to develop
- [ ] All tests passing (Unit, Integration, E2E)
- [ ] Security scan passed
- [ ] Performance benchmarks met
- [ ] CHANGELOG.md updated
- [ ] Version bumped in all packages
- [ ] Release branch created
- [ ] Staging deployment successful
- [ ] Staging QA sign-off
- [ ] Release notes drafted
- [ ] Rollback plan documented

### Release Day
- [ ] Production deploy initiated
- [ ] Blue-Green switch verified
- [ ] Health checks passing
- [ ] Smoke tests passing
- [ ] Monitoring alerts normal
- [ ] DNS updated (if needed)
- [ ] Cache warmed up
- [ ] Release announcement sent

### Post-Release
- [ ] Monitor metrics for 2 hours
- [ ] Check error rates
- [ ] Verify critical user flows
- [ ] Update status page
- [ ] Send release announcement
- [ ] Schedule post-mortem (if issues)
- [ ] Archive release branch
```

---

## 11. Runbooks - أدلة التشغيل

### 11.1 Common Operations

```markdown
## Common Operations Runbook

### Scale Backend
```bash
docker compose up -d --scale backend=5
```

### Restart Service
```bash
docker compose restart backend
# أو
docker compose restart controller deacons
```

### View Logs
```bash
# All services
docker compose logs -f

# Specific service
docker compose logs -f backend

# Last 100 lines
docker compose logs --tail=100 backend
```

### Database Operations
```bash
# Connect
docker compose exec postgres psql -U church_user -d church_db

# Backup
docker compose exec postgres pg_dump -U church_user church_db | gzip > backup.sql.gz

# Restore
gunzip -c backup.sql.gz | docker compose exec -T postgres pg_restore -U church_user -d church_db
```

### Clear Cache
```bash
# Redis
docker compose exec redis redis-cli flushdb

# Application Cache (if any)
docker compose exec backend bun run cache:clear
```

### Certificate Renewal
```bash
# Let's Encrypt
docker compose run --rm certbot renew
docker compose reload nginx
```

---

## 12. Appendix - ملاحق

### 12.1 Port Reference

| الخدمة | المنفذ الداخلي | المنفذ الخارجي | البروتوكول |
|--------|--------------|--------------|------------|
| Controller | 3000 | 3000 (dev) / 80/443 (prod) | HTTP/HTTPS |
| Deacons | 3000 | 3002 (dev) / 80/443 (prod) | HTTP/HTTPS |
| Liturgy | 3000 | 3003 (dev) / 80/443 (prod) | HTTP/HTTPS |
| Synaxarion | 3000 | 3004 (dev) / 80/443 (prod) | HTTP/HTTPS |
| Backend API | 3001 | 3001 | HTTP |
| PostgreSQL | 5432 | 5432 | TCP |
| Redis | 6379 | 6379 | TCP |
| Nginx | 80/443 | 80/443 | HTTP/HTTPS |
| Prometheus | 9090 | 9090 | HTTP |
| Grafana | 3000 | 3001 | HTTP |
| Loki | 3100 | 3100 | HTTP |

### 12.2 Useful Commands Cheatsheet

```bash
# Quick Commands
alias dc='docker compose'
alias dcu='docker compose up -d'
alias dcd='docker compose down'
alias dcl='docker compose logs -f'
alias dcr='docker compose restart'
alias dcb='docker compose up -d --build'
alias dce='docker compose exec -it'
alias dcp='docker compose ps'

# Database
alias dcdb='docker compose exec postgres psql -U church_user -d church_db'
alias dcdbb='docker compose exec postgres pg_dump -U church_user church_db | gzip > backup_$(date +%Y%m%d).sql.gz'
alias dcdbr='gunzip -c backup.sql.gz | docker compose exec -T postgres pg_restore -U church_user -d church_db'

# Logs
alias dclf='docker compose logs -f'
alias dclt='docker compose logs --tail=100'

# Build
alias dcb='docker compose up -d --build'
alias dcbnc='docker compose build --no-cache'

# Cleanup
alias dclean='docker system prune -a --volumes'
```

---

## 13. Version History - سجل الإصدارات

| الإصدار | التاريخ | الوصف | النشر |
|---------|---------|-------|-------|
| v1.0.0 | 2026-12-01 | Initial Release | Production |
| v1.0.1 | 2026-12-15 | Hotfix: JWT Refresh Race | Hotfix |
| v1.1.0 | 2027-01-15 | Feature: Liturgical Theming | Production |
| v1.2.0 | 2027-02-15 | Feature: Offline Sync | Production |

---

*تم إنشاؤه في: 2026-11-27 | Phase 09 - Docker & Infrastructure*