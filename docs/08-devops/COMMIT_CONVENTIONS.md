# Commit Message Conventions - اتفاقيات رسائل الكوميت

> **المرحلة**: Phase 08 - Git & GitHub Workflow
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: GIT_WORKFLOW.md، BRANCH_STRATEGY.md
> **المعيار**: Conventional Commits 1.0.0

---

## 1. Overview - نظرة عامة

هذا الدليل يحدد **اتفاقيات رسائل الكوميت (Commit Message Conventions)** لمشروع **Church Management Platform**، بناءً على معيار **Conventional Commits 1.0.0**.

### 1.1 Why Conventional Commits? - لماذا Conventional Commits؟

| الفائدة | الوصف |
|----------|-------|
| **Automated Changelog** | توليد تلقائي لـ CHANGELOG.md |
| **Semantic Versioning** | تحديد تلقائي لـ Version Bump (Major/Minor/Patch) |
| **Clear History** | تاريخ Git واضح وقابل للقراءة |
| **Automation** | أتمتة Release Notes، Release Process |
| **Team Communication** | تواصل واضح بين أعضاء الفريق |
| **Tooling Support** | دعم أدوات: standard-version، semantic-release، commitlint |

---

## 2. Commit Message Format - تنسيق رسالة الكوميت

### 2.1 Basic Structure - البنية الأساسية

```
<type>(<scope>): <subject>

<body>

<footer>
```

### 2.2 Components - المكونات

| المكون | مطلوب؟ | الوصف |
|---------|--------|-------|
| **type** | ✅ نعم | نوع التغيير (feat, fix, docs, إلخ) |
| **scope** | ⭕ اختياري | نطاق التغيير (module, component) |
| **subject** | ✅ نعم | وصف مختصر (أمر، صيغة مصدر) |
| **body** | ⭕ اختياري | تفاصيل إضافية، دوافع، سياق |
| **footer** | ⭕ اختياري | Breaking Changes، Issue References |

---

## 3. Types - الأنواع المعتمدة

### 3.1 Primary Types - الأنواع الأساسية

| النوع | الوصف | Version Impact | مثال |
|------|-------|---------------|------|
| **feat** | ميزة جديدة | **MINOR** | `feat(members): add 14-step wizard` |
| **fix** | إصلاح خطأ | **PATCH** | `fix(auth): resolve refresh token race` |
| **docs** | توثيق فقط | لا شيء | `docs(api): update swagger examples` |
| **style** | تنسيق (لا منطق) | لا شيء | `style(ui): fix indentation in member modal` |
| **refactor** | إعادة هيكلة (لا ميزة/إصلاح) | لا شيء | `refactor(auth): simplify token logic` |
| **perf** | تحسين أداء | **PATCH** | `perf(db): add composite index for members` |
| **test** | إضافة/تعديل اختبارات | لا شيء | `test(members): add e2e for creation wizard` |
| **chore** | مهام صيانة/بناء | لا شيء | `chore(deps): update dependencies` |
| **build** | نظام البناء/Dependencies | **PATCH** | `build(docker): optimize dockerfile layers` |
| **ci** | CI/CD Configuration | لا شيء | `ci(github): add security scan job` |
| **revert** | تراجع عن Commit سابق | يعتمد | `revert: feat(members): remove wizard` |

### 3.2 Special Types - أنواع خاصة

| النوع | الاستخدام | Version Impact |
|------|----------|---------------|
| **feat!** أو **fix!** | Breaking Change | **MAJOR** |
| **BREAKING CHANGE:** في Footer | Breaking Change صريح | **MAJOR** |

---

## 3. Scopes - النطاقات المعتمدة

### 3.1 Application Scopes - نطاقات التطبيقات

| النطاق | التطبيق | الوصف |
|--------|---------|-------|
| `controller` | Controller App | School Management |
| `deacons` | Deacons Website | Public CMS |
| `liturgy` | Liturgy Presentation | Church Displays |
| `synaxarion` | Synaxarion Website | Daily Readings |

### 3.2 Module Scopes - نطاقات الوحدات (Controller)

