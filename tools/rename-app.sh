#!/bin/bash
# ============================================================
# rename-app.sh — 改产品名（中文名 / 英文名 / App 文件名）
# ------------------------------------------------------------
# 改一个名字会牵动七八处：品牌默认值、窗口标题、App 包名、DMG 名、
# 首页标题、PWA 清单、文档抬头、入关文案。散着改一定漏，所以收在这里。

# 用法：
#   bash tools/rename-app.sh Folio "Folio"
#   bash tools/rename-app.sh 书案 "The Study" --dry
# ============================================================
set -euo pipefail

NEW_ZH="${1:-}"; NEW_EN="${2:-}"
MODE="${3:-}"
OLD_ZH="书桌"; OLD_EN="Folio"       # 上一次的名字，脚本里只改这两处常量即可重复使用

if [ -z "$NEW_ZH" ] || [ -z "$NEW_EN" ]; then
  echo '用法：bash tools/rename-app.sh 中文名 "English Name" [--dry]'
  exit 2
fi

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

FILES="data/subjects.js assets/app.js assets/onboard.js assets/i18n-ui.js index.html manifest.webmanifest
desktop/Ledger/main.swift tools/build-macos.sh README.md HANDOVER.md 打开我.txt"

echo "→ $OLD_ZH · $OLD_EN  ⇒  $NEW_ZH · $NEW_EN"
for f in $FILES; do
  [ -f "$f" ] || continue
  n=$(grep -c "$OLD_ZH\|$OLD_EN" "$f" 2>/dev/null || true)
  [ "$n" = "0" ] && continue
  if [ "$MODE" = "--dry" ]; then echo "  将改 $f（$n 处）"; continue; fi
  sed -i '' "s/$OLD_ZH/$NEW_ZH/g; s/$OLD_EN/$NEW_EN/g" "$f"
  echo "  改写 $f（$n 处）"
done

if [ "$MODE" = "--dry" ]; then exit 0; fi

# 英文名里带空格时，App 文件名也得跟着
sed -i '' "s/^DISPLAY_NAME=.*/DISPLAY_NAME=\"$NEW_ZH $NEW_EN\"/" tools/build-macos.sh
sed -i '' "s/^APP_FILE=.*/APP_FILE=\"$NEW_ZH $NEW_EN\"/" tools/build-macos.sh
sed -i '' "s/书桌-/$(echo "$NEW_ZH" | tr -d ' ')-/g; s/Folio-/$(echo "$NEW_ZH" | tr -d ' ')-/g" tools/build-macos.sh

echo "✓ 已更名。下一步：bash tools/build-macos.sh --install"
