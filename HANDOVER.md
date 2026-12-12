# Folio — 交接日志

> 只记录**位置、结构、概念、边界**。不含开发过程，不写心得。
> 接手这一份，就能在不问人的情况下改内容、加学科、出包、发布。

---

## 一、位置

| 项 | 值 |
|---|---|
| 根目录 | `/Users/Leica_Shen/Documents/deepseek-harness/Website Project/accounting-studio/` |
| 入口 | `index.html` |
| 运行方式 | 双击 `index.html`，`file://` 直接打开；无需构建、无需服务器、无需联网 |
| 远程仓库 | `github.com/Leica-Shen/Folio`（public，MIT；旧名 accounting-studio，GitHub 侧已改名，旧链自动跳转） |
| 当前版本 | `3.12.0`（`assets/app.js` 的 `APP_VERSION`，`tools/write-version.js` 写入 `version.json`） |
| 发布包（macOS） | `build/Folio-v<版本>-macOS.dmg`、`build/Folio.app`；Windows 为 `build/Folio-v<版本>-Windows.zip` |
| 已安装 | `~/Applications/Folio.app`（启动台与程序坞可见） |
| 目录约定 | `data/` 放内容，`assets/` 放引擎与样式，`tools/` 放开发脚本，`desktop/` 放 macOS 外壳 |

**三种打开方式**

1. **网页**：双击 `index.html`。
2. **App**：`open "build/Folio.app"`。
3. **安装**：打开 DMG，把 App 拖进 Applications；或 `bash tools/build-macos.sh --install`（会顺带 lsregister 注册、写程序坞）。

---

## 二、结构

### 2.1 文件树

