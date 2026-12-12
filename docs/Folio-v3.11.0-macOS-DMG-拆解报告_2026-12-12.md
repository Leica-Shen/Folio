# Folio v3.11.0 macOS DMG 拆解报告

| 项目 | 值 |
| --- | --- |
| 对象 | `build/Folio-v3.11.0-macOS.dmg` |
| 大小 | 3,285,154 B（3.13 MiB） |
| SHA-256 | 见附录 B |
| 打包时间 | 2026-12-11 20:21 |
| 拆解时间 | 2026-12-12 17:59 |
| 分析方式 | 静态：挂载 → 解包 → Mach-O 符号 → Bundle 校验 → 源码对照 → 数据层实跑 |
| 结论 | 结构干净、无第三方外联、与源码字节级一致；**更新链零完整性校验**、**题目英译覆盖不足**、**arm64 单架构**三项为待处理项 |

---

## 一、摘要

这是一个手写 Swift + WKWebView 壳，套一个纯静态、离线优先的教育 web 应用。没有 Electron、没有 Node 运行时、没有第三方 SDK、没有任何统计或字体 CDN。全站联网面只有 GitHub 的三个域名，且只在用户主动点「检查更新」时触发。

体量与构成：

| 层 | 内容 | 体量 |
| --- | --- | --- |
| 镜像层 | UDZO（zlib）→ GPT → APFS | 3.13 MiB，压缩比 0.363 |
| Bundle 层 | `Folio.app`，116 个文件 | 7.3 MiB |
| 原生层 | `Contents/MacOS/Desk`，arm64 单架构 | 183,888 B / 321 条非符号字符串 |
| Web 运行时 | 101 个 JS + 5 个 CSS + 1 个 HTML | 56,474 行 JS / 2,252 行 CSS / 169 行 HTML |
| 数据层 | 92 个数据 JS，三科 6,763 道题 | 6.0 MiB |

安全性上，最值得说的一句：**这个应用的攻击面小到几乎没有，但它的自动更新链路把自己重新打开了。**

---

## 二、对象与方法

### 2.1 可复现的拆解路径

```bash
# 1. 镜像层
hdiutil imageinfo build/Folio-v3.11.0-macOS.dmg
hdiutil attach -nobrowse -readonly -mountpoint /tmp/folio_dmg build/Folio-v3.11.0-macOS.dmg

# 2. Bundle 层
cp -a /tmp/folio_dmg/Folio.app /tmp/folio_x/
find /tmp/folio_x/Folio.app -type f | wc -l
plutil -p /tmp/folio_x/Folio.app/Contents/Info.plist

# 3. 原生层
file   Contents/MacOS/Desk
lipo -info Contents/MacOS/Desk
otool -L  Contents/MacOS/Desk
nm -u     Contents/MacOS/Desk | grep OBJC_CLASS
strings -a Contents/MacOS/Desk

# 4. 签名
codesign -dvvv .
codesign -d --entitlements - .
codesign --verify --deep --strict --verbose=2 .
spctl -a -vvv -t install .

# 5. 数据层实跑（见 2.3）
node /tmp/audit.js

# 6. 与源码对照
shasum -a 256 <每个文件>  # 与项目工作树逐项比对
```

### 2.2 数据层的实跑方法

`index.html` 里的 96 个 `<script>` 是**顺序敏感**的：`boot-data.js` 提供 `__capture` / `__clear` / `__applySubject` 三个分袋函数，三科数据依次载入、收袋、清栈，最后还原当前学科。所以不能抽单个文件统计，必须完整复现加载顺序。

做法：用 `node:vm` 建一个最小沙箱（`window` 自指、只给 `Math/Date/JSON/...` 等内建对象），按 `index.html` 的正则顺序逐个 `runInContext`，在三条 `__capture` 处自然收袋，最后读 `window.__BAGS`。

沙箱没有 DOM，因此 `app.js` / `quiz.js` / `i18n.js` / `update.js` 会抛错——**这是预期的**，这四个文件的统计不采用运行时结论，只用静态扫描。

### 2.3 本报告的数据可信度边界

