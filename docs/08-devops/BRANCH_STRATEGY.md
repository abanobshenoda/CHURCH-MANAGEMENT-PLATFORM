# Branch Strategy - استراتيجية الفروع التفصيلية

> **المرحلة**: Phase 08 - Git & GitHub Workflow
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: GIT_WORKFLOW.md، SYSTEM_ARCHITECTURE.md

---

> ## ⚠️ Superseded by DEC-031 (2026-12-05) — لا يُطبَّق من هذا الملف
>
> | البند | المعتمد الآن |
> |---|---|
> | **هدف الدمج** | `main` — كل مهمة تُدمج في `main` |
> | **المصدر** | `git checkout main && git pull` |
> | **تسمية الفرع** | `phase-NN/sub-NN/task-NN-<short-name>` مثال: `phase-01/sub-01/task-02-branch-and-merge-target` |
> | **طريقة الدمج** | Merge في `main` ثم حذف الفرع محليًا وعن الـremote |
> | **بعد الدمج** | `git checkout main && git pull origin main` |
> | **`develop`** | **يبقى موجودًا على الـremote وغير مستخدم** (قرار Abanob 2026-12-06) — لا يُدمج فيه ولا يُشتق منه فرع |
> | **تسمية الـcommit** | Conventional Commits (`feat`/`fix`/`docs`/`chore`/`test`) — محفوظ كما هو في هذا الملف |
>
> **الأقسام 2.1 → 15 كلها مبنية على Gitflow بفرع `develop` وبادئات `feature/` `bugfix/` `chore/` `refactor/` `docs/` `test/` — غير مطبَّقة.** محتفظ بها كمرجع لقرار لاحق عن الإصدارات (`release/*` و`hotfix/*`)؛ أي تنفيذ يقرأ من هنا لازم يرجع الأول للبلوك ده و`docs/PROGRESS.md`.
> الحالة على القرص (تم التحقق 2026-12-06): `main` = 8 commits رأسها `8e23b15` · `develop` واقف عند `6e7856a` (أول commit) و**7 commits خلف** `main` و**0 أمامه** · `main` و`develop` متزامنين مع الـremote. لا شيء على `develop` يحتاج نقل.

---

## 1. Overview - نظرة عامة

هذا المستند يحدد **استراتيجية الفروع (Branch Strategy)** التفصيلية لمشروع **Church Management Platform**، مع شرح كامل لكل نوع فرع، دورة حياته، وقواعد الاستخدام.

---

## 2. Branch Types - أنواع الفروع

### 2.1 Permanent Branches - الفروع الدائمة

