/* ============================================================
   lessons-en-b.js — 讲义英文版（第 2 批：Ch3–Ch15）
   ------------------------------------------------------------
   与 data/lessons-en-a.js 同一格式：按章号挂 lead / summary / blocks。
   blocks 的数量与顺序与中文原文逐块对应（代码按索引配对，错位即错块）。
   术语按剑桥 IGCSE / AS 会计用词：trade receivables、irrecoverable debts、
   allowance for irrecoverable debts、statement of financial position。
   未翻译的章节由 assets/i18n.js 兜底显示英文占位，不会落回中文。
   ============================================================ */
window.LESSONS_EN = window.LESSONS_EN || {};

/* ==================== 第 3 章 ==================== */
window.LESSONS_EN[3] = {
  lead: 'This chapter is the craft at the centre of the whole book. Learn it and you can turn any transaction into two lines of debit and credit. The trick is not memorising — it is seeing who receives and who gives.',
  summary: [
    'Double entry: every transaction is recorded at least twice, and debits equal credits.',
    'Debit = left, credit = right. Whether it is an increase or a decrease depends on the type of account.',
    'DEAD CLIC fixes the direction: Dr expenses, assets, drawings, purchases; Cr liabilities, income, capital.',
    'The balance is written on the opposite side and becomes next period’s opening balance.',
    'A credit sale never touches cash — the biggest trap in the entries question.'
  ],
  blocks: [
    { t: 'prose', title: 'Why everything has to be written twice',
      body: 'Write a transaction once and you only know “cash is down by 500”; you have no idea where the 500 went. Write it twice and you know both “cash is down by 500” and “inventory is up by 500” — the record now explains itself.\n\nThat is **duality**: every transaction has two sides, one you receive and one you give.' },
    { t: 'callout', variant: 'analogy', title: 'Put another way',
      body: 'Think of “debit” and “credit” as **left** and **right**, and as nothing else. Give them their everyday meanings — “borrowed in”, “lent out” — and you will confuse yourself beyond repair.\n\nIn accounting **Dr** always means the **left side of the account** and **Cr** always means the **right side**. That is all. Whether it is an increase or a decrease depends on which side that type of account lives on.' },
    { t: 'prose', title: 'The two faces of an account',
      body: 'An account can be drawn in two ways. They mean exactly the same thing, and the exam uses both.' },
    { t: 'ledger', title: 'Cash account · Nord, January 2027',
      left: { head: 'Dr — debit (money in)', rows: [
        ['Capital', '50,000'], ['Bank loan', '20,000'], ['Sales', '1,500'],
        ['Balance b/d (carried down)', '25,500'], ['Total', '71,500'] ] },
      right: { head: 'Cr — credit (money out)', rows: [
        ['Equipment', '30,000'], ['Inventory', '12,000'], ['Rent', '4,000'],
        ['Balance c/d', '25,500'], ['Total', '71,500'] ] },
      foot: 'Both sides total 71,500, so the account “closes”. The balance c/d line of 25,500 was inserted only to make the two sides agree; next period it moves to the debit side and is renamed balance b/d — which is why cash is said to have a **debit balance of 25,500**.' },
    { t: 'callout', variant: 'tip', title: 'Why the balance sits on the opposite side',
      body: 'An account can only be closed when **both sides are equal**. The cash account has 17,500 more on the debit side, so a “balance 17,500” is inserted on the credit side to bring both sides to 35,500. It is a balancing figure, therefore it goes on the opposite side.\n\nWhen the account is carried down, that figure moves to the debit side and becomes balance b/d. That is what “a debit balance” means.' },
    { t: 'prose', title: 'DEAD CLIC: one table for every direction question',
      body: 'To decide which side to use you need six letters. This is the single most worthwhile thing in the book to memorise:' },
    { t: 'table', title: 'DEAD CLIC', head: ['Debit increases Dr ↑', 'Credit increases Cr ↑'],
      align: ['l', 'l'],
      rows: [
        ['**D**rawings', '**L**iabilities'],
        ['**E**xpenses', '**I**ncome'],
        ['**A**ssets', '**C**apital'],
        ['**D** — purchases (goods bought in)', 'C — sales']
      ] },
    { t: 'callout', variant: 'mnemonic', title: 'Memory hook',
      body: '**Debit: expenses, assets, drawings, purchases** (what you spend, what you own, what you take out, what you buy in)\n**Credit: liabilities, income, capital** (what you owe, what you earn, what the owner puts in)\n\nWatch the last item: on the credit side it is **capital**, not assets. One letter apart, opposite direction.' },
    { t: 'worked', title: 'Example 2: Nord’s first week',
      body: 'Using the opening data from Chapter 2, record these four transactions.\n\n① 3 January: buys coffee beans on credit, 6,000.\n② 5 January: sells coffee on credit to Sunny Books for 2,400.\n③ 8 January: cash sales of 1,200.\n④ 10 January: pays rent of 4,000.',
      steps: [
        '① You receive inventory (asset ↑ → Dr); you give a promise to pay the supplier (liability ↑ → Cr). Dr Purchases 6,000; Cr Trade payables 6,000.',
        '② You receive a customer’s promise to pay (asset ↑ → Dr); you give the goods (income ↑ → Cr). Dr Trade receivables 2,400; Cr Sales 2,400.',
        '③ You receive cash (asset ↑ → Dr); again you give goods (income ↑ → Cr). Dr Cash 1,200; Cr Sales 1,200.',
        '④ You receive this month’s use of the shop (expense ↑ → Dr); you give cash (asset ↓ → Cr). Dr Rent 4,000; Cr Cash 4,000.'
      ],
      answer: 'All four entries balance. Note entry ②: a credit sale **never touches cash** — it touches trade receivables. That is where beginners go wrong most often.' },
    { t: 'prose', title: 'Posting: moving entries into the accounts',
      body: 'A journal entry is only an instruction; the real record lives in the ledger. Every entry must be posted to two different accounts.\n\nIn the narrative column write the name of the other account, so that at any moment you can see where the money came from and where it went.' },
    { t: 'table', title: 'Example 2 posted, opening balances rolled forward', head: ['Account', 'Opening', 'Dr this period', 'Cr this period', 'Closing balance'],
      align: ['l', 'r', 'r', 'r', 'r'],
      rows: [
        ['Purchases', '0', '6,000', '', '6,000 Dr'],
        ['Trade payables', '0', '', '6,000', '6,000 Cr'],
        ['Trade receivables', '0', '2,400', '', '2,400 Dr'],
        ['Sales', '0', '', '3,600', '3,600 Cr'],
        ['Cash', '28,000 Dr', '1,200', '4,000', '25,200 Dr'],
        ['Rent', '0', '4,000', '', '4,000 Dr']
      ] },
    { t: 'callout', variant: 'pitfall', title: 'Always roll forward from the opening balance',
      body: 'Cash in the table above: 28,000 + 1,200 − 4,000 = 25,200 (debit). Work with this period’s movements alone and you get “credit 2,800” — the direction is simply wrong.\n\n**Every balance is opening + increases − decreases.** The first thing to do in any question is write the opening figure down.' },
    { t: 'prose', title: 'One picture for the whole book',
      body: 'You have now seen the complete chain. The remaining twenty-four chapters are all detail bolted onto one link or another:\n\n**Source document → book of prime entry → ledger → trial balance → adjustments → financial statements → analysis**\n\nChapter 4 covers documents, 5 the books of prime entry, 6–9 how the books are verified, 10–14 the adjustments, 15–20 the statements, 21–27 the analysis.' },
    { t: 'terms' },
    { t: 'checkpoint', q: '“Dr Bank 5,000; Cr Cash 5,000” — what does this entry do?',
      a: 'It pays 5,000 of cash into the bank. This is a **contra entry**: it moves value between the business’s own cash and bank accounts only, so it changes neither total assets nor anything belonging to an outside party.' }
  ]
};

