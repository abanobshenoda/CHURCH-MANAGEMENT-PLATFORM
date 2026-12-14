# Environment Variables - توثيق متغيرات البيئة

> **المرحلة**: Phase 09 - Docker & Infrastructure
> **التاريخ**: 2026-11-27
> **الحالة**: قيد الإنشاء
> **الأساس**: DOCKER_GUIDE.md، PACKAGE_LIST.md، SYSTEM_ARCHITECTURE.md

---

## 1. Overview - نظرة عامة

هذا الدليل يوثق جميع **متغيرات البيئة (Environment Variables)** المطلوبة لمشروع **Church Management Platform** عبر جميع التطبيقات والبيئات.

### 1.1 Variable Categories - فئات المتغيرات

| الفئة | البادئة | الوصف |
|--------|---------|-------|
| **Application** | `NODE_ENV`, `NEXT_PUBLIC_*` | إعدادات التطبيق |
| **Database** | `DATABASE_URL`, `POSTGRES_*` | اتصال قاعدة البيانات |
| **Cache** | `REDIS_URL`, `REDIS_*` | إعدادات Redis |
| **Authentication** | `JWT_*`, `SESSION_*` | المصادقة والجلسات |
| **Email** | `SMTP_*`, `EMAIL_*` | إعدادات الإيميل |
| **WhatsApp** | `WHATSAPP_*` | تكامل واتساب |
| **Storage** | `STORAGE_*`, `AWS_*`, `MINIO_*` | تخزين الملفات |
| **Feature Flags** | `FEATURE_*` | تفعيل/تعطيل الميزات |
| **Monitoring** | `SENTRY_*`, `LOG_LEVEL` | المراقبة والتسجيل |
| **External APIs** | `*_API_*` | مفاتيح واجهات خارجية |

### 1.2 Environment Types - أنواع البيئات

| البيئة | الملف | الوصف |
|---------|-------|-------|
| **Development** | `.env.development` | التطوير المحلي |
| **Staging** | `.env.staging` | بيئة الاختبار |
| **Production** | `.env.production` | بيئة الإنتاج |
| **Test** | `.env.test` | بيئة الاختبارات |

---

## 2. Root Environment Variables - متغيرات الجذر

### 2.1 `.env` (Development)

```bash
# Application
NODE_ENV=development
NEXT_TELEMETRY_DISABLED=1

# Database
# للتطوير: PostgreSQL 18 محلي على الجهاز (DEC-024) — ليس حاوية Docker.
# إعداده مرة واحدة: docs/08-devops/LOCAL_POSTGRES_SETUP.md
DATABASE_URL=postgresql://church_user:secure_password@localhost:5432/church_db?schema=public
POSTGRES_USER=church_user
POSTGRES_PASSWORD=secure_password_here
POSTGRES_DB=church_db
# ملاحظة: POSTGRES_* تُستخدم الآن في حاويات الاختبارات والإنتاج فقط،
# وليست في ملف التطوير docker/docker-compose.yml.

# Redis
REDIS_URL=redis://localhost:6379

# JWT Authentication
JWT_SECRET=your-super-secret-jwt-key-min-32-characters-long
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-characters-long
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY_LONG=30d
JWT_REFRESH_EXPIRY_SHORT=1d

# Frontend URLs
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Email (SendGrid)
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=your_sendgrid_api_key
EMAIL_FROM=noreply@church.com
EMAIL_FROM_NAME="Church Management"

# WhatsApp Business API
WHATSAPP_API_URL=https://graph.facebook.com/v18.0
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id
WHATSAPP_ACCESS_TOKEN=your_whatsapp_access_token
WHATSAPP_VERIFY_TOKEN=your_verify_token
WHATSAPP_TEMPLATE_NAMESPACE=your_template_namespace

# File Storage
STORAGE_TYPE=local
UPLOAD_MAX_SIZE=10485760
UPLOAD_ALLOWED_TYPES=image/jpeg,image/png,image/webp,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document

# AWS S3 (إذا مستخدم)
AWS_S3_BUCKET=church-files
AWS_S3_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_S3_ENDPOINT=https://s3.amazonaws.com

# MinIO (بديل محلي لـ S3)
MINIO_ENDPOINT=http://localhost:9000
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin
MINIO_BUCKET=church-files
MINIO_REGION=us-east-1

# Feature Flags
FEATURE_LITURGICAL_THEMING=true
FEATURE_OFFLINE_SYNC=true
FEATURE_MULTI_SCREEN=true
FEATURE_WHATSAPP=true
FEATURE_PUSH_NOTIFICATIONS=false
FEATURE_AI_GRADE_PREDICTION=false
FEATURE_ADVANCED_ANALYTICS=false
FEATURE_VOICE_COMMANDS=false
FEATURE_BIOMETRIC_AUTH=false

# Coptic Calendar
COPTIC_CALENDAR_EPOCH=284-08-29

# Monitoring
SENTRY_DSN=
LOG_LEVEL=debug

# Coptic Calendar Epoch for calculations
COPTIC_EPOCH_YEAR=284
COPTIC_EPOCH_MONTH=8
COPTIC_EPOCH_DAY=29
```

### 2.2 `.env.staging` (Staging)

