# CI/CD Pipeline Documentation - توثيق خط أنابيب CI/CD

> **المرحلة**: Phase 09 - Docker & Infrastructure
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: DEPLOYMENT.md، DOCKER_GUIDE.md، SYSTEM_ARCHITECTURE.md

---

## 1. Overview - نظرة عامة

هذا الدليل يوثق خط أنابيب **CI/CD (Continuous Integration / Continuous Deployment)** الكامل لمشروع **Church Management Platform**.

### 1.1 Pipeline Overview - نظرة عامة على الخط الأنابيب

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                           CI/CD Pipeline Architecture                                │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                      │
│  ┌──────────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────────┐   │
│  │   SOURCE     │────▶│   BUILD      │────▶│   TEST       │────▶│   DEPLOY     │   │
│  │  CONTROL     │     │              │     │              │     │              │   │
│  │              │     │ • Compile    │     │ • Unit Tests │     │ • Staging    │   │
│  │ • Git Push   │     │ • Type Check │     │ • Integration│     │ • Production │   │
│  │ • PR Create  │     │ • Lint       │     │ • E2E Tests  │     │ • Blue-Green │   │
│  │ • Tag Push   │     │ • Build      │     │ • Security   │     │ • Rollback   │   │
│  └──────────────┘     └──────────────┘     └──────────────┘     └──────────────┘   │
│         │                   │                  │                   │                │
│         ▼                   ▼                  ▼                   ▼                │
│  GitHub           Docker           Test          Docker          Blue-Green        │
│  Actions          Hub/           Results         Compose         Deploy            │
│                   GHCR           Coverage        K8s/            Health Checks     │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

### 1.2 Pipeline Stages Summary - ملخص مراحل الخط الأنابيب

| المرحلة | المحفز | المهام | الوقت المتوقع | الفشل يوقف؟ |
|----------|--------|-------|--------------|-------------|
| **Lint & TypeCheck** | Push/PR | ESLint, TypeScript, Prettier | ~2 min | ✅ نعم |
| **Test** | Push/PR | Unit, Integration, E2E | ~5 min | ✅ نعم |
| **Build** | After Lint+Test | Compile, Generate Types | ~3 min | ✅ نعم |
| **Docker Build** | After Build | Build & Push Images | ~5 min | ✅ نعم |
| **Deploy Staging** | Push to develop | Auto-deploy | ~3 min | ✅ نعم |
| **Deploy Production** | Push to main / Tag | Manual Approval | ~5 min | ✅ نعم |

---

## 2. GitHub Actions Workflows - مسارات GitHub Actions

### 2.1 Main CI Pipeline - `.github/workflows/ci.yml`

```yaml
# .github/workflows/ci.yml
name: CI Pipeline

on:
  push:
    branches: [main, develop]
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
    name: Lint & Type Check
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
        with:
          fetch-depth: 0  # Required for turbo

      - name: Setup Bun
        uses: oven-sh/setup-bun@v1
        with:
          bun-version: '1.1.0'

      - name: Install dependencies
        run: bun install --frozen-lockfile

      - name: Run Lint
        run: bun run lint

      - name: Run Type Check
        run: bun run typecheck

      - name: Check Formatting
        run: bun run format:check

  # ==========================================
  # TEST SUITE
  # ==========================================
  test:
    name: Test Suite
    runs-on: ubuntu-latest
    timeout-minutes: 15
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
      - name: Checkout code
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Setup Bun
        uses: oven-sh/setup-bun@v1
        with:
          bun-version: '1.1.0'

      - name: Install dependencies
        run: bun install --frozen-lockfile

      - name: Generate Prisma Client
        run: bun run db:generate

      - name: Run Database Migrations
        run: bun run db:migrate
        env:
          DATABASE_URL: postgresql://test:test@localhost:5432/test_church_db
          REDIS_URL: redis://localhost:6379

      - name: Run Tests
        run: bun run test
        env:
          DATABASE_URL: postgresql://test:test@localhost:5432/test_church_db
          REDIS_URL: redis://localhost:6379
          NODE_ENV: test

  # ==========================================
  # BUILD
  # ==========================================
  build:
    name: Build Applications
    needs: [lint-and-typecheck, test]
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Setup Bun
        uses: oven-sh/setup-bun@v1
        with:
          bun-version: '1.1.0'

      - name: Install dependencies
        run: bun install --frozen-lockfile

      - name: Generate Prisma Client
        run: bun run db:generate

      - name: Generate API Types
        run: bun run generate:types

      - name: Build All Applications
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
    name: Build & Push Docker Images
    needs: build
    runs-on: ubuntu-latest
    if: github.event_name == 'push' || github.event_name == 'workflow_dispatch'
    permissions:
      contents: read
      packages: write
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v3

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
    name: Deploy to Staging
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
    name: Deploy to Production
    needs: docker-build
    if: github.ref == 'refs/heads/main' || startsWith(github.ref, 'refs/tags/v')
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

### 2.2 Security Scan Workflow - `.github/workflows/security.yml`

```yaml
# .github/workflows/security.yml
name: Security Scan