| الفرع | الوصف | الحماية | العمر | المصدر |
|-------|-------|---------|------|--------|
| **main** | Production-ready code | ✅ Full Protection | دائم | - |
| **develop** | Integration branch | ✅ Required Reviews | دائم | feature/*, bugfix/*, hotfix/* (backport) |

#### main Branch
```bash
# خصائص main:
# - يمثل Production-ready code فقط
# - كل Commit = Release محتمل
# - محمي بالكامل (لا Direct Push)
# - يتطلب 2 Approvals + All Checks Pass
# - Linear History مطلوب
# - Signed Commits مطلوبة

# الأوامر المسموحة:
# - Merge من release/* (Merge Commit)
# - Merge من hotfix/* (Squash and Merge)
# - Tagging للـ Releases
```

#### develop Branch
```bash
# خصائص develop:
# - Integration Branch لجميع الميزات
# - يمثل "Next Release" Candidate
# - يتطلب 1 Approval + All Checks Pass
# - مصدر لجميع Feature/Bugfix Branches
# - لا يتطلب Linear History

# مصدر الدمج:
# - Merge من feature/* (Squash)
# - Merge من bugfix/* (Squash)
# - Backport من main (Merge Commit، لا Squash)
```

### 2.2 Temporary Branches - الفروع المؤقتة

| النوع | البادئة | العمر | المصدر | الهدف | طريقة الدمج |
|-------|--------|------|--------|-------|------------|
| **Feature** | `feature/` | أيام-أسابيع | develop | develop | Squash & Merge |
| **Bugfix** | `bugfix/` | ساعات-أيام | develop | develop | Squash & Merge |
| **Hotfix** | `hotfix/` | ساعات | main | main + develop | Squash (main) + Merge (develop) |
| **Release** | `release/` | أيام-أسبوع | develop | main + develop | Merge (No Squash) |
| **Chore** | `chore/` | ساعات-أيام | develop | develop | Squash & Merge |
| **Refactor** | `refactor/` | أيام-أسابيع | develop | develop | Squash & Merge |
| **Docs** | `docs/` | ساعات-أيام | develop | develop | Squash & Merge |
| **Test** | `test/` | ساعات-أيام | develop | develop | Squash & Merge |

---

## 3. Feature Branches - فروع الميزات

### 3.1 Lifecycle - دورة الحياة

```mermaid
graph LR
    A[Create from develop] --> B[Development]
    B --> C[Local Testing]
    C --> D[Push to Remote]
    D --> E[Create PR]
    E --> F[CI Checks]
    F --> G[Code Review]
    G --> H{Approved?}
    H -->|No| I[Address Feedback]
    I --> B
    H -->|Yes| J[Squash & Merge]
    J --> K[Delete Branch]
    K --> L[Sync develop Locally]
```

### 3.2 Creation - الإنشاء

```bash
# 1. ابدأ من develop محدث
git checkout develop
git pull origin develop

# 2. أنشئ الفرع
git checkout -b feature/member-creation-wizard

# 3. ابدأ التطوير
# ... كتابة الكود ...

# 4. Commits منتظمة
git add .
git commit -m "feat(members): add step 1 - image upload"

# 5. Push دوري
git push -u origin feature/member-creation-wizard
```

### 3.3 Naming Convention - تسمية الفروع

```bash
# Format: feature/<scope>-<short-description>
# Scope من: members, classes, events, attendance, exams, results, missing, liturgy, synaxarion, deacons, ui, api, auth, db, config

# أمثلة:
feature/members-creation-wizard
feature/events-recurring-patterns
feature/liturgy-offline-sync
feature/synaxarion-advanced-search
feature/deacons-cms-editor
feature/ui-rtl-support
feature/api-rate-limiting
feature/db-migration-v2
```

### 3.3 Commit Guidelines للـ Features

```bash
# كل Commit = وحدة منطقية واحدة
# رسالة واضحة تتبع Conventional Commits

# Good:
git commit -m "feat(members): add step 3 - national ID validation with auto-extract"

# Bad:
git commit -m "add validation"
git commit -m "more work on wizard"
git commit -m "fix stuff"
```

### 3.4 Keeping Updated - التحديث المستمر

```bash
# يومياً أو قبل كل Push:
git fetch origin
git rebase origin/develop

# إذا Conflicts:
# 1. حل Conflicts
# 2. git add .
# 3. git rebase --continue

# Push مع Force-with-lease (آمن)
git push --force-with-lease origin feature/branch-name
```

### 3.5 PR Readiness - جاهزية PR

```bash
# قبل إنشاء PR، تأكد من:
# ✅ جميع Tests تمر محلياً
# ✅ Lint/Typecheck تمر
# ✅ Build ينجح
# ✅ لا Console.log/debugger في الكود
# ✅ لا TODO/FIXME بدون Issue مرتبط
# ✅ Tests تغطي الكود الجديد (>80%)
# ✅ Documentation محدثة
# ✅ Conventional Commits في جميع Commits
```

---

## 4. Bugfix Branches - فروع إصلاح الأخطاء

### 4.1 When to Use - متى نستخدم

- **Bug في develop** تم اكتشافه أثناء التطوير/الاختبار
- **Bug في Feature Branch** آخر
- **Regression** تم إدخاله حديثاً
- **Minor Issue** لا يستدعي Hotfix

### 4.2 Creation & Workflow

```bash
# 1. من develop
git checkout develop
git pull origin develop
git checkout -b bugfix/login-validation-error

# 2. إصلاح الخطأ
# - تحديد Root Cause
# - كتابة Test يفشل أولاً (Red)
# - إصلاح الكود (Green)
# - Refactor إذا لزم (Refactor)

# 3. اختبار شامل
# - Unit Test للخطأ المحدد
# - Regression Tests للمنطقة المتأثرة
# - Manual Test إذا UI

# 4. PR إلى develop
git push -u origin bugfix/login-validation-error
gh pr create --title "fix(auth): resolve login validation error for Arabic emails" --base develop
```

### 4.3 Bugfix vs Hotfix - الفرق

| المعيار | Bugfix | Hotfix |
|---------|--------|--------|
| **المصدر** | develop | main |
| **الهدف** | develop | main + develop |
| **الأولوية** | Medium/High | Critical |
| **وقت الاستجابة** | 4 ساعات | 30 دقيقة |
| **الاختبار** | Standard | Expedited + Staging |
| **الدمج** | Squash to develop | Squash to main + Merge to develop |

---

## 5. Hotfix Branches - فروع الإصلاحات العاجلة

### 5.1 Criteria - معايير Hotfix

يجب أن يتوفر **أحد** الشروط التالية:

- 🚨 **System Down** - النظام متوقف بالكامل
- 🚨 **Data Loss/Corruption** - فقدان/تلف بيانات
- 🚨 **Security Breach** - ثغرة أمنية نشطة
- 🚨 **Critical Feature Broken** - ميزة حرجة لا تعمل (Login, Payments, Core Feature)
- 🚨 **Compliance Violation** - انتهاك امتثال قانوني

### 5.2 Hotfix Workflow - سير العمل

```bash
# 1. URGENT: من main مباشرة
git checkout main
git pull origin main
git checkout -b hotfix/critical-jwt-refresh-race

# 2. Fix بأسرع وقت
# - Root Cause Analysis (15 min max)
# - Minimal Fix (لا Refactoring)
# - Add Regression Test

# 3. Testing مكثف
# - Unit Tests للـ Fix
# - Integration Test للمسار الحرجة
# - Deploy to Staging فوراً
# - Manual Verification (15 min)

# 4. PR إلى main (Critical Priority)
gh pr create \
  --title "hotfix(auth): resolve JWT refresh token race condition" \
  --body "Critical: Users unable to login due to race condition in token refresh" \
  --base main \
  --label "hotfix,critical,security" \
  --reviewer @security-team,@lead-dev

# 5. Fast-track Review (30 min)
# - Security Team Review مطلوب
# - Lead Dev Approval مطلوب
# - CI يجب أن يمر

# 5. Merge (Squash) إلى main
# Tag Release فوراً
git tag -a v1.0.1 -m "Hotfix v1.0.1: JWT Refresh Race Condition"
git push origin v1.0.1

# 6. Backport إلى develop
git checkout develop
git merge main --no-ff -m "chore: backport v1.0.1 to develop"

# 7. Deploy Production فوراً
# Monitor لمدة 30 دقيقة
# Post-mortem خلال 24 ساعة
```

### 5.3 Hotfix Communication Template

```markdown
## 🚨 HOTFIX DEPLOYED: v1.0.1

**Issue**: JWT Refresh Token Race Condition
**Severity**: CRITICAL
**Impact**: All users unable to login (100% impact)
**Root Cause**: Race condition in token refresh endpoint under concurrent requests
**Fix**: Implemented proper locking mechanism with Redis distributed lock
**Testing**: Verified in Staging, Load tested 10k concurrent requests
**Deployed**: 2026-11-27 14:30 UTC
**Version**: v1.0.1
**Rollback Plan**: Revert to v1.0.0 tag if issues
**Post-mortem**: Scheduled within 24 hours
```

---

## 6. Release Branches - فروع الإصدار

### 6.1 When to Create - متى ننشئ

- **Scheduled Release** (كل Sprint/شهر)
- **Feature Complete** - جميع ميزات الإصدار جاهزة
- **Release Candidate Ready** - للـ Beta/RC Testing
- **Major/Minor Version** جديدة

### 6.2 Release Branch Workflow

```bash
# 1. Create من develop
git checkout develop
git pull origin develop
git checkout -b release/v1.2.0

# 2. Version Bump
# Update في جميع package.json:
# - Root package.json
# - apps/*/package.json
# - packages/*/package.json
# - backend/nestjs-api/package.json