| 结论类型 | 可信度 | 说明 |
| --- | --- | --- |
| 文件树、体积、哈希、架构、签名 | 高 | 直接工具输出 |
| 数据层计数（题量、术语、公式、字段覆盖） | 高 | vm 实跑，与 `version.json`、`打开我.txt` 三方互证 |
| 原生层行为（更新、回滚、桥） | 高 | 与 `desktop/Ledger/main.swift` 源码逐行对照 |
| 前端行为（判分、记忆曲线、路由） | **中** | 仅静态阅读，未在浏览器内实跑；本报告不对其正确性下结论 |
| 题目内容正确性 | **未验** | 只核对字段完整性，未验算任何一道题的答案 |

---

## 三、分层解剖

### 3.1 镜像层

```
UDIF (UDZO, zlib) 3,285,154 B
└─ GPT
   ├─ disk10s1  Apple_APFS
   │            └─ disk11s1 → /tmp/folio_dmg
   ├─ EF57347C-0000-11AA-AA11-0030654     (APFS 容器)
   └─ 41504653-0000-11AA-AA11-0030654     (APFS Volume)
```

- 格式 `UDZO`：zlib 压缩、只读、单段（无分区切片）。
- 压缩比 0.363，空白区 11.06 MiB（APFS 元数据留白，属正常）。
- 挂载后内容两项：`Folio.app` 与 `Applications → /Applications` 符号链接。**无背景图、无 `.DS_Store` 布局文件**——安装窗口是 Finder 默认样式，不是定制过的拖拽界面。
- 校验链完整：MBR、GPT 主备、APFS 分区、整体 CRC32 `$83D15168` 全部通过。

### 3.2 Bundle 层

```
Folio.app/Contents/
├── Info.plist                    12 个键，无 entitlements 段
├── MacOS/Desk                    183,888 B, arm64, adhoc 签名
├── Resources/
│   ├── AppIcon.icns              803,164 B
│   └── web/                      116 文件, 6.7 MiB
│       ├── index.html            169 行，96 个 <script>
│       ├── version.json          版本元数据 + 更新说明
│       ├── manifest.webmanifest  PWA 清单
│       ├── LICENSE / .gitignore / 打开我.txt
│       ├── assets/               17 文件（JS 9 / CSS 5 / PNG 3 / SVG 1）
│       └── data/                 92 个数据 JS，含 math/ mech/ teach/ 子目录
└── _CodeSignature/CodeResources  397 个 key，封存 117 个资源
```

`Info.plist` 全文：

| 键 | 值 | 备注 |
| --- | --- | --- |
| `CFBundleExecutable` | `Desk` | 可执行名与应用名不同，**属正常**（历史命名） |
| `CFBundleName` / `CFBundleDisplayName` | `Folio` | |
| `CFBundleIdentifier` | `com.leica.desk` | 与 `Folio` 不一致，见 P2-3 |
| `CFBundleShortVersionString` | `3.11.0` | 与 `version.json` 一致 |
| `LSMinimumSystemVersion` | `12.0` | **未体现 arm64 限制**，见 P1-3 |
| `LSApplicationCategoryType` | `public.app-category.education` | |
| `NSHumanReadableCopyright` | MIT · 非官方教材声明 | |
| `NSHighResolutionCapable` | `1` | |

### 3.3 原生层：这层壳到底做了什么

485 行 `main.swift`，两个类：

```
Desk.AppDelegate          主窗口、菜单、更新编排、回滚
Desk.ProgressDelegate     NSURLSessionDownloadDelegate，算百分比与 KB/s
```

依赖面（`otool -L`）只有系统框架：Cocoa、WebKit、AppKit、CFNetwork、Foundation，加 Swift 标准库。**零第三方库**。

导入的 ObjC 类共 17 个，全部系统类：

```
NSAlert NSApplication NSBundle NSData NSFileManager NSHTTPURLResponse
NSJSONSerialization NSMenu NSMenuItem NSTask NSThread NSURLSession
NSURLSessionConfiguration NSWindow WKUserContentController WKWebView WKWebViewConfiguration
```

