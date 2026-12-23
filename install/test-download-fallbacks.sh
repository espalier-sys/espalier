#!/usr/bin/env bash
set -euo pipefail

ROOT=$(cd "$(dirname "$0")/.." && pwd)
export ESPALIER_LIB_ONLY=1
source "$ROOT/install/install.sh"

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

curl_download() {
  local destination='' url=''
  while [ $# -gt 0 ]; do
    case "$1" in
      -o) destination=$2; shift 2 ;;
      *) url=$1; shift ;;
    esac
  done
  case "$url" in
    https://official/success)
      printf official > "$destination"
      return 0
      ;;
    https://official/fails)
      printf partial > "$destination"
      return 22
      ;;
    https://mirror/success)
      printf fallback > "$destination"
      return 0
      ;;
    https://mirror/fails)
      printf partial > "$destination"
      return 22
      ;;
    *) return 1 ;;
  esac
}

download_with_fallback "$tmp/official" https://official/success https://mirror/success
test "$DOWNLOAD_USED_FALLBACK" = false
test "$(cat "$tmp/official")" = official

download_with_fallback "$tmp/fallback" https://official/fails https://mirror/success > "$tmp/fallback.log"
test "$DOWNLOAD_USED_FALLBACK" = true
test "$(cat "$tmp/fallback")" = fallback
grep -q 'switched to its configured fallback' "$tmp/fallback.log"

if download_with_fallback "$tmp/failed" https://official/fails https://mirror/fails >/dev/null; then
  printf 'expected the download to fail when both sources fail\n' >&2
  exit 1
fi
test ! -e "$tmp/failed"

helm_calls="$tmp/helm.log"
helm_update_attempt=0
helm() {
  printf '%s\n' "$*" >> "$helm_calls"
  case "$*" in
    'repo add traefik https://official/charts --force-update') return 0 ;;
    'repo update traefik')
      helm_update_attempt=$((helm_update_attempt + 1))
      [ "$helm_update_attempt" -gt 1 ]
      ;;
    'repo add traefik https://mirror/charts --force-update') return 0 ;;
    *) return 1 ;;
  esac
}

if ! helm_repo_add_with_fallback traefik https://official/charts https://mirror/charts > "$tmp/repo.log"; then
  printf 'expected the chart repository fallback to succeed\n' >&2
  exit 1
fi
grep -q 'switched to its configured fallback' "$tmp/repo.log"
grep -q 'repo add traefik https://mirror/charts --force-update' "$helm_calls"

printf 'download fallback tests passed\n'
