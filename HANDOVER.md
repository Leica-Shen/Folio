# 书桌 · The Desk — 交接日志

> 本文只记录系统的**位置、结构、概念**，不含开发过程。

---

## 一、位置

| 项 | 值 |
|---|---|
| 根目录 | `/Users/Leica_Shen/Documents/deepseek-harness/accounting-studio/` |
| 入口 | `index.html` |
| 运行方式 | 双击 `index.html`，`file://` 直接打开，无需构建、无需服务器、无需联网 |
| 远程仓库 | `github.com/Leica-Shen/accounting-studio`（public，MIT；仓库名沿用旧名，产品已更名） |
| 当前版本 | `2.9.0`（`assets/app.js` 的 `APP_VERSION`） |
| 发布包 | `build/书桌-TheDesk-v2.9.0.dmg`、`build/书桌 The Desk.app` |
| 远端目录约定 | `data/` 放内容，`assets/` 放引擎与样式，`tools/` 放开发脚本 |

---

## 二、结构

### 2.1 文件树

```
accounting-studio/
├── index.html                 # 唯一页面；按序加载 41 个脚本
├── 打开我.txt                  # 给非技术收件人的使用说明
├── README.md / LICENSE
├── preview/                   # 截图（README 用）
├── assets/
│   ├── theme.css              # 设计令牌与基础样式
│   ├── views.css              # 视图组件
│   ├── skin-warm.css          # 皮肤 A：经典卡片（默认）
│   ├── skin-book.css          # 皮肤 B：书页排版（可选，按需加载）
│   ├── util.js                # $/esc/inline/store/toast/icon/download
│   ├── app.js                 # 路由、视图、状态、设置、皮肤
│   ├── quiz.js                # 答题引擎、判分、记忆、出题池
│   ├── cloud.js               # 词云布局（空间哈希）
│   ├── flash.js               # 术语闪卡
│   └── logo.svg               # T 型账标志
├── data/                      # 全部为 window.* 全局赋值，无 import
│   ├── subjects.js            # 学科清单与文案（会计 0452 / 数学 0580）
│   ├── math/                  # 数学学科整包（结构对齐会计）
│   │   ├── curriculum.js      #   6 单元 / 24 章
│   │   ├── lessons.js         #   24 章讲义（133 块）
│   │   ├── glossary.js        #   160 条术语
│   │   ├── exampoints.js      #   60 条考点
│   │   ├── formulas.js        #   12 组 / 59 条公式
│   │   ├── questions-num/alg/geo/sta.js   # 4×175 题
│   │   └── lang-en.js         #   数学的英文内容层
│   ├── curriculum.js          # 7 板块 / 27 章
│   ├── glossary-a/b.js        # 266 条术语
│   ├── lessons-a..d.js        # 27 章讲义（227 个内容块）
│   ├── exampoints.js          # 62 条考点
│   ├── commandwords.js        # 16 个命令词
│   ├── formulas.js            # 11 组 / 51 条公式
│   ├── questions-a..d.js      # 中英题库主体
│   ├── questions-en*.js       # 纯英题库 159 道
│   ├── questions-bi.js        # 内置双语题
│   ├── questions-exam*.js     # P1/P2 结构仿真题
│   ├── questions-x1..x6.js    # 120 道双语新题
│   ├── questions-ig1..3.js    # 114 道按真题考点分布新写的双语题
│   ├── i18n-*.js              # 英文对照覆盖层（按 id 索引）
│   ├── generators*.js         # 无限生成式题目
│   └── questions-pastpaper.local.example.js   # 本地真题层模板
├── desktop/
│   ├── Ledger/main.swift      # macOS 外壳（WKWebView + 检查更新 + 就地升级）
│   └── AppIcon.svg            # 按 macOS 图标栅格画的 1024 母版
└── tools/
    ├── check-i18n.js          # 覆盖率与一致性校验（自动发现题库文件）
    ├── audit-bank.js          # 题库结构体检（id/答案/选项/章号不变量）
    ├── check-en.js            # 英文模式残留中文检查（17 路由，无头 Chrome）
    ├── build-i18n-auto.js     # 从 curriculum 生成章节/板块词典条目
    ├── build-macos.sh         # 编译外壳 → 生成 icns → 打 .app 与 DMG（--install 安装）
    ├── extract-pastpaper.js   # 试卷 HTML → 本地真题层（批量，带官方答案）
    └── import-pastpaper.js    # 纯文本 → 本地真题层（手工）
```

### 2.2 加载顺序（三段式，顺序有意义）