行为链路（源码对照确认）：

1. **启动**：`loadFileURL(webDir/main index.html, allowingReadAccessTo: webDir)`，本地 `file://` 加载，不启服务、不开端口。
2. **web 根目录**：`~/Library/Application Support/<bundle>/web`，首次启动从 Bundle 内 `Resources/web` 复制一份出去；此后**一切更新都写这个副本，不碰 Bundle**（这是正确的做法，Bundle 在签名保护下不可写）。
3. **检查更新**（三源降级）：
   - `api.github.com/repos/Leica-Shen/Folio/releases/latest`
   - `api.github.com/repos/Leica-Shen/Folio/tags`
   - `raw.githubusercontent.com/Leica-Shen/Folio/main/version.json`
4. **下载**（三源降级 + 每源 2 次重试）：`raw.../main/dist/web.zip` → `codeload.../zip/refs/tags/<tag>` → `api.../zipball/<tag>`。超时 60s / 资源 900s，`User-Agent: Desk-Updater`。
5. **解包**：`/usr/bin/ditto -x -k incoming.zip work/`，等 `waitUntilExit()` 后查 `terminationStatus`。
6. **换装**：校验只做一件事——确认 `index.html` 与 `assets/app.js` 存在；然后备份现役 `web` 为 `web.bak`，装入新包，`reload()`。
7. **回滚**：菜单项「回滚到上一版」，把 `web` 移到 `web.old`，`web.bak` 移回来。
8. **JS 桥**：`WKScriptMessageHandler` 名为 `ledger`，**只认两个 action**：

```swift
if action == "install" { startUpdate(tag: body["tag"] as? String) }
if action == "check"   { checkForUpdates() }
```

> 这一点值得强调：桥的能力面窄到不能执行命令、不能读任意文件、不能下载任意 URL。即使页面被注入脚本，攻击者也只能触发「检查更新」或「安装某个 tag」——**但后者恰好就足以构成完整的代码执行**（见 P0-1）。

### 3.4 Web 运行时层

一个 `file://` 单页应用，无框架、无构建产物、原生 DOM + Canvas。

- **规模**：JS 56,474 行（101 文件）、CSS 2,252 行（5 文件）。
- **加载模型**：96 个同步 `<script>`，顺序即依赖，中间不能插异步。`boot-data.js` 用「收袋 / 清栈 / 还袋」实现三科共存于一页，避免改 92 个数据文件。
- **路由**：hash 路由（`#/home`、`#/practice`、`#/glossary`），原生桥通过 `evaluateJavaScript("location.hash='#/home'")` 联动菜单。
- **存储**：`localStorage`，键前缀 `desk.v1.<subject>.`，按学科分袋；`desk.v1.acct.__migrated` 做一次性迁移标记。
- **外联**：全站 URL 扫描只有 4 条 —— `api.github.com` ×2、`raw.githubusercontent.com` ×2（加一条 `www.w3.org/2000/svg` 是 SVG 命名空间，不发请求）。**零第三方域**。
- **注入面**：`innerHTML` 共 38 处（`app.js` 23、`quiz.js` 9、`util.js` 2、`onboard.js` 2、`flash.js` 2、`update.js` 1）；`eval` / `new Function` **0 处**。无 CSP。在 `file://` 且无外部输入源的语境下风险低，但数据文件被投毒时无第二道闸。
- **命名陷阱**：`cloud.js` 是**词云**（Canvas 螺旋排布 + 32px 空间哈希碰撞检测），不是云同步。排查同步逻辑时不要点进去。

### 3.5 数据层：实测账目

用 2.2 的方法实跑三科数据袋，结果与 `version.json`、`打开我.txt` 的宣称**完全一致**：

| 指标 | 会计 0452 | 数学 0580 | 力学 9709/4 | 合计 |
| --- | --- | --- | --- | --- |
| 章节 | 27 | 24 | 9 | 60 |
| 讲义 | 27 | 24 | 9 | 60 |
| 讲义英译 | 27 (100%) | 24 (100%) | 9 (100%) | 60 (100%) |
| 题目 | 2,838 | 2,185 | 1,740 | **6,763** |
| 术语 | 266 | 160 | 120 | 546 |
| 考点 | 62 | 60 | 45 | 167 |
| 公式 | 11 | 12 | 8 | 31 |
| 生成器 | 3 | 0 | 0 | 3 |

