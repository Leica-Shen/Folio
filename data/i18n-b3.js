/* i18n batch 3 — Ch10-14 */
window.EN_TRANSLATIONS = window.EN_TRANSLATIONS || {};
Object.assign(window.EN_TRANSLATIONS, {

  /* ---------------- Ch 10 · Capital and revenue expenditure ---------------- */

  'q10-1': {
    stem: 'Which of the following is capital expenditure?',
    options: [
      'The monthly rent paid for the shop',
      'Replacing the engine of a van so that its carrying capacity rises by 50%',
      'Paying overtime wages to employees',
      'Buying printer paper for office use'
    ],
    explain: 'Replacing the engine raises carrying capacity and extends the useful life or earning capacity of the asset, so it is capital expenditure. The other three are day-to-day running costs (revenue expenditure).'
  },

  'q10-2': {
    stem: 'The cost of routine servicing of the business’s own van should be treated as capital expenditure and added to the cost of the van.',
    explain: 'False. Routine servicing only keeps the asset running; it does not increase capacity or extend its useful life. It is revenue expenditure and is charged to the income statement in the year.'
  },

  'q10-3': {
    stem: 'A business wrongly records $18,000 spent on buying a machine as ‘repairs’. Explain the effect of this on profit for the year and on the statement of financial position.',
    explain: 'Answer in two parts — the effect on the income statement and the effect on the statement of financial position — and add that the position reverses in later years.',
    model: 'Buying the machine is **capital expenditure**: it should be recorded as an asset and depreciated over its useful life. Recording it as repairs means: (1) expenses for the year are overstated by $18,000, so **profit is understated** by $18,000; (2) non-current assets are **understated** by $18,000, so total assets are understated; (3) equity is understated because profit is lower. Allowing for depreciation, the understatement of profit would be $18,000 less the depreciation due for the year.',
    keywords: ['expenses', 'overstated', 'understated', 'profit', 'assets', 'capital']
  },

  'q10-4': {
    stem: 'Which of the following is **revenue expenditure**?',
    options: [
      'Adding an extra floor to the factory',
      'Buying a delivery van',
      'Replacing the tyres and engine oil on the van',
      'Paying installation costs for new equipment'
    ],
    explain: 'Replacing tyres and engine oil only keeps the asset running; it does not raise capacity or extend useful life, so it is revenue expenditure. The other three all add to the value of an asset.'
  },

  'q10-5': {
    stem: 'A business wrongly records $12,000 of capital expenditure as an expense. Reported profit was $45,000 and depreciation of $2,000 on that asset is due for the year. What is the corrected profit?',
    explain: 'Expenses were overstated by 12,000, so add that back; but once the asset is restored, depreciation of 2,000 must be charged, so deduct it. Corrected profit = 45,000 + 12,000 − 2,000 = **$55,000**. Forgetting the depreciation is the most common wrong answer.'
  },

  'q10-6': {
    stem: 'Cash received from selling old equipment is revenue income and should be included in the income statement.',
    explain: 'False. Selling a non-current asset is **capital income** and does not go in the income statement. Only the profit or loss on disposal (proceeds − net book value) is reported there.'
  },

  /* ---------------- Ch 11 · Depreciation ---------------- */

  'q11-1': {
    stem: 'Which statement about depreciation is correct?',
    options: [
      'It builds up cash so that the asset can be replaced in the future',
      'It spreads the cost of the asset over its useful life',
      'It records the fall in the market value of the asset',
      'It is only provided when the asset is sold'
    ],
    explain: 'Depreciation is essentially **cost allocation** (the matching concept). It is not saving cash, not a valuation, and not something done only on disposal.'
  },

  'q11-2': {
    stem: 'Equipment costs $30,000, has an expected life of 5 years and a residual value of $3,000. Using the straight-line method, what is the annual depreciation charge?',
    explain: 'Straight-line = (cost − residual value) ÷ useful life = (30,000 − 3,000) ÷ 5 = **$5,400**.'
  },

  'q11-3': {
    stem: 'Equipment costs $30,000 and is depreciated at 40% a year on the reducing-balance method. What is the depreciation charge for year 2?',
    explain: 'Year 1 depreciation = 30,000 × 40% = 12,000, leaving a net book value of 18,000. Year 2 depreciation = **18,000 × 40% = $7,200**. The base is the net book value, not the original cost.'
  },

  'q11-4': {
    stem: 'Equipment that cost $50,000 and has accumulated depreciation of $38,000 is sold for $15,000. What is the profit or loss on disposal? (Enter a profit as a positive number and a loss as a negative number.)',
    explain: 'Net book value = 50,000 − 38,000 = 12,000. Profit or loss on disposal = proceeds 15,000 − 12,000 = **+$3,000 (profit on disposal)**.'
  },

  'q11-5': {
    stem: 'What is the normal balance of the accumulated depreciation account?',
    options: [
      'Debit',
      'Credit',
      'It may be a debit or a credit',
      'It has no balance'
    ],
    explain: 'Accumulated depreciation is a **contra account** to the asset. Its balance is a **credit**, grows year by year, and is deducted from the cost of the asset in the statement of financial position.'
  },

  'q11-6': {
    stem: 'A machine costs $40,000 and is depreciated at 25% a year on the reducing-balance method. What is the depreciation charge for year 3?',
    explain: 'Year 1: 10,000 (net book value 30,000); year 2: 7,500 (net book value 22,500); year 3: 22,500 × 25% = **$5,625**. The base is always the previous year’s net book value.'
  },

  'q11-7': {
    stem: 'At the year end, depreciation of $4,000 on equipment is to be provided. Prepare the journal entry.',
    explain: 'Debit the expense and credit accumulated depreciation. Do not credit the equipment account itself — the original cost must stay in the books so that any profit or loss on disposal can be calculated later.'
  },

  'q11-8': {
    stem: 'Equipment costing $24,000 with accumulated depreciation of $17,000 is sold for $5,000. What is the profit or loss on disposal? (Profit positive, loss negative.)',
    explain: 'Net book value = 24,000 − 17,000 = 7,000. Profit or loss on disposal = 5,000 − 7,000 = **−$2,000 (a loss)**.'
  },

  /* ---------------- Ch 12 · Accruals and prepayments ---------------- */

  'q12-1': {
    stem: 'How should income received in advance be classified in the statement of financial position?',
    options: [
      'Current asset',
      'Current liability',
      'Non-current asset',
      'Equity'
    ],
    explain: 'Income received in advance means cash has been received before the service is provided, so the business owes either the service or a refund — it is a **current liability**. By contrast, a prepaid expense is a current asset.'
  },

  'q12-2': {
    stem: 'Utilities paid during the year were $7,000, and a further $800 relates to this year but is still unpaid at the year end. What utilities expense should be shown in the income statement for the year?',
    explain: 'Under the **accruals basis**, the expense for the year = paid 7,000 + accrued 800 = **$7,800**. The unpaid $800 is shown as a current liability in the statement of financial position.'
  },

  'q12-3': {
    stem: 'At the year end, utilities of $800 have been incurred but not yet paid. Prepare the adjusting journal entry.',
    explain: 'An increase in an expense is a debit; at the same time a liability arises (money owed), so accrued expenses are credited. When payment is actually made, that liability is cleared.'
  },

  'q12-4': {
    stem: 'Insurance: $1,200 was prepaid at the start of the year (paid last year but relating to this year); a further $3,600 was paid during the year (covering 9 months of this year and 3 months of next year). Calculate the insurance expense for this year and the prepayment at the year end.',
    explain: 'The 3,600 paid this year covers 12 months, so 300 per month; 9 months of this year = 2,700 and 3 months of next year = 900. The 1,200 prepaid at the start relates entirely to this year, so the expense = 1,200 + 2,700 = **$3,900** and the prepayment at the year end is **$900**.'
  },

  'q12-5': {
    stem: 'How should a prepaid expense be classified in the statement of financial position?',
    options: [
      'Current asset',
      'Current liability',
      'Non-current asset',
      'Owner’s equity'
    ],
    explain: 'A prepaid expense is the part already paid for which the benefit is still to come; the business owns a future economic benefit, so it is a **current asset**. By contrast, income received in advance is a current liability.'
  },

  'q12-6': {
    stem: 'A business receives rent of $30,000, of which $7,500 relates to next year. How much rent income should be recognised in this year’s income statement?',
    explain: '30,000 − 7,500 = **$22,500**. The unearned 7,500 is **income received in advance**, shown as a current liability in the statement of financial position.'
  },

  'q12-7': {
    stem: 'Accrued income is a liability because the business has not yet received the money.',
    explain: 'False. Accrued income is money already earned but not yet received; the business has a right to receive it, so it is an **asset**. Whether the cash has arrived is irrelevant — what matters is that the right has arisen.'
  },

  /* ---------------- Ch 13 · Irrecoverable debts ---------------- */

  'q13-1': {
    stem: 'What is the main difference between an irrecoverable debt and an allowance for irrecoverable debts?',
    options: [
      'An irrecoverable debt is an estimate; an allowance is certain',
      'An irrecoverable debt is known to be uncollectable and is written off; an allowance is an estimate based on a percentage',
      'They are exactly the same thing',
      'An irrecoverable debt affects only the statement of financial position'
    ],
    explain: 'An irrecoverable debt is an amount **known** to be uncollectable and is written off directly. An allowance is an **estimate**, based on past experience, of the proportion that may not be collected; it is a deduction from trade receivables.'
  },

  'q13-2': {
    stem: 'Trade receivables at the year end are $60,000. The allowance for irrecoverable debts had an opening balance of $2,000, and an allowance of 4% of the receivables balance is required at the year end. What amount is charged to the income statement for the year?',
    explain: 'Required allowance = 60,000 × 4% = 2,400. Since 2,000 already exists, only **2,400 − 2,000 = $400** is charged this year. The income statement shows only the **movement**, not the full 2,400.'
  },

  'q13-3': {
    stem: 'A customer is declared bankrupt and the $1,200 owed cannot be collected, so it is written off. Prepare the journal entry.',
    explain: 'An irrecoverable debt is an expense, so it is debited; trade receivables are an asset, so they are credited. Be careful not to touch the allowance account.'
  },

  'q13-4': {
    stem: 'An irrecoverable debt written off in an earlier year and recovered this year increases this year’s profit.',
    explain: 'True. The recovery is credited to a ‘bad debts recovered’ account, which is income (or a reduction of irrecoverable debts expense), so it increases this year’s profit — even though the money really relates to earlier years.'
  },

  'q13-5': {
    stem: 'When an allowance for irrecoverable debts is increased at the year end, the entry should be to:',
    options: [
      'Debit the allowance; credit trade receivables',
      'Debit irrecoverable debts expense; credit the allowance',
      'Debit trade receivables; credit irrecoverable debts expense',
      'Adjust the statement of financial position only, leaving the income statement unaffected'
    ],
    explain: 'An increase in the allowance is an expense: debit irrecoverable debts expense and credit the allowance. The allowance is a deduction from receivables; it does not write off the trade receivables account itself.'
  },

  'q13-6': {
    stem: 'The allowance for irrecoverable debts was $3,000 at the start of the year; trade receivables at the year end are $50,000 and an allowance of 2% is required. What amount goes to the income statement for the year? (An increase is positive, a decrease negative.)',
    explain: 'Required allowance = 50,000 × 2% = 1,000. With 3,000 at the start, the allowance must be **reduced** by 2,000. A decrease in the allowance reduces the expense (in effect it is income), so the figure is **−$2,000**.'
  },

  'q13-7': {
    stem: 'At the year end an allowance for irrecoverable debts is created for the first time at 5% of trade receivables of $40,000. Prepare the journal entry.',
    explain: '40,000 × 5% = $2,000. On first creation the charge equals the full amount; in later years only the movement is adjusted.'
  },

  'q13-8': {
    stem: 'When an allowance for irrecoverable debts is created, trade receivables should be credited directly to reduce their carrying amount.',
    explain: 'False. Creating an allowance credits the separate allowance account, which is a deduction from trade receivables and is shown separately in the statements. Writing a bad debt off directly against trade receivables is what **writing off** an irrecoverable debt does.'
  },

  /* ---------------- Ch 14 · Cost of sales and inventory ---------------- */

  'q14-1': {
    stem: 'Cost of sales is calculated as:',
    options: [
      'Sales − gross profit',
      'Opening inventory + purchases − closing inventory',
      'Opening inventory + net purchases + carriage inwards − closing inventory',
      'Purchases + carriage outwards − closing inventory'
    ],
    explain: 'Cost of sales = opening inventory + net purchases + carriage **inwards** − closing inventory. Carriage outwards is an expense and is not part of cost of sales.'
  },

  'q14-2': {
    stem: 'Opening inventory $15,000; purchases $253,000; purchases returns $3,000; carriage inwards $2,000; closing inventory $15,000. What is the cost of sales?',
    explain: 'Net purchases = 253,000 − 3,000 = 250,000. Cost of sales = 15,000 + 250,000 + 2,000 − 15,000 = **$252,000**.'
  },

  'q14-3': {
    stem: 'Inventory costing $10,000 has an estimated selling price of $7,500, and a further $800 will have to be spent before it is sold. Applying the lower of cost and net realisable value, at what amount should it be valued?',
    options: ['$10,000', '$7,500', '$6,700', '$9,200'],
    explain: 'NRV = selling price 7,500 − selling costs 800 = **$6,700**. The lower of cost 10,000 and NRV 6,700 is $6,700.'
  },

  'q14-4': {
    stem: 'Nord’s inventory records show 100 bags in stock at $10 each at the start of the year; a further 200 bags were bought during the year at $12 each. 250 bags were sold during the year. Using FIFO, calculate the value of closing inventory and the cost of sales for the year.',
    explain: 'Goods available = 300 bags; 250 are sold, so 50 remain. FIFO assumes the goods bought first are sold first: cost of sales = 100 × $10 + 150 × $12 = 1,000 + 1,800 = **$2,800**; closing inventory = 50 × $12 = **$600**. Check: 2,800 + 600 = 3,400 = total cost (100 × 10 + 200 × 12).'
  },

  'q14-5': {
    stem: 'Which statement about the weighted average cost (AVCO) method is correct?',
    options: [
      'A new average unit cost is calculated after each sale',
      'A new average unit cost is calculated after each purchase',
      'Closing inventory is valued at the most recent purchase price',
      'It always gives the same result as FIFO'
    ],
    explain: 'AVCO recalculates the average unit cost **after each purchase**, then uses that cost to value both sales and closing inventory. It smooths out price changes compared with FIFO, but the calculations are more laborious.'
  },

  'q14-6': {
    stem: 'Sales are $180,000 and the gross profit margin is 30%. What is the cost of sales?',
    explain: 'Gross profit = 180,000 × 30% = 54,000; cost of sales = 180,000 − 54,000 = **$126,000** (that is, sales × 70%).'
  },

  'q14-7': {
    stem: 'Complete the cost of sales calculation: opening inventory $18,000; purchases $96,000; purchases returns $4,000; carriage inwards $3,000; closing inventory $21,000.',
    explain: 'Net purchases = 96,000 − 4,000 = 92,000. Cost of sales = 18,000 + 92,000 + 3,000 − 21,000 = **$92,000**.'
  },

  'q14-8': {
    stem: 'If closing inventory is overstated, profit for the year will be understated.',
    explain: 'False. Overstating closing inventory **understates** cost of sales, so gross profit and profit are **overstated**. Assets are overstated too, and the effect reverses next year.'
  }

});
