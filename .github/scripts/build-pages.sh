#!/usr/bin/env bash
# Builds every app in this repository into _site/ for GitHub Pages.
set -euo pipefail
REPO="${GITHUB_REPOSITORY#*/}"
SITE="$PWD/_site"
rm -rf "$SITE" && mkdir -p "$SITE"

install_deps() {
  npm install --no-audit --no-fund || { rm -rf node_modules package-lock.json; npm install --no-audit --no-fund; }
}

build_app() {
  local dir="$1" sub="$2"
  [ -d "$dir" ] || return 0
  local base="/$REPO/${sub:+$sub/}"
  local tmp="$PWD/.pages-tmp/${sub:-root}"
  echo "::group::Build $dir -> $base"
  pushd "$dir" >/dev/null
  install_deps
  if ! npx vite build --base "$base" --outDir "$tmp" --emptyOutDir; then
    # Lockfiles created on Windows can miss Linux-only optional packages: retry clean.
    rm -rf node_modules package-lock.json
    npm install --no-audit --no-fund
    npx vite build --base "$base" --outDir "$tmp" --emptyOutDir
  fi
  popd >/dev/null
  mkdir -p "$SITE/$sub"
  cp -r "$tmp/." "$SITE/$sub/"
  echo "::endgroup::"
}

build_app "website" ""
build_app "privacy-policy" "privacy-policy"
build_app "account-deletion" "account-deletion"
[ -f "$SITE/index.html" ] && cp "$SITE/index.html" "$SITE/404.html"
touch "$SITE/.nojekyll"
