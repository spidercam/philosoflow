#!/bin/sh
set -eu

ESBUILD=""
os_name=$(uname -s)
arch_name=$(uname -m)
esbuild_target=""
case "$os_name:$arch_name" in
  Darwin:arm64) esbuild_target="darwin-arm64" ;;
  Darwin:x86_64) esbuild_target="darwin-x64" ;;
  Linux:x86_64|Linux:amd64) esbuild_target="linux-x64" ;;
  Linux:arm64|Linux:aarch64) esbuild_target="linux-arm64" ;;
esac
if [ -n "$esbuild_target" ]; then
  for f in "node_modules/.pnpm/@esbuild+${esbuild_target}"@*/node_modules/@esbuild/"${esbuild_target}"/bin/esbuild; do
    if [ -x "$f" ]; then
      ESBUILD="$f"
      break
    fi
  done
fi
if [ -z "$ESBUILD" ]; then
  for f in node_modules/.pnpm/@esbuild+*/node_modules/@esbuild/*/bin/esbuild; do
    if [ -x "$f" ]; then
      ESBUILD="$f"
      break
    fi
  done
fi
[ -n "$ESBUILD" ] || ESBUILD="node_modules/.bin/esbuild"

TSC=""
for f in node_modules/.pnpm/@typescript+typescript-*/node_modules/@typescript/typescript-*/lib/tsc; do
  if [ -x "$f" ]; then
    TSC="$f"
    break
  fi
done
[ -n "$TSC" ] || TSC="node_modules/.bin/tsc"

mkdir -p node_modules/.cache
temp=$(mktemp -d node_modules/.cache/.dist-XXXXXX)
pid_tsc=""
pid_esbuild=""
pid_copy=""
pid_site=""
cleanup() {
  for pid in $pid_tsc $pid_esbuild $pid_copy $pid_site; do
    kill "$pid" 2>/dev/null || true
  done
  [ -n "${temp:-}" ] && rm -rf "$temp"
}
trap 'trap - EXIT; cleanup; exit 130' INT
trap 'trap - EXIT; cleanup; exit 143' TERM
trap cleanup EXIT
stage="$temp/site"
mkdir -p "$stage"
meta="$temp/meta.json"
done_file="$temp/esbuild.done"

# 1. Typecheck via native TypeScript 7 binary
GOMAXPROCS=4 "$TSC" --noEmit &
pid_tsc=$!

# 2. Bundle client JS, CSS, and fonts via native esbuild binary
(
  set +e
  GOMAXPROCS=4 "$ESBUILD" src/main.tsx src/support.tsx src/daily.tsx src/discover.tsx src/branches.tsx \
    --bundle --splitting --format=esm --minify --target=es2022 --jsx=automatic \
    '--define:process.env.NODE_ENV="production"' \
    '--entry-names=assets/[name]-[hash]' \
    '--chunk-names=assets/[name]-[hash]' \
    '--asset-names=assets/[name]-[hash]' \
    --loader:.woff2=file --loader:.woff=file \
    --external:/athens.webp --external:/athens-sm.webp --external:/temple.svg --external:/og-image.png \
    --external:/apple-touch-icon.png --external:/icon-192.png --external:/icon-512.png \
    --external:/portraits/* \
    --public-path=/ \
    --metafile="$meta" \
    --outdir="$stage" \
    --log-level=warning
  rc=$?
  printf '%s\n' "$rc" > "$temp/esbuild.tmp"
  mv "$temp/esbuild.tmp" "$done_file"
  exit "$rc"
) &
pid_esbuild=$!

# 3. Copy static public assets using copy-on-write clones where supported
(
  if [ "$(uname -s)" = "Darwin" ]; then
    cp -cR public/. "$stage"
  else
    cp -a --reflink=auto public/. "$stage" 2>/dev/null || cp -R public/. "$stage"
  fi
) &
pid_copy=$!

# 4. Run validation checks + overlapped directory creation + parallel HTML prerendering
NODE_COMPILE_CACHE=node_modules/.cache/ncc UV_THREADPOOL_SIZE=16 \
  node --experimental-strip-types scripts/build-site.mjs "$stage" "$meta" "$done_file" &
pid_site=$!

fail=0
wait "$pid_tsc" || fail=1
pid_tsc=""
wait "$pid_esbuild" || fail=1
pid_esbuild=""
wait "$pid_copy" || fail=1
pid_copy=""
wait "$pid_site" || fail=1
pid_site=""

if [ "$fail" -ne 0 ]; then
  exit 1
fi

prev="$temp/previous"
if [ -e dist ]; then
  mv dist "$prev"
fi
if ! mv "$stage" dist; then
  [ -e "$prev" ] && mv "$prev" dist
  exit 1
fi
if [ -e "$prev/.git" ]; then
  mv "$prev/.git" dist/.git
fi
python3 scripts/og-images.py
