# Git Commands Reference - مرجع أوامر Git العملي

> **المرحلة**: Phase 08 - Git & GitHub Workflow
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: GIT_WORKFLOW.md، BRANCH_STRATEGY.md، COMMIT_CONVENTIONS.md

---

## 1. Quick Start - البدء السريع

```bash
# 1. Clone Repository
git clone https://github.com/org/church-management-platform.git
cd church-management-platform

# 2. Setup Git Config (أول مرة فقط)
git config user.name "Your Name"
git config user.email "your.email@church.org"
git config --global core.autocrlf input
git config --global core.editor "code --wait"

# 3. Install Dependencies
bun install

# 4. Start Development
bun run dev
```

---

## 2. Daily Workflow Commands - أوامر سير العمل اليومي

### 2.1 Starting New Work - بدء عمل جديد

```bash
# 1. تحديث develop
git checkout develop
git pull origin develop

# 2. إنشاء Feature Branch
git checkout -b feature/members-bulk-import

# 3. بدء التطوير
# ... كتابة الكود ...

# 4. Commits منتظمة
git add .
git commit -m "feat(members): add excel import parser"

# 4. Push دورية
git push -u origin feature/members-bulk-import
```

### 2.2 Syncing with Develop - المزامنة مع develop

```bash
# الطريقة المفضلة: Rebase (يحافظ على History نظيف)
git fetch origin
git rebase origin/develop

# إذا Conflicts:
# 1. حل Conflicts في الملفات
# 2. git add .
# 3. git rebase --continue

# Push بعد Rebase (يتطلب force-with-lease)
git push --force-with-lease origin feature/branch-name

# بديل: Merge (إذا تفضل الحفاظ على History)
git merge origin/develop
git push origin feature/branch-name
```

### 2.3 Checking Status - فحص الحالة

```bash
# حالة مختصرة
git status -s

# حالة مفصلة
git status

# رؤية التغييرات غير المضافة
git diff

# رؤية التغييرات المضافة (staged)
git diff --staged

# رؤية آخر Commits
git log --oneline -10

# رؤية Graph
git log --oneline --graph --all -20
```

---

## 3. Feature Branch Commands - أوامر Feature Branches

### 3.1 Full Feature Cycle - دورة Feature كاملة

```bash
# 1. START: إنشاء Feature Branch
git checkout develop
git pull origin develop
git checkout -b feature/members-bulk-import

# 2. DEVELOP: كتابة الكود + Commits
git add src/features/members/ImportWizard.tsx
git commit -m "feat(members): add excel import parser component"

git add src/features/members/validation.ts
git commit -m "feat(members): add validation schemas for import"

# 3. SYNC: تحديث يومي مع develop
git fetch origin
git rebase origin/develop
git push --force-with-lease origin feature/members-bulk-import

# 4. PR READY: التحقق قبل PR
# ✅ Tests تمر
# ✅ Lint تمر
# ✅ Build تنجح
# ✅ Self-review تمت

# 5. CREATE PR
gh pr create \
  --title "feat(members): add bulk import from Excel" \
  --body-file .github/pr-template.md \
  --base develop \
  --reviewer @team-leads \
  --label "feat,frontend,backend"

# 6. AFTER MERGE: تنظيف
git checkout develop
git pull origin develop
git branch -d feature/members-bulk-import
git push origin --delete feature/members-bulk-import
```

### 3.2 Feature Branch Maintenance

```bash
# تحديث فرع قديم
git checkout feature/old-branch
git fetch origin
git rebase origin/develop
git push --force-with-lease

# دمج Feature Branch آخر (نادراً)
git checkout feature/branch-a
git merge feature/branch-b
git push --force-with-lease

# إلغاء Feature Branch
git checkout develop
git branch -D feature/unwanted-branch
git push origin --delete feature/unwanted-branch
```

---

## 4. Bugfix & Hotfix Commands - أوامر إصلاح الأخطاء

### 4.1 Bugfix Branch (من develop)

