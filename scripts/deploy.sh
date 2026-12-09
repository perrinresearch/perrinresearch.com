#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SITE_DIR="$(dirname "$SCRIPT_DIR")"
REPO_ROOT="$(dirname "$SITE_DIR")"
DIST_DIR="$SITE_DIR/dist"
PUBLIC_DIR="$REPO_ROOT/public"

PRESERVE_ITEMS=(
  "media"
  "diffusion"
  "OLD_HTML"
  "agents.txt"
  "robots.txt"
  ".well-known"
)

echo "Building Astro site..."
cd "$SITE_DIR"
export NVM_DIR="$HOME/.nvm"
# shellcheck source=/dev/null
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
if ! nvm use 22.12 >/dev/null 2>&1 && ! nvm use 22 >/dev/null 2>&1; then
  echo "Error: Node 22.12+ required (see .nvmrc / package.json engines)." >&2
  echo "Install with nvm, then re-run deploy." >&2
  exit 1
fi
NODE_MAJOR="$(node -p "process.versions.node.split('.')[0]")"
if [ "$NODE_MAJOR" -lt 22 ]; then
  echo "Error: Node $(node -v) is below 22 (required by engines)." >&2
  exit 1
fi
npm run build

if [ ! -d "$DIST_DIR" ]; then
  echo "Error: build output not found at $DIST_DIR" >&2
  exit 1
fi

echo "Deploying to $PUBLIC_DIR (preserving legacy assets)..."

# Back up preserved items to a temp directory
TMP_BACKUP="$(mktemp -d)"
trap 'rm -rf "$TMP_BACKUP"' EXIT

for item in "${PRESERVE_ITEMS[@]}"; do
  if [ -e "$PUBLIC_DIR/$item" ]; then
    cp -a "$PUBLIC_DIR/$item" "$TMP_BACKUP/"
  fi
done

# Copy built site into public/
rsync -a --delete "$DIST_DIR/" "$PUBLIC_DIR/"

# Restore preserved items
for item in "${PRESERVE_ITEMS[@]}"; do
  if [ -e "$TMP_BACKUP/$item" ]; then
    cp -a "$TMP_BACKUP/$item" "$PUBLIC_DIR/"
  fi
done

echo "Deploy complete."