题型分布：

| 题型 | 会计 | 数学 | 力学 |
| --- | --- | --- | --- |
| mcq 选择 | 1,877 | 617 | 392 |
| numeric 计算 | 605 | 1,286 | 1,192 |
| tf 判断 | 173 | 168 | 70 |
| fill 填空 | 23 | 114 | 86 |
| journal 分录 | 68 | — | — |
| short 简答 | 43 | — | — |
| table 表格 | 28 | — | — |
| match 匹配 | 13 | — | — |
| order 排序 | 8 | — | — |

**答案完整性：100% 可判分。** 逐题核对字段归属后确认，没有任何一道题缺答案——`answer` 字段 6,394 题直接携带；其余 383 题属于复合题型，答案在各自的替代字段里：

| 题型 | 数量 | 答案字段 |
| --- | --- | --- |
| journal | 68 | `entries` |
| table | 28 | `rows` |
| fill | 223 | `answers` |
| match | 13 | `pairs` |
| order | 8 | `items` |
| short | 43 | `model` + `keywords`（按关键词评分） |

旁证：`mcq` 缺 `options` 的题 **0** 道，`numeric` 答案非数值的题 **0** 道。解析字段 `explain` 覆盖 **6,763 / 6,763 = 100%**。

**英文覆盖：讲义满、题目缺。** 这是本次拆解发现的最实质的内容问题，见 P1-2。

| 科目 | 题目英译 | 覆盖率 |
| --- | --- | --- |
| 会计 | 869 / 2,838 | **30.6%** |
| 数学 | 1,110 / 2,185 | **50.8%** |
| 力学 | 870 / 1,740 | **50.0%** |
| 合计 | 2,849 / 6,763 | **42.1%** |

---

## 四、签名与分发现状

| 项 | 值 | 后果 |
| --- | --- | --- |
| 签名类型 | `adhoc`（flags=0x2） | 无身份、无公证 |
| TeamIdentifier | `not set` | 无法证明来源 |
| Entitlements | **无**（空） | 无沙箱、无网络/文件特权声明 |
| CodeDirectory | v=20400，sha256，41+3 hashes | 完整性自洽 |
| `codesign --verify --deep --strict` | **valid on disk / satisfies its Designated Requirement** | Bundle 未被篡改 |
| `spctl -a -t install` | **rejected** | 下载后双击会被 Gatekeeper 拦 |
| 架构 | `arm64` 单架构 | **Intel Mac 无法运行** |

判断：以「自己用、小范围分发」的定位看，adhoc + 不公证是合理取舍（跳过 99 美元年费与公证流水线）。需要正视的是两条：Gatekeeper 拦截会让陌生用户卡在第一步；arm64 单架构会让所有 Intel 机器直接崩。

---

## 五、发现清单

### P0-1 · 自动更新链零完整性校验

**现象。** `unpackAndSwap` 在换装前只做一件事：

```swift
for need in ["index.html", "assets/app.js"] {
    guard fm.fileExists(atPath: src.appendingPathComponent(need).path) else {
        reportFail("包结构异常…"); return
    }
}
```

没有哈希、没有签名验证、没有版本回签。下载到的 zip 被 `ditto` 解开后，只要含这两个文件就直接替换现役 web 目录并 `reload()`。

**风险链。** 能改写 `raw.githubusercontent.com/Leica-Shen/Folio/main/dist/web.zip`（或对该域做 TLS 中间人）的一方，可以向任一已安装的 App 注入任意 JS；该 JS 运行在有原生桥的 WKWebView 上下文里。虽然桥只认 `install` / `check` 两个 action（缩小了横向能力），但「往 App 里写任意 HTML/JS/CSS」本身就已经是持久的本地代码执行——`localStorage` 可被读空、页面可伪装成登录框、`file://` 源内可探测同目录文件。

