/* i18n — 仿真题英文对照 */
window.EN_TRANSLATIONS = window.EN_TRANSLATIONS || {};
Object.assign(window.EN_TRANSLATIONS, {

  /* ---------- Paper 1 ---------- */
  'ex-p1-01': {
    stem: 'A business purchases inventory on credit for $3,000. What is the effect of this transaction on the accounting equation?',
    options: [
      'Assets increase by 3,000, equity increases by 3,000',
      'Assets increase by 3,000, liabilities increase by 3,000',
      'Assets unchanged, liabilities increase by 3,000',
      'Expenses increase by 3,000, liabilities increase by 3,000'
    ],
    explain: 'Purchasing on credit increases inventory (an asset) and at the same time increases trade payables (a liability) by the same amount, so equity is unchanged. This is the classic "asset up, liability up" transaction.'
  },

  'ex-p1-02': {
    stem: 'Which of the following groups of errors **all** fail to cause the trial balance to be out of balance?',
    options: [
      'Error of omission, error of principle, complete reversal of entries',
      'Single-sided entry error, casting error, amount entered on the wrong side',
      'Error of omission, single-sided entry error, casting error',
      'Error of principle, casting error, complete reversal of entries'
    ],
    explain: 'Omission, principle, complete reversal, commission (wrong account of the same class), original entry and compensating errors — all six types either affect both sides equally or affect neither, so the trial balance still balances. Only single-sided entries, casting errors and unequal amounts destroy the balance.'
  },

  'ex-p1-03': {
    stem: 'A business has a debit balance of $4,200 in the bank column of its cash book; the bank statement shows a balance of $5,050. Unpresented cheques total $900 and a bank collection of $150 has not been recorded by the business. What is the amount of the unrecorded deposit?',
    options: ['$200', '$800', '$1,000', '$1,150'],
    explain: 'First update the cash book: 4,200 + 150 = 4,350. Let the unrecorded deposit be x; then 5,050 + x − 900 = 4,350 → 4,150 + x = 4,350, so x = **$200**.'
  },

  'ex-p1-04': {
    stem: 'Equipment costing $24,000 with accumulated depreciation of $15,000 is sold for $8,000. What is the effect of this disposal on the income statement?',
    options: [
      'Reduces profit by $1,000',
      'Increases profit by $1,000',
      'Reduces profit by $7,000',
      'No effect on profit'
    ],
    explain: 'Carrying amount = 24,000 − 15,000 = 9,000. The sale price of 8,000 is 1,000 below the carrying amount, which is a loss on disposal, **reducing profit by $1,000**.'
  },

  'ex-p1-05': {
    stem: 'At the year end receivables are $72,000. The allowance for irrecoverable debts had an opening balance of $2,800 and is to be set at 5% this year. What amount for the allowance for irrecoverable debts should be shown in the income statement?',
    options: ['Expense $800', 'Expense $3,600', 'Income $800', 'Expense $2,800'],
    explain: 'Required allowance at the year end = 72,000 × 5% = 3,600. Since 2,800 already existed at the start of the year, **800** is added this year and shown as an expense.'
  },

  'ex-p1-06': {
    stem: 'A business has sales of $400,000, gross profit of $140,000 and average inventory of $35,000. What is the rate of inventory turnover?',
    options: ['4.0 times', '7.4 times', '11.4 times', '2.6 times'],
    explain: 'Cost of sales = 400,000 − 140,000 = 260,000. Rate of inventory turnover = 260,000 ÷ 35,000 ≈ **7.4 times**. The numerator must be cost of sales; using sales gives 11.4 times (a common wrong option).'
  },

  'ex-p1-07': {
    stem: 'A company made a profit of $96,000 for the year and had retained earnings of $40,000 at the start of the year. During the year it paid an interim dividend of $12,000 and declared a final dividend of $8,000 at the year end. What are the retained earnings at the year end?',
    options: ['$116,000', '$124,000', '$132,000', '$136,000'],
    explain: 'Year-end retained earnings = 40,000 + 96,000 − 12,000 − 8,000 = **$116,000**. A final dividend that has been declared but not yet paid must also be deducted from retained earnings (and shown as a current liability).'
  },

  'ex-p1-08': {
    stem: 'A business shows a machine still in use at its estimated realisable value rather than at cost less depreciation. Which concept does this most directly violate?',
    options: ['Prudence concept', 'Going concern concept', 'Consistency concept', 'Materiality concept'],
    explain: 'Going concern assumes the business will continue to operate, so assets are shown at their value in use (cost less depreciation); realisable value applies only when the business is about to cease trading.'
  },

  'ex-p1-09': {
    stem: 'A business issues a cheque for $2,500 to repay an amount owed to a supplier. What is the effect of this transaction?',
    options: [
      'Assets decrease by 2,500, liabilities decrease by 2,500',
      'Assets decrease by 2,500, equity decreases by 2,500',
      'Assets unchanged, liabilities decrease by 2,500',
      'Liabilities decrease by 2,500, equity increases by 2,500'
    ],
    explain: 'Bank (an asset) decreases by 2,500 and trade payables (a liability) decrease by 2,500; equity is unaffected.'
  },

  'ex-p1-10': {
    stem: 'Which of the following **does** affect the profit for the year but **does not** cause the trial balance to be out of balance?',
    options: [
      'A sale recorded on the debit side only',
      'Equipment purchased recorded as repairs',
      'Sales day book over-added by $500',
      'An amount of $630 posted as $360'
    ],
    explain: 'Recording capital expenditure as revenue expenditure is an error of principle: both the debit and the credit are entered, so the trial balance balances, but expenses are overstated and profit is understated. The other three are single-sided or unequal-amount errors, which destroy the balance.'
  },

  'ex-p1-11': {
    stem: 'Two companies in the same industry are of similar size, yet one reports a noticeably higher profit. Which of the following **most likely** explains the difference rather than a difference in operating ability?',
    options: [
      'One has more customers',
      'The two use different depreciation lives and inventory valuation methods',
      'The staff of one work harder',
      'One spends more on advertising'
    ],
    explain: 'Accounting policies and estimates such as depreciation lives, inventory valuation (FIFO / AVCO) and the allowance for irrecoverable debts directly change the profit figure. Policies must be confirmed as consistent before any comparison is made.'
  },

  'ex-p1-12': {
    stem: 'After a business migrates its accounting system to the cloud, which of the following controls becomes **most critical**?',
    options: [
      'Sequential numbering of paper vouchers',
      'Tiered account access rights and audit logs of activity',
      'Printer consumables inventory',
      'Frequency of cash counts'
    ],
    explain: 'In a cloud environment, data access is no longer restricted by physical location, so tiered access rights, two-factor authentication and complete audit logs become the core controls preventing unauthorised access and allowing responsibility to be traced.'
  },

  /* ---------- Paper 2 ---------- */
  'ex-p2-01': {
    stem: 'Reported profit was $54,000. The following were then discovered: ① equipment purchased for $16,000 was wrongly recorded as repairs; ② closing inventory was overstated by $2,400; ③ a sale of $1,600 was completely omitted. If depreciation on the equipment for the year should be $3,200, what is the corrected profit?',
    explain: '① Expenses were overstated by 16,000 → add back 16,000, but once the equipment is capitalised depreciation of 3,200 must be charged → net addition 12,800; ② inventory overstated → profit overstated by 2,400 → deduct 2,400; ③ income omitted → add 1,600. Corrected = 54,000 + 12,800 − 2,400 + 1,600 = **$66,000**.'
  },

  'ex-p2-02': {
    stem: 'A business paid $9,600 for electricity and water during the year. At the start of the year $700 was accrued and $400 was prepaid; at the year end $1,100 was accrued and $300 was prepaid. Calculate the electricity and water expense for the year and the related year-end balances.',
    explain: 'Expense for the year = paid 9,600 + accrued at the year end 1,100 − accrued at the start of the year 700 + prepaid at the start of the year 400 − prepaid at the year end 300 = **$10,100**.'
  },

  'ex-p2-03': {
    stem: 'Net profit is $90,000. A has capital of $80,000 and B has capital of $40,000; interest on capital is 6%; B is entitled to a salary of $15,000; the remaining profit is shared 2:1. How much does A receive in total?',
    explain: 'Interest: A 4,800, B 2,400. Salary to B 15,000. Remainder = 90,000 − 4,800 − 2,400 − 15,000 = 67,800. A receives 2/3 = 45,200, plus A\'s own interest of 4,800 = **$50,000**.'
  },

  'ex-p2-04': {
    stem: 'Opening inventory $24,000; purchases $186,000; purchase returns $6,000; carriage inwards $5,000; closing inventory $27,000; sales $320,000. Complete the following calculations.',
    explain: 'Net purchases = 186,000 − 6,000 = 180,000. Cost of sales = 24,000 + 180,000 + 5,000 − 27,000 = 182,000. Gross profit = 320,000 − 182,000 = 138,000. Gross profit margin = 138,000 ÷ 320,000 ≈ **43.13%**.'
  },

  'ex-p2-05': {
    stem: 'A business issues a cheque for $2,400 to settle an amount owed to a supplier and receives a 2% cash discount. Prepare the journal entries.',
    explain: 'Discount = 2,400 × 2% = 48, so the amount actually paid is 2,352. One debit and two credits, with debits equal to credits. Discount received is income and increases profit.'
  },

  'ex-p2-06': {
    stem: 'A shop does not keep complete records. At the start of the year assets were $96,000 and liabilities $38,000; at the year end assets were $142,000 and liabilities $52,000; drawings during the year were $16,000 and there was no additional capital introduced. What was the profit for the year?',
    explain: 'Opening capital = 96,000 − 38,000 = 58,000; closing capital = 142,000 − 52,000 = 90,000. Profit = 90,000 − 58,000 + 16,000 = **$48,000**.'
  },

  'ex-p2-07': {
    stem: 'Three-column cash book, bank column: opening debit balance $6,800; $24,500 received from a customer with a discount of $500 allowed; $19,200 paid to a supplier with a discount of $300 received. What is the closing balance of the bank column?',
    explain: 'The bank column records only actual receipts and payments: 6,800 + 24,500 − 19,200 = **$12,100** (debit). The two discounts go to discount allowed and discount received respectively and do not enter the bank column.'
  },

  'ex-p2-08': {
    stem: 'Reported profit was $48,000. The following were then discovered: ① a purchase of $3,600 was completely omitted; ② closing inventory was understated by $1,800; ③ income of $900 was recorded twice. What is the corrected profit?',
    explain: '① The omitted purchase understates expenses by 3,600 and overstates profit → deduct 3,600; ② understating closing inventory overstates cost of sales and understates profit → add 1,800; ③ recording income twice overstates profit → deduct 900. Corrected = 48,000 − 3,600 + 1,800 − 900 = **$45,300**.'
  },

  'ex-p2-09': {
    stem: 'A company has 50,000 ordinary shares (nominal value $1) and 10,000 preference shares (nominal value $1, dividend rate 8%). This year, after paying the preference dividend, it paid $0.12 per ordinary share. What was the total dividend for the year?',
    explain: 'Preference dividend = 10,000 × $1 × 8% = 800. Ordinary dividend = 50,000 × 0.12 = 6,000. Total **$6,800**. Preference shares earn a rate on nominal value; ordinary shares are paid per share.'
  },

  'ex-p2-10': {
    stem: 'Sales $480,000 (of which $360,000 on credit); cost of sales $288,000; average inventory $32,000; average trade receivables $45,000; average trade payables $36,000. Calculate the following measures (turnover rates to two decimal places, days to whole numbers).',
    explain: 'Inventory turnover = 288,000 ÷ 32,000 = 9 times. Receivables days = 360,000 ÷ 45,000 = 8 times, 365 ÷ 8 ≈ 46 days. Payables days = 288,000 ÷ 36,000 = 8 times, 365 ÷ 8 ≈ 46 days.'
  },

  'ex-p2-11': {
    stem: 'Rent paid during the year was $21,600, covering the 12 months of this year and the 3 months of next year; rent of $1,500 prepaid at the start of the year related to this year. What is the rent expense for this year?',
    explain: 'The 21,600 paid this year covers 15 months (12 this year + 3 next year), so each month = 21,600 ÷ 15 = 1,440; the 12 months belonging to this year = 17,280. The 1,500 prepaid at the start of the year also relates to this year and must be included. Expense for this year = 17,280 + 1,500 = **$18,780** (prepaid at the year end = 3 × 1,440 = 4,320).'
  },

  'ex-p2-12': {
    stem: 'A partner had a credit balance of $8,000 on the current account at the start of the year. During the year the partner was allocated profit of $22,000, interest on capital of $3,000 and a salary of $9,000; drawings were $18,000. What is the balance on the current account at the year end? (a credit balance is positive)',
    explain: 'Credits: profit 22,000 + interest 3,000 + salary 9,000 = 34,000; debit: drawings 18,000. Year end = 8,000 + 34,000 − 18,000 = **$24,000** (credit).'
  }

});
