/* ============================================================
   teach/acct-2.js — 会计（0452 / 7110）· 第 10–18 章「教学层」数据
   ------------------------------------------------------------
   结构对齐 docs/TEACHING.md 第 4、5 条：
     mis  = misconception 四段式（学生会这样想 / 为什么成立 / 反例 / 正确图景 + 自检）
     self = selfexplain，只问一个「为什么」，问的是最容易跳步的那一步
   每章 mis 与 lessons 里已有的 callout trap 取不同角度，互不重复。
   用语按剑桥考纲：capital / revenue expenditure, depreciation,
   provision for depreciation, disposal, accruals, prepayments,
   inventory valuation, FIFO, AVCO, cost of sales, gross profit,
   appropriation, retained earnings, receipts and payments account,
   surplus, accumulated fund。金额一律以 $ 计，round 到整数。
   ============================================================ */
window.TEACH = window.TEACH || {};
window.TEACH.acct = window.TEACH.acct || {};
Object.assign(window.TEACH.acct, {

/* ==================== 第 10 章 · 资本性支出与收益性支出 ==================== */
10: {
  mis: {
    title: '只要钱是花在那台机器上，就都算资本性支出',
    think: '「这台机器是我们买的资产，所以花在它身上的钱当然都进机器账户——修它、给它换零件、给它上保险，都是在让它继续干活，凭什么不算资产成本？」',
    why: '这个直觉在一种场合完全正确：让资产**变得更有用**的钱确实是资本性的。给货车加装冷藏厢、把机床改成数控，支出之后这台资产能干的活和以前不一样了，它的账面价值理应上去。既然「让它更值钱」是资本化的标准，那么「让它别坏」听起来也只差一点点，界线就被悄悄抹平了。',
    breaks: '一台成本 $20 000 的机器，本年付了年度保养 $1 200、换了一根磨损的皮带 $300，两笔都被记进机器账户。结果三处同时错：机器账户变 $21 500，本年折旧按 10% 直线法就多提 $150；更重要的是 $1 500 从利润表里消失了，本年 profit for the year 高估 $1 500，非流动资产高估 $1 500。第二年这笔钱又摇身一变成了「资产」，利润再被拖低 $150 的折旧——一笔费用在两个年度里都被记错了位置。评分时 profit、NCA、以及 subsequent depreciation 是三处独立的分。',
    fix: '一句话：**支出改变资产的「能力」才是 capital，只维持它原有的能力就是 revenue**。自检动作：问自己「这笔钱花完，这台机器能干的活变多了吗？」变多→资本化并以后计提折旧；没变多→当年费用，一次记完。'
  },
  self: {
    ask: '老师会问：一笔支出记成资本性或收益性，为什么非要现在决定？反正钱都花了，迟早都要进利润表。',
    answer: '因为「迟早」这两个字正是问题所在：资本性支出不是不进利润表，而是**分几年、以折旧的形式**进。两种记法在同一年的利润上差一整个金额，在资产负债表上又差一个资产加一份未提折旧——同一笔钱，一种记法让今年好看、以后难看，另一种反过来。会计分期假设要求每一年的报表只承担属于那一年的耗费，所以必须现在判：这笔钱买的是「以后几年的服务」还是「这一年的服务」。判断错了，被扭曲的不止一年，而是资产剩余寿命里的每一年。'
  },
  en: {
    mis: {
      title: 'Any money spent on the machine is capital expenditure',
      think: 'The machine is an asset we bought, so everything we spend on it belongs in the machinery account — repairing it, replacing a part, insuring it, all of it keeps the thing working, so why is it not part of the asset cost?',
      why: 'The intuition is exactly right in one situation: money that makes an asset **more capable** is capital. Fitting a refrigerated body to a van, or converting a lathe to numerical control, changes what the asset can do, so its carrying amount should go up. Since "makes it worth more" is the test for capitalising, "stops it falling apart" sounds only a shade different, and the line quietly disappears.',
      breaks: 'A machine costing $20 000 incurs annual servicing of $1 200 and a replacement worn belt of $300, both debited to the machinery account. Three things go wrong at once: the machinery account becomes $21 500, so this year’s depreciation at 10% straight line is overstated by $150; more importantly $1 500 has vanished from the income statement, so profit for the year is overstated by $1 500 and non-current assets are overstated by $1 500. Next year the same money reappears as an "asset" and drags profit down by a further $150 of depreciation — one expense misposted in two separate years. In marking, profit, NCA and the subsequent depreciation are three separate marks.',
      fix: 'One line: **capital expenditure changes what the asset can do; revenue expenditure only keeps it doing what it already did**. Self-check: ask "after this spending, can the machine do more than before?" Yes → capitalise it and depreciate it later. No → an expense of this year, written off once.'
    },
    self: {
      ask: 'A teacher will ask: why must we decide capital or revenue now? The money is spent either way, and it all ends up in the income statement sooner or later.',
      answer: 'Because "sooner or later" is the whole problem: capital expenditure does not stay out of the income statement, it goes in **across several years, as depreciation**. The two treatments differ by the whole amount in this year’s profit and by an asset plus its uncharged depreciation in the statement of financial position — the same money makes this year look good and later years look bad, or the reverse. The going concern and period assumptions require each year’s statement to carry only that year’s consumption, so the decision cannot be deferred: the money bought either this year’s service or several years’ service. Get it wrong and the distortion is not one year but every year of the asset’s remaining life.'
    }
  }
},

/* ==================== 第 11 章 · 折旧与处置 ==================== */
11: {
  mis: {
    title: '卖资产赚没赚，拿卖价跟当初的买价比',
    think: '「机器当年 $30 000 买的，现在 $9 000 卖掉，亏了 $21 000——处置损失这么大，得在利润表里写清楚。」',
    why: '这个直觉来自我们买二手货的经验：卖价低于买价就是亏，账面上就该记一笔损失，而且数字越大越显得「算得认真」。再加一层理由——资产账户上写着 $30 000，卖价 $9 000，两个数就摆在那儿，不用它们用谁？',
    breaks: '那台机器成本 $30 000，到出售日已计提折旧 $22 000，账面净值（NBV）$8 000，卖得 $9 000。按账面净值比：$9 000 − $8 000 = $1 000 **利润**，进利润表 income。按原价比：$9 000 − $30 000 = −$21 000，成了一大笔费用。两者相差 $22 000，正好是过去几年已经确认过的折旧额——等于把同一笔损耗再算一遍：前几年已经在利润表里扣过 $22 000，处置时又扣一次。丢分点有三个：disposal 账户的余额方向、利润表里 profit/loss on disposal 的金额与符号、以及资产负债表上非流动资产是否已把这台机器连同其累计折旧一并剔除。',
    fix: '一句话：**处置盈亏 = 卖价 − 出售日的账面净值，不是卖价 − 成本**。自检动作：动笔前先在草稿上写出三行——cost、provision for depreciation、NBV；处置账户只允许出现这三个数加卖价，出现原价与卖价直接相减就是错了。'
  },
  self: {
    ask: '老师会问：折旧为什么记在 provision for depreciation 这个「累计」账户里，而不直接冲减资产成本？',
    answer: '因为成本与累计折旧回答的是两个不同的问题：成本说「当初投进去多少」，累计折旧说「已经消耗掉多少」，两者相减才是「还剩多少服务能力」（NBV）。若每期直接冲减资产成本，成本那一路信息就永久丢失了——你再也说不出这台机器原价多少、用了几年、提了多少，而这三项正是判断要不要换新的依据。分开记还让处置变干净：把 cost 与 provision 同时对冲掉，差额才暴露成盈亏，而不是把历史成本悄悄改掉。'
  },
  en: {
    mis: {
      title: 'To see whether selling an asset made a profit, compare the selling price with what it originally cost',
      think: 'The machine cost $30 000 when we bought it and we have sold it for $9 000, so we lost $21 000 — a loss on disposal that big has to be shown clearly in the income statement.',
      why: 'The intuition comes from ordinary second-hand buying: sell for less than you paid and you have lost money, and a big number feels like careful accounting. There is a second reason — the asset account literally says $30 000 and the cheque says $9 000, so those are the two figures in front of you.',
      breaks: 'That machine cost $30 000, has provision for depreciation of $22 000 at the date of sale, so its NBV is $8 000, and it sells for $9 000. Against NBV: $9 000 − $8 000 = a **profit** of $1 000, shown as income. Against cost: $9 000 − $30 000 = −$21 000, a large expense. The gap is exactly $22 000, the depreciation already charged in earlier years — the same wear is being counted twice, once year by year and again on disposal. Three separate marks are lost: the balance on the disposal account, the amount and sign of profit/loss on disposal in the income statement, and whether the asset and its provision have both been removed from non-current assets.',
      fix: 'One line: **profit or loss on disposal = proceeds − NBV at the date of sale, never proceeds − cost**. Self-check: before writing anything, put three figures on your rough sheet — cost, provision for depreciation, NBV; the disposal account may contain only those three plus the proceeds, and the moment you subtract proceeds from cost you have gone wrong.'
    },
    self: {
      ask: 'A teacher will ask: why is depreciation accumulated in a provision for depreciation account instead of being deducted from the cost of the asset?',
      answer: 'Because cost and accumulated depreciation answer two different questions: cost says how much was put in at the start, the provision says how much service capacity has been used up, and only the difference (NBV) says how much is left. Deducting each year’s charge from cost would destroy the first answer for good — you could no longer say what the asset originally cost, how long it has been held or how much has been charged, and those three facts decide whether to replace it. Keeping them apart also makes disposal clean: cost and provision are written off against each other and the difference surfaces as a profit or loss, instead of quietly rewriting historical cost.'
    }
  }
},

/* ==================== 第 12 章 · 其他应付款与其他应收款（应计与预付） ==================== */
12: {
  mis: {
    title: '年末还没付、还没收到账单的钱，等明年付了再记',
    think: '「这张电费单明年一月才寄来，一年的账十二月三十一号就结了，那就等明年收到单子的时候再入账——反正钱还没出去，账上没动才叫干净。」',
    why: '这个直觉的底气来自现金：钱没动，凭什么动账？而且它符合我们对「账」的日常理解——有单据才记账，没单据就是空口无凭。用现金记还有个好处，账面数字永远能跟银行对得上，不用去估一个「大概还欠多少」。',
    breaks: '全年电费每季度 $1 500、共四张单，第四季度那 $1 500 到 12 月 31 日还没付。按现金记：本年 expense 只有 $4 500，明年那张单进来时费用 $1 500 落在明年。于是本年 profit 高估 $1 500，明年 profit 低估 $1 500，同时本年负债漏了 $1 500。反过来，预付那头的错方向一样狠：7 月 1 日一次付清一年保险 $1 800，全记本年 expense，则本年费用多 $900（只有半年属于本年），资产少 $900，利润低估 $900。两笔一叠加，两年的利润被抹成一平一斜，而银行对账单一直是对的——这就是它难被自己发现的原因。',
    fix: '一句话：**费用和收入按「用掉的、赚到的」那一段算，不按钱动没动算**。自检动作：把每张跨年的单据画一条时间轴，标出本年占几个月、占几分之几，先算本年份额，余额才是 accrual 或 prepayment。'
  },
  self: {
    ask: '老师会问：年末付了一年的保险费，为什么不是把没到期的那部分「退回」到收入里，而是记成一个资产？',
    answer: '因为它确实是一项还没用掉的权利：钱付了，公司买到了未来几个月的保障，这份保障能在明年继续为公司挡风险，符合资产的定义——由过去交易形成、未来会带来经济利益。记成资产还是记成「负的费用」，在报表上的差别是方向：资产进资产负债表，是「我们手上还握着的服务」；如果硬把它塞进利润表去抵，就会凭空造出一个负的费用，利润被抬高，而资产负债表什么也没说清。会计选择资产，是因为这个余额将来会以「服务被用掉」的方式自己转化回费用，轨迹清楚、可核对。'
  },
  en: {
    mis: {
      title: 'Money not yet paid and bills not yet received belong in next year’s books',
      think: 'The electricity bill for this quarter will not arrive until January, and the year closes on 31 December, so I will put it in when the bill comes — the cash has not moved, so leaving the accounts alone keeps them clean.',
      why: 'The intuition rests on cash: if no money moved, why should anything in the books move? It also matches everyday ideas of bookkeeping — you record what there is a document for, and an unbilled amount feels like guesswork. A cash basis has a further attraction: the figures always tie to the bank statement, so nothing has to be estimated.',
      breaks: 'Electricity is $1 500 a quarter, four bills a year, and the last $1 500 is unpaid at 31 December. On a cash basis this year’s expense is only $4 500 and next year absorbs $1 500 more, so this year’s profit is overstated by $1 500, next year’s understated by $1 500, and this year’s liabilities are short by $1 500. A prepayment errs just as badly in the other direction: insurance of $1 800 paid on 1 July for twelve months, all charged this year, overstates the expense by $900 (only six months belong to this year), understates assets by $900 and understates profit by $900. Together the two errors tilt two years of profit while the bank reconciliation stays perfectly correct — which is exactly why nobody notices.',
      fix: 'One line: **expenses and income follow what has been used and earned, not what has moved in cash**. Self-check: draw a time line for every document that straddles the year end, mark how many months of it belong to this year, take that fraction first, and only the remainder is an accrual or a prepayment.'
    },
    self: {
      ask: 'A teacher will ask: when a year’s insurance is paid in advance at the year end, why is the unused part carried as an asset rather than simply taken out of the expense?',
      answer: 'Because it genuinely is a right not yet used up: the money has gone, and the business holds cover for the coming months that will still protect it next year, which satisfies the definition of an asset — a resource controlled as a result of a past event from which future economic benefits are expected to flow. Calling it an asset rather than a negative expense changes which statement speaks: the asset sits in the statement of financial position and says "we still hold this service", whereas forcing it through the income statement invents a negative expense and flatters profit while leaving the statement of financial position silent. The asset is chosen because that balance converts itself back into an expense as the cover is used up — a traceable, checkable path.'
    }
  }
},

/* ==================== 第 13 章 · 坏账与坏账准备 ==================== */
13: {
  mis: {
    title: '提坏账准备就是把这笔钱当成已经损失掉了',
    think: '「既然要给应收账款提 5% 的准备，那这 5% 就是收不回来的钱，直接从应收账款里划掉、记成坏账费用，剩下的才是真能收回的。」',
    why: '这个直觉有它的道理：准备的目的就是承认「有一部分收不回来」，而坏账费用的确是「收不回来」的记账位置。两个词的日常含义又几乎一样——「准备损失」和「损失」听起来就是同一件事，只是先后顺序不同。',
    breaks: '年末应收账款 $40 000，其中客户甲的 $1 500 已经确认破产、肯定收不回；其余按 5% 计提准备。正确做法分两步：先把甲 write off（费用 $1 500，应收账款降到 $38 500、准备按 $38 500 × 5% = $1 925），净应收 $36 575。若把两者混成一件事——在 $40 000 上直接提 5% = $2 000、不做 write off——结果是：坏账费用只有 $2 000 − 上年的准备余额，$1 500 那笔确认损失被「稀释」进了估计里；应收账款虚高 $1 500，准备虚高 $75，利润表的费用与资产负债表两处都对不上。丢分点：irrecoverable debts 的金额、allowance 的计算基数、以及 net receivables 的列示——三处各自独立。',
    fix: '一句话：**确认收不回的是坏账（写掉、进费用），可能收不回的是准备（估计、只调余额）**。自检动作：分两栏列名单——「已经确认」的进左栏逐笔写掉，「整体按比例估」的进右栏算准备；右栏的计算基数必须是写掉之后的余额。'
  },
  self: {
    ask: '老师会问：年末调整坏账准备时，为什么利润表里记的是「准备余额的变动」，而不是「今年应该有的准备总额」？',
    answer: '因为准备是一个**余额**概念，像蓄水池而不像水管。资产负债表要的是年末这一刻池子里该有多少水（应收 × 比例）；利润表要的是这一年往里注了或放了多少钱（新旧余额之差）。如果每年都把「应有总额」整笔打进费用，池子就会被反复灌满——去年已提的 $1 500 今年再算一次，同一笔估计被确认两次，费用凭空翻倍。所以看到年末余额比年初小，利润表反而出现收入（准备转回），这不是反常，而是「去年估多了，今年还回来」的正常表达。'
  },
  en: {
    mis: {
      title: 'An allowance for irrecoverable debts means writing that money off as lost',
      think: 'If we are setting aside 5% of trade receivables, that 5% is money we will not collect, so take it straight off receivables and charge it as a bad debt expense — what is left is what we really expect to receive.',
      why: 'There is a real basis for this: the point of an allowance is to admit that part of the balance will not be collected, and the expense account is precisely where "not collected" is recorded. In everyday speech "providing for a loss" and "losing" sound like the same event in a different order.',
      breaks: 'Trade receivables are $40 000 at the year end, of which customer A’s $1 500 is confirmed irrecoverable after bankruptcy; the rest is provided at 5%. Correctly it is two steps: write A off first (expense $1 500, receivables down to $38 500, allowance $38 500 × 5% = $1 925), leaving net receivables of $36 575. Merged into one step — 5% of $40 000 = $2 000 with no write-off — the confirmed $1 500 loss is diluted into an estimate, receivables are overstated by $1 500, the allowance is overstated by $75, and the expense in the income statement no longer reconciles with the statement of financial position. Three independent marks go: the irrecoverable debts figure, the base used for the allowance, and net receivables.',
      fix: 'One line: **confirmed bad debts are written off to expense; possible bad debts are an allowance that only adjusts its balance**. Self-check: keep two columns — the "already confirmed" names go in the left column, written off one by one; the "estimate a percentage of the whole" goes in the right, and its base must be the balance after the write-offs.'
    },
    self: {
      ask: 'A teacher will ask: when adjusting the allowance at the year end, why does the income statement take the change in the allowance rather than the total allowance that should exist?',
      answer: 'Because an allowance is a **balance**, a reservoir rather than a pipe. The statement of financial position needs to know how much water should be in the reservoir at the year end (receivables × rate); the income statement needs to know how much was poured in or let out during the year (the difference between the old and new balances). Charging the full required balance every year would keep refilling the reservoir — last year’s $1 500 estimate would be counted a second time and the expense would double for no reason. That is also why a fall in the year-end balance shows up as income: the earlier estimate was too cautious and is being released, not an anomaly.'
    }
  }
},

/* ==================== 第 14 章 · 存货计价 ==================== */
14: {
  mis: {
    title: 'FIFO 和 AVCO 只是算法口味不同，期末存货总值会一样',
    think: '「反正总共买了多少、卖了多少都是那些货，先进先出还是加权平均，不过是中间怎么摊的问题，最后存货值多少钱、赚了多少钱，不该有区别吧。」',
    why: '这个直觉建立在一个正确的事上：两种方法算出的**销货成本加期末存货的总额完全相同**（都是全部进货成本）。既然总量守恒，直觉就顺势推出「分配也不会变」。而平日练习里价格稳定，两种方法真的给出同一个数，于是这条错误被反复确认。',
    breaks: '1 月进 100 件 @ $10，2 月进 100 件 @ $14，本月卖出 150 件，共 200 件、总成本 $2 400。FIFO：cost of sales = 100 × $10 + 50 × $14 = $1 700，期末存货 = 50 × $14 = $700。AVCO：单位成本 = $2 400 ÷ 200 = $12，cost of sales = 150 × $12 = $1 800，期末存货 = 50 × $12 = $600。总额都是 $2 400（守恒没错），但毛利差 $100、资产差 $100、存货周转率也跟着变。在涨价期，FIFO 的 cost of sales 更低、gross profit 更高，AVCO 则更保守——这不是口味，是利润的时间位置不同。题目若要求「用 AVCO 重算」而答案照 FIFO 写，整段计算分全丢。',
    fix: '一句话：**总额守恒，分配不守恒；方法一换，cost of sales 与期末存货同时朝相反方向动**。自检动作：算完立刻核对 cost of sales + closing inventory = 期初 + 采购，若不等说明加错了；再问一句「价格在涨还是跌」，答案的毛利方向必须与之相符。'
  },
  self: {
    ask: '老师会问：存货为什么要按成本与可变现净值「孰低」计价，成本明明是可以核对的实数，为什么还允许把它调低？',
    answer: '因为资产不能记着比它将来能换回的钱更多。存货的价值最终由卖价决定，如果成本 $5 000 的一批货因为过时只能卖 $3 500，账上仍写 $5 000，就是把一项已知的损失藏起来，本年利润被撑高，明年真正卖出时又被砸一个大坑。孰低原则让损失落在**它被发现的那一年**——这是谨慎性原则的具体动作，不是随便打折：只准往下调，不准往上调，因为未实现的涨价还没有交易支撑，而未实现的跌价已经有市场证据。'
  },
  en: {
    mis: {
      title: 'FIFO and AVCO are just two ways of doing the same sum, so closing inventory will come out the same',
      think: 'We bought a certain number of units and sold a certain number, so first in first out or weighted average is only a question of how the middle is shared out — closing inventory and profit cannot really differ.',
      why: 'The intuition is built on something true: cost of sales plus closing inventory is the same under both methods, because both must add up to the total cost of goods bought. Since the total is conserved, the intuition slides to "the split is conserved too". And in practice questions with stable prices the two methods really do print the same figure, which confirms the error again and again.',
      breaks: '100 units bought in January at $10 and 100 in February at $14; 150 units sold; 200 units costing $2 400 in total. FIFO: cost of sales = 100 × $10 + 50 × $14 = $1 700, closing inventory = 50 × $14 = $700. AVCO: unit cost = $2 400 ÷ 200 = $12, cost of sales = 150 × $12 = $1 800, closing inventory = 50 × $12 = $600. Both totals are $2 400 (conservation holds), yet gross profit differs by $100, assets differ by $100, and inventory turnover moves with them. While prices rise, FIFO gives the lower cost of sales and higher gross profit while AVCO is the more cautious — not a matter of taste but of where the profit sits in time. If the question says "using AVCO" and the answer is computed on FIFO, the whole calculation block scores nothing.',
      fix: 'One line: **the total is conserved, the split is not; change the method and cost of sales and closing inventory move in opposite directions at once**. Self-check: immediately verify cost of sales + closing inventory = opening inventory + purchases, and if it fails the addition is wrong; then ask whether prices rose or fell and check the direction of the gross profit against it.'
    },
    self: {
      ask: 'A teacher will ask: why is inventory valued at the lower of cost and net realisable value, when cost is a figure you can check and reducing it is just an opinion?',
      answer: 'Because an asset must not be carried at more than it can be turned back into. Inventory is ultimately worth what it will sell for, so if a batch costing $5 000 is now obsolete and will realise $3 500, leaving it at $5 000 hides a loss you already know about: this year’s profit is propped up and next year takes the whole hit when the goods are actually sold. The lower-of rule puts the loss in **the year it is discovered** — that is prudence applied, not arbitrary discounting: the adjustment goes down only, never up, because an unrealised rise has no transaction behind it while an unrealised fall already has market evidence.'
    }
  }
},

/* ==================== 第 15 章 · 独资企业财务报表 ==================== */
15: {
  mis: {
    title: '销货成本就是这一年进货花了多少钱',
    think: '「今年采购一共 $20 000，那就是销货成本；销售额 $30 000 减掉它，毛利 $10 000，直接写进交易账户。」',
    why: '这个直觉来自「买东西付钱」的日常经验：花出去的采购款是这一年的成本，看起来天经地义。而且采购总额就在采购账户上摆着，一行数字就能用，比去翻期初期末存货、购货退回省事得多。',
    breaks: '期初存货 $3 000，本年采购 $20 000，购货退回 $500，期末存货 $4 000，销售额 $30 000。正确的 cost of sales = 3 000 + (20 000 − 500) − 4 000 = $18 500，gross profit = 30 000 − 18 500 = $11 500。按采购额算：毛利 $10 000，少 $1 500——正好是「净采购 $19 500 与销货成本 $18 500 之差」，也是存货净增 $1 000 与退货 $500 的组合效果。丢分点有三处：交易账户里 cost of sales 的行、gross profit 的金额、以及资产负债表上 closing inventory 作为流动资产是否单独列示（漏列则资产少 $4 000、资本少 $4 000）。毛利率也从 38.3% 掉到 33.3%，后面的比率题连带全错。',
    fix: '一句话：**cost of sales = 期初存货 + 净采购 − 期末存货**。自检动作：写完交易账户，把四行在草稿上排成一列（期初、采购、退货、期末），先算出 cost of sales 再动笔抄进正式表；存货金额没在表上出现两次（一次在交易账户减项、一次在资产负债表），就是漏了。'
  },
  self: {
    ask: '老师会问：期末存货为什么既要从销货成本里减掉，又要在资产负债表里再列一次，同一个数字凭什么管两处？',
    answer: '因为它回答的是两个不同的问题，而两处答案必须相等，否则账就不平。在交易账户里，减掉期末存货是在说「今年买的货里，有多少还没卖出去，因此不算今年的成本」——这是一个**扣除**；在资产负债表里，列示的是「这些还没卖出去的货，现在是我的资产」——这是一笔**结存**。同一批货，对利润表是「不算费用」，对资产负债表是「仍归我所有」。这也正是复式记账的落点：存货账户的余额就是这两处的桥梁，所以数字必须一致，两处任一漏写，试算与报表都对不上。'
  },
  en: {
    mis: {
      title: 'Cost of sales is simply what was spent on purchases during the year',
      think: 'Purchases came to $20 000 this year, so that is the cost of sales; sales of $30 000 less that gives a gross profit of $10 000, straight into the trading account.',
      why: 'The intuition comes from everyday buying: money spent on stock is this year’s cost, obviously. And the purchases account shows one total, ready to use, whereas going back for opening inventory, closing inventory and returns on purchases is extra work.',
      breaks: 'Opening inventory $3 000, purchases $20 000, returns outwards $500, closing inventory $4 000, sales $30 000. Correctly, cost of sales = 3 000 + (20 000 − 500) − 4 000 = $18 500, so gross profit = 30 000 − 18 500 = $11 500. Using purchases gives $10 000, short by $1 500 — exactly the gap between net purchases of $19 500 and cost of sales of $18 500, made up of a $1 000 inventory increase and $500 of returns. Three marks go: the cost of sales line in the trading account, the gross profit figure, and closing inventory shown as a current asset in the statement of financial position (omit it and assets and capital are both $4 000 short). Gross margin falls from 38.3% to 33.3%, taking the later ratio questions down with it.',
      fix: 'One line: **cost of sales = opening inventory + net purchases − closing inventory**. Self-check: before copying anything into the formal account, write the four lines in a column on your rough sheet (opening, purchases, returns, closing) and compute cost of sales from them; if the closing inventory figure does not appear twice — once deducted in the trading account, once as a current asset — you have left one out.'
    },
    self: {
      ask: 'A teacher will ask: why is closing inventory deducted from cost of sales and then shown again in the statement of financial position — how can one figure serve two places?',
      answer: 'Because it answers two different questions, and the two answers must agree or the books will not balance. In the trading account, deducting closing inventory says "of the goods bought this year, this much has not been sold, so it is not this year’s cost" — a **deduction**. In the statement of financial position it says "these unsold goods are mine, and they are an asset" — a **balance held**. The same goods are, for the income statement, "not an expense", and, for the statement of financial position, "still owned". That is precisely where double entry lands: the inventory account balance is the bridge between the two statements, so the figure cannot differ; leave either one out and the trial balance and the statements will not agree.'
    }
  }
},

/* ==================== 第 16 章 · 合伙企业 ==================== */
16: {
  mis: {
    title: '合伙人的工资和资本利息是费用，要先从利润里扣掉',
    think: '「合伙人每月领 $1 000，这不就是工资吗？工资当然是费用，先减掉它，剩下的利润再按比例分——这样才公平，也才看得出企业到底赚了多少。」',
    why: '这个直觉借的是一个完全正确的类比：雇员的工资确实是费用，在利润表上方扣。合伙人干活领钱，形式上和雇员领工资一模一样，银行流水也一样，凭什么会计上要另眼相待？而且「先扣掉再分」在算术上更自然：先确定一个可分的利润，再分。',
    breaks: '本年利润 $40 000，协议约定 A 薪金 $12 000、B 薪金 $8 000，剩余按 1:1 分。按费用处理：profit for the year 变 $20 000，再各分 $10 000，A 拿 $10 000。按正确做法：profit for the year 仍是 $40 000，在**利润分配账户**（appropriation account）里先给薪金 A $12 000、B $8 000，余 $20 000 各分 $10 000，A 得 $22 000、B 得 $18 000。两处错：利润表里 profit for the year 少 $20 000（企业的盈利能力被凭空压低），A 的当期账户少 $12 000。评分时 profit for the year、appropriation 的两行、以及 partners’ current accounts 三处独立扣分。',
      fix: '一句话：**合伙人不是企业的外部人，他们拿的钱是利润的分配，不是利润的扣减**。自检动作：看到 salary / interest on capital / interest on drawings 三个词，先问「这笔钱付给企业以外的人了吗」——没有，就进 appropriation account，不进利润表。'
  },
  self: {
    ask: '老师会问：合伙人的资本账户和当期账户为什么必须分开，两者不都是「合伙人在这家企业里的钱」吗？',
    answer: '因为一个是**承诺不动的本金**，一个是**每年在动的结余**，混在一起就再也看不出哪个是哪个。资本账户记初始投入与协议规定不再抽回的增资，它决定利润怎么分（利息按资本算）、决定万一清算时谁先拿钱；当期账户记每年的薪金、利息、分到的利润，以及合伙人取走的钱（drawings），它的余额可以是正的也可以是负的。若合并成一个账户，一年的 drawings 就会悄悄吃掉本金，而报表使用者——包括合伙人自己——无法判断这家企业的资本是在增厚还是被抽空。分开记，等于把「企业有多少本钱」和「今年欠/存合伙人多少」两个问题各自留了答案。'
  },
  en: {
    mis: {
      title: 'Partners’ salaries and interest on capital are expenses, deducted before profit is shared',
      think: 'A partner draws $1 000 a month — that is a salary, salaries are expenses, so deduct it first and then split what is left. That is only fair, and it shows what the business really earned.',
      why: 'The intuition borrows a correct analogy: an employee’s wages are certainly an expense, deducted above the profit line. A partner working and drawing money looks identical to an employee being paid, and the bank statement looks identical too, so why should accounting treat it differently? Arithmetically "deduct, then split" also feels natural: first establish a distributable profit, then distribute it.',
      breaks: 'Profit for the year is $40 000; the agreement gives A a salary of $12 000 and B $8 000, with the remainder shared 1:1. Treated as expenses: profit for the year becomes $20 000 and each partner takes $10 000, so A receives $10 000. Correctly: profit for the year stays $40 000, and the **appropriation account** gives salaries of $12 000 and $8 000 first, then splits the remaining $20 000 equally, so A receives $22 000 and B $18 000. Two errors follow: profit for the year is understated by $20 000 (the business’s earning power is artificially suppressed) and A’s current account is $12 000 short. Marks are lost separately on profit for the year, the two appropriation lines, and the partners’ current accounts.',
      fix: 'One line: **partners are not outsiders — what they receive is a distribution of profit, not a deduction from it**. Self-check: on sight of salary, interest on capital or interest on drawings, ask "is this money going to someone outside the business?" If not, it belongs in the appropriation account, not the income statement.'
    },
    self: {
      ask: 'A teacher will ask: why must the capital account and the current account of a partner be kept separate, when both are just "the partner’s money in the business"?',
      answer: 'Because one is **capital committed and left alone** and the other is **a balance that moves every year**, and merging them destroys the ability to tell which is which. The capital account holds the original contribution and any permanent increase, and it is what interest on capital and any sharing on dissolution are measured against; the current account holds each year’s salary, interest, share of profit and drawings, and its balance may be positive or negative. Merge them and a year of heavy drawings quietly eats the capital, while no reader — including the partners themselves — can tell whether the business is being strengthened or drained. Kept apart, the two questions "how much is invested" and "how much is owed to or by each partner this year" each keep an answer.'
    }
  }
},

/* ==================== 第 17 章 · 有限公司 ==================== */
17: {
  mis: {
    title: '股利是发给股东的钱，所以要当费用从利润里扣',
    think: '「利润 $80 000，今年派了 $20 000 股利，那当然是利润 $60 000；股利付给股东，跟利息付给银行一样，都是钱流出去了，凭什么不进利润表？」',
    why: '这个直觉有一条很硬的类比：利息是费用，利息付给资金提供者；股利也付给资金提供者，两者在现金流上确实难分。而且股利是董事会决定的、有金额、有付款日，看起来就是一项「本年发生的费用」。',
    breaks: 'profit for the year 是 $80 000，本年宣告并支付股利 $20 000。若记成费用：利润表变成 $60 000，retained earnings 只加 $60 000，权益合计少 $20 000——但资产负债表还得平，于是有人去动资产或去动「股本」，账就崩了。正确做法：利润表**不出现股利**，$80 000 全额进 retained earnings，股利在权益变动表里作为**分派**减掉，权益净增 $60 000。丢分点：利润表多出一行股利（这笔凭空多的 $20 000 费用）、retained earnings 结转金额、以及权益合计——三处独立。更深一层：股利若真是费用，利润就被「分多少」影响，而不被「赚多少」决定，这会让利润指标失去意义。',
    fix: '一句话：**股利是对留存收益的分派，不是费用的发生**。自检动作：写完利润表，检查里面有没有「dividend」这个词——出现就是错；股利只允许在权益变动表（或留存收益账户）里出现。'
  },
  self: {
    ask: '老师会问：同样是「给钱给提供资金的人」，利息进利润表、股利不进，这条界线究竟划在什么地方？',
    answer: '划在「这笔钱是取得经营资金的代价，还是经营成果的分配」。借来的钱有合同义务：到期必须付息，不付就违约，利息是使用资金的成本，必须先扣出来才知道企业正常经营赚了多少，所以进利润表。股东的钱不是借的，股本是权益，股利只有在企业赚了钱、董事会宣告之后才存在，而且可以为零，不付也不违约——它是**把已经算出来的利润分出去**，属于所有者之间的事，不是与外部交易的成本。这条界线还保护了指标的可比性：若股利进费用，两家赚得一样多、分红政策不同的公司会显示不同的利润，利润就不再是经营业绩的度量。'
  },
  en: {
    mis: {
      title: 'Dividends are money paid to shareholders, so they are an expense deducted from profit',
      think: 'Profit is $80 000 and we paid a $20 000 dividend, so profit is really $60 000. Dividends go to shareholders, and interest goes to the bank — both are money going out, so why is only one of them in the income statement?',
      why: 'The intuition has a hard analogy behind it: interest is an expense paid to a provider of finance, and a dividend is also paid to providers of finance, and in cash-flow terms the two are hard to tell apart. A dividend is also decided by the board, has a definite amount and a payment date, which makes it look like an expense incurred this year.',
      breaks: 'Profit for the year is $80 000 and a dividend of $20 000 is declared and paid. Recorded as an expense: the income statement shows $60 000, retained earnings rise by only $60 000 and total equity is $20 000 short — but the statement of financial position must still balance, so something has to be forced, either an asset or the share capital, and the accounts collapse. Correctly: **no dividend appears in the income statement**, the whole $80 000 goes to retained earnings, and the dividend is deducted in the statement of changes in equity as an **appropriation**, leaving equity up by $60 000. Three separate marks: an invented dividend expense in the income statement, the amount carried to retained earnings, and total equity. The deeper point: if dividends were expenses, profit would be decided by how much is paid out rather than how much is earned, and the measure would lose its meaning.',
      fix: 'One line: **a dividend is an appropriation of retained earnings, not an expense incurred**. Self-check: after writing the income statement, look for the word "dividend" inside it — if it is there, the answer is wrong; dividends may appear only in the statement of changes in equity or the retained earnings account.'
    },
    self: {
      ask: 'A teacher will ask: both interest and dividends are paid to people who supplied finance, so where exactly is the line that puts interest in the income statement and keeps dividends out?',
      answer: 'The line is between **the cost of obtaining funds to trade with** and **the distribution of the result of trading**. Borrowed money carries a contractual obligation: interest falls due and non-payment is default, so it is the cost of using someone else’s funds and must be deducted before you can say what normal trading earned — hence the income statement. Shareholders’ money is not borrowed. Share capital is equity, a dividend exists only once profit has been made and the board has declared it, it may be nil, and not paying it breaches nothing: it **hands out profit already measured** and is a matter between the owners. The line also protects comparability — if dividends were expenses, two companies earning the same amount with different payout policies would report different profits, and profit would stop measuring performance.'
    }
  }
},

/* ==================== 第 18 章 · 俱乐部与社团 ==================== */
18: {
  mis: {
    title: '俱乐部收到多少会员费，就算多少收入',
    think: '「会员费是收现金的，今年收到 $5 400 就是今年收入 $5 400。俱乐部又不是公司，收付实现制就够用了，何必去算谁欠我、我预收了多少？」',
    why: '这个直觉来自俱乐部「钱进钱出」的日常形象：会费收进来、活动钱花出去，账本就是流水账。而且俱乐部的收支账户确实叫「收入与支出账户」，名字里就带着「收」和「支」，看起来天生就是按现金记的；再加上非营利、不为赚钱，精确到分似乎没必要。',
    breaks: '会员 100 人，年费 $60，本年账面收入 = 100 × $60 = $6 000。实际收到现金 $5 400：其中 $400 是去年欠的（subscriptions in arrears），$200 是明年的（subscriptions in advance），本年还欠 $1 200 未收。按现金记：收入 $5 400，surplus 少 $600，资产负债表漏了 subscriptions in arrears $1 200（资产）与 in advance $200（负债），accumulated fund 也随之错 $600。正确做法：收入 $6 000，未收的 $1 200 列资产、预收的 $200 列负债。丢分点：收支账户的收入行、surplus 金额、以及资产负债表上那两个余额——四处独立。俱乐部规模再小，「已赚到但没收」和「已收但没赚」也不能混成一笔。',
    fix: '一句话：**收支账户用的是权责发生制，名字叫什么不影响记账基础**。自检动作：把会费收据按会员逐个核对「本年是 100 人 × $60」，先写出应收总额，再把未收与预收各挂一处，最后才和银行对账。'
  },
  self: {
    ask: '老师会问：俱乐部明明不追求利润，为什么还要把收支账户做成权责发生制，年末还去调整应收应付？',
    answer: '因为「不追求利润」说的是目的，不是记账方法；而报表要回答的是「这一年会员的会费有没有被如实交代」。俱乐部收的会费是**受托管理的钱**，会员有权知道本年应摊多少、企业有没有把这笔钱用在当年。若按现金记，一次跨年度的会费调整（比如今年涨价、或者大笔预收）会让 surplus 忽高忽低，看起来像管理出了问题，实际只是收款时点挪了；accumulated fund 也会跟着失真，而它正是全体会员共同拥有的净资产。权责发生制在这里的作用不是算利润，而是让「本年该认多少」与「实际收了多少」分开呈现，谁欠、谁预付一目了然。'
  },
  en: {
    mis: {
      title: 'A club’s income is whatever subscription money it received',
      think: 'Subscriptions come in as cash, so $5 400 received this year is $5 400 of income. A club is not a company — a cash basis is good enough, and why bother working out who owes us or what we have taken in advance?',
      why: 'The intuition follows the everyday picture of a club: money in, money out, and the book is a record of the flow. The club’s account is even called a receipts and payments account, so it seems built on cash by its very name; and since a club is non-profit and not chasing profit, precision to the last dollar feels unnecessary.',
      breaks: 'There are 100 members paying $60 a year, so this year’s income is 100 × $60 = $6 000. Cash received was $5 400: $400 of it relates to last year (subscriptions in arrears), $200 to next year (subscriptions in advance), and $1 200 of this year is still outstanding. On a cash basis income is $5 400, the surplus is $600 too low, the statement of financial position omits $1 200 of subscriptions in arrears (an asset) and $200 in advance (a liability), and the accumulated fund is wrong by $600 as a result. Correctly: income $6 000, with $1 200 as an asset and $200 as a liability. Four separate marks: the income line, the surplus, and the two balances. However small the club, "earned but not received" and "received but not earned" cannot be lumped into one figure.',
      fix: 'One line: **the receipts and payments account is prepared on an accruals basis — its name does not decide its basis**. Self-check: build the subscription figure member by member as "100 members × $60", write down the total due first, then post the amounts outstanding and in advance separately, and only then reconcile to the bank.'
    },
    self: {
      ask: 'A teacher will ask: a club is not trying to make a profit, so why prepare the account on an accruals basis and adjust for receivables and payables at the year end?',
      answer: 'Because "not seeking profit" describes the purpose, not the method of accounting — and the account has to answer whether this year’s subscriptions have been honestly accounted for. Members’ subscriptions are **money held on trust**, and members are entitled to know how much belongs to this year and whether it was spent on this year. On a cash basis, one timing shift — a subscription increase or a large payment in advance — makes the surplus jump about and look like mismanagement when only the receipt date moved, and the accumulated fund is distorted with it, even though that fund is the net worth all members collectively own. Accruals here are not about measuring profit: they separate "what this year is entitled to" from "what has actually been collected", so that who owes and who has prepaid is visible at a glance.'
    }
  }
}
});
