/* ============================================================
   questions-x3.js — 双语新题 · 第 10–14 章
   资本性支出 / 折旧 / 应计与预付 / 坏账 / 存货与销售成本
   每题自带内联 en：题干、选项（仅 mcq）、解析全双语。
   ============================================================ */
window.QUESTIONS = (window.QUESTIONS || []).concat([

/* ---------------- Ch 10 · 资本性支出与收益性支出 ---------------- */
{ id: 'x3-01', ch: 10, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '某企业发生下列支出，哪一项属于资本性支出（capital expenditure）？',
  options: [
    '每年为厂房外墙重新粉刷一次',
    '送货货车的年度保险费',
    '为仓库加装自动喷淋系统，既符合新的消防法规，又延长了仓库的使用年限',
    '更换办公室中磨损的座椅'],
  answer: 2,
  explain: '判断标准是：这笔支出是否**延长资产使用年限、提高产能或改善资产质量**。加装喷淋系统既延长仓库年限又提升合规价值，应计入仓库成本，并在以后年度折旧。其余三项只维持日常运营，属于收益性支出。',
  en: { stem: 'A business incurs the following payments. Which one is capital expenditure?',
    options: [
      'Repainting the factory exterior once a year',
      'The annual insurance of the delivery van',
      'Fitting an automatic sprinkler system to the warehouse, which meets the new fire regulations and extends the warehouse’s useful life',
      'Replacing worn chairs in the office'],
    explain: 'The test is whether the spending **extends the asset’s useful life, increases its capacity or improves its quality**. The sprinkler system does both, so it is capitalised in the cost of the warehouse and depreciated in later years. The other three only keep the business running day to day, so they are revenue expenditure.' } },

{ id: 'x3-02', ch: 10, type: 'numeric', paper: 'P2', level: 3, lang: 'zh', prefix: '$',
  stem: '企业将 $24,000 的机器购置支出误记为「修理费」。该机器若正确入账，按直线法每年应计提折旧 $3,000。这项错误使本年利润低估了多少？',
  answer: 21000,
  explain: '费用虚增 24,000 → 利润被低估 24,000；但机器若正确资本化，本年还要计提折旧 3,000，利润又会减少 3,000。净影响 = 24,000 − 3,000 = **$21,000**（利润低估）。只答 24,000 就漏掉了折旧。',
  en: { stem: 'A business wrongly records $24,000 spent on a machine as repairs. If the machine had been capitalised, straight-line depreciation would have been $3,000 a year. By how much is this year’s profit understated?',
    explain: 'Expenses are overstated by 24,000, so profit is understated by 24,000. But if the machine had been capitalised, depreciation of 3,000 would also have been charged, reducing profit by 3,000. Net effect = 24,000 − 3,000 = **$21,000** understatement. Answering only 24,000 ignores depreciation.' } },

{ id: 'x3-03', ch: 10, type: 'journal', paper: 'P2', level: 2, lang: 'zh',
  stem: '企业以银行转账购入一台机器，买价 $18,000，另支付运输费与安装费共 $2,000，全部计入机器成本。请编制分录。',
  accounts: ['机器 Machinery', '银行 Bank', '运输费 Carriage', '修理费 Repairs', '现金 Cash', '折旧费用 Depreciation expense'],
  entries: [{ a: '机器 Machinery', s: 'dr', v: 20000 }, { a: '银行 Bank', s: 'cr', v: 20000 }],
  explain: '买价 18,000 + 运输安装 2,000 = 20,000，全部资本化。运输与安装是使资产达到**可使用状态**的必要支出，不能单独作为费用。资产增加记借，银行减少记贷。',
  en: { stem: 'A business buys a machine by bank transfer for $18,000 and pays $2,000 in total for carriage and installation, all capitalised in the cost of the machine. Prepare the journal entry.',
    explain: 'Purchase price 18,000 + carriage and installation 2,000 = 20,000, all capitalised. Carriage and installation are necessary to bring the asset to its **usable condition**, so they cannot be expensed separately. The asset increases (debit) and the bank decreases (credit).' } },

{ id: 'x3-04', ch: 10, type: 'tf', paper: 'P1', level: 1, lang: 'zh',
  stem: '企业出售旧机器所得的款项应作为收入计入本年利润表。',
  answer: false,
  explain: '错。出售非流动资产所得属于**资本性收入（capital receipt）**，不直接进利润表；只有「售价 − 账面净值」的**处置损益**才计入利润表。',
  en: { stem: 'Money received from selling an old machine should be recorded as income in this year’s income statement.',
    explain: 'False. Money from selling a non-current asset is a **capital receipt** and does not go into the income statement. Only the **profit or loss on disposal** (proceeds minus net book value) is reported there.' } },

/* ---------------- Ch 11 · 折旧 ---------------- */
{ id: 'x3-05', ch: 11, type: 'mcq', paper: 'P1', level: 1, lang: 'zh',
  stem: '一台机器成本 $50,000，预计使用 4 年，残值 $2,000，采用直线法。第 1 年的折旧额是多少？',
  options: ['$12,000', '$12,500', '$10,000', '$2,000'],
  answer: 0,
  explain: '直线法 =（成本 − 残值）÷ 使用年限 =（50,000 − 2,000）÷ 4 = 48,000 ÷ 4 = **$12,000**。若忘记扣残值，就会错选 12,500。',
  en: { stem: 'A machine costs $50,000, has an estimated useful life of 4 years and a residual value of $2,000. Straight-line depreciation is used. What is the depreciation charge for year 1?',
    options: ['$12,000', '$12,500', '$10,000', '$2,000'],
    explain: 'Straight line = (cost − residual value) ÷ useful life = (50,000 − 2,000) ÷ 4 = 48,000 ÷ 4 = **$12,000**. Forgetting the residual value gives the wrong answer of 12,500.' } },

{ id: 'x3-06', ch: 11, type: 'numeric', paper: 'P2', level: 2, lang: 'zh', prefix: '$',
  stem: '一台机器成本 $36,000，残值 $6,000，预计使用 5 年，采用直线法。第 3 年末的账面净值是多少？',
  answer: 18000,
  explain: '年折旧 =（36,000 − 6,000）÷ 5 = 30,000 ÷ 5 = 6,000。3 年累计折旧 = 6,000 × 3 = 18,000。第 3 年末账面净值 = 36,000 − 18,000 = **$18,000**。',
  en: { stem: 'A machine costs $36,000, has a residual value of $6,000 and an estimated useful life of 5 years. Straight-line depreciation is used. What is the net book value at the end of year 3?',
    explain: 'Annual depreciation = (36,000 − 6,000) ÷ 5 = 30,000 ÷ 5 = 6,000. Accumulated depreciation after 3 years = 6,000 × 3 = 18,000. Net book value = 36,000 − 18,000 = **$18,000**.' } },

{ id: 'x3-07', ch: 11, type: 'numeric', paper: 'P2', level: 3, lang: 'zh', prefix: '$',
  stem: '设备成本 $80,000，按余额递减法每年计提 20%。第 2 年的折旧额是多少？',
  answer: 12800,
  explain: '第 1 年折旧 = 80,000 × 20% = 16,000，年末账面净值 = 80,000 − 16,000 = 64,000。第 2 年折旧 = 64,000 × 20% = **$12,800**。余额递减法的基数永远是**上年末净值**，不是原价。',
  en: { stem: 'Equipment costing $80,000 is depreciated at 20% a year using the reducing balance method. What is the depreciation charge for year 2?',
    explain: 'Year 1 charge = 80,000 × 20% = 16,000, so net book value becomes 80,000 − 16,000 = 64,000. Year 2 charge = 64,000 × 20% = **$12,800**. The reducing balance method always applies the rate to the **previous year’s net book value**, not to cost.' } },

{ id: 'x3-08', ch: 11, type: 'table', paper: 'P2', level: 3, lang: 'zh',
  stem: '一台机器成本 $40,000，残值 $4,000，预计使用 4 年，采用直线法。请补全折旧计算表。',
  head: ['项目', '金额 ($)'],
  rows: [
    { type: 'row', cells: [{ t: '年折旧额（直线法）' }, { in: 9000 }] },
    { type: 'row', cells: [{ t: '第 2 年末累计折旧' }, { in: 18000 }] },
    { type: 'row', cells: [{ t: '第 2 年末账面净值' }, { in: 22000 }] },
    { type: 'total', cells: [{ t: '第 4 年末账面净值' }, { in: 4000 }] }
  ],
  explain: '年折旧 =（40,000 − 4,000）÷ 4 = 9,000。第 2 年末累计折旧 = 9,000 × 2 = 18,000，账面净值 = 40,000 − 18,000 = 22,000。第 4 年末累计折旧 = 9,000 × 4 = 36,000，账面净值 = 40,000 − 36,000 = 4,000，正好等于残值——这是直线法的验算点。',
  en: { stem: 'A machine costs $40,000, has a residual value of $4,000 and an estimated useful life of 4 years. Straight-line depreciation is used. Complete the depreciation table.',
    explain: 'Annual depreciation = (40,000 − 4,000) ÷ 4 = 9,000. At the end of year 2 accumulated depreciation is 9,000 × 2 = 18,000 and net book value is 40,000 − 18,000 = 22,000. At the end of year 4 accumulated depreciation is 36,000, so net book value is 4,000 — exactly the residual value, which is the check for the straight-line method.' } },

/* ---------------- Ch 12 · 应计与预付 ---------------- */
{ id: 'x3-09', ch: 12, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '年初预付保险费 $2,400，覆盖本年 6 个月；后来又支付 $3,600，覆盖 12 个月，其中有 6 个月属于下一年。年末应列示的预付保险费是多少？',
  options: ['$3,600', '$2,400', '$1,200', '$1,800'],
  answer: 3,
  explain: '年初预付的 2,400 覆盖本年 6 个月，年内已全部耗用，年末余额为 0。新付的 3,600 覆盖 12 个月，每月 3,600 ÷ 12 = 300；其中 6 个月属于下一年，故年末预付 = 300 × 6 = **$1,800**。',
  en: { stem: 'Insurance prepaid at the start of the year was $2,400, covering 6 months of this year. A further $3,600 was paid, covering 12 months, of which 6 months fall in the next year. What is the prepaid insurance at the year end?',
    options: ['$3,600', '$2,400', '$1,200', '$1,800'],
    explain: 'The opening prepayment of 2,400 covered 6 months of this year and has been fully used, so its balance is zero. The new 3,600 covers 12 months, i.e. 3,600 ÷ 12 = 300 a month; 6 months relate to next year, so prepaid insurance = 300 × 6 = **$1,800**.' } },

{ id: 'x3-10', ch: 12, type: 'numeric', paper: 'P2', level: 2, lang: 'zh', prefix: '$',
  stem: '本年已付水电费 $9,600；年初应计 $700；年末应计 $1,100。本年利润表中应列示的水电费是多少？',
  answer: 10000,
  explain: '权责发生制下：本年费用 = 已付 9,600 + 年末应计 1,100 − 年初应计 700 = **$10,000**。年初应计属于去年费用、今年才付款，必须扣掉，否则会重复计入。',
  en: { stem: 'Utilities paid during the year were $9,600; utilities accrued at the start of the year were $700 and accrued at the end were $1,100. What amount should appear in this year’s income statement?',
    explain: 'On an accruals basis: expense = paid 9,600 + accrued at the end 1,100 − accrued at the start 700 = **$10,000**. The opening accrual was last year’s expense paid this year, so it must be deducted to avoid double counting.' } },

{ id: 'x3-11', ch: 12, type: 'numeric', paper: 'P2', level: 3, lang: 'zh', prefix: '$',
  stem: '企业共收到租金 $24,000，其中 $4,000 属于下一年度；另有本年已赚取但尚未收到的租金 $2,500。本年利润表应确认的租金收入是多少？',
  answer: 22500,
  explain: '本年收入 = 已收 24,000 − 预收（属于下年）4,000 + 应计（本年已赚未收）2,500 = **$22,500**。预收收入是负债，应计收入是资产，两者方向相反。',
  en: { stem: 'Rent received totalled $24,000, of which $4,000 relates to next year; a further $2,500 was earned this year but not yet received. What rent income should be recognised in this year’s income statement?',
    explain: 'Income for the year = received 24,000 − income in advance (next year) 4,000 + accrued income (earned, not received) 2,500 = **$22,500**. Income in advance is a liability while accrued income is an asset, so they move in opposite directions.' } },

{ id: 'x3-12', ch: 12, type: 'journal', paper: 'P2', level: 2, lang: 'zh',
  stem: '年末确认本年已发生但尚未支付的水电费 $1,100。请编制调整分录。',
  accounts: ['水电费 Utilities', '应计费用 Accrued expenses', '预付费用 Prepaid expenses', '现金 Cash', '银行 Bank'],
  entries: [{ a: '水电费 Utilities', s: 'dr', v: 1100 }, { a: '应计费用 Accrued expenses', s: 'cr', v: 1100 }],
  explain: '费用增加记借；尚未付款形成负债，应计费用增加记贷。**不能贷记银行**——钱还没付。下年实际付款时借应计费用、贷银行，不再重复计入费用。',
  en: { stem: 'At the year end it is confirmed that $1,100 of utilities relates to this year but is still unpaid. Prepare the adjusting journal entry.',
    explain: 'The expense increases (debit) and an unpaid amount creates a liability, so accrued expenses are credited. **Do not credit the bank** — no money has been paid yet. When payment is made next year, debit accrued expenses and credit the bank, and the expense is not charged twice.' } },

/* ---------------- Ch 13 · 坏账 ---------------- */
{ id: 'x3-13', ch: 13, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '年末应收账款 $80,000；坏账准备年初余额 $2,400，年末按应收账款的 5% 计提。本年应计入利润表的坏账准备金额是多少？',
  options: ['$4,000', '$1,600', '$2,400', '$800'],
  answer: 1,
  explain: '年末应有准备 = 80,000 × 5% = 4,000。年初已有 2,400，本年只需补提 4,000 − 2,400 = **$1,600**。利润表只计**变动额**，不是全额 4,000。',
  en: { stem: 'Trade receivables at the year end are $80,000. The allowance for irrecoverable debts opened at $2,400 and is to be set at 5% of trade receivables. What amount is charged to this year’s income statement?',
    options: ['$4,000', '$1,600', '$2,400', '$800'],
    explain: 'Required allowance = 80,000 × 5% = 4,000. The opening balance is already 2,400, so only 4,000 − 2,400 = **$1,600** is charged. The income statement takes the **movement**, not the full 4,000.' } },

{ id: 'x3-14', ch: 13, type: 'numeric', paper: 'P2', level: 3, lang: 'zh', prefix: '$',
  stem: '年初应收账款 $50,000；本年注销坏账 $2,000，年末应收账款余额为 $48,000；坏账准备年初余额为零，年末按应收账款余额的 3% 计提。本年应计入利润表的坏账费用总额是多少？',
  answer: 3440,
  explain: '注销坏账 = 2,000（直接进利润表）。年末应有准备 = 48,000 × 3% = 1,440；年初准备为 0，故补提 1,440。坏账费用总额 = 2,000 + 1,440 = **$3,440**。注意两部分都要加，只答 1,440 或只答 2,000 都不完整。',
  en: { stem: 'Trade receivables at the start of the year were $50,000. Bad debts of $2,000 were written off during the year, leaving $48,000 at the year end. The allowance for irrecoverable debts opened at zero and is set at 3% of trade receivables. What is the total bad debts expense in this year’s income statement?',
    explain: 'Write-off = 2,000 charged directly. Required allowance = 48,000 × 3% = 1,440, and since the opening allowance was zero the whole 1,440 is charged. Total expense = 2,000 + 1,440 = **$3,440**. Both parts must be added; answering 1,440 or 2,000 alone is incomplete.' } },

{ id: 'x3-15', ch: 13, type: 'tf', paper: 'P1', level: 2, lang: 'zh',
  stem: '以前年度已注销的坏账本年又收回时，应贷记「坏账收回」账户，并增加本年利润。',
  answer: true,
  explain: '对。收回时借记银行或现金，贷记「坏账收回」（irrecoverable debts recovered）。该账户属于收入类，会增加本年利润——尽管这笔销售实际发生在以前年度。',
  en: { stem: 'When a bad debt written off in an earlier year is recovered this year, the amount is credited to an irrecoverable debts recovered account and increases this year’s profit.',
    explain: 'True. Debit the bank or cash and credit irrecoverable debts recovered. That account is income, so it increases this year’s profit, even though the original sale took place in an earlier year.' } },

{ id: 'x3-16', ch: 13, type: 'fill', paper: 'P1', level: 1, lang: 'zh',
  stem: '坏账是已确定无法收回、直接 {{1}} 的金额；坏账准备是按应收账款余额 {{2}} 可能收不回的部分，在资产负债表上作为应收账款的 {{3}}。',
  answers: [['注销', '冲销', 'write off', 'written off'], ['估计', '估算', 'estimate', 'estimated'], ['减项', '备抵', 'deduction', 'contra']],
  explain: '坏账针对具体客户、金额确定，直接注销应收账款；坏账准备按比例**估计**，不冲销具体账户，而是作为应收账款的**减项**在报表中扣除。',
  en: { stem: 'A bad debt is an amount that is definitely irrecoverable and is {{1}} directly. An allowance is an {{2}} of the part of trade receivables that may not be collected, and appears in the statement of financial position as a {{3}} against trade receivables.',
    explain: 'A bad debt relates to a specific customer and a known amount, so it is written off against trade receivables. An allowance is an **estimate** based on experience; it does not cancel any customer’s account but is shown as a **deduction** from trade receivables.' } },

/* ---------------- Ch 14 · 存货与销售成本 ---------------- */
{ id: 'x3-17', ch: 14, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '一批存货成本 $12,000，估计售价 $10,000，销售前还需支付销售费用 $1,500。按「成本与可变现净值孰低」计价，该批存货应列示为多少？',
  options: ['$8,500', '$10,000', '$12,000', '$11,500'],
  answer: 0,
  explain: '可变现净值 NRV = 估计售价 10,000 − 销售费用 1,500 = 8,500。成本 12,000 与 NRV 8,500 取**较低者**，列示 **$8,500**，差额 3,500 作为存货减值计入本年利润表。',
  en: { stem: 'A batch of inventory cost $12,000, has an estimated selling price of $10,000 and would cost $1,500 to sell. Applying the lower of cost and net realisable value, at what amount should the inventory be shown?',
    options: ['$8,500', '$10,000', '$12,000', '$11,500'],
    explain: 'NRV = selling price 10,000 − selling costs 1,500 = 8,500. The **lower** of cost 12,000 and NRV 8,500 is **$8,500**, and the 3,500 difference is an inventory write-down charged to this year’s income statement.' } },

{ id: 'x3-18', ch: 14, type: 'mcq', paper: 'P2', level: 2, lang: 'zh',
  stem: '企业期初存货 $20,000，本年采购 $150,000，采购退货 $5,000，进货运费 $4,000，期末存货 $18,000。销售成本是多少？',
  options: ['$156,000', '$147,000', '$169,000', '$151,000'],
  answer: 3,
  explain: '净采购 = 150,000 − 5,000 = 145,000。销售成本 = 期初 20,000 + 净采购 145,000 + 进货运费 4,000 − 期末 18,000 = **$151,000**。三个错项分别对应三种常见错误：漏减退货得 156,000、漏加运费得 147,000、忘记减期末存货得 169,000。',
  en: { stem: 'Opening inventory $20,000; purchases $150,000; purchases returns $5,000; carriage inwards $4,000; closing inventory $18,000. What is the cost of sales?',
    options: ['$156,000', '$147,000', '$169,000', '$151,000'],
    explain: 'Net purchases = 150,000 − 5,000 = 145,000. Cost of sales = opening 20,000 + net purchases 145,000 + carriage inwards 4,000 − closing 18,000 = **$151,000**. The three wrong options match the three common errors: ignoring returns gives 156,000, omitting carriage gives 147,000, and forgetting closing inventory gives 169,000.' } },

{ id: 'x3-19', ch: 14, type: 'numeric', paper: 'P2', level: 2, lang: 'zh', prefix: '$',
  stem: '期初存货 200 件，单价 $8；本年购入 300 件，单价 $10；本年售出 400 件。采用先进先出法（FIFO），本期销售成本是多少？',
  answer: 3600,
  explain: 'FIFO 假设先购入的先售出：先卖期初 200 件 × $8 = 1,600，再卖本年购入的 200 件 × $10 = 2,000，销售成本 = 1,600 + 2,000 = **$3,600**。期末剩 100 件 × $10 = 1,000。验算：3,600 + 1,000 = 4,600 = 总成本（1,600 + 3,000）。',
  en: { stem: 'Opening inventory was 200 units at $8 each; 300 units were bought during the year at $10 each and 400 units were sold. Using FIFO, what is the cost of sales for the year?',
    explain: 'FIFO assumes the oldest units are sold first: 200 units × $8 = 1,600, then 200 units × $10 = 2,000, so cost of sales = 1,600 + 2,000 = **$3,600**. Closing inventory is 100 units × $10 = 1,000. Check: 3,600 + 1,000 = 4,600 = total cost of goods available (1,600 + 3,000).' } },

{ id: 'x3-20', ch: 14, type: 'match', paper: 'P1', level: 2, lang: 'zh',
  stem: '把存货相关的概念与解释配对。',
  pairs: [
    ['先进先出法 FIFO', '假设先购入的存货先售出，期末存货按最近进价计价'],
    ['加权平均法 AVCO', '每次购入后重新计算平均单价'],
    ['可变现净值 NRV', '估计售价减去完工与销售所需的费用'],
    ['成本与可变现净值孰低', '期末存货按两者中较低者计价'],
    ['存货盘点', '年末实地清点数量以确定期末存货']
  ],
  explain: '这五个概念构成存货计价的完整链条：先**盘点**确定数量 → 选 FIFO 或 AVCO 计价 → 与 **NRV** 比较 → 按**孰低**原则列示。任何一步出错都会同时扭曲销售成本、利润与资产。',
  en: { stem: 'Match each inventory term with its explanation.',
    pairs: [
      ['FIFO', 'Assumes the oldest goods are sold first, so closing inventory is valued at the most recent prices'],
      ['AVCO', 'A new average unit cost is calculated after every purchase'],
      ['Net realisable value', 'Estimated selling price less the costs needed to complete and sell'],
      ['Lower of cost and NRV', 'Closing inventory is valued at the lower of the two figures'],
      ['Inventory count', 'A physical count at the year end to establish closing inventory']
    ],
    explain: 'These five ideas form the inventory valuation chain: **count** the units, value them using FIFO or AVCO, compare with **NRV**, and report the **lower** figure. An error at any step distorts cost of sales, profit and assets together.' } }

]);