```bash
NODE_ENV=staging
NEXT_TELEMETRY_DISABLED=1

DATABASE_URL=postgresql://church_user:staging_password@staging-db:5432/church_db?schema=public
POSTGRES_USER=church_user
POSTGRES_PASSWORD=staging_secure_password
POSTGRES_DB=church_db

REDIS_URL=redis://staging-redis:6379

JWT_SECRET=staging-super-secret-jwt-key-min-32-chars
JWT_REFRESH_SECRET=staging-super-secret-refresh-key-min-32-chars
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY_LONG=30d
JWT_REFRESH_EXPIRY_SHORT=1d

NEXT_PUBLIC_API_URL=https://api-staging.church.com
NEXT_PUBLIC_APP_URL=https://staging.church.com

SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=staging_sendgrid_key
EMAIL_FROM=noreply@staging.church.com
EMAIL_FROM_NAME="Church Management (Staging)"

WHATSAPP_API_URL=https://graph.facebook.com/v18.0
WHATSAPP_PHONE_NUMBER_ID=staging_phone_id
WHATSAPP_ACCESS_TOKEN=staging_whatsapp_token
WHATSAPP_VERIFY_TOKEN=staging_verify_token

STORAGE_TYPE=s3
AWS_S3_BUCKET=church-files-staging
AWS_S3_REGION=us-east-1
AWS_ACCESS_KEY_ID=staging_access_key
AWS_SECRET_ACCESS_KEY=staging_secret_key

FEATURE_LITURGICAL_THEMING=true
FEATURE_OFFLINE_SYNC=true
FEATURE_MULTI_SCREEN=true
FEATURE_WHATSAPP=true
FEATURE_PUSH_NOTIFICATIONS=true
FEATURE_AI_GRADE_PREDICTION=false
FEATURE_ADVANCED_ANALYTICS=true
FEATURE_VOICE_COMMANDS=false
FEATURE_BIOMETRIC_AUTH=false

SENTRY_DSN=https://staging-sentry-dsn@sentry.io/123456
LOG_LEVEL=info
```

### 2.3 `.env.production` (Production)

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1

DATABASE_URL=postgresql://church_user:prod_secure_password@prod-db:5432/church_db?schema=public&sslmode=require
POSTGRES_USER=church_user
POSTGRES_PASSWORD=prod_super_secure_password
POSTGRES_DB=church_db

REDIS_URL=redis://prod-redis:6379
REDIS_PASSWORD=prod_redis_password

JWT_SECRET=prod_super_secret_jwt_key_min_32_chars_very_long
JWT_REFRESH_SECRET=prod_super_secret_refresh_key_min_32_chars_very_long
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY_LONG=30d
JWT_REFRESH_EXPIRY_SHORT=1d

NEXT_PUBLIC_API_URL=https://api.church.com
NEXT_PUBLIC_APP_URL=https://church.com

SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=prod_sendgrid_api_key
EMAIL_FROM=noreply@church.com
EMAIL_FROM_NAME="Church Management"

WHATSAPP_API_URL=https://graph.facebook.com/v18.0
WHATSAPP_PHONE_NUMBER_ID=prod_phone_number_id
WHATSAPP_ACCESS_TOKEN=prod_whatsapp_access_token
WHATSAPP_VERIFY_TOKEN=prod_verify_token

STORAGE_TYPE=s3
AWS_S3_BUCKET=church-files-prod
AWS_S3_REGION=us-east-1
AWS_ACCESS_KEY_ID=prod_access_key
AWS_SECRET_ACCESS_KEY=prod_secret_key
AWS_S3_ENDPOINT=https://s3.amazonaws.com

FEATURE_LITURGICAL_THEMING=true
FEATURE_OFFLINE_SYNC=true
FEATURE_MULTI_SCREEN=true
FEATURE_WHATSAPP=true
FEATURE_PUSH_NOTIFICATIONS=true
FEATURE_AI_GRADE_PREDICTION=true
FEATURE_ADVANCED_ANALYTICS=true
FEATURE_VOICE_COMMANDS=true
FEATURE_BIOMETRIC_AUTH=true

SENTRY_DSN=https://prod-sentry-dsn@sentry.io/123456
LOG_LEVEL=warn

# Security
COOKIE_SECURE=true
COOKIE_SAME_SITE=lax
CORS_ORIGIN=https://church.com,https://www.church.com
RATE_LIMIT_WINDOW=15m
RATE_LIMIT_MAX=100
```

### 2.4 `.env.test` (Test Environment)

```bash
NODE_ENV=test
NEXT_TELEMETRY_DISABLED=1

DATABASE_URL=postgresql://test_user:test_password@localhost:5433/test_church_db?schema=public
POSTGRES_USER=test_user
POSTGRES_PASSWORD=test_password
POSTGRES_DB=test_church_db

REDIS_URL=redis://localhost:6380

JWT_SECRET=test-secret-key-for-testing-only
JWT_REFRESH_SECRET=test-refresh-secret-key
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY_LONG=1d
JWT_REFRESH_EXPIRY_SHORT=1h

NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3000

SMTP_HOST=localhost
SMTP_PORT=1025
SMTP_USER=test
SMTP_PASSWORD=test
EMAIL_FROM=test@church.com