/* ==================== 第 4 章 ==================== */
window.LESSONS_EN[4] = {
  lead: 'Accounting is not done from memory; it is done from evidence. This chapter is about that evidence — the paper and the electronic documents — and how they travel through a transaction.',
  summary: [
    'The same invoice is a sales invoice to the seller and a purchase invoice to the buyer.',
    'Trade discount is never recorded; cash discount always is.',
    'A credit note reduces the amount owed and never touches cash.',
    'A cheque has three parties: drawer, drawee, payee.',
    'A dishonoured cheque reverses the receipt and restores the receivable — it is not yet an irrecoverable debt.'
  ],
  blocks: [
    { t: 'prose', title: 'One invoice, two identities',
      body: 'Nord sells 20 bags of beans to Sunny Books and issues an invoice. The same sheet of paper:\n\n- in **Nord’s** hands is a **sales invoice**, the evidence for recording “sales” and “trade receivables”;\n- in **Sunny Books’** hands is a **purchase invoice**, the evidence for recording “purchases” and “trade payables”.\n\nThe name on the document is not what matters. **Who is holding it** decides what it is called.' },
    { t: 'prose', title: 'The order the documents travel in',
      body: 'A credit sale runs along this chain: **enquiry → quotation → order → delivery note → invoice → statement of account → payment → receipt**.\n\nYou do not need to memorise the whole chain, but you must be able to answer: **what does the seller record from, and what does the buyer record from?** Both answers are the invoice. It is the only document in the chain that ends up in both sets of books.' },
    { t: 'callout', variant: 'analogy', title: 'What happens when goods come back',
      body: 'Sunny Books finds 5 bags damp and returns 100 worth.\n\nYou **cannot** tear up the invoice and write a new one — the original has already been entered in the books. The correct step is to issue a **credit note**: a document telling the customer “the amount you owe me falls by 100”.\n\nNote what it reduces: the **debt**, not the cash. Not a penny of cash moves.' },
    { t: 'prose', title: 'Two discounts — one never enters the books',
      body: 'This is the most examined point in the chapter, so keep the two firmly apart.' },
    { t: 'table', title: 'Trade discount vs cash discount', head: ['', 'Trade discount', 'Cash discount'],
      align: ['l', 'l', 'l'],
      rows: [
        ['Why it is given', 'Bulk buying, a loyal customer, a promotion', 'To persuade the customer to pay early'],
        ['When it is given', 'At the time of the transaction', 'At the time of payment'],
        ['Is it recorded?', '**No** — the invoice is simply stated net', '**Yes** — in an account of its own'],
        ['Effect on profit', 'Indirect (it lowers net purchases / net sales)', 'Direct (discounts allowed is an expense, discounts received is income)']
      ] },
    { t: 'worked', title: 'Example 1: both discounts at once',
      body: 'Nord buys from the bean supplier: list price $10,000, trade discount 20%, terms “less 2% if paid within 10 days”.\n\nNord pays on day 8. Show the amounts and the entries.',
      steps: [
        'The trade discount of 20% comes straight off: invoice = 10,000 × 80% = **$8,000**. Only 8,000 ever reaches the books; the figure 10,000 does not exist there at all.',
        'On receipt of the goods: Dr Purchases 8,000; Cr Trade payables 8,000.',
        'On day 8 the cash discount of 2% is earned: 8,000 × 2% = **$160**, so the cash paid is 8,000 − 160 = **$7,840**.',
        'Payment entry: Dr Trade payables 8,000; Cr Bank 7,840; Cr Discount received 160.'
      ],
      answer: 'The distinction to hold: a trade discount is removed **before the arithmetic** and never appears in the books; a cash discount is a **separate entry** and must be recorded.' },
    { t: 'prose', title: 'Three people on a cheque',
      body: 'A cheque involves three parties, and Paper 1 likes to shuffle them in a matching question:\n\n- **drawer** — the person who writes the cheque; the money leaves their account;\n- **drawee** — the bank instructed to pay it;\n- **payee** — the person who receives the money.\n\nMemory: the drawer draws it, the drawee is drawn upon, the payee is paid.' },
    { t: 'callout', variant: 'exam', title: 'What to do with a dishonoured cheque',
      body: 'A customer’s cheque comes back from the bank, which means the money was never received. Two things must happen:\n\n1. **Reverse the original receipt**: Dr Trade receivables; Cr Bank.\n2. **Reinstate the debt** and contact the customer. The bank may also charge a fee, recorded separately.\n\n⚠️ A dishonoured cheque is not an irrecoverable debt. It becomes one only when you conclude it will never be paid.' },
    { t: 'callout', variant: 'pitfall', title: 'Common errors',
      body: '① Opening a “discount” account for the trade discount — wrong, it is never recorded.\n② Treating a credit note as evidence of payment — wrong, no cash moves.\n③ Writing a dishonoured cheque off as an irrecoverable debt — wrong, the debt still exists.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'An invoice shows a list price of $2,000, trade discount 10%, terms “less 5% if paid within 30 days”. The customer pays within 20 days. Which discount amounts appear in the seller’s books?',
      a: 'The trade discount of 200 **never enters the books**; the invoice is $1,800. The cash discount is 1,800 × 5% = $90, recorded separately in **discounts allowed** (an expense). Cash received is $1,710.' }
  ]
};

