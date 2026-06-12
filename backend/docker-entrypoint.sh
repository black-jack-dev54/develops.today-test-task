#!/bin/sh
set -e

echo "→ Applying database migrations..."
npx prisma migrate deploy

# Seed once on first boot. The marker lives on the data volume, so restarts and
# rebuilds won't re-seed (and won't wipe existing data).
SEED_MARKER="${SEED_MARKER:-/data/.seeded}"
if [ "${SEED_ON_START:-false}" = "true" ] && [ ! -f "$SEED_MARKER" ]; then
  echo "→ Seeding initial data (first run)..."
  npx prisma db seed
  touch "$SEED_MARKER"
fi

echo "→ Starting Quiz Builder API..."
exec node dist/server.js
