/* ============================================================
   teach/acct-3.js — 0452/0985/7707 会计 · 第 19–27 章「教学层」数据
   ------------------------------------------------------------
   结构对齐 docs/TEACHING.md 第 4、5 条：
     mis  = misconception 四段式（学生会这样想 / 为什么会这么想 /
            在哪儿失效（带数字反例）/ 正确的图景 + 自检动作）
     self = selfexplain，只问一个「为什么」，答案讲机制不复述步骤
   en 与 zh 一一对应，术语用剑桥卷面写法：
     manufacturing account / prime cost / work in progress /
     incomplete records / statement of affairs / ratio analysis /
     return on capital employed / limited company accounts / social accounting
   每章 mis 取的角度与 lessons 里既有 trap 不同，互不重复。
   ============================================================ */
window.TEACH = window.TEACH || {};
window.TEACH.acct = window.TEACH.acct || {};
Object.assign(window.TEACH.acct, {

/* ==================== 第 19 章 · 制造账户 ==================== */
19: {
  mis: {
    title: '制造账户就是把「买原料的钱」加起来',
    think: '「制造账户嘛，把这一年买材料的发票加一加，就是产品的成本，顶多再加工人工资。」',
    why: '这个直觉来自贸易企业：在那里，采购成本确实就等于商品成本，进货单金额直接进交易账户。制造企业里原料发票也确实是最大最显眼的一笔支出，账簿上又单独有一个采购账户，于是「采购 = 成本」被顺手搬了过来。',
    breaks: '某厂期初原料存货 8,000，本年采购 52,000，期末原料存货 11,000，实际耗用原料是 8,000 + 52,000 − 11,000 = 49,000。若直接写 52,000，成本高估 3,000，利润低估 3,000。加上直接人工 30,000、直接费用 4,000，prime cost = 83,000；再加工厂间接费用 12,000，加期初在产品（work in progress）5,000、减期末在产品 6,500，生产成本 = 83,000 + 12,000 + 5,000 − 6,500 = 93,500。少减期末在产品那 6,500，本年成本虚增 6,500，而这批货明年卖出去时利润就会虚增——错账会跨年搬家。',
    fix: '一句话：**制造账户算的是「本年完工产品的成本」，不是「本年花掉的钱」**。自检动作：写完 prime cost 之后，回头数三处调节——原料存货的期初期末、在产品的期初期末；每一处都必须出现两次（加期初、减期末），少一次就是漏了。'
  },
  self: {
    ask: '老师会问：prime cost 里为什么没有工厂租金，可制造账户的合计里又必须把它加进去？',
    answer: 'prime cost 只装「能在具体产品上点名」的成本：直接材料、直接人工、直接费用——它们随产量成比例地长，也随产品走。工厂租金、机器折旧、车间管理工资不能指到某一件产品上，只能按期间摊，所以它在制造账户的下半部作为 factory overhead 加进去。但两者最终都要进生产成本，因为会计要回答的是「这批完工产品一共花了多少」——漏掉间接费用，存货被低估，下一年这批货卖掉时利润被高估。判别法只有一句：这笔支出我能不能指着一件产品说「这是它的」。'
  },
  en: {
    mis: {
      title: 'A manufacturing account is just the year\'s purchases of materials added up',
      think: 'The manufacturing account is the pile of raw material invoices for the year, plus maybe the wages bill — that must be what the product cost.',
      why: 'The intuition comes from trading businesses, where the cost of purchases really is the cost of the goods sold and the invoice total goes straight into the trading account. In a factory the materials invoices are also the biggest and most visible payment, and the purchases account sits on its own in the ledger, so "purchases equals cost" gets carried over unexamined.',
      breaks: 'A factory holds opening raw materials of 8,000, buys 52,000 during the year and holds 11,000 at the end, so materials consumed are 8,000 + 52,000 − 11,000 = 49,000. Writing 52,000 overstates cost by 3,000 and understates profit by 3,000. Adding direct labour 30,000 and direct expenses 4,000 gives a prime cost of 83,000; adding factory overheads 12,000 and opening work in progress 5,000, less closing work in progress 6,500, gives a cost of production of 83,000 + 12,000 + 5,000 − 6,500 = 93,500. Omitting the 6,500 of closing work in progress overstates this year\'s cost by 6,500 and will overstate next year\'s profit when those units are sold — the error simply moves to another year.',
      fix: 'One line: **the manufacturing account finds the cost of the goods completed this year, not the money spent this year**. Self-check: after writing the prime cost, count the three adjustments — opening and closing raw materials, opening and closing work in progress; each must appear twice (added at the start, deducted at the end), and a single appearance means one has been missed.'
    },
    self: {
      ask: 'A teacher will ask: why is factory rent excluded from prime cost, yet it must still be added in the manufacturing account?',
      answer: 'Prime cost contains only the costs you can point to on a particular unit: direct materials, direct labour and direct expenses. They rise with output and they travel with the product. Factory rent, depreciation of machinery and supervisors\' salaries cannot be attached to any one unit, so they are spread over the period and added lower down as factory overheads. Both must end up in the cost of production, because the question the account answers is what the completed units cost altogether: leave the overheads out and inventory is understated, and profit is overstated next year when those units are sold. The test is one sentence — can I point at a unit and say "this cost belongs to it"?'
    }
  }
},

/* ==================== 第 20 章 · 不完整记录 ==================== */
20: {
  mis: {
    title: '抽屉里的钱多了，就是今年赚了',
    think: '「店里没记几笔账，那我就数钱：年初抽屉 3,000，年末 9,000，今年赚了 6,000，多简单。」',
    why: '对小摊子这句话常常凑巧成立：现金收付就是全部交易，收到的减付出的就是赚的；而且现金确实是最容易观察、最不会骗人的那个数。零售业一手交钱一手交货的习惯，又让「钱 = 生意」显得天经地义。',
    breaks: '年末现金比年初多 6,000，可这一年：欠供应商的货款从 4,000 涨到 13,000（多欠 9,000，货已入库没付钱），存货只多了 1,000，客户欠款多了 1,000，老板自己从抽屉拿走 2,000 当生活费。净资产变化 =（6,000 + 1,000 + 1,000）− 9,000 = −1,000；利润 = 净资产变化 + 提用 = −1,000 + 2,000 = 1,000。现金多了 6,000，实际只赚 1,000——多出来的 5,000 是赊购撑出来的假象。',
    fix: '一句话：**利润是净资产的变化（加回提用），不是现金的变化**。自检动作：算完利润，回头查三处有没有动——存货、应收、应付；只要有一处动了，本年的现金流就不等于本年利润，两个数都写下来互相校验。'
  },
  self: {
    ask: '老师会问：用 statement of affairs 倒推利润时，为什么非要把「提用」加回去？',
    answer: '因为提用是所有者拿走自己的钱，不是经营发生的费用。期末资本比期初少，可能是生意做亏了，也可能是老板多拿了钱——不把提用加回，这两种原因就混在同一个数字里，谁也说不清。机制是会计恒等式的一次变形：资产 − 负债 = 资本，而资本只可能因三件事改变——利润、提用、追加投资，于是利润 = 期末资本 − 期初资本 + 提用 − 追加投资。这也是为什么题里给了 drawings 就一定要用上：它不是干扰项，它是这道等式的一项。'
  },
  en: {
    mis: {
      title: 'If there is more cash in the drawer, the business made a profit',
      think: 'The shop hardly keeps any records, so I will just count the cash: 3,000 at the start of the year, 9,000 at the end, so we made 6,000. Simple.',
      why: 'For a tiny stall the statement often happens to be true: cash received less cash paid is the profit, and cash is the one figure that is easy to observe and hard to fake. The habit of a retail trade, cash over the counter for goods over the counter, makes "money equals business" feel obvious.',
      breaks: 'Cash is up 6,000 on the year, but during that year: trade payables rose from 4,000 to 13,000 (9,000 more owed, goods received and unpaid), inventory rose only 1,000, trade receivables rose 1,000, and the owner took 2,000 out of the drawer to live on. The change in net assets is (6,000 + 1,000 + 1,000) − 9,000 = −1,000, so profit = −1,000 + drawings 2,000 = 1,000. Cash rose by 6,000 while the business earned 1,000: the extra 5,000 was created by buying on credit.',
      fix: 'One line: **profit is the change in net assets (adding back drawings), not the change in cash**. Self-check: once profit is worked out, look at three balances — inventory, receivables, payables; if any of them moved, this year\'s cash flow is not this year\'s profit, so write both figures down and reconcile them against each other.'
    },
    self: {
      ask: 'A teacher will ask: when profit is found from a statement of affairs, why must drawings be added back?',
      answer: 'Because drawings are the owner taking his own money out, not an expense of trading. Capital at the end being lower than at the start can mean the business lost money, or it can mean the owner took more out — without adding drawings back, the two causes are buried in one figure and neither can be read. This is the whole engine of incomplete records: one opening and one closing statement of affairs, plus drawings, are enough to recover a profit figure with no ledger at all. The mechanism is one rearrangement of the accounting equation: assets − liabilities = capital, and capital can only change through profit, drawings and additional capital introduced, so profit = closing capital − opening capital + drawings − capital introduced. That is also why drawings in a question is never a distractor: it is a term in the equation.'
    }
  }
},

/* ==================== 第 21 章 · 会计比率的计算 ==================== */
21: {
  mis: {
    title: '算 ROCE 时，上面的数从利润表末尾抓，下面的数从资产负债表末尾抓',
    think: '「ROCE 就是利润除以资本。利润表最下面那个数是利润，资产负债表最下面那个数是资本，除一下不就行了。」',
    why: '字面上确实写着 profit 和 capital，两张表又各有一个醒目的「本年合计」，看上去天生是一对；而且分子分母都带「总」的意味，很容易被当成同一种「总」。在纯独资、无借款、无税的简单题里，这样算还真对得上答案。',
    breaks: '某有限公司：营业利润（operating profit）30,000，利息 5,000，税 6,000，本年净利润 19,000；股本 100,000，留存收益 40,000，长期借款 60,000。用净利润 ÷ 股本 = 19,000/100,000 = 19%。正确的 return on capital employed = 30,000 ÷ (100,000 + 40,000 + 60,000) = 30,000/200,000 = 15%。差 4 个百分点——这家公司的借款成本是 8%，19% 会让人得出「借钱扩产很划算」，15% 才看得出扩张空间已经很薄。错因是分子被扣掉了利息和税，而分母里还留着那笔产生利息的借款：分子分母不对称。',
    fix: '一句话：**ROCE 的分子是付息完税之前的营业利润，分母是股东的钱加借来的长期钱**。自检动作：每算完一个比率，逐项点一遍分子和分母——凡是被扣在分子之外、却仍留在分母之内的项目（利息、税），要么加回分子，要么从分母剔除，二者必选其一。'
  },
  self: {
    ask: '老师会问：流动比率算出来是 2:1，凭什么不能说「这家公司很安全」？',
    answer: '因为比率只比金额，不比变现的时间和变现的能力。存货 60,000 里可能是三年卖不掉的旧款，应收 40,000 里可能有两成收不回来，而分母里那 50,000 应付下周就到期。这些信息在「2:1」这个数字里全被抹平了。机制上，流动比率是「流动资产规模 ÷ 短期债务规模」，它默认流动资产能按账面值、在债务到期前变成现金；acid test 把存货剔掉，正是对这个默认的前提做检验。所以比率给出的不是结论，是提问的方向：接下来必须去看存货周转期和应收账期。'
  },
  en: {
    mis: {
      title: 'For ROCE, take the last figure on the income statement over the last figure on the balance sheet',
      think: 'ROCE is profit divided by capital. The bottom line of the income statement is the profit and the bottom line of the balance sheet is the capital, so just divide one by the other.',
      why: 'The name itself says profit and capital, each statement has a prominent total, and the two look made for each other; both words carry a sense of "total", so they get treated as the same kind of total. In a simple question with a sole trader, no loan and no tax, that calculation even produces the right answer.',
      breaks: 'A limited company reports operating profit 30,000, interest 5,000, tax 6,000 and profit for the year 19,000; share capital 100,000, retained earnings 40,000, long-term loan 60,000. Profit for the year over share capital gives 19,000/100,000 = 19%. The correct return on capital employed is 30,000 ÷ (100,000 + 40,000 + 60,000) = 30,000/200,000 = 15%. Four percentage points apart — and with borrowing costing 8%, 19% suggests that gearing up to expand is a bargain while 15% shows the margin for expansion is already thin. The error is that interest and tax were deducted from the numerator while the loan that caused the interest was left in the denominator: numerator and denominator are not measuring the same thing.',
      fix: 'One line: **the numerator of ROCE is operating profit before interest and tax, the denominator is shareholders\' funds plus long-term borrowings**. Self-check: for every ratio, point at each item in the numerator and in the denominator — anything deducted from the numerator but still sitting in the denominator (interest, tax) must either be added back or removed, one or the other.'
    },
    self: {
      ask: 'A teacher will ask: the current ratio works out at 2:1, so why can it not be called a safe company?',
      answer: 'Because a ratio compares amounts, not the timing of conversion or the quality of what is being converted. The 60,000 of inventory may be old stock that will not sell for three years, two tenths of the 40,000 receivables may never be collected, and the 50,000 of payables in the denominator falls due next week. None of that survives in the number "2:1". Mechanically the current ratio is current assets over current liabilities, and it assumes those assets turn into cash at book value before the debts fall due; the acid test strips inventory out precisely to test that assumption. A ratio therefore gives you the next question to ask, not a verdict: go and look at inventory turnover and receivables collection. This is why ratio analysis is taught as two separate skills — calculating the ratio, and then reading it against the figures it came from.'
    }
  }
},

/* ==================== 第 22 章 · 比率解读与同业比较 ==================== */
22: {
  mis: {
    title: '毛利率从 25% 涨到 30%，生意一定在变好',
    think: '「毛利率涨了 5 个百分点，说明每卖一块钱赚得更多了，公司肯定比去年强。」',
    why: '毛利就是售价减成本，比率升高，第一反应当然是「更赚了」；而且在成本不变、单纯提价的场合，这条推论完全正确——这正是课本例题里最常见的设定，于是它被当成了通则。',
    breaks: '去年销售 200,000、毛利 50,000，毛利率 25%；今年销售 150,000、毛利 45,000，毛利率 30%。比率涨了 5 个点，毛利额却少了 5,000。可能是砍掉了低毛利的大宗批发只剩零售，也可能是缺货拿不到货、销量掉了四分之一，还可能是提价把客户赶走了——三种原因都能让同一个 30% 出现，而它们的经营含义完全相反。只看比率，这一年到底变好还是变坏，答不出来。',
    fix: '一句话：**比率上升只是问句，要拿比率、绝对额和变化原因三样一起读**。自检动作：每写一个比率变化，紧跟一句「分子变了多少、分母变了多少」，再把变化归到一条具体原因上（价格、成本、产品结构、数量）；归不出来的，不许写结论。'
  },
  self: {
    ask: '老师会问：同业比较之前，为什么先要确认两家用的是同一种存货计价方法？',
    answer: '因为物价一变，FIFO 和加权平均给出的销售成本与期末存货就不同，同一份经营成绩能算出两个毛利率。涨价期 FIFO 把便宜的老货先结转出去，销售成本低、期末存货高，毛利率自然好看；另一家用加权平均，成本被抬平，毛利率就低一截。这样一比，差出来的几个百分点可能全部来自计价方法，跟谁经营得好毫无关系。机制很简单：比率是两个报表数字的商，只有口径一致，商才可以比。所以比较之前先对齐三件事——存货计价方法、折旧方法、会计期间长度，对不上就先调口径，再谈优劣。'
  },
  en: {
    mis: {
      title: 'Gross margin up from 25% to 30% must mean the business is improving',
      think: 'The gross margin has risen 5 percentage points, so every pound of sales earns more than it did, and the company must be stronger than last year.',
      why: 'Gross profit is selling price less cost, so a rising percentage reads immediately as "earning more"; and where costs are unchanged and only the price goes up, the inference is exactly right — which is the setting of nearly every textbook example, so it gets promoted to a general rule.',
      breaks: 'Last year: sales 200,000, gross profit 50,000, margin 25%. This year: sales 150,000, gross profit 45,000, margin 30%. The ratio is up 5 points while gross profit is down 5,000. The cause could be dropping low-margin wholesale and keeping only retail, or running out of stock and losing a quarter of the volume, or raising prices and driving customers away — all three produce the same 30%, and they mean opposite things for the business. The ratio alone cannot say whether the year was better or worse.',
      fix: 'One line: **a rising ratio is a question, so read the ratio, the absolute figure and the cause together**. Self-check: after every change in a ratio, write one sentence on how much the numerator moved and how much the denominator moved, then attribute the change to one named cause (price, cost, product mix, volume); with no cause, write no conclusion.'
    },
    self: {
      ask: 'A teacher will ask: before comparing two businesses, why check that they use the same inventory valuation method?',
      answer: 'Because once prices move, FIFO and the weighted average method report different cost of sales and different closing inventory, so one and the same trading performance yields two different gross margins. In a period of rising prices FIFO sends the older, cheaper units to cost of sales, giving a lower cost, a higher closing inventory and a flattering margin, while the other business smooths cost through the weighted average and shows a lower margin. The gap between them may be entirely a matter of method, with nothing to do with how well either is run. The mechanism is plain: a ratio is a quotient of two statement figures, and a quotient is only comparable when the two sets of figures are prepared on the same basis. So before comparing, align three things — inventory valuation, depreciation method and the length of the accounting period — and if they differ, adjust first and judge afterwards.'
    }
  }
},

/* ==================== 第 23 章 · 利益相关者 ==================== */
23: {
  mis: {
    title: '所有关心公司的人，看的都是「赚了多少钱」',
    think: '「员工、银行、税务局、供应商，说到底都是盯着利润。报表嘛，最要紧的就是本年利润那个数。」',
    why: '利润确实是新闻里唯一会被念出来的数字，也是股东唯一能直接分到手的东西；一份报表最醒目的一行也真是 profit for the year。既然所有人都拿到同一份报表，就容易以为所有人都在读同一行。',
    breaks: '某有限公司本年利润 200,000，但经营活动现金流量只有 20,000——应收账款从 80,000 涨到 260,000，赚的全是纸面数字。股东看 ROCE 与每股股利，觉得不错；银行看利息保障倍数 200,000 ÷ 利息 60,000 = 3.3 倍、看资产负债率，决定还能不能加贷；供应商看流动比率与付款期，想知道货款几时到；员工看能否持续经营与薪酬占收入比；税务局按税法口径重算应税利润（与会计利润不同）；顾客看售后与保修能不能兑现。同一份报表六种读法，而对等着收款的供应商来说，200,000 的利润几乎无用——他要的是那 20,000 里的现金。',
    fix: '一句话：**先问这个人拿什么跟公司打交道，再决定他看哪一行**。自检动作：写下五个利益相关者，每人后面只准填一个比率或一行数据；填不出来的人，说明你还没想清他和公司的关系。'
  },
  self: {
    ask: '老师会问：银行放贷前最在意的为什么往往不是利润，而是现金流和已有负债？',
    answer: '因为利息和本金只能用现金还，利润不能拿去还。利润里可以含着大量未收回的应收和未卖出的存货，这些都不够给银行。机制上，银行看两件东西：利息保障倍数把「营业利润 ÷ 利息」做成安全垫的厚度，资产负债率则量出「已有债权人占了多少位置」——借款越多，新贷款的求偿顺位越靠后，风险越高。合起来是一条现金链：能不能持续生出钱，生出的钱够不够付息，万一出事抵押物和剩余权益够不够兜底。利润只在这条链的第一环里当一个粗略的先行指标。'
  },
  en: {
    mis: {
      title: 'Everyone interested in a company is looking at the same thing: how much profit it made',
      think: 'Employees, the bank, the tax authority, suppliers — in the end they all watch the profit. The figure everyone cares about is profit for the year.',
      why: 'Profit is the only number read out in the news, and it is the only thing shareholders are paid out of directly; the most prominent line on the statement really is profit for the year. Since everyone receives the same set of limited company accounts, it is easy to assume everyone is reading the same line.',
      breaks: 'A limited company reports profit for the year of 200,000 but net cash from operating activities of only 20,000, because trade receivables rose from 80,000 to 260,000: the profit is largely on paper. Shareholders read ROCE and dividend per share and are pleased; the bank reads interest cover of 200,000 ÷ 60,000 = 3.3 times plus the gearing ratio to decide whether to lend more; suppliers read the current ratio and the payment period to know when they will be paid; employees read whether the company is a going concern and labour cost as a share of revenue; the tax authority recomputes taxable profit on its own rules, which differ from accounting profit; customers read whether warranties can be honoured. Six readings of one statement — and to a supplier waiting for money, the 200,000 of profit is close to useless, because what he needs is the cash inside that 20,000.',
      fix: 'One line: **first ask what this person deals with the company in, then decide which line he reads**. Self-check: list five interested parties and allow yourself only one ratio or one figure after each name; anyone you cannot fill in shows a relationship you have not yet understood.'
    },
    self: {
      ask: 'A teacher will ask: why does a bank care less about profit than about cash flow and existing borrowings before lending?',
      answer: 'Because interest and principal can only be paid in cash, and profit cannot be handed over. Profit can contain large amounts of uncollected receivables and unsold inventory, and neither will satisfy a lender. Mechanically the bank reads two things: interest cover, operating profit over interest, measures the thickness of the cushion, while the gearing ratio measures how much of the position existing creditors already occupy — the more borrowing there is, the further back a new lender stands and the greater the risk. Together they form a cash chain: can the business keep generating cash, is the cash enough for the interest, and if things go wrong are the security and the remaining equity enough to cover the loan. Profit is only a rough leading indicator in the first link of that chain.'
    }
  }
},

/* ==================== 第 24 章 · 财务报表的局限性 ==================== */
24: {
  mis: {
    title: '资产负债表上所有者权益 500,000，这家公司就值 500,000',
    think: '「权益的意思就是属于股东的部分，那账上写着 500,000，卖公司就该卖 500,000。」',
    why: '字面确实如此，而且这个数字是一笔一笔按规则算出来的，看起来比任何估值都可靠、都可复核。再加上「资产 = 负债 + 权益」这条恒等式撑着，它像是唯一有资格被称作「公司价值」的那个数。',
    breaks: '某公司权益 500,000，其中厂房按 20 年前的历史成本 300,000 记，今天市价 1,200,000；自建的品牌与客户名单从未入账，外部估值 800,000；还有一桩正在打的官司，可能赔 400,000，按谨慎性原则不予确认。三项都不在 500,000 里：历史成本让资产偏离市价 900,000，自建无形资产不入账漏掉 800,000，或有负债不入账又高估了 400,000。同一个 500,000，可以对应一个远比它值钱、也可以对应一个远比它不值钱的公司。',
    fix: '一句话：**报表记的是「能用钱可靠计量的已发生交易」，不是「公司值多少钱」**。自检动作：拿到资产负债表先问三句——这些资产是按什么价格记的？有哪些重要的东西根本不在这张表上？哪些数字是估计（坏账准备、折旧年限、存货跌价）而不是事实？'
  },
  self: {
    ask: '老师会问：谨慎性原则本意是防止夸大，为什么它反而成了报表局限的一部分？',
    answer: '因为谨慎性只朝一个方向偏，而一个只朝一个方向偏的尺子，可以被当成工具用。它要求「不确定时选不虚增资产和利润的那个估计」，于是坏账准备可以多提、存货跌价可以多提、费用可以提前确认，这些全都合规。但同一把尺子能用来「洗大澡」：某一年把费用一次提足，把当年利润压到很低，以后几年无须再提，利润自然一年比一年漂亮——两年的报表都不违规，可没有一年是真实的。所以谨慎性是允许的偏差，不是无限的自由；它的边界是「必须有合理依据」，而依据是否合理本身又是一个判断，这个判断不会出现在报表上。数字背后是一串判断，判断不上表，正是局限的来源。'
  },
  en: {
    mis: {
      title: 'If equity on the balance sheet is 500,000, the company is worth 500,000',
      think: 'Equity means the part that belongs to the shareholders, so if the accounts say 500,000, that is what the company would sell for.',
      why: 'The words really do say that, and the figure is built up item by item under the rules, so it looks more reliable and more checkable than any valuation. With the identity assets = liabilities + equity behind it, it seems the only number entitled to be called the value of the company.',
      breaks: 'A company shows equity of 500,000, of which the factory stands at a historical cost of 300,000 from twenty years ago while its market value today is 1,200,000; a brand and customer list built up internally has never been recognised and is valued externally at 800,000; and a lawsuit in progress may cost 400,000, which prudence says must not be recognised. None of the three is in the 500,000: historical cost leaves the asset 900,000 away from market value, the unrecognised intangible leaves out 800,000, and the unrecognised contingent liability overstates by 400,000. The same 500,000 can describe a company worth far more than that, or far less.',
      fix: 'One line: **the statements record past transactions that can be measured reliably in money, not what the company is worth**. Self-check: on any balance sheet ask three questions — at what price are these assets carried, what important things are not on this statement at all, and which figures are estimates (allowance for irrecoverable debts, useful lives, inventory write-downs) rather than facts?'
    },
    self: {
      ask: 'A teacher will ask: prudence is meant to stop figures being overstated, so why does it end up as one of the limitations of the statements?',
      answer: 'Because prudence only leans one way, and a ruler that only leans one way can be used as a tool. It says choose the estimate that does not overstate assets or profit when things are uncertain, so allowances for irrecoverable debts can be raised, inventory can be written down, expenses can be brought forward — all entirely within the rules. The same ruler allows a big bath: load one year with every expense, pushing that year\'s profit very low, and later years need no charge at all, so profit improves year after year. Both years comply and neither is true. Prudence is therefore a permitted bias, not unlimited freedom; its boundary is that there must be a reasonable basis, and whether a basis is reasonable is itself a judgement — a judgement that never appears on the statement. Behind the figures is a chain of judgements, and judgements staying off the page is exactly where the limitation comes from.'
    }
  }
},

/* ==================== 第 25 章 · 会计概念（原则） ==================== */
25: {
  mis: {
    title: '权责发生制和实现原则说的是同一件事，记哪个都一样',
    think: '「收入在赚到时记，费用在发生时记——这不就是同一句换成两种说法吗，考试写哪个词都对。」',
    why: '两条都指向「按业务发生记账，而不是按收付款记账」，在当天交割、当天收款的简单交易里它们同时成立，看不出区别；名字里又都带着「发生/实现」，念起来像同义词。',
    breaks: '12 月 20 日签租约、一次付清 36,000，租期 1 月 1 日起三个月。按收付实现制，12 月记 36,000 费用，本年利润少 36,000；按权责发生制，12 月一分费用都不记（服务尚未提供），账上出现预付 36,000，1 至 3 月每月记 12,000。同一笔钱，两种记法让跨年利润差 36,000。而实现原则管的是另一侧：货已交付、风险与报酬已转移才确认收入，12 月发出的货即使 1 月才收款，12 月就要记收入。可见前者管费用怎么切期间，后者管收入何时算赚到，配比原则再把两者绑在同一期间——三条是分工，不是一条的三种说法。',
    fix: '一句话：**实现原则决定收入什么时候算赚到，配比原则决定费用跟哪笔收入走，权责发生制是这两条合起来的记账基础**。自检动作：每遇到跨期款项，先问「货或服务是在哪几个月提供的」，按月份切金额，最后检查资产负债表上是否同时出现了预付或应计——没出现，说明还停在收付实现制。'
  },
  self: {
    ask: '老师会问：为什么「持续经营」这条假设一旦不成立，整套折旧算法就同时失效？',
    answer: '因为折旧的两种算法都建立在一个前提上：资产会在很多年里被使用。直线法把成本按年摊，余额递减法按剩余寿命摊，两者都需要「未来若干年」这个量。企业一旦进入清算，资产不再为经营服务，而是要马上变现，计量基础就从历史成本换成可变现净值，折旧、摊销、预付、长期待摊全部失去意义，报表也换成了 statement of affairs。机制上，持续经营不是一条记账规则，而是其他所有规则的前置条件：前提换了，结论不能沿用。这也是为什么它排在概念清单的第一位——它不是最常考的，而是最先要判断的。'
  },
  en: {
    mis: {
      title: 'Accrual accounting and the realisation principle say the same thing, so either name will do',
      think: 'Revenue is recorded when it is earned and expenses when they are incurred — that is one sentence written two ways, so either term scores in the exam.',
      why: 'Both point at recording by the transaction rather than by the cash movement, they hold at the same time for a simple sale delivered and paid for on the same day, and the names sound like synonyms once translated.',
      breaks: 'On 20 December a lease is signed and 36,000 paid in full, with the three-month term starting on 1 January. Under cash accounting, December carries a 36,000 expense and this year\'s profit is 36,000 lower; under accrual accounting December carries no expense at all, because no service has yet been provided, a prepayment of 36,000 appears on the balance sheet and 12,000 a month is charged from January to March. One payment, two treatments, 36,000 of profit differing across the year end. The realisation principle rules the other side: revenue is recognised when the goods are delivered and the risks and rewards have passed, so goods sent in December are December revenue even if the cash arrives in January. One governs how expenses are cut into periods, the other governs when revenue counts as earned, and matching ties the two into the same period — three jobs, not three names for one.',
      fix: 'One line: **realisation decides when revenue is earned, matching decides which revenue an expense follows, and accrual accounting is the basis that combines them**. Self-check: for any item crossing the year end, first ask in which months the goods or services were supplied, split the amount by month, then confirm that a prepayment or an accrual has actually appeared on the balance sheet — if it has not, you are still on a cash basis.'
    },
    self: {
      ask: 'A teacher will ask: why does the whole of depreciation collapse the moment the going concern assumption fails?',
      answer: 'Because both depreciation methods rest on one premise: that the asset will be used for many years. The straight-line method spreads cost by year and the reducing balance method by remaining life, and both need that "future years" quantity to exist. Once a business is in liquidation the assets no longer serve trading, they are to be converted into cash at once, so the measurement basis moves from historical cost to net realisable value, and depreciation, amortisation, prepayments and long-term deferred items all lose their meaning; the statement becomes a statement of affairs. Mechanically, going concern is not one bookkeeping rule among many but the precondition for all the others: change the premise and the conclusions cannot be carried over. That is also why it sits first in the list of concepts — it is not the one most often examined, it is the one that must be decided first.'
    }
  }
},

/* ==================== 第 26 章 · 职业道德 ==================== */
26: {
  mis: {
    title: '只要不违法、审计也没查出来，账就可以那样做',
    think: '「准则没明文禁止，注册会计师也签字了，那就是没问题。会计嘛，能把数字做平就行。」',
    why: '会计确实留了大片判断空间——折旧年限、准备比例、费用归属都要人来定，合规的边界也的确是准则和法规划出来的，所以「合法即可行」听上去像是一条行业共识，而不是偷懒。',
    breaks: '把一台机器的折旧年限从 5 年改成 10 年，年折旧从 60,000 降到 30,000，利润凭空多 30,000，报表完全合规。但这 30,000 不是赚来的，是改假设改出来的；而贷款额度、员工奖金、股东分红可能全挂在这 30,000 上。再走一步：把下一年 1 月的 80,000 销售提前到本年 12 月确认，本年多 80,000、明年少 80,000，单看任何一年都「说得过去」，两年合起来才是真相。诚信、客观、专业胜任、保密、专业行为这五条里，被违反的从来不是某条法条，而是「报表使用者会不会因此被误导」。',
    fix: '一句话：**判断标准不是「有没有被抓到」，而是「这个假设如果写在附注第一行，我还敢不敢签字」**。自检动作：做完一笔有争议的处理，写一句「我改了什么假设、它让利润差多少」；写不出来，或者不敢把它给上级和审计看，那就是该停下的地方。'
  },
  self: {
    ask: '老师会问：保密原则为什么不能理解成「公司内部也什么都不说」？',
    answer: '因为会计信息本来就是给特定的人用的：管理层、审计师、税务机关、贷款银行在法律和职责范围内都有权知道。保密禁止的是向无权知道的第三方泄露，不是对内部一律封锁。机制上，一条信息该不该说由三件事决定——对方的身份与用途、披露的法定或合同依据、披露范围是否最小（只说必要的那部分）。把保密当成一律不说，后果是审计取不到证、管理层拿不到决策依据、税务申报无法完成，这本身就违反专业胜任与客观，还会把「保密」变成掩盖问题的挡箭牌。'
  },
  en: {
    mis: {
      title: 'If it is not illegal and the auditor did not catch it, the accounts can be done that way',
      think: 'The standard does not forbid it in so many words and the auditor signed the report, so it must be fine. Accounting is about getting the figures to balance.',
      why: 'Accounting genuinely leaves wide room for judgement — useful lives, allowance percentages, where an expense belongs all have to be decided by a person — and the boundary of what is acceptable really is drawn by standards and legislation, so "lawful means permissible" sounds like professional consensus rather than laziness.',
      breaks: 'Extend a machine\'s useful life from 5 years to 10 and annual depreciation falls from 60,000 to 30,000: profit rises by 30,000 out of nothing, and the accounts fully comply. That 30,000 was not earned, it was manufactured by changing an assumption — and the loan covenant, the staff bonus and the dividend may all hang on it. One step further: bring 80,000 of next January\'s sales into December, so this year gains 80,000 and next year loses it; either year taken alone "looks defensible" and only the two together tell the truth. Of the five principles — integrity, objectivity, professional competence and due care, confidentiality, professional behaviour — the one broken is never a section of a statute but the question of whether a user of the statements will be misled.',
      fix: 'One line: **the test is not whether you get caught but whether you would still sign if that assumption were printed on the first line of the notes**. Self-check: after any debatable treatment, write one sentence saying which assumption you changed and how much profit it moved; if you cannot write it, or would not show it to your manager and the auditor, that is where to stop.'
    },
    self: {
      ask: 'A teacher will ask: why can confidentiality not be read as saying nothing inside the company either?',
      answer: 'Because accounting information exists to be used by particular people: management, the auditor, the tax authority and a lending bank are all entitled to it by law or by the duties of their role. Confidentiality forbids disclosing to third parties who are not entitled to know; it does not seal the information inside the company. Mechanically, whether a piece of information should be passed on turns on three things: who the recipient is and what they need it for, what legal or contractual basis there is for disclosing it, and whether the disclosure is the minimum necessary. Treating confidentiality as blanket silence means the auditor cannot obtain evidence, management cannot decide, and the tax return cannot be completed — which itself breaches professional competence and objectivity, and turns confidentiality into a screen behind which problems hide.'
    }
  }
},

/* ==================== 第 27 章 · 技术与可持续性 ==================== */
27: {
  mis: {
    title: '软件自动出报表，会计就不用懂借贷原理了',
    think: '「云会计、扫码开票、自动生成报表——以后会计就是点几下鼠标。借贷记账那套东西学了也没用，机器都替我做完了。」',
    why: '软件确实把记账这一段吃掉了：扫码、导入、自动分类、一键出表，人只剩点确认。既然机器做得又快又齐，很容易顺推为「原理是机器的事」，何况学生平时接触到的记账练习看起来正是机器最擅长的那一类重复劳动。',
    breaks: '系统把一笔 12,000 的设备采购自动归入「维修费用」，理由是供应商名称里带 service。全年 20 笔同类交易被这样分类，费用虚增 240,000、利润虚减 240,000，报表照样平衡、照样一键生成、照样好看。软件不判断，它执行规则；规则错，它就错得又快又整齐，而且规模跟着交易量放大。反过来也成立：一套把现金流量表、分部数据和碳排放一起归集的系统，得有人先定义什么算范围一排放、什么算资本性支出——那是会计判断，不是 IT 配置。',
    fix: '一句话：**软件取代的是录入，不是判断；判断错了，自动化只会把错放大**。自检动作：每月随机抽 5 笔系统自动分类的分录，手工追到原始单据核一遍分类对不对——这类抽样是软件时代最值钱的手工活。'
  },
  self: {
    ask: '老师会问：把碳排放、员工培训这些非财务信息纳入 social accounting 时，难点为什么不在测量而在边界？',
    answer: '因为测量可以商量口径（用了几度电、折几吨碳），而边界决定「算谁的」：公司自己工厂烧的燃料是范围一，买进来的电是范围二，供应链上下游的排放是范围三，三者可以差出好几倍。同一家公司只要换个边界，报告里的结论就能从「已减排 30%」变成「排放上升」。机制上，财务报表有一条硬边界——法律主体，资产、负债、收入都被这条线切得清清楚楚；社会会计没有这条线，所以它必须先声明边界与假设，读者才可能横向比较。这也是它至今没能像资产负债表那样统一的原因：不是不会算，是没谈拢算到哪儿为止。'
  },
  en: {
    mis: {
      title: 'Software produces the statements automatically, so an accountant no longer needs to understand double entry',
      think: 'Cloud accounting, scanned invoices, reports at the click of a button — accounting is now a few clicks. Double entry is done for me by the machine, so learning the principle is pointless.',
      why: 'Software really has taken over the bookkeeping: scan, import, auto-classify, one-click reports, with a human only confirming. Since the machine is faster and tidier than a person, it is a short step to "the principle is the machine\'s job", especially as the practice questions students meet look like exactly the repetitive work machines are best at.',
      breaks: 'The system classifies a 12,000 purchase of equipment as repairs, because the supplier\'s name contains the word service. Twenty similar transactions are treated that way over the year: expenses are overstated by 240,000 and profit understated by 240,000, while the statements still balance, still generate at one click and still look clean. Software does not judge, it applies rules; when the rule is wrong it is wrong quickly, consistently and at the scale of the transaction volume. The reverse also holds: a system that assembles a cash flow statement, segment data and carbon emissions still needs someone to define what counts as scope 1 emissions and what counts as capital expenditure — that is an accounting judgement, not an IT setting.',
      fix: 'One line: **software replaces data entry, not judgement; a wrong judgement is only amplified by automation**. Self-check: each month pull five auto-classified entries at random and trace each back to the source document to check the classification — that sampling is the most valuable manual work of the software era.'
    },
    self: {
      ask: 'A teacher will ask: in bringing non-financial information such as carbon emissions and staff training into social accounting, why is the difficulty the boundary rather than the measurement?',
      answer: 'Because measurement is a matter of an agreed basis — how many units of electricity, converted at what factor — whereas the boundary decides whose emissions they are: fuel burned in the company\'s own plant is scope 1, purchased electricity is scope 2, and emissions up and down the supply chain are scope 3, and the three can differ several-fold. Change the boundary and one company\'s report can turn from "emissions cut by 30%" into "emissions rising". Mechanically, financial statements have a hard boundary, the legal entity, which cuts assets, liabilities and revenue cleanly; social accounting has no such line, so it must declare its boundary and assumptions before any reader can compare one company with another. That is also why it has never become as standardised as the balance sheet: not because nobody can count, but because nobody has agreed where counting stops.'
    }
  }
}

});