/* ==================== 第 5 章 ==================== */
window.LESSONS_EN[5] = {
  lead: 'Post every transaction straight into the ledger and within a month you will lose your mind. So accounting invented “record the flow first, then summarise and post”. This chapter is those five books.',
  summary: [
    'Five books of prime entry — sales, purchases, sales returns, purchases returns and the cash book; everything else goes in the general journal.',
    'The sales journal records credit sales only; the purchases journal credit purchases of goods only.',
    'Books of prime entry are posted as monthly totals, while personal accounts are still updated item by item.',
    'The cash book is both a book of prime entry and part of the ledger.',
    'Petty cash reimbursement = the amount spent in the period.'
  ],
  blocks: [
    { t: 'prose', title: 'Why an extra layer',
      body: 'Nord makes forty sales a day. Post each one separately and the sales account takes forty lines a day and trade receivables another forty — and you will make mistakes.\n\nWith books of prime entry you write the forty lines in the sales journal by date and post **one daily total**. The ledger stays clean and the work is far quicker.\n\nThis also tells you what a book of prime entry really is: the **staging area for the ledger**, not the ledger itself.' },
    { t: 'table', title: 'The five books of prime entry', head: ['Book', 'What goes in', 'Where people slip'],
      align: ['l', 'l', 'l'],
      rows: [
        ['Sales journal', '**Credit** sales of goods', 'Cash sales do not go here — they go in the cash book'],
        ['Purchases journal', '**Credit** purchases of goods for resale', 'Buying equipment does not go here — it goes in the general journal'],
        ['Sales returns journal', 'Goods returned by customers', 'Also called returns inwards'],
        ['Purchases returns journal', 'Goods returned to suppliers', 'Also called returns outwards'],
        ['Cash book', 'All cash and bank receipts and payments (including cash sales and cash purchases)', 'It is also part of the ledger']
      ] },
    { t: 'callout', variant: 'tip', title: 'If you remember one line, remember this',
      body: '**“Credit goes in its own journal, cash goes in the cash book, everything else goes in the general journal.”**\n\nWhat is “everything else”? Opening entries, correction entries, buying non-current assets, goods taken by the owner, writing off an irrecoverable debt, depreciation... anything that will not fit the four journals above goes into the **general journal**.' },
    { t: 'prose', title: 'Posting: totals, not individual items',
      body: 'At the month end the sales journal total is posted as two entries: **Dr Trade receivables (total) / Cr Sales (total)**.\n\nBut the personal detail cannot be skipped: every customer’s account is still updated item by item, otherwise you do not know who owes what. Hence the rule — **the control account carries the total, the ledger carries the person**.' },
    { t: 'prose', title: 'Why the cash book is different',
      body: 'The cash book is both a book of prime entry and part of the ledger, because it *is* the cash account and the bank account. That is what separates it from the other four, and it is always examined.\n\nAdd discount columns and it becomes the **three-column cash book**: cash, bank and discount.' },
    { t: 'table', title: 'Structure of the three-column cash book', head: ['Debit side (money in)', 'Credit side (money out)'],
      align: ['l', 'l'],
      rows: [
        ['Cash · Bank · Discount allowed', 'Cash · Bank · Discount received'],
        ['Customer pays: Dr Cash/Bank, Dr Discount allowed', 'Pay a supplier: Cr Cash/Bank, Cr Discount received'],
        ['Cash paid into the bank = a contra entry, both accounts are your own', '—']
      ] },
    { t: 'callout', variant: 'pitfall', title: 'A contra entry involves no outside party',
      body: '“Pay 3,000 of cash into the bank” is recorded as: Dr Bank 3,000; Cr Cash 3,000.\n\nBoth accounts belong to the business, so it creates **no income and no expense** and changes no total asset. The money has simply changed pockets.\n\nIn a three-column cash book such an entry appears on the debit side and the credit side at once, which is why it never enters the discount columns.' },
    { t: 'prose', title: 'Petty cash: the imprest system',
      body: 'Small payments — a taxi, pens, tape — would swamp the cash book, so a **petty cash** float is set up under a named custodian.\n\nThe rule is simple: **whatever the float is, it stays at that figure.** Spend some of it and you restore exactly what was spent.' },
    { t: 'worked', title: 'Example 1: reimbursing petty cash',
      body: 'Nord’s imprest is $500. This month’s payments: courier $80, cleaning materials $120, staff tea $60, stationery $40. Cash counted at the month end is $200.\n\nHow much is reimbursed, and what do the books show afterwards?',
      steps: [
        'Check: 500 − 80 − 120 − 60 − 40 = 200, which agrees with the cash counted, so the record is complete.',
        'Total spent this period = 80 + 120 + 60 + 40 = **$380**.',
        'Reimbursement = the amount spent = **$380** (not 500).',
        'After reimbursement: 200 + 380 = 500, back to the imprest. Entry: Dr the various expenses 380; Cr Cash 380.'
      ],
      answer: 'Hold on to this: **you restore what was spent, not the float.** It is the only calculation in the chapter and the only trap.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'This month Nord has credit sales of $52,000, cash sales of $8,000, credit purchases of goods of $31,000 and equipment bought for cash of $6,000. What are the month’s totals in the sales journal and the purchases journal?',
      a: 'Sales journal = **$52,000** (credit sales only; the 8,000 of cash sales goes in the cash book). Purchases journal = **$31,000** (credit purchases of goods only; the 6,000 of equipment goes in the general journal).' }
  ]
};

/* ==================== 第 6 章 ==================== */
window.LESSONS_EN[6] = {
  lead: 'The books are written — how do you know they are right? The trial balance is the first checkpoint. It is useful, but its limits are far narrower than most people assume.',
  summary: [
    'The trial balance tests whether total debits equal total credits, not whether the books are correct.',
    'One-sided errors are found; two-sided errors (omission, principle, commission, reversal, compensating) are not.',
    'When it does not agree, the difference goes to a suspense account, on the side with the smaller total.',
    'The suspense account must end at nil.'
  ],
  blocks: [
    { t: 'prose', title: 'What it actually tests',
      body: 'A trial balance lists every account balance in a debit column and a credit column, and asks whether the two totals agree.\n\nThe logic is plain: double entry demands equal debits and credits on every transaction, so the total of all debits must equal the total of all credits. If they do not, **something has been entered on one side only**.\n\nBut the converse fails: **equal totals do not prove the books are right**.' },
    { t: 'table', title: 'What it will and will not reveal', head: ['Revealed (balance broken)', 'Not revealed (still balances)'],
      align: ['l', 'l'],
      rows: [
        ['A debit entered with no credit, or the reverse', 'A transaction left out entirely'],
        ['Different amounts on the two sides of one entry', 'Both sides wrong by the same wrong amount'],
        ['A casting error, too much or too little', 'Right type of account, wrong person (commission)'],
        ['A one-sided posting error', 'An asset recorded as an expense (principle)'],
        ['—', 'Debit and credit completely reversed'],
        ['—', 'Two errors that cancel each other out (compensating)']
      ] },
    { t: 'callout', variant: 'tip', title: 'One sentence to remember',
      body: '**“A one-sided error the trial balance catches; a two-sided error it knows nothing about.”**\n\nTo decide whether an error will be found, ask one question: does it hit both sides at once, by the same amount?' },
    { t: 'prose', title: 'Where the difference goes: the suspense account',
      body: 'When the trial balance will not agree, do not start hunting. The accountant’s move is to put the difference into a **suspense account** so that the trial balance agrees, and investigate afterwards.\n\nThere is one rule: **the difference goes on the side with the smaller total**. Debits 80,000 and credits 79,600 — credits are 400 short, so credit the suspense account with 400.\n\nThe suspense account is a temporary basket. Once each cause is found, the amounts are transferred out one by one and the **closing balance must be nil**. A balance left over means you have not finished looking.' },
    { t: 'table', title: 'Nord’s trial balance at the year end (extract)', head: ['Account', 'Debit Dr', 'Credit Cr'],
      align: ['l', 'r', 'r'],
      rows: [
        ['Equipment', '30,000', ''],
        ['Accumulated depreciation', '', '5,400'],
        ['Inventory', '15,000', ''],
        ['Trade receivables', '52,000', ''],
        ['Bank', '69,400', ''],
        ['Trade payables', '', '60,000'],
        ['Accrued expenses', '', '2,000'],
        ['Bank loan', '', '20,000'],
        ['Capital', '', '50,000'],
        ['Drawings', '12,000', ''],
        ['Sales', '', '420,000'],
        ['Purchases', '253,000', ''],
        ['Purchases returns', '', '3,000'],
        ['Total expenses', '126,000', ''],
        [{ v: 'Totals', c: 'b' }, { v: '557,400', c: 'b' }, { v: '560,400', c: 'b' }]
      ],
      cls: ['', '', '', '', '', '', '', '', '', '', '', '', '', 'total'],
      notes: 'The two sides differ by 3,000 on purpose, to demonstrate a trial balance that does not agree. In a real question you would credit the suspense account with the difference and then go and find the cause.' },
    { t: 'callout', variant: 'exam', title: 'How to answer it in the exam',
      body: 'Paper 2 often asks: “Does a trial balance that agrees mean the ledger is free from error? Illustrate your answer.”\n\nThe marking shape: **if it does not agree there is certainly an error; if it does agree there may still be one** — then give two or three error types that leave the balance intact (omission, principle, commission, complete reversal). “No” on its own earns nothing; you must give examples.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'Which of these leaves the trial balance out of balance: recording a $600 repair in the “motor expenses” account instead of adding it to the “motor vehicle” account, or recording that $600 repair on the debit side only?',
      a: 'The second. The first is an error of principle — both entries are on the debit side for the same amount, so the trial balance still agrees. The second records one side only, so debits and credits differ and the trial balance cannot agree.' }
  ]
};

