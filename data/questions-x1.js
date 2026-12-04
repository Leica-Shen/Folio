/* ============================================================
   questions-x1.js — 新增双语题 20 道（第 1–5 章，每章 4 题）
   每题自带 en 字段：题干、选项、解析均为中英双语。
   ============================================================ */
window.QUESTIONS = (window.QUESTIONS || []).concat([

/* ---------------- Ch 1 ---------------- */
{ id: 'x1-01', ch: 1, type: 'mcq', paper: 'P1', level: 1, lang: 'zh',
  stem: '下列哪一类使用者最关心企业能否按期偿还债务？',
  options: ['经理，用于决定下月的广告预算', '股东，用于计算本年股利', '银行，用于决定是否批准贷款', '税务部门，用于核定应缴税额'],
  answer: 2,
  explain: '银行是企业的债权人，最关心**偿债能力**，因此重点看流动比率、负债水平与现金流，据此决定是否放贷以及利率高低。',
  en: { stem: 'Which user is most concerned about whether a business can repay its debts on time?',
    options: ['The manager, deciding next month’s advertising budget', 'The shareholder, calculating this year’s dividend', 'The bank, deciding whether to approve a loan', 'The tax authority, assessing the tax payable'],
    explain: 'The bank is a lender, so it focuses on **liquidity**, the level of borrowing and cash flow when deciding whether to lend and at what rate.' } },

{ id: 'x1-02', ch: 1, type: 'tf', paper: 'P1', level: 1, lang: 'zh',
  stem: '簿记（bookkeeping）负责把交易记录进账簿，会计（accounting）则在此基础上进行分析、解读和沟通。',
  answer: true,
  explain: '对。簿记只做**记录**；会计在记录之上进行分类、汇总、分析、解读，并把结果**沟通**给使用者。',
  en: { stem: 'Bookkeeping records transactions in the books, while accounting analyses, interprets and communicates that information.',
    explain: 'True. Bookkeeping is only the **recording** stage; accounting classifies, summarises, analyses, interprets and then **communicates** the results to users.' } },

{ id: 'x1-03', ch: 1, type: 'fill', paper: 'P1', level: 1, lang: 'zh',
  stem: '会计流程的六个步骤：收集记录 → {{1}} → 汇总 → 分析 → 解读 → {{2}}。',
  answers: [['分类', 'classify', 'classification'], ['沟通', 'communicate', 'communication', '报告']],
  explain: '口诀「收 → 分 → 总 → 解 → 传」。**沟通**永远是最后一步——报表做出来是给人看的。',
  en: { stem: 'The six steps of the accounting process: collecting and recording → {{1}} → summarising → analysing → interpreting → {{2}}.',
    explain: 'The order is collect → classify → summarise → analyse → interpret → communicate. **Communicating** is always the last step, because reports exist to be used.' } },

{ id: 'x1-04', ch: 1, type: 'match', paper: 'P1', level: 1, lang: 'zh',
  stem: '把会计信息的使用者与其主要决策配对。',
  pairs: [
    ['银行 Bank', '是否批准贷款以及利率高低'],
    ['供应商 Supplier', '是否允许买方赊购'],
    ['税务部门 Tax authority', '核定企业应缴税额'],
    ['经理 Manager', '控制成本与评价部门业绩'],
    ['潜在投资者 Potential investor', '是否购买企业的股份']
  ],
  explain: '不同使用者关心不同信息：债权人看偿债能力，供应商看信用，税务部门看应税利润，经理看经营效率，投资者看回报。',
  en: { stem: 'Match each user of accounting information with the decision they mainly make.',
    pairs: [
      ['Bank', 'Whether to lend and at what rate'],
      ['Supplier', 'Whether to allow the buyer credit'],
      ['Tax authority', 'Assessing the tax the business must pay'],
      ['Manager', 'Controlling costs and judging departmental performance'],
      ['Potential investor', 'Whether to buy shares in the business']
    ],
    explain: 'Each user needs different information: lenders assess solvency, suppliers assess creditworthiness, tax authorities assess taxable profit, managers assess efficiency, and investors assess return.' } },

/* ---------------- Ch 2 ---------------- */
{ id: 'x1-05', ch: 2, type: 'mcq', paper: 'P1', level: 1, lang: 'zh',
  stem: '企业用现金 $8,000 购买设备。这一交易对会计等式的影响是？',
  options: ['资产增加 $8,000，负债增加 $8,000', '资产增加 $8,000，所有者权益增加 $8,000', '资产减少 $8,000，所有者权益减少 $8,000', '资产内部一增一减 $8,000，资产总额不变'],
  answer: 3,
  explain: '现金（资产）减少 $8,000，设备（资产）增加 $8,000，只是资产**内部结构**变化，资产总额、负债和所有者权益都不变。',
  en: { stem: 'A business buys equipment for $8,000 cash. What is the effect on the accounting equation?',
    options: ['Assets increase by $8,000 and liabilities increase by $8,000', 'Assets increase by $8,000 and owner’s equity increases by $8,000', 'Assets decrease by $8,000 and owner’s equity decreases by $8,000', 'One asset increases and another decreases by $8,000, so total assets are unchanged'],
    explain: 'Cash (an asset) falls by $8,000 while equipment (also an asset) rises by $8,000. Only the **mix** of assets changes; total assets, liabilities and owner’s equity stay the same.' } },

{ id: 'x1-06', ch: 2, type: 'numeric', paper: 'P2', level: 2, lang: 'zh', prefix: '$',
  stem: '企业年初资本 $60,000；本年利润 $18,000；所有者提款 $7,500；年内追加投资 $12,000。年末资本是多少？',
  answer: 82500,
  explain: '期末资本 = 期初 60,000 + 利润 18,000 + 追加投资 12,000 − 提款 7,500 = **$82,500**。利润和追加投资都加，提款要减。',
  en: { stem: 'Opening capital $60,000; profit for the year $18,000; drawings $7,500; additional capital introduced $12,000. What is closing capital?',
    explain: 'Closing capital = 60,000 + 18,000 + 12,000 − 7,500 = **$82,500**. Profit and new capital are added; drawings are deducted.' } },

{ id: 'x1-07', ch: 2, type: 'journal', paper: 'P2', level: 2, lang: 'zh',
  stem: '所有者 Nord 把 $25,000 存入企业银行账户作为开业资本。请编制分录。',
  accounts: ['银行 Bank', '资本 Capital', '现金 Cash', '提款 Drawings', '应收账款 Trade receivables', '销售收入 Sales'],
  entries: [{ a: '银行 Bank', s: 'dr', v: 25000 }, { a: '资本 Capital', s: 'cr', v: 25000 }],
  explain: '企业收到资金，资产（银行）增加记**借**；所有者投入使权益增加，资本记**贷**。',
  en: { stem: 'The owner, Nord, pays $25,000 into the business bank account as opening capital. Prepare the journal entry.',
    explain: 'The business receives funds, so the asset bank is **debited**; the owner’s claim increases, so capital is **credited**.' } },

{ id: 'x1-08', ch: 2, type: 'table', paper: 'P2', level: 2, lang: 'zh',
  stem: 'Nord 年末资产：设备 $40,000、存货 $18,000、银行 $9,000、现金 $1,500；负债：银行贷款 $22,000、应付账款 $6,500。请补全资产负债表。',
  head: ['项目 Item', '金额 ($) Amount ($)'],
  rows: [
    { type: 'row', cells: [{ t: '设备 Equipment' }, { in: 40000 }] },
    { type: 'row', cells: [{ t: '存货 Inventory' }, { in: 18000 }] },
    { type: 'row', cells: [{ t: '银行 Bank' }, { in: 9000 }] },
    { type: 'row', cells: [{ t: '现金 Cash' }, { in: 1500 }] },
    { type: 'total', cells: [{ t: '资产合计 Total assets' }, { in: 68500 }] },
    { type: 'row', cells: [{ t: '银行贷款 Bank loan' }, { in: 22000 }] },
    { type: 'row', cells: [{ t: '应付账款 Trade payables' }, { in: 6500 }] },
    { type: 'total', cells: [{ t: '负债合计 Total liabilities' }, { in: 28500 }] },
    { type: 'row', cells: [{ t: '资本 Capital' }, { in: 40000 }] },
    { type: 'total', cells: [{ t: '权益与负债合计 Total equity and liabilities' }, { in: 68500 }] }
  ],
  explain: '资产合计 = 40,000 + 18,000 + 9,000 + 1,500 = $68,500；负债合计 = 22,000 + 6,500 = $28,500；资本 = 68,500 − 28,500 = **$40,000**。两边相等，恒等式成立。',
  en: { stem: 'Nord’s year-end assets: equipment $40,000, inventory $18,000, bank $9,000, cash $1,500. Liabilities: bank loan $22,000, trade payables $6,500. Complete the statement of financial position.',
    explain: 'Total assets = 40,000 + 18,000 + 9,000 + 1,500 = $68,500. Total liabilities = 22,000 + 6,500 = $28,500. Capital = 68,500 − 28,500 = **$40,000**, so both sides balance.' } },

/* ---------------- Ch 3 ---------------- */
{ id: 'x1-09', ch: 3, type: 'mcq', paper: 'P1', level: 1, lang: 'zh',
  stem: '客户用支票支付所欠货款 $2,400。正确的复式记账是？',
  options: ['借：银行 $2,400；贷：应收账款 $2,400', '借：应收账款 $2,400；贷：银行 $2,400', '借：银行 $2,400；贷：销售 $2,400', '借：销售 $2,400；贷：银行 $2,400'],
  answer: 0,
  explain: '收到钱，资产（银行）增加记借；客户欠款减少，应收账款（资产）减少记贷。此时**不能**再贷记「销售」——收入在赊销发生时已经确认。',
  en: { stem: 'A customer pays the $2,400 owed by cheque. Which double entry is correct?',
    options: ['Dr Bank $2,400; Cr Trade receivables $2,400', 'Dr Trade receivables $2,400; Cr Bank $2,400', 'Dr Bank $2,400; Cr Sales $2,400', 'Dr Sales $2,400; Cr Bank $2,400'],
    explain: 'Cash is received, so the asset bank is debited; the customer now owes less, so trade receivables are credited. Sales must **not** be credited again — the income was recognised when the credit sale was made.' } },

{ id: 'x1-10', ch: 3, type: 'journal', paper: 'P2', level: 2, lang: 'zh',
  stem: 'Nord 赊购自用办公设备 $4,500。请编制分录。',
  accounts: ['办公设备 Office equipment', '应付账款 Trade payables', '采购 Purchases', '现金 Cash', '资本 Capital', '银行 Bank'],
  entries: [{ a: '办公设备 Office equipment', s: 'dr', v: 4500 }, { a: '应付账款 Trade payables', s: 'cr', v: 4500 }],
  explain: '设备自用，属于非流动资产，记「办公设备」，**不能**记「采购」——采购只记用于转售的商品。赊购使负债增加，记贷。',
  en: { stem: 'Nord buys office equipment for its own use, $4,500, on credit. Prepare the journal entry.',
    explain: 'The equipment is for own use, so it is a non-current asset and is debited to office equipment — **not** to purchases, which records goods bought for resale. The liability to the supplier is credited.' } },

{ id: 'x1-11', ch: 3, type: 'numeric', paper: 'P2', level: 2, lang: 'zh', prefix: '$',
  stem: '某账户借方期初余额 $4,200，本期借方发生额 $9,600，贷方发生额 $11,800。期末余额是多少？（借方余额填正数，贷方余额填负数）',
  answer: 2000,
  explain: '借方合计 = 4,200 + 9,600 = 13,800；贷方 11,800。差额 13,800 − 11,800 = 2,000，**借方较大**，因此是借方余额 **$2,000**。',
  en: { stem: 'An account has an opening debit balance of $4,200, debit entries of $9,600 and credit entries of $11,800. What is the closing balance? (Enter a debit balance as positive and a credit balance as negative.)',
    explain: 'Total debits = 4,200 + 9,600 = 13,800 against credits of 11,800. The difference is 13,800 − 11,800 = 2,000, and the **debit side is larger**, so it is a debit balance of **$2,000**.' } },

{ id: 'x1-12', ch: 3, type: 'fill', paper: 'P1', level: 2, lang: 'zh',
  stem: '「借」记录资产的 {{1}} 和负债的 {{2}}；「贷」记录资产的 {{3}} 和负债的 {{4}}。',
  answers: [['增加', 'increase'], ['减少', 'decrease'], ['减少', 'decrease'], ['增加', 'increase']],
  explain: '资产在借方增加、贷方减少；负债与权益方向相反，在贷方增加、借方减少（DEAD CLIC）。',
  en: { stem: 'A debit records a {{1}} in an asset and a {{2}} in a liability; a credit records a {{3}} in an asset and a {{4}} in a liability.',
    explain: 'Assets increase on the debit side and decrease on the credit side. Liabilities and equity work the opposite way: they increase on the credit side and decrease on the debit side (DEAD CLIC).' } },

/* ---------------- Ch 4 ---------------- */
{ id: 'x1-13', ch: 4, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '发票标价 $2,000，商业折扣 25%，付款条件为 30 天内付款可享 5% 现金折扣。若企业在折扣期内付款，实际支付多少？',
  options: ['$1,500', '$1,900', '$1,425', '$2,000'],
  answer: 2,
  explain: '商业折扣**不入账**：发票净额 = 2,000 × (1 − 25%) = $1,500；现金折扣按净额算 = 1,500 × 5% = $75；实付 = 1,500 − 75 = **$1,425**。',
  en: { stem: 'An invoice has a list price of $2,000 and a trade discount of 25%. Credit terms are 30 days with a 5% cash discount for payment within that period. How much does the business pay if it pays within the discount period?',
    options: ['$1,500', '$1,900', '$1,425', '$2,000'],
    explain: 'The trade discount is **not** recorded: net invoice = 2,000 × (1 − 25%) = $1,500. The cash discount is calculated on that net figure: 1,500 × 5% = $75. Payment = 1,500 − 75 = **$1,425**.' } },

{ id: 'x1-14', ch: 4, type: 'mcq', paper: 'P1', level: 1, lang: 'zh',
  stem: '以下哪一项**不是**贷项通知单（credit note）的作用？',
  options: ['记录客户退回商品', '更正发票上多收的金额', '作为卖方减少应收账款的凭证', '证明客户已用现金付款'],
  answer: 3,
  explain: '贷项通知单由卖方开给买方，用于退货或更正多收金额，作用是**减少**买方欠款；证明现金已付的是**收据（receipt）**。',
  en: { stem: 'Which of the following is **not** a purpose of a credit note?',
    options: ['Recording goods returned by a customer', 'Correcting an amount overcharged on an invoice', 'Supporting a reduction in the seller’s trade receivables', 'Proving that a customer has paid in cash'],
    explain: 'A credit note is issued by the seller to the buyer to record a return or correct an overcharge; its effect is to **reduce** what the buyer owes. Proof of a cash payment is a **receipt**.' } },

{ id: 'x1-15', ch: 4, type: 'numeric', paper: 'P2', level: 2, lang: 'zh', prefix: '$',
  stem: '企业赊销商品 $5,000；客户退回 $800 后，在折扣期内付清余款，享受 2% 现金折扣。客户实际支付多少？',
  answer: 4116,
  explain: '先冲退货：5,000 − 800 = 4,200；折扣按退货后的净额算：4,200 × 2% = 84；实付 = 4,200 − 84 = **$4,116**。',
  en: { stem: 'A business sells goods on credit for $5,000. The customer returns $800 of goods and then pays the balance within the discount period, receiving a 2% cash discount. How much does the customer pay?',
    explain: 'First deduct the return: 5,000 − 800 = 4,200. The discount is calculated on the net amount: 4,200 × 2% = 84. Payment = 4,200 − 84 = **$4,116**.' } },

{ id: 'x1-16', ch: 4, type: 'tf', paper: 'P1', level: 2, lang: 'zh',
  stem: '商业折扣（trade discount）需要单独设置账户记录，而现金折扣（cash discount）直接从发票金额中扣除、不需要入账。',
  answer: false,
  explain: '错，说反了。**商业折扣不入账**，发票直接按净额开；**现金折扣**才需要设置「折扣允许」与「折扣收到」账户单独记录。',
  en: { stem: 'A trade discount must be recorded in a separate account, while a cash discount is simply deducted from the invoice and never recorded.',
    explain: 'False — it is the other way round. A **trade discount is not recorded**; the invoice is simply made out at the net amount. A **cash discount** is recorded in separate discount allowed and discount received accounts.' } },

/* ---------------- Ch 5 ---------------- */
{ id: 'x1-17', ch: 5, type: 'mcq', paper: 'P1', level: 1, lang: 'zh',
  stem: '企业赊购一批用于转售的商品，应记入？',
  options: ['销售簿 Sales journal', '采购簿 Purchases journal', '现金簿 Cash book', '总日记簿 General journal'],
  answer: 1,
  explain: '采购簿**只记赊购商品**。现金采购进现金簿；购买设备等非流动资产进总日记簿。',
  en: { stem: 'A business buys goods for resale on credit. In which book is this recorded?',
    options: ['Sales journal', 'Purchases journal', 'Cash book', 'General journal'],
    explain: 'The purchases journal records **only credit purchases of goods**. Cash purchases go in the cash book, and purchases of non-current assets go in the general journal.' } },

{ id: 'x1-18', ch: 5, type: 'numeric', paper: 'P2', level: 2, lang: 'zh', prefix: '$',
  stem: '零用金定额 $600。本期支出：邮费 $85、文具 $140、清洁费 $95；期末结存 $280。为恢复定额，应补回多少现金？',
  answer: 320,
  explain: '已支出 = 85 + 140 + 95 = $320，期末结存 = 600 − 320 = $280，与题目一致。补回额 = **本期已支出金额 $320**（不是定额 $600）；补回后 280 + 320 = 600，恢复定额。',
  en: { stem: 'A petty cash imprest is $600. Payments: postage $85, stationery $140, cleaning $95. Cash remaining is $280. How much cash must be reimbursed to restore the imprest?',
    explain: 'Spent = 85 + 140 + 95 = $320, leaving 600 − 320 = $280, which agrees with the question. The reimbursement equals **the amount spent, $320**, not the $600 float; afterwards 280 + 320 = 600 and the imprest is restored.' } },

{ id: 'x1-19', ch: 5, type: 'tf', paper: 'P1', level: 2, lang: 'zh',
  stem: '现金簿银行栏出现贷方余额，说明企业存在银行透支（bank overdraft）。',
  answer: true,
  explain: '对。银行栏的贷方余额表示企业欠银行的钱，即**银行透支**，在资产负债表中列为流动负债。',
  en: { stem: 'A credit balance in the bank column of the cash book means the business has a bank overdraft.',
    explain: 'True. A credit balance in the bank column means the business owes the bank — a **bank overdraft** — which is shown as a current liability in the statement of financial position.' } },

{ id: 'x1-20', ch: 5, type: 'order', paper: 'P2', level: 2, lang: 'zh',
  stem: '把一笔赊购业务从发生到与供应商对账的步骤排成正确顺序。',
  items: [
    '收到供应商发票，核对货物与价格',
    '把发票登记进采购簿（原始分录簿）',
    '月末合计采购簿',
    '把合计过账到采购分类账与总账',
    '与供应商对账单核对余额'
  ],
  explain: '原始凭证 → 原始分录簿（采购簿）→ 月末合计并过账 → 与对账单核对。这是「凭证—日记簿—分类账」的主干。',
  en: { stem: 'Place the steps of a credit purchase, from the transaction to reconciliation with the supplier, in the correct order.',
    items: [
      'Receive the supplier’s invoice and check the goods and prices',
      'Enter the invoice in the purchases journal (book of prime entry)',
      'Total the purchases journal at the end of the month',
      'Post the total to the purchases ledger and the general ledger',
      'Check the balance against the supplier’s statement of account'
    ],
    explain: 'Source document → book of prime entry (purchases journal) → month-end total and posting → reconciliation with the statement. This is the document-to-ledger chain that runs through the whole course.' } }

]);
