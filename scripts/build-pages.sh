#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

mkdir -p dist/游戏
cp -R LICENSE 目录.html assets 小学 拔高区 dist/
cp -R 游戏/assets 游戏/*.html 游戏/*.css 游戏/*.js dist/游戏/
cp 目录.html dist/index.html
