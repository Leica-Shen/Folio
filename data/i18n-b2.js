/* i18n batch 2 — Ch5-9 */
window.EN_TRANSLATIONS = window.EN_TRANSLATIONS || {};
Object.assign(window.EN_TRANSLATIONS, {

  /* ---------- Ch5: books of prime entry ---------- */
  'q05-1': {
    stem: 'Goods are sold for cash, $1,200. Where should this be recorded?',
    options: ['Sales journal', 'Cash book', 'General journal', 'Purchases journal'],
    explain: 'The sales journal records **credit sales only**. A cash sale involves the receipt of cash, so it is recorded in the cash book. This is the standard trap in this type of question.'
  },

  'q05-2': {
    stem: 'The purchases journal records all the purchases made by a business.',
    explain: 'False. The purchases journal records only **credit purchases of goods** (goods bought for resale). Cash purchases go in the cash book; the purchase of non-current assets such as equipment goes in the general journal.'
  },

  'q05-3': {
    stem: 'A petty cash float is operated on the imprest system with a float of $500. During the period $380 was spent and $120 remained at the end. How much cash must be reimbursed to restore the float?',
    explain: 'Under the imprest system the amount reimbursed equals **the amount spent during the period**, not the amount of the float. After reimbursing $380, the cash in hand is restored to $120 + $380 = $500.'
  },

  'q05-4': {
    stem: 'Place the stages of a credit sale, from the transaction to the financial statements, in the correct order.',
    explain: 'Source document → book of prime entry → posting → trial balance → financial statements. This chain is the backbone of the whole course.'
  },

  'q05-5': {
    stem: 'A business buys an office computer for cash. Where should this be recorded?',
    options: ['Purchases journal', 'Cash book and general journal', 'Sales journal', 'Sales returns journal'],
    explain: 'Cash is paid, so the cash book must be used. The computer is a **non-current asset**, not goods for resale, so it cannot go in the purchases journal; the purchase itself is therefore recorded in the general journal.'
  },

  'q05-6': {
    stem: 'Cash book bank column: opening debit balance $5,000; receipts from customers $12,000; payments to suppliers $9,000; bank charges $50. What is the closing bank column balance?',
    explain: '5,000 + 12,000 − 9,000 − 50 = **$7,950 (debit)**. Bank charges are also a cash outflow, so do not leave them out.'
  },

  'q05-7': {
    stem: 'Arrange the following transactions in order of the book of prime entry in which each is first recorded: credit sale, credit purchase of goods, customer return, payment of electricity.',
    explain: 'Rule of thumb: credit transactions go in the specialised journals, cash transactions go in the cash book. Each of the four books deals with one class of transaction — do not mix them up.'
  },

  /* ---------- Ch6: trial balance and errors ---------- */
  'q06-1': {
    stem: 'Which of the following errors will **not** cause the trial balance to be out of balance?',
    options: [
      'Recording $500 on the debit side only, forgetting the credit',
      'Completely omitting a sale of $800',
      'Overcasting the debit side by $100',
      'Posting $640 as $460'
    ],
    explain: 'When a transaction is omitted completely, neither the debit nor the credit is recorded, so the trial balance still balances. The other three are one-sided errors and will cause an imbalance.'
  },

  'q06-2': {
    stem: 'A trial balance shows debit totals of $80,000 and credit totals of $79,600. Where should the difference be entered?',
    options: [
      'Suspense account, debit $400',
      'Suspense account, credit $400',
      'Capital account, credit $400',
      'No entry is needed'
    ],
    explain: 'The credit side is $400 short, so $400 must be added to the credit side to balance; the suspense account is therefore credited with $400. Rule: put the difference on **the side with the smaller total**.'
  },

  'q06-3': {
    stem: 'As long as the debit and credit totals of the trial balance agree, the ledger records can be confirmed as completely correct.',
    explain: 'False. A trial balance can reveal only **one-sided** errors. The six types — omission, error of principle, error of commission, error of original entry, complete reversal and compensating errors — all go undetected.'
  },

  'q06-4': {
    stem: 'Errors that make the trial balance fail to balance include: an entry recorded on one side only, a posting made at a different amount, and {{1}} (overstating) or {{2}} (understating) when adding up.',
    explain: 'overcast = the total is overstated; undercast = the total is understated. Both are addition errors and leave the trial balance out of balance.'
  },

  'q06-5': {
    stem: 'Complete the trial balance below. The credit total is known to be $355,000; the debit items other than purchases are as shown.',
    explain: 'The debit items given are: 80,000 + 20,000 + 30,000 + 25,000 + 68,000 = 223,000. To reach 355,000, purchases must be **132,000**. Accumulated depreciation of 16,000 is a **credit** item (it is a deduction from an asset).'
  },

  'q06-6': {
    stem: 'After all the correcting entries have been made, the balance on the suspense account should be?',
    options: [
      'Equal to the original difference',
      'Twice the original difference',
      'Zero',
      'Transferred to the capital account'
    ],
    explain: 'The suspense account is only a temporary container for the difference. Once every error has been traced and corrected its balance must be **0**; a balance that is not zero means an error is still unlocated.'
  },

  'q06-7': {
    stem: 'If the cause of an error cannot be found for the time being, the difference may be left in the suspense account indefinitely.',
    explain: 'False. The suspense account is temporary. Leaving the balance there indefinitely hides the error and distorts the financial statements. It must be investigated and cleared before the period end.'
  },

  'q06-8': {
    stem: 'When the trial balance does not balance, the difference is entered in the {{1}} account and placed on the side with the {{2}} total.',
    explain: 'The difference is entered in the suspense account, on the side with the smaller total, so that the two sides are brought into agreement.'
  },

  /* ---------- Ch7: correction of errors ---------- */
  'q07-1': {
    stem: 'A business buys machinery for $20,000 and records it as repairs. Which type of error is this?',
    options: [
      'Error of omission',
      'Error of commission',
      'Error of principle',
      'Complete reversal of entries'
    ],
    explain: 'Recording capital expenditure as revenue expenditure means **the wrong class of account has been used** — an asset has been recorded as an expense — so it is an error of principle. It does not affect the agreement of the trial balance, but it seriously understates profit and assets.'
  },

  'q07-2': {
    stem: 'An entry that should have been “Dr Cash $500, Cr Sales $500” has been completely reversed. What should the amount of the correcting entry be?',
    options: ['$500', '$1,000', '$250', '$0'],
    explain: 'After the reversal, cash is $1,000 short (it should have been debited $500 but was credited $500) and sales are $1,000 short. To restore the correct position, an opposite entry of **twice the difference**, i.e. $1,000, is required: Dr Cash $1,000, Cr Sales $1,000.'
  },

  'q07-3': {
    stem: 'Errors that do not affect the agreement of the trial balance must be corrected through the suspense account.',
    explain: 'False. It is the other way round — an error that does not affect the trial balance is **not** put through the suspense account; a correcting entry is made directly. Only one-sided errors that upset the balance involve the suspense account.'
  },

  'q07-4': {
    stem: 'A business reported a profit of $50,000. It was later found that: (a) machinery of $20,000 had been wrongly recorded as repairs; (b) a sale of $2,000 had been omitted completely. What is the corrected profit?',
    explain: '(a) The machinery was wrongly treated as an expense, so expenses are overstated by 20,000 and profit is understated by 20,000, which must be added back. (b) The sale was omitted, so income is short by 2,000 and profit is understated by 2,000, which must be added back. Corrected profit = 50,000 + 20,000 + 2,000 = **$72,000**. (Once the machinery is treated as an asset, depreciation would be charged, but no depreciation information is given, so it is ignored here.)'
  },

  'q07-5': {
    stem: 'Which type of error distorts the profit for the year most directly and by the largest amount?',
    options: [
      'Error of commission (wrong customer)',
      'Complete omission of a small transaction',
      'Recording capital expenditure as revenue expenditure (error of principle)',
      'Two errors that cancel each other out'
    ],
    explain: 'An error of principle charges a whole asset purchase to expenses, pushing profit down in one go, and the amount is often large. An error of commission changes only the name, not the total. Compensating errors may have no effect at all.'
  },

  'q07-6': {
    stem: 'An office expense of $300 has been wrongly recorded as travelling expenses (both are expenses). Prepare the correcting journal entry.',
    explain: 'This is an error of commission. It does not affect the trial balance and is **not put through the suspense account**. It is simply offset between the two expense accounts, so total profit is unchanged.'
  },

  'q07-7': {
    stem: 'A business reported a profit of $36,000. It was later found that: (a) a sale of $4,000 had been omitted completely; (b) closing inventory had been understated by $2,000. What is the corrected profit?',
    explain: '(a) Income is understated by 4,000, so profit is understated by 4,000 — add it back. (b) Closing inventory is understated, so cost of sales is overstated and profit is understated by 2,000 — add it back. Corrected = 36,000 + 4,000 + 2,000 = **$42,000**.'
  },

  /* ---------- Ch8: bank reconciliation ---------- */
  'q08-1': {
    stem: 'When preparing a bank reconciliation statement, unpresented cheques should be?',
    options: [
      'Added to the bank statement balance',
      'Deducted from the bank statement balance',
      'Added to the cash book balance',
      'Not dealt with'
    ],
    explain: 'An unpresented cheque has already been deducted in the business’s records but not yet by the bank. The bank balance is therefore temporarily “too high”, so it must be **deducted from the bank statement balance**.'
  },

  'q08-2': {
    stem: 'A bank charge of $30 appears on the bank statement but has not yet been recorded by the business. What is the correct treatment?',
    options: [
      'Deduct it from the bank balance in the reconciliation',
      'Credit bank $30 in the cash book',
      'Add it to the bank balance in the reconciliation',
      'Enter it in the suspense account'
    ],
    explain: 'This is an item the bank has recorded but the business has not, so the **cash book must be updated first**: Dr Bank charges $30, Cr Bank $30. The reconciliation is prepared after that update.'
  },

  'q08-3': {
    stem: 'The bank column of the cash book shows a debit balance of $12,000. On the same date the bank statement shows a balance of $13,450. A collection of $450 made by the bank and bank charges of $100 have not been recorded by the business. There are also unpresented cheques of $1,800 and uncredited deposits of $700. What is the bank column balance after the cash book has been updated?',
    explain: 'Step one, update the cash book: +450 (collection) − 100 (charges) = +350, so the balance is 12,000 + 350 = **$12,350**. Step two, check: bank statement 13,450 + uncredited deposits 700 − unpresented cheques 1,800 = 12,350, so the two sides agree. Remember the order — **update the cash book first, then prepare the reconciliation**.'
  },

  'q08-4': {
    stem: 'A “credit” on a bank statement means that the business has paid out money.',
    explain: 'False. From the bank point of view, money the business pays in is owed back to the business (a liability of the bank, so a credit), therefore a credit on the statement means the business has **paid in**; a debit means the business has **paid out**. The direction is the opposite of the business’s own books.'
  },

  'q08-5': {
    stem: 'Complete the bank reconciliation statement. The bank balance in the updated cash book is $12,350; the bank statement balance is $13,450; uncredited deposits are $700; unpresented cheques are $1,800.',
    explain: '13,450 + 700 − 1,800 = **12,350**, which equals the updated cash book balance, so the reconciliation is complete. Uncredited deposits are **added** and unpresented cheques are **deducted**; the direction must not be reversed.'
  },

  'q08-6': {
    stem: 'Cash that the business has paid into the bank but which the bank has not yet recorded should be?',
    options: [
      'Added to the bank statement balance',
      'Deducted from the bank statement balance',
      'Added to the cash book balance',
      'Not dealt with'
    ],
    explain: 'An uncredited deposit means the bank balance is temporarily “too low”, so it must be **added to the bank statement balance** before it agrees with the business records.'
  },

  'q08-7': {
    stem: 'Bank statement balance $9,600; uncredited deposits $1,200; unpresented cheques $2,400. What is the reconciled bank balance?',
    explain: '9,600 + 1,200 − 2,400 = **$8,400**. This should equal the updated bank column balance in the cash book.'
  },

  'q08-8': {
    stem: 'The bank reconciliation statement is itself a book-keeping voucher, and the books must be updated from it.',
    explain: 'False. The reconciliation is an **explanatory document** that explains the reasons for the difference. The only items that must be entered in the books are those the bank has recorded but the business has not, and they are dealt with by **updating the cash book**.'
  },

  /* ---------- Ch9: control accounts ---------- */
  'q09-1': {
    stem: 'When an irrecoverable debt is written off, the sales ledger control account should be?',
    options: ['Debited', 'Credited', 'Not recorded', 'Entered in the suspense account'],
    explain: 'Writing off a bad debt reduces trade receivables, which are an asset. In the control account a reduction in receivables is a **credit** (the same direction as the ledger: credit trade receivables).'
  },

  'q09-2': {
    stem: 'If the control account balance does not agree with the total of the balances on the individual ledger accounts, the difference should be entered in the suspense account to make them agree.',
    explain: 'False. A difference shows that there is an error, so the **cause must be found** and corrected. Putting the difference straight into the suspense account merely hides the error and is a serious accounting mistake.'
  },

  'q09-3': {
    stem: 'Sales ledger control account: opening debit balance $25,000; credit sales for the period $80,000; goods returned by customers $3,000; receipts from customers $68,000; bad debts written off $2,000; discounts allowed $1,000. What is the closing balance?',
    explain: 'Debits: 25,000 + 80,000 = 105,000. Credits: 3,000 + 68,000 + 2,000 + 1,000 = 74,000. Closing balance = 105,000 − 74,000 = **$31,000** (debit, i.e. the amount due from customers).'
  },

  'q09-4': {
    stem: 'What is recorded on the **debit** side of the purchases ledger control account?',
    options: ['Credit purchases for the period', 'Payments to suppliers', 'Cash sales', 'Receipts from customers'],
    explain: 'The purchases control account records trade payables (a liability): credit purchases are credited (the amount owed increases) and payments, returns and discounts received are debited (the amount owed decreases).'
  },

  'q09-5': {
    stem: 'Purchases ledger control account: opening credit balance $18,000; credit purchases for the period $62,000; returns $2,000; payments $55,000; discounts received $1,000. What is the closing balance?',
    explain: 'Credits: 18,000 + 62,000 = 80,000. Debits: 2,000 + 55,000 + 1,000 = 58,000. Closing balance = 80,000 − 58,000 = **$22,000** (credit, i.e. the amount owed to suppliers).'
  },

  'q09-6': {
    stem: 'Explain why a business maintains a sales ledger control account.',
    explain: 'The core points are checking and efficiency; add one management use and the answer is complete.'
  }

});