```
accounting-studio/
├── index.html                 # 唯一页面；数据 script 按序加载（顺序有意义）
├── version.json               # 版本清单，外壳与更新检查都读它
├── 打开我.txt                  # 给非技术收件人的使用说明
├── README.md / HANDOVER.md / LICENSE
├── preview/                   # 截图
├── assets/
│   ├── skin-retro.css / skin-memphis.css / skin-ascii.css  # 三套新皮肤
│   ├── motion.css / motion.js  # 交互反馈与动效层
│   ├── theme.css              # 设计令牌与基础样式
│   ├── views.css              # 视图组件
│   ├── ux.css                 # 动效与交互反馈层（只动 transform/opacity/filter）
│   ├── skin-warm.css          # 皮肤 A：经典卡片（默认）
│   ├── skin-book.css          # 皮肤 B：书页排版（可选，按需加载）
│   ├── util.js                # $/esc/inline/store/toast/icon/download
│   ├── boot-data.js           # 多学科数据分袋：__capture / __clear / __applySubject
│   ├── app.js                 # 路由、14 个视图、状态、设置、皮肤、中英对照渲染
│   ├── quiz.js                # 出题池、判分、反馈、记忆曲线、错题快照
│   ├── i18n.js                # 语言切换：数据层换副本 + 文字层跑词典
│   ├── onboard.js             # 首启：选学科 + 三屏教程
│   ├── update.js              # 版本检测（Release 优先，回退 /tags）
│   ├── cloud.js / flash.js    # 词云 / 术语闪卡
│   └── logo.svg               # 摊开的书（网页与 README 用）
├── data/                      # 会计整包 + 三科共用；全部为 window.* 全局赋值，无 import
│   ├── subjects.js            # 学科清单、文案、统计（会计 0452 / 数学 0580 / 力学 9709/4）
│   ├── curriculum.js          # 会计：7 板块 / 27 章
│   ├── glossary-a|b.js        # 会计：266 条术语
│   ├── lessons-a..d.js        # 会计：27 章讲义 / 227 块
│   ├── exampoints.js          # 会计：62 条考点
│   ├── commandwords.js        # 16 个指令词（三科共用，示例偏会计）
│   ├── formulas.js            # 会计：11 组 / 51 条公式
│   ├── questions-*.js         # 会计题库（含 2014–2026 真题、ig/x 系列、纯英派生）
│   ├── lessons-extra-acct.js  # 教学补充块（37 块，gen-extra-acct.py 生成）
│   ├── lessons-deep-math.js   # 数学章末自测（24 块，gen-deep-math.py 生成）
│   ├── lessons-deep-mech.js   # 力学深度块（54 块，gen-depth-mech.py 生成）
│   ├── teach/acct-1..3.js     # 教学层：每章误区诊断 + 自我解释
│   ├── i18n-*.js              # 会计英文覆盖层（按题目 id 索引）
│   ├── lang-en.js / -b.js     # 会计英文内容层（板块、章节、公式、指令词、考点、术语）
│   ├── lessons-en-a|b|c.js    # 会计英文讲义（1–2 / 3–15 / 16–27）
│   ├── generators*.js         # 生成式题目（会计）
│   ├── math/                  # 数学整包（与会计同构）
│   │   ├── curriculum.js      #   6 单元 / 24 章（含四卷考试格式）
│   │   ├── lessons.js         #   24 章 / 133 块；lessons-en.js 为英文版
│   │   ├── glossary.js        #   160 条术语
│   │   ├── exampoints.js      #   60 条考点；lang-en-b.js 为英文
│   │   ├── formulas.js        #   12 组 / 59 条
│   │   ├── questions-num|alg|geo|sta|ext|ext2.js   # 1,110 道双语
│   │   └── questions-en.js    #   1,075 道纯英（自动生成）
│   └── mech/                  # 力学整包（同构）
│       ├── curriculum.js      #   3 单元 / 9 章
│       ├── lessons.js         #   9 章 / 56 块；lessons-en.js 为英文版
│       ├── glossary.js / exampoints.js / formulas.js  # 120 术语 / 45 考点 / 45 公式
│       ├── questions-1..4.js  #   870 道双语
│       └── questions-en.js    #   870 道纯英（自动生成）
├── desktop/
│   ├── Ledger/main.swift      # macOS 外壳（WKWebView + 检查更新 + 就地升级）
│   └── AppIcon.svg            # 按 macOS 图标栅格画的 1024 母版
└── tools/                     # 16 个脚本，全部零依赖
    ├── audit-bank.js          # 结构体检（默认会计；--math / --mech 查另两科）
    ├── audit-questions.js     # 单文件题库体检（并行出题时各自自检）
    ├── check-i18n.js          # 英文对照命中与选项数
    ├── check-bilingual.js     # 七类内容英文覆盖率（教学口径的验收）
    ├── check-en.js            # 英文模式残留中文（无头 Chrome；--math / --mech / --book）
    ├── check-teach.js          # 60 章教学七要素 + 教学层 + 英文逐块对齐
    ├── build-en-bank.js       # 双语题 → 纯英题库（派生）
    ├── build-i18n-auto.js     # 从 curriculum 生成章节/板块词典条目
    ├── build-macos.sh         # 编译外壳 → icns → .app 与 DMG（--install 安装）
    ├── extract-pastpaper.js   # 试卷 HTML → 本地真题层（带官方答案）
    ├── import-pastpaper.js    # 纯文本 → 本地真题层（手工）
    ├── write-version.js       # CHANGELOG + APP_VERSION → version.json
    ├── gen-extra-acct.py      # 一次性内容生成器（补充块）
    └── rename-app.sh / rename-repo.sh / build-windows.sh
```

### 2.2 加载顺序（四段，中间不能插异步）

```
1  util.js → subjects.js → boot-data.js
2  会计整包（curriculum … questions … i18n … lang-en … lessons-en）
   → __capture('acct') → __clear()
3  数学整包（math/curriculum … questions … lang-en … lessons-en）
   → __capture('math') → __clear()
4  力学整包（mech/…，同上）→ __capture('mech') → __clear()
5  __applySubject()  ← 只把当前学科那一袋放回全局
   → i18n-auto.js → i18n-ui.js（与学科无关的词典）
   → app.js → quiz.js → cloud.js → flash.js → i18n.js → onboard.js → update.js
```

- `subjects.js` 先定 `window.currentSubject`（`?sub=` → localStorage → 默认会计）
- `boot-data.js` 在每门课的脚本段跑完后把全局收进 `window.__BAGS.<学科>`
- `questions-pastpaper.local.js` 排在会计题目段末尾；不存在时只是 404，不阻塞
- 视图覆盖在 `app.js` 末尾：`VIEWS.home` / `VIEWS.learn` 按皮肤二选一

### 2.3 模块职责