WHATSAPP_API_URL=http://localhost:3001/mock/whatsapp
WHATSAPP_PHONE_NUMBER_ID=test
WHATSAPP_ACCESS_TOKEN=test
WHATSAPP_VERIFY_TOKEN=test

STORAGE_TYPE=memory
UPLOAD_MAX_SIZE=1048576

FEATURE_LITURGICAL_THEMING=true
FEATURE_OFFLINE_SYNC=false
FEATURE_MULTI_SCREEN=false
FEATURE_WHATSAPP=false
FEATURE_PUSH_NOTIFICATIONS=false

LOG_LEVEL=silent
SENTRY_DSN=
```

---

## 3. Application-Specific Variables - متغيرات خاصة بالتطبيقات

### 3.1 Controller App (`apps/controller/.env`)

```bash
# App Configuration
NEXT_PUBLIC_APP_NAME="Church Controller"
NEXT_PUBLIC_APP_DESCRIPTION="School Management System for Deacons"

# API
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_API_TIMEOUT=30000

# Features
NEXT_PUBLIC_FEATURE_LITURGICAL_THEMING=true
NEXT_PUBLIC_FEATURE_OFFLINE_SYNC=false
NEXT_PUBLIC_FEATURE_KIOSK_MODE=true
NEXT_PUBLIC_FEATURE_QR_SCANNER=true
NEXT_PUBLIC_FEATURE_MULTI_LANGUAGE=true

# Pagination
NEXT_PUBLIC_DEFAULT_PAGE_SIZE=20
NEXT_PUBLIC_MAX_PAGE_SIZE=100

# Date/Time
NEXT_PUBLIC_DATE_FORMAT=DD/MM/YYYY
NEXT_PUBLIC_TIME_FORMAT=HH:mm
NEXT_PUBLIC_TIMEZONE=Africa/Cairo

# File Upload
NEXT_PUBLIC_MAX_FILE_SIZE=10485760
NEXT_PUBLIC_ALLOWED_FILE_TYPES=image/jpeg,image/png,image/webp,application/pdf

# Theme
NEXT_PUBLIC_DEFAULT_THEME=system
NEXT_PUBLIC_ENABLE_DARK_MODE=true
NEXT_PUBLIC_ENABLE_LITURGICAL_THEMES=true
```

### 3.2 Deacons Website (`apps/deacons-website/.env`)

```bash
# App Configuration
NEXT_PUBLIC_APP_NAME="Deacons Website"
NEXT_PUBLIC_APP_DESCRIPTION="Official Deacons Website"
NEXT_PUBLIC_SITE_URL=https://deacons.church.com

# SEO
NEXT_PUBLIC_SITE_NAME="Deacons Website"
NEXT_PUBLIC_DEFAULT_OG_IMAGE=https://church.com/og-default.jpg
NEXT_PUBLIC_TWITTER_HANDLE=@churchdeacons

# CMS
NEXT_PUBLIC_CMS_ENABLED=true
NEXT_PUBLIC_CMS_PREVIEW_SECRET=preview_secret_key

# Content
NEXT_PUBLIC_DEFAULT_LANGUAGE=ar
NEXT_PUBLIC_SUPPORTED_LANGUAGES=ar,en,coptic
NEXT_PUBLIC_DEFAULT_LITURGICAL_LANGUAGE=coptic

# Features
NEXT_PUBLIC_FEATURE_COMMENTS=false
NEXT_PUBLIC_FEATURE_NEWSLETTER=true
NEXT_PUBLIC_FEATURE_EVENTS=true
NEXT_PUBLIC_FEATURE_MEDIA_GALLERY=true
NEXT_PUBLIC_FEATURE_SEARCH=true
NEXT_PUBLIC_FEATURE_NEWS=true

# Social
NEXT_PUBLIC_FACEBOOK_URL=https://facebook.com/churchdeacons
NEXT_PUBLIC_YOUTUBE_URL=https://youtube.com/churchdeacons
NEXT_PUBLIC_TELEGRAM_URL=https://t.me/churchdeacons
NEXT_PUBLIC_INSTAGRAM_URL=https://instagram.com/churchdeacons

# Newsletter
NEXT_PUBLIC_NEWSLETTER_ENABLED=true
NEXT_PUBLIC_MAILCHIMP_API_KEY=mailchimp_api_key
NEXT_PUBLIC_MAILCHIMP_LIST_ID=mailchimp_list_id
```

### 3.3 Liturgy Presentation (`apps/liturgy-presentation/.env`)

```bash
# App Configuration
NEXT_PUBLIC_APP_NAME="Liturgy Presentation"
NEXT_PUBLIC_APP_DESCRIPTION="Church Liturgy Presentation System"

# Presentation Modes
NEXT_PUBLIC_DEFAULT_MODE=single
NEXT_PUBLIC_SUPPORTED_MODES=single,dual,triple,projector
NEXT_PUBLIC_DEFAULT_MODE=projector

# Display
NEXT_PUBLIC_DEFAULT_FONT_SCALE=1.5
NEXT_PUBLIC_MIN_FONT_SCALE=1.0
NEXT_PUBLIC_MAX_FONT_SCALE=3.0
NEXT_PUBLIC_DEFAULT_HIGH_CONTRAST=true
NEXT_PUBLIC_FORCE_HIGH_CONTRAST=true

