# 课桌 The Desk · Electron 外壳（可选）

这份不是默认发版方式。默认的 Windows 包是「零安装」的：
解压 → 双击 `START-DESK.vbs`，用 Edge/Chrome 的应用模式开成一个独立窗口。

**什么时候需要这个**：你想要一个真正的 `.exe`（有自己的图标、能进开始菜单与任务栏、
可以做成安装程序）。代价是包体约 80–120MB，且需要在 Windows 或装了 Windows 目标的
机器上打包。

## 打包步骤（在 Windows 上）

```bat
cd windows\electron
npm install
:: 把网页拷进来
xcopy /E /I /Y ..\..\index.html web\
xcopy /E /I /Y ..\..\assets web\assets\
xcopy /E /I /Y ..\..\data web\data\
copy ..\..\version.json web\
:: 免安装版（一个文件夹 + exe）
npm run dist:portable
:: 或做安装包
npm run dist
```

产物在 `windows/electron/dist/`。

## 在 macOS 上交叉打包（不保证）

```bash
cd windows/electron && npm install
npx electron-packager . "课桌 The Desk" --platform=win32 --arch=x64 --out=dist \
  --icon=../desk.ico
```

注意：macOS 上打出来的 Windows 包没有代码签名，Windows 会弹 SmartScreen 的
「已保护你的电脑」——点「更多信息 → 仍要运行」。真要对外分发，需要买代码签名证书。

## 与原生壳的差别

- 同一套更新逻辑：读仓库根目录的 `version.json`，比较版本、列出三条更新摘要
- 启动 4 秒自动检查一次，菜单里也能手动查
- 数据存在 Electron 的 userData 目录里，不和浏览器混
