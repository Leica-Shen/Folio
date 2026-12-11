/* ============================================================
   lessons-en-c.js — 讲义英文版（第 3 批：Ch16–Ch27）
   ------------------------------------------------------------
   与 data/lessons-c.js（Ch10–16）、lessons-d.js（Ch17–27）逐块对应：
   块数与顺序一致，渲染时按索引配对（assets/app.js bi()）。
   字段名与中文原件相同：prose / callout / table / worked / terms / checkpoint。
   terms 块不带 ids，避免中文模式下重复渲染术语条；checkpoint 带英文 q/a，
   使英文模式下这一块不会空着。
   ============================================================ */
window.LESSONS_EN = window.LESSONS_EN || {};

/* ==================== 第 16 章 ==================== */
window.LESSONS_EN[16] = {
  lead: 'Two people in business together: who puts in what, how the profit is split, and what happens when one takes more than their share. The heart of this chapter is not book-keeping — it is writing things down clearly.',
  summary: [
    'A partnership has one extra account: the appropriation account.',
    'Order: net profit → interest on capital → partners’ salaries → balance in the profit-sharing ratio.',
    'Interest on capital and partners’ salaries are appropriations of profit, not business expenses.',
    'Under fixed capital, every movement goes through the current account.'
  ],
  blocks: [
    { t: 'prose', title: 'What a partnership adds',
      body: 'Compared with a sole trader, a partnership adds exactly one thing: an **appropriation account**.\n\nProfit is no longer “the owner’s”; it has to be shared among several partners in the agreed way. Before it is shared, two things are usually done first: interest is charged on capital, and a salary is paid to the partners who work in the business.' },
    { t: 'table', title: 'The four steps of appropriation',
      head: ['Step', 'What happens'],
      align: ['l', 'l'],
      rows: [
        ['①', 'Net profit (from the income statement)'],
        ['②', 'Less: interest on capital (each partner’s capital × the agreed rate)'],
        ['③', 'Less: partners’ salaries (per the agreement)'],
        ['④', 'Balance shared in the profit-sharing ratio (e.g. 6:4)']
      ] },
    { t: 'callout', variant: 'analogy', title: 'Why interest and salary come first',
      body: 'Suppose A puts in 1,000,000 but does no work, while B puts in 100,000 and runs the shop every day. Split the profit 50:50 and B will feel cheated.\n\nSo the agreement usually says: first interest on capital (compensating whoever put more money in), then a salary for the work done, and only the remainder is shared in the ratio.\n\n**This is not calculating profit — it is sharing it.**' },
    { t: 'worked', title: 'Example 1: a full appropriation',
      body: 'Nord takes in a partner. A has capital of 100,000, B has 50,000. Agreement: interest on capital 5%, B receives a salary of 12,000 a year, and the remaining profit is shared 6:4. Net profit for the year is 60,000.\n\nHow much does each partner receive?',
      steps: [
        'Interest on capital: A = 100,000 × 5% = **5,000**; B = 50,000 × 5% = **2,500**.',
        'B’s salary **12,000**.',
        'Balance available = 60,000 − 5,000 − 2,500 − 12,000 = **40,500**.',
        'Shared 6:4: A = 40,500 × 60% = **24,300**; B = 40,500 × 40% = **16,200**.',
        'Totals: A receives 5,000 + 24,300 = **29,300**; B receives 2,500 + 12,000 + 16,200 = **30,700**.'
      ],
      answer: 'Check: 29,300 + 30,700 = 60,000, exactly the net profit. Appropriation does not recalculate profit; the total must be conserved.' },
    { t: 'prose', title: 'Capital accounts and current accounts',
      body: 'A partnership usually keeps its records in one of two ways:\n\n**Method one (fixed capital)**: the capital account holds only the original investment and is left alone; profit shares, salaries, interest and drawings all go through the **current account**.\n\n**Method two (fluctuating capital)**: there is no current account; everything goes into the capital account, whose balance changes every year.\n\nThe first is the one examined. How to tell: does the capital balance given in the question change from year to year?' },
    { t: 'callout', variant: 'pitfall', title: 'Two easy slips',
      body: '① Treating interest on capital and partners’ salaries as business expenses in the income statement — wrong: they are **appropriations of profit**, coming after the income statement.\n② A **debit** balance on a current account means that partner has drawn more than they are owed — it is shown as a receivable in the statement of financial position, not deducted from equity.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'Net profit 48,000; A’s capital 80,000, B’s 40,000, interest on capital 5%; A’s salary 10,000; the remainder shared 3:2. How much does B receive in total?',
      a: 'Interest: A 4,000, B 2,000; salary A 10,000. Balance = 48,000 − 4,000 − 2,000 − 10,000 = 32,000. B takes 2/5 = 12,800. B’s total = 2,000 + 12,800 = **14,800**.' }
  ]
};