```bash
# 1. إنشاء Bugfix Branch
git checkout develop
git pull origin develop
git checkout -b bugfix/login-arabic-email-validation

# 2. Fix + Test
# - كتابة Test يفشل أولاً
# - إصلاح الكود
# - تشغيل Tests

git add src/auth/validation.ts
git commit -m "fix(auth): resolve Arabic email validation in login

- Fix regex to support Arabic Unicode characters
- Add unit test for Arabic email validation
- Update integration test for login flow

Fixes #1234"

# 3. Push & PR
git push -u origin bugfix/login-arabic-email-validation
gh pr create --title "fix(auth): resolve Arabic email validation in login" --base develop
```

### 4.2 Hotfix Branch (من main - عاجل)

```bash
# 1. IMMEDIATE: من main
git checkout main
git pull origin main
git checkout -b hotfix/critical-jwt-refresh-race

# 2. Fix بأسرع وقت
# - Root Cause Analysis (15 min)
# - Minimal Fix
# - Add Regression Test

git add src/auth/token.service.ts
git commit -m "fix(auth): resolve JWT refresh token race condition

- Implement Redis distributed lock for token refresh
- Lock key: refresh_lock:{token_hash}, TTL: 10s
- Queue concurrent requests until lock released
- Return same token pair for all concurrent requests

Security: Prevents token invalidation under concurrent requests

Fixes #9999"

# 4. PR إلى main (Critical Priority)
gh pr create \
  --title "hotfix(auth): resolve JWT refresh token race condition" \
  --body "Critical: Users unable to login due to race condition in token refresh" \
  --base main \
  --label "hotfix,critical,security" \
  --reviewer @security-team,@lead-dev

# 5. Merge & Tag (Squash to main)
git checkout main
git pull origin main
git tag -a v1.0.1 -m "Hotfix v1.0.1: JWT Refresh Race Condition"
git push origin v1.0.1

# 7. Backport إلى develop
git checkout develop
git merge main --no-ff -m "chore: backport v1.0.1 to develop"
git push origin develop

# 8. Cleanup
git branch -d hotfix/critical-jwt-refresh-race
git push origin --delete hotfix/critical-jwt-refresh-race
```

---

## 5. Release Commands - أوامر الإصدار

### 5.1 Creating Release Branch

```bash
# 1. Create من develop
git checkout develop
git pull origin develop
git checkout -b release/v1.2.0

# 2. Version Bump (جميع package.json)
# Root
npm version minor --no-git-tag-version --workspace=.
# أو يدوياً في كل package.json

# 3. Update CHANGELOG.md
# إضافة مدخل الإصدار الجديد

# 4. Commit Version Bump
git add .
git commit -m "chore(release): bump version to v1.2.0

- Bump version to 1.2.0
- Update CHANGELOG.md"

# 5. PR: release/v1.2.0 → main
gh pr create --title "release: v1.2.0" --base main --head release/v1.2.0

# 6. بعد Merge: Tag Release
git checkout main
git pull origin main
git tag -a v1.2.0 -m "Release v1.2.0: Member Management & Liturgical Theming"
git push origin v1.2.0

# 5. Backport إلى develop
git checkout develop
git merge main --no-ff -m "chore: backport v1.2.0 to develop"
git push origin develop

# 6. Cleanup
git branch -d release/v1.2.0
git push origin --delete release/v1.2.0
```

### 5.2 Version Bump Commands

```bash
# باستخدام npm (في كل workspace)
cd apps/controller && npm version patch --no-git-tag-version
cd packages/ui-components && npm version minor --no-git-tag-version

# باستخدام standard-version (موصى به)
bun standard-version              # Auto bump based on commits
bun standard-version --release-as minor
bun standard-version --release-as major
bun standard-version --release-as patch
bun standard-version --prerelease beta
```

---

## 6. Merge & PR Commands - أوامر الدمج و PR

### 6.1 Creating PRs

```bash
# عبر GitHub CLI (موصى به)
gh pr create \
  --title "feat(members): add 14-step creation wizard" \
  --body-file .github/pr-template.md \
  --base develop \
  --head feature/member-creation-wizard \
  --reviewer @tech-lead,@backend-lead \
  --label "feat,frontend,backend" \
  --milestone "v1.2.0"

# مع Draft (للعمل الجاري)
gh pr create --draft --title "WIP: feat(members): wizard refactor"

# من Branch الحالي
gh pr create --fill --base develop
```