# Offline
NEXT_PUBLIC_ENABLE_OFFLINE=true
NEXT_PUBLIC_OFFLINE_CACHE_DAYS=30
NEXT_PUBLIC_OFFLINE_MAX_SIZE_MB=500

# Sync
NEXT_PUBLIC_SYNC_INTERVAL_MS=5000
NEXT_PUBLIC_BROADCAST_CHANNEL=liturgy-presentation
NEXT_PUBLIC_SIGNALING_SERVER=wss://signaling.church.com

# Remote Control
NEXT_PUBLIC_REMOTE_CONTROL_ENABLED=true
NEXT_PUBLIC_REMOTE_PORT=3005
NEXT_PUBLIC_QR_CODE_SIZE=256

# Display
NEXT_PUBLIC_DEFAULT_FONT_SCALE=2.0
NEXT_PUBLIC_MIN_FONT_SIZE=24
NEXT_PUBLIC_SAFE_AREA_INSET=20

# Content
NEXT_PUBLIC_DEFAULT_LANGUAGE=coptic
NEXT_PUBLIC_SUPPORTED_LANGUAGES=coptic,ar,en
NEXT_PUBLIC_SHOW_LITURGICAL_SEASON=true
NEXT_PUBLIC_SHOW_FEAST_FAST=true
NEXT_PUBLIC_SHOW_SAINT_OF_DAY=true

# Media
NEXT_PUBLIC_AUDIO_ENABLED=true
NEXT_PUBLIC_VIDEO_ENABLED=true
NEXT_PUBLIC_IMAGE_OPTIMIZATION=true
NEXT_PUBLIC_MAX_IMAGE_SIZE_MB=10
NEXT_PUBLIC_MAX_VIDEO_SIZE_MB=100
NEXT_PUBLIC_MAX_AUDIO_SIZE_MB=20
```

### 3.4 Synaxarion Website (`apps/synaxarion-website/.env`)

```bash
# App Configuration
NEXT_PUBLIC_APP_NAME="Synaxarion"
NEXT_PUBLIC_APP_DESCRIPTION="Daily Coptic Readings & Saints"

# Calendar
NEXT_PUBLIC_DEFAULT_CALENDAR=coptic
NEXT_PUBLIC_SUPPORTED_CALENDARS=coptic,gregorian,hijri
NEXT_PUBLIC_SHOW_GREGORIAN=true
NEXT_PUBLIC_SHOW_HIJRI=true

# Content
NEXT_PUBLIC_DEFAULT_LANGUAGE=ar
NEXT_PUBLIC_SUPPORTED_LANGUAGES=ar,en,coptic
NEXT_PUBLIC_DEFAULT_FONT_SIZE=16
NEXT_PUBLIC_MIN_FONT_SIZE=12
NEXT_PUBLIC_MAX_FONT_SIZE=24

# Content Features
NEXT_PUBLIC_SHOW_FEASTS=true
NEXT_PUBLIC_SHOW_FASTS=true
NEXT_PUBLIC_SHOW_SAINTS=true
NEXT_PUBLIC_SHOW_READINGS=true
NEXT_PUBLIC_SHOW_HYMNS=true
NEXT_PUBLIC_SHOW_COMMEMORATIONS=true

# Search
NEXT_PUBLIC_SEARCH_ENABLED=true
NEXT_PUBLIC_SEARCH_DEBOUNCE_MS=300
NEXT_PUBLIC_SEARCH_MIN_CHARS=2
NEXT_PUBLIC_SEARCH_MAX_RESULTS=50

# Date Conversion
NEXT_PUBLIC_DATE_CONVERTER_ENABLED=true
NEXT_PUBLIC_COPTIC_EPOCH_YEAR=284
NEXT_PUBLIC_COPTIC_EPOCH_MONTH=8
NEXT_PUBLIC_COPTIC_EPOCH_DAY=29

# Audio
NEXT_PUBLIC_AUDIO_ENABLED=true
NEXT_PUBLIC_AUDIO_AUTO_PLAY=false
NEXT_PUBLIC_AUDIO_PRELOAD=metadata

# Sharing
NEXT_PUBLIC_SHARE_ENABLED=true
NEXT_PUBLIC_SHARE_COPY_LINK=true
NEXT_PUBLIC_SHARE_NATIVE=true
```

### 3.5 Backend API (`backend/nestjs-api/.env`)

```bash
# Application
NODE_ENV=development
PORT=3001
API_PREFIX=api/v1
GLOBAL_PREFIX=api

# Database
DATABASE_URL=postgresql://church_user:password@localhost:5432/church_db?schema=public
DATABASE_SSL=false
DATABASE_POOL_SIZE=20
DATABASE_CONNECTION_TIMEOUT=30000

# Redis
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=
REDIS_DB=0
REDIS_KEY_PREFIX=church:
REDIS_TTL_DEFAULT=3600
REDIS_SESSION_TTL=86400

# JWT
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY_LONG=30d
JWT_REFRESH_EXPIRY_SHORT=1d
JWT_ISSUER=church-management
JWT_AUDIENCE=church-app

# Password Hashing
BCRYPT_ROUNDS=12
ARGON2_MEMORY=65536
ARGON2_ITERATIONS=3
ARGON2_PARALLELISM=4

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
RATE_LIMIT_AUTH_MAX=5
RATE_LIMIT_AUTH_WINDOW=900000