| 文件 | 负责 | 不负责 |
|---|---|---|
| `util.js` | DOM、转义、存储（按学科分前缀）、提示、图标、下载 | 业务逻辑 |
| `boot-data.js` | 多学科数据的分袋与还原 | 内容 |
| `app.js` | 路由、13 个视图、状态、设置、皮肤、中英对照渲染 | 判分 |
| `quiz.js` | 出题池、判分、反馈、记忆曲线、错题快照 | 页面框架 |
| `i18n.js` | 语言切换（数据层 + 文字层）、原文还原 | 内容翻译 |
| `onboard.js` | 首启选学科与教程 | 教学逻辑 |
| `update.js` | 版本检测与提示 | 安装（安装在外壳里） |
| `cloud.js` / `flash.js` | 词云布局 / 闪卡调度 | 题目 |

### 2.4 数据契约

**题目**（九种 `type`：`mcq / tf / numeric / fill / journal / table / match / order / short`）

```js
{
  id, ch, type, paper, level, lang, prefix, tol,
  stem, options[], answer,                 // mcq
  answers[[]],                             // fill（每组是可接受答案）
  entries[{a,s,v}], accounts[],            // journal
  rows[...], pairs[[]], items[],           // table / match / order
  explain,
  en: { stem, options[], explain, answers },   // 双语题的英文对照
  source: { kind: 'real'|'style', paper, ref }
}
```

**术语**：`{ id, en, zh, enDef, zhDef, ch, cat, w, eg, exam, rel }`（`cat` 取值见 `data/math/lang-en.js` 的 `cats`、会计为九类中文类名）

**章节**：`{ no, sec, zh, en, minutes, hook, objectives[], blocks[] }`；块类型 `prose / callout / steps / worked / table / ledger / equation / terms / checkpoint`

**讲义英文层**：`window.LESSONS_EN[章号] = { lead, summary[], blocks[] }`，**块数、块类型、顺序必须与中文逐块一致**（代码按索引配对）

**内容英文层**：`window.I18N_EN = { sections, chapters, formulas, cw, cwEg, cats, eps, eg, exam }`

**题目英文覆盖层**：`window.EN_TRANSLATIONS[id] = { stem, options[], explain }`

### 2.5 运行时状态

全部在 `localStorage`，前缀 **`desk.v1.<学科>.`**（会计与数学互不干扰；旧版 `acctstudio.v1.*` 在会计首次启动时自动迁移）：

| key | 内容 |
|---|---|
| `state` | `{ read, stars, cards, wrong, quiz, check, streak, daily, seen, qmem }` |
| `lang` | `zh` / `en`（按学科分别记住） |
| `accent` / `skin` / `langMode` | 5 色 / warm·book / bi·zh |
| `brandName` / `brandSub` | 设置里可改 |
| `onboarded` | 首启教程是否已看过（设置里可重看） |

另有一个跨学科键：`desk.subject`（当前学科 id）。

### 2.6 视图与路由

哈希路由 `#/view/param`，13 个视图：
`home, learn, lesson, glossary, cloud, export, practice, wrong, methods, reference, exams, review, progress`

`home` 与 `learn` 各两套实现：卡片版（默认）与书页版（`skin=book` 时接管）。

---

## 三、概念

**1. 一张Folio，多门功课**
学科是**整包**：每门课自带 curriculum / lessons / glossary / exampoints / formulas / questions。`index.html` 里每门课的脚本段跑完，`boot-data.js` 就把全局收进 `window.__BAGS.<学科>` 并清空；最后只放回当前学科那一袋。几十个数据文件因此一行都不用改成模块，代价是**加载顺序变成有意义的**。换学科 = 记住选择 + 整页重载（`?sub=`）。

**2. 静态优先**
不用框架、不打包、不联网。数据以 `<script>` 注入全局，双击即用。

**3. 皮肤是覆盖层，不是分支**
`skin-warm.css` 与 `skin-book.css` 只覆盖令牌与组件，不改信息架构；删掉一个 `<link>` 就回到基础样式。

**4. 两种语言，两种呈现**
`zh` 模式是**中英对照**：中文是本体，英文作影子挂在下面（`.bi-en` 块级、`.bi-inline` 行内），降字号与对比度；`en` 模式是**纯英文**：内容换成英文副本、题库强制走英文池。教学口径是「中文模式下每处都要有对应英文」，验收靠 `tools/check-bilingual.js`（七类内容逐类点检），兜底靠 `tools/check-en.js`（英文模式 0 中文残留）。

**5. 双语是内容层的事，不是主题层的事**
英文来自三处：题目 `en` 字段、`i18n-*` 覆盖层、内容层（`LESSONS_EN` / `I18N_EN`）。翻译与题目分离，改译文不动原题。