### 6.2 Reviewing PRs

```bash
# عرض PRs
gh pr list --state open --author "@me"
gh pr list --review-requested "@me"

# عرض PR
gh pr view 123 --web
gh pr view 123 --json title,body,reviews,statusCheckRollup

# Checkout PR محلياً
gh pr checkout 123

# Review
gh pr review 123 --approve
gh pr review 123 --request-changes --body "Please fix validation logic"
gh pr review 123 --comment --body "LGTM! Nice work on the validation."

# Approve & Merge
gh pr merge 123 --squash --delete-branch
```

### 6.3 Merge Strategies

```bash
# Squash and Merge (للـ Feature/Bugfix → develop)
gh pr merge 123 --squash --delete-branch

# Merge Commit (للـ Release/Hotfix → main)
gh pr merge 123 --merge --delete-branch

# Rebase and Merge (نادراً)
gh pr merge 123 --rebase --delete-branch

# Manual Merge محلياً (إذا لزم)
git checkout develop
git pull origin develop
git merge --squash feature/branch-name
git commit -m "feat(scope): descriptive message"
git push origin develop
```

---

## 7. Tagging & Versioning - التسمية والإصدار

### 7.1 Creating Tags

```bash
# Annotated Tag (موصى به للـ Releases)
git tag -a v1.2.0 -m "Release v1.2.0: Member Management & Liturgical Theming"
git push origin v1.2.0

# Lightweight Tag (للـ Internal)
git tag v1.2.0-rc.1
git push origin v1.2.0-rc.1

# Delete Tag
git tag -d v1.2.0
git push origin --delete v1.2.0

# List Tags
git tag -l "v1.*"
git tag -l --sort=-v:refname | head -10
```

### 7.2 Semantic Versioning Commands

```bash
# Using standard-version
bun standard-version              # Auto: patch/minor/major based on commits
bun standard-version --release-as minor
bun standard-version --release-as major
bun standard-version --release-as patch
bun standard-version --prerelease beta

# Manual version bump
npm version patch --no-git-tag-version
npm version minor --no-git-tag-version
npm version major --no-git-tag-version
```

---

## 8. Cleanup & Maintenance - التنظيف والصيانة

### 8.1 Branch Cleanup

```bash
# حذف الفروع المدمجة محلياً
git branch --merged develop | grep -v "develop\|main" | xargs git branch -d

# حذف الفروع البعيدة المدمجة
git branch -r --merged origin/develop | grep -v "develop\|main" | sed 's/origin\///' | xargs -n 1 git push origin --delete

# Cleanup Refs
git remote prune origin
git gc --prune=now

# Stale Branches (أكثر من 14 يوم)
git for-each-ref --format='%(refname:short) %(committerdate)' refs/heads/feature | while read branch date; do
  if [[ $(date -d "$date" +%s) -lt $(date -d "14 days ago" +%s) ]]; then
    echo "Stale: $branch (since $date)"
  fi
done
```

### 8.2 Repository Maintenance

```bash
# Git GC
git gc --prune=now --aggressive

# Verify Repository
git fsck --full

# Check Repository Size
git count-objects -vH

# Remove Large Files from History (إذا لزم)
# استخدم BFG Repo-Cleaner
java -jar bfg.jar --delete-files path/to/large/file
git push --force
```

---

## 9. Emergency Commands - أوامر الطوارئ

### 9.1 Force Push Recovery

```bash
# إذا Force Push خاطئ على main:
# 1. ابحث عن آخر Commit صحيح
git reflog main | head -20

# 2. Reset main
git checkout main
git reset --hard <last-good-commit>
git push --force-with-lease origin main

# 3. أبلغ الفريق فوراً
```

### 9.2 Accidental Secret Commit

```bash
# إذا Secret تم Commit (لم يُدفع بعد):
git reset --soft HEAD~1
git restore --staged path/to/secret/file
git commit -m "fix: remove accidental secret"

# إذا تم Push:
# 1. Rotate Secret فوراً
# 2. BFG Repo-Cleaner
java -jar bfg.jar --delete-files path/to/secret/file
git push --force

# 3. Rotate جميع Secrets المتأثرة
```

