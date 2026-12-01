#!/usr/bin/env bash
set -euo pipefail
TS=$(date +%Y%m%d_%H%M%S)
OUT_DIR="$(dirname "$0")/dump"
mkdir -p "$OUT_DIR"
docker compose -f "$(dirname "$0")/../../docker-compose.yml" exec -T postgres \
  pg_dump -U church_user -d church_db > "$OUT_DIR/church_$TS.sql"
echo "Backup written: $OUT_DIR/church_$TS.sql"