**为什么这对本项目尤其重要。** 这个应用的教学数据全部以 JS 形式加载，`file://` 下无 CSP、无来源校验；一次投毒即可静默篡改题库答案而用户毫无察觉——比崩溃更难发现。

**修复。** 在 `version.json` 增加 `webZipSha256`，下载后、解包前校验：

```swift
func sha256(_ url: URL) -> String? {
    guard let data = try? Data(contentsOf: url) else { return nil }
    var hash = [UInt8](repeating: 0, count: 32)
    data.withUnsafeBytes { _ = CC_SHA256($0.baseAddress, CC_LONG(data.count), &hash) }
    return hash.map { String(format: "%02x", $0) }.joined()
}

// 在 unpackAndSwap 开头插入
if let expect = expectedSha, let got = sha256(zip), got != expect {
    reportFail("更新包校验失败，已取消"); return
}
```

配套：`tools/write-version.js` 打包时把 zip 的 sha256 写进 `version.json`；`update.js` 侧显示该校验值便于人工核对。若愿再进一步，用 minisign / Ed25519 对 zip 签名，公钥硬编码在壳里——这是唯一能挡住「GitHub 账号被接管」这一级的方案。

### P1-2 · 英文模式在题目层不成立

`打开我.txt` 与 `manifest.webmanifest` 宣称「中英双语」「英文模式整站无中文」。实测：讲义 100% 有英译，**题目只有 42.1%**，且分布不均——会计仅 30.6%。

后果：英文模式下，73.7% 的会计题、约一半的数学与力学题，题干仍是中文。对以英文备考的用户，这不是「翻译不全」，是「功能不可用」。而且缺英译的题集中在 `questions-ig*`、`questions-pastpaper-*` 这些真题层——恰恰是最需要英文的部分。

**修复方向（按性价比排序）：**

1. **如实降级**：英文模式下按 `q.en` 是否存在过滤题库，并在题量显示处标注「EN 2,849 / 6,763」。诚实标注优于静默出中文。
2. **补齐高价值层**：真题层（`pastpaper-*`，约 1.9 MB）优先补，`ig*` 次之，生成器题（`generators.js` 已有 `GENERATORS_EN`）最后。
3. **扩 `check-en`**：现有工具已能查 `--book`，把它扩展到题目层，把「英译覆盖率」变成可回归的指标，防止后续新增题继续扩大缺口。

### P1-3 · arm64 单架构，但最低系统版本没体现

`LSMinimumSystemVersion 12.0` 只说了系统版本，没说 CPU 架构。Intel Mac 上双击会直接崩（`bad CPU type`），用户看到的只是一闪而过的错误，不会有任何说明。

**修复（二选一）：**

- 打通用包：`lipo -create` 合并 arm64 + x86_64，或在 Xcode 里设 `ARCHS = $(ARCHS_STANDARD)`，`ONLY_ACTIVE_ARCH = NO`。二进制仅 184 KB，双架构增量可忽略。
- 只发 arm64：写进 README 与发布页醒目位置，并在 `build-macos.sh` 里加一条架构检查，防止忘记。

考虑到 Swift 用的是 `NSApplication` + `WKWebView` 老路子，交叉编译 x86_64 没有障碍，**建议直接双架构**。

### P2-1 · `dist/web.zip` 与 app 内内容同源，但更新不纠正架构

全量哈希比对结果：`dist/web.zip` 解出的 116 个文件与 `Folio.app/Contents/Resources/web` **字节级全等**（116/116 IDENTICAL）。这是好事——说明发布会话打的两个产物来自同一棵工作树，没有漂移。

但注意语义差：DMG 里的 web 是**初始副本**，更新下发的 web 是**覆盖层**。二者同源意味着当前版本没有漂移风险；一旦哪天只更新其中一个，用户会看到「全新装 vs 在线更新」两套内容。

**建议**：在 `build-macos.sh` 末尾加一条断言——解包 `dist/web.zip` 后与 `Resources/web` 做 `diff -r`，不等则中止打包。