/* ==================== 第 17 章 ==================== */
window.LESSONS_EN[17] = {
  lead: 'A company is not “the owner’s business” but a separate legal person. That one sentence changes the whole shape of the statements.',
  summary: [
    'A company is a separate legal entity; shareholders have limited liability.',
    'Equity = share capital + share premium + retained earnings; there is no “capital” line.',
    'Dividends are an appropriation and stay out of the income statement; debenture interest is an expense and goes in.',
    'Preference dividends are calculated on nominal value.'
  ],
  blocks: [
    { t: 'prose', title: 'Three key differences',
      body: '**① It is a separate legal entity.** A company can sign contracts, owe money and be sued in its own name.\n\n**② Shareholders have limited liability.** If the company fails, shareholders lose at most what they invested; their private house is untouched.\n\n**③ The equity structure is completely different.** A sole trader’s equity is simply “capital”; a company splits it into **share capital + retained earnings + reserves**.' },
    { t: 'table', title: 'Sole trader vs company: how equity is presented',
      head: ['Sole trader', 'Limited company'],
      align: ['l', 'l'],
      rows: [
        ['Opening capital', 'Share capital issued'],
        ['Add: profit for the year', 'Share premium'],
        ['Less: drawings', 'Retained earnings'],
        ['= Closing capital', '= Total equity']
      ] },
    { t: 'prose', title: 'A dividend is not an expense',
      body: 'The most important sentence in this chapter: **a dividend is an appropriation of profit, not a cost.**\n\nSo it:\n\n- does **not** appear in the income statement;\n- is deducted straight from **retained earnings**;\n- contrasts sharply with debenture interest.\n\n**Interest on debentures** must be paid whether the company makes a profit or a loss. It is an **expense**, and goes into finance costs in the income statement.' },
    { t: 'callout', variant: 'pitfall', title: 'This comparison is always examined',
      body: '| | Debenture interest | Dividend |\n|---|---|---|\n| Nature | expense | appropriation of profit |\n| In the income statement? | yes | no |\n| Payable even in a loss? | yes | no — the board decides |\n\nGet this wrong and the profit for the whole question is wrong.' },
    { t: 'worked', title: 'Example 1: rolling retained earnings',
      body: 'Nord is incorporated as a limited company. Retained earnings at the start of the year 40,000, profit for the year 30,000, an interim dividend of 8,000 was paid during the year, and a final dividend of 5,000 was declared at the year end.\n\nFind the closing retained earnings and the total dividend for the year.',
      steps: [
        'Total dividend for the year = interim 8,000 + final 5,000 = **13,000**.',
        'Closing retained earnings = 40,000 + 30,000 − 13,000 = **57,000**.',
        'If the final dividend has not yet been paid, it is also shown as a **current liability** (dividend payable) in the statement of financial position.',
        'Note: however the dividend is treated, it does **not** affect the profit for the year of 30,000.'
      ],
      answer: 'One line: **work out the profit first, then decide how to share it.** Appropriation never goes back and rewrites the profit.' },
    { t: 'prose', title: 'Two kinds of shares',
      body: '**Ordinary shares**: voting rights, dividends ranked after preference shares, but the greater upside.\n\n**Preference shares**: a fixed percentage of **nominal value** as dividend, usually no vote, lower risk and lower reward.\n\nWhen calculating a preference dividend use the **nominal value**, not the market price.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'Profit for the year 90,000, retained earnings brought forward 25,000, dividends paid 18,000. What are the closing retained earnings, and how do dividends appear in the income statement?',
      a: 'Closing retained earnings = 25,000 + 90,000 − 18,000 = **97,000**. Dividends **do not appear in the income statement** — they are an appropriation of profit, deducted directly from retained earnings.' }
  ]
};

