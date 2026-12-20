#!/usr/bin/env bash
set -euo pipefail

ROOT=$(cd "$(dirname "$0")/.." && pwd)
export ESPALIER_LIB_ONLY=1
source "$ROOT/install/install.sh"

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
TEST_RUN_LOG="$tmp/run.log"
touch "$TEST_RUN_LOG"

step() { :; }
info() { :; }
run_step() { printf '%s\n' "$3" >> "$TEST_RUN_LOG"; }

helm() { printf 'v4.3.1+gcommit\n'; }
HELM_VERSION=v4.3.1
ensure_helm
test ! -s "$TEST_RUN_LOG"

HELM_VERSION=v4.3.2
ensure_helm
grep -qx helm_download "$TEST_RUN_LOG"

: > "$TEST_RUN_LOG"
yq() { printf 'yq (https://github.com/mikefarah/yq/) version v4.54.3\n'; }
ensure_yq
test ! -s "$TEST_RUN_LOG"

yq() { printf 'yq (https://github.com/mikefarah/yq/) version 3.4.1\n'; }
ensure_yq
grep -qx yq_download "$TEST_RUN_LOG"
