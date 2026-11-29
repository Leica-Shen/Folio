/* ============================================================
   glossary-a.js — 词库 · 第 1–14 章
   ============================================================ */
window.GLOSSARY = (window.GLOSSARY || []).concat([

/* ---------- Ch 1 会计的目的 ---------- */
{
  id: 'book-keeping', en: 'Book-keeping', zh: '簿记', ch: 1, cat: '基础', w: 8,
  enDef: 'The systematic recording and organising of the financial transactions of a business.',
  zhDef: '把企业每天发生的财务交易，系统、完整、按时地记下来。它是会计流程里最基础的那一段——只负责记，不负责解释。',
  eg: '咖啡店今天卖了 30 杯拿铁、付了 200 元水电费，你把这些一笔一笔记进本子，这就是簿记。',
  exam: 'Paper 1 常考 book-keeping 与 accounting 的区别，关键词是 recording（记录）vs analysing / interpreting（分析解读）。',
  rel: ['accounting', 'financial-data']
},
{
  id: 'accounting', en: 'Accounting', zh: '会计', ch: 1, cat: '基础', w: 9,
  enDef: 'The process of analysing, interpreting and summarising financial data to create reports that help decision making.',
  zhDef: '在簿记记下来的数据之上，做分类、汇总、分析、解读，最后做成报表给人看、帮人做决定。记是手段，看懂才是目的。',
  eg: '你把三个月的账汇总成一张利润表，发现奶茶毛利率在下降，于是决定换供应商——这一步就是会计。',
  exam: '会计流程六步要背得出：collect & record → classify → summarise → analyse → interpret → communicate。',
  rel: ['book-keeping', 'financial-statements', 'interested-parties']
},
{
  id: 'financial-data', en: 'Financial data', zh: '财务数据', ch: 1, cat: '基础', w: 6,
  enDef: 'Any aspect of a business that can be measured in monetary terms.',
  zhDef: '任何能用钱来衡量、并且值得记下来的企业信息。注意“能用钱衡量”是硬门槛——员工很有能力，但这不能直接记成一项资产。',
  eg: '“以 400 元赊销商品给 Amigo”是财务数据；“Amigo 对我们的服务很满意”不是。',
  rel: ['accounting', 'money-measurement-concept']
},
{
  id: 'financial-statements', en: 'Financial statements', zh: '财务报表', ch: 1, cat: '报表', w: 7,
  enDef: 'The statement of profit or loss and the statement of financial position, taken together.',
  zhDef: '一套报表通常指两张：利润表（这一年赚了多少）和资产负债表（年底这一天家底如何）。一个是录像，一个是照片。',
  eg: '利润表告诉你“这一年赚了 4 万”，资产负债表告诉你“年底手里有 1.2 万现金、欠供应商 8000”。',
  rel: ['statement-of-profit-or-loss', 'statement-of-financial-position']
},
{
  id: 'interested-parties', en: 'Interested parties', zh: '利益相关者', ch: 1, cat: '分析', w: 6,
  enDef: 'All the people or groups with a special interest in the financial information of a business, internal or external.',
  zhDef: '关心这家企业账目的人。内部的有老板、经理、员工；外部的有投资人、银行、税务局、供应商。他们看的其实是同一份报表的不同部分。',
  eg: '银行只看你“还得起钱吗”，税务局只看你“该交多少税”，买家只看你“值多少钱”。',
  exam: 'Paper 2 常问“某方关注哪项信息，为什么”，答题要“具体信息 + 具体用途”两段式。',
  rel: ['interested-parties', 'accounting']
},
{
  id: 'profitability', en: 'Profitability', zh: '盈利能力', ch: 1, cat: '分析', w: 6,
  enDef: 'The ability of a business to generate profit from its activities over a period.',
  zhDef: '企业赚钱的本事。注意它说的是一段时间（比如一年），而不是年底那一刻手里有多少钱。',
  eg: '两家店都赚 10 万，一家投入 50 万，一家投入 200 万，前者盈利能力更强。',
  rel: ['margin', 'roce', 'liquidity']
},
{
  id: 'liquidity', en: 'Liquidity', zh: '流动性', ch: 1, cat: '分析', w: 6,
  enDef: 'The ability of a business to meet its short-term debts as they fall due, using assets that can be quickly turned into cash.',
  zhDef: '短期还债的能力：手头的钱（和很快能变成钱的东西）够不够付马上要到期的账。',
  eg: '账上赚了钱，但全是客户欠着没付，供应商明天就来收钱——这就是“有利润，没流动性”。',
  exam: '利润 ≠ 现金是高频考点，Paper 2 常要求解释“为什么盈利的公司也会倒闭”。',
  rel: ['current-ratio', 'acid-test-ratio', 'working-capital']
},
{
  id: 'efficiency', en: 'Efficiency', zh: '效率', ch: 1, cat: '分析', w: 5,
  enDef: 'How well a business uses its resources to generate sales and control the money tied up in inventory and receivables.',
  zhDef: '用同样的资源，能不能做出更多生意、少压一点钱在存货和欠款上。',
  eg: '两家店都备 10 万的货，一家一个月卖光，一家压了半年，前者效率高。',
  rel: ['rate-of-inventory-turnover', 'trade-receivables-turnover']
},

/* ---------- Ch 2 会计恒等式 ---------- */
{
  id: 'accounting-equation', en: 'Accounting equation', zh: '会计恒等式', ch: 2, cat: '基础', w: 10,
  enDef: 'Assets = Liabilities + Owner’s equity. A formula showing that everything a business owns is funded either by the owner or by outsiders.',
  zhDef: '资产 = 负债 + 所有者权益。它不是在讲道理，而是在陈述一个事实：企业的每一样东西，钱都来自某个人——要么是老板，要么是外人。永远平衡。',
  eg: '你有 5 万现金（资产），其中 3 万是向朋友借的（负债），那么属于你自己的只有 2 万（权益）。5 = 3 + 2。',
  exam: '任何一笔交易记完，恒等式都必须仍然成立。做分录题时，这是你自查的最后一道关。',
  rel: ['assets', 'liabilities', 'owners-equity', 'duality-concept']
},
{
  id: 'assets', en: 'Assets', zh: '资产', ch: 2, cat: '基础', w: 10,
  enDef: 'Resources of monetary value that a business owns or is owed.',
  zhDef: '企业拥有的、或者别人欠企业的、能用钱衡量的资源。判断标准两条：能带来未来好处 + 归企业控制。',
  eg: '现金、货车、店面、客户欠你的钱，都是资产。租来的店面不是——你不拥有它。',
  exam: '常见陷阱：把“租来的资产”当资产；把“老板个人的车”当企业资产（违反主体概念）。',
  rel: ['non-current-assets', 'current-assets', 'accounting-equation']
},
{
  id: 'liabilities', en: 'Liabilities', zh: '负债', ch: 2, cat: '基础', w: 10,
  enDef: 'Amounts that the business owes to outsiders.',
  zhDef: '企业欠外部人的钱或义务。关键词是“外部”——欠老板自己的钱不算负债，那叫权益。',
  eg: '欠供应商的货款、欠银行的贷款、欠税务局的税，都是负债。',
  rel: ['current-liabilities', 'non-current-liabilities', 'trade-payables']
},
{
  id: 'owners-equity', en: 'Owner’s equity', zh: '所有者权益', ch: 2, cat: '基础', w: 10,
  enDef: 'The total monetary value of the owner’s interest in the business; what the business owes to its owner.',
  zhDef: '企业资产扣掉负债后，真正属于老板的那部分。也叫资本（capital）。它是一个“剩余”概念：先把外人的钱还清，剩下的才是你的。',
  eg: '店里有 8 万资产，欠别人 3 万，你的权益就是 5 万。',
  exam: '恒等式变形要熟：权益 = 资产 − 负债。求资本时常常就是这一条。',
  rel: ['capital', 'accounting-equation', 'drawings']
},
{
  id: 'capital', en: 'Capital', zh: '资本', ch: 2, cat: '基础', w: 8,
  enDef: 'The amount invested by the owner into the business.',
  zhDef: '老板投进企业的钱或资产。它是所有者权益的主要来源，但权益还会因为利润增加、因为提款减少，所以资本 ≠ 权益（严格来说）。',
  eg: '开业时你投入 5 万现金，这 5 万就是资本。',
  rel: ['owners-equity', 'capital-owed', 'drawings']
},
{
  id: 'capital-owed', en: 'Capital owed', zh: '应得资本', ch: 2, cat: '基础', w: 5,
  enDef: 'The amount owed to a business owner by the business on a given day.',
  zhDef: '在某一天，企业欠老板多少钱——也就是那一天的权益金额。',
  eg: '12 月 31 日，资产 9 万、负债 4 万，则当日应得资本为 5 万。',
  rel: ['capital', 'owners-equity']
},
{
  id: 'capital-employed', en: 'Capital employed', zh: '运用资本', ch: 2, cat: '分析', w: 7,
  enDef: 'The total funds used by the business on a given day; often equity plus non-current liabilities.',
  zhDef: '企业这一天动用的全部长期资金。独资企业通常就是“期初资本 + 本年利润 − 提款”；公司则多一项长期借款。',
  eg: '期初资本 4 万，本年利润 1.5 万，提款 5 千，则运用资本 = 5 万。',
  exam: 'ROCE 的分母就是它。分母用错，整道题白做。',
  rel: ['roce', 'working-capital']
},
{
  id: 'drawings', en: 'Drawings', zh: '提款', ch: 2, cat: '基础', w: 8,
  enDef: 'Money or goods taken out of the business by the owner for personal use.',
  zhDef: '老板从企业里拿走钱或货，用于私人用途。它不是费用，不进利润表——它减少的是权益。',
  eg: '你从店里拿 2000 元交房租（自己家的），记账是“借：提款，贷：现金”。',
  exam: '最高频错误之一：把提款当费用。记住——提款减少资本，不影响利润。',
  rel: ['capital', 'owners-equity']
},
{
  id: 'non-current-assets', en: 'Non-current assets', zh: '非流动资产', ch: 2, cat: '基础', w: 8,
  enDef: 'Assets the business intends to keep and use for more than one accounting period, such as machinery and vehicles.',
  zhDef: '打算长期使用（超过一年）的资产，比如店面、货车、机器。它们不是拿来卖的，是拿来干活的。',
  eg: '咖啡机、送货车、装修，都是非流动资产。',
  exam: '非流动资产在资产负债表里要扣掉累计折旧，列示的是账面净值（NBV）。',
  rel: ['depreciation', 'net-book-value', 'current-assets']
},
{
  id: 'current-assets', en: 'Current assets', zh: '流动资产', ch: 2, cat: '基础', w: 8,
  enDef: 'Assets that can be sold, used up or consumed through the normal workings of the business within a year.',
  zhDef: '一年内会被卖掉、用掉或变成钱的资产。顺序通常按“变现快慢”排：存货 → 应收 → 现金。',
  eg: '库存的咖啡豆、客户欠的钱、银行里的现金，都是流动资产。',
  rel: ['inventory', 'trade-receivables', 'current-liabilities']
},
{
  id: 'current-liabilities', en: 'Current liabilities', zh: '流动负债', ch: 2, cat: '基础', w: 8,
  enDef: 'Debts that must be paid within a year of the statement of financial position date.',
  zhDef: '一年内要还清的欠款。常见的有欠供应商的货款、银行透支、要交的税。',
  eg: '欠咖啡豆供应商 6000 元，三个月内要付，就是流动负债。',
  rel: ['trade-payables', 'working-capital', 'current-ratio']
},
{
  id: 'non-current-liabilities', en: 'Non-current liabilities', zh: '非流动负债', ch: 2, cat: '基础', w: 6,
  enDef: 'Debts that do not fall due for payment within the next twelve months, such as a long-term bank loan.',
  zhDef: '一年以后才需要还的长期借款。银行给的五年期装修贷款就是典型。',
  eg: '三年期的 20 万银行贷款，属于非流动负债。',
  rel: ['current-liabilities', 'capital-employed', 'debentures']
},
{
  id: 'trade-receivables', en: 'Trade receivables', zh: '应收账款', ch: 2, cat: '基础', w: 8,
  enDef: 'Amounts owed to the business by its customers for goods or services sold on credit.',
  zhDef: '客户赊账买货、欠你的钱。它是一项流动资产。以前教材叫 debtors。',
  eg: 'Amigo 赊了 400 元的咖啡豆，还没付款，这 400 元就是应收账款。',
  exam: '术语改版：debtors → trade receivables，creditors → trade payables。写旧词可能扣分。',
  rel: ['trade-payables', 'irrecoverable-debt', 'current-assets']
},
{
  id: 'trade-payables', en: 'Trade payables', zh: '应付账款', ch: 2, cat: '基础', w: 8,
  enDef: 'Businesses or individuals to whom the business owes money for goods or services bought on credit.',
  zhDef: '你赊账进货、欠供应商的钱。它是一项流动负债。以前叫 creditors。',
  eg: '你向豆商赊了 6000 元生豆，下月付，这 6000 元就是应付账款。',
  rel: ['trade-receivables', 'current-liabilities']
},
{
  id: 'statement-of-affairs', en: 'Statement of affairs', zh: '财产状况表', ch: 2, cat: '报表', w: 6,
  enDef: 'A statement listing the assets and liabilities of a business in order to calculate its capital.',
  zhDef: '当账目不全、不知道资本是多少时，用“资产 − 负债”倒推出来的表。它是资产负债表的替代品。',
  eg: '小摊贩没有正规账簿，年底盘一下货、数一下钱、列一下欠款，算出“我值多少钱”，这就是财产状况表。',
  exam: '不完整记录（Ch 20）必用。格式上资产、负债要分类，最后一行倒挤资本。',
  rel: ['incomplete-records', 'capital-owed']
},

/* ---------- Ch 3 复式记账 ---------- */
{
  id: 'double-entry-system', en: 'Double entry system of book-keeping', zh: '复式记账体系', ch: 3, cat: '记录', w: 10,
  enDef: 'A system ensuring each transaction has equal and opposite effects in at least two different accounts.',
  zhDef: '每一笔交易都记两次：一笔记“借”，一笔记“贷”，金额相等。因为它有借必有贷、借贷必相等，所以账永远能自己检查自己。',
  eg: '用现金 500 元买咖啡豆：存货增加 500（借），现金减少 500（贷）。两笔同时发生。',
  exam: '判断对错时记住：不是“两个账户”，是“至少两个”；可以多借多贷，但借贷总额必须相等。',
  rel: ['duality-concept', 'debit', 'credit', 'accounting-equation']
},
{
  id: 'duality-concept', en: 'Duality concept', zh: '双重性概念', ch: 3, cat: '概念', w: 7,
  enDef: 'Requires two entries to be made for every transaction — one account debited and another credited.',
  zhDef: '复式记账背后的那条原则：任何交易都有两面（你得到什么、你付出什么），所以必须记两笔。',
  eg: '你买了一台 8000 元的机器，用银行存款付：你“得到”机器，“失去”现金，两面都要记。',
  rel: ['double-entry-system', 'accounting-equation']
},
{
  id: 'account', en: 'Account', zh: '账户', ch: 3, cat: '记录', w: 7,
  enDef: 'A record in the ledgers used to collect and store debit and credit amounts relating to an asset, liability, capital, income or expense.',
  zhDef: '分类账里为某一类对象专设的“格子”，把同类的借贷发生额都堆在这里，最后算出余额。',
  eg: '所有和机器有关的交易，都进“机器账户”。',
  rel: ['ledger', 'debit', 'credit', 'balance']
},
{
  id: 'debit', en: 'Debit (Dr)', zh: '借方', ch: 3, cat: '记录', w: 10,
  enDef: 'The left-hand side of an account; an entry made on the left.',
  zhDef: '账户的左边。记在左边就叫“借”。注意：借不等于“减少”，它是左边，具体增减取决于账户类型。',
  eg: '资产增加记借方，费用增加也记借方。',
  exam: 'DEAD CLIC 口诀：Debit = Expenses, Assets, Drawings；Credit = Liabilities, Income, Capital。',
  rel: ['credit', 'double-entry-system']
},
{
  id: 'credit', en: 'Credit (Cr)', zh: '贷方', ch: 3, cat: '记录', w: 10,
  enDef: 'The right-hand side of an account; an entry made on the right.',
  zhDef: '账户的右边。记在右边就叫“贷”。',
  eg: '负债增加记贷方，收入增加也记贷方。',
  rel: ['debit', 'double-entry-system']
},
{
  id: 'ledger', en: 'Ledger', zh: '分类账', ch: 3, cat: '记录', w: 8,
  enDef: 'A book that collects groups of accounts of the same type, such as the sales ledger or the nominal ledger.',
  zhDef: '把账户按类别集中管理的“大本子”。常见分法：销售分类账（客户）、采购分类账（供应商）、总分类账（其余全部）。',
  eg: '所有客户的账户放在销售分类账里，所有供应商的账户放在采购分类账里。',
  rel: ['account', 'sales-ledger', 'nominal-ledger']
},
{
  id: 'debit-balance', en: 'Debit balance', zh: '借方余额', ch: 3, cat: '记录', w: 6,
  enDef: 'A balance brought down on the credit side of an account, arising when total debits exceed total credits.',
  zhDef: '一个账户借方合计大于贷方合计时，差额写在贷方（作为 balance c/d），结转下来就是借方余额。资产和费用通常是借方余额。',
  eg: '现金账户借方 5000、贷方 3200，余额 1800 在借方。',
  exam: '“余额写在反方向”是记账规范，答题时 balance c/d 的位置经常被考。',
  rel: ['credit-balance', 'balance']
},
{
  id: 'credit-balance', en: 'Credit balance', zh: '贷方余额', ch: 3, cat: '记录', w: 6,
  enDef: 'A balance brought down on the debit side of an account, arising when total credits exceed total debits.',
  zhDef: '贷方合计大于借方合计时的差额。负债、收入、资本通常是贷方余额。',
  eg: '应付账款贷方 6000、借方 2000，余额 4000 在贷方。',
  rel: ['debit-balance', 'balance']
},
{
  id: 'balance', en: 'Balance', zh: '余额', ch: 3, cat: '记录', w: 7,
  enDef: 'The difference between the total debits and total credits of an account.',
  zhDef: '借贷两边轧差后剩下的数。账户每记一笔都可以重算一次余额，这叫 running balance。',
  eg: '现金账户借 1000、贷 300、贷 200，余额 500。',
  rel: ['debit-balance', 'credit-balance']
},
{
  id: 'personal-account', en: 'Personal account', zh: '个人账户', ch: 3, cat: '记录', w: 5,
  enDef: 'The account of a customer or supplier in the sales or purchases ledger.',
  zhDef: '给某一个具体客户或供应商开的账户，记录“他欠我多少”或“我欠他多少”。',
  eg: 'Amigo 的账户就是个人账户。',
  rel: ['ledger', 'trade-receivables', 'trade-payables']
},
{
  id: 'posting', en: 'Posting', zh: '过账', ch: 3, cat: '记录', w: 6,
  enDef: 'Transferring entries from a book of prime entry to the relevant ledger accounts.',
  zhDef: '把原始分录簿里的汇总数，抄到分类账对应的账户里。这一步容易错，因为要拆成借贷两笔。',
  eg: '销售簿合计 12,000，过账时借“应收账款 12,000”、贷“销售 12,000”。',
  rel: ['book-of-prime-entry', 'ledger']
},
{
  id: 'contra-entry', en: 'Contra entry', zh: '对冲分录', ch: 3, cat: '记录', w: 5,
  enDef: 'An entry recording a transfer between two accounts of the same business, such as cash paid into the bank.',
  zhDef: '同一家企业内部两个账户之间的转钱，比如把现金存进银行。它不影响企业的总财富，只是钱换了个口袋。',
  eg: '存 3000 元现金进银行：借“银行”，贷“现金”。',
  exam: '现金簿里 contras 栏是必考细节，注意它不经过任何第三方账户。',
  rel: ['cash-book', 'double-entry-system']
},

/* ---------- Ch 4 商业单据 ---------- */
{
  id: 'invoice', en: 'Invoice', zh: '发票', ch: 4, cat: '凭证', w: 7,
  enDef: 'A document sent by a seller to a buyer showing details of goods sold, their prices, and the amount due.',
  zhDef: '卖方开给买方的“要钱清单”：卖了什么、多少、单价、总价、什么时候付。它是赊销交易的原始证据。',
  eg: '你卖给 Amigo 20 袋咖啡豆，开出 400 元发票，Amigo 凭这张单子入账。',
  exam: '同一个东西，卖方叫 sales invoice，买方叫 purchase invoice——名字随视角变。',
  rel: ['sales-invoice', 'purchase-invoice', 'credit-note']
},
{
  id: 'sales-invoice', en: 'Sales invoice', zh: '销售发票', ch: 4, cat: '凭证', w: 6,
  enDef: 'The copy of an invoice kept by the seller, recording goods sold on credit.',
  zhDef: '卖方自己留存的那一联发票。它是记“销售”和“应收账款”的依据。',
  eg: '你开出并留底的 400 元发票，就是销售发票。',
  rel: ['invoice', 'sales-journal']
},
{
  id: 'purchase-invoice', en: 'Purchase invoice', zh: '采购发票', ch: 4, cat: '凭证', w: 6,
  enDef: 'The invoice received by the buyer, recording goods bought on credit.',
  zhDef: '买方收到的那一联发票。它是记“采购”和“应付账款”的依据。',
  eg: '豆商开给你、你收到的那张单子。',
  rel: ['invoice', 'purchases-journal']
},
{
  id: 'credit-note', en: 'Credit note', zh: '贷项通知单', ch: 4, cat: '凭证', w: 7,
  enDef: 'A document sent by a seller to a buyer reducing the amount owed, usually because goods were returned or faulty.',
  zhDef: '卖方开给买方的“减账通知”：因为退货或货物有问题，原来欠的钱可以减少这么多。',
  eg: 'Amigo 退回 5 袋受潮的豆子，你开一张 100 元的贷项通知单给他。',
  exam: '贷项通知单不是付款凭证。它冲减的是应收/应付，不动现金。',
  rel: ['debit-note', 'sales-returns-journal', 'purchases-returns-journal']
},
{
  id: 'debit-note', en: 'Debit note', zh: '借项通知单', ch: 4, cat: '凭证', w: 6,
  enDef: 'A document sent by a buyer to a seller when goods are returned, requesting a reduction in the amount owed.',
  zhDef: '买方发出的“我要少付你一点”的通知，通常对应退货。它和贷项通知单是一体两面。',
  eg: '你退货给豆商时，也开一张借项通知单给自己记账。',
  rel: ['credit-note']
},
{
  id: 'statement-of-account', en: 'Statement of account', zh: '对账单', ch: 4, cat: '凭证', w: 5,
  enDef: 'A monthly document sent by a supplier listing all transactions for the period and the closing balance due.',
  zhDef: '供应商每月寄来的“这月我们之间发生了什么”汇总单，最后一行是“你现在共欠我多少”。',
  eg: '豆商月底寄来对账单：本月发货 3 次共 9000，已付 3000，还欠 6000。',
  exam: '对账单要和自己的采购分类账核对，不一致要查原因。',
  rel: ['trade-payables', 'bank-statement']
},
{
  id: 'cheque', en: 'Cheque', zh: '支票', ch: 4, cat: '凭证', w: 6,
  enDef: 'A written order to a bank to pay a stated sum from the drawer’s account to the payee.',
  zhDef: '你写给银行的付款指令：请从我的账户付这笔钱给这个人。',
  eg: '你开一张 2000 元支票付房租。',
  rel: ['drawer', 'drawee', 'payee', 'dishonoured-cheque']
},
{
  id: 'drawer', en: 'Drawer', zh: '出票人', ch: 4, cat: '凭证', w: 4,
  enDef: 'The person or company who writes and signs a cheque.',
  zhDef: '开支票的那个人——从自己账户里掏钱的一方。',
  rel: ['cheque', 'drawee', 'payee']
},
{
  id: 'drawee', en: 'Drawee', zh: '付款银行', ch: 4, cat: '凭证', w: 4,
  enDef: 'The bank on which a cheque is drawn; the bank that is ordered to pay.',
  zhDef: '支票上写的“付款银行”，也就是出票人的开户行。',
  rel: ['cheque', 'drawer']
},
{
  id: 'payee', en: 'Payee', zh: '收款人', ch: 4, cat: '凭证', w: 4,
  enDef: 'The person or company to whom a cheque is made payable.',
  zhDef: '支票上写的“付给谁”——收钱的一方。',
  rel: ['cheque', 'drawer']
},
{
  id: 'dishonoured-cheque', en: 'Dishonoured cheque', zh: '退票', ch: 4, cat: '凭证', w: 6,
  enDef: 'A cheque that has been rejected for payment when presented at the bank, for example because of insufficient funds.',
  zhDef: '收到支票存进银行，结果银行说“付不了”。常见原因：对方账户钱不够、签名不符、账户已关闭。',
  eg: '客户开的 800 元支票因余额不足被退回，你不但没收到钱，银行还扣了 20 元手续费。',
  exam: '退票要做两件事：冲回原来的收款，再把这笔款记成应收账款（通常还要重开）。',
  rel: ['cheque', 'bank-reconciliation']
},
{
  id: 'paying-in-slip', en: 'Paying-in slip', zh: '存款单', ch: 4, cat: '凭证', w: 4,
  enDef: 'A document completed when depositing cash or cheques into a bank account, listing the items paid in.',
  zhDef: '往银行存现金或支票时填的单子，写明存了什么、多少。它是现金簿“银行”栏的凭证。',
  rel: ['cash-book', 'bank-statement']
},
{
  id: 'trade-discount', en: 'Trade discount', zh: '商业折扣', ch: 4, cat: '凭证', w: 6,
  enDef: 'A reduction in the list price given to a customer, for example for buying in bulk; it is not recorded in the ledger.',
  zhDef: '因为买得多或长期合作，在标价上直接打的折。注意：它不出现在账簿里——发票上直接按净额入账。',
  eg: '标价 1000 元，商业折扣 20%，发票金额就是 800 元，账上只记 800。',
  exam: '必考对比：trade discount 不入账；cash discount 入账（作为折扣允许/折扣收到）。',
  rel: ['cash-discount', 'list-price']
},
{
  id: 'cash-discount', en: 'Cash discount', zh: '现金折扣', ch: 4, cat: '凭证', w: 7,
  enDef: 'A reduction given to a customer for paying a debt promptly; recorded in the ledger.',
  zhDef: '为了让人早点付钱而给的折扣。它要入账：你给别人的叫“折扣允许”（费用），别人给你的叫“折扣收到”（收入）。',
  eg: '欠款 6000 元，10 天内付打 2% 折，客户付了 5880 元，差额 120 元是折扣允许。',
  rel: ['trade-discount', 'discounts-allowed', 'discounts-received']
},
{
  id: 'list-price', en: 'List price', zh: '标价', ch: 4, cat: '凭证', w: 4,
  enDef: 'The price at which goods are advertised, before any trade discount is deducted.',
  zhDef: '价目表上写的原价，扣商业折扣之前的价格。',
  rel: ['trade-discount']
},
{
  id: 'source-document', en: 'Source document', zh: '原始凭证', ch: 4, cat: '凭证', w: 6,
  enDef: 'The document that provides evidence that a transaction took place, such as an invoice or receipt.',
  zhDef: '证明“这笔交易真的发生了”的纸质或电子证据。没有原始凭证，就不该入账。',
  rel: ['invoice', 'receipt', 'audit-trail']
},
{
  id: 'internal-controls', en: 'Internal controls', zh: '内部控制', ch: 4, cat: '现代', w: 6,
  enDef: 'Processes and procedures implemented by a business to safeguard its assets and ensure the accuracy of its records.',
  zhDef: '企业自己设的“防错防偷”机制：比如两人共同签字、定期对账、凭证编号连续。',
  eg: '付款要两个人签字，一个人管钱一个人管账，这就是最基本的内部控制。',
  rel: ['audit-trail', 'cyber-security']
},

/* ---------- Ch 5 原始分录簿 ---------- */
{
  id: 'book-of-prime-entry', en: 'Book of prime entry', zh: '原始分录簿', ch: 5, cat: '记录', w: 9,
  enDef: 'A book where transactions are first listed in date order before being posted to the ledger.',
  zhDef: '交易第一次被写下来的地方，按日期排列。也叫日记簿。先记这里，再汇总过账，账才不容易乱。',
  eg: '一天卖了 20 单，先在销售簿写 20 行，当天合计过账一次，而不是过 40 次账。',
  exam: '五本要背：销售簿、采购簿、销售退货簿、采购退货簿、现金簿；另有总日记簿处理其余。',
  rel: ['sales-journal', 'purchases-journal', 'cash-book', 'general-journal']
},
{
  id: 'sales-journal', en: 'Sales journal', zh: '销售簿', ch: 5, cat: '记录', w: 7,
  enDef: 'A book of prime entry recording goods sold on credit, in date order.',
  zhDef: '专门记“赊销”的流水簿。现销不进这里，进现金簿。',
  eg: '1 月 3 日赊卖给 Amigo 400 元，记销售簿第 1 行。',
  exam: '只记赊销（credit sales）。这是最高频的判断点。',
  rel: ['book-of-prime-entry', 'sales-invoice']
},
{
  id: 'purchases-journal', en: 'Purchases journal', zh: '采购簿', ch: 5, cat: '记录', w: 7,
  enDef: 'A book of prime entry recording goods bought on credit, in date order.',
  zhDef: '专门记“赊购”的流水簿。只记商品（用于转售的货），买设备不进这里。',
  eg: '1 月 5 日向豆商赊购 6000 元生豆，记采购簿。',
  rel: ['book-of-prime-entry', 'purchases']
},
{
  id: 'sales-returns-journal', en: 'Sales returns journal', zh: '销售退货簿', ch: 5, cat: '记录', w: 5,
  enDef: 'A book of prime entry recording goods returned to the business by customers.',
  zhDef: '客户把货退回来时记的簿。也叫 returns inwards journal。',
  eg: 'Amigo 退回 100 元的货，记销售退货簿。',
  rel: ['returns-inwards', 'credit-note']
},
{
  id: 'purchases-returns-journal', en: 'Purchases returns journal', zh: '采购退货簿', ch: 5, cat: '记录', w: 5,
  enDef: 'A book of prime entry recording goods returned by the business to suppliers.',
  zhDef: '你把货退给供应商时记的簿。也叫 returns outwards journal。',
  eg: '把受潮的 200 元豆子退回豆商，记采购退货簿。',
  rel: ['returns-outwards', 'debit-note']
},
{
  id: 'general-journal', en: 'General journal', zh: '总日记簿', ch: 5, cat: '记录', w: 6,
  enDef: 'A book of prime entry used to record transactions that do not fit in any other book, such as opening entries and corrections.',
  zhDef: '“其余全归我”的簿：开账分录、更正分录、购买非流动资产、老板提货等，都写在这里。',
  exam: '总日记簿每笔都要写叙述（narration），说明为什么这么记。',
  rel: ['narration', 'book-of-prime-entry']
},
{
  id: 'narration', en: 'Narration', zh: '摘要说明', ch: 5, cat: '记录', w: 4,
  enDef: 'A brief explanation of a transaction recorded in the journal, sometimes referencing the source document.',
  zhDef: '总日记簿里那句“为什么这么记”的说明文字。',
  eg: '“更正 3 月 5 日销售簿过账错误，原始凭证 INV-0312”。',
  rel: ['general-journal']
},
{
  id: 'cash-book', en: 'Cash book', zh: '现金簿', ch: 5, cat: '记录', w: 8,
  enDef: 'A book containing the bank and cash accounts of a business; may be two-column or three-column if discounts are recorded.',
  zhDef: '同时记现金和银行的账簿。它既是原始分录簿，又是分类账的一部分——这是它特殊的地方。',
  eg: '收 500 元现金、付 2000 元支票，都在现金簿里。',
  exam: '三栏现金簿 = 现金 + 银行 + 折扣。折扣栏只出现在收付双方，不涉及第三方。',
  rel: ['book-of-prime-entry', 'three-column-cash-book', 'petty-cash-book']
},
{
  id: 'three-column-cash-book', en: 'Three-column cash book', zh: '三栏现金簿', ch: 5, cat: '记录', w: 6,
  enDef: 'A cash book with columns for cash, bank and discount.',
  zhDef: '在现金、银行两栏之外，再加一栏折扣的现金簿。',
  eg: '客户欠 6000，10 天内付款打 2% 折，收到 5880，折扣 120 记在折扣栏。',
  rel: ['cash-book', 'cash-discount']
},
{
  id: 'petty-cash-book', en: 'Petty cash book', zh: '零用金簿', ch: 5, cat: '记录', w: 5,
  enDef: 'A book used to record small cash payments, operating on the imprest system.',
  zhDef: '记小额零星开支（打车、买笔、买胶带）的簿。用定额备用金制管理。',
  eg: '月初给行政 500 元零用金，月底花掉 380，再补 380，恢复 500。',
  rel: ['imprest', 'petty-cash-voucher']
},
{
  id: 'imprest', en: 'Imprest (float)', zh: '定额备用金', ch: 5, cat: '记录', w: 5,
  enDef: 'A fixed amount of money given to a petty cashier, which is reimbursed periodically to restore the original amount.',
  zhDef: '给零用金管理员的一笔固定金额，花多少补多少，始终保持这个数。好处是金额可控、容易查。',
  eg: '定额 500 元，花了 380，就补 380 回去——不是补 500。',
  exam: '理赔金额 = 已花金额，不是定额。这个点经常被设计成陷阱。',
  rel: ['petty-cash-book']
},
{
  id: 'petty-cash-voucher', en: 'Petty cash voucher', zh: '零用金凭证', ch: 5, cat: '凭证', w: 4,
  enDef: 'A document showing details of a small cash payment, signed by the person receiving the money.',
  zhDef: '每一笔零用支出的凭证，写明用途、金额、日期，并由收款人签字。',
  rel: ['petty-cash-book', 'imprest']
},

/* ---------- Ch 6 试算平衡表 ---------- */
{
  id: 'trial-balance', en: 'Trial balance', zh: '试算平衡表', ch: 6, cat: '验证', w: 9,
  enDef: 'A statement listing the balances of all the ledger accounts at a given date, with debit and credit balances in separate columns, which should total the same.',
  zhDef: '把所有账户余额按借贷分两列列出来，检查两边合计是否相等。相等 ≠ 没错，不相等 = 一定错。',
  eg: '借方合计 82,400，贷方合计 82,400，试算表平了。',
  exam: '必答：试算表能发现哪些错误？不能发现哪些？——它只能发现“金额不平”的错误。',
  rel: ['suspense-account', 'error-of-omission']
},
{
  id: 'suspense-account', en: 'Suspense account', zh: '暂记账户', ch: 6, cat: '验证', w: 7,
  enDef: 'A temporary account opened to hold the difference when a trial balance does not balance.',
  zhDef: '试算表合不上时，把差额先塞进这个“临时筐”，等查明原因再一笔笔转出去。它必须最后清零。',
  eg: '借方多 300，就贷“暂记账户 300”，让试算表先平。',
  exam: '到最后一道题时，暂记账户余额必须为 0；不为 0 说明还没查干净。',
  rel: ['trial-balance', 'error-of-commission']
},
{
  id: 'error-of-omission', en: 'Error of omission', zh: '遗漏错误', ch: 7, cat: '验证', w: 6,
  enDef: 'An error where a transaction is completely left out of the accounting records.',
  zhDef: '整笔交易压根没记——两边都没记，所以试算表照样是平的。',
  eg: '一张 800 元的发票忘登记，账上完全没这笔。',
  exam: '所有“两边都没记”或“两边记错同样金额”的错误，都不影响试算表平衡。',
  rel: ['trial-balance']
},
{
  id: 'error-of-commission', en: 'Error of commission', zh: '记错账户错误', ch: 7, cat: '验证', w: 6,
  enDef: 'An error where a transaction is entered in the correct class of account but the wrong account within that class.',
  zhDef: '记对了类别，记错了对象。比如该记 A 客户，记成了 B 客户——都是应收账款，试算表照样平。',
  eg: '把付给 Amigo 的款记到了 Ben 的账户里。',
  rel: ['error-of-principle', 'trial-balance']
},
{
  id: 'error-of-principle', en: 'Error of principle', zh: '原则性错误', ch: 7, cat: '验证', w: 7,
  enDef: 'An error where an item is entered in the wrong class of account, for example capital expenditure treated as revenue expenditure.',
  zhDef: '把性质搞错了：该记资产记成了费用，该记资本记成了收入。它通常不影响试算表平衡，但会把利润算错。',
  eg: '买机器 20,000 元记成了“修理费”——资产变费用，本年利润被压低了 20,000。',
  exam: 'Paper 2 高频：判断错误类型 + 说明对利润的影响 + 计算更正后的利润。',
  rel: ['capital-expenditure', 'revenue-expenditure', 'error-of-commission']
},
{
  id: 'error-of-original-entry', en: 'Error of original entry', zh: '原始记录错误', ch: 7, cat: '验证', w: 6,
  enDef: 'An error where the wrong amount is entered in the books, but the same wrong amount is used for both the debit and the credit.',
  zhDef: '金额写错了，但借贷两边用的是同一个错数，所以试算表还是平的。',
  eg: '实际 900 元，两边都记成 90 元。',
  rel: ['error-of-complete-reversal']
},
{
  id: 'error-of-complete-reversal', en: 'Error of complete reversal of entries', zh: '完全反向记录', ch: 7, cat: '验证', w: 6,
  enDef: 'An error where the correct accounts and amounts are used but the debit and credit entries are reversed.',
  zhDef: '账户和金额都对，就是借贷方向全反了。两边金额仍然相等，所以试算表平。',
  eg: '该借现金贷销售，记成了借销售贷现金。',
  exam: '反向后，相关账户余额会错成“两倍差额”。更正时按原差额的两倍反向调整。',
  rel: ['error-of-original-entry', 'suspense-account']
},
{
  id: 'compensating-errors', en: 'Compensating errors', zh: '相互抵消的错误', ch: 7, cat: '验证', w: 6,
  enDef: 'Two or more errors that cancel each other out, so the trial balance still balances.',
  zhDef: '两个错误刚好互相抵消，试算表看起来完美无缺。这是最阴险的一种。',
  eg: '借方多记 200，同时贷方也少记 200。',
  rel: ['trial-balance']
},
{
  id: 'overcast', en: 'Overcast', zh: '合计多计', ch: 6, cat: '验证', w: 5,
  enDef: 'Recording a total that is higher than the correct total of the items.',
  zhDef: '加总加多了。会让试算表不平。',
  rel: ['undercast', 'casting']
},
{
  id: 'undercast', en: 'Undercast', zh: '合计少计', ch: 6, cat: '验证', w: 5,
  enDef: 'Recording a total that is lower than the correct total of the items.',
  zhDef: '加总加少了。同样会让试算表不平。',
  rel: ['overcast', 'casting']
},
{
  id: 'casting', en: 'Casting', zh: '加总', ch: 6, cat: '验证', w: 4,
  enDef: 'The process of totalling a column of figures.',
  zhDef: '把一列数字加起来求合计的动作。',
  rel: ['overcast', 'undercast']
},
{
  id: 'suspense-account-correction', en: 'Correction of errors', zh: '错账更正', ch: 7, cat: '验证', w: 7,
  enDef: 'The process of using journal entries to put right errors found in the accounting records.',
  zhDef: '发现错误后用更正分录改回来。原则：先看它是否影响试算表，再决定要不要经过暂记账户。',
  eg: '金额少记 90，更正时补记 90，不经过暂记账户（因为两边都少记，试算表平）。',
  rel: ['suspense-account', 'error-of-principle']
},

/* ---------- Ch 8 银行调节 ---------- */
{
  id: 'bank-reconciliation', en: 'Bank reconciliation', zh: '银行存款余额调节', ch: 8, cat: '验证', w: 8,
  enDef: 'A process explaining the difference between the bank balance shown on the bank statement and the balance shown in the cash book at a particular date.',
  zhDef: '解释“我的账”和“银行的账”为什么对不上。绝大多数时候不是谁错了，只是有些项目还没到账。',
  eg: '你的现金簿显示银行 12,000，银行对账单显示 13,450，差的 1,450 是未兑现支票和未入账的利息。',
  exam: '先更新现金簿（银行已记、我没记的），再编调节表（我已记、银行没记的）。顺序反了就错。',
  rel: ['bank-statement', 'unpresented-cheques', 'cash-book']
},
{
  id: 'bank-statement', en: 'Bank statement', zh: '银行对账单', ch: 8, cat: '凭证', w: 7,
  enDef: 'A copy of the customer’s account as shown in the bank’s own books, showing money paid in and out.',
  zhDef: '银行那边记的“你的账户流水”。注意视角相反：银行的贷方是你存钱，借方是你取钱。',
  eg: '对账单上“Credit 5,000”表示你存入 5,000。',
  exam: '最容易错的地方：银行对账单的借贷方向与企业账簿相反。',
  rel: ['bank-reconciliation', 'cash-book']
},
{
  id: 'unpresented-cheques', en: 'Unpresented cheques', zh: '未兑现支票', ch: 8, cat: '验证', w: 7,
  enDef: 'Cheques issued by a business and recorded in its cash book but not yet presented at the bank for payment.',
  zhDef: '你已经开支票、也已经在账上扣了钱，但对方还没去银行兑现，所以银行账上还没扣。',
  eg: '3 月 30 日开出 1,200 元支票，对方 4 月 5 日才兑现。',
  exam: '未兑现支票要在调节表里从银行余额中扣减。',
  rel: ['bank-reconciliation', 'cheque']
},
{
  id: 'standing-order', en: 'Standing order', zh: '定期付款指令', ch: 8, cat: '现代', w: 5,
  enDef: 'An instruction to a bank to pay a fixed amount at regular intervals, such as monthly rent.',
  zhDef: '你授权银行按期自动付一笔固定金额给某方，比如每月房租。',
  eg: '每月 1 日自动付房租 5,000 元。',
  rel: ['direct-debit', 'electronic-direct-payment']
},
{
  id: 'direct-debit', en: 'Direct debit', zh: '直接扣款授权', ch: 8, cat: '现代', w: 5,
  enDef: 'An arrangement allowing a supplier to take varying amounts from a business account on agreed dates.',
  zhDef: '你授权某方（通常是水电、电话公司）在约定日期从你账户主动扣钱，金额可变动。',
  eg: '电费每月按实际用量自动扣款。',
  exam: 'standing order 金额固定、由你发起；direct debit 金额可变、由对方发起。',
  rel: ['standing-order', 'electronic-direct-payment']
},
{
  id: 'bank-charges', en: 'Bank charges', zh: '银行手续费', ch: 8, cat: '验证', w: 4,
  enDef: 'Amounts deducted by the bank for services, such as account maintenance or overdraft interest.',
  zhDef: '银行为你提供服务收的钱。银行已经扣了，但你可能还没记进现金簿。',
  eg: '对账单上出现 20 元手续费，你需要补记到现金簿贷方。',
  rel: ['bank-reconciliation']
},
{
  id: 'bank-overdraft', en: 'Bank overdraft', zh: '银行透支', ch: 8, cat: '基础', w: 5,
  enDef: 'A facility allowing a business to take out more money than it has in its bank account, up to an agreed limit.',
  zhDef: '账户里的钱取光了还可以再取，等于向银行短期借钱。它是流动负债。',
  eg: '账上 2,000，开出 3,000 的支票，透支 1,000。',
  rel: ['current-liabilities']
},

/* ---------- Ch 9 控制账户 ---------- */
{
  id: 'control-accounts', en: 'Control accounts', zh: '控制账户', ch: 9, cat: '验证', w: 7,
  enDef: 'Accounts that summarise the total of the individual accounts in a ledger, used to check their accuracy.',
  zhDef: '把一整本分类账的所有客户（或供应商）账户汇总成一个“总数账户”，用来核对那本账记没记对。',
  eg: '销售分类账里有 80 个客户，用一个控制账户就能一眼看出总计对不对。',
  exam: '控制账户不是复式记账的一部分，它是“备忘录式”的核对工具；任何差异都是错误信号。',
  rel: ['sales-ledger-control-account', 'purchases-ledger-control-account']
},
{
  id: 'sales-ledger-control-account', en: 'Sales ledger control account', zh: '销售分类账控制账户', ch: 9, cat: '验证', w: 6,
  enDef: 'A control account recording the totals of transactions with trade receivables; also called the total receivables account.',
  zhDef: '汇总所有客户余额的总账。借方记销售和退货冲回，贷方记收款、折扣、坏账。',
  rel: ['control-accounts', 'trade-receivables']
},
{
  id: 'purchases-ledger-control-account', en: 'Purchases ledger control account', zh: '采购分类账控制账户', ch: 9, cat: '验证', w: 6,
  enDef: 'A control account recording the totals of transactions with trade payables; also called the total payables account.',
  zhDef: '汇总所有供应商余额的总账。贷方记采购，借方记付款、折扣、退货。',
  rel: ['control-accounts', 'trade-payables']
},
{
  id: 'set-off', en: 'Set-off', zh: '对冲抵扣', ch: 9, cat: '验证', w: 4,
  enDef: 'The transfer of the smaller of two balances between the sales and purchases ledgers when a business is both a customer and a supplier of the same party.',
  zhDef: '你和某家公司既是客户又是供应商时，把较小的那笔余额对冲掉，只结算差额。',
  eg: '你欠他 5,000，他欠你 8,000，对冲 5,000 后他只欠你 3,000。',
  rel: ['contra-entry', 'control-accounts']
},
{
  id: 'credit-control', en: 'Credit control', zh: '信用控制', ch: 9, cat: '分析', w: 5,
  enDef: 'The management of credit given to customers, including setting credit limits and monitoring accounts.',
  zhDef: '管好“赊账”这件事：给谁赊、赊多少、多久要收回。',
  eg: '给新客户设 5,000 元信用额度，超过就停止赊销。',
  rel: ['trade-receivables', 'trade-receivables-turnover']
},

/* ---------- Ch 10 资本性与收益性 ---------- */
{
  id: 'capital-expenditure', en: 'Capital expenditure', zh: '资本性支出', ch: 10, cat: '程序', w: 8,
  enDef: 'Money spent to purchase or improve a non-current asset so as to increase its efficiency or capacity for more than one accounting period.',
  zhDef: '花在“买资产”或“让资产变得更能干”上的钱。它不直接减利润，而是先记成资产，再逐年折旧。',
  eg: '买咖啡机 30,000 元、给店面加装空调 8,000 元。',
  exam: '判断两问：是不是延长使用年限或提高产能？是 → 资本性。单纯维修 → 收益性。',
  rel: ['revenue-expenditure', 'depreciation', 'error-of-principle']
},
{
  id: 'revenue-expenditure', en: 'Revenue expenditure', zh: '收益性支出', ch: 10, cat: '程序', w: 8,
  enDef: 'Expenditure incurred in the day-to-day running of the business, which is charged to the statement of profit or loss.',
  zhDef: '日常运营花掉的钱：租金、工资、水电、维修。它当年就进利润表，直接减少利润。',
  eg: '每月房租、员工工资、修咖啡机的 500 元。',
  rel: ['capital-expenditure']
},
{
  id: 'capital-receipts', en: 'Capital receipts', zh: '资本性收入', ch: 10, cat: '程序', w: 6,
  enDef: 'Money received from the non-operating activities of the business, such as the sale of a non-current asset.',
  zhDef: '不是靠日常经营赚来的钱，比如卖掉旧设备、老板追加投资、取得长期贷款。它不进利润表。',
  eg: '把旧送货车卖了 12,000 元。',
  exam: '卖资产的“收入”不是 revenue；只有处置损益才进利润表。',
  rel: ['revenue-receipts', 'disposal-account']
},
{
  id: 'revenue-receipts', en: 'Revenue receipts', zh: '收益性收入', ch: 10, cat: '程序', w: 6,
  enDef: 'Recurring income generated from the normal trading activities of the business.',
  zhDef: '日常经营带来的、会反复发生的收入：卖货、提供服务。它进利润表。',
  eg: '每天卖咖啡的收入。',
  rel: ['capital-receipts', 'revenue']
},

/* ---------- Ch 11 折旧 ---------- */
{
  id: 'depreciation', en: 'Depreciation', zh: '折旧', ch: 11, cat: '程序', w: 10,
  enDef: 'An expense representing the spreading of the cost of a non-current asset over its estimated useful life.',
  zhDef: '把一件大资产的成本，按它干活的年限分摊到每一年。它不是“存钱准备换新”，而是一种成本分摊。',
  eg: '咖啡机 30,000 元，用 5 年，残值 3,000，每年折旧 5,400 元。',
  exam: '必答：折旧不是现金流出，也不代表资产的市场价值下跌。',
  rel: ['straight-line-method', 'reducing-balance-method', 'accumulated-depreciation']
},
{
  id: 'straight-line-method', en: 'Straight-line method of depreciation', zh: '直线法折旧', ch: 11, cat: '程序', w: 8,
  enDef: 'A method charging an equal amount of depreciation each year, calculated as (cost − residual value) ÷ useful life.',
  zhDef: '每年折旧额一样。公式：（成本 − 残值）÷ 使用年限。适合各年使用强度差不多的资产。',
  eg: '(30,000 − 3,000) ÷ 5 = 5,400 元/年。',
  rel: ['depreciation', 'residual-value']
},
{
  id: 'reducing-balance-method', en: 'Reducing balance method of depreciation', zh: '余额递减法折旧', ch: 11, cat: '程序', w: 7,
  enDef: 'A method charging depreciation as a fixed percentage of the net book value each year, so the annual charge falls over time.',
  zhDef: '每年按“账面净值”的固定百分比提折旧。前期提得多、后期提得少，适合前期损耗大的资产（如车）。',
  eg: '成本 30,000，按 40% 递减：第 1 年 12,000，第 2 年 7,200。',
  exam: '注意分母是“净值”，不是“原值”。这是最常见的计算错误。',
  rel: ['depreciation', 'net-book-value']
},
{
  id: 'revaluation-method', en: 'Revaluation method of depreciation', zh: '重估法折旧', ch: 11, cat: '程序', w: 5,
  enDef: 'A method calculating depreciation as the difference between the value at the start of the year and the value at the end, for low-value assets.',
  zhDef: '适用于小工具、刀具等便宜且数量多的资产：年初估值 − 年末估值 = 本年折旧。',
  eg: '年初工具值 2,000，年末清点值 1,400，本年折旧 600。',
  rel: ['depreciation']
},
{
  id: 'accumulated-depreciation', en: 'Accumulated depreciation', zh: '累计折旧', ch: 11, cat: '程序', w: 8,
  enDef: 'An account accumulating the total depreciation charged on an asset since it was purchased.',
  zhDef: '这件资产从买到今天，一共提了多少折旧。它是资产账户的“减项”，不是独立资产。',
  eg: '咖啡机买来 3 年，累计折旧 16,200 元。',
  rel: ['depreciation', 'net-book-value']
},
{
  id: 'net-book-value', en: 'Net book value (NBV)', zh: '账面净值', ch: 11, cat: '程序', w: 8,
  enDef: 'The cost of a non-current asset less its accumulated depreciation.',
  zhDef: '成本减去累计折旧后剩下的账面价值。它可能和市价差很远。',
  eg: '成本 30,000 − 累计折旧 16,200 = NBV 13,800。',
  rel: ['accumulated-depreciation', 'carrying-value']
},
{
  id: 'carrying-value', en: 'Carrying value', zh: '账面价值', ch: 11, cat: '程序', w: 5,
  enDef: 'The amount at which an asset is shown in the statement of financial position; for non-current assets, its net book value.',
  zhDef: '资产在资产负债表上列示的金额，对非流动资产来说就是账面净值。',
  rel: ['net-book-value']
},
{
  id: 'residual-value', en: 'Residual value', zh: '残值', ch: 11, cat: '程序', w: 6,
  enDef: 'An estimate of the amount for which a non-current asset can be sold at the end of its useful life.',
  zhDef: '资产用到期后估计还能卖多少钱。用直线法时要从成本里扣掉再分摊。',
  eg: '咖啡机用 5 年后预计能卖 3,000 元。',
  rel: ['straight-line-method', 'depreciation']
},
{
  id: 'disposal-account', en: 'Disposal account', zh: '处置账户', ch: 11, cat: '程序', w: 7,
  enDef: 'A temporary account used to calculate the profit or loss on sale of a non-current asset.',
  zhDef: '卖资产时临时开的账户：把成本、累计折旧、卖价都搬进去，差额就是处置损益。',
  eg: '成本 30,000，累计折旧 22,000，卖 9,000，赚 1,000。',
  exam: '处置损益 = 售价 − 账面净值（不是售价 − 成本）。',
  rel: ['profit-on-disposal', 'capital-receipts']
},
{
  id: 'profit-on-disposal', en: 'Profit or loss on disposal', zh: '处置损益', ch: 11, cat: '程序', w: 7,
  enDef: 'The difference between the proceeds of sale of a non-current asset and its net book value at the date of disposal.',
  zhDef: '卖价高于账面净值 → 处置利润；低于 → 处置亏损。它进利润表，不是资本性收入。',
  eg: '售价 9,000 − NBV 8,000 = 利润 1,000。',
  rel: ['disposal-account']
},
{
  id: 'non-current-asset-register', en: 'Non-current asset register', zh: '固定资产登记簿', ch: 11, cat: '程序', w: 4,
  enDef: 'A record listing each non-current asset with its cost, date of purchase, depreciation charge and net book value.',
  zhDef: '一台一台登记资产的明细表，用于核对总账里的资产金额是否正确。',
  rel: ['internal-controls', 'net-book-value']
},

/* ---------- Ch 12 其他应付/应收 ---------- */
{
  id: 'accrued-expense', en: 'Accrued expense', zh: '应计费用', ch: 12, cat: '程序', w: 8,
  enDef: 'An expense that has been incurred but not yet paid at the end of the financial period; shown as a current liability.',
  zhDef: '本期已经发生、但还没付钱的费用。比如 12 月的电费用量已产生，账单 1 月才来。',
  eg: '12 月水电用了 800 元，1 月才付，年底要计提。',
  exam: '分录：借“费用”，贷“应计费用”。第二年付款时要把它冲掉，否则会重复计入。',
  rel: ['prepaid-expense', 'accruals-concept', 'year-end-adjustment']
},
{
  id: 'prepaid-expense', en: 'Prepaid expense', zh: '预付费用', ch: 12, cat: '程序', w: 8,
  enDef: 'An expense paid in advance for a future period; shown as a current asset.',
  zhDef: '本期付了钱，但受益期在明年。今年只认属于今年的部分，剩下的是资产。',
  eg: '12 月一次付了明年全年保险 12,000 元，年底只能认 1,000 元费用，11,000 元是预付。',
  rel: ['accrued-expense', 'matching-concept']
},
{
  id: 'accrued-income', en: 'Accrued income', zh: '应计收入', ch: 12, cat: '程序', w: 7,
  enDef: 'Income that has been earned but not yet received at the end of the period; shown as a current asset.',
  zhDef: '你已经提供了服务、该收但还没收到的钱。',
  eg: '12 月租金收入 2,000 元，租客 1 月才付。',
  rel: ['prepaid-income', 'trade-receivables']
},
{
  id: 'prepaid-income', en: 'Prepaid income', zh: '预收收入', ch: 12, cat: '程序', w: 7,
  enDef: 'Income received in advance for a future period; shown as a current liability.',
  zhDef: '还没有提供服务就先收了钱，这部分今年不能算收入，要先记成负债。',
  eg: '11 月收了明年一季度房租 6,000 元，年底只能认 2,000 元收入。',
  rel: ['accrued-income', 'matching-concept']
},
{
  id: 'accruals-concept', en: 'Accruals concept', zh: '应计概念', ch: 12, cat: '概念', w: 8,
  enDef: 'Income and expenses are matched to the period to which they relate, not to the period in which cash moves.',
  zhDef: '收入费用要记在“它属于哪一期”，而不是“钱哪一期进出”。这是权责发生制的核心。',
  eg: '12 月的电费就算 1 月才付，也要算在 12 月的利润里。',
  exam: '和 matching concept 基本同义。与之相对的是 cash-based accounting。',
  rel: ['matching-concept', 'accrued-expense', 'prepaid-expense']
},
{
  id: 'matching-concept', en: 'Matching concept', zh: '配比概念', ch: 12, cat: '概念', w: 8,
  enDef: 'Expenses should be matched with the revenue they helped to generate in the same accounting period.',
  zhDef: '为了赚这笔收入所花的费用，要和这笔收入记在同一期，这样算出来的利润才有意义。',
  eg: '卖了 100 杯咖啡（收入），那这 100 杯的豆子成本也要同期结转（销售成本）。',
  rel: ['accruals-concept', 'cost-of-sales']
},
{
  id: 'year-end-adjustment', en: 'Year-end adjustment', zh: '年末调整', ch: 12, cat: '程序', w: 7,
  enDef: 'An adjustment made at the end of the financial period to bring the accounts into line with the accruals concept.',
  zhDef: '年底为了让账“权责发生制化”而做的调整：应计、预付、折旧、坏账准备、存货盘点。',
  rel: ['accrued-expense', 'prepaid-expense', 'depreciation', 'allowance-for-irrecoverable-debts']
},

/* ---------- Ch 13 坏账 ---------- */
{
  id: 'irrecoverable-debt', en: 'Irrecoverable debt', zh: '坏账', ch: 13, cat: '程序', w: 8,
  enDef: 'A debt that will not be paid by the customer; also called a bad debt. It is written off as an expense.',
  zhDef: '确定收不回来的钱。要把它从应收账款里剔除，并记成费用（利润表）。',
  eg: '客户破产，欠的 1,200 元确定收不回，注销。',
  exam: '分录：借“坏账”（费用），贷“应收账款”。它分别影响利润表（费用）和资产负债表（应收减少）。',
  rel: ['allowance-for-irrecoverable-debts', 'irrecoverable-debts-recovered']
},
{
  id: 'irrecoverable-debts-recovered', en: 'Irrecoverable debts recovered', zh: '坏账收回', ch: 13, cat: '程序', w: 6,
  enDef: 'Debts that were previously written off but are later paid by the customer.',
  zhDef: '以前当作坏账注销的钱，后来客户又还了。要分两笔记：先恢复应收账款，再收钱——或者直接记收入。',
  eg: '注销过的 800 元，客户半年后还了。',
  rel: ['irrecoverable-debt']
},
{
  id: 'allowance-for-irrecoverable-debts', en: 'Allowance for irrecoverable debts', zh: '坏账准备', ch: 13, cat: '程序', w: 8,
  enDef: 'An estimate of the proportion of trade receivables that will not be paid.',
  zhDef: '根据经验，估计应收账款里大概会有一部分收不回，提前预留一个“准备”。它是估计，不是确定的坏账。',
  eg: '应收 50,000，按 4% 计提准备 = 2,000。',
  exam: '只有准备的“变动额”进利润表，不是每年按余额全额进。这个点必考。',
  rel: ['irrecoverable-debt', 'prudence-concept']
},
{
  id: 'provision-for-doubtful-debts', en: 'Provision for doubtful debts', zh: '坏账准备（旧称）', ch: 13, cat: '程序', w: 5,
  enDef: 'The older term for allowance for irrecoverable debts.',
  zhDef: '坏账准备的旧名称。改用新大纲术语后，答题写 allowance 更稳。',
  rel: ['allowance-for-irrecoverable-debts']
},
{
  id: 'prudence-concept', en: 'Prudence concept', zh: '谨慎概念', ch: 13, cat: '概念', w: 8,
  enDef: 'Requires that liabilities and expenses are recognised as soon as they are anticipated, while assets and income are only recognised when reasonably certain.',
  zhDef: '宁可少算利润，也不要多算：预计的损失要马上认，预计的收益要等确定才认。坏账准备就是典型应用。',
  eg: '客户可能付不出钱，就先计提准备；但对方说“我可能多付你钱”，不能确认收入。',
  exam: '与“不夸大利润、不低估负债”绑在一起考。别和 consistency 混淆。',
  rel: ['allowance-for-irrecoverable-debts', 'consistency-concept']
},

/* ---------- Ch 14 存货 ---------- */
{
  id: 'inventory', en: 'Inventory', zh: '存货', ch: 14, cat: '程序', w: 9,
  enDef: 'Goods held by a business for resale, or materials and work in progress used in production.',
  zhDef: '为了转售而持有的货，或者生产过程中用到的原料、在产品。它是流动资产，也是计算销售成本的关键。',
  eg: '仓库里还没卖掉的 300 袋咖啡豆。',
  rel: ['opening-inventory', 'closing-inventory', 'cost-of-sales']
},
{
  id: 'opening-inventory', en: 'Opening inventory', zh: '期初存货', ch: 14, cat: '程序', w: 7,
  enDef: 'The inventory held at the start of the accounting period; last year’s closing inventory.',
  zhDef: '本年期初的存货，也就是上年的期末存货。它在销售成本公式里是加项。',
  eg: '1 月 1 日库存 12,000 元。',
  rel: ['closing-inventory', 'cost-of-sales']
},
{
  id: 'closing-inventory', en: 'Closing inventory', zh: '期末存货', ch: 14, cat: '程序', w: 8,
  enDef: 'The value of inventory remaining unsold at the end of the financial period.',
  zhDef: '期末还没卖掉的存货。它在销售成本公式里是减项，同时是资产负债表里的流动资产。',
  exam: '期末存货估错，会同时错两个地方：本年利润和年末资产。这是经典的连锁错误题。',
  rel: ['opening-inventory', 'net-realisable-value']
},
{
  id: 'cost-of-sales', en: 'Cost of sales', zh: '销售成本', ch: 14, cat: '报表', w: 9,
  enDef: 'Opening inventory plus net purchases plus carriage inwards, less closing inventory.',
  zhDef: '卖出去的那批货，成本是多少。公式：期初存货 + 净采购 + 进货运费 − 期末存货。',
  eg: '12,000 + 80,000 + 2,000 − 9,000 = 85,000。',
  exam: '毛利 = 销售 − 销售成本。销售成本算错，后面全错。',
  rel: ['purchases', 'closing-inventory', 'gross-profit']
},
{
  id: 'net-realisable-value', en: 'Net realisable value (NRV)', zh: '可变现净值', ch: 14, cat: '程序', w: 7,
  enDef: 'The estimated selling price of inventory less the estimated costs of completing and selling it.',
  zhDef: '这批货大概能卖多少钱，减去还要花的完工和销售费用。',
  eg: '成本 10,000 的豆子受潮，估计只能卖 7,000，还要 500 清理费，NRV = 6,500。',
  rel: ['lower-of-cost-and-nrv', 'closing-inventory']
},
{
  id: 'lower-of-cost-and-nrv', en: 'Lower of cost and net realisable value', zh: '成本与可变现净值孰低', ch: 14, cat: '概念', w: 8,
  enDef: 'The rule that inventory is valued at whichever is lower, its cost or its net realisable value.',
  zhDef: '存货按“成本”和“可变现净值”里较低的那个计。这是谨慎概念在存货上的体现——跌价要认，涨价不认。',
  eg: '成本 10,000、NRV 6,500 → 按 6,500 计。',
  rel: ['net-realisable-value', 'prudence-concept', 'inventory']
},
{
  id: 'fifo', en: 'First in, first out (FIFO)', zh: '先进先出法', ch: 14, cat: '程序', w: 7,
  enDef: 'A method of valuing inventory assuming that the earliest goods purchased are sold first.',
  zhDef: '假设先买进的货先卖掉，所以期末剩下的是最新买的那批。物价上涨时，期末存货价值偏高。',
  eg: '先买 100 袋 @10，后买 100 袋 @12，卖 150 袋，剩下 50 袋按 @12 计 = 600。',
  rel: ['avco', 'inventory']
},
{
  id: 'avco', en: 'Weighted average cost (AVCO)', zh: '加权平均成本法', ch: 14, cat: '程序', w: 7,
  enDef: 'A method of valuing inventory using the average cost of all units available, recalculated after each purchase.',
  zhDef: '把不同批次的价格平均一下，用平均单价计价。每进一次货重算一次平均价。',
  eg: '(100×10 + 100×12) ÷ 200 = 11 元/袋。',
  rel: ['fifo', 'inventory']
},
{
  id: 'rate-of-inventory-turnover', en: 'Rate of inventory turnover', zh: '存货周转率', ch: 14, cat: '分析', w: 7,
  enDef: 'The number of times inventory is sold and replaced during a period, calculated as cost of sales ÷ average inventory.',
  zhDef: '一年里存货被卖光又补货几次。次数越高说明货卖得越快，但太高可能意味着经常缺货。',
  eg: '销售成本 300,000，平均存货 50,000，周转率 6 次，约 61 天卖完一轮。',
  exam: '分子用销售成本，不是销售额。用错分母/分子是常见失分点。',
  rel: ['efficiency', 'inventory']
},
{
  id: 'work-in-progress', en: 'Work in progress', zh: '在产品', ch: 14, cat: '程序', w: 6,
  enDef: 'Items that have been partly through the production process but are not yet finished goods.',
  zhDef: '生产到一半还没完工的东西。制造企业里它是存货的一部分。',
  rel: ['finished-goods', 'manufacturing-account']
},
{
  id: 'finished-goods', en: 'Finished goods', zh: '产成品', ch: 14, cat: '程序', w: 5,
  enDef: 'Goods that are ready for sale.',
  zhDef: '做完可以卖了的东西。',
  rel: ['work-in-progress', 'manufacturing-account']
},
{
  id: 'purchases', en: 'Purchases', zh: '采购', ch: 14, cat: '记录', w: 7,
  enDef: 'The value of goods bought for resale during a period, net of returns and trade discount.',
  zhDef: '本期买进来准备转售的货。注意它只指“用于转售的商品”，买设备不算。',
  eg: '本月买了 80,000 元的生豆。',
  exam: 'net purchases = purchases − purchases returns。',
  rel: ['purchases-journal', 'cost-of-sales']
},
{
  id: 'carriage-inwards', en: 'Carriage inwards', zh: '进货运费', ch: 14, cat: '记录', w: 6,
  enDef: 'The cost of transporting purchased goods to the business; added to the cost of purchases.',
  zhDef: '把买来的货运回自己店里花的运费。它计入采购成本，所以进销售成本。',
  eg: '豆子运回来付了 2,000 元运费。',
  exam: '进货运费进销售成本；销货运费（carriage outwards）是费用，进利润表。这两个必考对比。',
  rel: ['carriage-outwards', 'cost-of-sales']
},
{
  id: 'carriage-outwards', en: 'Carriage outwards', zh: '销货运费', ch: 14, cat: '记录', w: 6,
  enDef: 'The cost of transporting goods sold to the customer; treated as an expense, not part of cost of sales.',
  zhDef: '把货送到客户手上花的运费。它是一项运营费用，不进销售成本。',
  rel: ['carriage-inwards', 'selling-and-distribution-expenses']
},
{
  id: 'returns-inwards', en: 'Returns inwards', zh: '销售退回', ch: 14, cat: '记录', w: 6,
  enDef: 'Goods returned to the business by customers; deducted from sales.',
  zhDef: '客户退回来的货。从销售额里减掉，所以叫“销售退回”。',
  eg: '客户退回 100 元的货，本月销售从 50,000 减到 49,900。',
  rel: ['returns-outwards', 'sales-returns-journal']
},
{
  id: 'returns-outwards', en: 'Returns outwards', zh: '采购退回', ch: 14, cat: '记录', w: 6,
  enDef: 'Goods returned by the business to its suppliers; deducted from purchases.',
  zhDef: '你退给供应商的货。从采购里减掉。',
  rel: ['returns-inwards', 'purchases-returns-journal']
},
{
  id: 'revenue', en: 'Revenue', zh: '收入', ch: 14, cat: '基础', w: 8,
  enDef: 'The income earned by a business from its normal trading activities, mainly sales.',
  zhDef: '靠正常经营赚进来的钱，主要是销售。注意它和“利润”“现金流入”都不是一回事。',
  eg: '一年卖了 420,000 元的咖啡。',
  rel: ['revenue-receipts', 'sales']
},
{
  id: 'sales', en: 'Sales', zh: '销售额', ch: 14, cat: '记录', w: 8,
  enDef: 'The total value of goods sold to customers during a period, before deducting returns.',
  zhDef: '本期卖出去的总额。报表上通常列示净销售 = 销售 − 销售退回。',
  rel: ['revenue', 'returns-inwards']
},
{
  id: 'accounts-payable-terms', en: 'Purchases returns', zh: '采购退货', ch: 14, cat: '记录', w: 5,
  enDef: 'Goods bought on credit and later returned to the supplier.',
  zhDef: '赊购之后又把货退给了供应商。',
  rel: ['returns-outwards']
}
]);
