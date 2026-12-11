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
  lead: 'Assets = Liabilities + Capital. One line that every transaction must leave in balance — and the reason double entry works at all.',
  summary: [
    'Assets = Liabilities + Capital holds after every transaction.',
    'Capital is what the owner has put in plus retained profit, less drawings.',
    'Every transaction changes at least two items by equal amounts.',
    'The equation gives you a way to find a missing figure.'
  ],
  blocks: [
    { t: 'prose', title: 'The one line everything rests on',
      body: 'A business owns things (**assets**) and owes things (**liabilities**). Whatever is left over belongs to the owner — that is **capital**.\n\nSo: **Assets = Liabilities + Capital.** Not a formula to memorise but a description of what a business is. Every transaction, without exception, leaves it in balance.' },
    { t: 'callout', variant: 'analogy', title: 'An analogy',
      body: 'You buy a flat for 1,000,000 with a 300,000 deposit and a 700,000 mortgage. Assets 1,000,000 = liability 700,000 + your capital 300,000. The flat does not change when the mortgage does; only the split between what you own and what you owe changes.' },
    { t: 'prose', title: 'Recording a transaction',
      body: 'Nord starts with 50,000 in the bank from the owner. Assets (bank) 50,000 = capital 50,000.\n\nIt then buys equipment for 30,000 by bank transfer. Bank falls by 30,000, equipment rises by 30,000 — one asset swapped for another. Total assets are unchanged, so the equation still holds.\n\nFinally it buys inventory for 10,000 on credit. Inventory rises by 10,000 and trade payables rise by 10,000: both sides grow equally.' },
    { t: 'table', title: 'Three transactions, one equation',
      head: ['Transaction', 'Assets', 'Liabilities', 'Capital'],
      rows: [
        ['Owner pays in 50,000', '+50,000 bank', '—', '+50,000'],
        ['Equipment 30,000 by bank', '+30,000 equipment, −30,000 bank', '—', '—'],
        ['Inventory 10,000 on credit', '+10,000 inventory', '+10,000 payables', '—'],
        ['Totals', '60,000', '10,000', '50,000']
      ] },
    { t: 'callout', title: 'Memory hook',
      body: '**Whatever goes up on one side must go up on the other, or come down by the same amount.** Say that sentence to yourself before writing any entry.' },
    { t: 'prose', title: 'Finding a missing figure',
      body: 'Because the equation always balances, it also lets you derive a figure you were not given: capital = assets − liabilities; assets = liabilities + capital. Paper 1 asks this every few sessions, usually as a one-mark calculation.' },
    { t: 'callout', title: 'How it is examined',
      body: 'Paper 1: “What is the effect of this transaction on the accounting equation?” — answer in terms of assets, liabilities and capital, not debits and credits.\n\nPaper 2: prepare an opening statement of financial position from a list of balances. The equation is the check: if your totals do not agree, something is missing or double-counted.' },
    { t: 'terms' },
    { t: 'checkpoint' }
  ]
};