| النطاق | الوحدة | الوصف |
|--------|--------|-------|
| `auth` | Authentication | Login, JWT, Refresh Tokens |
| `members` | Members | CRUD, Family, Grades, Attendance |
| `classes` | Classes | CRUD, Transfer, Communication |
| `events` | Events | CRUD, Calendar, Attendance |
| `attendance` | Attendance | Sessions, Kiosk, QR, Reports |
| `academic` | Academic | Years, Periods, Planning |
| `exams` | Exams | Creation, Grades, Import/Export |
| `results` | Results | Display, Correction, Export |
| `missing` | Missing Students | Tasks, Assignment, Reports |
| `users` | Users | CRUD, Roles, Permissions |
| `roles` | Roles | CRUD, Permissions Matrix |
| `notifications` | Notifications | In-App, Email, WhatsApp, Push |
| `reports` | Reports | Dashboard, Custom, Scheduled |
| `calendar` | Calendar | Events, Academic, Personal |
| `settings` | Settings | General, Academic, Appearance |
| `import-export` | Import/Export | Excel, CSV, QR, PDF |
| `activity-logs` | Activity Logs | Audit Trail, Export |

### 3.3 Cross-Cutting Scopes - نطاقات مشتركة

| النطاق | الوصف |
|--------|-------|
| `ui` | واجهة مستخدم مشتركة |
| `api` | API مشتركة |
| `db` | قاعدة البيانات (Migrations, Seeds) |
| `auth` | مصادقة مشتركة |
| `config` | إعدادات مشتركة |
| `security` | أمان (Rate Limiting, Validation) |
| `config` | Configuration |
| `deps` | Dependencies |
| `docker` | Docker |
| `ci` | CI/CD |
| `security` | Security |
| `config` | Configuration |

### 3.4 Scope Rules - قواعد النطاق

```bash
# ✅ Good Scopes (Specific)
feat(members): add 14-step creation wizard
fix(auth): resolve refresh token race condition
refactor(members): extract validation service

# ❌ Bad Scopes (Too Broad/Vague)
feat(app): add feature
fix(bug): fix bug
update(ui): update ui

# ❌ No Scope when Specific Exists
# إذا الميزة في Members، استخدم members لا ui
feat(members): add wizard  # ✅
feat(ui): add member wizard  # ❌ (إذا في Members Module)
```

---

## 4. Subject Rules - قواعد الموضوع (Subject)

### 4.1 Format Rules

| القاعدة | الوصف | مثال صحيح | مثال خاطئ |
|----------|-------|-----------|-----------|
| **Imperative Mood** | صيغة أمر (أضف، أصلح، حدث) | `add validation` | `added validation` |
| **Lowercase Start** | começa بحرف صغير | `add validation` | `Add validation` |
| **No Period** | لا نقطة في النهاية | `add validation` | `add validation.` |
| **Max 72 chars** | حد أقصى 72 حرف | `add national id validation with auto-extract` | `add a very long validation message that exceeds the limit` |
| **Descriptive** | وصفي ومحدد | `add national id validation` | `fix validation` |

### 4.2 Subject Examples

```bash
# ✅ Good Subjects
feat(members): add 14-step creation wizard
fix(auth): resolve refresh token race condition
docs(api): update swagger examples for members endpoints
refactor(members): extract validation logic to service
perf(db): add composite index for member search
test(members): add e2e tests for creation wizard
chore(deps): update dependencies to latest versions

# ❌ Bad Subjects
fixed bug
updated stuff
changes
fixed
wip
more changes
```

---

## 5. Body Rules - قواعد الجسم (Body)

### 5.1 When to Include Body - متى نضيف Body

- **مطلوب** للـ: `feat` كبيرة، `refactor` معقدة، `perf`، `BREAKING CHANGE`
- **مستحسن** للـ: `fix` معقدة، `refactor`
- **اختياري** للـ: `docs`، `style`، `chore`، `test` البسيطة

### 5.2 Body Format

```markdown
# Body Structure
- ما تم تغييره (What)
- لماذا تم التغيير (Why/Motivation)
- كيف تم التغيير (How/Technical Details)
- أي قرارات تصميمية (Design Decisions)

# Format
- استخدم Bullet Points
- سطر فارغ بين الفقرات
- Max 72 chars per line (للقراءة في Terminal)
```

### 5.3 Body Examples