on:
  push:
    branches: [main, develop]
  schedule:
    - cron: '0 2 * * *'  # Daily at 2 AM
  workflow_dispatch:

jobs:
  trivy-scan:
    name: Trivy Vulnerability Scan
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run Trivy FS Scan
        uses: aquasecurity/trivy-action@master
        with:
          scan-type: 'fs'
          scan-ref: '.'
          format: 'sarif'
          output: 'trivy-results.sarif'
          severity: 'HIGH,CRITICAL'
      - name: Upload to GitHub Security
        uses: github/codeql-action/upload-sarif@v3
        with:
          sarif_file: 'trivy-results.sarif'

  trivy-container-scan:
    name: Trivy Container Scan
    runs-on: ubuntu-latest
    needs: docker-build
    steps:
      - name: Run Trivy Container Scan
        uses: aquasecurity/trivy-action@master
        with:
          image-ref: 'ghcr.io/${{ github.repository }}/backend:${{ github.sha }}'
          format: 'sarif'
          output: 'trivy-container.sarif'
          severity: 'HIGH,CRITICAL'
      - name: Upload Container Scan Results
        uses: github/codeql-action/upload-sarif@v3
        with:
          sarif_file: 'trivy-container.sarif'

  dependency-check:
    name: Dependency Check
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
        with:
          bun-version: '1.1.0'
      - run: bun install --frozen-lockfile
      - name: Audit Dependencies
        run: bun audit --audit-level=high
      - name: Check Outdated
        run: bun outdated --depth=0

  codeql-analysis:
    name: CodeQL Analysis
    runs-on: ubuntu-latest
    permissions:
      actions: read
      contents: read
      security-events: write
    strategy:
      fail-fast: false
      matrix:
        language: [typescript, javascript]
    steps:
      - uses: actions/checkout@v4
      - name: Initialize CodeQL
        uses: github/codeql-action/init@v3
        with:
          languages: ${{ matrix.language }}
      - name: Perform CodeQL Analysis
        uses: github/codeql-action/analyze@v3
```

### 2.3 Release Workflow - `.github/workflows/release.yml`

```yaml
# .github/workflows/release.yml
name: Release

on:
  push:
    tags:
      - 'v*'
  workflow_dispatch:
    inputs:
      version:
        description: 'Version to release (e.g., v1.2.0)'
        required: true
        type: string

jobs:
  release:
    name: Create Release
    runs-on: ubuntu-latest
    permissions:
      contents: write
      packages: write
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Setup Bun
        uses: oven-sh/setup-bun@v1
        with:
          bun-version: '1.1.0'

      - name: Install dependencies
        run: bun install --frozen-lockfile

      - name: Generate Changelog
        run: bun standard-version --release-as ${{ github.event.inputs.version || 'patch' }}

      - name: Create Release
        uses: softprops/action-gh-release@v1
        with:
          tag_name: ${{ github.ref_name }}
          generate_release_notes: true
          draft: false
          prerelease: ${{ contains(github.ref_name, '-') }}
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}

      - name: Deploy to Production
        if: github.ref == 'refs/tags/v*'
        run: ./scripts/deploy.sh production
        env:
          DEPLOY_KEY: ${{ secrets.PRODUCTION_DEPLOY_KEY }}
          PRODUCTION_SERVER: ${{ secrets.PRODUCTION_SERVER }}