/* ==================== 第 7 章 ==================== */
window.LESSONS_EN[7] = {
  lead: 'Finding an error is only the start; putting it right is the skill. This chapter corrects all six error types with journal entries — and then works out what the corrected profit actually is.',
  summary: [
    'Decide first whether the trial balance is broken; that decides whether suspense is involved.',
    'Six errors leave the balance intact: omission, commission, principle, original entry, reversal, compensating.',
    'A complete reversal is corrected by twice the difference.',
    'Once a principle error is put right, charge the depreciation before recalculating profit.'
  ],
  blocks: [
    { t: 'prose', title: 'Classify first, then write',
      body: 'Do not reach for the journal the moment you see an error. Ask one question first: **has it broken the trial balance?**\n\n- **It has** (one-sided error, wrong amount, casting error) → the correction passes through the **suspense account**;\n- **It has not** (both sides wrong together) → **no suspense account**; go straight to a correction entry.\n\nGet this judgement wrong and everything after it is wrong.' },
    { t: 'table', title: 'The six error types at a glance', head: ['Type of error', 'Example', 'Affects the trial balance?'],
      align: ['l', 'l', 'l'],
      rows: [
        ['Error of omission', 'An invoice is not recorded at all', 'No'],
        ['Error of commission', 'Entered in B’s account instead of A’s', 'No'],
        ['Error of principle', 'A machine bought is recorded as repairs', 'No'],
        ['Error of original entry', '900 is recorded as 90 on both sides', 'No'],
        ['Error of complete reversal', 'Should be Dr cash Cr sales; written the other way round', 'No'],
        ['Compensating errors', 'Debits overcast by 200 and credits overcast by 200', 'No'],
        ['One-sided / unequal amounts', 'Debit only, or different amounts on the two sides', '**Yes**']
      ] },
    { t: 'callout', variant: 'mnemonic', title: 'Six words to hold',
      body: '**Omission, commission, original entry, reversal, compensating, principle.** All six leave the trial balance **undisturbed**. The first five only misplace an amount; the sixth, principle, distorts profit outright.' },
    { t: 'worked', title: 'Example 1: three corrections, three ways of thinking',
      body: 'Nord finds three errors:\n\n① Rent of 4,000 paid — the debit went to rent, the credit was never made.\n② Amigo repaid 1,500 — entered in Ben’s account by mistake.\n③ A coffee machine bought for 30,000 was recorded as repairs.\n\nShow the correction for each.',
      steps: [
        '① A one-sided error, so the trial balance is out. Correction: Dr Suspense 4,000; Cr Cash 4,000 — the suspense account gives the difference back and the missing credit is then complete.',
        '② No effect on the trial balance. Correction: Dr Ben 1,500; Cr Amigo 1,500. Both are trade receivables, so the total is unchanged; only the person changes.',
        '③ No effect on the trial balance, but a serious effect on profit. Correction: Dr Coffee machine 30,000; Cr Repairs 30,000. Expenses fall by 30,000 and assets rise by 30,000.'
      ],
      answer: 'The decision chain: **is the balance broken → does it go through suspense → which statement lines move.** Three steps and the answer writes itself.' },
    { t: 'prose', title: 'How profit moves after the corrections',
      body: 'This is where the Paper 2 marks are won. For every correction ask: which line of the income statement does it touch?\n\n- An expense **overstated** → profit **understated** → **add it back**;\n- Income **understated** → profit **understated** → **add it back**;\n- Reverse the direction and you subtract.\n\nOne warning: if the item misposted was an **asset** (a machine, say), then once it is back among the assets the year’s depreciation must be charged as well — and plenty of answers lose the mark exactly here.' },
    { t: 'worked', title: 'Example 2: computing the corrected profit',
      body: 'Reported profit $50,000. Later it is found that:\n\n① A machine bought for $20,000 was recorded as repairs;\n② A sale of $2,000 was omitted entirely;\n③ Closing inventory was overstated by $3,000.\n\nFind the corrected profit (ignore depreciation).',
      steps: [
        '① Expenses overstated by 20,000 → profit understated by 20,000 → **add back 20,000**.',
        '② Income understated by 2,000 → profit understated by 2,000 → **add back 2,000**.',
        '③ Closing inventory overstated by 3,000 → cost of sales understated by 3,000 → profit overstated by 3,000 → **deduct 3,000**.',
        'Corrected profit = 50,000 + 20,000 + 2,000 − 3,000 = **$69,000**.'
      ],
      answer: 'Every line needs a “because”: an expense error, an income error, or a cost of sales error. Figures with no reasons earn no method marks.' },
    { t: 'callout', variant: 'pitfall', title: 'Two places the marks go missing',
      body: '① **A complete reversal**: the correction is **twice** the difference, because the account is sitting in the wrong direction and has to cross zero to reach the right one.\n\n② **Depreciation forgotten after a principle error**: once the machine is moved out of expenses and back into assets, the year’s depreciation must be dealt with too, or the profit is still wrong.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'A sale of $900 was recorded as $90 on both the debit and the credit side. What type of error is this, does it affect the trial balance, and how is it corrected?',
      a: 'An **error of original entry**: the same wrong amount on both sides, so the trial balance still agrees. Correct it by entering the difference of $810: Dr Trade receivables 810; Cr Sales 810.' }
  ]
};

/* ==================== 第 8 章 ==================== */
window.LESSONS_EN[8] = {
  lead: 'At the month end your bank figure and the bank’s differ by a couple of thousand. Usually nobody is wrong — some of the money is simply still in transit. This chapter explains every difference, line by line.',
  summary: [
    'The differences come from different timing of entry, not from errors.',
    'Update the cash book first (bank has recorded, business has not), then prepare the reconciliation (business has recorded, bank has not).',
    'Deduct unpresented cheques from the bank balance; add uncredited deposits to it.',
    'Debits and credits are the other way round on a bank statement.',
    'A credit balance in the bank column is an overdraft — a current liability.'
  ],
  blocks: [
    { t: 'prose', title: 'Why the two sides differ',
      body: 'You and the bank each keep a record, but **you write things down at different moments**. The differences run in only two directions:\n\n**① The bank has recorded it, the business has not** (the business must update its records)\nBank charges, bank interest, a customer paying straight into the account, a standing order, a dishonoured cheque. The bank knew first; you do not yet.\n\n**② The business has recorded it, the bank has not** (dealt with in the reconciliation only)\nUnpresented cheques — you wrote the cheque and have already reduced your record, but the payee has not presented it — and uncredited deposits, where you have paid money in and the bank has not yet credited it.' },
    { t: 'callout', variant: 'tip', title: 'The order is the whole question',
      body: '**Step one: update the cash book** with the items the bank has recorded but the business has not.\n**Step two: prepare the reconciliation** for the items the business has recorded but the bank has not.\n\nDo it the other way round and both figures go wrong. The order carries its own marks in the mark scheme.' },
    { t: 'callout', variant: 'analogy', title: 'Why you cannot simply alter the bank balance',
      body: 'An unpresented cheque is not an error — the cheque really was written and you really do owe the money. The payee simply has not banked it yet.\n\nSo you cannot delete it; you can only **explain it in the reconciliation**: the bank statement balance less this cheque equals the money actually available to you. The reconciliation is an **explanatory statement**, not a book of entry.' },
    { t: 'table', title: 'Five kinds of item, five treatments', head: ['Item', 'Who has not recorded it', 'Treatment'],
      align: ['l', 'l', 'l'],
      rows: [
        ['Bank charges, interest', 'The business', '**Update the cash book** (credit bank)'],
        ['A customer pays in directly, a standing order', 'The business', '**Update the cash book**'],
        ['Dishonoured cheque', 'The business', '**Update the cash book** (reverse the receipt)'],
        ['Unpresented cheques', 'The bank', 'In the reconciliation: **deduct from the bank balance**'],
        ['Uncredited deposits', 'The bank', 'In the reconciliation: **add to the bank balance**']
      ] },
    { t: 'worked', title: 'Example 1: a full run-through',
      body: 'At 31 December Nord’s cash book shows a bank debit balance of $12,000 and the bank statement shows $13,450.\n\nInvestigation finds:\n① the bank collected a customer’s payment of $450, not yet in the business’s records;\n② bank charges of $100, not recorded;\n③ cheques drawn but not yet presented, $1,800;\n④ cash paid in but not yet credited by the bank, $700.\n\nUpdate the cash book and prepare the reconciliation.',
      steps: [
        'Step one, update the cash book: +450 (collection) − 100 (charges) = +350. Revised balance = 12,000 + 350 = **$12,350**.',
        'Step two, the reconciliation, starting from the bank statement balance: 13,450.',
        'Add: uncredited deposits 700 → 14,150.',
        'Deduct: unpresented cheques 1,800 → **12,350**.',
        'The two figures agree; the reconciliation is complete.'
      ],
      answer: 'Fix the order in your head: **correct your own record first, then explain the bank’s.** The two closing figures must be equal; if they are not, an item has been left out.' },
    { t: 'prose', title: 'Two instructions that are easily confused',
      body: '**Standing order**: you instruct the bank to pay a fixed amount to a named party, the rent each month for instance. The amount is fixed and **you initiate it**.\n\n**Direct debit**: you authorise the other party to collect from your account on agreed dates, and the amount may vary. **They initiate it**.\n\nThe business usually has not recorded either in time, so both **update the cash book**.' },
    { t: 'callout', variant: 'pitfall', title: 'Three certain mistakes',
      body: '① Copying the debit and credit direction straight from the bank statement — that reverses it. A credit on a bank statement is money you paid in.\n② Adding unpresented cheques into the cash book — that deducts them twice.\n③ Forgetting the overdraft: if the cash book bank column carries a **credit** balance, it is a current liability, not a negative asset.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'The cash book shows a bank debit balance of $5,000 and the bank statement shows $6,200. Unpresented cheques are $1,500, bank charges of $80 are unrecorded and the bank has collected $220 not yet recorded. What is the updated cash book balance?',
      a: 'Update the cash book first: −80 + 220 = +140, so the balance is **$5,140**. That is the correct book figure once the “bank has recorded it, the business has not” items have been dealt with.' }
  ]
};

