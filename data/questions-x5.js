/* ============================================================
   questions-x5.js — 第 20–24 章 双语新题（20 题）
   第 20 章 不完整记录 · 第 21 章 会计比率 · 第 22 章 报表解读
   第 23 章 现金流量表 · 第 24 章 报表的局限
   每道题自带 en 字段：题干、选项、解析均双语。
   ============================================================ */
window.QUESTIONS = (window.QUESTIONS || []).concat([

/* ---------------- Ch 20 不完整记录 ---------------- */
{ id: 'x5-01', ch: 20, type: 'numeric', paper: 'P2', level: 3, lang: 'zh', prefix: '$',
  stem: '年初资本 $52,000，年末资本 $71,500，本年提款 $14,000，年内追加投资 $6,000。本年利润是多少？',
  answer: 27500,
  explain: '利润 = 年末资本 − 年初资本 + 提款 − 追加投资 = 71,500 − 52,000 + 14,000 − 6,000 = **$27,500**。提款加回（它不是费用），追加投资减去（它不是利润）。',
  en: { stem: 'Opening capital $52,000; closing capital $71,500; drawings during the year $14,000; additional capital introduced $6,000. What is the profit for the year?',
    explain: 'Profit = 71,500 − 52,000 + 14,000 − 6,000 = **$27,500**. Drawings are added back (they are not an expense) and additional capital is deducted (it is not profit).' } },

{ id: 'x5-02', ch: 20, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '某企业毛利率为 25%，本年销售成本为 $90,000。本年销售是多少？',
  options: ['$112,500', '$135,000', '$120,000', '$90,000'],
  answer: 2,
  explain: '毛利率 25% 说明成本占销售的 75%，销售 = 90,000 ÷ 0.75 = **$120,000**。$112,500 是把 25% 误当成加成率（90,000 × 1.25）算出的典型错误答案。',
  en: { stem: 'A business has a gross margin of 25% and cost of sales of $90,000 for the year. What are the sales?',
    options: ['$112,500', '$135,000', '$120,000', '$90,000'],
    explain: 'A 25% gross margin means cost of sales is 75% of sales, so sales = 90,000 ÷ 0.75 = **$120,000**. $112,500 is the classic error of treating 25% as a mark-up (90,000 × 1.25).' } },

{ id: 'x5-03', ch: 20, type: 'table', paper: 'P2', level: 3, lang: 'zh',
  stem: '编制年末财务状况表并计算资本：房屋 $120,000、存货 $18,000、应收账款 $24,000、银行存款 $6,000、库存现金 $1,000；应付账款 $21,000、长期银行借款 $30,000、应计费用 $2,000。',
  head: ['项目', '金额'],
  rows: [
    { type: 'sec', label: '资产' },
    { type: 'row', cells: [{ t: '房屋' }, { n: '120,000' }] },
    { type: 'row', cells: [{ t: '存货' }, { n: '18,000' }] },
    { type: 'row', cells: [{ t: '应收账款' }, { n: '24,000' }] },
    { type: 'row', cells: [{ t: '银行存款' }, { n: '6,000' }] },
    { type: 'row', cells: [{ t: '库存现金' }, { n: '1,000' }] },
    { type: 'total', cells: [{ t: '资产合计' }, { in: 169000 }] },
    { type: 'sec', label: '负债' },
    { type: 'row', cells: [{ t: '应付账款' }, { n: '21,000' }] },
    { type: 'row', cells: [{ t: '长期银行借款' }, { n: '30,000' }] },
    { type: 'row', cells: [{ t: '应计费用' }, { n: '2,000' }] },
    { type: 'total', cells: [{ t: '负债合计' }, { in: 53000 }] },
    { type: 'total', cells: [{ t: '年末资本（资产 − 负债）' }, { in: 116000 }] }
  ],
  explain: '资产 = 120,000 + 18,000 + 24,000 + 6,000 + 1,000 = 169,000；负债 = 21,000 + 30,000 + 2,000 = 53,000；资本 = 169,000 − 53,000 = **$116,000**。不完整记录下，资本只能这样倒推。',
  en: { stem: 'Prepare a year-end statement of affairs and calculate capital: premises $120,000; inventory $18,000; trade receivables $24,000; bank $6,000; cash $1,000; trade payables $21,000; long-term bank loan $30,000; accrued expenses $2,000.',
    explain: 'Assets = 120,000 + 18,000 + 24,000 + 6,000 + 1,000 = 169,000. Liabilities = 21,000 + 30,000 + 2,000 = 53,000. Capital = 169,000 − 53,000 = **$116,000**. With incomplete records this is the only way to derive capital.' } },

{ id: 'x5-04', ch: 20, type: 'tf', paper: 'P1', level: 1, lang: 'zh',
  stem: '编制财务状况表时，业主的私人房屋与私人汽车也应计入企业资产，因为业主与企业不可分割。',
  answer: false,
  explain: '错。**会计主体概念**要求把企业与业主分开：私人资产不属于企业，只有业主真正投入企业的资源才计入资本。把私人物品混入企业账，会虚增资产与资本。',
  en: { stem: 'When preparing a statement of affairs, the owner private house and private car should be included as business assets because the owner and the business are inseparable.',
    explain: 'False. The **business entity** concept separates the owner from the business. Private assets are not business assets; only resources actually introduced into the business count as capital. Mixing them in overstates both assets and capital.' } },

/* ---------------- Ch 21 会计比率 ---------------- */
{ id: 'x5-05', ch: 21, type: 'numeric', paper: 'P2', level: 2, lang: 'zh', tol: 0.2,
  stem: '营业利润 $84,000；所有者权益 $300,000；非流动负债 $120,000。运用资本回报率（ROCE）是多少（%）？',
  answer: 20,
  explain: '运用资本 = 权益 300,000 + 非流动负债 120,000 = 420,000；ROCE = 84,000 ÷ 420,000 = **20%**。分母必须是长期资金总额，只用权益会算成 28%。',
  en: { stem: 'Operating profit $84,000; owners equity $300,000; non-current liabilities $120,000. What is the return on capital employed (ROCE) in %?',
    explain: 'Capital employed = 300,000 + 120,000 = 420,000. ROCE = 84,000 ÷ 420,000 = **20%**. The denominator must be total long-term funds; using equity alone would wrongly give 28%.' } },

{ id: 'x5-06', ch: 21, type: 'numeric', paper: 'P2', level: 2, lang: 'zh', tol: 0.05,
  stem: '流动资产 $150,000（其中存货 $60,000），流动负债 $60,000。速动比率（acid test）是多少？',
  answer: 1.5,
  explain: '速动比率 = (150,000 − 60,000) ÷ 60,000 = **1.5 : 1**。速动资产要剔除存货——存货变现最慢、最不确定，这正是它与流动比率的唯一区别。',
  en: { stem: 'Current assets $150,000 (including inventory $60,000); current liabilities $60,000. What is the acid test ratio?',
    explain: 'Acid test = (150,000 − 60,000) ÷ 60,000 = **1.5 : 1**. Inventory is excluded because it is the slowest and least certain current asset to turn into cash; that is the only difference from the current ratio.' } },

{ id: 'x5-07', ch: 21, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '某企业流动比率为 2 : 1。若用银行存款偿还一笔应付账款，流动比率将？',
  options: ['下降', '上升', '不变', '先升后降'],
  answer: 1,
  explain: '用银行存款还债，流动资产与流动负债**同时减少相同金额**。比率大于 1 时，分子分母同减一个数会使比率**上升**：200 ÷ 100 = 2，还 50 后 150 ÷ 50 = 3。',
  en: { stem: 'A business has a current ratio of 2 : 1. If it pays a trade payable by bank transfer, the current ratio will:',
    options: ['fall', 'rise', 'stay the same', 'rise then fall'],
    explain: 'Paying a payable reduces current assets and current liabilities by the **same amount**. When the ratio is above 1, subtracting the same amount from both makes it **rise**: 200 ÷ 100 = 2, then 150 ÷ 50 = 3.' } },

{ id: 'x5-08', ch: 21, type: 'fill', paper: 'P1', level: 2, lang: 'zh',
  stem: '剔除存货后的短期偿债能力比率称为 {{1}} 比率；ROCE 的分母是 {{2}}；毛利率的分母是 {{3}}。',
  answers: [['速动', '酸性测试', 'acid test'], ['运用资本', '资本运用', 'capital employed'], ['销售', '销售额', 'sales']],
  explain: '速动比率 =（流动资产 − 存货）÷ 流动负债；ROCE = 营业利润 ÷ 运用资本；毛利率 = 毛利 ÷ 销售。三个分母各不相同，最易混淆。',
  en: { stem: 'The short-term solvency ratio that excludes inventory is the {{1}} ratio; the denominator of ROCE is {{2}}; the denominator of the gross margin is {{3}}.',
    explain: 'Acid test = (current assets − inventory) ÷ current liabilities; ROCE = operating profit ÷ capital employed; gross margin = gross profit ÷ sales. Three different denominators, and they are the easiest to mix up.' } },

/* ---------------- Ch 22 报表解读 ---------------- */
{ id: 'x5-09', ch: 22, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '下列哪一项最可能使企业的毛利率下降？',
  options: ['供应商提高供货价，而售价无法上调', '企业提高售价', '供应商降低供货价', '企业削减广告支出'],
  answer: 0,
  explain: '毛利率 = 毛利 ÷ 销售。进货成本上升而售价不变，毛利被压缩，毛利率下降。提高售价、降低进价都会提高毛利率；广告费属于运营费用，只影响净利率，不影响毛利率。',
  en: { stem: 'Which of the following is most likely to reduce the gross margin?',
    options: ['A supplier raises prices and the selling price cannot be increased', 'The business raises its selling prices', 'A supplier cuts its prices', 'The business cuts advertising spending'],
    explain: 'Gross margin = gross profit ÷ sales. If purchase costs rise while selling prices stay the same, gross profit is squeezed and the margin falls. Raising prices or cutting purchase costs raises the margin; advertising is an operating expense, so it affects the net margin, not the gross margin.' } },

{ id: 'x5-10', ch: 22, type: 'numeric', paper: 'P2', level: 2, lang: 'zh', tol: 0.2,
  stem: '某商品成本 $80,000，按 25% 的加成率（mark-up）定价。其毛利率（margin）是多少（%）？',
  answer: 20,
  explain: '毛利 = 80,000 × 25% = 20,000；售价 = 80,000 + 20,000 = 100,000；毛利率 = 20,000 ÷ 100,000 = **20%**。加成率的分母是成本，毛利率的分母是售价，所以同一笔毛利，mark-up 总是大于 margin。',
  en: { stem: 'Goods costing $80,000 are priced at a mark-up of 25%. What is the gross margin in %?',
    explain: 'Gross profit = 80,000 × 25% = 20,000. Selling price = 80,000 + 20,000 = 100,000. Margin = 20,000 ÷ 100,000 = **20%**. Mark-up uses cost as the denominator and margin uses selling price, so for the same gross profit the mark-up is always the larger figure.' } },

{ id: 'x5-11', ch: 22, type: 'short', paper: 'P2', marks: 4, level: 4, lang: 'zh',
  stem: '两家同行业企业的 ROCE 都是 15%，但一家靠「高毛利、低周转」，另一家靠「低毛利、高周转」。请说明这一差异对分析意味着什么，并指出还应关注哪些信息。',
  keywords: ['经营模式', '周转', '风险', '可持续', '负债', '趋势'],
  model: '① ROCE 相同而**驱动因素不同**：前者是「高利润、低销量」，客户群较小、单位售价高，一旦需求下滑或竞争者降价，利润波动更大；后者是「薄利多销」，抗价格战能力强，但对销量与成本控制更敏感。② 所以 **ROCE 相同不代表风险相同**，还要看利润的**稳定性与可持续性**。③ 需要补充的信息：毛利率与净利率的差距（费用控制能力）、流动比率与负债水平（财务风险）、销售增长趋势、以及两家采用的会计政策是否一致。④ 单一年度的 15% 没有意义，必须与往年趋势和行业平均值比较才能判断优劣。',
  explain: '拿分点：指出「驱动因素不同 → 风险不同」，再给 2–3 项补充信息（趋势、负债、费用、政策）。',
  en: { stem: 'Two businesses in the same industry both earn an ROCE of 15%, but one relies on a high margin with low turnover and the other on a low margin with high turnover. Explain what this difference means for the analysis and state what else should be examined.',
    model: '1) The ROCE is the same but the **drivers are different**: the first is high profit per sale with fewer, higher-priced sales, so profit is more volatile if demand falls or a rival cuts prices. The second is high volume with thin margins, which is more resilient to price wars but more sensitive to volume and cost control. 2) Equal ROCE therefore does **not** mean equal risk; the **stability and sustainability** of the profit must be assessed. 3) Further information needed: the gap between gross and net margin (cost control), liquidity and gearing (financial risk), the sales growth trend, and whether the two use the same accounting policies. 4) A single year at 15% means little; it must be compared with past trends and the industry average.',
    explain: 'Award marks for: different drivers leading to different risk, plus two or three of trend, gearing, cost control and accounting policy.' } },

{ id: 'x5-12', ch: 22, type: 'tf', paper: 'P1', level: 2, lang: 'zh',
  stem: '毛利率下降一定说明企业的盈利能力恶化。',
  answer: false,
  explain: '错。毛利率下降可能是主动降价以扩大销量、清理过时存货，或低毛利产品占比上升。若降价带来销量大幅增长、毛利总额反而增加，企业整体可能更好，因此必须结合毛利总额、净利率与周转率判断。',
  en: { stem: 'A fall in the gross margin always means that the profitability of the business has worsened.',
    explain: 'False. The margin may fall because of a deliberate price cut to raise volume, clearance of obsolete inventory, or a shift in sales mix towards low-margin products. If the price cut lifts volume enough for total gross profit to rise, the business may be better off, so the fall must be judged alongside total gross profit, net margin and turnover.' } },

/* ---------------- Ch 23 现金流量表 ---------------- */
{ id: 'x5-13', ch: 23, type: 'numeric', paper: 'P2', level: 3, lang: 'zh', prefix: '$',
  stem: '营业利润 $92,000；折旧 $18,000；存货增加 $6,000；应收账款减少 $5,000；应付账款减少 $9,000。经营活动产生的现金流量净额是多少？',
  answer: 100000,
  explain: '92,000 + 18,000 − 6,000 + 5,000 − 9,000 = **$100,000**。折旧是非现金费用要加回；存货增加与应付账款减少占用现金，要减；应收账款减少释放现金，要加。',
  en: { stem: 'Operating profit $92,000; depreciation $18,000; increase in inventory $6,000; decrease in trade receivables $5,000; decrease in trade payables $9,000. What is the net cash flow from operating activities?',
    explain: '92,000 + 18,000 − 6,000 + 5,000 − 9,000 = **$100,000**. Depreciation is a non-cash expense and is added back; an increase in inventory and a decrease in payables absorb cash and are deducted; a decrease in receivables releases cash and is added.' } },

{ id: 'x5-14', ch: 23, type: 'mcq', paper: 'P1', level: 1, lang: 'zh',
  stem: '下列哪一项属于筹资活动（financing activities）的现金流入？',
  options: ['收到客户偿还的货款', '出售旧设备收到的现金', '发行普通股收到的现金', '收到银行存款利息'],
  answer: 2,
  explain: '筹资活动是与「提供资金的人」之间的交易：发行股份、发行债券、取得借款收到现金；支付股利、偿还借款为流出。收货款属经营活动，出售设备属投资活动，利息收入一般归投资（或经营）活动。',
  en: { stem: 'Which of the following is a cash inflow from financing activities?',
    options: ['Cash received from customers settling their accounts', 'Cash received from selling old equipment', 'Cash received from issuing ordinary shares', 'Interest received from the bank'],
    explain: 'Financing activities are transactions with the providers of finance: cash from issuing shares or debentures and from loans is an inflow, while dividends paid and loan repayments are outflows. Receipts from customers are operating, selling equipment is investing, and interest received is normally investing (or operating).' } },

{ id: 'x5-15', ch: 23, type: 'table', paper: 'P2', level: 2, lang: 'zh',
  stem: '补全现金流量表的筹资活动部分：发行普通股收到现金 $150,000；发行公司债券收到现金 $100,000；支付股利 $40,000。',
  head: ['项目', '金额'],
  rows: [
    { type: 'sec', label: '筹资活动' },
    { type: 'row', cells: [{ t: '发行普通股收到现金' }, { n: '150,000' }] },
    { type: 'row', cells: [{ t: '发行公司债券收到现金' }, { n: '100,000' }] },
    { type: 'row', cells: [{ t: '支付股利' }, { n: '(40,000)' }] },
    { type: 'total', cells: [{ t: '筹资活动净现金流入' }, { in: 210000 }] }
  ],
  explain: '150,000 + 100,000 − 40,000 = **$210,000 净流入**。股利支付是筹资活动的现金流出，用括号表示减项；发行股份与债券才是流入。',
  en: { stem: 'Complete the financing section of the cash flow statement: cash from issuing ordinary shares $150,000; cash from issuing debentures $100,000; dividends paid $40,000.',
    explain: '150,000 + 100,000 − 40,000 = **$210,000 net inflow**. Dividends paid are a financing outflow, shown in brackets; issuing shares and debentures are the inflows.' } },

{ id: 'x5-16', ch: 23, type: 'match', paper: 'P1', level: 2, lang: 'zh',
  stem: '把下列交易与现金流量表中的活动类别配对。',
  pairs: [
    ['购买机器设备', '投资活动现金流出'],
    ['发行股份', '筹资活动现金流入'],
    ['收到客户货款', '经营活动现金流入'],
    ['支付股利', '筹资活动现金流出'],
    ['出售旧车辆', '投资活动现金流入']
  ],
  explain: '判断标准只有一条：看这笔钱与谁有关。长期资产的买卖 → 投资活动；股本、借款、股利 → 筹资活动；日常经营的收支 → 经营活动。',
  en: { stem: 'Match each transaction with its section of the cash flow statement.',
    pairs: [
      ['Purchase of machinery', 'Investing outflow'],
      ['Issue of shares', 'Financing inflow'],
      ['Cash received from customers', 'Operating inflow'],
      ['Dividends paid', 'Financing outflow'],
      ['Sale of an old vehicle', 'Investing inflow']
    ],
    explain: 'One test decides everything: who is the cash flow with? Buying or selling non-current assets is investing; share capital, loans and dividends are financing; day-to-day trading receipts and payments are operating.' } },

/* ---------------- Ch 24 报表的局限 ---------------- */
{ id: 'x5-17', ch: 24, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '下列哪一项是财务报表的局限？',
  options: ['报表必须由注册会计师审计', '报表采用复式记账法编制', '报表按会计年度编制', '资产按历史成本列示，账面金额可能与市值严重脱节'],
  answer: 3,
  explain: '历史成本原则使土地、房屋等长期资产按购入价减折旧列示，几十年后与市值差距巨大，报表因此可能严重低估企业价值。审计、复式记账与会计分期是编制规则，不是局限本身。',
  en: { stem: 'Which of the following is a limitation of financial statements?',
    options: ['They must be audited by a qualified accountant', 'They are prepared using double entry', 'They are prepared for an accounting year', 'Assets are shown at historical cost, so carrying amounts may differ greatly from market value'],
    explain: 'Historical cost means land and buildings stay at cost less depreciation, which after decades can be far from market value, so the statements may seriously understate the value of the business. Audit, double entry and the accounting period are rules of preparation rather than limitations in themselves.' } },

{ id: 'x5-18', ch: 24, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '甲、乙两家企业规模相近，甲用 FIFO 与直线法折旧，乙用 AVCO 与余额递减法。直接比较两家报表最主要的障碍是？',
  options: ['甲企业的利润一定虚高', '会计政策不同，数字缺乏可比性', '乙企业的资产一定被高估', '两家企业的现金流量一定不同'],
  answer: 1,
  explain: '存货计价与折旧方法不同，会同时改变利润与资产账面价值，使金额和比率无法直接比较。分析前应统一口径，或改用不受政策影响的指标（如现金流量）。',
  en: { stem: 'Two similar-sized businesses: A uses FIFO and straight-line depreciation, B uses AVCO and reducing balance. What is the main barrier to comparing their statements directly?',
    options: ['A must be overstating its profit', 'Different accounting policies make the figures not comparable', 'B must be overstating its assets', 'Their cash flows must be different'],
    explain: 'Different inventory valuation and depreciation methods change both profit and the carrying amount of assets, so amounts and ratios cannot be compared directly. Reconcile the bases first, or use measures unaffected by policy, such as cash flow.' } },

{ id: 'x5-19', ch: 24, type: 'tf', paper: 'P1', level: 1, lang: 'zh',
  stem: '在比较两家企业的比率之前，应先确认它们采用的会计政策是否一致。',
  answer: true,
  explain: '对。存货计价、折旧方法、坏账准备比例等政策差异会改变利润与资产，使比率失真；政策不一致时，比较结论甚至可能完全相反。',
  en: { stem: 'Before comparing the ratios of two businesses, you should first check whether they use the same accounting policies.',
    explain: 'True. Differences in inventory valuation, depreciation method and allowance for doubtful debts change both profit and assets and distort ratios; where policies differ, the comparison may even point the opposite way.' } },

{ id: 'x5-20', ch: 24, type: 'numeric', paper: 'P2', level: 2, lang: 'zh', prefix: '$',
  stem: '企业一栋房屋的账面价值为 $46,000，当前市场价值为 $70,000。若报表按账面价值列示，企业净资产被低估了多少？',
  answer: 24000,
  explain: '70,000 − 46,000 = **$24,000**。历史成本原则使报表无法反映资产升值，这是财务报表最常被批评的局限之一；改用重估价模式可缓解，但会引入估计与主观性。',
  en: { stem: 'A building has a carrying amount of $46,000 and a current market value of $70,000. By how much are the net assets understated if the building is shown at carrying amount?',
    explain: '70,000 − 46,000 = **$24,000**. Historical cost prevents the statements from reflecting the appreciation, one of the most criticised limitations of financial statements. A revaluation model reduces the problem but introduces estimation and subjectivity.' } }

]);
