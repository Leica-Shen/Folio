/* ============================================================
   questions-x2.js — 双语新题 · 第 6–9 章
   试算表 / 错误更正 / 银行调节 / 控制账户
   每道题自带 en 字段：题干必填，mcq 另有 options，解析必填。
   ============================================================ */
window.QUESTIONS = (window.QUESTIONS || []).concat([

/* ---------------- Ch 6 试算表 ---------------- */
{ id: 'x2-01', ch: 6, type: 'mcq', paper: 'P1', level: 1, lang: 'zh',
  stem: '编制试算表时，下列哪一项应列在贷方栏？',
  options: ['提款（drawings）', '销售（sales）', '采购（purchases）', '存货（inventory）'],
  answer: 1,
  explain: '销售是收入，收入增加记**贷方**，因此余额列在贷方栏。其余三项都是借方余额：提款减少资本、采购是费用、存货是资产。',
  en: { stem: 'When preparing a trial balance, which of the following is entered in the credit column?',
    options: ['Drawings', 'Sales', 'Purchases', 'Inventory'],
    explain: 'Sales is income, and income increases on the **credit** side, so its balance goes in the credit column. The other three all have debit balances: drawings reduce capital, purchases are an expense and inventory is an asset.' } },

{ id: 'x2-02', ch: 6, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '某试算表借方合计 $248,000，贷方合计 $250,000。差额记入暂记账户，该账户的余额是？',
  options: ['借方 $2,000', '贷方 $2,000', '借方 $1,000', '不需要暂记账户，因为差额很小'],
  answer: 0,
  explain: '贷方合计比借方多 $2,000，暂记账户要记在**金额较小**的一方（借方）才能补平，所以是借方余额 $2,000。查明原因后再做更正分录把它冲平。',
  en: { stem: 'A trial balance has debit totals of $248,000 and credit totals of $250,000. The difference is entered in a suspense account. What is the balance on that account?',
    options: ['$2,000 debit', '$2,000 credit', '$1,000 debit', 'No suspense account is needed because the difference is small'],
    explain: 'The credit column exceeds the debit column by $2,000, so the suspense account is entered on the **smaller** side (debit) to make the trial balance agree. It therefore has a debit balance of $2,000. The account is cleared later, once the cause of the error is found and corrected.' } },

{ id: 'x2-03', ch: 6, type: 'numeric', paper: 'P2', level: 2, lang: 'zh', prefix: '$',
  stem: '某试算表借方合计 $150,000。贷方各余额为：资本 $70,000、应付账款 $16,000、累计折旧 $8,000，以及尚未列示的销售。销售账户的余额是多少？',
  answer: 56000,
  explain: '贷方合计必须等于借方的 $150,000。已知贷方 70,000 + 16,000 + 8,000 = 94,000，所以销售 = 150,000 − 94,000 = **$56,000**。',
  en: { stem: 'A trial balance has debit totals of $150,000. The credit balances are capital $70,000, trade payables $16,000 and accumulated depreciation $8,000, plus sales, which has not yet been entered. What is the balance on the sales account?',
    explain: 'Total credits must equal the $150,000 of debits. The known credits are 70,000 + 16,000 + 8,000 = 94,000, so sales = 150,000 − 94,000 = **$56,000**.' } },

{ id: 'x2-04', ch: 6, type: 'tf', paper: 'P1', level: 1, lang: 'zh',
  stem: '编制试算表时，累计折旧应列在借方栏。',
  answer: false,
  explain: '错。累计折旧是资产的**减项**，属于贷方余额，应列在贷方栏。试算表上设备在借方、累计折旧在贷方，两者相减才是账面净值。',
  en: { stem: 'When preparing a trial balance, accumulated depreciation is entered in the debit column.',
    explain: 'False. Accumulated depreciation is a **deduction from an asset** with a credit balance, so it belongs in the credit column. On the trial balance the equipment is a debit and the accumulated depreciation a credit; together they give the net book value.' } },

{ id: 'x2-05', ch: 6, type: 'fill', paper: 'P1', level: 2, lang: 'zh',
  stem: '试算表不平衡时，差额先记入 {{1}} 账户；如果一项错误只影响一个账户（例如只在借方过账），称为 {{2}} 错误。',
  answers: [['暂记', '暂记账户', 'suspense'], ['单边', '单方面', 'one-sided']],
  explain: '暂记账户（suspense account）只是临时存放差额，错误全部更正后余额必须为零。只影响单边的错误会破坏试算平衡；借贷等额的双边错误则不会。',
  en: { stem: 'When a trial balance does not agree, the difference is first entered in a {{1}} account; an error that affects only one account (for example, posting to the debit side only) is called a {{2}} error.',
    explain: 'The suspense account holds the difference only temporarily; once every error is corrected its balance must be zero. A one-sided error breaks the equality of debits and credits, whereas a two-sided error of equal amount does not.' } },

/* ---------------- Ch 7 错误更正 ---------------- */
{ id: 'x2-06', ch: 7, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '企业赊购设备 $8,000，误记为「采购」。正确的更正分录是？',
  options: ['借：采购 $8,000，贷：设备 $8,000', '借：设备 $8,000，贷：应付账款 $8,000', '借：采购 $8,000，贷：应付账款 $8,000', '借：设备 $8,000，贷：采购 $8,000'],
  answer: 3,
  explain: '这是原则性错误：资本性支出被记成了费用。应付账款已经记对，只需把借方从「采购」转到「设备」：**借设备 8,000，贷采购 8,000**。',
  en: { stem: 'A business bought equipment on credit for $8,000 but recorded it as purchases. What is the correct journal entry to rectify the error?',
    options: ['Dr Purchases $8,000, Cr Equipment $8,000', 'Dr Equipment $8,000, Cr Trade payables $8,000', 'Dr Purchases $8,000, Cr Trade payables $8,000', 'Dr Equipment $8,000, Cr Purchases $8,000'],
    explain: 'This is an error of principle: capital expenditure was treated as revenue expenditure. Trade payables was recorded correctly, so the debit only has to move from purchases to equipment: **Dr Equipment $8,000, Cr Purchases $8,000**.' } },

{ id: 'x2-07', ch: 7, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '下列哪一类错误会使试算表不平衡？',
  options: ['整笔交易完全漏记', '借贷双方以相同金额记入错误的账户', '只在借方过账，忘记过账到贷方', '借贷方向完全反向记录'],
  answer: 2,
  explain: '只有**单边**错误会破坏借贷相等。漏记、记错账户、完全反向都是借贷等额的双边错误，试算表照样平衡，只能靠对账单、明细账核对等其他方法发现。',
  en: { stem: 'Which of these errors would cause a trial balance to disagree?',
    options: ['A transaction completely omitted from the books', 'Both sides posted to the wrong accounts with the same amount', 'Posted to the debit side only, with no credit entry', 'A transaction entered the wrong way round on both sides'],
    explain: 'Only **one-sided** errors break the equality of debits and credits. Omission, posting to the wrong account and complete reversal are two-sided errors of equal amount, so the trial balance still agrees and they must be found by other checks such as statements and ledger reconciliations.' } },

{ id: 'x2-08', ch: 7, type: 'numeric', paper: 'P2', level: 3, lang: 'zh', prefix: '$',
  stem: '企业原报利润 $48,000。后发现：① 购入设备 $6,000 被误记为修理费；② 期末存货少计 $2,000。更正后的利润是多少？',
  answer: 56000,
  explain: '① 费用多计 6,000，利润应加回 6,000；② 期末存货少计使销售成本多计 2,000，利润也应加回 2,000。更正后利润 = 48,000 + 6,000 + 2,000 = **$56,000**。',
  en: { stem: 'A business reported a profit of $48,000. It was later found that equipment costing $6,000 had been recorded as repairs, and that closing inventory had been understated by $2,000. What is the corrected profit?',
    explain: 'First, expenses were overstated by 6,000, so profit increases by 6,000. Second, understating closing inventory overstates cost of sales by 2,000, so profit also increases by 2,000. Corrected profit = 48,000 + 6,000 + 2,000 = **$56,000**.' } },

{ id: 'x2-09', ch: 7, type: 'journal', paper: 'P2', level: 3, lang: 'zh',
  stem: '企业赊购商品 $4,200，账簿中借贷双方均误记为 $420。请编制更正分录。',
  accounts: ['采购 Purchases', '应付账款 Trade payables', '现金 Cash', '设备 Equipment', '暂记账户 Suspense'],
  entries: [{ a: '采购 Purchases', s: 'dr', v: 3780 }, { a: '应付账款 Trade payables', s: 'cr', v: 3780 }],
  explain: '少记 4,200 − 420 = 3,780。这是借贷等额的双边错误，试算表仍然平衡，因此只需补记差额：借采购 3,780，贷应付账款 3,780。',
  en: { stem: 'A business bought goods on credit for $4,200 but recorded $420 on both sides of the entry. Prepare the journal entry to correct the error.',
    explain: 'The amount is understated by 4,200 − 420 = 3,780. Both sides were wrong by the same amount, so the trial balance still agrees; simply record the missing amount: Dr Purchases 3,780, Cr Trade payables 3,780.' } },

{ id: 'x2-10', ch: 7, type: 'table', paper: 'P2', level: 3, lang: 'zh',
  stem: '根据下列调整，把对原报利润 $50,000 的影响逐项填入，并计算更正后利润（金额单位 $）。',
  head: ['项目', '金额'],
  rows: [
    { type: 'row', cells: [{ t: '原报利润' }, { n: '50,000' }] },
    { type: 'row', cells: [{ t: '加：设备误记为修理费' }, { in: 6000 }] },
    { type: 'row', cells: [{ t: '减：购入商品（已售出）漏记' }, { in: 2400 }] },
    { type: 'row', cells: [{ t: '加：期末存货少计' }, { in: 1800 }] },
    { type: 'total', cells: [{ t: '更正后利润' }, { in: 55400 }] }
  ],
  explain: '50,000 + 6,000 − 2,400 + 1,800 = **$55,400**。设备误记为费用使利润少计 6,000；采购漏记使销售成本少计 2,400，利润多计 2,400；期末存货少计使销售成本多计 1,800，利润少计 1,800。',
  en: { stem: 'Enter the effect of each adjustment on the reported profit of $50,000 and calculate the corrected profit (amounts in $).',
    explain: '50,000 + 6,000 − 2,400 + 1,800 = **$55,400**. Recording equipment as an expense understated profit by 6,000; omitting the purchases understated cost of sales by 2,400 and so overstated profit by 2,400; understating closing inventory overstated cost of sales by 1,800 and so understated profit by 1,800.' } },

/* ---------------- Ch 8 银行调节 ---------------- */
{ id: 'x2-11', ch: 8, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '编制银行调节表时，未兑现支票应如何处理？',
  options: ['加在银行对账单余额上', '从银行对账单余额中减去', '加在现金簿余额上', '不需要任何调整'],
  answer: 1,
  explain: '未兑现支票企业已经入账（现金簿已减），但银行尚未付款，所以银行对账单余额**偏高**，调节时应从对账单余额中**减去**。',
  en: { stem: 'When preparing a bank reconciliation statement, how should unpresented cheques be treated?',
    options: ['Added to the bank statement balance', 'Deducted from the bank statement balance', 'Added to the cash book balance', 'No adjustment is needed'],
    explain: 'The business has already recorded the cheques (the cash book is reduced) but the bank has not yet paid them, so the bank statement balance is **too high**. They are therefore **deducted** from the bank statement balance.' } },

{ id: 'x2-12', ch: 8, type: 'numeric', paper: 'P2', level: 3, lang: 'zh', prefix: '$',
  stem: '现金簿银行栏借方余额 $5,400。银行已代收票据 $600、收取手续费 $50，并办理直接借记 $300，企业均未记录。更新现金簿后的余额是多少？',
  answer: 5650,
  explain: '5,400 + 600（代收）− 50（手续费）− 300（直接借记）= **$5,650**。这些都是企业尚未入账的项目，必须先更新现金簿，再编调节表。',
  en: { stem: 'The cash book shows a debit bank balance of $5,400. The bank has collected a note for $600, charged $50 in fees and paid a direct debit of $300, none of which the business has recorded. What is the updated cash book balance?',
    explain: '5,400 + 600 (collection) − 50 (fees) − 300 (direct debit) = **$5,650**. These items are not yet in the business records, so the cash book must be updated before the reconciliation statement is prepared.' } },

{ id: 'x2-13', ch: 8, type: 'numeric', paper: 'P2', level: 3, lang: 'zh', prefix: '$',
  stem: '更新后的现金簿银行余额为 $9,120。未兑现支票 $2,300，未入账存款 $1,450。银行对账单余额是多少？',
  answer: 9970,
  explain: '对账单余额 = 现金簿 9,120 + 未兑现支票 2,300 − 未入账存款 1,450 = **$9,970**。验算：9,970 − 2,300 + 1,450 = 9,120，回到现金簿余额。',
  en: { stem: 'The updated cash book shows a bank balance of $9,120. There are unpresented cheques of $2,300 and deposits not yet credited of $1,450. What is the balance on the bank statement?',
    explain: 'Statement balance = cash book 9,120 + unpresented cheques 2,300 − deposits not credited 1,450 = **$9,970**. Check: 9,970 − 2,300 + 1,450 = 9,120, which agrees with the cash book.' } },

{ id: 'x2-14', ch: 8, type: 'tf', paper: 'P1', level: 2, lang: 'zh',
  stem: '编制银行调节表之前，必须先更新现金簿中「银行已记录、企业尚未记录」的项目。',
  answer: true,
  explain: '对。银行代收、手续费、直接借记、退票等，企业要先补记进现金簿，得到「更新后余额」，再编写调节表解释剩余差异（未兑现支票、未入账存款）。',
  en: { stem: 'Before preparing a bank reconciliation statement, the cash book must first be updated for items the bank has already recorded but the business has not.',
    explain: 'True. Items such as bank collections, charges, direct debits and dishonoured cheques must be entered in the cash book first to give an updated balance; the reconciliation statement then explains the remaining differences (unpresented cheques and deposits not yet credited).' } },

{ id: 'x2-15', ch: 8, type: 'fill', paper: 'P1', level: 2, lang: 'zh',
  stem: '在银行调节表中，未入账存款要 {{1}} 到银行对账单余额上；未兑现支票则要从中 {{2}}。',
  answers: [['加', '加上', '加回', 'add'], ['减', '减去', '扣减', 'deduct']],
  explain: '对账单余额 + 未入账存款 − 未兑现支票 = 更新后现金簿余额。方向由「谁已经入账」决定：企业记了、银行没记的，都要在对账单上调整。',
  en: { stem: 'In a bank reconciliation statement, deposits not yet credited are {{1}} to the bank statement balance, and unpresented cheques are {{2}} from it.',
    explain: 'Statement balance + deposits not credited − unpresented cheques = updated cash book balance. The direction depends on who has already recorded the item: anything the business has recorded but the bank has not must be adjusted on the statement.' } },

/* ---------------- Ch 9 控制账户 ---------------- */
{ id: 'x2-16', ch: 9, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '下列哪一项应记入采购分类账控制账户的借方？',
  options: ['向供应商支付货款', '赊购商品', '供应商开出的贷项通知单', '从供应商处收到的折扣'],
  answer: 0,
  explain: '采购分类账控制账户是负债账户：赊购记贷方（欠款增加），付款、退货、折扣收到都记借方（欠款减少）。',
  en: { stem: 'Which of the following is entered on the debit side of the purchases ledger control account?',
    options: ['Payment to a supplier', 'Purchases on credit', 'A credit note received from a supplier', 'Discount received from a supplier'],
    explain: 'The purchases ledger control account is a liability account: credit purchases are credited (the amount owed increases), while payments, returns and discount received are debited (the amount owed decreases).' } },

{ id: 'x2-17', ch: 9, type: 'numeric', paper: 'P2', level: 3, lang: 'zh', prefix: '$',
  stem: '采购分类账控制账户：期初贷方余额 $18,000；本期赊购 $64,000；支付供应商货款 $58,000；退货 $2,500；折扣收到 $1,500。期末余额是多少？（填正数）',
  answer: 20000,
  explain: '贷方：18,000 + 64,000 = 82,000。借方：58,000 + 2,500 + 1,500 = 62,000。期末余额 = 82,000 − 62,000 = **$20,000**（贷方），即仍欠供应商的金额。',
  en: { stem: 'A purchases ledger control account has an opening credit balance of $18,000. During the period credit purchases were $64,000, payments to suppliers $58,000, returns $2,500 and discount received $1,500. What is the closing balance? (Give a positive figure.)',
    explain: 'Credits: 18,000 + 64,000 = 82,000. Debits: 58,000 + 2,500 + 1,500 = 62,000. Closing balance = 82,000 − 62,000 = **$20,000** credit, the amount still owed to suppliers.' } },

{ id: 'x2-18', ch: 9, type: 'tf', paper: 'P1', level: 2, lang: 'zh',
  stem: '销售分类账控制账户的余额，应当等于销售分类账中所有客户账户余额的合计。',
  answer: true,
  explain: '对。这正是控制账户的作用：它是明细分类账的汇总。如果两者不一致，说明存在过账错误，必须查明并更正，而不能把差额直接塞进暂记账户。',
  en: { stem: 'The balance on the sales ledger control account should equal the total of all the customer account balances in the sales ledger.',
    explain: 'True. That is exactly the purpose of a control account: it summarises the subsidiary ledger. If the two disagree there is a posting error, which must be found and corrected rather than hidden by putting the difference into a suspense account.' } },

{ id: 'x2-19', ch: 9, type: 'journal', paper: 'P2', level: 2, lang: 'zh',
  stem: '企业注销客户 A 无法收回的欠款 $1,200。请编制分录（该客户已在销售分类账中登记）。',
  accounts: ['坏账 Bad debts', '应收账款 Trade receivables', '销售 Sales', '现金 Cash', '坏账准备 Allowance for doubtful debts'],
  entries: [{ a: '坏账 Bad debts', s: 'dr', v: 1200 }, { a: '应收账款 Trade receivables', s: 'cr', v: 1200 }],
  explain: '坏账是费用，记借方；应收账款减少，记贷方。这笔分录要同时过入客户 A 的个人账户和销售分类账控制账户，两边才会同步减少 $1,200。',
  en: { stem: 'A business writes off $1,200 owed by customer A as irrecoverable. Prepare the journal entry (the customer is recorded in the sales ledger).',
    explain: 'Bad debts is an expense, so it is debited; trade receivables fall, so they are credited. The entry must be posted both to the account of customer A and to the sales ledger control account so that both fall by $1,200.' } },

{ id: 'x2-20', ch: 9, type: 'match', paper: 'P1', level: 2, lang: 'zh',
  stem: '把下列账户或术语与它的作用配对。',
  pairs: [
    ['销售分类账控制账户', '汇总全部客户账户的应收总额'],
    ['采购分类账控制账户', '汇总全部供应商账户的应付总额'],
    ['暂记账户', '试算表不平衡时暂时存放差额'],
    ['坏账', '确认无法收回的应收款项'],
    ['折扣收到', '提前付款而从供应商处获得的减让']
  ],
  explain: '控制账户 = 明细账的汇总，余额必须与明细账合计相等；暂记账户只是临时的，查明错误后必须清零。',
  en: { stem: 'Match each account or term with its purpose.',
    pairs: [
      ['Sales ledger control account', 'Summarises the total owed by all customers'],
      ['Purchases ledger control account', 'Summarises the total owed to all suppliers'],
      ['Suspense account', 'Holds the trial balance difference temporarily'],
      ['Bad debts', 'Amounts confirmed as irrecoverable'],
      ['Discount received', 'A reduction obtained from a supplier for early payment']
    ],
    explain: 'A control account is the summary of a subsidiary ledger, so its balance must equal the total of that ledger. The suspense account is only temporary and must be cleared once every error is found.' } }

]);