# 3. CHANGELOG Update
# إضافة مدخل في CHANGELOG.md

# 4. Final QA
# - Full Test Suite
# - E2E Tests
# - Performance Tests
# - Security Scan
# - Staging Deployment

# 5. PR: release/v1.2.0 → main
# Reviewers: Tech Lead, Security, Product Owner
# Required: All Checks Pass + 2 Approvals

# 6. Merge إلى main (Merge Commit، لا Squash)
# GitHub: Merge Pull Request (Merge Commit)

# 7. Tag Release
git checkout main
git pull origin main
git tag -a v1.2.0 -m "Release v1.2.0: Member Management & Liturgical Theming"
git push origin v1.2.0

# 8. Backport إلى develop
git checkout develop
git merge main --no-ff -m "chore: backport v1.2.0 to develop"

# 9. Cleanup
git branch -d release/v1.2.0
git push origin --delete release/v1.2.0

# 10. Deploy
# CI/CD ينشر تلقائياً
```

### 6.3 Release Branch Rules

| القاعدة | التفاصيل |
|---------|----------|
| **No New Features** | فقط Bug Fixes، Docs، Version Bumps |
| **Freeze Period** | أسبوع قبل Release |
| **Testing** | Full Regression Suite مطلوبة |
| **Approval** | Product Owner + Tech Lead + Security |
| **Rollback Plan** | مطلوب موثق |

---

## 7. Chore/Refactor/Docs Branches

### 7.1 Chore Branches (`chore/`)

```bash
# صيانة روتينية
chore/update-dependencies
chore/upgrade-bun-version
chore/cleanup-unused-files
chore/update-github-workflows
chore/renew-ssl-certificates
```

### 7.2 Refactor Branches (`refactor/`)

```bash
# إعادة هيكلة بدون تغيير سلوك
refactor/auth-simplify-token-logic
refactor/members-extract-validation-service
refactor/ui-extract-common-components
refactor/db-optimize-member-queries
```

### 7.3 Docs Branches (`docs/`)

```bash
# تحديثات التوثيق
docs/update-api-documentation
docs/add-architecture-decision-record
docs/update-readme-with-new-features
docs/translate-docs-to-english
```

---

## 8. Branch Protection Matrix - مصفوفة حماية الفروع

| الحماية | main | develop | release/* | feature/* | bugfix/* | hotfix/* | chore/* |
|---------|------|---------|-----------|-----------|----------|----------|---------|
| **Required Reviews** | 2 | 1 | 1 | 0 | 0 | 2 | 0 |
| **Code Owner Review** | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ |
| **Dismiss Stale** | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ |
| **Status Checks** | All | All | Test+Build | Lint+Test | Lint+Test | All | Lint+Test |
| **Linear History** | ✅ | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ |
| **Signed Commits** | ✅ | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ |
| **Restrict Push** | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ |
| **Allow Force Push** | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ✅ |
| **Allow Deletion** | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ | ✅ |

---

## 9. Branch Naming Quick Reference - مرجع سريع للتسمية

```bash
# Feature
feature/members-creation-wizard
feature/events-recurring-patterns
feature/liturgy-presentation-modes
feature/synaxarion-advanced-search