/* ==================== 第 9 章 ==================== */
window.LESSONS_EN[9] = {
  lead: 'With eighty customers, how do you confirm within one month that the sales ledger is right? Answer: stop looking at eighty and look at one.',
  summary: [
    'A control account summarises a whole ledger and is used to check its accuracy.',
    'Sales ledger control account: debit for increases in receivables, credit for receipts, returns, discounts and write-offs.',
    'The purchases ledger control account is the mirror image.',
    'A difference must be traced to its cause, never balanced away.'
  ],
  blocks: [
    { t: 'prose', title: 'The control account is the ledger’s representative',
      body: 'The sales ledger control account gathers the balances of all customer accounts into a single figure. Its job is **verification**:\n\nIf “control account balance” ≠ “total of the individual customer balances”, there is an error somewhere in that ledger.\n\nIt is not part of double entry; it is an **independent checking device**. That is also why it does not affect the trial balance.' },
    { t: 'table', title: 'Structure of the sales ledger control account', head: ['Debit (receivables increase)', 'Credit (receivables decrease)'],
      align: ['l', 'l'],
      rows: [
        ['Opening balance (customers owe us)', 'Cash received from customers'],
        ['Credit sales for the period', 'Sales returns'],
        ['Payments reversed (dishonoured cheques)', 'Discounts allowed'],
        ['—', 'Irrecoverable debts written off'],
        ['—', 'Closing balance (carried down)']
      ] },
    { t: 'callout', variant: 'tip', title: 'The purchases control account is the mirror image',
      body: 'The purchases ledger control account records **payables**: credit for “we owe suppliers more” (credit purchases), debit for “we have paid” (payments, returns, discounts received).\n\nOne line: **receivables live on the debit side, payables on the credit side.** The two accounts are exact mirrors.' },
    { t: 'worked', title: 'Example 1: closing receivables',
      body: 'Sales ledger control account: opening debit balance $25,000; credit sales $80,000; goods returned by customers $3,000; cash received $68,000; irrecoverable debts written off $2,000; discounts allowed $1,000. Find the closing balance.',
      steps: [
        'Debit total: 25,000 + 80,000 = **105,000**.',
        'Credit total: 3,000 + 68,000 + 2,000 + 1,000 = **74,000**.',
        'Closing balance = 105,000 − 74,000 = **$31,000**, a debit balance — 31,000 is still to be collected.',
        'That figure goes into the statement of financial position as trade receivables.'
      ],
      answer: 'The write-off sits on the **credit** side because it reduces receivables. This is the direction people most often reverse.' },
    { t: 'prose', title: 'Set-off: customer and supplier at once',
      body: 'Sometimes the same company both sells to you and buys from you. The two balances can then be **set off**: cancel the smaller one and settle only the difference.\n\nSuppose you owe them 5,000 and they owe you 8,000. After a set-off of 5,000 your debt is cleared and they owe you only 3,000.\n\nThe entry is made in both control accounts, for the **smaller** of the two amounts.' },
    { t: 'callout', variant: 'exam', title: 'When the two do not agree',
      body: 'If the control account and the ledger disagree you must **never** push the difference into the suspense account and move on — that would hide the error.\n\nDo it properly: check item by item, find the cause (omission, wrong amount, wrong account, duplication), and correct each one separately.\n\nPaper 2 often hands you a list of differences and asks what to do with each.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'The sales ledger control account closes at $40,000 debit but the customer accounts total only $38,500. What could the $1,500 difference be?',
      a: 'Possibly a credit sale entered in the control account but not in a customer’s account; a receipt entered in a customer’s account but not in the control account; or a wrong amount in the ledger. Each must be traced and corrected separately — the difference cannot simply be forced away.' }
  ]
};

/* ==================== 第 10 章 ==================== */
window.LESSONS_EN[10] = {
  lead: 'Both are spending. Some of it turns into an asset, some goes straight to expenses — and get the split wrong and profit is wrong. This is the most underrated exam point in the book.',
  summary: [
    'Capital expenditure makes an asset more capable or longer-lived, and is recorded as an asset.',
    'Revenue expenditure only maintains the status quo and is charged to expenses this year.',
    'Capital receipts never enter the income statement; only the profit or loss on disposal does.',
    'When a misclassification is corrected, do not forget the depreciation.'
  ],
  blocks: [
    { t: 'prose', title: 'One test is enough',
      body: 'Ask one question: **has this spending made the asset more capable, or longer-lived?**\n\n- Yes → **capital expenditure**: record it as an asset and depreciate it over its life;\n- No, it merely keeps things as they are → **revenue expenditure**: charge it to expenses this year.' },
    { t: 'table', title: 'How to tell them apart', head: ['Capital expenditure', 'Revenue expenditure'],
      align: ['l', 'l'],
      rows: [
        ['Buying premises, machinery, vehicles', 'Rent, electricity, wages'],
        ['Replacing the core component of an old machine, raising its capacity', 'Routine servicing of a machine'],
        ['Adding a floor to the shop', 'Repainting the shop, mending a pipe'],
        ['Carriage, installation and testing of new equipment', 'Day-to-day office supplies']
      ] },
    { t: 'callout', variant: 'analogy', title: 'The van analogy',
      body: 'Buy a delivery van → capital (you own one more asset).\nFit it with a bigger engine so it carries twice the load → capital (the asset is more capable).\nChange its oil and tyres → revenue (it merely keeps running).\n\nThe line is not drawn at “how much was spent” but at **whether the asset was upgraded**.' },
    { t: 'prose', title: 'The same split on the income side',
      body: '**Capital receipts** do not come from trading: selling an old machine, the owner putting in more capital, raising a long-term loan. They never enter the income statement.\n\n**Revenue receipts** come from trading: selling goods, providing services. They do enter the income statement.\n\nThe classic mistake is treating “money from selling an old machine” as income. Only the **profit or loss on disposal** goes to the income statement; the capital sum is not income.' },
    { t: 'worked', title: 'Example 1: what a misclassification does',
      body: 'Nord buys a coffee machine for $30,000 and the accounts clerk records it as repairs. Profit for the year was $42,000. The machine is depreciated straight-line over 5 years, residual value $3,000.\n\nFind the correct profit for the year.',
      steps: [
        'As recorded, expenses are overstated by 30,000 → profit understated by 30,000.',
        'The correct treatment: 30,000 is an asset, and only this year’s depreciation is charged.',
        'Annual depreciation = (30,000 − 3,000) ÷ 5 = **5,400**.',
        'Correct profit = 42,000 + 30,000 − 5,400 = **$66,600**.'
      ],
      answer: 'Note the last step: once the spending goes back into assets, **the depreciation must be charged**. Adding back 30,000 and forgetting the depreciation is the standard wrong answer to this question.' },
    { t: 'callout', variant: 'exam', title: 'Answer template',
      body: 'Asked for “the effect of the misclassification”, write two paragraphs:\n\n**Income statement**: expenses overstated/understated by X, so profit for the year is understated/overstated by X (less this year’s depreciation where relevant).\n**Statement of financial position**: non-current assets understated/overstated by X, accumulated depreciation moves with them, and equity moves with profit.\n\nAnswer only the income statement and you cap yourself at half marks.' },
    { t: 'terms' },
    { t: 'checkpoint', q: '$8,000 is spent fitting refrigeration to the business’s own van so that it can carry fresh produce and take on new work. Is this capital or revenue expenditure, and why?',
      a: '**Capital expenditure.** It raises the asset’s capacity and range of use and brings future economic benefit, so it is added to the cost of the van and depreciated over its life rather than charged in full this year.' }
  ]
};

