/* ============================================================
   glossary-b.js — 词库 · 第 15–27 章
   ============================================================ */
window.GLOSSARY = (window.GLOSSARY || []).concat([

/* ---------- Ch 15 独资企业 ---------- */
{
  id: 'sole-trader', en: 'Sole trader', zh: '独资企业', ch: 15, cat: '报表', w: 7,
  enDef: 'A business owned and controlled by one person, who has unlimited liability for its debts.',
  zhDef: '一个人拥有并经营的企业。老板和企业法律上不是两个人，所以老板对债务承担无限责任。',
  eg: '你开的那家Nord 就是独资企业。',
  exam: '独资企业的账最常考，因为它是所有报表题的默认场景。',
  rel: ['partnership', 'limited-company', 'owners-equity']
},
{
  id: 'trading-account', en: 'Trading account', zh: '交易账户', ch: 15, cat: '报表', w: 7,
  enDef: 'The section of the income statement that calculates gross profit from sales and cost of sales.',
  zhDef: '利润表的上半段：从销售额出发，减销售成本，算出毛利。',
  eg: '销售 420,000 − 销售成本 252,000 = 毛利 168,000。',
  rel: ['gross-profit', 'cost-of-sales', 'income-statement']
},
{
  id: 'income-statement', en: 'Income statement', zh: '利润表', ch: 15, cat: '报表', w: 8,
  enDef: 'A financial statement showing the profit or loss of a business for a period, by deducting expenses from revenue.',
  zhDef: '一张“这段时间赚了多少”的报表。上半段算毛利，下半段减各项费用算净利润。',
  exam: '旧称 profit and loss account，新大纲用 income statement。写旧词可能失分。',
  rel: ['statement-of-profit-or-loss', 'gross-profit', 'profit-for-the-year']
},
{
  id: 'statement-of-profit-or-loss', en: 'Statement of profit or loss', zh: '利润表（正式名称）', ch: 15, cat: '报表', w: 8,
  enDef: 'The statement used to calculate the profit made by a business over a period.',
  zhDef: '利润表的正式名称，和 income statement 指同一样东西。和资产负债表一起构成财务报表。',
  rel: ['income-statement', 'statement-of-financial-position']
},
{
  id: 'statement-of-financial-position', en: 'Statement of financial position', zh: '资产负债表', ch: 15, cat: '报表', w: 9,
  enDef: 'A statement showing the assets, liabilities and equity of a business at a particular date.',
  zhDef: '一张“这一天家底如何”的报表。它是一张快照，记录的是某一天，不是一段时间。',
  exam: '固定格式：非流动资产 → 流动资产 → 流动负债 → 净流动资产 → 非流动负债 → 权益。顺序不能乱。',
  rel: ['assets', 'liabilities', 'owners-equity', 'working-capital']
},
{
  id: 'gross-profit', en: 'Gross profit', zh: '毛利', ch: 15, cat: '报表', w: 8,
  enDef: 'The difference between sales revenue and the cost of sales.',
  zhDef: '销售额减销售成本。它衡量“卖货本身”赚不赚钱，还没扣房租、工资这些开销。',
  eg: '销售 420,000 − 销售成本 252,000 = 毛利 168,000。',
  rel: ['cost-of-sales', 'net-profit', 'margin']
},
{
  id: 'net-profit', en: 'Net profit', zh: '净利润', ch: 15, cat: '报表', w: 7,
  enDef: 'Gross profit plus other income, less all the expenses of running the business.',
  zhDef: '毛利加上其他收入，再减掉所有运营费用后剩下的。这一行才是老板真正赚到的。',
  rel: ['gross-profit', 'profit-for-the-year', 'expenses']
},
{
  id: 'profit-for-the-year', en: 'Profit for the year', zh: '本年利润', ch: 15, cat: '报表', w: 7,
  enDef: 'The final profit figure for the period, after all expenses including finance costs and tax.',
  zhDef: '利润表的最后一行。它会被加到资本里，进入资产负债表——两张表就靠这一行连起来。',
  exam: '公司报表里它叫 profit for the year；独资企业常写 net profit。概念相同。',
  rel: ['net-profit', 'retained-earnings']
},
{
  id: 'expenses', en: 'Expenses', zh: '费用', ch: 15, cat: '报表', w: 7,
  enDef: 'Costs incurred in running the business during a period, which reduce profit.',
  zhDef: '为了经营而花掉的钱。它减少利润，但不一定等于现金流出（折旧就是）。',
  rel: ['revenue-expenditure', 'net-profit']
},
{
  id: 'working-capital', en: 'Working capital', zh: '营运资金', ch: 15, cat: '分析', w: 8,
  enDef: 'The difference between current assets and current liabilities; the money available for day-to-day operations.',
  zhDef: '流动资产减流动负债。它是企业短期内“周转得动”的余量。负数意味着短期资金链紧张。',
  eg: '流动资产 90,000 − 流动负债 60,000 = 营运资金 30,000。',
  exam: '它是营运资金循环的“血液”。比率题里常常要说明“越高越好吗”——不一定。',
  rel: ['current-ratio', 'current-assets', 'current-liabilities']
},
{
  id: 'discounts-allowed', en: 'Discounts allowed', zh: '折扣允许', ch: 15, cat: '报表', w: 6,
  enDef: 'Cash discounts a business gives to its customers for prompt payment; an expense.',
  zhDef: '你为了鼓励客户早付款而少收的钱。它是费用。',
  eg: '客户欠 6,000，10 天内付给 2% 折，少收 120。',
  rel: ['cash-discount', 'discounts-received']
},
{
  id: 'discounts-received', en: 'Discounts received', zh: '折扣收到', ch: 15, cat: '报表', w: 6,
  enDef: 'Cash discounts a supplier allows the business for prompt payment; an income.',
  zhDef: '你早付款，供应商少收你的钱。它是收入，会增加利润。',
  rel: ['cash-discount', 'discounts-allowed']
},
{
  id: 'selling-and-distribution-expenses', en: 'Selling and distribution expenses', zh: '销售及分销费用', ch: 15, cat: '报表', w: 5,
  enDef: 'Expenses incurred in selling and delivering goods to customers, such as advertising and carriage outwards.',
  zhDef: '为了把货卖出去、送到客户手上而花的钱：广告、销售提成、销货运费。',
  rel: ['carriage-outwards', 'administration-expenses']
},
{
  id: 'administration-expenses', en: 'Administration expenses', zh: '管理费用', ch: 15, cat: '报表', w: 5,
  enDef: 'Expenses of running the business office, such as rent, salaries and depreciation of office equipment.',
  zhDef: '维持日常办公的开销：房租、行政工资、办公设备折旧。',
  rel: ['selling-and-distribution-expenses', 'finance-costs']
},
{
  id: 'finance-costs', en: 'Finance costs', zh: '财务费用', ch: 15, cat: '报表', w: 5,
  enDef: 'Expenses incurred in servicing loans and borrowings, such as interest on debentures or bank loans.',
  zhDef: '因为借钱而付出的利息类成本。公司报表里单独一栏。',
  rel: ['debentures', 'bank-overdraft']
},
{
  id: 'sales-ledger', en: 'Sales ledger', zh: '销售分类账', ch: 15, cat: '记录', w: 5,
  enDef: 'The ledger containing the accounts of individual trade receivables.',
  zhDef: '存放所有客户个人账户的账本。',
  rel: ['purchases-ledger', 'nominal-ledger', 'trade-receivables']
},
{
  id: 'purchases-ledger', en: 'Purchases ledger', zh: '采购分类账', ch: 15, cat: '记录', w: 5,
  enDef: 'The ledger containing the accounts of individual trade payables.',
  zhDef: '存放所有供应商个人账户的账本。',
  rel: ['sales-ledger', 'nominal-ledger', 'trade-payables']
},
{
  id: 'nominal-ledger', en: 'Nominal ledger', zh: '总分类账', ch: 15, cat: '记录', w: 5,
  enDef: 'The ledger containing all the accounts that are not personal accounts, such as expenses, income and assets.',
  zhDef: '存放“非个人账户”的账本：所有费用、收入、资产、负债科目都在这儿。也叫 general ledger。',
  rel: ['ledger', 'sales-ledger', 'purchases-ledger']
},
{
  id: 'receipt', en: 'Receipt', zh: '收据', ch: 15, cat: '凭证', w: 4,
  enDef: 'A document acknowledging that money has been received.',
  zhDef: '证明“我收到钱了”的凭证。',
  rel: ['source-document', 'invoice']
},

/* ---------- Ch 16 合伙企业 ---------- */
{
  id: 'partnership', en: 'Partnership', zh: '合伙企业', ch: 16, cat: '报表', w: 7,
  enDef: 'A business owned by two or more people who share profits and losses according to a partnership agreement.',
  zhDef: '两个人或以上共同拥有、共同分担损益的企业。合伙人一般也承担无限责任。',
  eg: '你和朋友各出 5 万，按 6:4 分利润。',
  exam: '合伙企业要多做一张“利润分配账户”，这是它与独资企业最大的区别。',
  rel: ['partnership-agreement', 'appropriation-account', 'sole-trader']
},
{
  id: 'partnership-agreement', en: 'Partnership agreement', zh: '合伙协议', ch: 16, cat: '报表', w: 6,
  enDef: 'A contract setting out the terms of a partnership, including profit-sharing ratio, interest on capital and partners’ salaries.',
  zhDef: '合伙人之间的书面约定：怎么分利润、资本算不算利息、谁拿工资、怎么退出。没写清楚是合伙纠纷的头号原因。',
  eg: '协议写明：利润 6:4 分，资本按 5% 计息，A 每年拿 12,000 工资。',
  rel: ['partnership', 'profit-sharing-ratio']
},
{
  id: 'appropriation-account', en: 'Appropriation account', zh: '利润分配账户', ch: 16, cat: '报表', w: 7,
  enDef: 'The account showing how the profit of a partnership is distributed among the partners.',
  zhDef: '合伙企业把净利润“分下去”的那一段：先扣资本利息和合伙人工资，余下的按比例分。注意它分的是已实现的利润，不是再算一次利润。',
  eg: '净利润 60,000，减资本利息 8,000、工资 12,000，余 40,000 按 6:4 分成 24,000 和 16,000。',
  rel: ['partnership', 'current-account', 'interest-on-capital']
},
{
  id: 'current-account', en: 'Current account (partnership)', zh: '往来账户', ch: 16, cat: '报表', w: 6,
  enDef: 'An account maintained for each partner when fixed capital accounts are used, recording profits, drawings, salaries and interest.',
  zhDef: '合伙人“流动的”权益：利润分成、提款、工资、利息都走这里。资本账户只放固定投入，不随便动。',
  rel: ['fixed-capital-account', 'fluctuating-capital-account', 'drawings']
},
{
  id: 'fixed-capital-account', en: 'Fixed capital account', zh: '固定资本账户', ch: 16, cat: '报表', w: 5,
  enDef: 'A capital account that records only the permanent capital contributed by a partner.',
  zhDef: '只记合伙人长期投入的那笔钱，不随利润、提款变动。',
  rel: ['current-account', 'fluctuating-capital-account']
},
{
  id: 'fluctuating-capital-account', en: 'Fluctuating capital account', zh: '变动资本账户', ch: 16, cat: '报表', w: 5,
  enDef: 'A capital account that combines fixed capital with the partner’s current account balance.',
  zhDef: '不设往来账户时用：把投入、利润分成、提款全记在资本账户里，余额天天变。',
  rel: ['fixed-capital-account', 'current-account']
},
{
  id: 'interest-on-capital', en: 'Interest on capital', zh: '资本利息', ch: 16, cat: '报表', w: 5,
  enDef: 'An amount credited to each partner, calculated as a percentage of capital, before profits are shared.',
  zhDef: '按合伙人投入资本的多少先给一笔“利息”作为补偿，再分剩余利润。它是对出资多的人的一种公平机制。',
  eg: 'A 投入 100,000，按 5% 计息 = 5,000。',
  rel: ['appropriation-account', 'interest-on-drawings']
},
{
  id: 'interest-on-drawings', en: 'Interest on drawings', zh: '提款利息', ch: 16, cat: '报表', w: 4,
  enDef: 'An amount charged to a partner who withdraws money, calculated as a percentage of drawings.',
  zhDef: '合伙人从企业拿钱，要按比例付一点“利息”，用来抑制过早、过多提款。它是企业的收入，从合伙人权益里扣。',
  rel: ['interest-on-capital', 'drawings']
},
{
  id: 'profit-sharing-ratio', en: 'Profit-sharing ratio', zh: '利润分配比例', ch: 16, cat: '报表', w: 6,
  enDef: 'The agreed proportion in which the profits or losses of a partnership are divided among the partners.',
  zhDef: '合伙人之间分利润的比例，比如 6:4 或 3:2:1。没有约定时按法律默认平均分。',
  eg: '余下利润 40,000 按 6:4 分为 24,000 与 16,000。',
  rel: ['partnership-agreement', 'appropriation-account']
},

/* ---------- Ch 17 有限公司 ---------- */
{
  id: 'limited-company', en: 'Limited company', zh: '有限公司', ch: 17, cat: '报表', w: 7,
  enDef: 'A business that is a separate legal entity from its owners, with liability limited to the amount of capital subscribed.',
  zhDef: '法律上独立于股东的“人”。公司欠债，股东最多亏掉自己投进去的股份，私人财产受保护。',
  eg: '公司破产欠 100 万，你买了 5 万股份，最多亏 5 万。',
  exam: '公司报表的权益部分结构完全不同：股本 + 留存收益 + 重估储备，没有“资本”这一行。',
  rel: ['limited-liability', 'share', 'retained-earnings']
},
{
  id: 'limited-liability', en: 'Limited liability', zh: '有限责任', ch: 17, cat: '报表', w: 6,
  enDef: 'The risk of loss for shareholders is limited to the amount they have invested in the company.',
  zhDef: '股东最多亏掉投资的金额，不必用私人财产偿还公司债务。这是有限公司最核心的优势。',
  rel: ['limited-company', 'shareholders']
},
{
  id: 'share', en: 'Share', zh: '股份', ch: 17, cat: '报表', w: 6,
  enDef: 'A unit of investment in a company, representing part ownership.',
  zhDef: '公司所有权被切成的一小块。买一股，就是公司的一小部分主人。',
  rel: ['ordinary-shares', 'preference-shares', 'share-capital']
},
{
  id: 'ordinary-shares', en: 'Ordinary shares', zh: '普通股', ch: 17, cat: '报表', w: 6,
  enDef: 'Shares that carry voting rights and receive dividends after preference shareholders have been paid.',
  zhDef: '最普通的股份：有投票权，分红排在优先股之后，但上涨空间更大。',
  rel: ['preference-shares', 'dividend']
},
{
  id: 'preference-shares', en: 'Preference shares', zh: '优先股', ch: 17, cat: '报表', w: 6,
  enDef: 'Shares entitled to a fixed rate of dividend before ordinary shareholders are paid, usually with no voting rights.',
  zhDef: '分红优先、但金额固定的股份。通常没有投票权，涨得也有限。',
  eg: '1,000 股优先股，每股面值 1 元，股息率 8%，每年固定 80 元。',
  rel: ['ordinary-shares', 'dividend']
},
{
  id: 'shareholders', en: 'Shareholders', zh: '股东', ch: 17, cat: '分析', w: 6,
  enDef: 'The owners of a limited company, holding shares in it.',
  zhDef: '持有公司股份的人，也就是公司的所有者。他们关心的是分红和股价。',
  rel: ['limited-company', 'ordinary-shares', 'interested-parties']
},
{
  id: 'dividend', en: 'Dividend', zh: '股利', ch: 17, cat: '报表', w: 6,
  enDef: 'A portion of a company’s earnings distributed to its shareholders.',
  zhDef: '公司把利润分给股东的那部分。注意：股利不是费用，它从留存收益里扣。',
  exam: '这是经典陷阱：dividend 不进利润表。它是利润的分配，不是成本的消耗。',
  rel: ['interim-dividend', 'retained-earnings']
},
{
  id: 'interim-dividend', en: 'Interim dividend', zh: '中期股利', ch: 17, cat: '报表', w: 5,
  enDef: 'A dividend paid half-yearly or quarterly, before the final dividend is declared.',
  zhDef: '年中间先发的那部分股利。年底再发“末期股利”。',
  rel: ['dividend', 'retained-earnings']
},
{
  id: 'retained-earnings', en: 'Retained earnings', zh: '留存收益', ch: 17, cat: '报表', w: 7,
  enDef: 'Profits kept in the business rather than distributed to shareholders; part of equity.',
  zhDef: '赚了但没分掉、又投回企业的利润。它是公司权益里会逐年累积的那一块。',
  eg: '年初留存 40,000，本年利润 30,000，发股利 10,000，年末留存 60,000。',
  rel: ['reserves', 'dividend', 'statement-of-changes-in-equity']
},
{
  id: 'reserves', en: 'Reserves', zh: '储备', ch: 17, cat: '报表', w: 5,
  enDef: 'Profits ploughed back into the business, normally used for future expansion.',
  zhDef: '留在企业里、没有分掉的利润。它不是一笔现金，而是一个“来源说明”。',
  rel: ['retained-earnings']
},
{
  id: 'debentures', en: 'Debentures', zh: '公司债券', ch: 17, cat: '报表', w: 6,
  enDef: 'A source of long-term funds for a limited company; interest must be paid whether or not the company makes a profit.',
  zhDef: '公司向外界借的长期资金。债券持有人是债权人，不是股东；利息无论盈亏都必须付。',
  eg: '发行 20 万公司债，年息 6%，每年固定付 12,000 利息。',
  exam: 'debenture 的利息进 finance costs；普通股股利不进利润表。这两者必考对比。',
  rel: ['non-current-liabilities', 'finance-costs', 'dividend']
},
{
  id: 'share-capital', en: 'Share capital', zh: '股本', ch: 17, cat: '报表', w: 5,
  enDef: 'The total amount raised by a company from issuing shares, at their nominal value.',
  zhDef: '公司通过发行股份筹到的钱（按面值算）。它是权益的一部分。',
  rel: ['share', 'ordinary-shares', 'share-premium']
},
{
  id: 'share-premium', en: 'Share premium', zh: '股本溢价', ch: 17, cat: '报表', w: 5,
  enDef: 'The amount received for shares above their nominal value; part of equity.',
  zhDef: '股票卖得比面值贵，多出来的那部分。它也是权益，但不算股本。',
  eg: '面值 1 元的股票卖 1.5 元，1 元进股本，0.5 元进溢价。',
  rel: ['share-capital', 'share']
},
{
  id: 'statement-of-changes-in-equity', en: 'Statement of changes in equity', zh: '权益变动表', ch: 17, cat: '报表', w: 5,
  enDef: 'A statement showing how each component of equity changed during the year.',
  zhDef: '说明权益这一年为什么从 A 变成 B：利润加、股利减、增发股份加。',
  rel: ['retained-earnings', 'share-capital']
},
{
  id: 'nominal-value', en: 'Nominal value', zh: '面值', ch: 17, cat: '报表', w: 4,
  enDef: 'The stated face value of a share, used to calculate dividends on preference shares.',
  zhDef: '股票上印的名义金额。优先股股息通常按面值算，不按市价。',
  rel: ['share', 'preference-shares']
},

/* ---------- Ch 18 俱乐部与社团 ---------- */
{
  id: 'club-and-society', en: 'Club and society', zh: '俱乐部与社团', ch: 18, cat: '报表', w: 6,
  enDef: 'A non-profit-making organisation whose aim is to provide services to members rather than to earn profit.',
  zhDef: '不以盈利为目的的组织。它不叫“利润”，叫“结余”；不叫“资本”，叫“累积基金”。',
  eg: '社区羽毛球俱乐部，靠会员年费和赞助维持运营。',
  exam: '术语替换是考点：accumulated fund 代替 capital；surplus 代替 profit。',
  rel: ['accumulated-fund', 'income-and-expenditure-account', 'receipts-and-payments-account']
},
{
  id: 'receipts-and-payments-account', en: 'Receipts and payments account', zh: '收支账户', ch: 18, cat: '报表', w: 6,
  enDef: 'A summary of all cash received and paid during a period, similar to a cash book summary.',
  zhDef: '纯粹记“钱进、钱出”的汇总表。它不管应收应付，是现金制的。',
  rel: ['income-and-expenditure-account', 'cash-based-accounting']
},
{
  id: 'income-and-expenditure-account', en: 'Income and expenditure account', zh: '收入与支出账户', ch: 18, cat: '报表', w: 7,
  enDef: 'The equivalent of an income statement for a non-profit organisation, showing surplus or deficit for the period.',
  zhDef: '俱乐部的“利润表”：收入减支出，得出结余或赤字。要按权责发生制调整。',
  rel: ['club-and-society', 'surplus', 'accumulated-fund']
},
{
  id: 'accumulated-fund', en: 'Accumulated fund', zh: '累积基金', ch: 18, cat: '报表', w: 6,
  enDef: 'The equivalent of capital in the statement of financial position of a non-profit organisation.',
  zhDef: '俱乐部版的“资本”：历年结余累积下来的余额。',
  eg: '年初 20,000，本年结余 3,000，年末 23,000。',
  rel: ['club-and-society', 'surplus']
},
{
  id: 'subscription', en: 'Subscription', zh: '会费', ch: 18, cat: '报表', w: 6,
  enDef: 'A fee paid regularly by members to remain part of a club or society.',
  zhDef: '会员按期交的钱，通常是俱乐部的主要收入。',
  exam: '要区分“本年应收会费”“本年预收会费”“上年欠缴会费”，三栏滚一遍是标准题型。',
  rel: ['club-and-society', 'accrued-income', 'prepaid-income']
},
{
  id: 'surplus', en: 'Surplus', zh: '结余', ch: 18, cat: '报表', w: 5,
  enDef: 'The excess of income over expenditure in a non-profit organisation.',
  zhDef: '俱乐部的“利润”——收入大于支出。它不加到资本，而是加到累积基金。',
  rel: ['deficit', 'accumulated-fund']
},
{
  id: 'deficit', en: 'Deficit', zh: '赤字', ch: 18, cat: '报表', w: 5,
  enDef: 'The excess of expenditure over income in a non-profit organisation.',
  zhDef: '俱乐部的“亏损”——花得比收得多。',
  rel: ['surplus']
},
{
  id: 'life-membership', en: 'Life membership', zh: '终身会员', ch: 18, cat: '报表', w: 4,
  enDef: 'A one-off payment by a member for membership for life; it should be spread over the expected membership period.',
  zhDef: '一次性交一大笔钱，以后不用再交会费。会计上不能一次全记收入，要按预计年限分摊。',
  rel: ['subscription', 'prepaid-income']
},

/* ---------- Ch 19 制造账户 ---------- */
{
  id: 'manufacturing-account', en: 'Manufacturing account', zh: '制造账户', ch: 19, cat: '报表', w: 7,
  enDef: 'An accounting statement calculating the total cost of goods produced during a period.',
  zhDef: '制造企业专有的“成本计算表”：从原料出发，加人工、加制造费用，算出产成品的生产成本。',
  exam: '最后一行“生产成本”会转入交易账户，替代采购。这是它与贸易企业的核心差别。',
  rel: ['prime-cost', 'cost-of-production', 'direct-cost']
},
{
  id: 'prime-cost', en: 'Prime cost', zh: '主要成本', ch: 19, cat: '报表', w: 6,
  enDef: 'All the direct costs of production added together: direct materials, direct labour and direct expenses.',
  zhDef: '直接材料 + 直接人工 + 直接费用。它是“能直接算到这件产品头上”的成本总和。',
  eg: '原料 80,000 + 人工 40,000 + 特许权 5,000 = 主要成本 125,000。',
  rel: ['direct-cost', 'manufacturing-account', 'cost-of-production']
},
{
  id: 'direct-cost', en: 'Direct cost', zh: '直接成本', ch: 19, cat: '报表', w: 6,
  enDef: 'A cost that can be directly attributed to the production of a specific good, such as direct labour.',
  zhDef: '能明确算到某一件产品上的成本。比如做一杯咖啡用的豆子和牛奶。',
  rel: ['indirect-cost', 'prime-cost']
},
{
  id: 'indirect-cost', en: 'Indirect cost', zh: '间接成本', ch: 19, cat: '报表', w: 6,
  enDef: 'Costs not directly linked to the production of a specific unit, such as factory rent or supervision.',
  zhDef: '没法直接摊到某一件产品上的成本，比如厂房租金、车间主管工资。也叫制造费用。',
  rel: ['direct-cost', 'overheads']
},
{
  id: 'overheads', en: 'Overheads', zh: '制造费用 / 间接费用', ch: 19, cat: '报表', w: 5,
  enDef: 'Another term for indirect costs; costs of running the business that cannot be traced to a single unit.',
  zhDef: 'indirect cost 的另一种说法。公司报表里常用 overheads 指间接费用。',
  rel: ['indirect-cost']
},
{
  id: 'direct-expenses', en: 'Direct expenses', zh: '直接费用', ch: 19, cat: '报表', w: 5,
  enDef: 'Direct costs that can be traced to the manufacture of an item but are not materials or labour, such as royalties.',
  zhDef: '既不是材料也不是人工、但能直接算到产品上的费用，比如按件付的特许权使用费。',
  rel: ['prime-cost', 'royalty']
},
{
  id: 'cost-of-production', en: 'Cost of production of goods', zh: '产品生产成本', ch: 19, cat: '报表', w: 6,
  enDef: 'The prime cost plus factory overheads, adjusted for work in progress.',
  zhDef: '主要成本加上制造费用，再调整在产品的增减，就是本期生产出来的产品总成本。',
  eg: '主要成本 125,000 + 制造费用 30,000 + 在产品减少 5,000 = 160,000。',
  rel: ['manufacturing-account', 'prime-cost', 'work-in-progress']
},
{
  id: 'royalty', en: 'Royalty', zh: '特许权使用费', ch: 19, cat: '报表', w: 4,
  enDef: 'A payment made for the right to use a brand, process or technology, often calculated per unit produced.',
  zhDef: '用别人的品牌或技术，按产量付的钱。能直接算到产品上，所以是直接费用。',
  rel: ['direct-expenses']
},
{
  id: 'fixed-costs', en: 'Fixed costs', zh: '固定成本', ch: 19, cat: '报表', w: 5,
  enDef: 'Costs that do not change in total when the level of output changes, such as rent.',
  zhDef: '不论生产多少都一样的成本：厂房租金、设备保险费。',
  rel: ['variable-costs']
},
{
  id: 'variable-costs', en: 'Variable costs', zh: '变动成本', ch: 19, cat: '报表', w: 5,
  enDef: 'Costs that change in total in direct proportion to the level of output, such as direct materials.',
  zhDef: '随产量变化而变化的成本：原料、直接人工。',
  rel: ['fixed-costs']
},

/* ---------- Ch 20 不完整记录 ---------- */
{
  id: 'incomplete-records', en: 'Incomplete records', zh: '不完整记录', ch: 20, cat: '验证', w: 7,
  enDef: 'A situation in which a business does not keep full double-entry records, so profit must be calculated by other methods.',
  zhDef: '账没记全，只能靠盘点、倒推、比例来算利润。小本生意最常见。',
  exam: '两大方法：差额法（资产变动倒推）和毛利率法（销售 × 成本率）。',
  rel: ['single-entry-system', 'statement-of-affairs', 'margin']
},
{
  id: 'single-entry-system', en: 'Single entry system', zh: '单式记账', ch: 20, cat: '验证', w: 5,
  enDef: 'A system recording only one aspect of each transaction, so no complete double-entry records exist.',
  zhDef: '每笔交易只记了一边（比如只记了收付款），所以不能直接编报表。',
  rel: ['incomplete-records', 'double-entry-system']
},
{
  id: 'cash-based-accounting', en: 'Cash-based accounting system', zh: '收付实现制', ch: 20, cat: '概念', w: 5,
  enDef: 'A system recording transactions when cash is received or paid, ignoring credit transactions.',
  zhDef: '只认钱的进出，不认应收应付。和权责发生制相对。',
  rel: ['accruals-concept', 'receipts-and-payments-account']
},
{
  id: 'margin', en: 'Gross profit margin (margin)', zh: '毛利率', ch: 20, cat: '分析', w: 7,
  enDef: 'Gross profit expressed as a percentage of sales.',
  zhDef: '毛利 ÷ 销售 × 100%。记忆锚点：“利润率以销售为分母”。',
  eg: '毛利 84,000 ÷ 销售 420,000 = 20%。',
  exam: 'margin 分母是销售；mark-up 分母是成本。这两个混淆是最高频失分点。',
  rel: ['markup', 'margin']
},
{
  id: 'markup', en: 'Mark-up', zh: '成本加成率', ch: 20, cat: '分析', w: 7,
  enDef: 'Gross profit expressed as a percentage of cost of sales.',
  zhDef: '毛利 ÷ 销售成本 × 100%。记忆锚点：“加成加在成本上”。',
  eg: '毛利 84,000 ÷ 销售成本 336,000 = 25%。',
  exam: 'mark-up 25% 相当于 margin 20%。互相换算常考。',
  rel: ['margin']
},
{
  id: 'difference-method', en: 'Difference method', zh: '差额法', ch: 20, cat: '验证', w: 5,
  enDef: 'Calculating profit as the increase in capital over the year, adjusted for drawings and additional capital introduced.',
  zhDef: '利润 = 年末资本 − 年初资本 + 提款 − 追加投资。账不全时最可靠的倒推法。',
  eg: '年初 50,000，年末 68,000，提款 6,000 → 利润 = 68,000 − 50,000 + 6,000 = 24,000。',
  rel: ['incomplete-records', 'statement-of-affairs']
},

/* ---------- Ch 21 比率 ---------- */
{
  id: 'accounting-ratios', en: 'Accounting ratios', zh: '会计比率', ch: 21, cat: '分析', w: 8,
  enDef: 'Ratios used to reveal the interrelationships between different items in the financial statements.',
  zhDef: '把报表里的两个数字相除，得到一个比例，用来判断企业好坏、和别人比、和去年比。',
  rel: ['profitability-ratios', 'liquidity-ratios', 'efficiency-ratios']
},
{
  id: 'profitability-ratios', en: 'Profitability ratios', zh: '盈利能力比率', ch: 21, cat: '分析', w: 6,
  enDef: 'Ratios used to show how efficiently a business generates profit, including margins and ROCE.',
  zhDef: '衡量“赚钱本事”的比率组：毛利率、净利率、ROCE。',
  rel: ['accounting-ratios', 'roce']
},
{
  id: 'liquidity-ratios', en: 'Liquidity ratios', zh: '流动性比率', ch: 21, cat: '分析', w: 6,
  enDef: 'Ratios used to show the ability of a business to meet its short-term obligations, such as the current and acid test ratios.',
  zhDef: '衡量“短期还得起钱吗”的比率组：流动比率、速动比率。',
  rel: ['current-ratio', 'acid-test-ratio']
},
{
  id: 'efficiency-ratios', en: 'Efficiency ratios', zh: '效率比率', ch: 21, cat: '分析', w: 5,
  enDef: 'Ratios showing how well a business uses its assets, such as inventory turnover and receivables turnover.',
  zhDef: '衡量“资源用得省不省”的比率组：存货周转、应收周转、应付周转。',
  rel: ['rate-of-inventory-turnover', 'trade-receivables-turnover']
},
{
  id: 'profit-margin', en: 'Profit margin', zh: '净利率', ch: 21, cat: '分析', w: 6,
  enDef: 'Net profit divided by sales, expressed as a percentage.',
  zhDef: '净利润 ÷ 销售 × 100%。毛利到净利之间被费用吃掉了多少，看它。',
  eg: '42,000 ÷ 420,000 = 10%。',
  rel: ['margin', 'net-profit']
},
{
  id: 'roce', en: 'Return on capital employed (ROCE)', zh: '运用资本报酬率', ch: 21, cat: '分析', w: 7,
  enDef: 'A profitability ratio measuring profit as a percentage of the capital employed in the business.',
  zhDef: '利润 ÷ 运用资本 × 100%。它回答“老板投进去的钱，一年生出多少回报”，可与放银行的机会成本比较。',
  eg: '利润 42,000 ÷ 运用资本 240,000 = 17.5%。',
  exam: '公司里分子用“利润（税前、息前）”更严谨；独资企业直接用净利润也可。关键是分母别用错。',
  rel: ['capital-employed', 'profitability-ratios']
},
{
  id: 'current-ratio', en: 'Current ratio', zh: '流动比率', ch: 21, cat: '分析', w: 7,
  enDef: 'Current assets divided by current liabilities; measures short-term liquidity.',
  zhDef: '流动资产 ÷ 流动负债。一般认为 1.5–2 比较健康；太低有风险，太高说明资金闲置。',
  eg: '90,000 ÷ 60,000 = 1.5 : 1。',
  rel: ['acid-test-ratio', 'working-capital']
},
{
  id: 'acid-test-ratio', en: 'Acid test (liquid) ratio', zh: '速动比率', ch: 21, cat: '分析', w: 7,
  enDef: 'Current assets excluding inventory, divided by current liabilities; a stricter liquidity test.',
  zhDef: '（流动资产 − 存货）÷ 流动负债。存货不好马上变钱，所以扣掉它再看。一般认为 1:1 左右合适。',
  eg: '(90,000 − 45,000) ÷ 60,000 = 0.75 : 1。',
  rel: ['current-ratio', 'liquid-assets']
},
{
  id: 'liquid-assets', en: 'Liquid assets', zh: '速动资产', ch: 21, cat: '分析', w: 5,
  enDef: 'Assets that can be quickly converted into cash, such as cash and trade receivables.',
  zhDef: '能很快变成现金的资产：现金、银行存款、应收账款。存货一般不算。',
  rel: ['acid-test-ratio', 'liquidity']
},
{
  id: 'trade-receivables-turnover', en: 'Trade receivables turnover', zh: '应收账款周转率', ch: 21, cat: '分析', w: 6,
  enDef: 'Credit sales divided by average trade receivables; shows how quickly customers pay.',
  zhDef: '赊销 ÷ 平均应收。次数越高，说明钱收得越快。也可换算成天数。',
  eg: '420,000 ÷ 35,000 = 12 次，约 30 天收一次。',
  exam: '没有赊销数据时，可用总销售额代替，但要说明这是估算。',
  rel: ['efficiency-ratios', 'credit-control']
},
{
  id: 'trade-payables-turnover', en: 'Trade payables turnover', zh: '应付账款周转率', ch: 21, cat: '分析', w: 6,
  enDef: 'Credit purchases divided by average trade payables; shows how quickly the business pays its suppliers.',
  zhDef: '赊购 ÷ 平均应付。次数越低，说明你越晚付钱——可能是好事（占用供应商资金），也可能是坏事（信用受损）。',
  rel: ['efficiency-ratios', 'trade-payables']
},

/* ---------- Ch 22 比率解读 ---------- */
{
  id: 'inter-business-comparison', en: 'Inter-business comparison', zh: '同业比较', ch: 22, cat: '分析', w: 5,
  enDef: 'Comparing the ratios of one business with those of another similar business or industry average.',
  zhDef: '把自己的比率和同行比，看是“行业普遍如此”还是“我自己有问题”。',
  exam: '比较前必须确认两家企业规模、行业、会计政策可比，否则结论无效。',
  rel: ['accounting-ratios', 'limitations']
},
{
  id: 'trend-analysis', en: 'Trend analysis', zh: '趋势分析', ch: 22, cat: '分析', w: 5,
  enDef: 'Comparing the financial performance of a business over several periods to identify patterns.',
  zhDef: '把几年的数字横着比，看是变好还是变坏。单看一年说明不了什么。',
  rel: ['accounting-ratios']
},
{
  id: 'window-dressing', en: 'Window dressing', zh: '粉饰报表', ch: 22, cat: '分析', w: 5,
  enDef: 'Manipulating accounts, often just before the year end, to make the financial statements look better than they are.',
  zhDef: '年底做几笔“漂亮”的交易让报表好看，比如推迟进货、催收货款、延迟付款。它可能合法但有误导性。',
  exam: '这是一种不道德行为，常和职业道德章节一起考。',
  rel: ['limitations', 'ethical-framework']
},

/* ---------- Ch 23 利益相关者 ---------- */
{
  id: 'internal-users', en: 'Internal users of accounting information', zh: '内部使用者', ch: 23, cat: '分析', w: 4,
  enDef: 'Interested parties inside the business, such as owners, managers and employees.',
  zhDef: '企业内部看账的人：老板、经理、员工。',
  rel: ['external-users', 'interested-parties']
},
{
  id: 'external-users', en: 'External users of accounting information', zh: '外部使用者', ch: 23, cat: '分析', w: 4,
  enDef: 'Interested parties outside the business, such as banks, suppliers, customers, investors and the government.',
  zhDef: '企业外部看账的人：银行、供应商、投资人、税务局、潜在买家。',
  rel: ['internal-users', 'interested-parties']
},

/* ---------- Ch 24 局限性 ---------- */
{
  id: 'limitations', en: 'Limitations of accounting statements', zh: '财务报表的局限性', ch: 24, cat: '分析', w: 7,
  enDef: 'The shortcomings of financial statements, for example their historic nature, exclusion of non-financial information and use of estimates.',
  zhDef: '报表做不到的事：只看过去、只算能用钱衡量的、含有估计、可被粉饰、不反映人和品牌。',
  exam: '典型问法：“为什么单看报表无法判断一家企业是否值得投资？”要给出 3 条以上具体理由。',
  rel: ['historic-cost-concept', 'intangible-assets', 'window-dressing']
},
{
  id: 'historic-cost-concept', en: 'Historic cost concept', zh: '历史成本概念', ch: 24, cat: '概念', w: 6,
  enDef: 'States that assets are recorded at their original purchase cost, not at their current market value.',
  zhDef: '资产按当初买的价格记，不随市价调整。好处是可验证、客观；坏处是报表可能严重脱离现实。',
  eg: '2005 年买的店面记 50 万，今天值 800 万，报表上仍是 50 万（减折旧）。',
  rel: ['limitations', 'net-book-value']
},
{
  id: 'intangible-assets', en: 'Intangible assets', zh: '无形资产', ch: 24, cat: '分析', w: 5,
  enDef: 'Non-physical assets such as goodwill, patents and brand names; often not recognised in the financial statements.',
  zhDef: '没有实体但有价值的资产：品牌、专利、商誉。自建的品牌通常不进报表，这是报表的一大盲区。',
  rel: ['limitations']
},

/* ---------- Ch 25 会计概念 ---------- */
{
  id: 'business-entity-concept', en: 'Business entity concept', zh: '会计主体概念', ch: 25, cat: '概念', w: 8,
  enDef: 'Requires that the affairs of the business are treated as separate from the non-business activities of its owners.',
  zhDef: '企业是企业和老板是老板，两本账要分开。老板家的水电费不能记进企业账里。',
  eg: '你从店里拿 2,000 元交自家的房租，对店来说这是提款，不是房租费用。',
  exam: '会计主体 ≠ 法律主体。独资企业法律上不是独立主体，但会计上必须单独核算。',
  rel: ['drawings', 'duality-concept']
},
{
  id: 'going-concern-concept', en: 'Going concern concept', zh: '持续经营概念', ch: 25, cat: '概念', w: 8,
  enDef: 'Implies that the business will continue to operate for the foreseeable future and has no intention of liquidation.',
  zhDef: '假设企业会继续开下去。正因为如此，资产才按成本减折旧记，而不是按“现在倒闭能卖多少钱”记。',
  eg: '如果明天就关门，咖啡机值 3,000；但假设继续经营，它值 13,800 的账面净值。',
  rel: ['historic-cost-concept', 'net-book-value']
},
{
  id: 'consistency-concept', en: 'Consistency concept', zh: '一致性概念', ch: 25, cat: '概念', w: 7,
  enDef: 'States that similar transactions should be recorded using the same accounting method year after year.',
  zhDef: '同一类事，年年用同一个方法记。否则今年的数就没法和去年比。',
  eg: '折旧今年用直线法，明年就不能突然换成余额递减法（除非有正当理由并披露）。',
  rel: ['prudence-concept', 'accounting-policies']
},
{
  id: 'materiality-concept', en: 'Materiality concept', zh: '重要性概念', ch: 25, cat: '概念', w: 7,
  enDef: 'States that financial information is material if its omission or misstatement would affect the decisions of users.',
  zhDef: '一笔钱小到无所谓，就可以简化处理；大到会影响决策，就必须严格按准则记。',
  eg: '买 30 元的订书机，理论上算资产，但实际直接记费用——因为不够重要。',
  exam: '“多大算重要”没有绝对标准，取决于企业规模和性质。答题要说明这一点。',
  rel: ['limitations']
},
{
  id: 'money-measurement-concept', en: 'Money measurement concept', zh: '货币计量概念', ch: 25, cat: '概念', w: 7,
  enDef: 'States that only transactions that can be measured in monetary terms are recorded in the accounts.',
  zhDef: '只有能用钱衡量的东西才记账。所以优秀的员工、忠诚的客户、良好的口碑，都不在报表里。',
  eg: '核心员工离职，企业价值大跌，但报表上完全看不出来。',
  exam: '和 limitations 一起考：这是报表局限性的根本原因之一。',
  rel: ['limitations', 'financial-data']
},
{
  id: 'realisation-concept', en: 'Realisation concept', zh: '实现概念', ch: 25, cat: '概念', w: 7,
  enDef: 'States that revenue can only be recognised when the goods or services have been delivered and the income is reasonably certain.',
  zhDef: '收入要等“货交了、服务完成了、钱基本能确定收到”才能确认。签了合同就记收入是不行的。',
  eg: '客户预订了 100 杯咖啡并付了定金，但还没来喝——不能算全部收入。',
  rel: ['accruals-concept', 'prudence-concept']
},
{
  id: 'objectivity', en: 'Objectivity', zh: '客观性', ch: 25, cat: '概念', w: 6,
  enDef: 'Judging based on facts and evidence rather than personal opinion or bias.',
  zhDef: '记账要有凭证、有依据，不能凭感觉。这也是历史成本被偏爱的原因——它有发票为证。',
  rel: ['reliability', 'historic-cost-concept', 'integrity']
},
{
  id: 'reliability', en: 'Reliability', zh: '可靠性', ch: 25, cat: '概念', w: 6,
  enDef: 'Refers to financial information that is accurate, verifiable and free from material error or bias.',
  zhDef: '信息可信、能核实、没有重大错误或偏向。',
  rel: ['objectivity', 'comparability']
},
{
  id: 'comparability', en: 'Comparability', zh: '可比性', ch: 25, cat: '概念', w: 5,
  enDef: 'The quality of financial information that allows users to compare the business over time and with other businesses.',
  zhDef: '能横着比（和同行）、竖着比（和去年）。这需要一致性和充分披露。',
  rel: ['consistency-concept', 'reliability']
},
{
  id: 'accounting-policies', en: 'Accounting policies', zh: '会计政策', ch: 25, cat: '概念', w: 5,
  enDef: 'Rules and guidelines a business follows to prepare its financial reports accurately and consistently.',
  zhDef: '企业自己选定的一套记账规则：折旧用哪种方法、存货怎么计价、坏账准备提多少。必须在报表附注里披露。',
  rel: ['consistency-concept', 'accounting-bodies']
},
{
  id: 'accounting-bodies', en: 'Accounting bodies', zh: '会计团体 / 准则制定机构', ch: 25, cat: '概念', w: 4,
  enDef: 'Professional organisations that develop standardised rules and regulations relating to accounting and financial reporting.',
  zhDef: '制定会计准则、管理会计师资格的专业机构，比如 IASB、ACCA、ICAEW。',
  rel: ['accounting-policies', 'ethical-framework']
},

/* ---------- Ch 26 职业道德 ---------- */
{
  id: 'ethical-framework', en: 'Ethical framework', zh: '职业道德框架', ch: 26, cat: '现代', w: 6,
  enDef: 'A set of rules and principles guiding the professional behaviour of accountants.',
  zhDef: '会计这行的行为准则：诚信、客观、胜任、保密、守规。',
  exam: '五项原则要能默写，并能各举一个违反的例子。',
  rel: ['integrity', 'objectivity', 'confidentiality', 'professional-competence', 'professional-behaviour']
},
{
  id: 'integrity', en: 'Integrity', zh: '诚信', ch: 26, cat: '现代', w: 6,
  enDef: 'Being honest, straightforward and consistent in all professional dealings.',
  zhDef: '诚实、直接、不糊弄。发现报表有问题就说出来，而不是帮忙藏起来。',
  rel: ['ethical-framework', 'objectivity']
},
{
  id: 'confidentiality', en: 'Confidentiality', zh: '保密', ch: 26, cat: '现代', w: 5,
  enDef: 'Keeping information private and not sharing it with anyone not authorised to know it.',
  zhDef: '客户的财务信息不能随便说出去，即使是家人朋友。',
  rel: ['ethical-framework', 'data-security']
},
{
  id: 'professional-competence', en: 'Professional competence', zh: '专业胜任', ch: 26, cat: '现代', w: 5,
  enDef: 'Having and maintaining the knowledge and skills needed to do the job properly.',
  zhDef: '懂行、跟得上新规、不懂的活儿不硬接。',
  rel: ['ethical-framework', 'due-care']
},
{
  id: 'professional-behaviour', en: 'Professional behaviour', zh: '职业行为', ch: 26, cat: '现代', w: 5,
  enDef: 'Acting in a way that maintains the good reputation of the profession.',
  zhDef: '言行得体，不损害行业声誉。',
  rel: ['ethical-framework']
},
{
  id: 'due-care', en: 'Due care', zh: '应有谨慎', ch: 26, cat: '现代', w: 4,
  enDef: 'The responsibility to act carefully and thoroughly, in line with professional standards.',
  zhDef: '做事要认真、到位，符合专业标准，不能敷衍。',
  rel: ['professional-competence']
},
{
  id: 'embezzlement', en: 'Embezzlement', zh: '挪用公款', ch: 26, cat: '现代', w: 5,
  enDef: 'The theft of assets, usually by someone in a position of trust.',
  zhDef: '内部人利用职务之便侵占企业资金。它是内部控制失效的典型后果。',
  rel: ['internal-controls', 'integrity']
},
{
  id: 'fair-accounting-data', en: 'Fair accounting data', zh: '公允的会计数据', ch: 26, cat: '现代', w: 4,
  enDef: 'Refers to accurate, complete and unbiased financial information.',
  zhDef: '不偏不倚、完整准确的会计信息。',
  rel: ['integrity', 'reliability']
},

/* ---------- Ch 27 技术与可持续 ---------- */
{
  id: 'digital-accounting', en: 'Digital accounting', zh: '数字化会计', ch: 27, cat: '现代', w: 6,
  enDef: 'Using computers and software to record, analyse, manage and store financial transactions and data.',
  zhDef: '用软件做账：录入、分析、管理、存储全电子化。',
  eg: '用云会计软件拍照上传发票，系统自动识别金额和科目。',
  rel: ['automation', 'cloud-computing', 'manual-accounting']
},
{
  id: 'automation', en: 'Automation', zh: '自动化', ch: 27, cat: '现代', w: 6,
  enDef: 'The use of machines or technology to perform tasks or processes automatically without human intervention.',
  zhDef: '让机器自己干活。会计里表现为自动对账、自动识别发票、自动生成报表。',
  exam: '常问“自动化会不会让会计失业”——答题要点是“替代重复劳动，提高分析价值”。',
  rel: ['digital-accounting', 'internal-controls']
},
{
  id: 'cloud-computing', en: 'Cloud computing', zh: '云计算', ch: 27, cat: '现代', w: 5,
  enDef: 'Storing and accessing data and programs over the internet rather than on a local computer.',
  zhDef: '数据存在别人的服务器上，随时随地联网就能用。',
  rel: ['digital-accounting', 'data-security', 'cyber-security']
},
{
  id: 'encryption', en: 'Encryption', zh: '加密', ch: 27, cat: '现代', w: 5,
  enDef: 'A way to keep information secure by converting it into a code that only authorised users can read.',
  zhDef: '把数据变成乱码，只有有钥匙的人能还原。',
  rel: ['data-security', 'cyber-security']
},
{
  id: 'cyber-security', en: 'Cyber-security', zh: '网络安全', ch: 27, cat: '现代', w: 5,
  enDef: 'Protecting financial data from unauthorised access, theft and other digital threats.',
  zhDef: '防止数据被偷、被改、被锁。会计系统的第一道防线。',
  rel: ['cyber-attacks', 'encryption', 'data-security']
},
{
  id: 'cyber-attacks', en: 'Cyber-attacks', zh: '网络攻击', ch: 27, cat: '现代', w: 5,
  enDef: 'Unauthorised efforts to disrupt, harm or gain access to computer systems or data.',
  zhDef: '黑客入侵、勒索软件、钓鱼邮件等。',
  rel: ['cyber-security', 'disaster-recovery-planning']
},
{
  id: 'data-security', en: 'Data security', zh: '数据安全', ch: 27, cat: '现代', w: 5,
  enDef: 'Protecting data from loss, corruption and unauthorised access.',
  zhDef: '保证数据不丢、不乱、不被外人看。',
  rel: ['encryption', 'confidentiality', 'cyber-security']
},
{
  id: 'audit-trail', en: 'Audit trails', zh: '审计线索', ch: 27, cat: '现代', w: 5,
  enDef: 'Records that track all financial transactions chronologically to verify their accuracy and authenticity.',
  zhDef: '每一笔操作都留下“谁、什么时候、改了什么”的痕迹。查账靠它。',
  rel: ['internal-controls', 'digital-accounting']
},
{
  id: 'disaster-recovery-planning', en: 'Disaster recovery planning', zh: '灾难恢复计划', ch: 27, cat: '现代', w: 4,
  enDef: 'Ensures a quick return to normalcy after a system failure, cyber-attack or natural disaster.',
  zhDef: '系统崩了、被黑了、遭灾了，怎么最快恢复。靠定期备份和异地存储。',
  rel: ['cyber-attacks', 'cloud-computing']
},
{
  id: 'data-sustainability', en: 'Data sustainability', zh: '数据可持续性', ch: 27, cat: '现代', w: 5,
  enDef: 'Carefully managing data to ensure its long-term usability and accessibility without harming the environment and people.',
  zhDef: '既让数据长期可用，又不让它伤害环境和人。',
  rel: ['carbon-footprint', 'eco-friendly']
},
{
  id: 'carbon-footprint', en: 'Carbon footprint', zh: '碳足迹', ch: 27, cat: '现代', w: 5,
  enDef: 'The amount of carbon dioxide released into the atmosphere as a result of the activities of an individual, community or organisation.',
  zhDef: '一项活动排放了多少二氧化碳。云存储比一堆纸质档案的碳足迹低得多。',
  rel: ['carbon-emissions', 'eco-friendly']
},
{
  id: 'carbon-emissions', en: 'Carbon emissions', zh: '碳排放', ch: 27, cat: '现代', w: 4,
  enDef: 'The release of carbon dioxide and other greenhouse gases into the atmosphere as a result of human activities.',
  zhDef: '燃烧化石燃料、砍树等活动放出的温室气体。',
  rel: ['carbon-footprint']
},
{
  id: 'eco-friendly', en: 'Eco-friendly', zh: '环保的', ch: 27, cat: '现代', w: 4,
  enDef: 'Products and services that do not pollute or deplete natural resources.',
  zhDef: '不污染环境、不消耗自然资源的。',
  rel: ['carbon-footprint', 'data-sustainability']
},
{
  id: 'e-waste', en: 'Electronic waste (e-waste)', zh: '电子废弃物', ch: 27, cat: '现代', w: 4,
  enDef: 'Discarded electronic devices such as old computers and hard drives.',
  zhDef: '淘汰的电子产品。处理不当会污染土壤和水。',
  rel: ['eco-friendly', 'data-sustainability']
},
{
  id: 'real-time-data-access', en: 'Real-time data access', zh: '实时数据访问', ch: 27, cat: '现代', w: 4,
  enDef: 'Seeing and using financial data as it is updated, rather than waiting for periodic reports.',
  zhDef: '数据一更新就能看到，不用等月底报表。',
  rel: ['cloud-computing', 'digital-accounting']
},
{
  id: 'spreadsheet', en: 'Spreadsheet', zh: '电子表格', ch: 27, cat: '现代', w: 4,
  enDef: 'A digital tool with rows and columns used for calculations, analysis and record keeping.',
  zhDef: '用行列和公式做计算、分析的工具。会计最常用的软件之一。',
  rel: ['digital-accounting']
},
{
  id: 'manual-accounting', en: 'Manual accounting', zh: '手工会计', ch: 27, cat: '现代', w: 4,
  enDef: 'Using pen, paper and books to record accounting transactions.',
  zhDef: '用纸笔记账。优点是直观、成本低；缺点是易错、难查、难共享。',
  rel: ['digital-accounting']
},
{
  id: 'volatile-memory', en: 'Volatile memory', zh: '易失性存储器', ch: 27, cat: '现代', w: 3,
  enDef: 'Temporary storage, such as RAM, that loses its contents when power is switched off.',
  zhDef: '一断电就清空的内存，比如 RAM。',
  rel: ['non-volatile-memory', 'primary-storage']
},
{
  id: 'non-volatile-memory', en: 'Non-volatile memory', zh: '非易失性存储器', ch: 27, cat: '现代', w: 3,
  enDef: 'Permanent storage that retains data when the power is turned off, such as a hard disk or SSD.',
  zhDef: '断电也不丢的存储，比如硬盘、固态硬盘。',
  rel: ['volatile-memory', 'secondary-storage']
},
{
  id: 'primary-storage', en: 'Primary storage', zh: '主存储器', ch: 27, cat: '现代', w: 3,
  enDef: 'The main memory of a computer, such as ROM and RAM, directly accessed by the processor.',
  zhDef: 'CPU 直接读取的内存，比如 RAM、ROM。',
  rel: ['secondary-storage', 'volatile-memory']
},
{
  id: 'secondary-storage', en: 'Secondary storage', zh: '辅助存储器', ch: 27, cat: '现代', w: 3,
  enDef: 'Storage devices separate from the main memory, such as hard disks and SSDs, used to store data permanently.',
  zhDef: '单独存放数据的设备：硬盘、U 盘、云盘。',
  rel: ['primary-storage', 'non-volatile-memory']
},
{
  id: 'atm-banking', en: 'ATM (automated teller machine)', zh: '自动取款机', ch: 27, cat: '现代', w: 3,
  enDef: 'An electronic device allowing customers to withdraw cash, deposit funds and check balances without a bank teller.',
  zhDef: '不用去柜台就能取钱、存钱、查余额的机器。',
  rel: ['digital-banking', 'electronic-direct-payment']
},
{
  id: 'digital-banking', en: 'Digital banking', zh: '数字银行 / 网上银行', ch: 27, cat: '现代', w: 4,
  enDef: 'Managing bank accounts, transferring funds and paying bills online through apps or websites.',
  zhDef: '用手机或电脑管理账户、转账、缴费。',
  rel: ['electronic-direct-payment', 'atm-banking']
},
{
  id: 'electronic-direct-payment', en: 'Electronic direct payment', zh: '电子直接付款', ch: 27, cat: '现代', w: 4,
  enDef: 'The facility to transfer money directly from one bank account to another electronically.',
  zhDef: '钱从一个账户直接划到另一个账户，不经过现金或支票。',
  rel: ['digital-banking', 'direct-debit']
},
{
  id: 'digital-application', en: 'Digital application', zh: '数字应用', ch: 27, cat: '现代', w: 3,
  enDef: 'A tool or software used to perform specific tasks on digital devices.',
  zhDef: '在手机或电脑上完成特定任务的软件。',
  rel: ['spreadsheet', 'digital-accounting']
},
{
  id: 'social-risks', en: 'Social risks', zh: '社会风险', ch: 27, cat: '现代', w: 3,
  enDef: 'Potential threats that may affect society or people’s well-being, such as unequal access to resources.',
  zhDef: '可能伤害社会或人群福祉的风险，比如数字鸿沟、供应链中断。',
  rel: ['data-sustainability']
},
{
  id: 'transparency', en: 'Transparency', zh: '透明', ch: 27, cat: '现代', w: 4,
  enDef: 'The quality of being open and clear about financial information and business activities.',
  zhDef: '公开、清楚、能被查。',
  rel: ['integrity', 'reliability']
}
]);