```

---

## 3. Quality Gates - بوابات الجودة

### 3.1 Required Checks - الفحوصات المطلوبة

```yaml
# Required Status Checks for Main Branch
required_checks:
  - lint-and-typecheck
  - test
  - build
  - docker-build
  - security-scan

# Required Checks for Develop Branch
develop_checks:
  - lint-and-typecheck
  - test
  - build
```

### 3.2 Quality Thresholds - عتبات الجودة

| المقياس | الحد الأدنى | الهدف |
|----------|-------------|-------|
| **Code Coverage** | 80% | 90%+ |
| **TypeScript Errors** | 0 | 0 |
| **ESLint Errors** | 0 | 0 |
| **Critical Vulnerabilities** | 0 | 0 |
| **High Vulnerabilities** | 0 | 0 |
| **Build Success Rate** | 100% | 100% |
| **Test Pass Rate** | 100% | 100% |
| **E2E Test Pass Rate** | 95% | 100% |

### 3.3 Coverage Requirements

```yaml
# Coverage thresholds in vitest.config.ts / jest.config.js
coverage:
  thresholds:
    global:
      branches: 80
      functions: 80
      lines: 80
      statements: 80
    per_file: true
```

---

## 4. Caching Strategy - استراتيجية التخزين المؤقت

### 4.1 Cache Configuration

```yaml
# Cache paths in GitHub Actions
cache:
  # Bun cache
  - path: ~/.bun
    key: bun-${{ runner.os }}-${{ hashFiles('**/bun.lockb') }}
    restore-keys: |
      bun-${{ runner.os }}-

  # Turbo cache
  - path: .turbo
    key: turbo-${{ runner.os }}-${{ github.sha }}
    restore-keys: |
      turbo-${{ runner.os }}-

  # Node modules (per workspace)
  - path: apps/*/node_modules
    key: node-modules-${{ runner.os }}-${{ hashFiles('**/bun.lockb') }}
  - path: packages/*/node_modules
    key: pkg-node-modules-${{ runner.os }}-${{ hashFiles('**/bun.lockb') }}
  - path: backend/nestjs-api/node_modules
    key: backend-node-modules-${{ runner.os }}-${{ hashFiles('backend/nestjs-api/bun.lockb') }}

  # Docker layer cache
  - path: /tmp/.docker-cache
    key: docker-${{ runner.os }}-${{ github.sha }}
