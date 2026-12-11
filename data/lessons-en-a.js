/* ============================================================
   lessons-en-a.js — 讲义英文版（第 1 批：Ch1–Ch3）
   ------------------------------------------------------------
   结构与 data/lessons-*.js 完全一致：按章号挂 blocks / lead / summary。
   块类型与字段原样对应（prose / callout / table / terms / checkpoint）。
   未提供的章节由 assets/i18n.js 兜底显示英文占位，不会落回中文。
   ============================================================ */
window.LESSONS_EN = window.LESSONS_EN || {};

window.LESSONS_EN[1] = {
  lead: 'Before any book-keeping technique, settle one question: who is accounting for, and what problem does it solve? This chapter has no debits and credits — only the why.',
  summary: [
    'Book-keeping records; accounting analyses, interprets and communicates.',
    'Six steps: collect and record → classify → summarise → analyse → interpret → communicate.',
    'Profit measures performance over a period; cash measures ability to pay at a moment. They are not the same.',
    'Different interested parties read different parts of the statements.'
  ],
  blocks: [
    { t: 'prose', title: 'Book-keeping is the hand, accounting is the brain',
      body: 'People use the two words interchangeably; exams never do.\n\n**Book-keeping** does one thing: records every financial transaction accurately, completely and promptly. It asks “has anything been missed?” and “do the figures add up?”\n\n**Accounting** works on top of that record: classifying, summarising, analysing and interpreting, then presenting statements that help people decide. It asks “what do these numbers mean?”\n\nOne records, the other explains.' },
    { t: 'callout', variant: 'analogy', title: 'An analogy',
      body: 'In a hospital a nurse takes your temperature and blood pressure and writes the numbers on your chart — that is **book-keeping**. The doctor reads those numbers with your symptoms and decides what is wrong and what to prescribe — that is **accounting**.\n\nWithout the nurse’s record the doctor has nothing to work from; but numbers alone, with no doctor, save nobody.' },
    { t: 'prose', title: 'The six steps of the accounting process',
      body: 'The syllabus defines accounting as a six-step process. These six steps are examined often in Paper 1, so learn them as one line: **collect, classify, summarise, analyse, interpret, communicate**.' },
    { t: 'table', title: 'The six steps, with Nord’s example',
      head: ['Step', 'Term', 'What happens', 'Nord’s example'],
      align: ['l', 'l', 'l', 'l'],
      rows: [
        ['① Collect and record', 'collect and record', 'Write transactions down as they happen', '5 January: credit sale of 2,400 to Sunny Books'],
        ['② Classify', 'classify', 'Sort into assets / liabilities / income / expenses', 'The 2,400 is “income” and “trade receivables”'],
        ['③ Summarise', 'summarise', 'Add up into statements', 'All sales for the month become one line: 420,000'],
        ['④ Analyse', 'analyse', 'Break it apart and look at relationships', 'Gross margin 40%, three points below last year'],
        ['⑤ Interpret', 'interpret', 'Explain the cause and the meaning', 'Beans cost more, so cost of sales rose'],
        ['⑥ Communicate', 'communicate', 'Hand it to the people who need it', 'Give the statements to the bank for an expansion loan']
      ] },
    { t: 'callout', title: 'Memory hook',
      body: '**Collect → classify → summarise → analyse → interpret → communicate.** Note that “collect” and “record” are two sides of step one: the document comes first, the record follows.' },
    { t: 'prose', title: 'Why profit has to be calculated',
      body: 'Profit is not a comforting word. It answers five practical questions:\n\n1. **Measuring performance** — was this year good or bad? Gut feeling will not do.\n2. **Comparison** — against last year, against the shop next door.\n3. **Decisions** — which product earns, whether to raise prices, whether to open a second shop.\n4. **Tax** — the tax authority charges tax on profit.\n5. **Finance** — a bank lends on evidence that the business earns.\n\nA loss matters just as much: the sooner you know, the sooner it can be fixed.' },
    { t: 'prose', title: 'Who reads the statements',
      body: 'One set of statements, and each reader looks only at the part that concerns them. This is the subject of Chapter 23 — for now, a first impression:' },
    { t: 'table', title: 'Interested parties and what they look for',
      head: ['Who', 'What they care about'],
      rows: [
        ['Owner / shareholder', 'How much was earned, and what return on the investment'],
        ['Bank', 'Can it repay? Current ratio, level of borrowing'],
        ['Supplier', 'Will the invoice be paid on time'],
        ['Tax authority', 'Is profit calculated correctly, and is the tax paid'],
        ['Employees / union', 'Is the business secure, can pay rise'],
        ['A potential buyer', 'What is this business worth']
      ] },
    { t: 'callout', title: 'The easiest thing to get wrong',
      body: '**Profit ≠ cash.** Sell 100,000 on credit and profit rises by 100,000 while the bank balance does not move at all. Borrow 200,000 and cash jumps while profit does not move. This is the single most important distinction in the book, and Chapters 15, 20 and 21 keep coming back to it.' },
    { t: 'callout', title: 'How it is examined',
      body: 'Paper 1 usually asks “which of these is a book-keeping task rather than an accounting task?” — the answer is the purely recording one, such as entering up the sales book. Anything involving **analysis, interpretation or preparing statements** is accounting.\n\nPaper 2 asks you to “explain the use of accounting information to a named user”. The structure is **specific information + specific use** — both halves, every time.' },
    { t: 'terms' },
    { t: 'checkpoint' }
  ]
};