```
1  util.js
2  curriculum → glossary → lessons → exampoints → commandwords → formulas
3  questions-* → i18n-* → generators-*
4  app.js → quiz.js → cloud.js → flash.js
```

- 第 2、3 段之间：`app.js` 在启动时把 `i18n-*` 合并进题目对象（`q.en`）
- `questions-pastpaper.local.js` 排在题目段末尾，文件不存在时仅 404，不影响启动
- 视图覆盖发生在 `app.js` 末尾：`VIEWS.home` / `VIEWS.learn` 按皮肤二选一

### 2.3 模块职责

| 文件 | 负责 | 不负责 |
|---|---|---|
| `util.js` | DOM 选择、转义、存储、提示、图标、下载 | 业务逻辑 |
| `app.js` | 路由、14 个视图、状态、设置、皮肤切换 | 判分 |
| `quiz.js` | 出题池、判分、反馈、记忆曲线、错题快照 | 页面框架 |
| `cloud.js` | 词云布局与绘制 | 数据 |
| `flash.js` | 术语闪卡与盒子调度 | 题目 |

### 2.4 数据模型

**题目**（九种 `type`：`mcq / tf / numeric / fill / journal / table / match / order / short`）

```js
{
  id, ch, type, paper, level, lang, prefix, tol,
  stem, options[], answer,
  entries[{a,s,v}], accounts[], rows[{type,cells:[{t}|{n}|{in}]}],
  pairs[[]], items[], answers[[]],
  explain,
  en: { stem, options[], explain },        // 中英对照（覆盖层合并而来）
  source: { kind:'style'|'real', paper, ref }
}
```

**术语**：`{ id, en, zh, enDef, zhDef, ch, cat, w, eg, exam, rel }`

**章节**：`{ no, zh, en, minutes, hook, blocks[] }`；块类型 `prose / callout / steps / worked / table / ledger / equation / terms / checkpoint`

**i18n 覆盖层**：`window.EN_TRANSLATIONS[id] = { stem, options[], explain }`，与题库分离，可增量回填

### 2.5 运行时状态

全部在 `localStorage`，前缀 **`desk.v1.<学科>.`**（会计与数学的进度互不干扰；旧版 `acctstudio.v1.*` 在会计首次启动时自动迁移）：

| key | 内容 |
|---|---|
| `state` | `{ read, stars, cards, wrong, quiz, check, streak, daily, seen, qmem }` |
| `accent` / `skin` / `langMode` | 墨绿等 5 色 / warm·book / bi·zh |
| `brandName` / `brandSub` | 可在设置中改 |
| `welcomed` | 首启引导只出现一次 |

### 2.6 视图与路由

哈希路由 `#/view/param`，14 个视图：
`home, learn, lesson, glossary, cloud, export, practice, wrong, methods, reference, exams, review, progress`

`home` 与 `learn` 有两套实现：卡片版（默认）与书页版（`skin=book` 时接管）。

---

## 三、概念

**0. 一张书桌，多门功课**
学科是**整包**：每门课自带 curriculum / lessons / glossary / exampoints / formulas / questions。`index.html` 里每门课的脚本段跑完，`assets/boot-data.js` 就把全局收进 `window.__BAGS.<学科>` 并清空；最后只把当前学科那一袋放回全局，`app.js` 再照常读取。因此几十个数据文件一行都不用改成模块，代价是**加载顺序变成有意义的**，中间不能插异步。换学科 = 记住选择 + 整页重载。

**1. 静态优先**
不用框架、不打包、不联网。所有数据以 `<script>` 注入全局，双击即用；副作用是必须遵守加载顺序。

**2. 皮肤是覆盖层，不是分支**
`skin-warm.css` 与 `skin-book.css` 都只覆盖令牌与组件，不改信息架构。删掉一个 `<link>` 就回到基础样式。

**3. 题目与译文分离**
`questions-*` 只存中文与结构，`i18n-*` 只存英文文本，运行时按 id 合并。改译文不动原题，便于分批校订。

**4. 两极题库**
中英题（355）走「中英对照」显示；纯英题（159）走全英模式。两边不混池，因为对应两种应考场景。

**5. 出题池的四道闸**
冷却（6 小时内不重复）→ 选项打乱（消除答案位置规律）→ 交错抽样（跨章混合）→ 错题回流（到期错题按 1/4 插入）。

**6. 记忆是两个独立系统**
术语走 `flash.js` 五盒（1/2/4/8 天）；题目走 `qmem` 五盒（4h/1d/3d/7d/21d）。答错回第 1 盒，生成题不入记忆（id 每次不同）。