### 9.3 Recover Deleted Branch

```bash
# استعادة فرع تم حذفه مؤخراً
git reflog | grep "branch-name"
git checkout -b branch-name <commit-hash>

# أو من Remote
git fetch origin
git checkout -b branch-name origin/branch-name
```

---

## 10. Search & History Commands - البحث والتاريخ

### 10.1 Searching Commits

```bash
# بالرسالة
git log --grep="feat(members)" --oneline

# بالمؤلف
git log --author="John" --since="2026-01-01" --until="2026-12-31" --oneline

# بالملف
git log --oneline -- src/features/members/

# بالتاريخ
git log --since="2026-11-01" --until="2026-11-27" --oneline

# بالرسالة + المؤلف
git log --grep="feat" --author="John" --oneline
```

### 10.2 File History

```bash
# تاريخ ملف محدد
git log --oneline -- src/features/members/MemberModal.tsx

# آخر تغيير لملف
git log -1 --format="%h %s %an %ad" -- src/file.ts

# من غير ملف (Deleted)
git log --oneline --diff-filter=D -- '**/deleted-file.ts'

# Blame (من كتب كل سطر)
git blame -L 10,20 src/file.ts
git blame -w -M -C src/file.ts  # مع تجاهل Whitespace/Moves
```

### 10.3 Diff Commands

```bash
# Diff بين Branches
git diff develop..feature/branch-name
git diff develop..feature/branch-name -- src/file.ts

# Diff بين Commits
git diff HEAD~3..HEAD
git diff v1.0.0..v1.1.0 -- src/

# Diff مع Staging
git diff
git diff --staged
git diff HEAD

# Diff مع إحصائيات
git diff --stat develop..feature/branch
```

---

## 11. Configuration Commands - أوامر التكوين

### 11.1 Git Config

```bash
# Global Config
git config --global user.name "Your Name"
git config --global user.email "your.email@church.org"
git config --global core.autocrlf input
git config --global core.editor "code --wait"
git config --global pull.rebase false
git config --global push.default current
git config --global init.defaultBranch main

# Signing
git config --global user.signingkey <GPG_KEY_ID>
git config --global commit.gpgsign true
git config --global tag.gpgsign true

# Aliases
git config --global alias.st "status -s"
git config --global alias.co "checkout"
git config --global alias.br "branch"
git config --global alias.ci "commit"
git config --global alias.lg "log --oneline --graph --decorate --all"
git config --global alias.unstage "reset HEAD --"
git config --global alias.last "log -1 HEAD"
git config --global alias.visual "!gitk"
```

### 11.2 Repository Config

```bash
# Repository Specific
git config user.name "Your Name"
git config user.email "your.email@church.org"

# Branch Protection (Local)
git config branch.develop.mergeoptions "--no-ff"
git config branch.main.mergeoptions "--no-ff"
```

---

## 12. Advanced Commands - أوامر متقدمة

### 12.1 Rebase Interactive

```bash
# Interactive Rebase (لتنظيف Commits قبل PR)
git rebase -i develop

# Commands في Editor:
# pick = use commit
# reword = تغيير رسالة Commit
# edit = تعديل Commit
# squash = دمج مع Commit السابق
# fixup = دمج بدون تغيير رسالة
# drop = حذف Commit

# مثال: دمج 3 Commits في واحد
# pick abc1234 feat: add feature
# squash def5678 fix: minor fix
# squash ghi7890 style: formatting
```

### 12.2 Cherry-pick

```bash
# نسخ Commit محدد من Branch آخر
git cherry-pick <commit-hash>

# عدة Commits
git cherry-pick <hash1> <hash2> <hash3>

# نطاق Commits
git cherry-pick <start-hash>..<end-hash>

# مع conflictos
git cherry-pick --continue
git cherry-pick --abort
```

### 12.3 Bisect (إيجاد Bug)

```bash
# بدء Bisect
git bisect start
git bisect bad HEAD
git bisect good v1.0.0

# اختبار كل Commit
# إذا جيد: git bisect good
# إذا سيئ: git bisect bad

# إنهاء
git bisect reset
```