window.LESSONS_EN[2] = {
  lead: 'One formula, and it holds up the whole book. Understand it and the next twenty-five chapters are just its expansions; skip it and everything becomes memorising.',
  summary: [
    'The accounting equation — Assets = Liabilities + Capital — always holds.',
    'An asset must be owned or controlled, bring future benefit, and be measurable in money. A liability must be owed to an outsider.',
    'Capital is a residual: it absorbs profit, drawings and extra capital introduced.',
    'Income increases capital; expenses reduce it — the key to understanding double entry.',
    'A statement of financial position has a fixed order; format marks are real marks.'
  ],
  blocks: [
    { t: 'prose', title: 'In one sentence: where the money came from, and where it went',
      body: 'Nothing a business holds (**assets**) comes from nowhere. There are only two sources:\n\n- **Put in by the owner**, or earned and kept by the business — this is **capital** (owner’s equity);\n- **Lent by outsiders** — this is **liabilities**.\n\nWhich gives the equation that always holds:' },
    { t: 'equation', formula: 'Assets = Liabilities + Capital', label: 'The accounting equation' },
    { t: 'callout', variant: 'analogy', title: 'Think of your own flat',
      body: 'You buy a flat for 500,000 with a 200,000 deposit and a 300,000 mortgage.\n\nAssets 500,000 = Liabilities 300,000 + Equity 200,000.\n\nThe flat is yours, but 300,000 of it belongs to the bank; only 200,000 is really yours. Every item in a business is claimed in exactly this way.' },
    { t: 'prose', title: 'Three elements, and how to tell them apart',
      body: 'Do not judge by the name. Judge by three tests:\n\n**Asset**: owned or controlled + brings future benefit + measurable in money. All three, every time.\n\n**Liability**: an obligation owed to an **outsider** that must be settled. Note the word outsider — money owed to the owner is not a liability.\n\n**Capital**: whatever is left after liabilities are deducted. It is a residual, not something calculated on its own.' },
    { t: 'table', title: 'Nord on opening day: assets and where they came from',
      head: ['Asset', 'Amount', 'Source of funds', 'Amount'],
      rows: [
        ['Cash', '$28,000', 'Capital from Lin Xiaoman', '$50,000'],
        ['Inventory (coffee beans)', '$12,000', 'Long-term bank loan', '$20,000'],
        ['Coffee machines and equipment', '$30,000', '', ''],
        [{ v: 'Total assets', c: 'b' }, { v: '$70,000', c: 'num b' }, { v: 'Total liabilities + capital', c: 'b' }, { v: '$70,000', c: 'num b' }]
      ] },
    { t: 'prose', title: 'Does the equation survive every transaction?',
      body: 'This is the skill of the chapter. However complicated a transaction looks, once it is recorded the equation still holds. There are only four possible effects:' },
    { t: 'table', title: 'The four effects of a transaction',
      head: ['Type', 'Example', 'Effect on the equation'],
      rows: [
        ['Asset up, asset down', 'Buy coffee beans for $3,000 cash', 'One asset up, another down — total unchanged'],
        ['Asset up, liability or capital up', 'Buy beans for $6,000 on credit', 'Assets +6,000, liabilities +6,000'],
        ['Asset down, liability or capital down', 'Pay a supplier $2,000 cash', 'Assets −2,000, liabilities −2,000'],
        ['Liability up, capital down (or the reverse)', 'Owner pays a business debt and treats it as capital', 'Both sides adjust together']
      ] },
    { t: 'worked', title: 'Worked example 1: five transactions from scratch',
      body: 'Nord opens on 1 January: Lin Xiaoman pays in $50,000 cash and the business borrows a $20,000 long-term loan. Then:\n\n① buys coffee machines for $30,000 cash;\n② buys coffee beans for $12,000 on credit;\n③ pays this month’s rent $4,000;\n④ makes cash sales of $1,500.\n\nWrite the equation after each one and check it still balances.',
      steps: [
        'Opening: assets (cash) +70,000 = liabilities (loan) 20,000 + capital 50,000. Both sides 70,000.',
        'Buy equipment: cash −30,000, equipment +30,000. Total assets unchanged at 70,000; still balanced.',
        'Buy beans on credit: inventory +12,000, payables +12,000. Assets 82,000 = liabilities 32,000 + capital 50,000.',
        'Pay rent: cash −4,000, capital −4,000 (an expense reduces profit, and profit is part of capital). Assets 78,000 = liabilities 32,000 + capital 46,000.',
        'Cash sales: cash +1,500, capital +1,500. Assets 79,500 = liabilities 32,000 + capital 47,500.'
      ],
      answer: 'Every line balances, and the total moved for one reason only: profit raises capital, expenses lower it.' },
    { t: 'callout', variant: 'trap', title: 'The three most common mistakes',
      body: '1. **Treating money owed to the owner as a liability.** Extra capital from the owner is equity, not borrowing.\n\n2. **Treating the owner’s own property as a business asset.** If she delivers in her own car, the car is not the business’s — that breaks the business entity concept.\n\n3. **Forgetting that income and expenses change capital.** Paying rent does not only reduce cash; it reduces capital too. Many students change one side and stop.' },
    { t: 'prose', title: 'Turn it into a table: the first statement of financial position',
      body: 'Rearrange the equation into a table and you have the earliest form of the statement of financial position. Watch the order and the layout — marks are given for format.' },
    { t: 'table', title: 'Nord · statement of financial position at 1 January 2027 (short form)',
      head: ['Item', 'Amount'],
      rows: [
        [{ v: 'Assets', c: 'sec' }, { v: '', c: 'sec' }],
        ['Equipment', '$30,000'],
        ['Inventory', '$12,000'],
        ['Cash', '$28,000'],
        [{ v: 'Total assets', c: 'b' }, { v: '$70,000', c: 'num b' }],
        [{ v: 'Capital and liabilities', c: 'sec' }, { v: '', c: 'sec' }],
        ['Capital (Lin Xiaoman)', '$50,000'],
        ['Non-current liability: long-term bank loan', '$20,000'],
        [{ v: 'Total capital and liabilities', c: 'b' }, { v: '$70,000', c: 'num b' }]
      ] },
    { t: 'callout', variant: 'tip', title: 'The fixed order of a statement of financial position',
      body: '**Non-current first, then current** — for both assets and liabilities, with liabilities before capital.\n\nAssets: non-current assets → current assets\nLiabilities: current liabilities → net current assets → non-current liabilities\nCapital: capital → add profit → less drawings\n\nReversing the order loses format marks, and those are the cheapest marks to keep.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'A business has assets of $90,000 and liabilities of $34,000. What is its capital, and what happens to the equation if it then buys inventory for $5,000 on credit?', a: 'Capital = 90,000 − 34,000 = $56,000. Buying on credit raises inventory (asset) by 5,000 and payables (liability) by 5,000: 95,000 = 39,000 + 56,000. Both sides grew by the same amount.' }
  ]
};