```

### 4.2 Turbo Remote Caching

```json
// turbo.json
{
  "$schema": "https://turbo.build/schema.json",
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**", "!.next/cache/**"],
      "cache": true
    },
    "test": {
      "outputs": ["coverage/**"],
      "cache": true
    },
    "lint": {
      "cache": true
    },
    "typecheck": {
      "cache": true
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "db:generate": {
      "cache": false
    },
    "db:migrate": {
      "cache": false
    },
    "generate:types": {
      "cache": true
    }
  },
  "globalEnv": ["NODE_ENV", "DATABASE_URL", "JWT_SECRET", "JWT_REFRESH_SECRET"],
  "globalDependencies": [".env*"]
}
```

---

## 5. Artifact Management - إدارة القطع الأثرية

### 5.1 Artifact Retention

```yaml
# Artifact retention policies
artifacts:
  build-output:
    retention-days: 7
    paths:
      - apps/**/.next
      - apps/**/dist
      - backend/**/dist
      - packages/**/dist

  test-coverage:
    retention-days: 30
    paths:
      - coverage/**

  test-results:
    retention-days: 14
    paths:
      - test-results/**

  docker-images:
    # Handled by GHCR retention policy
    # Keep last 50 tags per image
```

### 5.2 Artifact Upload/Download

```yaml
# Upload build artifacts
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

# Download in deploy job
- name: Download Build Artifacts
  uses: actions/download-artifact@v4
  with:
    name: build-output
    path: ./build-output
```

---

## 6. Deployment Automation - أتمتة النشر

### 5.1 Deployment Scripts

```bash
#!/bin/bash
# scripts/deploy.sh

set -e

ENVIRONMENT=$1  # staging | production

if [ -z "$ENVIRONMENT" ]; then
  echo "Usage: $0 <staging|production>"
  exit 1
fi

echo "🚀 Deploying to $ENVIRONMENT..."

# 1. Validate environment
if [ "$ENVIRONMENT" = "production" ] && [ -z "$APPROVED" ]; then
  echo "❌ Production deployment requires approval"
  exit 1
fi

# 2. Pull latest images
docker compose -f docker-compose.yml -f docker-compose.$ENVIRONMENT.yml pull

# 3. Run migrations
docker compose -f docker-compose.yml -f docker-compose.$ENVIRONMENT.yml \
  exec -T backend bunx prisma migrate deploy

# 3. Deploy
docker compose -f docker-compose.yml -f docker-compose.$ENVIRONMENT.yml up -d

# 4. Health checks
sleep 10
./scripts/health-check.sh

# 4. Notify
curl -X POST $SLACK_WEBHOOK -d "{\"text\":\"✅ Deployment to $ENVIRONMENT completed!\"}"

echo "✅ Deployment to $ENVIRONMENT completed successfully!"
```

### 5.2 Rollback Script

```bash
#!/bin/bash
# scripts/rollback.sh

set -e

VERSION=$1
ENVIRONMENT=$2

if [ -z "$VERSION" ] || [ -z "$ENVIRONMENT" ]; then
  echo "Usage: $0 <version> <staging|production>"
  exit 1
fi

echo "🔄 Rolling back $ENVIRONMENT to version $VERSION..."

# 1. Verify version tag exists
if ! git tag -l | grep -q "^$VERSION$"; then
  echo "❌ Version $VERSION not found"
  exit 1
fi

# 2. Deploy specific version
git checkout $VERSION
./scripts/deploy.sh $ENVIRONMENT

# 3. Verify rollback
./scripts/health-check.sh

echo "✅ Rollback to $VERSION completed"
```

---

## 6. Monitoring & Alerting - المراقبة والتنبيه

### 6.1 Pipeline Notifications

```yaml
# Slack Notifications
- name: Notify Slack on Failure
  if: failure()
  uses: 8398a7/action-slack@v3
  with:
    status: failure
    channel: '#deployments'
    text: '❌ Pipeline failed: ${{ github.repository }} - ${{ github.workflow }}'
  env:
    SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK }}

# Success Notification
- name: Notify Success
  if: success()
  uses: 8398a7/action-slack@v3
  with:
    status: success
    channel: '#deployments'
    text: '✅ Pipeline succeeded: ${{ github.repository }}'
```

### 7.2 GitHub Status Checks

```yaml
# Status checks reported to GitHub
- name: Report Status
  uses: actions/github-script@v7
  with:
    script: |
      github.rest.checks.create({
        owner: context.repo.owner,
        repo: context.repo.repo,
        name: 'CI Pipeline',
        head_sha: context.sha,
        status: 'completed',
        conclusion: '${{ job.status }}',
        output: {
          title: 'CI Pipeline Results',
          summary: 'All checks passed ✅'
        }
      })
```

---

## 8. Performance Optimization - تحسين الأداء

### 8.1 Parallel Execution

```yaml
# Parallel job execution
jobs:
  lint-and-typecheck:
    # runs in parallel with nothing
  test:
    # runs in parallel with lint-and-typecheck
  # build depends on both, runs after

# Turbo parallelism
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: turbo run build --concurrency=5
```

### 8.2 Resource Optimization

```yaml
# Resource limits for GitHub Actions runners
jobs:
  test:
    runs-on: ubuntu-latest
    # Use larger runner for heavy tests
    # runs-on: ubuntu-latest-4-core  # إذا متاح
    
    # Memory optimization
    env:
      NODE_OPTIONS: "--max-old-space-size=4096"
```

---

## 9. Troubleshooting CI/CD - استكشاف أخطاء CI/CD

### 9.1 Common Pipeline Failures

| الخطأ | السبب | الحل |
|--------|-------|-------|
| `bun install` fails | Lockfile mismatch | `rm bun.lockb && bun install` |
| `Prisma Client outdated` | Schema changed | `bun run db:generate` |
| `TypeScript errors` | Type errors | Fix types, run `bun run typecheck` |
| `ESLint errors` | Lint errors | `bun run lint:fix` |
| `Tests failing` | Test failures | Run tests locally, fix failures |
| `Docker build fails` | Build errors | Check Dockerfile, dependencies |
| `Test timeout` | Slow tests | Optimize tests, increase timeout |
| `Out of memory` | Memory limit | Increase runner memory |

### 7.2 Debugging Commands

```bash
# Re-run failed job with debug
gh run rerun <run-id> --failed

# View logs
gh run view <run-id> --log

# Re-run with debug logging
gh workflow run <workflow> -f debug=true

# Download logs
gh run download <run-id>

# Debug locally with act
act -j test --secret-file .secrets
```

---

## 9. CI/CD Metrics & KPIs - مقاييس CI/CD

### 9.1 Key Metrics

| المقياس | الهدف | القياس |
|----------|-------|--------|
| **Pipeline Duration** | < 15 min | متوسط وقت التشغيل |
| **Success Rate** | > 95% | نسبة النجاح |
| **Mean Time to Recovery** | < 30 min | وقت التعافي |
| **Deployment Frequency** | Daily | تكرار النشر |
| **Change Failure Rate** | < 5% | نسبة فشل التغييرات |
| **Mean Time to Deploy** | < 10 min | وقت النشر |

### 9.2 Dashboard Metrics

```yaml
# Grafana Dashboard Panels
panels:
  - title: Pipeline Duration
    type: graph
    targets:
      - expr: histogram_quantile(0.95, rate(ci_pipeline_duration_seconds_bucket[5m]))
  
  - title: Success Rate
    type: stat
    targets:
      - expr: sum(rate(ci_pipeline_success_total[1h])) / sum(rate(ci_pipeline_total[1h]))
  
  - title: Deployment Frequency
    type: stat
    targets:
      - expr: sum(rate(deployments_total[1d]))
  
  - title: Change Failure Rate
    type: stat
    targets:
      - expr: sum(rate(deploy_failed_total[1h])) / sum(rate(deploy_total[1h]))
```

---

## 10. Best Practices - أفضل الممارسات

### 10.1 CI/CD Best Practices

```markdown
## CI/CD Best Practices

### 1. Fast Feedback
- ✅ Run lint/typecheck first (fastest)
- ✅ Parallelize independent jobs
- ✅ Cache aggressively
- ✅ Fail fast on critical errors

### 2. Reliability
- ✅ Deterministic builds (lockfiles)
- ✅ Test in clean environment
- ✅ Flaky test detection/quarantine
- ✅ Retry flaky tests (max 2 retries)

### 3. Security
- ✅ Scan dependencies
- ✅ Scan container images
- ✅ Sign commits/tags
- ✅ Least privilege tokens

### 4. Observability
- ✅ Structured logs
- ✅ Metrics collection
- ✅ Alert on failures
- ✅ Deployment tracking

### 5. Developer Experience
- ✅ Fast feedback (< 15 min)
- ✅ Clear error messages
- ✅ Easy local reproduction
- ✅ Documentation
```

### 10.2 Anti-Patterns to Avoid

```markdown
## CI/CD Anti-Patterns to Avoid

❌ Long-running pipelines (> 30 min)
❌ Manual approval for every deploy
❌ Skipping tests when "in a hurry"
❌ Hardcoded secrets in pipeline
❌ No rollback strategy
❌ No monitoring/alerting
❌ Single point of failure
❌ No cache invalidation strategy
❌ Shared state between jobs
❌ Flaky tests not addressed
```

---

## 10. Maintenance - الصيانة

### 10.1 Weekly Maintenance

```bash
# Weekly CI/CD Maintenance Checklist
# Run every Monday

# 1. Clean up old workflow runs
gh api repos/:owner/:repo/actions/runs --paginate --jq '.workflow_runs[] | select(.created_at < "'$(date -d '30 days ago' -Iseconds)'") | .id' | xargs -I {} gh api -X DELETE repos/:owner/:repo/actions/runs/{}

# 2. Clean up old artifacts
gh api repos/:owner/:repo/actions/artifacts --paginate --jq '.artifacts[] | select(.created_at < "'$(date -d '30 days ago' -Iseconds)'") | .id' | xargs -I {} gh api -X DELETE repos/:owner/:repo/actions/artifacts/{}

# 3. Check for failed workflows
gh run list --limit 50 --json conclusion,headBranch,createdAt | jq '.[] | select(.conclusion=="failure") | "\(.headBranch) - \(.createdAt)"'

# 4. Update dependencies
bun update --latest

# 4. Review and merge dependabot PRs
```

---

## 11. Troubleshooting - استكشاف الأخطاء

### 11.1 Common Issues & Solutions

```markdown
## Common CI/CD Issues

### "bun install fails"
**Symptoms**: Lockfile mismatch, network errors
**Solutions**:
1. `rm bun.lockb node_modules -rf && bun install`
2. Check network connectivity
3. Verify bun.lockb committed

### "Tests fail intermittently"
**Symptoms**: Flaky tests, random failures
**Solutions**:
1. Identify flaky tests: `bun test --reporter=verbose`
2. Quarantine flaky tests: `test.skip` أو `test.failing`
3. Fix root cause (async, timing, shared state)

### "Docker build fails"
**Symptoms**: Build fails, missing dependencies
**Solutions**:
1. Check Dockerfile syntax
2. Verify all dependencies in package.json
3. Check .dockerignore
4. Build locally: `docker build -f docker/Dockerfile.backend .`

### "Tests timeout"
**Symptoms**: Tests exceed timeout
**Solutions**:
1. Increase timeout: `timeout: 30000`
2. Optimize slow tests
3. Parallelize test execution
4. Use `--testTimeout` flag

### "Out of memory"
**Symptoms**: Process killed, OOM
**Solutions**:
1. Increase runner memory: `runs-on: ubuntu-latest-4-core`
2. Set Node memory: `NODE_OPTIONS="--max-old-space-size=4096"`
3. Reduce parallelism: `--concurrency=2`

### "Secrets not available"
**Symptoms**: Environment variables missing
**Solutions**:
1. Check GitHub Secrets configuration
2. Verify environment mapping
3. Check `env:` in workflow
4. Use `env:` at job level for shared secrets
```

---

## 12. Quick Reference - مرجع سريع

```bash
# Trigger CI manually
gh workflow run ci.yml -f debug=true

# View workflow runs
gh run list --workflow=ci.yml --limit 20

# View specific run
gh run view <run-id> --log

# Re-run failed jobs
gh run rerun <run-id> --failed

# Cancel running workflow
gh run cancel <run-id>

# Download artifacts
gh run download <run-id>

# View workflow file
cat .github/workflows/ci.yml

# Validate workflow syntax
gh workflow validate ci.yml

# Check workflow permissions
gh api repos/:owner/:repo/actions/permissions/workflow
```

---

## 13. Version History - سجل الإصدارات

| الإصدار | التاريخ | التغييرات |
|---------|---------|-----------|
| v1.0.0 | 2026-11-27 | Initial CI/CD Pipeline |
| v1.1.0 | TBD | Add Security Scanning |
| v1.2.0 | TBD | Add Canary Deployments |

---

*تم إنشاؤه في: 2026-11-27 | Phase 09 - Docker & Infrastructure*