/* ==================== 第 18 章 ==================== */
window.LESSONS_EN[18] = {
  lead: 'A club does not set out to make a profit, so it calls the result a “surplus” rather than a profit, and its capital an “accumulated fund”. Different names, same logic.',
  summary: [
    'Clubs use surplus/deficit for profit/loss and an accumulated fund for capital.',
    'The receipts and payments account is cash based; the income and expenditure account is accruals based.',
    'Subscriptions are adjusted: arrears add the closing and deduct the opening; amounts in advance add the opening and deduct the closing.',
    'Closing accumulated fund = opening + surplus for the year.'
  ],
  blocks: [
    { t: 'prose', title: 'Three statements, do not mix them up',
      body: 'A club has three statements whose names look alike but whose jobs are completely different:\n\n**① Receipts and payments account** — records only money in and money out, on a **cash basis**.\n**② Income and expenditure account** — accruals based, and gives the surplus; the equivalent of an income statement.\n**③ Statement of financial position** — with an accumulated fund in place of capital.' },
    { t: 'table', title: 'A glossary of substitutions',
      head: ['Business', 'Club / society'],
      align: ['l', 'l'],
      rows: [
        ['profit', 'surplus'],
        ['loss', 'deficit'],
        ['capital', 'accumulated fund'],
        ['income statement', 'income and expenditure account'],
        ['shareholders / owner', 'members']
      ] },
    { t: 'prose', title: 'Subscriptions: the club’s hardest question',
      body: 'Subscriptions must be calculated on an accruals basis, with adjustments in three directions:\n\n- **owed last year, received this year** → belongs to last year; **not** income this year, although the cash came in;\n- **due this year, not yet received** → **is** income this year, and creates a receivable;\n- **received this year, belongs to next year** → **not** income this year; it is income in advance, a liability.\n\nFormula: **income for the year = subscriptions due for the year ± adjustments for amounts in advance and in arrears**.' },
    { t: 'worked', title: 'Example 1: calculating subscription income',
      body: 'A club received subscriptions of 18,000 in cash during the year. At the start of the year 1,500 was in arrears and 800 had been received in advance; at the end of the year 2,200 was in arrears and 1,100 had been received in advance.\n\nWhat subscription income should be recognised for the year?',
      steps: [
        'Start from the cash received: **18,000**.',
        'Add: 2,200 in arrears at the year end (earned this year, not yet received).',
        'Less: 1,500 in arrears at the start (earned last year, received this year — not this year’s income).',
        'Add: 800 received in advance last year (received last year, earned this year).',
        'Less: 1,100 received in advance at the year end (received this year, earned next year).',
        'Income = 18,000 + 2,200 − 1,500 + 800 − 1,100 = **18,400**.'
      ],
      answer: 'Mnemonic: **“arrears — add the closing, deduct the opening; in advance — add the opening, deduct the closing.”** Do not reverse the four directions.' },
    { t: 'callout', variant: 'pitfall', title: 'Two frequent errors',
      body: '① Confusing the receipts and payments account with the income and expenditure account — the first is a cash record, the second is the accruals-based surplus statement.\n② Forgetting that the accumulated fund moves with the surplus: closing accumulated fund = opening + surplus for the year (less a deficit).' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'A club received subscriptions of 12,000. Opening subscriptions in advance 600, closing 900; opening arrears 400, closing 700. What subscription income should be recognised?',
      a: '12,000 + 700 − 400 + 600 − 900 = **12,000**. Exactly the cash received — but the make-up is completely different: the four adjustments happen to cancel out.' }
  ]
};

/* ==================== 第 19 章 ==================== */
window.LESSONS_EN[19] = {
  lead: 'A trading business buys and sells. A manufacturer has to grow a product out of raw materials. The extra stretch is what the manufacturing account measures.',
  summary: [
    'Prime cost = direct materials + direct labour + direct expenses.',
    'Cost of production = prime cost + overheads ± the change in work in progress.',
    'Cost of production replaces purchases and goes into the trading account.',
    'Work in progress lower at the end than at the start → add; higher → deduct.'
  ],
  blocks: [
    { t: 'prose', title: 'How cost fattens up, layer by layer',
      body: '**Direct materials + direct labour + direct expenses = prime cost.**\n\nThese are the costs that can be traced straight to one unit of product.\n\n**Prime cost + overheads (indirect costs) ± the change in work in progress = cost of production.**\n\nOverheads include factory rent, the works supervisor’s salary and machine depreciation — costs that cannot be traced to one unit and can only be spread across the whole output.' },
    { t: 'table', title: 'Direct vs indirect',
      head: ['Direct costs', 'Indirect costs (overheads)'],
      align: ['l', 'l'],
      rows: [
        ['Raw materials used in production', 'Factory rent'],
        ['Wages of production-line workers', 'Works supervisor’s salary'],
        ['Royalties paid per unit', 'Machine depreciation, factory power'],
        ['—', 'Factory insurance']
      ] },
    { t: 'worked', title: 'Example 1: preparing a manufacturing account',
      body: 'Nord starts roasting its own beans. Direct materials 80,000, direct labour 40,000, direct expenses (royalty) 5,000, overheads 30,000. Work in progress: opening 6,000, closing 4,000.\n\nFind the prime cost and the cost of production for the period.',
      steps: [
        'Prime cost = 80,000 + 40,000 + 5,000 = **125,000**.',
        'Add overheads 30,000 → 155,000.',
        'Work in progress **fell** by 2,000 (6,000 → 4,000), so 2,000 more was completed than was put in: **add** it.',
        'Cost of production = 155,000 + 2,000 = **157,000**.'
      ],
      answer: 'The work-in-progress direction is the easiest thing to reverse: **closing < opening → a decrease → add; closing > opening → an increase → deduct.** Ask “how much was completed” and it follows.' },
    { t: 'callout', variant: 'tip', title: 'Where the cost of production ends up',
      body: 'The cost of production from the manufacturing account **replaces purchases** in the trading account:\n\ntrading account = sales − (opening finished goods + cost of production − closing finished goods)\n\nSo a manufacturer’s cost of sales contains the **cost of production**, not purchases. That is the dividing line between it and a trading business.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'Direct materials 60,000, direct labour 25,000, overheads 18,000, work in progress opening 3,000, closing 7,000. What is the cost of production?',
      a: 'Prime cost = 60,000 + 25,000 = 85,000. Work in progress rose by 4,000, so less was completed than was put in: **deduct**. Cost of production = 85,000 + 18,000 − 4,000 = **99,000**.' }
  ]
};