# Bugfix
bugfix/auth-login-rtl-issue
bugfix/members-search-performance
bugfix/events-attendance-kiosk-qr

# Hotfix
hotfix/critical-jwt-refresh-race
hotfix/security-xss-vulnerability
hotfix/data-corruption-fix

# Release
release/v1.0.0
release/v1.1.0-beta
release/v2.0.0

# Chore/Refactor/Docs
chore/update-dependencies
refactor/auth-token-service
docs/update-api-spec
```

---

## 10. Branch Lifecycle Commands - أوامر دورة حياة الفرع

### 10.1 Feature Branch Full Cycle

```bash
# 1. Start
git checkout develop && git pull origin develop
git checkout -b feature/members-bulk-import

# 2. Develop
git add . && git commit -m "feat(members): add excel import parser"
git push -u origin feature/members-bulk-import

# 3. Daily Sync
git fetch origin && git rebase origin/develop
git push --force-with-lease

# 4. PR Ready
# - Tests pass
# - Lint pass
# - Self-review done

# 5. Create PR
gh pr create --title "feat(members): add bulk import from Excel" --base develop

# 6. After Approval & Merge
git checkout develop
git pull origin develop
git branch -d feature/members-bulk-import
git push origin --delete feature/members-bulk-import
```

### 10.2 Hotfix Cycle

```bash
# 1. From main
git checkout main && git pull origin main
git checkout -b hotfix/critical-security-patch