/* ==================== 第 11 章 ==================== */
window.LESSONS_EN[11] = {
  lead: 'A 30,000 coffee machine cannot be charged as a 30,000 expense in one year. Depreciation spreads it across the years it works for — that is what matching means.',
  summary: [
    'Depreciation is cost allocation — not a cash outflow, and not a fall in market value.',
    'Straight-line = (cost − residual value) ÷ life; reducing balance = carrying amount × percentage.',
    'Accumulated depreciation is a deduction from the asset, not an asset in its own right.',
    'Profit or loss on disposal = proceeds − carrying amount on the date of disposal.'
  ],
  blocks: [
    { t: 'prose', title: 'What depreciation really is',
      body: 'Depreciation is **cost allocation**: the cost of an asset is spread over the periods that use it. It serves two concepts at once — **matching** (the cost sits in the same period as the income it helped earn) and **prudence** (assets are not overstated).\n\nThree popular misunderstandings, all of them examined:\n\n1. ❌ Depreciation is saving up to replace the asset → wrong, it generates no cash.\n2. ❌ Depreciation shows the asset falling in market value → wrong, it is allocation, not valuation.\n3. ❌ Depreciation is only charged when the asset is sold → wrong, it is charged every year.' },
    { t: 'prose', title: 'Two methods, one crucial difference',
      body: '**Straight-line**: the same charge every year. Formula = (cost − residual value) ÷ useful life. It suits assets used evenly from year to year.\n\n**Reducing balance**: a fixed percentage of the **carrying amount** each year. Heavy early, light later — it suits assets that lose value fastest when new (vehicles, computers).\n\nThe difference is the base: straight-line uses “cost − residual value”; reducing balance uses the **carrying amount**.' },
    { t: 'worked', title: 'Example 1: three years under both methods',
      body: 'Nord’s coffee machine costs $30,000, has an expected life of 5 years and a residual value of $3,000.\n\nCalculate the depreciation charge for each of the first three years under straight-line and under reducing balance at 40%.',
      steps: [
        '**Straight-line**: (30,000 − 3,000) ÷ 5 = **$5,400 a year**. All three years are 5,400, cumulative 16,200, carrying amount 13,800.',
        '**Reducing balance** year 1: 30,000 × 40% = **12,000**; carrying amount 18,000.',
        'Year 2: 18,000 × 40% = **7,200**; carrying amount 10,800.',
        'Year 3: 10,800 × 40% = **4,320**; carrying amount 6,480.'
      ],
      answer: 'Compare: straight-line takes 16,200 over three years, reducing balance takes 23,520. Reducing balance hurts early, and it tracks the real loss of value on vehicles and electronic equipment far better.' },
    { t: 'callout', variant: 'pitfall', title: 'The commonest reducing-balance error',
      body: 'Plenty of people compute year 2 as (30,000 − 12,000 − 3,000) × 40% — **wrong**.\n\nThe base is simply **last year’s carrying amount** (cost − accumulated depreciation); the residual value is **not** deducted. The residual value only tells you when to stop charging depreciation.' },
    { t: 'prose', title: 'Disposal: what happens in the books when an asset is sold',
      body: 'Selling an asset means clearing three things at once — **cost**, **accumulated depreciation** and **the money received** — and the difference is the profit or loss on disposal.\n\nA temporary **disposal account** is opened and everything is posted into it. The balance is then transferred to the income statement —\n\n**Profit or loss on disposal = proceeds − carrying amount** (not proceeds − original cost).' },
    { t: 'worked', title: 'Example 2: profit on disposal',
      body: 'After 3 years the coffee machine is sold for $15,000. Cost $30,000, accumulated depreciation $16,200. Find the profit or loss on disposal and write the entries.',
      steps: [
        'Carrying amount = 30,000 − 16,200 = **$13,800**.',
        'Proceeds = 15,000. Profit on disposal = 15,000 − 13,800 = **+$1,200**.',
        'Transfer the cost out: Dr Disposal 30,000; Cr Equipment 30,000.',
        'Transfer the accumulated depreciation out: Dr Accumulated depreciation 16,200; Cr Disposal 16,200.',
        'Record the proceeds: Dr Cash 15,000; Cr Disposal 15,000. The disposal account now has a credit balance of 1,200, transferred to the income statement.'
      ],
      answer: 'One line to keep: **profit on disposal compares proceeds with the carrying amount, not with the original cost.**' },
    { t: 'table', title: 'How it appears in the statement of financial position', head: ['Item', 'Amount'],
      align: ['l', 'r'],
      rows: [
        ['Non-current assets: equipment at cost', '$30,000'],
        ['Less: accumulated depreciation', '($5,400)'],
        [{ v: 'Carrying amount', c: 'b' }, { v: '$24,600', c: 'b' }]
      ], cls: ['', 'total'] },
    { t: 'terms' },
    { t: 'checkpoint', q: 'Equipment costs $50,000, accumulated depreciation is $38,000 and it is sold for $15,000. What is the profit or loss on disposal? And if the proceeds were only $10,000?',
      a: 'Carrying amount = 50,000 − 38,000 = $12,000. Proceeds of 15,000 → a **profit** of $3,000; proceeds of 10,000 → a **loss** of $2,000.' }
  ]
};