# CORS
CORS_ORIGIN=http://localhost:3000,http://localhost:3002,http://localhost:3003,http://localhost:3004
CORS_CREDENTIALS=true

# Email (SendGrid)
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=your_sendgrid_key
EMAIL_FROM=noreply@church.com
EMAIL_FROM_NAME="Church Management"

# WhatsApp
WHATSAPP_API_URL=https://graph.facebook.com/v18.0
WHATSAPP_PHONE_NUMBER_ID=your_phone_id
WHATSAPP_ACCESS_TOKEN=your_token
WHATSAPP_VERIFY_TOKEN=your_verify_token
WHATSAPP_TEMPLATE_NAMESPACE=your_namespace

# File Upload
UPLOAD_MAX_SIZE=10485760
UPLOAD_ALLOWED_MIME_TYPES=image/jpeg,image/png,image/webp,application/pdf,application/msword
UPLOAD_PATH=./uploads
UPLOAD_TEMP_PATH=./tmp

# File Storage
STORAGE_TYPE=local
STORAGE_LOCAL_PATH=./storage
AWS_S3_BUCKET=church-files
AWS_S3_REGION=us-east-1
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
MINIO_ENDPOINT=http://localhost:9000
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin

# Push Notifications (FCM)
FCM_PROJECT_ID=
FCM_PRIVATE_KEY=
FCM_CLIENT_EMAIL=

# OneSignal (Alternative Push)
ONESIGNAL_APP_ID=
ONESIGNAL_REST_API_KEY=

# Monitoring
SENTRY_DSN=
LOG_LEVEL=debug
LOG_FORMAT=json

# Feature Flags
FEATURE_LITURGICAL_THEMING=true
FEATURE_OFFLINE_SYNC=true
FEATURE_MULTI_SCREEN=true
FEATURE_WHATSAPP=true
FEATURE_PUSH_NOTIFICATIONS=false
FEATURE_AI_GRADE_PREDICTION=false

# Rate Limiting
THROTTLE_TTL=60
THROTTLE_LIMIT=100

# Swagger
SWAGGER_ENABLED=true
SWAGGER_PATH=api/docs
SWAGGER_TITLE=Church Management API
SWAGGER_VERSION=1.0.0
```

---

## 4. Shared Package Variables - متغيرات الحزم المشتركة

### 4.1 `@church/liturgical-theming`

```bash
# Liturgical Theming
LITURGICAL_THEMING_ENABLED=true
LITURGICAL_DEFAULT_SEASON=ordinary
LITURGICAL_THEME_AUTO_DETECT=true

# Colors (CSS Variables)
LITURGICAL_COLOR_PRIMARY=#1B4F72
LITURGICAL_COLOR_SECONDARY=#C0392B
LITURGICAL_COLOR_ACCENT=#F39C12
LITURGICAL_COLOR_SUCCESS=#27AE60
LITURGICAL_COLOR_WARNING=#F39C12
LITURGICAL_COLOR_ERROR=#C0392B
LITURGICAL_COLOR_INFO=#1B4F72

# High Contrast
HIGH_CONTRAST_ENABLED=true
HIGH_CONTRAST_FORCE_FOR_PROJECTOR=true

# Font Scaling
FONT_SCALE_MIN=0.875
FONT_SCALE_MAX=2.5
FONT_SCALE_DEFAULT=1.0
FONT_SCALE_STEP=0.125
```

### 4.2 `@church/api-client`

```bash
API_BASE_URL=http://localhost:3001/api/v1
API_TIMEOUT=30000
API_RETRY_ATTEMPTS=3
API_RETRY_DELAY=1000
```

### 4.3 `@church/utilities`

```bash
# Date/Time
DEFAULT_TIMEZONE=Africa/Cairo
DEFAULT_LOCALE=ar-EG
DATE_FORMAT=DD/MM/YYYY
TIME_FORMAT=HH:mm
DATETIME_FORMAT=DD/MM/YYYY HH:mm

# Validation
EGYPTIAN_NATIONAL_ID_REGEX=^[23][0-9]{13}$
EGYPTIAN_MOBILE_REGEX=^01[0-9]{9}$
ARABIC_EMAIL_REGEX=^[؀-ۿ\w.-]+@[؀-ۿ\w.-]+\.[؀-ۿ]{2,}$