### 12.4 Submodules (إذا مستخدم)

```bash
# إضافة Submodule
git submodule add https://github.com/org/shared-ui.git packages/shared-ui

# تحديث
git submodule update --init --recursive
git submodule update --remote

# العمل داخل Submodule
cd packages/shared-ui
git checkout feature/new-component
# ... عمل ...
git push origin feature/new-component
cd ../..
git add packages/shared-ui
git commit -m "chore(submodule): update shared-ui to latest"
```

---

## 12. GitHub CLI (gh) Commands - أوامر GitHub CLI

### 12.1 PR Management

```bash
# List PRs
gh pr list --state open --author "@me"
gh pr list --review-requested "@me"
gh pr list --label "bug" --state open

# View PR
gh pr view 123
gh pr view 123 --web
gh pr view 123 --json title,body,reviews,statusCheckRollup

# Checkout PR locally
gh pr checkout 123

# Review
gh pr review 123 --approve
gh pr review 123 --request-changes --body "Please fix validation"
gh pr review 123 --comment --body "LGTM!"

# Merge
gh pr merge 123 --squash --delete-branch
gh pr merge 123 --merge --delete-branch
```

### 12.2 Issues

```bash
# Create Issue
gh issue create --title "Bug: Login fails with Arabic email" --body "..." --label "bug,auth" --assignee "@me"

# List Issues
gh issue list --state open --label "bug"
gh issue list --assignee "@me"

# Close Issue
gh issue close 123 --comment "Fixed in PR #456"

# Link PR to Issue
gh pr edit 123 --add-label "fixes #123"
```

### 12.3 Releases

```bash
# Create Release
gh release create v1.2.0 --title "Release v1.2.0" --notes-file CHANGELOG.md --target main

# View Releases
gh release list
gh release view v1.2.0

# Upload Assets
gh release upload v1.2.0 ./dist/app.zip
```

---

## 13. Aliases & Shortcuts - الاختصارات

### 13.1 Shell Aliases (أضف إلى ~/.bashrc أو ~/.zshrc)

```bash
# Git Aliases
alias gs="git status -s"
alias ga="git add"
alias gaa="git add -A"
alias gc="git commit -m"
alias gca="git commit --amend --no-edit"
alias gcam="git commit --amend -m"
alias gp="git push"
alias gpf="git push --force-with-lease"
alias gpl="git pull"
gplr="git pull --rebase"
alias gco="git checkout"
alias gcb="git checkout -b"
alias gbd="git branch -d"
alias gbD="git branch -D"
alias gb="git branch"
alias gba="git branch -a"
alias gl="git log --oneline --graph --decorate --all -20"
alias gla="git log --oneline --graph --decorate --all"
alias gd="git diff"
alias gds="git diff --staged"
alias gst="git stash"
alias gstp="git stash pop"
alias grh="git reset --hard"
alias grs="git reset --soft"
alias grm="git reset --mixed"
alias gcp="git cherry-pick"
alias gclean="git clean -fd"
alias gprune="git remote prune origin"
alias gtag="git tag -a"
alias gtags="git tag -l"

# Bun Aliases
alias bi="bun install"
alias bu="bun upgrade"
alias bd="bun run dev"
alias bb="bun run build"
alias bt="bun run test"
alias bl="bun run lint"
alias bf="bun run format"
alias bc="bun run typecheck"

# Docker Aliases
alias dcu="docker compose up -d"
alias dcd="docker compose down"
alias dcl="docker compose logs -f"
alias dcp="docker compose ps"

# Project Navigation
alias cdc="cd ~/projects/church-management-platform"
alias cda="cd ~/projects/church-management-platform/apps/controller"
alias cdb="cd ~/projects/church-management-platform/backend/nestjs-api"
```

---

## 14. Quick Reference Cards - بطاقات مرجعية سريعة

### 14.1 Feature Branch Workflow