**6. 纯英题库是派生的**
`tools/build-en-bank.js` 把带 `en` 的双语题抽出来换成纯英题，id 加 `-en`，另存一池（会计 693、数学 1,075、力学 870）。**双语题一改，必须重跑一次**，否则两池会不一致。

**7. 出题池的四道闸**
冷却（6 小时内不重复）→ 选项打乱（消除答案位置规律）→ 交错抽样（跨章混合）→ 错题回流（到期错题按 1/4 插入）。题库过千后，id 查找走缓存 `Map`、已选题比对走 `Set`。

**8. 记忆是两个独立系统**
术语走 `flash.js` 五盒（1/2/4/8 天）；题目走 `qmem` 五盒（4h/1d/3d/7d/21d）。答错回第 1 盒；生成题不入记忆（id 每次不同）。

**9. 掌握度要挣**
四级：在读 → 已读 → 熟练（≥3 题、≥70%）→ 掌握（≥5 题、≥80%、且自检 ≥2 项）。

**10. 判分宽容但不含糊**
数字相对误差约 0.2%（>1000 时至少 ±1）；文本允许 ≥5 字符的编辑距离 ≤1；分录忽略标点与行序；表格单元格同数字规则。

**11. 真题已开放**
官方原题（如 0452/11/M/J/26）带 `source.kind: 'real'` 并注明卷次题号，界面显示「真题 · 0452/11/M/J/26 Q8」；其余标「仿真」。**按馆主决定，历年真题层已随仓库分发**（2026 卷 30 道、2014–2019 层 230 道、2020–2025 层 887 道，合计 1147 道），`tools/extract-pastpaper*.js` 的默认输出也指向这几个公开文件。练习页可按「题目来源」只看真题。

**12. 可校验**
动题库前后按需跑：`audit-bank.js`（全库不变量）、`audit-questions.js`（单文件，供并行出题自检）、`check-i18n.js`（对照命中）、`check-bilingual.js`（英文覆盖）、`check-en.js`（英文模式残留）。

**13. 动效只动三样东西**
`assets/ux.css` 里所有过渡只碰 `transform / opacity / filter`，不触发重排；时长 120/200/320ms 三档，缓动统一 `cubic-bezier(.2,.8,.2,1)`；系统开「减弱动态效果」时整层关闭。

**14. 首启先选课**
`assets/onboard.js` 第一屏是两张大卡片（章数、题量、课程代码可见），选完进三屏教程；键盘 ← → Enter Esc 可用；选另一门会带 `?sub=` 重载。

**15. 更新只查一次，失败不打扰，且说清改了什么**
`assets/update.js` 打开 15 秒后查一次 GitHub，三级回退：`/releases/latest` → `/tags` → 仓库根 `version.json`（raw，不限流，`file://` 也能取到）。查到新版本时，横幅里列出 `version.json` 的 `notes`（最多三条，可点「查看全部」）；桌面壳的对话框同样列出。`notes` 由 `tools/write-version.js` 从 `CHANGELOG.md` 的对应小节生成，所以**发版前先写 CHANGELOG**，用户才知道这次更新值不值得装。

**15.6 桌面版会自己弹更新**
外壳启动 4 秒后调 `autoCheck()`：有新版直接弹对话框（含三条更新摘要），无新版与失败都安静。同一次运行里同一个 tag 只弹一次（`offeredTag`），避免与手动检查重复。