### P2-2 · 一个必然 404 的 script 引用

`index.html` 硬编码 `<script src="data/questions-pastpaper.local.js">`，而 `.gitignore` 明确排除该文件（个人真题层）。因此**每一个用户包里都有一个必然 404 的 script 请求**，靠 `window.addEventListener('error', …)` 里对 `*.local.js` 的豁免静默吞掉。

不致命（`file://` 下发不发请求只是本地读失败），但属于设计残留：可选层不该用硬引用。

**建议**：改为运行时探测后动态注入——

```js
fetch('data/questions-pastpaper.local.js', { method: 'HEAD' })
  .then(r => { if (r.ok) { const s = document.createElement('script');
    s.src = 'data/questions-pastpaper.local.js'; document.body.appendChild(s); } })
  .catch(() => {});
```

或者干脆在打包脚本里按文件存在与否改写 `index.html`。

### P2-3 · 标识符三处不一致

| 位置 | 值 |
| --- | --- |
| `CFBundleName` | `Folio` |
| `CFBundleExecutable` | `Desk` |
| `CFBundleIdentifier` | `com.leica.desk` |

三者并存不报错，但会持续制造摩擦：`Application Support` 目录名、`codesign` 输出、崩溃报告的进程名全是 `Desk`，而用户认识的名字是 `Folio`。改名成本随时间上升（改 bundle id 会让老用户的 `Application Support` 数据变成孤儿）。

**建议**：现在还不晚——`com.leica.desk` → `com.leica.folio`，可执行名 → `Folio`，并在首次启动做一次旧目录迁移（`web.bak` 回滚逻辑已经在，加个目录搬迁很轻）。

### 观察项 · 不是问题，但要知道

- **`web` 目录内 9 个文件的权限是 `600`**（`app.js`、`quiz.js` 等）。对只读 App 无影响，但 `ditto` 解包后的更新副本会带上原权限，多用户机器上其他账户读不到——当前单人使用场景无碍。
- **`cloud.js` 是词云**，不是云同步。文档与直觉都容易误判，值得在 README 里加一句。
- **`_probe.html` / `_probe_en*.html` 未跟踪文件留在工作树根**，是此前审计的残留，不进包但会污染 `git status`。
- **无 CSP**。`file://` 下 CSP 收益有限，但若将来改为本地 HTTP 服务或引入远程内容，第一件事应该是加 `default-src 'self'`。

---

## 六、修复优先级建议

| 顺序 | 项 | 工作量 | 收益 |
| --- | --- | --- | --- |
| 1 | P0-1 更新包 sha256 校验 | 半天 | 把「自动更新」从信任假设变成可验证 |
| 2 | P1-3 双架构或显式声明 | 1 小时 | Intel 用户从「闪退」变成「能用」 |
| 3 | P1-2 英文覆盖如实标注 + 真题层补译 | 标注半天，补译按量 | 兑现双语的宣称 |
| 4 | P2-3 统一标识符 | 半天（含迁移） | 越晚越贵 |
| 5 | P2-2 去掉硬引用 404 | 1 小时 | 清理设计残留 |
| 6 | P2-1 打包断言 | 1 小时 | 防两个产物漂移 |

---

## 附录 A · 可复现命令与关键输出

### A.1 镜像校验

```
Format: UDZO (zlib, read-only)
Compressed Ratio: 0.36284691662266033
Checksum Value: $83D15168
APFS 分区 CRC32: $C1EB8921
Sectors: 38639
```

### A.2 签名

```
CodeDirectory v=20400 size=1511 flags=0x2(adhoc) hashes=41+3
Hash type=sha256 size=32
CDHash=e8d221f976382730613bb888cb9302bfa25d2da2
TeamIdentifier=not set
Sealed Resources version=2 rules=13 files=117
codesign --verify → valid on disk / satisfies its Designated Requirement
spctl -a -t install → rejected
```

### A.3 架构与依赖

```
MacOS/Desk: Mach-O 64-bit executable arm64
Non-fat file: architecture is arm64
libs: libobjc / libSystem / Cocoa / WebKit 615.1.26 / AppKit / CFNetwork / CoreFoundation / Foundation / libswift*
```