**7. 掌握度要挣**
四级：在读 → 已读 → 熟练（≥3 题、≥70%）→ 掌握（≥5 题、≥80%、且自检 ≥2 项）。读完不等于学会。

**8. 判分宽容但不含糊**
数字相对误差约 0.2%（>1000 时至少 ±1）；文本允许 ≥5 字符的编辑距离 ≤1；分录忽略标点与行序；表格单元格同数字规则。

**9. 真题边界**
官方原题不入公开仓库。`data/questions-pastpaper.local.js` 被 `.gitignore` 排除，由 `tools/import-pastpaper.js` 从本地文本生成，界面标「真题」，其余标「仿真」。

**10. 可校验**
两个脚本，每次动题库都跑：
`tools/check-i18n.js` 查 id 命中、选项数量、覆盖率；`tools/audit-bank.js` 查结构不变量（id 重复、mcq 答案下标越界、选项重复、章号越界、题型字段缺失），加 `--local` 连本地真题层一起查，`--strict` 有错即非零退出。

**11. 真题靠提取，不靠手抄**
`tools/extract-pastpaper.js` 读已保存的试卷页面：逐题取题干与 A–D 选项，从「Mark scheme: X」取官方答案，从「More questions on …」取官方知识点标签，按标签落到 27 章之一，按归一化题干去重（同一题在 11/12/13 三卷重复出现只留一条），自动丢弃「勾选矩阵」「多列金额表」等文本化后无法作答的题。产物仍是那个被 `.gitignore` 排除的本地层，来源标记 `kind: 'real'`，界面显示「真题 · 0452/11/M/J/23 Q17」。

**13. 两种语言，两种呈现**
`zh` 模式是**中英对照**：中文是本体，英文作为影子挂在下面（`.bi-en`），降字号与对比度；`en` 模式是**纯英文**：数据换成英文副本、题库强制走英文池，任何查不到译文的中文都会被 `tools/check-en.js` 抓出来（当前 17 个路由 0 条）。

**13.4 双语是内容层的事，不是主题层的事**
英文模式的数据来自两个地方：题目自己的 `en` 字段（或 `i18n-*` 覆盖层），以及内容层的 `LESSONS_EN` / `I18N_EN`（章节引子、讲义块、公式、考点、术语例句）。中文模式反过来，把这些英文当作「影子」挂在中文下面（`.bi-en` / `.bi-inline`）。`tools/check-bilingual.js` 逐类点检：讲义章数、讲义块对齐、术语定义、术语例句与提示、考点、公式条目、章节引子——两科当前全部 100%。

**13.5 纯英题库是派生的，不是手写的**
`tools/build-en-bank.js` 把带 `en` 字段的双语题抽出来，换成英文题干/选项/解析，id 加 `-en`，另存一座纯英池（数学 666、会计 359）。双语题一改，重跑一次即可，不会出现两套答案不一致。

**13.5 动效只动三样东西**
`assets/ux.css` 里所有过渡只碰 `transform / opacity / filter`，绝不触发重排；时长分 120 / 200 / 320ms 三档，缓动统一 `cubic-bezier(.2,.8,.2,1)`。系统开「减弱动态效果」时整层关闭。答题反馈用两种语言表达：对 = 绿色脉冲 + 勾号弹入，错 = 横向轻抖两下（幅度 5px，不刺眼）。

**13.6 首启先选课**
`assets/onboard.js` 的第一屏不是说明而是**两张大卡片**：章数、题量、课程代码一眼可见，选中打勾、悬停上浮；选完进三屏教程，末页才「开始学习」。选另一门会带着 `?sub=` 重载——因为数据是整包载入的，重载最不容易出错。

**14. 更新只查一次，失败不打扰**
`assets/update.js` 在打开 15 秒后查一次 GitHub：先 `/releases/latest`，仓库只打 tag 没发 Release 时回退 `/tags`。桌面壳同一套逻辑，`--install` 之后的 App 能就地下载 zipball、解包进 `~/Library/Application Support/Leica/Ledger/web` 并重载。

**15. 外壳是零依赖的**
`tools/build-macos.sh` 只用系统自带工具：`swiftc` 编译 WKWebView 外壳、`iconutil` 出 icns（母版按 macOS 图标栅格：824/1024 画面 + 185 圆角）、`hdiutil` 打 DMG。不装 Electron，不引第三方运行时。

**12. 出题池的索引**
题库过千道后，出题池不再每次全表 `find`：`quiz.js` 按题目数组缓存一个 id→题目 的 `Map`，并把「已选题」比对从 `indexOf` 换成 `Set`。题库换数组时缓存自动失效。
