# Git Workflow Strategy - استراتيجية سير العمل بـ Git

> **المرحلة**: Phase 08 - Git & GitHub Workflow
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: Phase 00-07 المكتملة، SYSTEM_ARCHITECTURE.md، PROJECT_STRUCTURE.md

---

## 1. Overview - نظرة عامة

هذا الدليل يحدد استراتيجية **Git Workflow** الكاملة لمشروع **Church Management Platform**، بما في ذلك:

- **Branching Model** (نموذج الفروع)
- **Pull Request Workflow** (سير عمل طلبات السحب)
- **Code Review Process** (عملية مراجعة الكود)
- **Merge Strategy** (استراتيجية الدمج)
- **Release Management** (إدارة الإصدارات)
- **Hotfix Process** (عملية الإصلاحات العاجلة)

---

## 2. Branching Model - نموذج الفروع

### 2.1 Branch Hierarchy - هرمية الفروع

```
main (Protected)          ← Production Ready
  ↑
develop (Integration)     ← Integration Branch
  ↑
feature/*                 ← Feature Branches
bugfix/*                  ← Bug Fix Branches
hotfix/*                  ← Hotfix Branches
release/*                 ← Release Preparation Branches
```

### 2.2 Branch Descriptions - وصف الفروع

| الفرع | الغرض | الحماية | المصدر | الهدف |
|-------|-------|---------|--------|-------|
| **main** | كود الإنتاج المستقر | ✅ مطلوبة | - | - |
| **develop** | تكامل الميزات الجاهزة | ✅ مطلوبة | feature/* | main |
| **feature/*** | تطوير ميزة جديدة | ❌ | develop | develop |
| **bugfix/** | إصلاح خطأ في develop | ❌ | develop | develop |
| **hotfix/** | إصلاح عاجل في production | ✅ مطلوبة | main | main + develop |
| **release/** | تحضير إصدار جديد | ❌ | develop | main + develop |

### 2.3 Branch Naming Conventions - اتفاقيات تسمية الفروع

```bash
# Feature Branches
feature/user-authentication
feature/member-management-crud
feature/liturgy-presentation-modes
feature/synaxarion-search

# Bugfix Branches
bugfix/login-validation-error
bugfix/member-search-rtl-issue
bugfix/attendance-kiosk-qr-scan

# Hotfix Branches
hotfix/critical-security-patch
hotfix/production-login-failure
hotfix/data-corruption-fix

# Release Branches
release/v1.0.0
release/v1.1.0-beta
release/v2.0.0

# Chore/Refactor Branches
chore/update-dependencies
refactor/auth-token-handling
docs/update-api-documentation
```

### 2.4 Branch Protection Rules - قواعد حماية الفروع

#### main Branch
```yaml
# GitHub Branch Protection Rules
required_pull_request_reviews: 2
dismiss_stale_reviews: true
require_code_owner_reviews: true
required_status_checks:
  - "lint-and-typecheck"
  - "test"
  - "build"
  - "security-scan"
require_linear_history: true
require_signed_commits: true
restrict_pushes: true
allow_force_pushes: false
allow_deletions: false
```

#### develop Branch
```yaml
required_pull_request_reviews: 1
dismiss_stale_reviews: true
required_status_checks:
  - "lint-and-typecheck"
  - "test"
  - "build"
require_linear_history: false
restrict_pushes: true
allow_force_pushes: false
```

#### release/* Branches
```yaml
required_pull_request_reviews: 1
required_status_checks:
  - "test"
  - "build"
  - "security-scan"
restrict_pushes: true
```

---

## 3. Pull Request Workflow - سير عمل طلبات السحب

### 3.1 PR Lifecycle - دورة حياة PR

```
1. Create Branch     ← من develop (أو main للـ hotfix)
2. Develop Feature   ← Commits منتظمة مع رسائل واضحة
3. Push Branch       ← إلى Remote
4. Create PR         ← عبر GitHub UI أو CLI
4. CI Runs           ← Automated Checks
5. Code Review       ← Reviewers يراجعون
6. Address Feedback  ← معالجة الملاحظات
7. Approve           ← Approvals مطلوبة
8. Merge             ← Squash and Merge
9. Delete Branch     ← تنظيف
```

### 3.2 PR Creation - إنشاء PR

#### عبر GitHub CLI
```bash
# إنشاء PR
gh pr create \
  --title "feat(members): add 14-step member creation wizard" \
  --body-file .github/pr-template.md \
  --base develop \
  --head feature/member-creation-wizard \
  --reviewer @team-leads \
  --label "feat,frontend,backend"

# أو عبر GitHub Web UI
# 1. Go to Repository → Pull Requests → New Pull Request
# 2. Select base: develop, compare: feature/branch-name
# 3. Fill PR Template
# 4. Assign Reviewers, Labels, Milestone
```

#### PR Template (`.github/pr-template.md`)
```markdown
## Description
وصف مختصر للتغييرات...

## Type of Change
- [ ] Bug Fix
- [ ] New Feature
- [ ] Breaking Change
- [ ] Documentation Update
- [ ] Refactor
- [ ] Performance Improvement
- [ ] Test Addition
- [ ] Chore/Dependency Update

## Related Issues
Closes #123
Related to #456

## Testing
- [ ] Unit Tests تمر
- [ ] Integration Tests تمر
- [ ] Manual Testing تمت
- [ ] E2E Tests تمر (إذا مطبق)

## Screenshots (إذا UI)
| Before | After |
|--------|-------|
| ![before](url) | ![after](url) |

## Checklist
- [ ] Code يتبع Style Guide
- [ ] Self-review تمت
- [ ] Comments أضيفت للكود المعقد
- [ ] Documentation محدثة
- [ ] Tests مضافة/محدثة
- [ ] لا Breaking Changes غير مقصودة
- [ ] Migration Scripts مضافة (إذا DB)
- [ ] Security Review تمت (إذا حساس)

## Breaking Changes
إذا يوجد، اشرح هنا...
```

### 3.3 PR Size Guidelines - إرشادات حجم PR

| الحجم | الوصف | الإجراء |
|-------|---------|---------|
| **Small** (< 200 lines) | مفضل | Merge سريع |
| **Medium** (200-500 lines) | مقبول | Review مفصل |
| **Large** (500-1000 lines) | يحتاج تبرير | تقسيم إن أمكن |
| **XLarge** (> 1000 lines) | غير مقبول | **يجب تقسيم** |

---

## 4. Code Review Process - عملية مراجعة الكود

### 4.1 Review Criteria - معايير المراجعة

#### Code Quality
- [ ] **Readability**: الكود مقروء ومفهوم
- [ ] **Consistency**: يتبع Style Guide المشروع
- [ ] **Architecture**: يتبع Architectural Patterns
- [ ] **Performance**: لا Performance Issues واضحة
- [ ] **Security**: لا Security Vulnerabilities

#### Functionality
- [ ] **Requirements**: يلبي Requirements
- [ ] **Edge Cases**: الحالات الحدية معالجة
- [ ] **Error Handling**: مناسب وشامل
- [ ] **Logging**: مناسب للـ Debugging

#### Testing
- [ ] **Unit Tests**: تغطية كافية (>80%)
- [ ] **Integration Tests**: للمسارات الحرجة
- [ ] **E2E Tests**: للمسارات الرئيسية
- [ ] **Manual Testing**: موثقة

#### Documentation
- [ ] **Code Comments**: للكود المعقد
- [ ] **API Docs**: محدثة (Swagger)
- [ ] **README**: محدث إذا لزم
- [ ] **Changelog**: مدخل مضاف

### 4.2 Review Process - عملية المراجعة

```bash
# 1. Self-Review (المطور يراجع كوده قبل PR)
#    - git diff develop..HEAD
#    - تشغيل Tests محلياً
#    - تشغيل Lint/Typecheck

# 2. Automated Checks (CI)
#    - Lint & Typecheck
#    - Unit Tests
#    - Build Success
#    - Security Scan

# 3. Peer Review (مراجعون)
#    -Reviewer 1: Technical Review
#    -Reviewer 2: Domain/Business Logic Review
#    -Code Owner: Architecture Review (إذا لمس Core)

# 4. Address Feedback
#    - المطور يعالج التعليقات
#    - Push Commits جديدة (لا Force Push بعد Review)

# 4. Approval
#    - Required Approvals: 2 (1 لـ develop، 2 لـ main)
#    - Code Owner Approval مطلوب للملفات الحرجة

# 5. Merge
#    - Squash and Merge
#    - Delete Branch
#    - Update Issue Status
```

### 4.3 Review Response Time - وقت الاستجابة للمراجعة

| الأولوية | وقت الاستجابة المستهدف |
|----------|------------------------|
| **Critical/Hotfix** | 30 دقيقة |
| **High** | 2 ساعة |
| **Medium** | 4 ساعات |
| **Low** | 24 ساعة |

---

## 5. Merge Strategy - استراتيجية الدمج

### 5.1 Merge Methods - طرق الدمج

| الفرع المصدر | الفرع الهدف | الطريقة | السبب |
|-------------|-------------|---------|-------|
| **feature/*** | **develop** | **Squash and Merge** | تاريخ نظيف، Commit واحد لكل ميزة |
| **bugfix/** | **develop** | **Squash and Merge** | نفس السبب |
| **hotfix/** | **main** | **Squash and Merge** | تاريخ إنتاج نظيف |
| **hotfix/** | **develop** | **Merge (No Squash)** | الحفاظ على History للـ Backport |
| **release/** | **main** | **Merge (No Squash)** | الحفاظ على Release History |
| **release/** | **develop** | **Merge (No Squash)** | Sync Back |

### 5.2 Squash and Merge Details

```bash
# عند Squash and Merge:
# - جميع Commits تضغط في Commit واحد
# - رسالة الـ Commit النهائية تتبع Conventional Commits
# - Branch تحذف تلقائياً

# مثال رسالة Squash Commit:
feat(members): add 14-step member creation wizard

- Add MemberModal with 14-step wizard
- Implement National ID validation with auto-extract
- Add Family auto-fill logic for father role
- Add image upload with default avatars
- Add form validation with Zod schemas
- Add unit tests for validation logic

Closes #123
```

### 5.3 Merge Conflicts Resolution

```bash
# عند وجود Conflicts:
# 1. GitHub يظهر Conflict Warning
# 2. المطور يحل محلياً:
git fetch origin
git rebase origin/develop
# أو
git merge origin/develop

# 3. يحل Conflicts
# 4. git add .
# 5. git rebase --continue
# 6. git push --force-with-lease (لـ Feature Branches فقط)
# 7. CI يعيد التشغيل تلقائياً
```

---

## 6. Release Management - إدارة الإصدارات

### 6.1 Versioning Scheme - نظام الإصدار

نستخدم **Semantic Versioning (SemVer)**: `MAJOR.MINOR.PATCH`

| النوع | التنسيق | متى |
|------|---------|------|
| **Major** | `v2.0.0` | Breaking Changes |
| **Minor** | `v1.1.0` | Features جديدة (Backward Compatible) |
| **Patch** | `v1.0.1` | Bug Fixes |
| **Pre-release** | `v1.1.0-beta.1` | Pre-releases |
| **Release Candidate** | `v1.1.0-rc.1` | Release Candidates |

### 6.2 Release Process - عملية الإصدار

```bash
# 1. Create Release Branch
git checkout develop
git pull origin develop
git checkout -b release/v1.1.0

# 2. Update Version
# - package.json version
# - CHANGELOG.md entry
# - Version في Dockerfiles إذا لزم

# 3. Create PR: release/v1.1.0 → main
#    - Review و Approve
#    - Merge إلى main (Merge Commit، لا Squash)

# 4. Tag Release
git checkout main
git pull origin main
git tag -a v1.1.0 -m "Release v1.1.0"
git push origin v1.1.0

# 4. Backport إلى develop
git checkout develop
git merge main --no-ff -m "chore: backport v1.1.0 to develop"

# 5. Cleanup
git branch -d release/v1.1.0
git push origin --delete release/v1.1.0

# 6. Deploy
#    - CI/CD ينشر تلقائياً للـ Staging ثم Production
```

### 6.3 Changelog Format

```markdown
# CHANGELOG.md

## [v1.1.0] - 2026-11-27

### Added
- **Feature**: 14-step Member Creation Wizard (`feat(members)`)
- **Feature**: Liturgical Seasonal Theming System (`feat(liturgical)`)
- **Feature**: Offline Support for Liturgy Presentation (`feat(liturgy)`)

### Changed
- **UI**: Updated Dashboard Layout (`refactor(ui)`)
- **API**: Improved Grade Entry Performance (`perf(api)`)

### Fixed
- **Bug**: RTL Layout Issue in Member Modal (`fix(rtl)`)
- **Bug**: Attendance Kiosk QR Scan Duplicate (`fix(attendance)`)
- **Security**: JWT Token Refresh Race Condition (`fix(security)`)

### Removed
- **Deprecated**: Old Member Import Format (`chore(deps)`)

### Security
- Updated dependencies with known vulnerabilities
- Fixed JWT Refresh Token Race Condition
```

---

## 7. Hotfix Process - عملية الإصلاحات العاجلة

### 7.1 When to Hotfix - متى نستخدم Hotfix

- **Critical Bug في Production** يؤثر على المستخدمين
- **Security Vulnerability** مكتشفة
- **Data Corruption/Loss** خطر
- **System Down** أو انقطاع خدمة رئيسي

### 7.2 Hotfix Workflow

```bash
# 1. Create Hotfix Branch من main
git checkout main
git pull origin main
git checkout -b hotfix/critical-login-failure

# 2. Fix the Issue
# - Write Fix
# - Add Test
# - Verify Fix محلياً

# 3. Test Thoroughly
# - Unit Tests
# - Integration Tests
# - Manual Verification في Staging

# 4. Create PR: hotfix/... → main
#    - Label: "hotfix"
#    - Priority: Critical
#    - Fast-track Review (30 min target)

# 5. Merge to main (Squash and Merge)

# 6. Tag Release
git checkout main
git pull origin main
git tag -a v1.0.1 -m "Hotfix v1.0.1: Critical Login Fix"
git push origin v1.0.1

# 7. Backport إلى develop
git checkout develop
git merge main --no-ff -m "chore: backport v1.0.1 to develop"

# 7. Deploy
#    - Auto-deploy to Production
#    - Verify في Production

# 8. Cleanup
git branch -d hotfix/critical-login-failure
git push origin --delete hotfix/critical-login-failure
```

### 7.2 Hotfix Communication

```markdown
## Hotfix Notification Template

**Subject**: 🚨 HOTFIX DEPLOYED: v1.0.1 - Critical Login Fix

**Body**:
- **Issue**: Users unable to login due to JWT refresh race condition
- **Impact**: All users unable to access system
- **Fix**: Implemented proper token refresh locking mechanism
- **Deployed**: 2026-11-27 14:30 UTC
- **Version**: v1.0.1
- **Action Required**: None (Auto-deployed)
- **Verification**: Login tested successfully in Production
```

---

## 8. Git Commands Reference - مرجع أوامر Git

### 8.1 Daily Workflow

```bash
# Start New Feature
git checkout develop
git pull origin develop
git checkout -b feature/new-feature-name

# Regular Commits
git add .
git commit -m "feat(scope): descriptive message"

# Push Progress
git push -u origin feature/branch-name

# Sync with Develop
git fetch origin
git rebase origin/develop
# أو
git merge origin/develop

# Push Updates
git push --force-with-lease  # فقط للـ Feature Branches
```

### 8.2 PR Workflow

```bash
# Create PR via CLI
gh pr create --title "feat(scope): message" --body-file template.md --base develop

# View PR Status
gh pr status
gh pr checks
gh pr view --web

# Review PR
gh pr review --approve
gh pr review --request-changes --body "Comments..."

# Merge PR
gh pr merge --squash --delete-branch
```

### 8.3 Release Commands

```bash
# Create Release
git checkout develop
git checkout -b release/v1.2.0

# Update version
npm version minor --no-git-tag-version
# أو يدوياً في package.json

# Create Release PR
gh pr create --title "release: v1.2.0" --base main --head release/v1.2.0

# After Merge to Main
git checkout main
git pull
git tag -a v1.2.0 -m "Release v1.2.0"
git push origin v1.2.0

# Backport
git checkout develop
git merge main --no-ff
```

### 8.4 Cleanup Commands

```bash
# Delete Merged Branches Locally
git branch --merged develop | grep -v "develop\|main" | xargs git branch -d

# Delete Remote Merged Branches
git branch -r --merged origin/develop | grep -v "develop\|main" | sed 's/origin\///' | xargs -n 1 git push origin --delete

# Clean Up Local Refs
git remote prune origin
git gc --prune=now
```

---

## 9. GitHub Configuration - إعدادات GitHub

### 9.1 Repository Settings

```yaml
# General
Repository Name: church-management-platform
Description: Church Management Platform - 4 Apps + Backend
Visibility: Private
Default Branch: main

# Branches
Branch Protection: main, develop (كما في Section 2.4)

# Features
Issues: Enabled
Wiki: Disabled
Projects: Enabled (GitHub Projects)
Discussions: Enabled
Sponsorships: Disabled

# Security
Dependency Graph: Enabled
Dependabot Alerts: Enabled
Dependabot Security Updates: Enabled
Code Scanning: Enabled (CodeQL)
Secret Scanning: Enabled
Secret Scanning Push Protection: Enabled
```

### 9.2 Branch Protection API

```bash
# Setup via GitHub CLI
gh api --method PUT /repos/{owner}/{repo}/branches/main/protection \
  --input .github/branch-protection-main.json

gh api --method PUT /repos/{owner}/{repo}/branches/develop/protection \
  --input .github/branch-protection-develop.json
```

### 9.3 Required Status Checks

```yaml
# Required Checks for Main
- lint-and-typecheck
- test
- build
- security-scan

# Required Checks for Develop
- lint-and-typecheck
- test
- build
```

---

## 10. Commit Message Convention - اتفاقية رسائل الكوميت

### 10.1 Conventional Commits Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### 10.2 Types - الأنواع

| النوع | الوصف | مثال |
|------|-------|------|
| **feat** | ميزة جديدة | `feat(members): add 14-step wizard` |
| **fix** | إصلاح خطأ | `fix(auth): resolve refresh token race` |
| **docs** | توثيق | `docs(api): update swagger examples` |
| **style** | تنسيق (لا منطق) | `style(ui): fix indentation` |
| **refactor** | إعادة هيكلة | `refactor(auth): simplify token logic` |
| **perf** | تحسين أداء | `perf(db): add composite index` |
| **test** | اختبارات | `test(members): add e2e for creation` |
| **chore** | مهام صيانة | `chore(deps): update dependencies` |
| **build** | نظام البناء | `build(docker): optimize dockerfile` |
| **ci** | CI/CD | `ci(github): add security scan` |
| **revert** | تراجع | `revert: feat(members): remove wizard` |

### 10.3 Scope - النطاق

| النطاق | الوصف |
|--------|-------|
| `auth` | المصادقة |
| `members` | الأعضاء |
| `classes` | الفصول |
| `events` | الفعاليات |
| `attendance` | الحضور |
| `exams` | الامتحانات |
| `results` | النتائج |
| `missing` | المتغيبين |
| `liturgy` | الليتورجيا |
| `synaxarion` | السينكسار |
| `deacons` | موقع الشمامسة |
| `ui` | واجهة المستخدم |
| `api` | واجهة البرمجة |
| `db` | قاعدة البيانات |
| `docker` | Docker |
| `ci` | CI/CD |
| `security` | الأمان |
| `config` | الإعدادات |

### 10.4 Commit Message Examples

```bash
# Feature
git commit -m "feat(members): add 14-step member creation wizard"

# Fix
git commit -m "fix(attendance): prevent duplicate QR scan in kiosk mode"

# Refactor
git commit -m "refactor(auth): improve refresh token rotation logic"

# Docs
git commit -m "docs(api): update OpenAPI spec for members endpoints"

# Chore
git commit -m "chore(deps): update dependencies to latest"

# Breaking Change
git commit -m "feat(auth): change token structure

BREAKING CHANGE: Access token payload structure changed.
Client apps must update token parsing logic."
```

---

## 11. Monorepo Git Considerations

### 11.1 Path-Based Workflows

```yaml
# GitHub Actions - Path-based triggers
on:
  push:
    paths:
      - 'apps/controller/**'
      - 'packages/ui-components/**'
      - 'backend/nestjs-api/**'
```

### 11.2 Package-Level Versioning

```bash
# لكل Package Version خاص
# packages/ui-components/package.json: "version": "1.2.0"
# packages/api-client/package.json: "version": "1.0.0"

# Release per Package
cd packages/ui-components
npm version minor
git push origin main --tags
```

---

## 12. Emergency Procedures - إجراءات الطوارئ

### 12.1 Accidental Force Push to Main

```bash
# 1. فوراً: أبلغ الفريق
# 2. ابحث عن آخر Commit صحيح:
git reflog main

# 3. Reset Main
git checkout main
git reset --hard <last-good-commit>
git push --force-with-lease origin main

# 4. أبلغ الفريق بالـ Commit الجديد
# 5. تحقق من CI/CD
```

### 12.2 Accidental Secret Commit

```bash
# 1. لا تدفع للـ Remote إذا لم تدفع بعد
# 2. إذا دفعت:
#    -Rotate Secret فوراً
#    -git filter-branch أو BFG Repo-Cleaner
#    -Force Push (بعد تنسيق الفريق)
#    -Rotate جميع Secrets المتأثرة
```

### 12.3 Large File Commit

```bash
# إذا ملف كبير (>100MB) تم Commit:
git filter-branch --force --index-filter \
  'git rm --cached --ignore-unmatch path/to/large/file' \
  --prune-empty --tag-name-filter cat -- --all

# أو استخدم BFG Repo-Cleaner (أسرع)
java -jar bfg.jar --delete-files path/to/large/file
git push --force
```

---

## 13. Best Practices Summary - ملخص أفضل الممارسات

### 13.1 Do's ✅

- استخدم **Conventional Commits** دائماً
- اكتب **Commit Messages واضحة ووصفية**
- اجعل **PRs صغيرة ومركزة**
- راجع **كودك ذاتياً** قبل PR
- استخدم **Draft PRs** للعمل الجاري
- قم **Rebase** بانتظام على `develop`
- احذف **Branches بعد Merge**
- استخدم **Labels** لتصنيف PRs
- ربط **Issues** بـ PRs

### 13.2 Don'ts ❌

- لا تفعل **Force Push على main/develop**
- لا تكتب **Commit Messages غامضة** ("fix", "update", "changes")
- لا تترك **PRs مفتوحة لأسابيع**
- لا تتجاهل **CI Failures**
- لا تفعل **Merge بدون Review**
- لا تكتب **كود غير مختبر**
- لا تكتب **Commits ضخمة** (أكثر من 500 سطر)
- لا تنس **تحديث CHANGELOG**

---

## 14. Onboarding Checklist for Git

- [ ] Clone Repository
- [ ] Setup Git Config (Name، Email، GPG Key)
- [ ] Install GitHub CLI (`gh`)
- [ ] Setup SSH Key لـ GitHub
- [ ] Configure GPG Signing
- [ ] Read هذا الدليل كاملاً
- [ ] Setup Branch Protection (إذا Admin)
- [ ] Practice: Create Feature Branch → PR → Merge
- [ ] Setup GPG Key لـ Signed Commits
- [ ] Configure Git Aliases (في Section 8)

---

## 15. Resources - موارد مفيدة

| المورد | الرابط |
|--------|--------|
| **Git Documentation** | https://git-scm.com/doc |
| **GitHub Flow** | https://guides.github.com/introduction/flow/ |
| **Conventional Commits** | https://www.conventionalcommits.org/ |
| **Semantic Versioning** | https://semver.org/ |
| **GitHub CLI Manual** | https://cli.github.com/manual/ |
| **GitHub Actions Docs** | https://docs.github.com/en/actions |
| **GitHub Branch Protection** | https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository |
| **Keep a Changelog** | https://keepachangelog.com/ |
| **Git Flight Rules** | https://github.com/k88hudson/git-flight-rules |

---

*تم إنشاؤه في: 2026-11-27 | Phase 08 - Git & GitHub Workflow*