/* ==================== 第 20 章 ==================== */
window.LESSONS_EN[20] = {
  lead: 'Many small owners keep no double entry at all — just a drawer and a notebook. But the bank wants a profit and the tax office wants tax, so the accountant has to reconstruct the truth from what is left.',
  summary: [
    'Difference method: profit = closing capital − opening capital + drawings − capital introduced.',
    'The margin method works back from a known percentage to cost of sales or to sales.',
    'The margin denominator is sales; the mark-up denominator is cost.',
    'A mark-up of 25% is a margin of 20%.'
  ],
  blocks: [
    { t: 'prose', title: 'Two routes, take one',
      body: '**Route one: the statement of affairs (difference method).** Ignore the cash book and watch how net worth moved:\n\nprofit = closing capital − opening capital + drawings − capital introduced\n\nThe logic: your wealth grew by a certain amount; take away what you put in yourself, and what is left is what you earned.\n\n**Route two: the margin method.** Use a known gross margin to work back to cost of sales or to sales. Suits a business with a steady margin structure (restaurants, retail).' },
    { t: 'worked', title: 'Example 1: the difference method',
      body: 'Nord has no complete records. Assets at the start 70,000, liabilities 20,000; assets at the end 150,000, liabilities 70,000. Drawings during the year 12,000, no capital introduced.\n\nFind the profit for the year.',
      steps: [
        'Opening capital = 70,000 − 20,000 = **50,000**.',
        'Closing capital = 150,000 − 70,000 = **80,000**.',
        'Profit = 80,000 − 50,000 + 12,000 = **42,000**.',
        'Compare with the income statement in Chapter 15 — identical.'
      ],
      answer: 'Why add drawings back? Because drawings reduce capital but they are not a loss. Leave them out and profit is understated by 12,000.' },
    { t: 'prose', title: 'Margin and mark-up: never mix them',
      body: 'The two words look alike; the denominators are completely different.\n\n**margin = gross profit ÷ sales × 100%**\n**mark-up = gross profit ÷ cost of sales × 100%**\n\nRelationship: **mark-up 25% = margin 20%**. Conversion: margin = mark-up ÷ (1 + mark-up).' },
    { t: 'table', title: 'The same numbers, said two ways',
      head: ['Item', 'Amount', 'Working'],
      align: ['l', 'r', 'l'],
      rows: [
        ['Sales', '$100', '—'],
        ['Cost of sales', '$80', '—'],
        ['Gross profit', '$20', '—'],
        ['margin', '20%', 'gross profit ÷ **sales** = 20 ÷ 100'],
        ['mark-up', '25%', 'gross profit ÷ **cost** = 20 ÷ 80']
      ] },
    { t: 'callout', variant: 'exam', title: 'How the margin method is used',
      body: 'Given: sales 100,000, gross margin 20%. → gross profit 20,000, cost of sales 80,000.\n\nGiven: cost of sales 80,000, mark-up 25%. → gross profit 20,000, sales 100,000.\n\nGiven: sales 100,000, mark-up 25%. → let cost be x, then x × 1.25 = 100,000, so x = 80,000.\n\n**Check which percentage the question has given you before deciding what to divide by.**' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'A product costs 60 and sells for 75. What are its margin and its mark-up?',
      a: 'Gross profit = 15. margin = 15 ÷ 75 = **20%**; mark-up = 15 ÷ 60 = **25%**. One transaction, two percentages.' }
  ]
};