```bash
# Good Body Example
git commit -m "feat(members): add 14-step creation wizard

- Add MemberModal with 14-step wizard flow
- Implement National ID validation with auto-extract of birthdate/gender
- Add Family auto-fill logic when Father role selected
- Add image upload with default male/female avatars
- Add form validation with Zod schemas per step
- Add unit tests for validation logic (95% coverage)

Motivation: Replace old 3-step form with comprehensive wizard
to capture all required member data per church requirements.

Closes #123
Related to #456"
```

---

## 6. Footer Rules - قواعد التذييل (Footer)

### 6.1 Breaking Changes - التغييرات المكسرة

```bash
# Method 1: Exclamation Mark في Type
feat(members)!: change member creation API structure

BREAKING CHANGE: Member creation API now requires all 14 steps.
Clients must update to send all step data in single request.

# Method 2: BREAKING CHANGE in Footer
feat(members): change member creation API structure

BREAKING CHANGE: Member creation API now requires all 14 steps.
Clients must update to send all step data in single request.
```

### 6.2 Issue References - مراجع الـ Issues

```bash
# Footer مع References
git commit -m "feat(members): add 14-step creation wizard

Closes #123
Fixes #456
Related to #789
Part of #1000"

# Keywords المعتمدة:
# Closes / Closes / Closed - يغلق الـ Issue
# Fixes / Fixes / Fixed - يصلح الـ Issue
# Resolves / Resolves / Resolved - يحل الـ Issue
# Related to / Relates to - مرتبط بـ
# Part of - جزء من Epic/Story أكبر
# Depends on - يعتمد على Issue آخر
```

### 6.2 Co-Authors - المؤلفون المشاركون

```bash
# للـ Pair Programming أو Co-authored Commits
git commit -m "feat(members): add wizard step validation

Co-authored-by: John Doe <john@church.org>
Co-authored-by: Jane Smith <jane@church.org>"
```

---

## 7. Complete Examples - أمثلة كاملة

### 7.1 Feature Commits

```bash
# Simple Feature
git commit -m "feat(members): add national id validation with auto-extract

- Add Egyptian National ID validation (14 digits, checksum)
- Auto-extract birthdate, gender, governorate from ID
- Disable manual birthdate/gender fields when ID provided
- Add unit tests for validation logic

Closes #123"

# Complex Feature
git commit -m "feat(liturgy): add presentation modes for church displays

- Add Single/Dual/Triple/Projector presentation modes
- Implement BroadcastChannel sync for multi-screen
- Add High Contrast mode toggle (forced for Projector)
- Add Font Scale control (1.0x - 2.5x)
- Add Remote Control via mobile web app (local network)
- Add Offline Support with Service Worker + IndexedDB
- Add 10 Liturgical Season themes with CSS variables

BREAKING CHANGE: Presentation API changed from single-mode to multi-mode.
Clients must update to use new PresentationMode enum.

Closes #456
Related to #789
Part of #1000"
```

### 7.2 Fix Commits

```bash
# Simple Fix
git commit -m "fix(attendance): prevent duplicate QR scan in kiosk mode

- Add debounce (500ms) to QR scan handler
- Track recently scanned member IDs in session
- Ignore duplicate scans within debounce window
- Add unit test for duplicate prevention

Fixes #789"

# Complex Fix with Root Cause
git commit -m "fix(auth): resolve JWT refresh token race condition

Root Cause: Concurrent requests to /auth/refresh with same refresh token
caused multiple valid access tokens to be issued, leading to token invalidation.

Solution:
- Implement Redis-based distributed lock per refresh token
- Lock key: refresh_lock:{token_hash}
- Lock TTL: 10 seconds
- Queue concurrent requests until lock released
- Return same new token pair for all concurrent requests

- Add Redis distributed lock utility
- Add integration test for concurrent refresh scenario
- Add load test (1000 concurrent requests)

Fixes #999
Security: Prevents token theft via race condition"
```

### 7.3 Refactor Commits

```bash
git commit -m "refactor(members): extract validation logic to dedicated service

- Create MemberValidationService with static methods
- Move all Zod schemas from MemberModal to service
- Add validateNationalId(), validateMobile(), validateEmail()
- Update MemberModal to use service
- Add comprehensive unit tests for service (100% coverage)

Motivation: Improve testability and reusability of validation logic
across Member creation, editing, and import flows.

No functional changes - pure refactor."
```

### 7.4 Chore/Build/CI Commits

