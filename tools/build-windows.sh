#!/bin/bash
# ============================================================
# build-windows.sh — 产出 Windows 版（零安装包）
# ------------------------------------------------------------
# Windows 版不编译 .exe：整站是纯静态的，用 Edge/Chrome 的「应用模式」
# 打开就是一个没有地址栏的独立窗口，装不了也无所谓——删文件夹即卸载。
#
# 产物：build/Folio-v<版本>-Windows.zip
#   解压后：Desk/
#     app/                 ← 网页本体（离线可用）
#     START-DESK.vbs       ← 双击即开
#     Create-Shortcut.ps1  ← 右键运行，桌面与开始菜单各一个图标
#     desk.ico
#     使用说明.txt
#
# 如果以后要一个真正的 .exe（带签名、带安装程序），
# 见 windows/electron/README.md 里的 Electron 打包步骤。
# ============================================================
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

VERSION=$(node -e "console.log(require('fs').readFileSync('assets/app.js','utf8').match(/APP_VERSION = '([0-9.]+)'/)[1])")
APP_NAME=$(grep '^APP_FILE=' tools/build-macos.sh | sed 's/.*="\(.*\)"/\1/')
BUILD="$ROOT/build"
STAGE="$BUILD/win-stage/Desk"
ZIP="$BUILD/Folio-v$VERSION-Windows.zip"

echo "→ Windows 包 v$VERSION"
rm -rf "$BUILD/win-stage" "$ZIP"
mkdir -p "$STAGE/app"

# 1. 网页本体（不含开发用目录与本地私有层）
rsync -a \
  --exclude 'build' --exclude 'dist' --exclude 'desktop' --exclude 'windows' --exclude 'tools' \
  --exclude '.git' --exclude '.tmp' --exclude 'preview' \
  --exclude '*.local.js' --exclude '.DS_Store' --exclude '_*.html' \
  --exclude 'HANDOVER.md' --exclude 'CHANGELOG.md' \
  "$ROOT/" "$STAGE/app/"

# 2. 启动器与图标
cp windows/START-DESK.vbs "$STAGE/"
cp windows/Create-Shortcut.ps1 "$STAGE/"
cp windows/README-zh.txt "$STAGE/"
cp windows/desk.ico "$STAGE/"

# 3. 打包（用 ditto 保证 UTF-8 文件名在 Windows 上也正确）
echo "→ 打包 zip"
ditto -c -k --norsrc --noextattr --keepParent "$BUILD/win-stage/Desk" "$ZIP"
rm -rf "$BUILD/win-stage"

echo
echo "✓ $ZIP"
du -sh "$ZIP" | sed 's/^/  /'
echo
echo "Windows 上：解压 → 双击 START-DESK.vbs；想要图标就右键运行 Create-Shortcut.ps1。"
