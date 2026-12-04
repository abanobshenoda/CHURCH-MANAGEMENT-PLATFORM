#!/usr/bin/env bash
# ------------------------------------------------------------------
# نسخ احتياطي لقاعدة بيانات التطوير المحلية (PostgreSQL 18)
# المرجع: docs/12-project-management/PROJECT_DECISIONS.md → DEC-019
#         docs/08-devops/LOCAL_POSTGRES_SETUP.md §8
#
# ملاحظة تشخيصية: النسخة القديمة كانت تستخدم `docker compose exec`،
# وهو وصول عبر مقبس محلي بوضع trust (بلا كلمة سر) — لذلك كان نجاحها
# لا يثبت صحة كلمة السر، وأنتجت ملفًا فارغًا في إحدى المرات.
# النسخة الجديدة تتصل عبر TCP بكلمة سر، وتفحص الناتج إلزاميًا.
# ------------------------------------------------------------------
set -euo pipefail

# مسار أدوات PostgreSQL — غيّره إن اختلفت النسخة المثبّتة
PG_BIN="${PG_BIN:-/c/Program Files/PostgreSQL/18/bin}"

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../../.." && pwd)"          # main-app
ENV_FILE="$ROOT_DIR/.env"
OUT_DIR="$SCRIPT_DIR/dump"
TS=$(date +%Y%m%d_%H%M%S)
OUT_FILE="$OUT_DIR/church_$TS.sql"

if [ ! -f "$ENV_FILE" ]; then
  echo "خطأ: ملف .env غير موجود في $ENV_FILE" >&2
  exit 1
fi

# نقرأ كلمة السر من DATABASE_URL بدل تكرارها داخل السكربت
DB_URL=$(grep -E '^DATABASE_URL=' "$ENV_FILE" | head -1 | cut -d= -f2- | tr -d '"')
DB_HOST=$(printf '%s' "$DB_URL" | sed -E 's|.*://[^:]+:[^@]+@([^:?/]+).*|\1|')
DB_PORT=$(printf '%s' "$DB_URL" | sed -E 's|.*@[^:?/]+:([0-9]+).*|\1|')
DB_NAME=$(printf '%s' "$DB_URL" | sed -E 's|.*@[^/]+/([^?]+).*|\1|')
DB_USER=$(printf '%s' "$DB_URL" | sed -E 's|.*://([^:]+):.*|\1|')
DB_PASS=$(printf '%s' "$DB_URL" | sed -E 's|.*://[^:]+:([^@]+)@.*|\1|')

if [ -z "$DB_HOST" ] || [ -z "$DB_PORT" ] || [ -z "$DB_NAME" ] || [ -z "$DB_USER" ] || [ "$DB_PASS" = "$DB_URL" ]; then
  echo "خطأ: تعذّر تحليل DATABASE_URL من $ENV_FILE" >&2
  exit 1
fi

# 127.0.0.1 بدل localhost — يمنع الالتباس بين ::1 و 127.0.0.1 على Windows
[ "$DB_HOST" = "localhost" ] && DB_HOST="127.0.0.1"

mkdir -p "$OUT_DIR"

echo "pg_dump → $DB_USER@$DB_HOST:$DB_PORT/$DB_NAME"
if ! PGPASSWORD="$DB_PASS" "$PG_BIN/pg_dump.exe" \
  -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" \
  --format=plain --no-owner --no-privileges > "$OUT_FILE"; then
  echo "فشل النسخ: تحقق من أن خدمة PostgreSQL تعمل، ومن صحة كلمة السر في .env" >&2
  rm -f "$OUT_FILE"
  exit 1
fi

# فحص إلزامي: ملف فارغ = نسخ فاشل، لا نجاح صامت
if [ ! -s "$OUT_FILE" ]; then
  echo "فشل النسخ: الملف الناتج فارغ ($OUT_FILE)" >&2
  rm -f "$OUT_FILE"
  exit 1
fi

if ! grep -q "PostgreSQL database dump complete" "$OUT_FILE"; then
  echo "تحذير: الملف لا ينتهي بسطر اكتمال النسخ — راجعه قبل الاعتماد عليه" >&2
fi

echo "Backup written: $OUT_FILE ($(stat -c%s "$OUT_FILE") bytes)"