```bash
# Dependency Update
git commit -m "chore(deps): update dependencies to latest

- Update React to 18.3.0
- Update Next.js to 14.2.0
- Update NestJS to 10.3.0
- Update Prisma to 5.14.0
- Update Tailwind CSS to 4.0.0
- Update all @types packages

Tested: All tests pass, no breaking changes detected."

# Build Optimization
git commit -m "build(docker): optimize dockerfile layers for faster builds

- Reorder COPY commands for better layer caching
- Use --mount=type=cache for bun cache
- Combine RUN commands to reduce layers
- Use .dockerignore effectively

Result: Build time reduced from 4min to 1.5min (62% improvement)"

# CI Improvement
git commit -m "ci(github): add security scanning job to CI pipeline

- Add CodeQL analysis for TypeScript/JavaScript
- Add Trivy container scanning for Docker images
- Add dependency vulnerability scanning (npm audit)
- Configure SARIF upload to GitHub Security tab
- Schedule weekly security scans"
```

---

## 8. Breaking Change Guidelines - إرشادات التغييرات المكسرة

### 8.1 When to Mark Breaking - متى نعتبره Breaking

| التغيير | Breaking؟ |
|----------|----------|
| إزالة/تغيير Public API | ✅ نعم |
| تغيير Response Structure | ✅ نعم |
| إزالة/تغيير Required Fields | ✅ نعم |
| تغيير Error Codes/Format | ✅ نعم |
| تغيير Authentication Flow | ✅ نعم |
| تغيير Database Schema (Breaking Migration) | ✅ نعم |
| تغيير Config Structure | ✅ نعم |
| إضافة Optional Fields | ❌ لا |
| إضافة New Endpoints | ❌ لا |
| Bug Fixes | ❌ لا (إلا إذا تغير السلوك المتوقع) |
| Performance Improvements | ❌ لا |
| Internal Refactoring | ❌ لا |

### 8.2 Breaking Change Communication

```bash
# في Commit Message:
feat(api)!: restructure member API response format

BREAKING CHANGE: Member API response structure changed.
- Removed: `member.family_info` object
- Added: `member.family` array with role info
- Changed: `member.classes` from object to array
- Renamed: `member.national_id` → `member.national_id_hash`

Migration Guide:
1. Update API clients to parse new response structure
2. Update frontend components to use new field names
3. Update mobile apps if applicable
4. Test all integrations before deploying

Migration Timeline: 2 weeks notice before deployment
Support: Old format supported until v2.0.0 (deprecated)

Closes #1000
```

---

## 9. Commit Message Linting - التحقق من رسائل الكوميت

### 9.1 Commitlint Configuration

```javascript
// commitlint.config.js
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat', 'fix', 'docs', 'style', 'refactor',
        'perf', 'test', 'chore', 'build', 'ci', 'revert'
      ]
    ],
    'type-case': [2, 'always', 'lower-case'],
    'type-empty': [2, 'never'],
    'scope-case': [2, 'always', 'lower-case'],
    'scope-enum': [
      2,
      'always',
      [
        'controller', 'deacons', 'liturgy', 'synaxarion',
        'auth', 'members', 'classes', 'events', 'attendance',
        'academic', 'exams', 'results', 'missing', 'users',
        'roles', 'notifications', 'reports', 'calendar',
        'settings', 'import-export', 'activity-logs',
        'ui', 'api', 'db', 'auth', 'config', 'security', 'deps'
      ]
    ],
    'subject-case': [2, 'always', 'sentence-case'],
    'subject-empty': [2, 'never'],
    'subject-max-length': [2, 'always', 72],
    'header-max-length': [2, 'always', 100],
    'body-leading-blank': [1, 'always'],
    'body-max-line-length': [2, 'always', 72],
    'footer-leading-blank': [1, 'always'],
    'footer-max-line-length': [2, 'always', 72]
  }
}
```

### 9.2 Husky + Commitlint Integration

```bash
# Installation
bun add -d @commitlint/cli @commitlint/config-conventional commitlint
bunx husky add .husky/commit-msg "bunx commitlint --edit \$1"

# In .husky/commit-msg:
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"
bunx commitlint --edit "$1"
```

---

## 9. Automated Tooling - الأدوات الآلية