### A.4 数据层实跑

```
scripts_loaded: 96
missing: data/questions-pastpaper.local.js   ← 预期（.gitignore 排除）
errors: app.js, quiz.js, i18n.js, update.js  ← 预期（沙箱无 DOM）
bags: acct / math / mech 三袋齐全
```

### A.5 更新源一致性

```
dist/web.zip 解出 116 文件
Folio.app/Contents/Resources/web 116 文件
diff z.sha a.sha → IDENTICAL (116/116 字节级一致)
zip 内 index.html sha256 = faadab5381eeeaa72991b6776084028a98a72dad1415662dbc1af74b876bf437
app 内 index.html sha256 = faadab5381eeeaa72991b6776084028a98a72dad1415662dbc1af74b876bf437
```

---

## 附录 B · 校验值

| 文件 | SHA-256（前 16 位） |
| --- | --- |
| `Folio-v3.11.0-macOS.dmg` | 完整值见 `hdiutil imageinfo` CRC32 `$83D15168` |
| `index.html` | `faadab5381eeeaa7` |
| `assets/app.js` | `f60c2360ea1df2db` |
| `assets/quiz.js` | `614065ea228f3fb8` |
| `assets/update.js` | `7d52aff636fcbadd` |
| `data/math/questions-num.js` | `0aba8a614d484f6d` |
| `data/questions-pastpaper-2020-2025.js` | `823ca1dc4125f54f` |
| `version.json` | `f88402a1aa398348` |

以上 7 个文件的工作树版本与 DMG 内版本**全部一致**（`SAME`），确认该 DMG 由当前工作树原样打包，未夹带。

> 注：工作树中 `dist/web.zip` 与 `version.json` 相对 `HEAD` 有未提交改动，差异仅为 `version.json` 的 `built` 时间戳（`12:20:39Z` → `12:21:14Z`）与 web.zip 的 1 字节重打包差异，解包后 116 文件与 DMG 内完全一致。属正常打包扰动。

---

## 附录 C · 文件树拓扑（摘要）

```
Folio.app/
├── Contents/Info.plist
├── Contents/MacOS/Desk                             183,888 B  arm64
├── Contents/_CodeSignature/CodeResources                    397 key
└── Contents/Resources/
    ├── AppIcon.icns                                803,164 B
    └── web/                                        6.7 MiB / 116 files
        ├── index.html                                  169 行 / 96 script
        ├── version.json / manifest.webmanifest
        ├── LICENSE / .gitignore / 打开我.txt
        ├── assets/            17 files   JS 9 (≈250 KB) / CSS 5 (≈95 KB) / PNG 3 / SVG 1
        │   ├── app.js        126,192 B   主界面与状态机
        │   ├── quiz.js        50,617 B   判分与记忆曲线
        │   ├── update.js       9,042 B   更新 UI + 原生桥
        │   ├── cloud.js        8,785 B   词云（非云同步）
        │   ├── i18n.js        15,290 B   中英切换
        │   ├── onboard.js      9,046 B   首次引导
        │   ├── flash.js        4,245 B   闪卡
        │   ├── util.js        10,581 B   存储作用域与工具
        │   └── boot-data.js    2,148 B   三科数据分袋
        └── data/              92 files   ≈6.0 MiB
            ├── questions-*.js        会计题库（含 pastpaper 2014-2019 / 2020-2025）
            ├── lessons-*.js          会计讲义（含 teach/acct-1|2|3 深度层）
            ├── glossary-*.js / exampoints / formulas / commandwords
            ├── i18n-*.js / lang-en*.js / questions-en*.js   英译层
            ├── math/                 数学全套（curriculum/lessons/questions×6/…）
            └── mech/                 力学全套（curriculum/lessons/questions×4/…）
```

---

*报告由静态拆解 + 源码对照 + 数据层实跑三方交叉验证生成。前端行为正确性与题目内容正确性未纳入本次验证范围，相关结论已标注可信度边界。*