**15.7 Windows 版不编译 exe**
整站是纯静态的，所以 Windows 版 = 网页整包 + 一个 `START-DESK.vbs` 启动器：它按顺序找 Edge → Chrome，用 `--app` 模式开成无地址栏的独立窗口，并给一个专用 `profile\` 目录存学习记录。不写注册表、不装运行时，删文件夹即卸载。想要真 `.exe` 时用 `windows/electron/`（Electron 外壳，与 macOS 壳同一套 `version.json` 更新逻辑，启动 4 秒自动查）。

**16. 外壳零依赖**
`tools/build-macos.sh` 只用系统工具：`swiftc` 编译 WKWebView 外壳、`iconutil` 出 icns（母版按 macOS 图标栅格：824/1024 画面 + 185 圆角）、`hdiutil` 打 DMG。不装 Electron，不引第三方运行时。

---

## 四、内容清单（v3.11.0 实测）

| 项 | 会计 0452 | 数学 0580 | 力学 9709/4 |
|---|---|---|---|
| 板块 / 单元 | 7 | 6 | 3 |
| 章 | 27 | 24 | 9 |
| 讲义块 | 227 + 补充 37 = 264 | 133 + 20 + 自测 24 = 177 | 56 + 11 + 深度 54 = 121 |
| 英文讲义 | 逐块对齐 | 逐块对齐 | 逐块对齐 |
| 教学层 | 27 章（teach/acct-1..3） | 24 章（teach/math-1..2） | 9 章（teach/mech） |
| 术语 | 266 | 160 | 120 |
| 考点 | 62 | 60 | 45 |
| 公式 | 11 组 / 51 条 | 12 组 / 59 条 | 8 组 / 45 条 |
| 指令词 | 16（三科共用） | 16 | 16 |
| 双语题 | 869 | 1,110 | 870 |
| 纯英题 | 1,969（含手写英文库） | 1,075（派生） | 870（派生） |
| **题库合计** | **2,838** | **2,185** | **1,740** |
| 其中真题 | 1,177 条记录（1,147 道，2026 卷另有 30 条英译副本） | — | — |
| 生成式题目 | 计算 / 分录 / 填表 | 暂缺 | 暂缺 |

---

## 五、常用命令

```bash
# 校验
node tools/audit-bank.js                    # 会计结构（--local 连本地真题层；--math / --mech 查另两科）
node tools/audit-questions.js data/x.js     # 单文件（并行出题自检）
node tools/check-bilingual.js               # 英文覆盖率（math / mech 各跑一次）
node tools/check-en.js                      # 英文模式残留（--math / --mech；--book 查书页皮肤）
node tools/check-i18n.js                    # 对照命中与选项数
node tools/check-teach.js                   # 60 章教学七要素 + 英文逐块对齐（可带 acct|math|mech）

# 生成
node tools/build-en-bank.js acct|math|mech  # 重算纯英题库
node tools/build-i18n-auto.js               # 重算章节/板块词典

# 出包
bash tools/build-macos.sh                   # → build/*.app + build/*.dmg
bash tools/build-macos.sh --install         # 再装进 ~/Applications 并写程序坞
```

---

## 六、改内容的最短路径

**加一道题**：在对应 `questions-*.js` 里追加一条，字段照同类型的现有题写；双语题务必带 `en`。加完跑 `audit-questions.js`，再跑 `build-en-bank.js` 刷新纯英池。

**加一条术语**：会计进 `glossary-a|b.js`，数学进 `math/glossary.js`；英文例句与考试提示进对应 `lang-en*.js` 的 `eg` / `exam`。

**加一节课**：中文进 `lessons-*.js`（书页版块类型见 2.4）；英文进 `lessons-en-*.js`，**块数、块类型、顺序必须一致**，否则中文模式的英文影子会错位。

**加一章**：`curriculum.js` 加章节对象并挂进某个 `sections[].chapters`，同步补讲义、术语、考点与题目；章节名会自动进 `i18n-auto.js`（跑一次 `build-i18n-auto.js`）。

**加一个学科**：在 `subjects.js` 补一条 meta（含 `stats` 与文案），在 `index.html` 复制一段「脚本段 + `__capture('新id')` + `__clear()`」，准备好该学科的整包数据，最后 `SUBJECT_ORDER` 加进去。

---

## 七、已知边界

1. **2026 真题没有官方评分标准**：`questions-pastpaper-2026.js` 里 24 道题的答案系推导，解析写了推理链；拿到官方 Mark Scheme 后应以官方为准。
2. **真题收录是取舍后的**：三卷 105 题去重得 57 道，其中因表格塌陷/多列排版无法脱离原版式复原的约 30 道未收。
3. **英文内容未做母语审校**：覆盖率与语法、块对齐都过了，但像「术语英文例句」这类由模型撰写的内容，建议抽检后再对外。
4. **纯英池是派生产物**：改动双语题后若忘记跑 `build-en-bank.js acct|math|mech`，英文模式会缺那道题（不会出错，只是少题）。
5. **数学与力学暂无生成式题目**：只有会计有计算/分录/填表生成器；另两科目前是静态题。
6. **App 只在本机自签**：`codesign -s -` 临时签名，对外分发需要正式证书；首次打开若被 Gatekeeper 拦，右键 → 打开。
7. **学科切换靠整页重载**：换来的是数据整包隔离、不串进度；代价是切换瞬间会闪一下白。
