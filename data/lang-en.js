/* ============================================================
   lang-en.js — 内容层的英文版（界面文字在 data/i18n-ui.js）
   ------------------------------------------------------------
   I18N_EN 由 assets/i18n.js 在切到 EN 时就地换进数据对象，
   原中文存进备份，切回中文时原样还原。因此这里的每个键都必须
   与数据结构严格对齐：章节按 no，考点按 id，公式按组序 + 条目序。
   ============================================================ */
window.I18N_EN = {


  /* ---------- 指令词范例答案（eg.a 的中文原文在此给出英文） ---------- */
  cwEg: {
    Prepare: 'Non-current assets → current assets → current liabilities → net current assets → non-current liabilities → equity, item by item, with a total for each section.',
    Describe: 'Start with the bank statement balance, add deposits not yet credited, deduct unpresented cheques, and check the result against the updated cash book balance.',
    Explain: 'A non-current asset has a limited life, so its cost is matched against the revenue it helps to earn in the same period; charging it annually also avoids overstating assets and profit.',
    Analyse: 'Current liabilities rose (a new short-term loan) while current assets stayed flat: the numerator and denominator moved in opposite directions. The liquidity buffer has narrowed, and the risk compounds if inventory turnover slows at the same time.',
    Compare: 'A has a current ratio of 2.2 and B of 1.3, so A is the stronger on short-term liquidity, while B may be using its funds more efficiently. Both are above 1, so neither faces an immediate repayment crisis.',
    Discuss: 'Benefits: live data, easier collaboration, fewer manual errors, less paper. Costs: dependence on the internet, subscription fees, data security and privacy risk, migration and training. Conclusion: if the business is spread out and several people work on the books, the benefits outweigh the costs; otherwise local software is a reasonable first step.',
    Evaluate: 'Overall improvement: the gross margin rose from 35% to 40%, suggesting better pricing or purchasing. But the net margin fell from 12% to 9% — cost growth has eaten the gain, so the improvement is not secure. Controlling overheads could restore the net margin next year.',
    Suggest: 'Offer a 2% cash discount for early payment to speed up collection; negotiate 45-day terms with suppliers instead of 30; discount slow-moving inventory to release cash tied up in stock.',
    Advise: 'Accept, but borrow less. The loan closes the funding gap for new equipment and its rate is below the expected return. However, the current ratio has already fallen to 1.4, and borrowing in full would weaken liquidity further — take about 70% and extend the repayment period.',
    Justify: 'The spending raises capacity by 50% and creates future economic benefit lasting more than one accounting period, so it should be capitalised and depreciated over its useful life rather than charged to this year’s expenses.',
    Demonstrate: 'Banking cash of $3,000: Dr Bank $3,000, Cr Cash $3,000. Both accounts belong to the business, so total assets are unchanged.'
  },
  /* ---------- 术语分类 ---------- */
  cats: {
    '基础': 'Basics', '报表': 'Statements', '分析': 'Analysis', '记录': 'Recording',
    '概念': 'Concepts', '凭证': 'Documents', '现代': 'Modern practice',
    '验证': 'Verification', '程序': 'Procedures'
  },

  /* ---------- 七个板块的一句话 ---------- */
  sections: {
    1: 'What accounting is actually for, and the one equation that always holds.',
    2: 'How an invoice becomes a line in a ledger.',
    3: 'Once the books are written, how do you know they are right?',
    4: 'Depreciation, bad debts, inventory — writing the real world’s wear and tear into the books.',
    5: 'A whole year of trading, pressed into two pages.',
    6: 'Numbers talk. You have to be able to hear them.',
    7: 'Why we do it this way, and what the craft is becoming.'
  },

  /* ---------- 27 章的引子与学习目标 ---------- */
  chapters: {
    1: { hook: 'First separate book-keeping from accounting: one is the hand that records, the other the brain that reads.',
      objectives: ['Distinguish book-keeping from accounting', 'Explain the purpose of measuring profit and loss', 'Explain how accounting helps monitor progress and support decisions'] },
    2: { hook: 'Assets = Liabilities + Capital. Everything else in this book is a footnote to that line.',
      objectives: ['Identify assets, liabilities and capital', 'Apply the accounting equation to record transactions', 'Prepare an opening statement of financial position'] },
    3: { hook: 'Every transaction changes two places at once. That is double entry.',
      objectives: ['Explain the principle of double entry', 'Record debits and credits in T-accounts', 'Prepare and balance ledger accounts'] },
    4: { hook: 'An invoice is not paper. It is the first link in a chain of evidence.',
      objectives: ['Identify business documents and their uses', 'Describe how documents flow through a transaction', 'Check an invoice against a credit note'] },
    5: { hook: 'The ledger is too messy to write first, so five day books come before it.',
      objectives: ['State the purpose of each book of prime entry', 'Record in the books of prime entry before posting', 'Prepare the sales, purchases, returns and cash books'] },
    6: { hook: 'Equal debits and credits do not prove the books are right — but unequal ones prove they are wrong.',
      objectives: ['Prepare a trial balance', 'Use the trial balance to find errors', 'Explain errors a trial balance cannot reveal'] },
    7: { hook: 'Six kinds of error, two fates: those that upset the trial balance, and those that do not.',
      objectives: ['Identify the six types of book-keeping error', 'Use a suspense account', 'Prepare correcting entries and restate profit'] },
    8: { hook: 'Your records and the bank’s rarely agree — and usually nobody is wrong.',
      objectives: ['Explain the purpose of bank reconciliation', 'Prepare a bank reconciliation statement', 'Update the cash book'] },
    9: { hook: 'One summary account watching hundreds of customers for you.',
      objectives: ['Explain the purpose of control accounts', 'Prepare sales and purchases ledger control accounts', 'Use control accounts to check the ledgers'] },
    10: { hook: 'A van and a tank of fuel cost the same kind of money but belong in different kinds of account.',
      objectives: ['Distinguish capital from revenue expenditure', 'Distinguish capital from revenue receipts', 'Explain how misclassification affects profit'] },
    11: { hook: 'Depreciation is not saving up. It is spreading one large cost across the years it works for.',
      objectives: ['Explain the causes and methods of depreciation', 'Calculate straight-line and reducing-balance depreciation', 'Record the disposal of a non-current asset'] },
    12: { hook: 'Money earned or owed but not yet moved still has to be recorded.',
      objectives: ['Distinguish accruals from prepayments', 'Prepare adjusting entries', 'Present accruals and prepayments in the statements'] },
    13: { hook: 'Money you cannot collect is a loss; money you might not collect is an estimate.',
      objectives: ['Record bad debts and bad debts recovered', 'Calculate and adjust the allowance for irrecoverable debts', 'Present both in the income statement and the statement of financial position'] },
    14: { hook: 'Inventory is measured at the lower of cost and net realisable value.',
      objectives: ['Explain the principle of inventory valuation', 'Calculate FIFO and weighted average cost', 'Deal with damaged and obsolete inventory'] },
    15: { hook: 'A year of effort, closed into two statements.',
      objectives: ['Prepare a trading account and income statement', 'Prepare a statement of financial position', 'Handle year-end adjustments'] },
    16: { hook: 'Two people’s money has to be divided without argument.',
      objectives: ['State what a partnership agreement covers', 'Prepare a partnership appropriation account', 'Prepare a partnership statement of financial position'] },
    17: { hook: 'A company is a separate person, and its shareholders’ liability is limited.',
      objectives: ['Explain the features of a limited company', 'Record share issues and dividends', 'Prepare company financial statements'] },
    18: { hook: 'A non-profit does not call it profit. It calls it a surplus.',
      objectives: ['Distinguish an income and expenditure account from an income statement', 'Prepare a receipts and payments account', 'Prepare a club’s statement of financial position'] },
    19: { hook: 'From raw material to finished good, cost keeps growing.',
      objectives: ['Distinguish direct from indirect costs', 'Prepare a manufacturing account', 'Calculate the cost of production'] },
    20: { hook: 'No records, still a profit to find — work backwards with the capital comparison.',
      objectives: ['Calculate profit using the statement-of-affairs method', 'Prepare a statement of affairs', 'Derive missing sales and purchases figures'] },
    21: { hook: 'Turn absolute numbers into ratios you can compare.',
      objectives: ['Calculate profitability, liquidity and efficiency ratios', 'Explain what each ratio means', 'Use ratios to analyse a business'] },
    22: { hook: 'The same 20% can be good news or a warning.',
      objectives: ['Explain why a ratio has changed', 'Compare a business with its competitors', 'Recommend improvements'] },
    23: { hook: 'One set of statements, six kinds of reader, six different things to find.',
      objectives: ['Identify internal and external interested parties', 'Explain what each party looks for', 'Explain how accounting information meets their needs'] },
    24: { hook: 'The statements only record what money can measure.',
      objectives: ['Explain the limitations of financial statements', 'Explain the effect of historical cost', 'Discuss the importance of non-financial information'] },
    25: { hook: 'A dozen principles are the grammar of this craft.',
      objectives: ['Explain the accounting concepts', 'Apply the concepts to given situations', 'Explain where the concepts conflict'] },
    26: { hook: 'The numbers may look good, but they must not be invented.',
      objectives: ['State the principles of accounting ethics', 'Identify unethical behaviour', 'Analyse the consequences of unethical behaviour'] },
    27: { hook: 'Software will not replace accountants. It will replace accountants who only record.',
      objectives: ['Explain how technology is used in accounting', 'Discuss the impact of automation and cloud accounting', 'Explain sustainability and data ethics'] }
  },

  /* ---------- 公式速查（按组序 + 条目序对齐） ---------- */
  formulas: [
    { group: 'Basics', items: [
      { name: 'Accounting equation', f: 'Assets = Liabilities + Capital', note: 'Every transaction must leave the equation in balance.' },
      { name: 'Closing capital', f: 'Opening capital + Profit for the year + Capital introduced − Drawings', note: 'The equity section of a sole trader’s statement of financial position.' },
      { name: 'Profit', f: 'Income − Expenses', note: 'An accruals figure — not the same as net cash inflow.' },
      { name: 'Working capital', f: 'Current assets − Current liabilities', note: 'A negative figure signals short-term repayment pressure.' }
    ] },
    { group: 'Cost and gross profit', items: [
      { name: 'Net purchases', f: 'Purchases − Purchases returns', note: 'Purchases returns are also called returns outwards.' },
      { name: 'Cost of goods available for sale', f: 'Opening inventory + Net purchases + Carriage inwards', note: 'Carriage inwards is part of cost.' },
      { name: 'Cost of sales', f: 'Cost of goods available − Closing inventory', note: 'Expanded: opening + net purchases + carriage inwards − closing.' },
      { name: 'Gross profit', f: 'Revenue − Cost of sales', note: 'Revenue should be net of sales returns.' },
      { name: 'Profit for the year', f: 'Gross profit + Other income − Expenses', note: 'Other income includes discount received.' },
      { name: 'Gross profit margin', f: 'Gross profit ÷ Revenue × 100%', note: 'The denominator is **revenue**.' },
      { name: 'Mark-up', f: 'Gross profit ÷ Cost of sales × 100%', note: 'The denominator is **cost**.' },
      { name: 'Converting the two', f: 'margin = mark-up ÷ (1 + mark-up)', note: 'A mark-up of 25% is a margin of 20%.' }
    ] },
    { group: 'Depreciation and disposal', items: [
      { name: 'Straight line', f: '(Cost − Residual value) ÷ Useful life', note: 'The same charge every year.' },
      { name: 'Reducing balance', f: 'Net book value × Fixed percentage', note: 'Applied to **net book value**; the residual value is not deducted first.' },
      { name: 'Revaluation', f: 'Value at start of year − Value at end of year', note: 'Used for low-value assets such as tools.' },
      { name: 'Net book value (NBV)', f: 'Cost − Accumulated depreciation', note: 'This is the figure shown in the statement of financial position.' },
      { name: 'Profit or loss on disposal', f: 'Proceeds − NBV at the date of disposal', note: 'Not “proceeds − original cost”.' }
    ] },
    { group: 'Bad debts', items: [
      { name: 'Writing off a bad debt', f: 'Dr Irrecoverable debts / Cr Trade receivables', note: 'Used once the debt is confirmed irrecoverable.' },
      { name: 'Required allowance', f: 'Trade receivables × Percentage', note: 'Write off bad debts first, then apply the percentage.' },
      { name: 'Charge for the year', f: 'Required allowance − Opening allowance', note: 'A negative figure is a credit — effectively income.' },
      { name: 'Net trade receivables', f: 'Trade receivables − Allowance', note: 'The figure presented in the statement of financial position.' }
    ] },
    { group: 'Accruals and prepayments', items: [
      { name: 'Expense for the year', f: 'Paid + Closing accrual − Opening accrual + Opening prepayment − Closing prepayment', note: 'Adjust by asking which period the item belongs to.' },
      { name: 'Income for the year', f: 'Received + Closing accrued income − Opening accrued income + Opening income in advance − Closing income in advance', note: 'Mirror image of expenses — do not mix the signs.' },
      { name: 'Accrued expense', f: 'Dr Expense / Cr Accrued expenses', note: 'Reverse the liability when the bill is paid next year.' },
      { name: 'Prepaid expense', f: 'Dr Prepaid expenses / Cr Expense', note: 'A current asset.' }
    ] },
    { group: 'Partnerships and companies', items: [
      { name: 'Residual profit', f: 'Profit for the year − Total interest on capital − Total partners’ salaries', note: 'The balance is then shared in the agreed ratio.' },
      { name: 'Interest on capital', f: 'That partner’s capital × Agreed rate', note: 'An appropriation of profit, not an expense of the business.' },
      { name: 'Closing retained earnings', f: 'Opening retained earnings + Profit for the year − Dividends', note: 'Dividends never enter the income statement.' },
      { name: 'Preference dividend', f: 'Number of shares × Nominal value × Rate', note: 'Based on nominal value, not market price.' },
      { name: 'Share premium', f: 'Issue price − Nominal value', note: 'Total proceeds less share capital.' }
    ] },
    { group: 'Clubs and societies', items: [
      { name: 'Subscriptions income', f: 'Cash received + Closing arrears − Opening arrears + Opening in advance − Closing in advance', note: 'Get the four directions right.' },
      { name: 'Surplus for the year', f: 'Total income − Total expenditure', note: 'The non-profit equivalent of profit.' },
      { name: 'Closing accumulated fund', f: 'Opening accumulated fund + Surplus for the year', note: 'Subtract if there is a deficit.' }
    ] },
    { group: 'Manufacturing', items: [
      { name: 'Prime cost', f: 'Direct materials + Direct labour + Direct expenses', note: 'Only costs traceable to the product.' },
      { name: 'Cost of production', f: 'Prime cost + Factory overheads ± Change in work in progress', note: 'Closing WIP below opening WIP means add.' },
      { name: 'Cost of sales (manufacturer)', f: 'Opening finished goods + Cost of production − Closing finished goods', note: 'Cost of production takes the place of purchases.' }
    ] },
    { group: 'Incomplete records', items: [
      { name: 'Profit by capital comparison', f: 'Closing capital − Opening capital + Drawings − Capital introduced', note: 'Capital itself is derived as assets − liabilities.' },
      { name: 'Cost of sales from margin', f: 'Revenue × (1 − Gross margin)', note: 'Used when the margin and revenue are known.' },
      { name: 'Revenue from margin', f: 'Cost of sales ÷ (1 − Gross margin)', note: 'Working backwards from cost.' }
    ] },
    { group: 'Financial ratios', items: [
      { name: 'Gross profit margin', f: 'Gross profit ÷ Revenue × 100%', note: 'Trading and pricing.' },
      { name: 'Net profit margin', f: 'Profit for the year ÷ Revenue × 100%', note: 'Overall cost control.' },
      { name: 'Capital employed', f: 'Equity + Non-current liabilities', note: 'The denominator of ROCE.' },
      { name: 'ROCE', f: 'Profit ÷ Capital employed × 100%', note: 'Compare with the opportunity cost of the money.' },
      { name: 'Current ratio', f: 'Current assets ÷ Current liabilities', note: 'A sensible range is about 1.5–2 : 1.' },
      { name: 'Liquid (acid test) ratio', f: '(Current assets − Inventory) ÷ Current liabilities', note: 'About 1 : 1 is comfortable.' },
      { name: 'Inventory turnover', f: 'Cost of sales ÷ Average inventory', note: 'The numerator is cost of sales, not revenue.' },
      { name: 'Average inventory', f: '(Opening + Closing) ÷ 2', note: 'Forgetting to divide by 2 is a common lost mark.' },
      { name: 'Receivables turnover', f: 'Credit sales ÷ Average trade receivables', note: 'Total revenue is an acceptable approximation if credit sales are unknown.' },
      { name: 'Turnover period in days', f: '365 ÷ Turnover rate', note: 'Converts “times” into “days”.' }
    ] },
    { group: 'Bank reconciliation', items: [
      { name: 'Updated cash book balance', f: 'Cash book balance ± Items the bank has recorded but the business has not', note: 'Bank charges, interest, collections, dishonoured cheques.' },
      { name: 'Adjusted bank balance', f: 'Statement balance + Deposits not yet credited − Unpresented cheques', note: 'Must equal the updated cash book balance.' }
    ] }
  ],

  /* ---------- 16 个指令词的写法与失分 ---------- */
  cw: {
    State: { how: 'One short sentence: the definition or the fact. No background, no examples.', fail: 'A long lead-in with the answer buried in the last clause — the examiner cannot find the key word.' },
    Define: { how: 'Use “term = class + difference”: say what kind of thing it is, then what separates it from the rest of that class.', fail: 'A circular definition (“depreciation is the depreciation of an asset”) or a bare synonym.' },
    Identify: { how: 'Name or number only, one per line. No sentences.', fail: 'Writing three or four items when two were asked — no penalty, but wasted time; missing items lose the marks.' },
    Give: { how: 'Like Identify, but usually pointing at data or an example in the case.', fail: 'Inventing an example that is not in the case material.' },
    Calculate: { how: '**Show the workings.** The answer earns one mark, the method earns one or two. Include units and the required decimal places.', fail: 'Answer only, no workings; units left out; percentages and decimals mixed up.' },
    Prepare: { how: '**The format itself is marked.** Heading, item names, subtotals, totals and brackets for negatives are all required.', fail: 'Wrong order (current assets before non-current); totals that do not agree; no heading.' },
    Describe: { how: 'Give features, not reasons. One feature, one mark.', fail: 'Turning a “describe” into an “explain” — reasons appear but the features are incomplete.' },
    Explain: { how: '**“Because … therefore …”** One mark per link: a cause plus a consequence.', fail: 'Repeating the question (“because it increased”) or giving a conclusion with no chain of reasoning.' },
    Analyse: { how: '**Break the item into parts, then show how they relate.** Usually with data: state the movement, then break down why.', fail: 'A list of facts with no account of how the parts affect each other.' },
    Compare: { how: '**Write in pairs**: how A is, how B is, therefore … One point for each side.', fail: 'Only one side described; or differences given when the question also asked for similarities.' },
    Discuss: { how: '**For → against → conclusion.** At least two points each way, and the conclusion must take a side.', fail: 'Benefits only, no drawbacks; or both sides with no conclusion.' },
    Evaluate: { how: '**Judgement + evidence + conditions.** A good evaluation says when the judgement holds.', fail: 'Description without judgement, or a judgement with nothing behind it.' },
    Suggest: { how: '**Specific, actionable, tied to the case.** Each suggestion is stronger with a line on why it would work.', fail: 'Vague advice (“improve management”, “be more efficient”) with no concrete action.' },
    Advise: { how: 'Like Suggest but it must reach a recommendation: **A rather than B, because …, with this risk …**', fail: 'Praising both options and never choosing.' },
    Justify: { how: '**Take a position first, then give two or more pieces of evidence** drawn from the figures in the question.', fail: 'A conclusion with no evidence, or evidence unrelated to the position taken.' },
    Demonstrate: { how: 'Give one **complete small example**, with numbers and a result.', fail: 'Explaining the concept with no example, or an example missing its numbers or its conclusion.' }
  }
};
