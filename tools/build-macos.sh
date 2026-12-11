#!/bin/bash
# ============================================================
# build-macos.sh — 把网页版打成可安装的 Folio.app 与 DMG
# ------------------------------------------------------------
# 产物：
#   build/Folio.app                     双击即用，可拖进「应用程序」
#   build/Folio-v<版本>-macOS.dmg       拖进「应用程序」即装，出现在启动台
#   dist/web.zip                        在线更新只下这一个包
#
# 依赖：只有系统自带的东西 —— swiftc / ditto / codesign / hdiutil / sips / iconutil
# 不舍任何第三方运行时，因为外壳是原生 WKWebView，网页资源原样拷进包内。
# ============================================================
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

APP_NAME="Desk"
DISPLAY_NAME="Folio"
APP_FILE="Folio"
BUNDLE_ID="com.leica.desk"
VERSION="$(python3 - <<'PY'
import re
print(re.search(r"APP_VERSION = '([0-9.]+)'", open('assets/app.js').read()).group(1))
PY
)"
BUILD="$ROOT/build"
APP="$BUILD/$APP_FILE.app"
DMG="$BUILD/Folio-v$VERSION-macOS.dmg"

echo "→ 版本 v$VERSION"

# ---------- 1. 版本清单（外壳与网页共用，含本版更新摘要） ----------
node tools/write-version.js

# ---------- 2. 目录骨架 ----------
rm -rf "$BUILD"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/web"

# ---------- 3. 拷贝网页资源（排除开发用目录） ----------
# 网页包里只放运行时真正要用的东西：preview/tools/docs/windows 都是开发件，
# 放进每次自动更新要下载的 web.zip 里，只是白白多几 MB。
rsync -a --delete \
  --exclude 'build' --exclude 'dist' --exclude 'desktop' --exclude '.git' --exclude '.tmp' \
  --exclude 'preview' --exclude 'tools' --exclude 'docs' --exclude 'windows' \
  --exclude 'README.md' --exclude 'CHANGELOG.md' --exclude 'HANDOVER.md' \
  --exclude '*.local.js' --exclude '.DS_Store' --exclude '_*.html' \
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
  <key>NSHumanReadableCopyright</key><string>MIT License · 内容按剑桥 IGCSE / A Level 教材章节结构重写，非官方教材</string>
</dict>
</plist>
EOF

# ---------- 5. 编译外壳 ----------
echo "→ 编译 Swift 外壳"
swiftc -O -o "$APP/Contents/MacOS/$APP_NAME" \
  desktop/Ledger/main.swift \
  -framework Cocoa -framework WebKit

# ---------- 6. 图标：按 macOS 图标栅格生成 icns ----------
if [ -f desktop/AppIcon.svg ]; then
  echo "→ 生成图标"
  ICONSET="$BUILD/AppIcon.iconset"
  mkdir -p "$ICONSET"
  PNG="$BUILD/icon-base.png"
  CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  TMPHTML="$BUILD/icon.html"
  cat > "$TMPHTML" <<HTMLEOF
<html><head><style>html,body{margin:0;background:transparent}</style></head>
<body><img src="file://$ROOT/desktop/AppIcon.svg" width="1024" height="1024"></body></html>
HTMLEOF
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars \
    --default-background-color=00000000 --window-size=1024,1024 \
    --screenshot="$PNG" "file://$TMPHTML" >/dev/null 2>&1 || true

  if [ -f "$PNG" ]; then
    # Apple 要求的 10 个尺寸，名字必须完全一致，iconutil 才认
    for pair in "16:16x16" "32:16x16@2x" "32:32x32" "64:32x32@2x" \
                "128:128x128" "256:128x128@2x" "256:256x256" "512:256x256@2x" \
                "512:512x512" "1024:512x512@2x"; do
      s="${pair%%:*}"; name="${pair##*:}"
      sips -z "$s" "$s" "$PNG" --out "$ICONSET/icon_$name.png" >/dev/null
    done
    iconutil -c icns "$ICONSET" -o "$APP/Contents/Resources/AppIcon.icns"
    echo "  icns：$(du -h "$APP/Contents/Resources/AppIcon.icns" | cut -f1)（10 个尺寸）"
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
# ---------- 9. 网页本体压缩包（在线更新只下这个，几 MB，不是整个仓库） ----------
mkdir -p "$ROOT/dist"
rm -f "$ROOT/dist/web.zip"
(cd "$APP/Contents/Resources/web" && zip -rq "$ROOT/dist/web.zip" . -x '.DS_Store')
echo "✓ $ROOT/dist/web.zip（$(du -h "$ROOT/dist/web.zip" | cut -f1)）"

echo "✓ $APP"
echo "✓ $DMG"
du -sh "$APP" "$DMG" | sed 's/^/  /'
echo
if [ "${1:-}" = "--install" ]; then
  echo "→ 安装"
  TARGET_DIR="/Applications"
  if [ ! -w "$TARGET_DIR" ]; then
    TARGET_DIR="$HOME/Applications"
    mkdir -p "$TARGET_DIR"
    echo "  /Applications 需要管理员权限，改装到用户级：$TARGET_DIR"
  fi
  rm -rf "$TARGET_DIR/$APP_FILE.app"
  cp -R "$APP" "$TARGET_DIR/$APP_FILE.app"
  xattr -dr com.apple.quarantine "$TARGET_DIR/$APP_FILE.app" 2>/dev/null || true
  /System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister \
    -f "$TARGET_DIR/$APP_FILE.app" >/dev/null 2>&1 || true
  echo "✓ 已安装：$TARGET_DIR/$APP_FILE.app（启动台可见）"

  # 钉进程序坞（可随时右键移除；重复安装不会重复添加）
  if ! defaults read com.apple.dock persistent-apps 2>/dev/null | grep -q "$APP_FILE.app"; then
    defaults write com.apple.dock persistent-apps -array-add \
      "<dict><key>tile-data</key><dict><key>file-data</key><dict><key>_CFURLString</key><string>$TARGET_DIR/$APP_FILE.app</string><key>_CFURLStringType</key><integer>0</integer></dict></dict></dict>"
    killall Dock 2>/dev/null || true
    echo "✓ 已加入程序坞"
  fi
fi

echo
echo "安装：打开 DMG，把「$APP_FILE」拖进 Applications；之后在启动台或程序坞里点开即可。"
echo "首次打开若被 Gatekeeper 拦下：右键 → 打开，或 系统设置 → 隐私与安全性 → 仍要打开。"
