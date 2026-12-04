/* ============================================================
   i18n-en.js — 题目的英文对照文本（按 id 索引）
   与题库分离：便于分批翻译、增量回填、单独校订。
   ============================================================ */
window.EN_TRANSLATIONS = window.EN_TRANSLATIONS || {};

Object.assign(window.EN_TRANSLATIONS, {

  'q01-1': {
    stem: 'Which of the following is a book-keeping task rather than an accounting task?',
    options: [
      'Preparing the annual statement of profit or loss',
      'Recording the day’s sales in the sales journal',
      'Analysing why the gross profit margin has fallen',
      'Advising whether to open a second shop'
    ],
    explain: 'Book-keeping is limited to **recording**. Accounting covers summarising, analysing, interpreting and communicating. The other three options all involve judgement or reporting.'
  },

  'q01-2': {
    stem: 'What is the correct order of the accounting process?',
    options: [
      'Classify → record → summarise → communicate → analyse → interpret',
      'Collect and record → classify → summarise → analyse → interpret → communicate',
      'Summarise → collect and record → classify → interpret → analyse → communicate',
      'Collect and record → summarise → classify → communicate → analyse → interpret'
    ],
    explain: 'Remember the six steps: **collect → classify → summarise → analyse → interpret → communicate**. Communication is always last, because statements exist to be read.'
  },

  'q01-3': {
    stem: 'A business that makes a profit can never run short of cash.',
    options: [],
    explain: 'False. Profit is recognised on an accruals basis and includes credit sales, which bring no cash. Meanwhile cash leaves the business to pay suppliers, repay loans, buy assets and pay drawings. A profitable business can still fail on cash flow.'
  },

  'q02-1': {
    stem: 'Which equation is correct?',
    options: ['Assets = Liabilities − Equity', 'Assets = Liabilities + Equity', 'Equity = Assets + Liabilities', 'Liabilities = Assets + Equity'],
    explain: 'Assets = Liabilities + Owner’s equity. Everything the business owns is funded either by outsiders or by the owner.'
  },

  'q02-2': {
    stem: 'A business has total assets of $120,000 and liabilities of $45,000. What is owner’s equity?',
    options: [],
    explain: 'Equity = Assets − Liabilities = 120,000 − 45,000 = **$75,000**.'
  },

  'q02-3': {
    stem: 'Cash taken by the owner to pay a personal rent bill should be recorded as a business expense.',
    options: [],
    explain: 'False. This is **drawings**, which reduces owner’s equity, not an expense. Under the business entity concept the owner and the business are separate, so personal spending does not affect profit.'
  },

  'q03-1': {
    stem: 'A business buys equipment on credit for $20,000. What is the correct double entry?',
    options: [
      'Dr Equipment $20,000; Cr Cash $20,000',
      'Dr Equipment $20,000; Cr Trade payables $20,000',
      'Dr Trade payables $20,000; Cr Equipment $20,000',
      'Dr Purchases $20,000; Cr Trade payables $20,000'
    ],
    explain: 'Equipment is an asset and increases, so it is debited. Buying on credit creates a liability, so trade payables are credited. Cash is unaffected.'
  },

  'q03-2': {
    stem: 'When goods are sold on credit, no entry is needed in the cash account.',
    options: [],
    explain: 'True. The entry is Dr Trade receivables; Cr Sales. Cash is only recorded when the customer actually pays.'
  },

  'q04-1': {
    stem: 'An invoice shows a list price of $1,000 with a trade discount of 20%. What amount is recorded in the ledger?',
    options: ['$1,000', '$800', '$200', '$1,200'],
    explain: 'Trade discount is **not recorded separately**; the invoice is entered net at $800. Only a cash discount is recorded in its own account.'
  },

  'q04-2': {
    stem: 'Goods are returned by a customer. Which document should the seller issue?',
    options: ['Sales invoice', 'Credit note', 'Receipt', 'Statement of account'],
    explain: 'A credit note tells the buyer that the amount owed has been reduced. It reduces trade receivables and does not involve cash.'
  },

  'q05-1': {
    stem: 'A cash sale of $1,200 is recorded in which book of prime entry?',
    options: ['Sales journal', 'Cash book', 'General journal', 'Purchases journal'],
    explain: 'The sales journal records **credit** sales only. A cash sale involves money, so it goes in the cash book.'
  },

  'q06-1': {
    stem: 'Which error would **not** cause the trial balance to disagree?',
    options: [
      'A debit entry recorded without the matching credit',
      'A sale of $800 completely omitted from the books',
      'A casting error of $100 when totalling the debit column',
      'Posting $640 as $460'
    ],
    explain: 'If a transaction is completely omitted, neither side is affected, so the trial balance still agrees. The other three are one-sided errors.'
  },

  'q07-1': {
    stem: 'Machinery costing $20,000 was debited to the repairs account. Which type of error is this?',
    options: ['Error of omission', 'Error of commission', 'Error of principle', 'Error of complete reversal'],
    explain: 'Capital expenditure has been treated as revenue expenditure — the wrong **class** of account. This is an error of principle; it leaves the trial balance in agreement but distorts profit and assets.'
  },

  'q11-1': {
    stem: 'Which statement about depreciation is correct?',
    options: [
      'It sets aside cash to replace the asset',
      'It allocates the cost of the asset over its useful life',
      'It records the fall in the market value of the asset',
      'It is only calculated when the asset is sold'
    ],
    explain: 'Depreciation is **cost allocation**, applying the matching concept. It is not a cash fund, not a valuation, and not a one-off entry on disposal.'
  },

  'q14-1': {
    stem: 'Cost of sales is calculated as:',
    options: [
      'Sales − gross profit',
      'Opening inventory + purchases − closing inventory',
      'Opening inventory + net purchases + carriage inwards − closing inventory',
      'Purchases + carriage outwards − closing inventory'
    ],
    explain: 'Carriage **inwards** is part of the cost of purchases. Carriage outwards is a selling expense and is not part of cost of sales.'
  },

  'q15-2': {
    stem: 'Sales for the year are $420,000 and the gross profit margin is 40%. What is the gross profit?',
    options: [],
    explain: 'Gross profit = 420,000 × 40% = **$168,000**; cost of sales = 420,000 − 168,000 = $252,000.'
  },

  'q17-1': {
    stem: 'How should dividends paid to shareholders be treated in the financial statements?',
    options: [
      'As a finance cost in the income statement',
      'As an administration expense in the income statement',
      'Deducted from retained earnings',
      'As a liability that is never released'
    ],
    explain: 'Dividends are a **distribution of profit**, not an expense. They are deducted from retained earnings and never appear in the income statement.'
  },

  'q21-1': {
    stem: 'Profit for the year is $42,000; equity $80,000; non-current liabilities $20,000. What is ROCE as a percentage?',
    options: [],
    explain: 'Capital employed = 80,000 + 20,000 = 100,000. ROCE = 42,000 ÷ 100,000 = **42%**. The denominator must be equity plus non-current liabilities.'
  },

  'q25-1': {
    stem: 'An allowance is made for receivables that may not be collected. Which concept does this apply?',
    options: ['Consistency', 'Prudence', 'Realisation', 'Materiality'],
    explain: '**Prudence** requires anticipated losses to be recognised as soon as they are foreseeable, while gains wait until they are certain.'
  },

  'q27-1': {
    stem: 'Which statement about accounting automation is most accurate?',
    options: [
      'It will replace all accounting staff',
      'It mainly replaces routine work and shifts the role towards analysis',
      'It only benefits large businesses',
      'It reduces the accuracy of records'
    ],
    explain: 'Automation handles repetitive, rule-based tasks such as data entry and reconciliation. Judgement, interpretation and advice become more valuable, so the role changes rather than disappears.'
  }

});