### 9.1 Standard Version (Auto Versioning + Changelog)

```bash
# Installation
bun add -d standard-version

# Usage
bun standard-version              # Auto bump based on commits
bun standard-version --release-as minor  # Force minor
bun standard-version --release-as major  # Force major
bun standard-version --release-as patch  # Force patch
bun standard-version --prerelease beta   # Pre-release

# Generates:
# 1. Updates package.json version
# 2. Updates CHANGELOG.md
# 3. Creates Git Tag
# 4. Commits changes
```

### 9.2 Commitizen (Interactive Commits)

```bash
# Installation
bun add -d commitizen cz-conventional-changelog

# Configuration in package.json
{
  "config": {
    "commitizen": {
      "path": "./node_modules/cz-conventional-changelog"
    }
  }
}

# Usage
bun run commit    # أو git cz
# يفتح Interactive Prompt للـ Type, Scope, Subject, Body, Footer
```

### 9.3 Git Hooks Summary

```bash
# .husky/pre-commit
bunx lint-staged

# .husky/commit-msg
bunx commitlint --edit $1

# .husky/pre-push
bun run typecheck && bun run test
```

---

## 11. Quick Reference Card - بطاقة مرجعية سريعة

```
┌─────────────────────────────────────────────────────────────────┐
│                    COMMIT MESSAGE TEMPLATE                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  <type>(<scope>): <subject>                                     │
│                                                                  │
│  <body>                                                          │
│                                                                  │
│  <footer>                                                        │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│  TYPES:                                                          │
│  feat      → New Feature (MINOR)          fix      → Bug Fix     │
│  docs      → Documentation              style    → Formatting    │
│  refactor  → Restructure                perf     → Performance   │
│  test      → Tests                      chore    → Maintenance   │
│  build     → Build System               ci       → CI/CD         │
│  revert    → Revert Commit                                │
│                                                                  │
│  SCOPES:                                                         │
│  apps: controller, deacons, liturgy, synaxarion                 │
│  modules: auth, members, classes, events, attendance,           │
│           exams, results, missing, users, roles, notifications, │
│           reports, calendar, settings, import-export, logs      │
│  cross: ui, api, db, auth, config, security, deps, docker, ci  │
│                                                                  │
│  SUBJECT RULES:                                                  │
│  ✅ Imperative mood (Add, Fix, Update)                          │
│  ✅ Lowercase first letter                                      │
│  ✅ No period at end                                            │
│  ✅ Max 72 characters                                           │
│  ❌ Past tense (Added, Fixed)                                   │
│  ❌ Vague messages (fix bug, update)                            │
│                                                                  │
│  BREAKING CHANGES:                                               │
│  feat! / fix!  OR  BREAKING CHANGE: in footer                   │
│                                                                  │
│  FOOTER KEYWORDS:                                                │
│  Closes #123  |  Fixes #456  |  Related to #789                 │
│  Co-authored-by: Name <email>                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 12. Team Agreement - اتفاق الفريق

```markdown
# Team Commit Convention Agreement

## الموقعون:
- [ ] Tech Lead: _______________
- [ ] Frontend Lead: ____________
- [ ] Backend Lead: _____________
- [ ] DevOps Lead: ______________
- [ ] QA Lead: _________________

## الاتفاق:
1. نلتزم بـ Conventional Commits 100%
2. نستخدم Commitizen للـ Interactive Commits
3. نفعّل Commitlint في جميع Hooks
4. نستخدم Standard Version للـ Release Automation
5. نراجع Commits في Code Review
6. نحدث هذا الدليل عند الحاجة

التاريخ: _______________    التوقيع: _______________
```

---

## 13. Quick Commands - أوامر سريعة

```bash
# Interactive Commit (Recommended)
bun run commit          # أو git cz

# Direct Commit
git commit -m "feat(members): add wizard step validation"

# Amend Last Commit
git commit --amend --no-edit
git commit --amend -m "feat(members): fix validation regex"

# View Commit History
git log --oneline --graph -20
git log --pretty=format:"%h %s" --graph

# Search Commits
git log --grep="feat(members)" --oneline
git log --author="John" --since="2026-01-01" --until="2026-12-31"

# Verify Commit Message
bunx commitlint --from=HEAD~1 --to=HEAD --verbose
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 08 - Git & GitHub Workflow*