# File
MAX_FILE_SIZE=10485760
ALLOWED_MIME_TYPES=image/jpeg,image/png,image/webp,application/pdf
DEFAULT_AVATAR_MALE=/avatars/default-male.png
DEFAULT_AVATAR_FEMALE=/avatars/default-female.png
```

---

## 5. Feature Flags Reference - مرجع أعلام الميزات

| العلم | الوصف | الافتراضي | البيئات |
|-------|-------|-----------|---------|
| `FEATURE_LITURGICAL_THEMING` | ثيمات موسمية ليتورجية | `true` | جميع |
| `FEATURE_OFFLINE_SYNC` | مزامنة بدون إنترنت | `true` | dev, staging, prod |
| `FEATURE_MULTI_SCREEN` | دعم متعدد الشاشات | `true` | prod, staging |
| `FEATURE_WHATSAPP` | تكامل واتساب | `true` | prod, staging |
| `FEATURE_PUSH_NOTIFICATIONS` | إشعارات دفع | `false` | prod فقط |
| `FEATURE_AI_GRADE_PREDICTION` | تنبؤ الدرجات بالذكاء الاصطناعي | `false` | prod فقط |
| `FEATURE_ADVANCED_ANALYTICS` | تحليلات متقدمة | `false` | prod, staging |
| `FEATURE_VOICE_COMMANDS` | أوامر صوتية | `false` | prod فقط |
| `FEATURE_BIOMETRIC_AUTH` | مصادقة بيومترية | `false` | prod فقط |
| `FEATURE_KIOSK_MODE` | وضع الكيوسك | `true` | dev, staging, prod |
| `FEATURE_QR_SCANNER` | ماسح QR | `true` | dev, staging, prod |
| `FEATURE_MULTI_LANGUAGE` | متعدد اللغات | `true` | جميع |
| `FEATURE_ADVANCED_ANALYTICS` | تحليلات متقدمة | `false` | prod, staging |

---

## 5. Variable Validation - التحقق من المتغيرات

### 5.1 Required Variables Checklist

```bash
# Required for All Environments
REQUIRED_VARS=(
  "NODE_ENV"
  "DATABASE_URL"
  "JWT_SECRET"
  "JWT_REFRESH_SECRET"
  "REDIS_URL"
  "NEXT_PUBLIC_API_URL"
)

# Required for Production Only
PROD_REQUIRED_VARS=(
  "SENTRY_DSN"
  "AWS_ACCESS_KEY_ID"
  "AWS_SECRET_ACCESS_KEY"
  "SMTP_PASSWORD"
  "WHATSAPP_ACCESS_TOKEN"
  "JWT_SECRET"
  "JWT_REFRESH_SECRET"
)
```

### 5.2 Validation Script

```bash
#!/bin/bash
# validate-env.sh

