#!/usr/bin/env bash
set -euo pipefail

REMOTE="${1:-https://github.com/baboypahong-eng/OS-ROMEL.git}"
BRANCH="${2:-main}"

echo "Preparing to push repository to: $REMOTE (branch: $BRANCH)"

if ! command -v git >/dev/null 2>&1; then
  echo "git not installed or not available in PATH. Install git and try again." >&2
  exit 1
fi

if [ ! -d .git ]; then
  git init
fi

git add .
git commit -m "Initial commit: romel-os project" --allow-empty -q || true

if git remote get-url origin >/dev/null 2>&1; then
  echo "Remote 'origin' already exists -> replacing with: $REMOTE"
  git remote set-url origin "$REMOTE"
else
  git remote add origin "$REMOTE"
fi

git branch -M "$BRANCH"

echo "Pushing to origin/$BRANCH... you may be prompted for authentication."
git push -u origin "$BRANCH"

echo "Push completed. Visit the remote repository to verify: $REMOTE"
