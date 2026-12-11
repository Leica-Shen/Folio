#!/bin/bash
# ============================================================
# build-macos.sh — 把网页版打成可安装的 Ledger.app 与 DMG
# ------------------------------------------------------------
# 产物：
#   build/Ledger.app                       双击即用，可拖进「应用程序」
#   build/账房-TheLedger-v<版本>.dmg        拖进「应用程序」即装，出现在启动台
#
# 依赖：只有系统自带的东西 —— swiftc / ditto / codesign / hdiutil / sips / iconutil
# 不舍任何第三方运行时，因为外壳是原生 WKWebView，网页资源原样拷进包内。
# ============================================================
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

APP_NAME="Ledger"
DISPLAY_NAME="账房 The Ledger"
BUNDLE_ID="com.leica.ledger"
VERSION="$(python3 - <<'PY'
import re
print(re.search(r"APP_VERSION = '([0-9.]+)'", open('assets/app.js').read()).group(1))
PY
)"
BUILD="$ROOT/build"
APP="$BUILD/$APP_NAME.app"
DMG="$BUILD/账房-TheLedger-v$VERSION.dmg"

echo "→ 版本 v$VERSION"

# ---------- 1. 版本清单（外壳与网页共用） ----------
cat > version.json <<EOF
{
  "version": "$VERSION",
  "app": "$APP_NAME",
  "repo": "Leica-Shen/accounting-studio",
  "built": "$(date -u +%Y-%m-%dT%H:%M:%SZ)"
}
EOF

# ---------- 2. 目录骨架 ----------
rm -rf "$BUILD"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/web"

# ---------- 3. 拷贝网页资源（排除开发用目录） ----------
rsync -a --delete \
  --exclude 'build' --exclude 'desktop' --exclude '.git' --exclude '.tmp' \
  --exclude '*.local.js' --exclude '.DS_Store' --exclude '_dump.html' \
  "$ROOT/" "$APP/Contents/Resources/web/"
cp "$ROOT/version.json" "$APP/Contents/Resources/web/version.json"

# ---------- 4. Info.plist ----------
cat > "$APP/Contents/Info.plist" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key><string>$DISPLAY_NAME</string>
  <key>CFBundleDisplayName</key><string>$DISPLAY_NAME</string>
  <key>CFBundleExecutable</key><string>$APP_NAME</string>
  <key>CFBundleIdentifier</key><string>$BUNDLE_ID</string>
  <key>CFBundleIconFile</key><string>AppIcon</string>
  <key>CFBundleShortVersionString</key><string>$VERSION</string>
  <key>CFBundleVersion</key><string>$VERSION</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>LSMinimumSystemVersion</key><string>12.0</string>
  <key>NSHighResolutionCapable</key><true/>
  <key>LSApplicationCategoryType</key><string>public.app-category.education</string>
  <key>NSHumanReadableCopyright</key><string>MIT License · 内容基于 Cambridge IGCSE &amp; O Level Accounting 章节结构重写</string>
</dict>
</plist>
EOF

# ---------- 5. 编译外壳 ----------
echo "→ 编译 Swift 外壳"
swiftc -O -o "$APP/Contents/MacOS/$APP_NAME" \
  desktop/Ledger/main.swift \
  -framework Cocoa -framework WebKit

# ---------- 6. 图标：logo.svg → icns ----------
if [ -f assets/logo.svg ]; then
  echo "→ 生成图标"
  ICONSET="$BUILD/AppIcon.iconset"
  mkdir -p "$ICONSET"
  PNG="$BUILD/icon-base.png"
  # 用 Chrome 无头渲染 SVG（系统没有可用的 svg→png 时退回占位）
  CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  if [ -x "$CHROME" ]; then
    TMPHTML="$BUILD/icon.html"
    cat > "$TMPHTML" <<EOF
<html><body style="margin:0;background:transparent">
<img src="file://$ROOT/assets/logo.svg" width="1024" height="1024">
</body></html>
EOF
    "$CHROME" --headless=new --disable-gpu --hide-scrollbars \
      --default-background-color=00000000 --window-size=1024,1024 \
      --screenshot="$PNG" "file://$TMPHTML" >/dev/null 2>&1 || true
  fi
  if [ -f "$PNG" ]; then
    for s in 16 32 64 128 256 512 1024; do
      sips -z $s $s "$PNG" --out "$ICONSET/icon_${s}x${s}.png" >/dev/null
    done
    cp "$ICONSET/icon_512x512.png" "$ICONSET/icon_256x256@2x.png"
    cp "$ICONSET/icon_32x32.png"   "$ICONSET/icon_16x16@2x.png"
    iconutil -c icns "$ICONSET" -o "$APP/Contents/Resources/AppIcon.icns" || true
  fi
fi

# ---------- 7. 临时签名（本机自用；对外分发需正式证书） ----------
echo "→ 临时签名"
codesign --force --deep --sign - "$APP" >/dev/null 2>&1 || echo "  （签名跳过）"

# ---------- 8. 打 DMG ----------
echo "→ 打包 DMG"
STAGE="$BUILD/dmg"
mkdir -p "$STAGE"
cp -R "$APP" "$STAGE/"
ln -s /Applications "$STAGE/Applications"
hdiutil create -volname "$DISPLAY_NAME" -srcfolder "$STAGE" -ov -format UDZO -quiet "$DMG"
rm -rf "$STAGE"

# ---------- 9. 收尾 ----------
echo
echo "✓ $APP"
echo "✓ $DMG"
du -sh "$APP" "$DMG" | sed 's/^/  /'
echo
echo "安装：打开 DMG，把「$APP_NAME」拖进 Applications；之后在启动台或程序坞里点开即可。"
echo "首次打开若被 Gatekeeper 拦下：右键 → 打开，或 系统设置 → 隐私与安全性 → 仍要打开。"
