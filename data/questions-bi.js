/* ============================================================
   questions-bi.js — 双语新题（同时扩充题库与中英覆盖）
   每道题自带 en 字段：题干、选项、解析均双语。
   ============================================================ */
window.QUESTIONS = (window.QUESTIONS || []).concat([

{ id: 'bi-01', ch: 1, type: 'mcq', paper: 'P1', level: 1, lang: 'zh',
  stem: '银行最关心企业的哪一项信息？', options: ['毛利率', '流动比率与负债水平', '员工人数', '广告支出'],
  answer: 1,
  explain: '银行关注偿债能力，因此看流动比率、速动比率与负债水平，据此决定是否放贷及利率。',
  en: { stem: 'Which information matters most to a bank?',
    options: ['Gross profit margin', 'Liquidity and the level of borrowing', 'Number of employees', 'Advertising spend'],
    explain: 'A bank assesses the ability to repay, so it looks at the current ratio, the acid test and the level of borrowing to decide whether to lend and at what rate.' } },

{ id: 'bi-02', ch: 2, type: 'numeric', paper: 'P2', level: 2, prefix: '$', answer: 56000,
  stem: '期初资本 $40,000；本年利润 $15,000；追加投资 $8,000；提款 $7,000。期末资本是多少？',
  explain: '期末资本 = 40,000 + 15,000 + 8,000 − 7,000 = **$56,000**。',
  en: { stem: 'Opening capital $40,000; profit $15,000; additional capital $8,000; drawings $7,000. What is closing capital?',
    explain: 'Closing capital = 40,000 + 15,000 + 8,000 − 7,000 = **$56,000**.' } },

{ id: 'bi-03', ch: 3, type: 'journal', paper: 'P2', level: 2,
  stem: '客户退回商品 $360，原为赊销。请编制分录。',
  accounts: ['销售退回 Sales returns', '应收账款 Trade receivables', '销售 Sales', '现金 Cash', '采购退回 Purchases returns'],
  entries: [{ a: '销售退回 Sales returns', s: 'dr', v: 360 }, { a: '应收账款 Trade receivables', s: 'cr', v: 360 }],
  explain: '退货冲减销售（记借销售退回）与应收（记贷）。不动现金。',
  en: { stem: 'A customer returns goods worth $360 that were sold on credit. Prepare the journal entry.',
    explain: 'The return reduces sales (debit sales returns) and reduces the amount owed (credit trade receivables). No cash is involved.' } },

{ id: 'bi-04', ch: 4, type: 'fill', paper: 'P1', level: 1,
  stem: '客户退回商品时，卖方应开出 {{1}}；买方把货退回时，可开 {{2}}。',
  answers: [['贷项通知单', 'credit note'], ['借项通知单', 'debit note']],
  explain: '贷项通知单由卖方开，减少买方欠款；借项通知单由买方开，用于退货时自我记录。',
  en: { stem: 'When a customer returns goods, the seller issues a {{1}}; when a business returns goods to a supplier, it may issue a {{2}}.',
    explain: 'A credit note is issued by the seller to reduce what the buyer owes. A debit note is issued by the buyer when returning goods.' } },

{ id: 'bi-05', ch: 5, type: 'table', paper: 'P2', level: 3,
  stem: '补全三栏现金簿银行栏：期初借方 $3,200；收入 $9,600；支出 $7,400；银行手续费 $80。',
  head: ['项目', '金额'],
  rows: [
    { type: 'row', cells: [{ t: '期初余额' }, { n: '3,200' }] },
    { type: 'row', cells: [{ t: '加：收入' }, { n: '9,600' }] },
    { type: 'row', cells: [{ t: '减：支出' }, { n: '(7,400)' }] },
    { type: 'row', cells: [{ t: '减：银行手续费' }, { n: '(80)' }] },
    { type: 'total', cells: [{ t: '期末余额' }, { in: 5320 }] }
  ],
  explain: '3,200 + 9,600 − 7,400 − 80 = **$5,320**（借方）。手续费虽小也必须计入。',
  en: { stem: 'Complete the bank column of the cash book: opening debit $3,200; receipts $9,600; payments $7,400; bank charges $80.',
    explain: '3,200 + 9,600 − 7,400 − 80 = **$5,320** debit. Even a small bank charge must be recorded.' } },

{ id: 'bi-06', ch: 6, type: 'tf', paper: 'P1', level: 2, answer: true,
  stem: '所有错误查明并更正后，暂记账户的余额必须为零。',
  explain: '对。暂记账户只是临时存放差额，期末必须清零；有余额说明还有错误未查明。',
  en: { stem: 'Once all errors have been traced and corrected, the suspense account balance must be zero.',
    explain: 'True. The suspense account only holds the difference temporarily. A balance remaining at the period end means an error is still unlocated.' } },

{ id: 'bi-07', ch: 8, type: 'numeric', paper: 'P2', level: 3, prefix: '$', answer: 7800,
  stem: '银行对账单余额 $8,400；未入账存款 $1,100；未兑现支票 $1,700。调节后的银行余额是多少？',
  explain: '8,400 + 1,100 − 1,700 = **$7,800**，应与更新后的现金簿余额一致。',
  en: { stem: 'Bank statement balance $8,400; uncredited deposits $1,100; unpresented cheques $1,700. What is the reconciled bank balance?',
    explain: '8,400 + 1,100 − 1,700 = **$7,800**, which should equal the updated cash book balance.' } },

{ id: 'bi-08', ch: 9, type: 'order', paper: 'P2', level: 2,
  stem: '把编制销售分类账控制账户的步骤排序。',
  items: ['确定期初借方余额', '加本期赊销', '减销售退货与折扣允许', '减收到货款与注销坏账', '结出期末余额并写 balance c/d'],
  explain: '控制账户与总账方向一致：应收增加在借，减少在贷。',
  en: { stem: 'Place the steps for preparing a sales ledger control account in order.',
    items: ['Enter the opening debit balance', 'Add credit sales for the period', 'Deduct sales returns and discounts allowed', 'Deduct receipts and bad debts written off', 'Balance the account and enter balance c/d'],
    explain: 'The control account follows the same direction as the ledger: increases in receivables are debits, reductions are credits.' } },

{ id: 'bi-09', ch: 10, type: 'mcq', paper: 'P1', level: 2,
  stem: '以下哪项属于资本性支出？', options: ['每月房租', '为货车加装冷藏厢以扩大业务', '办公用纸', '车辆例行保养'],
  answer: 1,
  explain: '加装冷藏厢提高了资产的用途与产能，属于资本性支出，应计入货车成本并折旧。',
  en: { stem: 'Which of the following is capital expenditure?',
    options: ['Monthly rent', 'Fitting a refrigerated unit to a van to expand the business', 'Office stationery', 'Routine servicing of the van'],
    explain: 'The refrigerated unit increases the asset’s capacity and range of use, so it is capitalised and depreciated rather than expensed.' } },

{ id: 'bi-10', ch: 12, type: 'numeric', paper: 'P2', level: 2, prefix: '$', answer: 6700,
  stem: '本年已付水电费 $6,200；年初应计 $400；年末应计 $900。本年费用是多少？',
  explain: '6,200 + 900 − 400 = **$6,700**。',
  en: { stem: 'Utilities paid during the year $6,200; accrued at the start $400; accrued at the end $900. What is the expense for the year?',
    explain: '6,200 + 900 − 400 = **$6,700**.' } },

{ id: 'bi-11', ch: 13, type: 'numeric', paper: 'P2', level: 3, prefix: '$', answer: 500,
  stem: '年末应收账款 $50,000，按 4% 计提坏账准备；年初准备余额 $1,500。本年应计入利润表的金额是多少？',
  explain: '应有准备 = 50,000 × 4% = 2,000；本年补提 2,000 − 1,500 = **$500**。',
  en: { stem: 'Trade receivables at the year end are $50,000 and an allowance of 4% is required. The opening allowance was $1,500. What amount is charged to the income statement?',
    explain: 'Required allowance = 50,000 × 4% = 2,000. Charge = 2,000 − 1,500 = **$500**.' } },

{ id: 'bi-12', ch: 18, type: 'match', paper: 'P1', level: 2,
  stem: '把非营利组织的术语与商业企业对应词配对。',
  pairs: [['结余 surplus', '利润 profit'], ['赤字 deficit', '亏损 loss'], ['累积基金 accumulated fund', '资本 capital'], ['收入与支出账户', '利润表']],
  explain: '同一概念，两套名称。答题时用错术语会丢分。',
  en: { stem: 'Match each non-profit term with its commercial equivalent.',
    pairs: [['Surplus', 'Profit'], ['Deficit', 'Loss'], ['Accumulated fund', 'Capital'], ['Income and expenditure account', 'Income statement']],
    explain: 'The same ideas under different names. Using the wrong term in an exam loses marks.' } },

{ id: 'bi-13', ch: 19, type: 'table', paper: 'P2', level: 3,
  stem: '补全制造账户：直接材料 $40,000、直接人工 $25,000、直接费用 $3,000、制造费用 $12,000；在产品增加 $2,000。',
  head: ['项目', '金额'],
  rows: [
    { type: 'row', cells: [{ t: '主要成本' }, { in: 68000 }] },
    { type: 'row', cells: [{ t: '加：制造费用' }, { n: '12,000' }] },
    { type: 'row', cells: [{ t: '减：在产品增加' }, { n: '(2,000)' }] },
    { type: 'total', cells: [{ t: '生产成本' }, { in: 78000 }] }
  ],
  explain: '主要成本 = 40,000 + 25,000 + 3,000 = 68,000；在产品增加要减：68,000 + 12,000 − 2,000 = **$78,000**。',
  en: { stem: 'Complete the manufacturing account: direct materials $40,000; direct labour $25,000; direct expenses $3,000; overheads $12,000; work in progress increased by $2,000.',
    explain: 'Prime cost = 40,000 + 25,000 + 3,000 = 68,000. An increase in work in progress is deducted: 68,000 + 12,000 − 2,000 = **$78,000**.' } },

{ id: 'bi-14', ch: 26, type: 'mcq', paper: 'P1', level: 1,
  stem: '会计在饭局上谈论客户未公开的并购计划，违反了哪项原则？', options: ['诚信', '保密', '专业胜任', '客观'],
  answer: 1,
  explain: '保密原则要求不得向未授权者披露客户的财务信息。',
  en: { stem: 'An accountant discusses a client’s undisclosed takeover plan at a dinner party. Which principle is breached?',
    options: ['Integrity', 'Confidentiality', 'Professional competence', 'Objectivity'],
    explain: 'Confidentiality prohibits disclosing client information to anyone without authority.' } }

]);