/* ==================== 第 12 章 ==================== */
window.LESSONS_EN[12] = {
  lead: 'December’s electricity is paid in January. Is it this year’s cost or next year’s? This chapter lives in the gap between when the money moves and when the cost belongs.',
  summary: [
    'Accruals: record an item in the period it belongs to, not the period the money moves.',
    'Prepaid expenses and accrued income are assets; accrued expenses and prepaid income are liabilities.',
    'After the year-end adjustment, remember the reversal entry in the following year.',
    'A year-end adjustment moves the income statement and the statement of financial position together.'
  ],
  blocks: [
    { t: 'prose', title: 'Accruals: the books follow the event, not the money',
      body: 'The underlying rule is the **accruals concept**: income and expenses are recorded in the period they **belong to**, not the period in which the money moves.\n\nThat creates four cross-period situations. There is one test: **did the event happen this period, and did the money move this period?**' },
    { t: 'table', title: 'Four situations, one table', head: ['', 'Money already paid / received', 'Money not yet paid / received'],
      align: ['l', 'l', 'l'],
      rows: [
        ['**Expense**', 'Prepaid expense → an **asset** (not used up this year)', 'Accrued expense → a **liability** (used this year, unpaid)'],
        ['**Income**', 'Prepaid income → a **liability** (received before it is earned)', 'Accrued income → an **asset** (earned, not yet received)']
      ] },
    { t: 'callout', variant: 'mnemonic', title: 'Memory hook',
      body: '**“A prepaid expense is an asset, prepaid income a liability; an accrued expense is a liability, accrued income an asset.”**\n\nWhy? “Prepaid expense / accrued income” means **you hold a right to a benefit you have not yet had** (an asset); “prepaid income / accrued expense” means **you still owe something** (a liability).' },
    { t: 'worked', title: 'Example 1: splitting insurance',
      body: 'At the start of the year Nord has prepaid insurance of $1,200 (paid last year, relating to this year). During the year it pays a further $3,600, covering 9 months of this year and 3 months of next year.\n\nFind this year’s insurance expense and the prepayment at the year end.',
      steps: [
        'The 3,600 paid covers 12 months, so per month = 3,600 ÷ 12 = **300**.',
        'The part belonging to this year: 9 months × 300 = **2,700**.',
        'The 1,200 prepaid at the start of the year belongs entirely to this year and must be charged too.',
        'This year’s expense = 1,200 + 2,700 = **$3,900**; prepaid at the year end = 3 × 300 = **$900** (an asset).'
      ],
      answer: 'The key is to look at “prepaid at the start” and “paid this year” separately and then split by month. Do not put the whole 3,600 through this year.' },
    { t: 'worked', title: 'Example 2: an accrued expense',
      body: 'Electricity and water paid during the year $7,000; at the year end a further $800 relates to this year but is unpaid. Show the effect on the statements and the entries.',
      steps: [
        'Income statement: this year’s expense = 7,000 + 800 = **$7,800**.',
        'Statement of financial position: a new liability, accrued expenses, of **$800**.',
        'Adjusting entry: Dr Electricity and water 800; Cr Accrued expenses 800.',
        'When it is actually paid next year: Dr Accrued expenses 800; Cr Bank 800 — the liability is cleared.'
      ],
      answer: 'The last step is the one people skip: **without that reversal, next year’s expense is counted twice.**' },
    { t: 'callout', variant: 'pitfall', title: 'Three frequent errors',
      body: '① Treating prepaid income as this year’s income — wrong, it is still a liability.\n② Forgetting next year’s reversal entry — which double counts the expense.\n③ Reversing the asset/liability nature of accruals and prepayments — use the cross table and you cannot go wrong.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'A business receives $24,000 of rent this year, of which $6,000 relates to the first quarter of next year. How much rent income is recognised this year, and how is the $6,000 treated in the statement of financial position?',
      a: 'This year’s income = 24,000 − 6,000 = **$18,000**. The remaining $6,000 is **prepaid income**, shown as a **current liability**, because the business still owes the tenant next year’s use of the property.' }
  ]
};

/* ==================== 第 13 章 ==================== */
window.LESSONS_EN[13] = {
  lead: 'Some money will certainly never arrive; some might not. The first is an irrecoverable debt, the second an allowance — two things, two treatments, and exams test exactly that gap.',
  summary: [
    'An irrecoverable debt is a certain loss — write it off and charge it as an expense.',
    'An allowance for irrecoverable debts is an estimate, a percentage of receivables, and a deduction from receivables.',
    'Only the movement in the allowance goes to the income statement, never the full amount.',
    'Recovering a debt written off earlier increases this year’s profit.'
  ],
  blocks: [
    { t: 'prose', title: 'Irrecoverable debts: once certain, write it off',
      body: 'The customer is bankrupt or has disappeared and the money will certainly never come → the receivable must leave the books and an expense is recognised.\n\nEntry: **Dr Irrecoverable debts (expense); Cr Trade receivables**.\n\nIt hits both statements: a new expense in the income statement, a smaller asset in the statement of financial position.' },
    { t: 'prose', title: 'An allowance: when it is uncertain, estimate',
      body: 'Experience says a percentage of receivables will never pay. So an **allowance** is provided, bringing the risk forward — this is the **prudence concept** at work.\n\nThree things to notice:\n\n1. It is an **estimate**, not a known loss;\n2. It is a **deduction from trade receivables**; the original receivable account is untouched;\n3. Only the **movement** is charged to the income statement each year.' },
    { t: 'callout', variant: 'tip', title: 'What “only the movement” means',
      body: 'Suppose receivables at the year end are $40,000 and the policy is 5% → the allowance should be $2,000. The allowance brought forward is $1,200.\n\nThis year only 2,000 − 1,200 = **$800** is charged to the income statement.\n\nIf the allowance falls (because receivables have fallen), the difference is **income** in the income statement.\n\n❌ Wrong: charging the full 2,000 every year. That double counts.' },
    { t: 'worked', title: 'Example 1: three steps to the figure',
      body: 'In June 2027 Nord’s trade receivables are $40,000 and the allowance brought forward is $1,200. Policy is 5% of the receivables balance. During the month a debt of $600 is written off as irrecoverable, and $200 is recovered from a debt written off in an earlier year.\n\nFind the amount relating to irrecoverable debts to be charged to the income statement.',
      steps: [
        'Receivables after the write-off: 40,000 − 600 = **$39,400**.',
        'Allowance required at the year end = 39,400 × 5% = **$1,970**.',
        'Movement in the allowance = 1,970 − 1,200 = **+$770** (an increase, so an expense).',
        'The write-off of 600 is an expense too; the 200 recovered is income (a reduction of the expense).',
        'Net charge = 600 + 770 − 200 = **$1,170**.'
      ],
      answer: 'The order matters: **write the debt off first, then set the allowance on what is left.** Reverse the order and the allowance figure is wrong.' },
    { t: 'table', title: 'How it appears in the statement of financial position', head: ['Item', 'Amount'],
      align: ['l', 'r'],
      rows: [
        ['Trade receivables', '$40,000'],
        ['Less: allowance for irrecoverable debts', '($1,970)'],
        [{ v: 'Net trade receivables', c: 'b' }, { v: '$38,030', c: 'b' }]
      ], cls: ['', 'total'] },
    { t: 'callout', variant: 'pitfall', title: 'Recording a recovery',
      body: 'A debt written off in an earlier period is paid after all. Two presentations, both accepted:\n\n**Method A (two steps)**: restore the receivable — Dr Trade receivables, Cr Irrecoverable debts; then record the cash — Dr Cash, Cr Trade receivables.\n**Method B (one step)**: Dr Cash, Cr Irrecoverable debts recovered (as income).\n\nEither way the effect is **a higher profit for the year**.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'Receivables at the year end are $60,000, the allowance brought forward is $2,000 and the policy is 4%. What allowance expense goes to the income statement?',
      a: 'Allowance required = 60,000 × 4% = $2,400; the charge for the year = 2,400 − 2,000 = **$400**. Only the movement is charged.' }
  ]
};