/* ==================== 第 21 章 ==================== */
window.LESSONS_EN[21] = {
  lead: 'A profit of 42,000 — good or bad? The number alone cannot answer. A ratio exists to turn it into something comparable.',
  summary: [
    'Three groups of ratios answer three questions: earning, paying, efficiency.',
    'ROCE = profit ÷ (equity + non-current liabilities).',
    'Inventory turnover uses cost of sales as its numerator.',
    'Read a ratio both ways; “higher is better” is not an answer.'
  ],
  blocks: [
    { t: 'prose', title: 'Three groups, three questions',
      body: '**Profitability**: how good at earning? → gross margin, net margin, ROCE.\n**Liquidity**: can it pay short-term debts? → current ratio, acid test ratio.\n**Efficiency**: is it using resources sparingly? → inventory turnover, receivables turnover, payables turnover.\n\nEach group answers a different question; none substitutes for another. A company with a high gross margin can still run out of cash because too much money is tied up in inventory.' },
    { t: 'table', title: 'Core formulas (learn them cold)',
      head: ['Ratio', 'Formula', 'Healthy range'],
      align: ['l', 'l', 'l'],
      rows: [
        ['Gross margin', 'gross profit ÷ sales × 100%', 'depends on the industry'],
        ['Net margin', 'net profit ÷ sales × 100%', 'the higher the better'],
        ['ROCE', 'profit ÷ capital employed × 100%', 'above the opportunity cost of funds'],
        ['Current ratio', 'current assets ÷ current liabilities', '1.5 – 2 : 1'],
        ['Acid test ratio', '(current assets − inventory) ÷ current liabilities', 'about 1 : 1'],
        ['Inventory turnover', 'cost of sales ÷ average inventory', 'depends on the industry'],
        ['Receivables turnover', 'credit sales ÷ average receivables', 'the higher the faster']
      ] },
    { t: 'worked', title: 'Example 1: Nord’s numbers, all six ratios',
      body: 'Sales 420,000, cost of sales 252,000, net profit 42,000, current assets 137,400 (including inventory 15,000), current liabilities 62,000, equity 80,000, non-current liabilities 20,000, average receivables 48,000, average inventory 13,500.\n\nCalculate the six ratios.',
      steps: [
        'Gross margin = (420,000 − 252,000) ÷ 420,000 = **40%**.',
        'Net margin = 42,000 ÷ 420,000 = **10%**.',
        'ROCE = 42,000 ÷ (80,000 + 20,000) = **42%**.',
        'Current ratio = 137,400 ÷ 62,000 = **2.22 : 1**.',
        'Acid test = (137,400 − 15,000) ÷ 62,000 = **1.97 : 1**.',
        'Inventory turnover = 252,000 ÷ 13,500 = **18.7 times**; receivables turnover = 420,000 ÷ 48,000 = **8.75 times** (about 42 days).'
      ],
      answer: 'Watch the ROCE denominator: **equity + non-current liabilities**, not equity alone. Get the denominator wrong and the whole answer is wasted.' },
    { t: 'callout', variant: 'pitfall', title: 'Three fatal details',
      body: '① **ROCE denominator** = equity + non-current liabilities = capital employed.\n② **Inventory turnover numerator** = cost of sales, not sales.\n③ **Average** receivables/inventory = (opening + closing) ÷ 2. In a hurry people forget to divide by 2.' },
    { t: 'callout', variant: 'tip', title: 'A ratio is not better just because it is bigger',
      body: 'Current ratio 5:1? The money is asleep.\nInventory turnover 40 times? Probably running out of stock.\nPayables turnover slowing? Possibly using the suppliers’ money — or possibly unable to pay.\n\nWhen Paper 2 asks “what does this ratio tell us”, **give both sides**, or the marks stop at half.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'Current assets 90,000 (including inventory 36,000), current liabilities 45,000. What are the current ratio and the acid test ratio, and what do they show?',
      a: 'Current ratio = 90,000 ÷ 45,000 = **2 : 1**; acid test = (90,000 − 36,000) ÷ 45,000 = **1.2 : 1**. Both are in a healthy range, but the acid test is clearly lower, showing that **inventory is a large part of current assets** (40%) and short-term solvency leans on being able to sell that stock.' }
  ]
};

/* ==================== 第 22 章 ==================== */
window.LESSONS_EN[22] = {
  lead: 'Last year the gross margin was 40%, this year 34%. Where did those 6 percentage points go? This chapter turns a number into an explanation with causes attached.',
  summary: [
    'Explaining a ratio: state the change + give the cause + state the consequence + suggest an action.',
    'The gross margin tells you about trading; the net margin tells you about management.',
    'Inter-business comparison needs the same industry, comparable size and consistent policies.',
    'Window dressing is unethical.'
  ],
  blocks: [
    { t: 'prose', title: 'A “why” checklist for every ratio',
      body: 'Calculating the ratio is only step one; what Paper 2 examines is the **explanation**. Learn these common causes and follow the list in the exam.' },
    { t: 'table', title: 'A falling gross margin may be caused by',
      head: ['Cause', 'Logic'],
      align: ['l', 'l'],
      rows: [
        ['Lower selling prices (promotion, competition)', 'sales fall, costs unchanged → gross profit falls'],
        ['Rising purchase costs', 'costs rise, prices not raised → gross profit falls'],
        ['A change in the sales mix', 'a bigger share of low-margin products'],
        ['Inventory stolen or damaged', 'costs rise with no matching sale'],
        ['More discounts given', 'the actual sales figure falls'],
        ['An error in valuing closing inventory', 'cost of sales is distorted']
      ] },
    { t: 'prose', title: 'Net margin down, but the gross margin has not moved?',
      body: 'Then the problem is not selling, it is spending. Go to the expenses:\n\n- Wages up? Rent raised? More spent on advertising?\n- Has the depreciation method changed?\n- A sudden jump in irrecoverable debts or interest?\n\n**Gross margin tells you about trading; net margin tells you about management.** That sentence locates the problem fast in an exam hall.' },
    { t: 'callout', variant: 'exam', title: 'The standard answer structure (4 marks)',
      body: '**① State the change**: the gross margin fell from 40% to 34%.\n**② Give the cause**: possibly the cost of coffee beans rose while the selling price was not adjusted.\n**③ State the consequence**: gross profit falls, and if expenses are unchanged net profit falls year on year.\n**④ Suggest an action**: renegotiate the supply contract, or raise prices slightly and watch the volume.\n\nAll four steps for full marks. “It earns less” scores 0.' },
    { t: 'prose', title: 'The conditions for inter-business comparison',
      body: 'Before comparing with anyone else, check three things: **same industry, comparable size, same accounting policies**.\n\nA company depreciating straight-line and one on the reducing balance cannot have their profits compared directly.\n\nThat is why Paper 2 often says “both businesses use the same accounting policies” — a signal that the comparison is allowed.' },
    { t: 'callout', variant: 'pitfall', title: 'window dressing',
      body: 'Some businesses put a few “pretty” transactions through at the year end: delaying purchases, chasing receivables, delaying payments.\n\nIt may be legal, but it is misleading. It is **unethical**, and is examined alongside the professional ethics chapter.\n\nHow to spot it: unusual large transactions around the year end, and ratios that jump with no change in trading.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'A business’s gross margin rose from 35% to 38% while its net margin fell from 12% to 9%. What has most likely happened?',
      a: 'The trading side improved (perhaps higher prices or cheaper purchases), but expenses worsened faster (wages, rent, interest), swallowing the gain and more. Go to the expense detail to see which one.' }
  ]
};