# 2. Fix & Test
git commit -m "fix(security): patch XSS vulnerability in member search"

# 2. PR to main (Critical)
gh pr create --title "hotfix(security): patch XSS in member search" --base main --label hotfix,critical

# 3. Merge & Tag
git checkout main && git pull
git tag -a v1.0.1 -m "Hotfix v1.0.1: Security Patch"
git push origin v1.0.1

# 4. Backport
git checkout develop
git merge main --no-ff -m "chore: backport v1.0.1 to develop"

# 5. Cleanup
git branch -d hotfix/critical-security-patch
git push origin --delete hotfix/critical-security-patch
```

---

## 11. Monorepo Branch Considerations

### 11.1 Path-Based Branching

```bash
# في Monorepo، قد تحتاج فروع لمسارات محددة:
feature/apps-controller-members-wizard
feature/packages-ui-components-new-button
feature/backend-nestjs-api-rate-limiting

# أو استخدم Feature Flags بدلاً من فروع منفصلة للمسارات
```

### 11.2 Package-Level Branches (نادر)

```bash
# نادراً: تحديث Package محدد
feature/packages-ui-components-v2
# ثم Release للـ Package منفصل
cd packages/ui-components && npm version minor
```

---

## 12. Branch Cleanup Policy - سياسة تنظيف الفروع

### 12.1 Automated Cleanup

```bash
# GitHub Settings: Automatically delete head branches on merge
# Settings → General → Pull Requests → "Automatically delete head branches"

# Monthly Cleanup Script:
#!/bin/bash
# حذف الفروع المدمجة محلياً
git branch --merged develop | grep -v "develop\|main" | xargs git branch -d

# حذف الفروع البعيدة المدمجة
git branch -r --merged origin/develop | grep -v "develop\|main" | sed 's/origin\///' | xargs -n 1 git push origin --delete