/* ==================== 第 14 章 ==================== */
window.LESSONS_EN[14] = {
  lead: 'That 150,000 of stock in the warehouse — what is it actually worth? A simple-looking question that moves profit and assets at the same time, and carries on into next year.',
  summary: [
    'Inventory is valued at the lower of cost and net realisable value.',
    'Cost of sales = opening inventory + net purchases + carriage inwards − closing inventory.',
    'Carriage inwards is part of cost; carriage outwards is an expense.',
    'An error in closing inventory misstates this year’s profit, this year’s assets and next year’s profit.'
  ],
  blocks: [
    { t: 'prose', title: 'Two rules',
      body: '**Rule one: the lower of cost and net realisable value.**\nCost is what you paid; NRV is “what it should sell for, less the costs still to be incurred to finish and sell it”. Take the lower — prudence again: recognise the fall, ignore the rise.\n\n**Rule two: the cost of sales formula.**\nOpening inventory + net purchases + carriage inwards − closing inventory = cost of sales.' },
    { t: 'callout', variant: 'pitfall', title: 'Carriage inwards vs carriage outwards',
      body: '**Carriage inwards** brings bought goods to the shop: **added to the cost of purchases** and therefore to cost of sales.\n**Carriage outwards** delivers goods to the customer: a **selling expense**, further down the income statement.\n\nOne preposition apart, completely different places. This is the chapter’s number-one trap.' },
    { t: 'worked', title: 'Example 1: Nord’s cost of sales',
      body: 'Opening inventory $12,000; purchases $253,000; purchases returns $3,000; carriage inwards $2,000; closing inventory $15,000. Find the cost of sales.',
      steps: [
        'Net purchases = 253,000 − 3,000 = **$250,000**.',
        'Opening 12,000 + net purchases 250,000 + carriage inwards 2,000 = **$264,000** (goods available for sale).',
        'Deduct closing inventory 15,000.',
        'Cost of sales = **$252,000**.'
      ],
      answer: 'Now put sales in: 420,000 − 252,000 = gross profit 168,000, a 40% margin. That line is the doorway into Chapter 15.' },
    { t: 'prose', title: 'Valuation methods: FIFO and AVCO',
      body: '**FIFO**: assume that the oldest goods are sold first, so closing inventory is the newest batch. When prices rise, closing inventory is higher, cost of sales lower and profit higher.\n\n**AVCO**: a new average unit cost is calculated after each purchase, and that average is used, so movements are smoother.\n\nThe syllabus stresses the **calculations** for FIFO and AVCO rather than the theoretical argument.' },
    { t: 'worked', title: 'Example 2: closing inventory under FIFO',
      body: 'Opening 100 bags at $10; 200 bags bought during the year at $12; 250 bags sold during the year. Find closing inventory and cost of sales under FIFO.',
      steps: [
        '300 bags available, 250 sold, so **50 bags** remain.',
        'FIFO sells the earliest first: 100 × 10 + 150 × 12 = 1,000 + 1,800 = **cost of sales $2,800**.',
        'Closing 50 bags at the latest price of 12 → **$600**.',
        'Check: 2,800 + 600 = 3,400 = total cost (100 × 10 + 200 × 12).'
      ],
      answer: 'The FIFO check: **cost of sales + closing inventory = total cost of goods available.** If they do not add up, the arithmetic is wrong.' },
    { t: 'callout', variant: 'exam', title: 'An error in closing inventory runs for two years',
      body: 'Closing inventory **understated** by $3,000:\n\n- This year: cost of sales overstated by 3,000 → profit understated by 3,000 → assets understated by 3,000;\n- Next year: opening inventory understated by 3,000 → cost of sales understated → profit **overstated** by 3,000.\n\nSo the answer is “**this year’s profit understated, next year’s overstated**”. Answer for one year only and you take half marks.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'A batch of inventory cost $10,000, is expected to sell for $7,500 and needs $800 of further costs before it can be sold. At what amount should it be valued under the lower of cost and NRV rule?',
      a: 'NRV = 7,500 − 800 = **$6,700**. Of cost 10,000 and NRV 6,700 take the lower, **$6,700**, and charge the $3,300 difference to the income statement as a loss on writing inventory down.' }
  ]
};

/* ==================== 第 15 章 ==================== */
window.LESSONS_EN[15] = {
  lead: 'Everything from the first fourteen chapters meets here. One income statement, one statement of financial position — a whole year of Nord compressed into two pages.',
  summary: [
    'The income statement is a recording, the statement of financial position a photograph, and the profit for the year joins them.',
    'Expenses are presented in groups: selling and distribution, administration, finance.',
    'Statement of financial position order: non-current assets → current assets → net current assets → non-current liabilities → equity.',
    'Working capital = current assets − current liabilities.'
  ],
  blocks: [
    { t: 'prose', title: 'Two statements, two viewpoints',
      body: 'The **income statement** is a recording: what was earned during the year.\nThe **statement of financial position** is a photograph: what the business looked like on 31 December.\n\nOne line joins them: **the profit for the year is added to capital.** Forget that and the statement of financial position cannot balance.' },
    { t: 'table', title: 'Nord income statement for the year ended 31 December 2027 (simplified)', head: ['Item', 'Amount'],
      align: ['l', 'r'],
      rows: [
        ['Sales', '$420,000'],
        ['Less: cost of sales', '($252,000)'],
        [{ v: 'Gross profit', c: 'b' }, { v: '$168,000', c: 'b' }],
        ['Add: discounts received', '$2,000'],
        ['Less: operating expenses and depreciation', '($128,000)'],
        [{ v: 'Profit for the year', c: 'b' }, { v: '$42,000', c: 'b' }]
      ],
      cls: ['', '', 'subtotal', '', '', 'total'],
      notes: 'Expenses total 126,000 (wages 60,000, rent 48,000, depreciation 5,400, utilities 7,600, advertising 3,000, insurance 2,000); adding discounts received of 2,000: 168,000 + 2,000 − 126,000 = 42,000.' },
    { t: 'callout', variant: 'tip', title: 'The three-part structure',
      body: '**Part one: gross profit** = sales − cost of sales. Does the trading itself make money?\n**Part two: operating profit** = gross profit + other income − operating expenses.\n**Part three: profit for the year** = operating profit − finance costs − tax.\n\nPresenting expenses in groups earns format marks; do not merge selling costs and administration costs.' },
    { t: 'table', title: 'Nord statement of financial position at 31 December 2027', head: ['Item', 'Amount'],
      align: ['l', 'r'],
      rows: [
        [{ v: 'Non-current assets', c: 'sec' }, { v: '', c: 'sec' }],
        ['Equipment (cost $30,000 − accumulated depreciation $5,400)', '$24,600'],
        [{ v: 'Current assets', c: 'sec' }, { v: '', c: 'sec' }],
        ['Inventory', '$15,000'],
        ['Trade receivables (net of allowance)', '$52,000'],
        ['Prepaid insurance', '$1,000'],
        ['Bank', '$69,400'],
        ['Total current assets', '$137,400'],
        ['Current liabilities', ''],
        ['Trade payables', '($60,000)'],
        ['Accrued expenses', '($2,000)'],
        [{ v: 'Net current assets', c: 'b' }, { v: '$75,400', c: 'b' }],
        [{ v: 'Total assets less current liabilities', c: 'b' }, { v: '$100,000', c: 'b' }],
        ['Non-current liabilities: bank loan', '($20,000)'],
        [{ v: 'Net assets', c: 'b' }, { v: '$80,000', c: 'b' }],
        [{ v: 'Equity', c: 'sec' }, { v: '', c: 'sec' }],
        ['Capital at the start of the year', '$50,000'],
        ['Add: profit for the year', '$42,000'],
        ['Less: drawings', '($12,000)'],
        [{ v: 'Capital at the end of the year', c: 'b' }, { v: '$80,000', c: 'b' }]
      ],
      cls: ['section', '', 'section', '', '', '', '', 'subtotal', '', '', '', 'subtotal', 'subtotal', '', 'total', 'section', '', '', '', 'total'] },
    { t: 'callout', variant: 'pitfall', title: 'If it will not balance, check in this order',
      body: '① Has the profit for the year been added to capital?\n② Have drawings been deducted from capital?\n③ Has accumulated depreciation been deducted from the asset?\n④ Has the allowance for irrecoverable debts been deducted from receivables?\n⑤ Is net current assets right (current assets − current liabilities)?\n\nNinety per cent of imbalances come from the first two.' },
    { t: 'prose', title: 'Working capital: the room to breathe',
      body: '**Working capital = current assets − current liabilities** = 137,400 − 62,000 = **$75,400**.\n\nIt is the margin the business can move within in the short term. Too low → the cash cycle is tight; too high → money is asleep and not being used.\n\nThis also explains why “high profit” is not the same as “healthy”: if the profit is locked up in receivables that will not be collected and inventory that will not sell, the quality of that working capital is poor.' },
    { t: 'terms' },
    { t: 'checkpoint', q: 'A business has gross profit $80,000, other income $4,000, total expenses $66,000, opening capital $45,000 and drawings $9,000. What is the closing capital?',
      a: 'Profit for the year = 80,000 + 4,000 − 66,000 = $18,000. Closing capital = 45,000 + 18,000 − 9,000 = **$54,000**.' }
  ]
};