/* ==================== 第 23 章 ==================== */
window.LESSONS_EN[23] = {
  lead: 'The same set of statements: the bank reads solvency, the tax authority reads taxable profit, employees read stability. This chapter is about serving each reader the part they came for.',
  summary: [
    'Internal users want operating decisions; external users want assessment and judgement.',
    'An answer needs specific information + specific use.',
    'The wants of different interested parties often conflict.'
  ],
  blocks: [
    { t: 'prose', title: 'Internal vs external',
      body: '**Internal users**: owners, management, employees. They want **decision and operating information** — which product line earns, how well costs are controlled.\n\n**External users**: banks, suppliers, customers, investors, government, the public. They want **judgement and assessment** — can it repay, should I invest, has enough tax been paid.' },
    { t: 'table', title: 'Who looks at what',
      head: ['User', 'Cares most about', 'Which figures'],
      align: ['l', 'l', 'l'],
      rows: [
        ['Bank / lender', 'ability to repay, security', 'current ratio, level of borrowing'],
        ['Supplier', 'payment on time', 'payables turnover, liquidity'],
        ['Shareholder / investor', 'return and growth', 'ROCE, earnings per share, retained earnings'],
        ['Tax authority', 'whether taxable profit is real', 'income statement, adjustments'],
        ['Employees / union', 'job security, room for a pay rise', 'profit trend, cost structure'],
        ['Customer', 'long-term supply, after-sales support', 'going concern'],
        ['Potential buyer', 'what the business is worth', 'net assets, earning power']
      ] },
    { t: 'callout', variant: 'exam', title: 'The answer template (the easiest marks on the paper)',
      body: 'For “explain why X is interested in Y”, use this frame:\n\n**“They look at ___ (specific information) because ___ (specific use).”**\n\n✅ e.g. The bank looks at the current ratio because it shows the business’s ability to meet short-term debts, which decides whether a loan is granted and at what rate.\n❌ e.g. The bank looks at the statements because it wants to understand the business.\n\nThe second half must be **specific**, or there is no mark.' },
    { t: 'prose', title: 'Conflicting interests are normal',
      body: 'The same statements can be read to opposite conclusions:\n\n- shareholders want bigger dividends, the bank wants the cash kept in the business;\n- management wants profit high for bonuses, the tax authority wants it low;\n- suppliers want paying early, the business wants paying late.\n\nAccounting’s role is not to satisfy everybody but to **provide a fair, comparable and verifiable information base** on which the parties can negotiate.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'Profit grew strongly this year, but trade receivables grew faster. What should a supplier worry about?',
      a: 'The profit growth may be no more than an expansion of credit sales — **the cash has not actually been collected**. Receivables growing faster than profit means slower collection and a rising risk of irrecoverable debts, so the supplier’s invoice may be delayed. Watch the receivables turnover period and the ageing of the ledger.' }
  ]
};

/* ==================== 第 24 章 ==================== */
window.LESSONS_EN[24] = {
  lead: 'The statements look objective, but they are a tool with firm edges. Knowing what they cannot measure matters more than knowing what they can.',
  summary: [
    'The statements look only backwards, hold only money information, rest on estimates, use historic cost and can be dressed up.',
    'Intangible assets are the biggest blind spot.',
    'Answers must name specific examples, not just list terms.'
  ],
  blocks: [
    { t: 'prose', title: 'Five hard limitations',
      body: '**① It looks backwards only.** The statements record transactions that have happened; they cannot predict the future.\n\n**② It counts only what money can measure.** A brilliant team, loyal customers, a strong brand — none of it goes in unless it can be measured reliably.\n\n**③ It depends on estimates.** Useful life, the allowance for irrecoverable debts, inventory write-downs are all estimates. Change an assumption and profit changes.\n\n**④ Historic cost.** A building bought in 2005 for 500,000 and worth 8 million today still sits in the statements at 500,000 less depreciation.\n\n**⑤ It can be dressed up.** A few year-end transactions and the ratios look better.' },
    { t: 'callout', variant: 'analogy', title: 'The statements are a medical report',
      body: 'A health check tells you your blood pressure, blood sugar and cholesterol; it does not tell you whether you are happy, whether your work means anything, or how things are at home.\n\nThe statements are the same: they measure precisely “the part that can be expressed in money”, and that part is not the whole business.\n\nWhich is why investors do not read the statements alone — they look at the team, the product and the industry.' },
    { t: 'prose', title: 'Intangible assets: the biggest blind spot',
      body: 'What is most valuable in a company is often missing from the statement of financial position:\n\n- a brand built in-house (Coca-Cola’s trademark)\n- a technical team trained internally\n- customer relationships and reputation\n- intellectual property from research (in some cases)\n\nAccounting rules say internally generated intangibles normally cannot be capitalised, because the cost cannot be measured reliably. The result: **the more a company depends on intangibles, the “lighter” its statements, and the less they reflect its real value.**' },
    { t: 'callout', variant: 'exam', title: 'Answer points',
      body: 'For “why can the statements alone not tell you whether a business is worth investing in”, give at least 3 **specific** reasons:\n\n① they are based on historic cost and do not reflect current market value;\n② non-financial factors (the management team, the brand, the quality of staff) are excluded;\n③ the figures rest on accounting estimates and policy choices, which limits comparability;\n④ they can be window dressed, so information asymmetry exists;\n⑤ they do not reflect industry trends or the competitive position.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'Two companies in the same industry: A’s net assets are far above B’s, yet B’s market value is three times A’s. What could explain it?',
      a: 'B probably holds large intangible assets that never reached the statement of financial position (brand, technology, customer relationships), or has strong growth prospects; A’s assets may be at historic cost and already impaired, or asset-heavy with weak earning power. Market value reflects **future expectations**; net assets reflect **historic cost**.' }
  ]
};