check_env() {
  local var_name=$1
  local value=${!var_name}
  
  if [ -z "$value" ]; then
    echo "❌ Missing required variable: $var_name"
    return 1
  fi
  
  if [[ ${#value} -lt 32 && ($var_name == "JWT_SECRET" || $var_name == "JWT_REFRESH_SECRET") ]]; then
    echo "⚠️  Warning: $var_name should be at least 32 characters"
  fi
  
  echo "✅ $var_name is set"
  return 0
}

# Check all required
for var in "${REQUIRED_VARS[@]}"; do
  check_env "$var" || exit 1
done

if [ "$NODE_ENV" = "production" ]; then
  for var in "${PROD_REQUIRED_VARS[@]}"; do
    check_env "$var" || exit 1
  done
done

echo "✅ All environment variables validated"
```

---

## 6. Secrets Management - إدارة الأسرار

### 6.1 Docker Secrets

```yaml
# docker-compose.prod.yml
secrets:
  jwt_secret:
    external: true
  db_password:
    external: true
  redis_password:
    external: true
  smtp_password:
    external: true
  whatsapp_token:
    external: true

services:
  backend:
    secrets:
      - jwt_secret
      - db_password
      - redis_password
      - smtp_password
      - whatsapp_token
    environment:
      JWT_SECRET_FILE: /run/secrets/jwt_secret
      POSTGRES_PASSWORD_FILE: /run/secrets/db_password
      REDIS_PASSWORD_FILE: /run/secrets/redis_password
      SMTP_PASSWORD_FILE: /run/secrets/smtp_password
      WHATSAPP_TOKEN_FILE: /run/secrets/whatsapp_token
```

### 6.2 Kubernetes Secrets (إذا مستخدم K8s)

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: church-secrets
  namespace: church-management
type: Opaque
stringData:
  jwt-secret: "your-jwt-secret"
  db-password: "your-db-password"
  redis-password: "your-redis-password"
  smtp-password: "your-smtp-password"
  whatsapp-token: "your-whatsapp-token"
---
apiVersion: v1
kind: Secret
metadata:
  name: tls-secret
  namespace: church-management
type: kubernetes.io/tls
data:
  tls.crt: <base64-encoded-cert>
  tls.key: <base64-encoded-key>
```

---

## 6. CI/CD Variables - متغيرات CI/CD

### 6.1 GitHub Actions Secrets

```yaml
# GitHub Repository Settings → Secrets and Variables → Actions

# Required Secrets
DOCKER_REGISTRY_URL=ghcr.io
DOCKER_USERNAME=${{ github.actor }}
DOCKER_PASSWORD=${{ secrets.GITHUB_TOKEN }}

# Deployment
STAGING_DEPLOY_KEY=
PRODUCTION_DEPLOY_KEY=
STAGING_SERVER_HOST=
PRODUCTION_SERVER_HOST=

# Database
STAGING_DATABASE_URL=
PRODUCTION_DATABASE_URL=

# Secrets
STAGING_JWT_SECRET=
PRODUCTION_JWT_SECRET=
STAGING_JWT_REFRESH_SECRET=
PRODUCTION_JWT_REFRESH_SECRET=

# External Services
SENTRY_DSN_STAGING=
SENTRY_DSN_PRODUCTION=
SENDGRID_API_KEY_STAGING=
SENDGRID_API_KEY_PRODUCTION=
WHATSAPP_TOKEN_STAGING=
WHATSAPP_TOKEN_PRODUCTION=
AWS_ACCESS_KEY_ID_STAGING=
AWS_SECRET_ACCESS_KEY_STAGING=
AWS_ACCESS_KEY_ID_PRODUCTION=
AWS_SECRET_ACCESS_KEY_PRODUCTION=

# Docker Registry
GHCR_TOKEN=
DOCKER_HUB_TOKEN=
```

---

## 7. Variable Precedence - أولوية المتغيرات

```
Priority (Highest to Lowest):
1. Docker Secrets (ملفات في /run/secrets/)
2. Docker Compose Environment Variables (في docker-compose.yml)
3. .env File (ملف البيئة المحدد)
4. Shell Environment Variables (مُصدرة في Shell)
5. Default Values (في الكود)
```

### مثال على الترتيب:

```bash
# 1. Docker Secret (أعلى أولوية)
JWT_SECRET_FILE=/run/secrets/jwt_secret

# 2. Docker Compose Environment
environment:
  - JWT_SECRET=from_docker_compose

# 3. .env.production File
JWT_SECRET=from_env_file

# 4. Shell Export
export JWT_SECRET=from_shell

# 5. Default in Code (أقل أولوية)
const jwtSecret = process.env.JWT_SECRET || 'default-secret'
```

---

## 8. Quick Reference - مرجع سريع

### 8.1 Most Common Variables

| المتغير | الوصف | مطلوب؟ | مثال |
|----------|-------|--------|-------|
| `NODE_ENV` | بيئة التشغيل | ✅ | `development`, `production` |
| `DATABASE_URL` | رابط قاعدة البيانات | ✅ | `postgresql://user:pass@host:5432/db` |
| `JWT_SECRET` | مفتاح JWT السري | ✅ | `super-secret-32-chars-min` |
| `JWT_REFRESH_SECRET` | مفتاح Refresh Token | ✅ | `super-secret-refresh-32-chars` |
| `REDIS_URL` | رابط Redis | ✅ | `redis://localhost:6379` |
| `NEXT_PUBLIC_API_URL` | رابط API للفرونت إند | ✅ | `https://api.church.com` |
| `SMTP_PASSWORD` | كلمة مرور SMTP | ✅ (prod) | `sendgrid_api_key` |
| `SENTRY_DSN` | رابط Sentry | ✅ (prod) | `https://xxx@sentry.io/123` |

### 8.2 Feature Flags Quick Toggle

```bash
# Enable all features for development
export FEATURE_LITURGICAL_THEMING=true
export FEATURE_OFFLINE_SYNC=true
export FEATURE_MULTI_SCREEN=true
export FEATURE_WHATSAPP=true
export FEATURE_PUSH_NOTIFICATIONS=true
export FEATURE_AI_GRADE_PREDICTION=true
export FEATURE_ADVANCED_ANALYTICS=true
export FEATURE_VOICE_COMMANDS=true
export FEATURE_BIOMETRIC_AUTH=true

# Minimal for production stability
export FEATURE_LITURGICAL_THEMING=true
export FEATURE_OFFLINE_SYNC=true
export FEATURE_MULTI_SCREEN=true
export FEATURE_WHATSAPP=true
export FEATURE_PUSH_NOTIFICATIONS=false
export FEATURE_AI_GRADE_PREDICTION=false
export FEATURE_ADVANCED_ANALYTICS=false
```

---

## 9. Validation & Testing - التحقق والاختبار

### 9.1 Pre-deployment Checklist

```bash
#!/bin/bash
# pre-deploy-check.sh

echo "🔍 Checking Environment Variables..."

# Check required variables
required=("NODE_ENV" "DATABASE_URL" "JWT_SECRET" "JWT_REFRESH_SECRET" "REDIS_URL" "NEXT_PUBLIC_API_URL")

for var in "${required[@]}"; do
  if [ -z "${!var}" ]; then
    echo "❌ Missing: $var"
    exit 1
  fi
  echo "✅ $var = ${!var}"
done

# Check JWT Secret Length
if [ ${#JWT_SECRET} -lt 32 ]; then
  echo "⚠️  JWT_SECRET should be at least 32 characters"
fi

if [ ${#JWT_REFRESH_SECRET} -lt 32 ]; then
  echo "⚠️  JWT_REFRESH_SECRET should be at least 32 characters"
fi

# Check Production Specifics
if [ "$NODE_ENV" = "production" ]; then
  if [ -z "$SENTRY_DSN" ]; then
    echo "⚠️  SENTRY_DSN not set for production"
  fi
  
  if [ -z "$AWS_ACCESS_KEY_ID" ]; then
    echo "⚠️  AWS credentials not set for production"
  fi
fi

echo "✅ Environment validation passed"
```

---

## 10. Migration & Rotation - الهجرة والتدوير

### 10.1 Secret Rotation Schedule

| السر | التكرار | الطريقة |
|-------|---------|---------|
| `JWT_SECRET` | كل 90 يوم | تدوير يدوي + إعادة تسجيل دخول المستخدمين |
| `JWT_REFRESH_SECRET` | كل 90 يوم | تدوير يدوي + إبطال جميع Refresh Tokens |
| `DATABASE_PASSWORD` | كل 180 يوم | تدوير عبر AWS RDS / يدوي |
| `REDIS_PASSWORD` | كل 180 يوم | تدوير عبر Redis Config |
| `SMTP_PASSWORD` | كل 90 يوم | تدوير عبر SendGrid Console |
| `WHATSAPP_ACCESS_TOKEN` | حسب Facebook Policy | تجديد عبر Facebook Developer Console |
| `AWS_SECRET_ACCESS_KEY` | كل 90 يوم | تدوير عبر AWS IAM |
| `SENTRY_DSN` | عند إعادة توليد | تحديث في Sentry Dashboard |

### 10.2 Rotation Procedure

```bash
#!/bin/bash
# rotate-secrets.sh

SECRET_NAME=$1
NEW_VALUE=$2

if [ -z "$SECRET_NAME" ] || [ -z "$NEW_VALUE" ]; then
  echo "Usage: $0 <secret_name> <new_value>"
  exit 1
fi

# 1. Update in Secret Manager (AWS Secrets Manager / HashiCorp Vault / GitHub Secrets)
echo "Updating $SECRET_NAME in Secret Manager..."

# 2. Update in Kubernetes (if using K8s)
kubectl create secret generic church-secrets \
  --from-literal=$SECRET_NAME="$NEW_VALUE" \
  --dry-run=client -o yaml | kubectl apply -f -

# 3. Restart affected deployments
kubectl rollout restart deployment/church-backend -n church-management

# 4. Verify
echo "Verifying secret update..."
sleep 10
kubectl exec -it deployment/church-backend -- printenv | grep $SECRET_NAME

echo "✅ Secret rotation completed for $SECRET_NAME"
```

---

## 11. Documentation - التوثيق

### 11.1 Variable Documentation Template

```markdown
# Variable: JWT_SECRET

## Description
Secret key used to sign JWT access tokens. Must be cryptographically secure.

## Required
- **All Environments**: Yes
- **Minimum Length**: 32 characters
- **Format**: Cryptographically random string

## Rotation
- **Frequency**: Every 90 days
- **Process**: Manual rotation with user re-login
- **Downtime**: Zero (stateless JWT)

## Dependencies
- Used by: Auth Service, API Gateway, Frontend
- Invalidates: All existing access tokens on rotation

## Security
- Must be stored in Secret Manager
- Never commit to Git
- Must be unique per environment
- Must use cryptographically secure random generation

## Example Generation
```bash
# Generate secure secret
openssl rand -hex 32
# أو
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 12. Quick Reference Card - بطاقة مرجعية سريعة

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    ENVIRONMENT VARIABLES QUICK REFERENCE                 │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  🔴 REQUIRED (All Environments)                                         │
│  ├── NODE_ENV=development|staging|production                           │
│  ├── DATABASE_URL=postgresql://user:pass@host:5432/db                  │
│  ├── JWT_SECRET=32+ chars random string                                │
│  ├── JWT_REFRESH_SECRET=32+ chars random string                        │
│  ├── REDIS_URL=redis://host:6379                                       │
│  └── NEXT_PUBLIC_API_URL=https://api.domain.com                        │
│                                                                          │
│  🟡 REQUIRED (Production Only)                                         │
│  ├── SENTRY_DSN=https://xxx@sentry.io/123                              │
│  ├── AWS_ACCESS_KEY_ID=AKIA...                                         │
│  ├── AWS_SECRET_ACCESS_KEY=xxx                                         │
│  ├── SMTP_PASSWORD=sendgrid_key                                        │
│  ├── WHATSAPP_ACCESS_TOKEN=xxx                                         │
│  └── SENTRY_DSN=https://xxx@sentry.io/123                              │
│                                                                          │
│  🟢 OPTIONAL (Feature Flags)                                           │
│  ├── FEATURE_LITURGICAL_THEMING=true                                   │
│  ├── FEATURE_OFFLINE_SYNC=true                                         │
│  ├── FEATURE_MULTI_SCREEN=true                                         │
│  ├── FEATURE_WHATSAPP=true                                             │
│  ├── FEATURE_PUSH_NOTIFICATIONS=false                                  │
│  ├── FEATURE_AI_GRADE_PREDICTION=false                                 │
│  ├── FEATURE_ADVANCED_ANALYTICS=false                                  │
│  ├── FEATURE_VOICE_COMMANDS=false                                      │
│  └── FEATURE_BIOMETRIC_AUTH=false                                      │
│                                                                          │
│  🔐 SECRETS MANAGEMENT                                                  │
│  ├── Use Docker Secrets / Kubernetes Secrets / AWS Secrets Manager     │
│  ├── Rotate JWT secrets every 90 days                                  │
│  ├── Rotate DB passwords every 180 days                                │
│  ├── Never commit secrets to Git                                       │
│  └── Use different secrets per environment                             │
│                                                                          │
│  📁 FILES                                                               │
│  ├── .env (development)                                                │
│  ├── .env.staging                                                      │
│  ├── .env.production                                                   │
│  ├── .env.test                                                         │
│  └── .env.example (template)                                           │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

*تم إنشاؤه في: 2026-11-27 | Phase 09 - Docker & Infrastructure*