# Cleanup Refs
git remote prune origin
git gc --prune=now
```

### 12.2 Stale Branch Policy

| نوع الفرع | Max Age | الإجراء |
|-----------|---------|---------|
| `feature/*` | 14 يوم | تذكير → Close إذا لا نشاط |
| `bugfix/*` | 7 أيام | تذكير → Close |
| `hotfix/*` | 1 يوم | Escalate فوراً |
| `release/*` | 30 يوم | Merge أو Close |
| `chore/*` | 7 أيام | Merge أو Close |
| `refactor/*` | 14 يوم | تذكير → Close |

---

## 13. Emergency Branch Procedures

### 13.1 Force Push Recovery

```bash
# إذا Force Push خاطئ على main:
# 1. ابحث عن آخر Commit صحيح
git reflog main | head -20

# 2. Reset
git checkout main
git reset --hard <last-good-commit>
git push --force-with-lease origin main

# 3. أبلغ الفريق فوراً
```

### 13.2 Accidental Secret Commit

```bash
# إذا Secret تم Commit (لم يُدفع بعد):
git reset --soft HEAD~1
# أزل الملف من staging
git restore --staged path/to/secret/file
git commit -m "fix: remove accidental secret"

# إذا تم Push:
# 1. Rotate Secret فوراً
# 2. BFG Repo-Cleaner أو git filter-branch
# 3. Force Push (بعد تنسيق الفريق)
# 4. Rotate جميع Secrets المتأثرة
```

---

## 14. Branch Strategy Summary Table - ملخص سريع

| الفرع | من | إلى | Merge Method | Reviews | CI Checks | Age Limit |
|-------|-----|-----|--------------|---------|-----------|-----------|
| `feature/*` | develop | develop | Squash | 1 | Lint+Test+Build | 14 يوم |
| `bugfix/*` | develop | develop | Squash | 1 | Lint+Test+Build | 7 يوم |
| `hotfix/*` | main | main + develop | Squash (main) + Merge (develop) | 2 | All + Security | 1 يوم |
| `release/*` | develop | main + develop | Merge (No Squash) | 2 | All + Security | 30 يوم |
| `chore/*` | develop | develop | Squash | 1 | Lint+Test | 7 يوم |
| `refactor/*` | develop | develop | Squash | 1 | Lint+Test+Build | 14 يوم |
| `docs/*` | develop | develop | Squash | 1 | Lint | 7 يوم |

---

## 15. Visual Summary - ملخص بصري

```
┌─────────────────────────────────────────────────────────────────┐
│                        main (Production)                        │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Tags: v1.0.0, v1.0.1, v1.1.0, v2.0.0                      │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              ↑                                   │
│         ┌─────────────────┴─────────────────┐                   │
│         │           Hotfix Branch            │                   │
│         │    hotfix/critical-fix (hours)     │                   │
│         └─────────────────┬─────────────────┘                   │
│                           │                                        │
│              ┌────────────┴────────────┐                          │
│              │      Release Branch      │                          │
│              │  release/v1.2.0 (days)   │                          │
│              └────────────┬────────────┘                          │
│                           │                                        │
│        ┌──────────────────┴──────────────────┐                   │
│        │         develop Branch             │                   │
│        │  (Integration - Next Release)      │                   │
│        └──────────────────┬──────────────────┘                   │
│             ┌────────────┼────────────┼────────────┐            │
│        ┌────┴────┐  ┌────┴────┐  ┌────┴────┐  ┌────┴────┐     │
│        │ feature │  │ bugfix  │  │ chore   │  │ refactor│     │
│        │ (weeks) │  │ (days)  │  │ (days)  │  │ (weeks) │     │
│        └─────────┘  └─────────┘  └─────────┘  └─────────┘     │
└─────────────────────────────────────────────────────────────────┘
```

---

## 15. Enforcement & Automation - التنفيذ والأتمتة

### 15.1 GitHub Branch Protection Setup

```bash
# عبر GitHub CLI - Setup لجميع القواعد
gh api --method PUT /repos/{owner}/{repo}/branches/main/protection \
  --input .github/branch-protection/main.json

gh api --method PUT /repos/{owner}/{repo}/branches/develop/protection \
  --input .github/branch-protection/develop.json
```

### 15.2 Automated Enforcement

```yaml
# GitHub Actions - Branch Policy Enforcement
name: Branch Policy Enforcement
on:
  pull_request:
    types: [opened, synchronize, reopened]

jobs:
  enforce-branch-policy:
    runs-on: ubuntu-latest
    steps:
      - name: Check Branch Name
        run: |
          # Validate branch naming convention
          if [[ ! $HEAD_REF =~ ^(feature|bugfix|hotfix|release|chore|refactor|docs)/.+ ]]; then
            echo "::error::Branch name must follow convention: type/description"
            exit 1
          fi
      
      - name: Check Commit Messages
        run: |
          # Validate Conventional Commits
          commits=$(git log --format="%s" $BASE_REF..$HEAD_REF)
          while IFS= read -r commit; do
            if [[ ! $commit =~ ^(feat|fix|docs|style|refactor|perf|test|chore|build|ci|revert)(\(.+\))?: .+ ]]; then
              echo "::error::Commit message '$commit' doesn't follow Conventional Commits"
              exit 1
            fi
          done <<< "$commits"
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 08 - Git & GitHub Workflow*