/* ==================== 第 25 章 ==================== */
window.LESSONS_EN[25] = {
  lead: 'Twelve principles are the grammar of the craft. They are not for reciting; they are for explaining why something has to be recorded the way it is.',
  summary: [
    'Business entity, going concern, matching and prudence are the four that matter most.',
    'Every concept must be attachable to a concrete situation.',
    'Give the reason, not just the name of the concept.'
  ],
  blocks: [
    { t: 'prose', title: 'The four that matter most',
      body: '**① Business entity**: the business and the owner are two sets of books. The owner’s household electricity is not a business expense.\n\n**② Going concern**: assume the business will continue, so assets are carried at cost less depreciation rather than at break-up value.\n\n**③ Matching / accruals**: income and the expenses incurred to earn it go into the same period.\n\n**④ Prudence**: expected losses are recognised at once; expected gains wait until they are certain. The allowance for irrecoverable debts is its child.' },
    { t: 'table', title: 'Twelve, in one table',
      head: ['Concept', 'In one line', 'Typical application'],
      align: ['l', 'l', 'l'],
      rows: [
        ['Business entity', 'business and owner kept apart', 'drawings are not an expense'],
        ['Going concern', 'no break-up assumed', 'assets depreciated at cost'],
        ['Historic cost', 'recorded at original cost', 'property not revalued to market'],
        ['Consistency', 'same method year after year', 'depreciation method not switched at will'],
        ['Prudence', 'do not overstate profit or assets', 'allowance for irrecoverable debts, inventory write-down'],
        ['Realisation', 'income when the goods are delivered', 'income in advance is not income'],
        ['Materiality', 'strict on big items, simple on small', 'a small tool is expensed at once'],
        ['Money measurement', 'record only what money can measure', 'staff quality is not in the books'],
        ['Objectivity', 'supported by documents, verifiable', 'the invoice is the evidence'],
        ['Matching', 'income with its expenses, same period', 'cost of sales matched to sales'],
        ['Duality', 'two sides to every transaction', 'double entry'],
        ['Substance over form', 'economic substance, not legal label', 'a leased asset is capitalised']
      ] },
    { t: 'callout', variant: 'pitfall', title: 'The two pairs most often confused',
      body: '**Prudence vs consistency**\nPrudence governs *how much* you estimate (understate rather than overstate profit); consistency governs *whether the method changes* (the same method every year).\n\n**Realisation vs matching**\nRealisation governs *when* income is recognised; matching governs *how expenses are set against that income*.' },
    { t: 'worked', title: 'Example 1: which concept?',
      body: 'Say which concept each practice follows or breaks:\n\n① The owner’s private car is recorded as a business asset.\n② Straight-line depreciation this year, reducing balance next year, with no explanation.\n③ An allowance is made for receivables that may not be collected.\n④ A customer’s payment for next year’s service is put straight into this year’s income.',
      steps: [
        '① Breaks the **business entity concept** — business and owner must be kept apart.',
        '② Breaks the **consistency concept** — a change of method needs a good reason and disclosure.',
        '③ Follows the **prudence concept** — expected losses are recognised early.',
        '④ Breaks the **realisation concept** and the **matching concept** — the service has not been given, so it is not income; it is income in advance, a liability.'
      ],
      answer: 'Do not just name the concept; write “because …, this reflects …”. The reason is where the mark is.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'A business buys a 30 stapler and expenses it at once instead of depreciating it over 5 years. Which concept does this follow?',
      a: 'The **materiality concept**. The amount is too small for its treatment to change any user’s decision, so it may be simplified. Materiality has no absolute threshold; it depends on the size and nature of the business.' }
  ]
};

