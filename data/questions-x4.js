/* ============================================================
   questions-x4.js — 双语新题 · 第 15–19 章（独资 / 合伙 / 有限公司 / 非营利 / 制造）
   每道题自带 en 字段：题干、选项（仅 mcq）、解析均为双语。
   ============================================================ */
window.QUESTIONS = (window.QUESTIONS || []).concat([

/* ---------------- Ch 15 · 独资企业财务报表 ---------------- */
{ id:'x4-01', ch:15, type:'numeric', paper:'P2', level:2, lang:'zh', prefix:'$',
  stem:'某独资企业本年销售 $312,000，销售成本 $187,200，运营费用 $76,800，另收到租金收入 $5,000。本年净利润是多少？',
  answer:53000,
  explain:'毛利 = 312,000 − 187,200 = 124,800。净利润 = 124,800 + 5,000 − 76,800 = **$53,000**。租金收入是其他收入，要加在毛利之后、运营费用之前。',
  en:{ stem:'A sole trader has sales of $312,000, cost of sales of $187,200, operating expenses of $76,800 and rent received of $5,000. What is the net profit for the year?',
    explain:'Gross profit = 312,000 − 187,200 = 124,800. Net profit = 124,800 + 5,000 − 76,800 = **$53,000**. Rent received is other income, added after gross profit and before operating expenses are deducted.' } },

{ id:'x4-02', ch:15, type:'mcq', paper:'P1', level:2, lang:'zh',
  stem:'在独资企业的资产负债表中，下列哪一项应列为非流动资产？',
  options:['车辆（按账面净值）','存货','预付费用','应收账款'],
  answer:0,
  explain:'车辆是**有形固定资产**，按「成本 − 累计折旧」的账面净值列示，属于非流动资产。存货、预付费用、应收账款都会在一年内变现或耗用，属于流动资产。',
  en:{ stem:'Which of the following would be shown as a non-current asset in a sole trader’s statement of financial position?',
    options:['Motor vehicle at carrying value','Inventory','Prepayments','Trade receivables'],
    explain:'A motor vehicle is a **tangible non-current asset**, shown at cost less accumulated depreciation (carrying value). Inventory, prepayments and trade receivables are all current assets because they will be realised or used within a year.' } },

{ id:'x4-03', ch:15, type:'tf', paper:'P1', level:2, lang:'zh',
  stem:'独资企业的资本账户余额会因所有者提款而减少。',
  answer:true,
  explain:'对。提款是**利润的分配**，不是费用：它不进利润表，而是直接冲减资本。期末资本 = 期初资本 + 本年利润 + 追加投资 − 提款。',
  en:{ stem:'The balance on a sole trader’s capital account is reduced by drawings.',
    explain:'True. Drawings are an **appropriation of profit**, not an expense: they never appear in the income statement but are deducted directly from capital. Closing capital = opening capital + profit + additional capital − drawings.' } },

{ id:'x4-04', ch:15, type:'table', paper:'P2', level:3, lang:'zh',
  stem:'根据下列数据补全资产负债表的权益部分（金额单位 $）：期初资本 $68,000、本年追加投资 $6,000、本年利润 $24,000、本年提款 $9,000。',
  head:['项目','金额'],
  rows:[
    { type:'row', cells:[{ t:'期初资本' }, { n:'68,000' }] },
    { type:'row', cells:[{ t:'加：追加投资' }, { n:'6,000' }] },
    { type:'row', cells:[{ t:'加：本年利润' }, { n:'24,000' }] },
    { type:'row', cells:[{ t:'减：提款' }, { n:'(9,000)' }] },
    { type:'total', cells:[{ t:'期末资本' }, { in:89000 }] }
  ],
  explain:'期末资本 = 68,000 + 6,000 + 24,000 − 9,000 = **$89,000**。检查顺序：先加投资与利润，再减提款；提款要放在括号里作为减项。',
  en:{ stem:'Complete the equity section of the statement of financial position (amounts in $): opening capital $68,000; additional capital introduced $6,000; profit for the year $24,000; drawings $9,000.',
    explain:'Closing capital = 68,000 + 6,000 + 24,000 − 9,000 = **$89,000**. Add capital introduced and profit first, then deduct drawings — shown in brackets as a negative.' } },

/* ---------------- Ch 16 · 合伙企业 ---------------- */
{ id:'x4-05', ch:16, type:'numeric', paper:'P2', level:3, lang:'zh', prefix:'$',
  stem:'A、B 的资本分别为 $90,000、$60,000，资本利息均为 4%；B 另有工资 $10,000；余下利润按 3:2 分配。本年净利润 $70,000，B 总共分得多少？',
  answer:34000,
  explain:'资本利息：A 90,000 × 4% = 3,600，B 60,000 × 4% = 2,400。可分配余额 = 70,000 − 6,000 − 10,000 = 54,000。B 按 2/5 得 21,600。B 合计 = 2,400 + 10,000 + 21,600 = **$34,000**。验算：A = 3,600 + 32,400 = 36,000，36,000 + 34,000 = 70,000。',
  en:{ stem:'A and B have capital of $90,000 and $60,000 and are each entitled to interest on capital of 4%. B also receives a salary of $10,000. The remaining profit is shared 3:2. Net profit for the year is $70,000. How much does B receive in total?',
    explain:'Interest on capital: A 90,000 × 4% = 3,600; B 60,000 × 4% = 2,400. Divisible profit = 70,000 − 6,000 − 10,000 = 54,000. B takes 2/5 = 21,600. B’s total = 2,400 + 10,000 + 21,600 = **$34,000**. Check: A = 3,600 + 32,400 = 36,000, and 36,000 + 34,000 = 70,000.' } },

{ id:'x4-06', ch:16, type:'numeric', paper:'P2', level:3, lang:'zh', prefix:'$',
  stem:'某合伙人往来账户期初为贷方余额 $6,400。本年：工资 $12,000、利润分成 $15,000、资本利息 $2,100、提款 $19,500。期末往来账户余额是多少？（贷方为正）',
  answer:16000,
  explain:'贷方项目：期初 6,400 + 工资 12,000 + 利润分成 15,000 + 资本利息 2,100 = 35,500。减提款 19,500，期末贷方余额 = **$16,000**。往来账户是「企业欠合伙人」的账户，工资、利息、利润分成记贷方，提款记借方。',
  en:{ stem:'A partner’s current account has an opening credit balance of $6,400. During the year: salary $12,000, share of profit $15,000, interest on capital $2,100 and drawings $19,500. What is the closing balance? (credit positive)',
    explain:'Credits: opening 6,400 + salary 12,000 + profit share 15,000 + interest on capital 2,100 = 35,500. Less drawings 19,500 gives a closing credit balance of **$16,000**. The current account records what the firm owes the partner, so salary, interest and profit share are credits and drawings are debits.' } },

{ id:'x4-07', ch:16, type:'mcq', paper:'P2', level:2, lang:'zh',
  stem:'合伙人退伙时，资产重估产生的利得应在合伙人之间按什么比例分配？',
  options:['平均分配','按期末资本余额比例','全部归退伙人','按原损益分配比例'],
  answer:3,
  explain:'重估发生在退伙之前，属于**全体原合伙人**共同的成果，因此按**原损益分配比例**分摊，退伙人也参与分配。之后新合伙人入伙，比例才改变。',
  en:{ stem:'When a partner retires, a gain on the revaluation of assets is shared between the partners in which ratio?',
    options:['Equally','In the ratio of closing capital balances','Entirely to the retiring partner','In the original profit-sharing ratio'],
    explain:'The revaluation happens before the retirement, so it belongs to **all the existing partners** and is shared in the **original profit-sharing ratio**, including the retiring partner. The new ratio only applies after the retirement.' } },

{ id:'x4-08', ch:16, type:'journal', paper:'P2', level:3, lang:'zh',
  stem:'年末计提资本利息：A 资本 $50,000、B 资本 $30,000，利率均为 5%。请编制分录。',
  accounts:['资本利息（利润分配）Interest on capital','A 往来账户 Current account — A','B 往来账户 Current account — B','A 资本账户 Capital account — A','现金 Cash'],
  entries:[
    { a:'资本利息（利润分配）Interest on capital', s:'dr', v:4000 },
    { a:'A 往来账户 Current account — A', s:'cr', v:2500 },
    { a:'B 往来账户 Current account — B', s:'cr', v:1500 }
  ],
  explain:'利息：A 50,000 × 5% = 2,500，B 30,000 × 5% = 1,500，合计 4,000。借记「资本利息（利润分配）」4,000，贷记各合伙人往来账户。借方 4,000 = 贷方 2,500 + 1,500。注意：资本利息是利润分配，不记费用。',
  en:{ stem:'Interest on capital is allowed at the year end: A’s capital $50,000, B’s capital $30,000, rate 5%. Prepare the journal entry.',
    explain:'Interest: A 50,000 × 5% = 2,500; B 30,000 × 5% = 1,500; total 4,000. Debit interest on capital (an appropriation) 4,000 and credit each partner’s current account. Debit 4,000 = credits 2,500 + 1,500. Interest on capital is an appropriation of profit, not an expense.' } },

/* ---------------- Ch 17 · 有限公司 ---------------- */
{ id:'x4-09', ch:17, type:'numeric', paper:'P2', level:3, lang:'zh', prefix:'$',
  stem:'公司发行 40,000 股普通股，每股面值 $0.50，发行价每股 $1.20，全部收到现金。股本溢价（share premium）是多少？',
  answer:28000,
  explain:'每股溢价 = 1.20 − 0.50 = 0.70。股本溢价 = 40,000 × 0.70 = **$28,000**。收到现金共 48,000，其中股本按面值只记 40,000 × 0.50 = 20,000，差额 28,000 进股本溢价。',
  en:{ stem:'A company issues 40,000 ordinary shares of nominal value $0.50 each at $1.20 per share, all paid in cash. What is the share premium?',
    explain:'Premium per share = 1.20 − 0.50 = 0.70. Share premium = 40,000 × 0.70 = **$28,000**. Total cash received is 48,000, but share capital is recorded at nominal value only (40,000 × 0.50 = 20,000); the 28,000 excess goes to share premium.' } },

{ id:'x4-10', ch:17, type:'mcq', paper:'P1', level:2, lang:'zh',
  stem:'下列哪一项会使有限公司的留存收益减少？',
  options:['发行普通股收到的现金','本年发生的亏损','发行公司债券收到的现金','出售设备收到的现金'],
  answer:1,
  explain:'留存收益 = 以前年度累积利润 + 本年利润 − 股利。**本年亏损**直接冲减留存收益。发行股票增加股本与股本溢价；发债增加负债；出售设备只改变资产结构，除非产生处置损益。',
  en:{ stem:'Which of the following reduces a limited company’s retained earnings?',
    options:['Cash received from issuing ordinary shares','A loss made during the year','Cash received from issuing debentures','Cash received from selling equipment'],
    explain:'Retained earnings = accumulated profits brought forward + profit for the year − dividends. A **loss for the year** reduces it directly. Issuing shares increases share capital and share premium; debentures create a liability; selling equipment merely changes the mix of assets (unless there is a disposal gain or loss).' } },

{ id:'x4-11', ch:17, type:'tf', paper:'P1', level:2, lang:'zh',
  stem:'有限公司若当年盈利不足，可以不支付普通股股利，这并不构成违约。',
  answer:true,
  explain:'对。普通股股利由董事提议、股东批准，属于**利润分配**，盈利不足时可以不发，不构成违约。对比：公司债券（debenture）利息是**合同义务**，无论盈亏都必须支付。',
  en:{ stem:'If a limited company makes insufficient profit, it may omit the ordinary dividend without being in default.',
    explain:'True. An ordinary dividend is proposed by the directors and approved by the shareholders; it is an **appropriation of profit**, so it can be skipped in a bad year. By contrast, debenture interest is a **contractual obligation** payable whether or not a profit is made.' } },

{ id:'x4-12', ch:17, type:'fill', paper:'P1', level:2, lang:'zh',
  stem:'公司以高于面值的价格发行股票，超出面值的部分记入 {{1}}；历年未分配的利润累积在 {{2}}。',
  answers:[['股本溢价','股份溢价','share premium'],['留存收益','保留盈余','retained earnings']],
  explain:'股本按**面值**记入股本账户，超过面值的部分记「股本溢价」，两者都属于权益但性质不同；未分配的利润累积为「留存收益」，是公司内部融资的主要来源。',
  en:{ stem:'When shares are issued above nominal value, the excess is recorded in {{1}}; undistributed profits accumulate in {{2}}.',
    explain:'Share capital is recorded at **nominal value**; anything above that goes to share premium. Both are equity but of different nature. Undistributed profits accumulate as retained earnings, the company’s main internal source of finance.' } },

/* ---------------- Ch 18 · 俱乐部与非营利组织 ---------------- */
{ id:'x4-13', ch:18, type:'numeric', paper:'P2', level:3, lang:'zh', prefix:'$',
  stem:'俱乐部本年收到会费现金 $26,400；年初欠缴 $900、预收 $1,200；年末欠缴 $1,100、预收 $1,600。本年应确认的会费收入是多少？',
  answer:26200,
  explain:'26,400 + 年末欠缴 1,100 − 年初欠缴 900 + 年初预收 1,200 − 年末预收 1,600 = **$26,200**。口诀：应收「加年末减年初」，预收「加年初减年末」。',
  en:{ stem:'A club received subscriptions in cash of $26,400 during the year. Subscriptions owed at the start were $900 and in advance $1,200; at the end, owed $1,100 and in advance $1,600. What subscription income should be recognised for the year?',
    explain:'26,400 + 1,100 owed at end − 900 owed at start + 1,200 in advance at start − 1,600 in advance at end = **$26,200**. Rule: for amounts owed, add the closing and deduct the opening; for amounts in advance, add the opening and deduct the closing.' } },

{ id:'x4-14', ch:18, type:'numeric', paper:'P2', level:2, lang:'zh', prefix:'$',
  stem:'俱乐部本年会费收入 $31,400、活动收入 $6,200；场地租金 $11,300、活动成本 $4,100、设备折旧 $3,200。本年结余是多少？',
  answer:19000,
  explain:'收入合计 = 31,400 + 6,200 = 37,600。支出合计 = 11,300 + 4,100 + 3,200 = 18,600。结余 = 37,600 − 18,600 = **$19,000**。折旧虽不付现金，仍是收入与支出账户的支出。',
  en:{ stem:'A club has subscription income of $31,400 and event income of $6,200 for the year. Expenses are hall rent $11,300, event costs $4,100 and depreciation of equipment $3,200. What is the surplus for the year?',
    explain:'Total income = 31,400 + 6,200 = 37,600. Total expenditure = 11,300 + 4,100 + 3,200 = 18,600. Surplus = 37,600 − 18,600 = **$19,000**. Depreciation involves no cash but is still an expense in the income and expenditure account.' } },

{ id:'x4-15', ch:18, type:'mcq', paper:'P1', level:2, lang:'zh',
  stem:'俱乐部用银行存款购置设备，在财务报表中应如何处理？',
  options:['在收入与支出账户中记为支出','在收入与支出账户中记为收入','不计入收入与支出账户，只作为资本性支出影响资产负债表','贷记累积基金'],
  answer:2,
  explain:'购置设备是**资本性支出**，只是把资产从「银行存款」换成「设备」，不减少本年结余，因此不进收入与支出账户，只在资产负债表上调整资产结构（并以后每年计提折旧）。',
  en:{ stem:'A club buys equipment and pays by bank transfer. How should this be treated in the financial statements?',
    options:['As expenditure in the income and expenditure account','As income in the income and expenditure account','Not in the income and expenditure account; it is capital expenditure affecting only the statement of financial position','As a credit to the accumulated fund'],
    explain:'Buying equipment is **capital expenditure**: it merely swaps one asset (bank) for another (equipment) and does not reduce the surplus, so it is excluded from the income and expenditure account. Only the statement of financial position changes, and depreciation follows in later years.' } },

{ id:'x4-16', ch:18, type:'match', paper:'P1', level:2, lang:'zh',
  stem:'把非营利组织的项目与其正确的处理方式配对。',
  pairs:[['订阅会费 Subscriptions','收入，计入收入与支出账户'],['购置设备 Purchase of equipment','资本性支出，不进收入与支出账户'],['累积基金 Accumulated fund','相当于商业企业的资本'],['收支账户 Receipts and payments account','按现金制编制，记录实际收付']],
  explain:'判断关键：是否属于**本年**的收益或耗费。会费是本年的收入；设备是多年使用的资产；累积基金是历年结余的累积；收支账户只记录现金实际进出。',
  en:{ stem:'Match each non-profit item with its correct treatment.',
    pairs:[['Subscriptions','Income, included in the income and expenditure account'],['Purchase of equipment','Capital expenditure, excluded from the income and expenditure account'],['Accumulated fund','The equivalent of capital in a business'],['Receipts and payments account','Prepared on a cash basis, recording actual receipts and payments']],
    explain:'The test is whether the item belongs to **this year’s** income or consumption. Subscriptions are income of the year; equipment is an asset used for years; the accumulated fund is the cumulation of past surpluses; the receipts and payments account records only actual cash movements.' } },

/* ---------------- Ch 19 · 制造企业 ---------------- */
{ id:'x4-17', ch:19, type:'numeric', paper:'P2', level:3, lang:'zh', prefix:'$',
  stem:'直接材料 $96,000、直接人工 $54,000、直接费用 $6,000、制造费用 $42,000；在产品期初 $8,000、期末 $11,000。本期生产成本（完工产品成本）是多少？',
  answer:195000,
  explain:'主要成本 = 96,000 + 54,000 + 6,000 = 156,000。加制造费用 42,000 = 198,000。在产品增加 3,000（11,000 − 8,000），说明投入未全部完工，要**减去**：198,000 − 3,000 = **$195,000**。',
  en:{ stem:'Direct materials $96,000, direct labour $54,000, direct expenses $6,000 and manufacturing overheads $42,000. Work in progress was $8,000 at the start and $11,000 at the end. What is the cost of production (cost of goods manufactured)?',
    explain:'Prime cost = 96,000 + 54,000 + 6,000 = 156,000. Add overheads 42,000 = 198,000. Work in progress increased by 3,000 (11,000 − 8,000), meaning some input is not yet finished, so **deduct** it: 198,000 − 3,000 = **$195,000**.' } },

{ id:'x4-18', ch:19, type:'table', paper:'P2', level:3, lang:'zh',
  stem:'补全制造账户（金额单位 $）：期初原材料 $12,000、采购 $88,000、期末原材料 $15,000；直接人工 $46,000、直接费用 $4,000；制造费用 $38,000；在产品期初 $7,000、期末 $5,000。',
  head:['项目','金额'],
  rows:[
    { type:'sec', label:'原材料' },
    { type:'row', cells:[{ t:'期初原材料' }, { n:'12,000' }] },
    { type:'row', cells:[{ t:'加：采购' }, { n:'88,000' }] },
    { type:'row', cells:[{ t:'减：期末原材料' }, { n:'(15,000)' }] },
    { type:'total', cells:[{ t:'耗用原材料' }, { in:85000 }] },
    { type:'row', cells:[{ t:'直接人工' }, { n:'46,000' }] },
    { type:'row', cells:[{ t:'直接费用' }, { n:'4,000' }] },
    { type:'total', cells:[{ t:'主要成本' }, { in:135000 }] },
    { type:'row', cells:[{ t:'加：制造费用' }, { n:'38,000' }] },
    { type:'total', cells:[{ t:'小计（主要成本 + 制造费用）' }, { in:173000 }] },
    { type:'row', cells:[{ t:'加：在产品期初' }, { n:'7,000' }] },
    { type:'row', cells:[{ t:'减：在产品期末' }, { n:'(5,000)' }] },
    { type:'total', cells:[{ t:'完工产品成本' }, { in:175000 }] }
  ],
  explain:'耗用原材料 = 12,000 + 88,000 − 15,000 = 85,000；主要成本 = 85,000 + 46,000 + 4,000 = 135,000；加制造费用 38,000 = 173,000；在产品净减少 2,000（7,000 − 5,000），所以要**加上**：173,000 + 2,000 = **$175,000**。',
  en:{ stem:'Complete the manufacturing account (amounts in $): opening raw materials $12,000, purchases $88,000, closing raw materials $15,000; direct labour $46,000, direct expenses $4,000; overheads $38,000; work in progress $7,000 at the start and $5,000 at the end.',
    explain:'Raw materials consumed = 12,000 + 88,000 − 15,000 = 85,000. Prime cost = 85,000 + 46,000 + 4,000 = 135,000. Add overheads 38,000 = 173,000. Work in progress fell by 2,000 (7,000 − 5,000), so it is **added**: 173,000 + 2,000 = **$175,000**.' } },

{ id:'x4-19', ch:19, type:'mcq', paper:'P2', level:2, lang:'zh',
  stem:'制造企业的「销售成本」应如何计算？',
  options:['采购 + 期初存货 − 期末存货','生产成本 + 期初产成品 − 期末产成品','主要成本 + 制造费用','直接材料 + 直接人工 + 直接费用'],
  answer:1,
  explain:'制造企业不「采购」成品，而是自己生产：销售成本 = **生产成本 + 期初产成品 − 期末产成品**。选项 A 是贸易企业的算法，C、D 只是制造账户中的中间数，不是销售成本。',
  en:{ stem:'How is the cost of sales calculated for a manufacturing business?',
    options:['Purchases + opening inventory − closing inventory','Cost of production + opening finished goods − closing finished goods','Prime cost + manufacturing overheads','Direct materials + direct labour + direct expenses'],
    explain:'A manufacturer produces its own goods rather than buying them for resale, so cost of sales = **cost of production + opening finished goods − closing finished goods**. Option A is the trading business formula, while C and D are only intermediate figures inside the manufacturing account.' } },

{ id:'x4-20', ch:19, type:'tf', paper:'P1', level:2, lang:'zh',
  stem:'支付给生产工人的计件工资属于制造费用（间接成本）。',
  answer:false,
  explain:'错。计件工资能**直接**按产品件数归属到具体产品，属于**直接人工**（直接成本）。制造费用是无法直接归属的间接成本，例如厂房租金、机器折旧、车间主管工资。',
  en:{ stem:'Piece-rate wages paid to production workers are a manufacturing overhead (indirect cost).',
    explain:'False. Piece-rate wages can be traced **directly** to the goods produced, so they are **direct labour**, a direct cost. Overheads are indirect costs that cannot be traced to a unit of output, such as factory rent, machine depreciation and the factory supervisor’s salary.' } }

]);