```
┌────────────────────────────────────────────────────────────┐
│  FEATURE BRANCH WORKFLOW                                     │
├────────────────────────────────────────────────────────────┤
│ 1. git checkout develop && git pull                         │
│ 2. git checkout -b feature/scope-description                │
│ 3. ... work work work ...                                   │
│ 4. git add . && git commit -m "feat(scope): message"        │
│ 5. git fetch origin && git rebase origin/develop            │
│ 6. git push --force-with-lease                              │
│ 7. gh pr create --base develop                              │
│ 8. بعد Merge: git checkout develop && git pull              │
│ 9. git branch -d feature/branch && git push origin --delete │
└────────────────────────────────────────────────────────────┘
```

### 14.2 Hotfix Workflow

```
┌────────────────────────────────────────────────────────────┐
│  HOTFIX WORKFLOW                                             │
├────────────────────────────────────────────────────────────┤
│ 1. git checkout main && git pull                             │
│ 2. git checkout -b hotfix/critical-description              │
│ 3. Fix + Test (minimal, focused)                            │
│ 4. gh pr create --base main --label hotfix,critical         │
│ 5. gh pr merge --squash --delete-branch                     │
│ 6. git tag -a v1.0.1 -m "Hotfix v1.0.1" && git push --tags  │
│ 7. git checkout develop && git merge main --no-ff           │
│ 8. git push origin develop                                  │
└────────────────────────────────────────────────────────────┘
```

### 14.3 Release Workflow

```
┌────────────────────────────────────────────────────────────┐
│  RELEASE WORKFLOW                                            │
├────────────────────────────────────────────────────────────┤
│ 1. git checkout develop && git pull                         │
│ 2. git checkout -b release/v1.2.0                           │
│ 3. npm version minor --no-git-tag-version (all workspaces)  │
│ 4. Update CHANGELOG.md                                      │
│ 5. git commit -am "chore(release): bump to v1.2.0"          │
│ 6. gh pr create --base main --head release/v1.2.0           │
│ 7. بعد Merge: git tag -a v1.2.0 -m "Release v1.2.0"         │
│ 8. git push origin v1.2.0                                   │
│ 9. git checkout develop && git merge main --no-ff           │
│ 10. git branch -d release/v1.2.0 && push --delete           │
└────────────────────────────────────────────────────────────┘
```

---

## 15. Troubleshooting Commands - أوامر استكشاف الأخطاء

```bash
# ❌ "Module not found" بعد Pull
bun install && bun run generate:types

# ❌ Port already in use
lsof -ti:3000 | xargs kill -9

# ❌ Prisma Client outdated
bun run db:generate

# ❌ Type errors
bun run typecheck

# ❌ ESLint errors
bun run lint:fix

# ❌ Prettier conflicts
bun run format

# ❌ Tests failing
bun run test --reporter=verbose

# ❌ Build fails
bun run clean && bun install && bun run build

# ❌ Docker permission denied
sudo usermod -aG docker $USER && newgrp docker

# ❌ Database connection refused
docker compose up -d postgres && sleep 5 && bun run db:push
```

---

## 15. Complete Command Index - فهرس الأوامر الكامل

| الفئة | الأمر | الوصف |
|--------|-------|-------|
| **Setup** | `git clone`, `bun install`, `docker compose up -d` | الإعداد الأولي |
| **Branching** | `git checkout -b`, `git branch -d`, `git push --delete` | إدارة الفروع |
| **Committing** | `git add`, `git commit -m`, `git commit --amend` | الكوميتات |
| **Syncing** | `git fetch`, `git rebase`, `git merge`, `git push` | المزامنة |
| **PRs** | `gh pr create`, `gh pr merge`, `gh pr review` | طلبات السحب |
| **Merging** | `git merge --squash`, `gh pr merge --squash` | الدمج |
| **Tagging** | `git tag -a`, `git push --tags` | التسمية |
| **Release** | `bun standard-version`, `git tag -a` | الإصدار |
| **Cleanup** | `git branch -d`, `git push --delete`, `git gc` | التنظيف |
| **Emergency** | `git reflog`, `git reset --hard`, `git push --force-with-lease` | الطوارئ |
| **Search** | `git log --grep`, `git log --author`, `git blame` | البحث |
| **Config** | `git config`, `git config --global` | التكوين |

---

*تم إنشاؤه في: 2026-11-27 | Phase 08 - Git & GitHub Workflow*