/* ==================== 第 26 章 ==================== */
window.LESSONS_EN[26] = {
  lead: 'An accountant holds information nobody else can see. That is exactly why the first requirement of the job is not cleverness but honesty.',
  summary: [
    'Five principles: integrity, objectivity, professional competence and due care, confidentiality, professional behaviour.',
    'Each principle needs one example of a breach.',
    'Consequences come at two levels: the individual and the business.'
  ],
  blocks: [
    { t: 'prose', title: 'Five principles',
      body: '**① Integrity**: honest and straightforward; if you find an error, say so.\n**② Objectivity**: no bias, no influence from personal interest.\n**③ Professional competence and due care**: know the work, and do it carefully.\n**④ Confidentiality**: client information does not leave the room.\n**⑤ Professional behaviour**: conduct that protects the reputation of the profession.' },
    { t: 'table', title: 'Each principle, one breach',
      head: ['Principle', 'A breach'],
      align: ['l', 'l'],
      rows: [
        ['Integrity', 'signing off statements known to be wrong'],
        ['Objectivity', 'relaxing audit testing because the client is a major shareholder'],
        ['Professional competence', 'taking on work under a new standard you do not understand'],
        ['Confidentiality', 'discussing a client’s unannounced takeover over dinner'],
        ['Professional behaviour', 'publicly disparaging a rival, exaggerating your own qualifications']
      ] },
    { t: 'callout', variant: 'analogy', title: 'Why this line cannot be crossed',
      body: 'A falsified set of statements sets off a chain reaction: the bank lends to the wrong borrower, investors buy the wrong shares, employees lose the pension they were promised, the tax office collects the wrong tax.\n\nSo an accountant’s integrity is not a private virtue; it is **the trust foundation of the whole financial system**. Which is why the penalties are heavy — not just fines, but the loss of the qualification for life.' },
    { t: 'prose', title: 'The consequences of unethical behaviour: two levels',
      body: '**For the individual**: dismissal, loss of the professional qualification, legal liability, the end of a career.\n**For the business**: fines, reputational damage, a falling share price, a higher cost of finance, customers lost.\n\nWhen Paper 2 asks for “consequences”, give both levels; one level is half marks.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'An accountant finds that the manager has put a private purchase through as company travel. What should they do?',
      a: 'Under **integrity** and **objectivity**, raise it at once and ask for a correction; if that is refused, report it to a more senior level or to the audit committee, and if necessary refuse to sign. Being senior is no excuse for accepting it, and quietly altering the records is no answer either.' }
  ]
};

/* ==================== 第 27 章 ==================== */
window.LESSONS_EN[27] = {
  lead: 'Software will not replace accountants; it will replace accountants who only keep books. This chapter is about what the craft is turning into.',
  summary: [
    'Technology replaces repetitive work and raises the value of analysis and collaboration.',
    'Automation brings efficiency, and with it cyber security and dependency risk.',
    'Data sustainability = the environmental side + the social side.',
    'The accountant’s role changes; it does not disappear.'
  ],
  blocks: [
    { t: 'prose', title: 'What technology has changed',
      body: '**① Automatic capture.** Photograph an invoice and the system reads the amount, the account and the date.\n**② Real-time data.** No waiting for the month end; cash flow is visible at any moment.\n**③ Cloud collaboration.** Owner, accountant and auditor look at one set of books at the same time.\n**④ Audit trail.** Every edit leaves a trace: who changed what, and when.\n\nThe result: **repetitive work shrinks, analytical work is worth more.** The accountant moves from recorder to interpreter.' },
    { t: 'table', title: 'Benefits and costs',
      head: ['Benefit', 'Cost / risk'],
      align: ['l', 'l'],
      rows: [
        ['Fewer manual errors', 'a configuration error is multiplied at scale'],
        ['Time and labour saved', 'set-up and training costs'],
        ['Real-time data, remote collaboration', 'dependence on network and power'],
        ['Less paper, greener', 'data-centre energy use, e-waste'],
        ['Faster decisions', 'cyber security and privacy risk']
      ] },
    { t: 'prose', title: 'Data sustainability: a new exam point',
      body: 'The syllabus defines data sustainability as: **keeping data available and accessible over the long term without harm to the environment or to people.**\n\nIt has two sides:\n\n- **environmental**: paperless working cuts the carbon footprint, but data centres use power and e-waste must be disposed of properly;\n- **social**: data security, privacy protection, and the digital divide (who is allowed access).\n\nThe key to this answer is to write **both sides**; “it is greener” on its own looks thin.' },
    { t: 'callout', variant: 'exam', title: 'The usual question and its skeleton',
      body: '“Will automation make accountants redundant?”\n\nStandard answer: **partly replaced, overall upgraded.**\n\n① What is replaced is repetitive, rule-bound work (data entry, reconciliations);\n② judgement, explanation and communication become more important, not less (analysis, advice, fraud detection);\n③ accountants need new skills (data analysis, understanding systems, risk management);\n④ conclusion: the role changes, it does not vanish.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'A small business moves its paper ledgers to cloud accounting software. Give one benefit and one risk.',
      a: 'Benefit: data is available in real time, backed up automatically and shared by several people, with less paper and fewer keying errors. Risk: it depends on the network and on account security — a cyber attack or poor access control can leak or lose the data, and storage must stay compliant and accessible over the long term.' }
  ]
};
