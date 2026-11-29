/* ============================================================
   generators-en.js — English generators（纯英模式的生成式题目）
   接口：GENERATORS_EN[type]({ch}) -> question
   ============================================================ */
(function () {
  'use strict';

  var R = window.U.randInt, pick = window.U.pick, r2 = window.U.round2;
  var idc = 0;
  function nid(p) { return p + '-en' + (++idc) + '-' + Math.random().toString(36).slice(2, 5); }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  var NAMES = ['Amigo Supplies', 'Sunrise Books', 'Northshore Beans', 'Yagmur Traders', 'Ian Wholesale', 'Greenfield Stores'];

  /* ---------------- numeric ---------------- */
  var NUM = {
    equity: function () {
      var a = R(80, 240) * 1000, l = R(20, 70) * 1000;
      return { type: 'numeric', ch: 2, prefix: '$', answer: a - l,
        stem: 'A business has total assets of ' + money(a) + ' and liabilities of ' + money(l) + '. What is owner’s equity?',
        explain: 'Equity = ' + money(a) + ' − ' + money(l) + ' = **' + money(a - l) + '**.' };
    },
    closingCapital: function () {
      var o = R(40, 90) * 1000, p = R(8, 30) * 1000, d = R(3, 12) * 1000, c = R(5, 20) * 1000;
      return { type: 'numeric', ch: 2, prefix: '$', answer: o + p + c - d,
        stem: 'Opening capital ' + money(o) + '; profit for the year ' + money(p) + '; drawings ' + money(d) + '; additional capital introduced ' + money(c) + '. What is closing capital?',
        explain: 'Closing capital = ' + money(o) + ' + ' + money(p) + ' + ' + money(c) + ' − ' + money(d) + ' = **' + money(o + p + c - d) + '**.' };
    },
    imprest: function () {
      var f = R(4, 10) * 100, spent = R(1, f / 100 - 1) * 100;
      return { type: 'numeric', ch: 5, prefix: '$', answer: spent,
        stem: 'Petty cash has an imprest of ' + money(f) + '. During the month ' + money(spent) + ' was spent. How much cash is reimbursed to restore the imprest?',
        explain: 'Reimbursement equals the amount spent: **' + money(spent) + '**. The float returns to ' + money(f) + '.' };
    },
    depSL: function () {
      var c = R(20, 80) * 1000, res = R(1, 5) * 1000, life = R(4, 10);
      return { type: 'numeric', ch: 11, prefix: '$', answer: r2((c - res) / life),
        stem: 'An asset costs ' + money(c) + ', has an estimated residual value of ' + money(res) + ' and a useful life of ' + life + ' years. Using straight-line depreciation, what is the annual charge?',
        explain: '(' + money(c) + ' − ' + money(res) + ') ÷ ' + life + ' = **' + money((c - res) / life) + '** per year.' };
    },
    depRB: function () {
      var c = R(20, 60) * 1000, pct = pick([10, 20, 25, 40, 50]), year = R(2, 3), nbv = c;
      for (var i = 1; i < year; i++) nbv = nbv * (1 - pct / 100);
      return { type: 'numeric', ch: 11, prefix: '$', answer: r2(nbv * pct / 100),
        stem: 'Equipment costing ' + money(c) + ' is depreciated at ' + pct + '% per annum using the reducing balance method. What is the depreciation charge in year ' + year + '?',
        explain: 'Net book value at the start of year ' + year + ' is ' + money(nbv) + '. Charge = ' + money(nbv) + ' × ' + pct + '% = **' + money(nbv * pct / 100) + '**.' };
    },
    disposal: function () {
      var c = R(20, 60) * 1000, acc = R(5, c / 1000 - 5) * 1000, nbv = c - acc;
      var proceeds = Math.max(1000, nbv + pick([-3000, -2000, -1000, 1000, 2000, 3000]));
      return { type: 'numeric', ch: 11, prefix: '$', answer: proceeds - nbv,
        stem: 'An asset costing ' + money(c) + ' with accumulated depreciation of ' + money(acc) + ' is sold for ' + money(proceeds) + '. What is the profit or loss on disposal? (profit positive, loss negative)',
        explain: 'Net book value = ' + money(c) + ' − ' + money(acc) + ' = ' + money(nbv) + '. Disposal result = ' + money(proceeds) + ' − ' + money(nbv) + ' = **' + money(proceeds - nbv) + '**.' };
    },
    allowance: function () {
      var rec = R(40, 120) * 1000, pct = pick([2, 3, 4, 5, 6]), open = R(1, 4) * 1000;
      var target = r2(rec * pct / 100);
      return { type: 'numeric', ch: 13, prefix: '$', answer: r2(target - open),
        stem: 'Trade receivables at the year end are ' + money(rec) + '. An allowance of ' + pct + '% is required. The opening allowance was ' + money(open) + '. What amount is charged to the income statement?',
        explain: 'Required allowance = ' + money(rec) + ' × ' + pct + '% = ' + money(target) + '. Charge = ' + money(target) + ' − ' + money(open) + ' = **' + money(target - open) + '**.' };
    },
    cos: function () {
      var open = R(8, 30) * 1000, pur = R(120, 300) * 1000, ret = R(2, 12) * 1000;
      var carr = R(1, 6) * 1000, close = R(8, 30) * 1000;
      return { type: 'numeric', ch: 14, prefix: '$', answer: open + (pur - ret) + carr - close,
        stem: 'Opening inventory ' + money(open) + '; purchases ' + money(pur) + '; purchase returns ' + money(ret) + '; carriage inwards ' + money(carr) + '; closing inventory ' + money(close) + '. What is cost of sales?',
        explain: 'Net purchases = ' + money(pur - ret) + '. Cost of sales = ' + money(open) + ' + ' + money(pur - ret) + ' + ' + money(carr) + ' − ' + money(close) + ' = **' + money(open + pur - ret + carr - close) + '**.' };
    },
    gp: function () {
      var sales = R(200, 600) * 1000, gpm = pick([20, 25, 30, 35, 40]);
      var cos = sales * (100 - gpm) / 100, gpv = sales - cos;
      var exp = Math.round(gpv * R(50, 85) / 100 / 1000) * 1000;
      return { type: 'numeric', ch: 15, prefix: '$', answer: gpv - exp,
        stem: 'Sales for the year were ' + money(sales) + ', the gross profit margin was ' + gpm + '% and expenses totalled ' + money(exp) + '. What is the profit for the year?',
        explain: 'Gross profit = ' + money(gpv) + '. Profit = ' + money(gpv) + ' − ' + money(exp) + ' = **' + money(gpv - exp) + '**.' };
    },
    retained: function () {
      var o = R(20, 60) * 1000, p = R(10, 40) * 1000, d = R(3, 15) * 1000;
      return { type: 'numeric', ch: 17, prefix: '$', answer: o + p - d,
        stem: 'Retained earnings at the start of the year were ' + money(o) + '. Profit for the year was ' + money(p) + ' and dividends of ' + money(d) + ' were paid. What are retained earnings at the year end?',
        explain: 'Retained earnings = ' + money(o) + ' + ' + money(p) + ' − ' + money(d) + ' = **' + money(o + p - d) + '**. Dividends are a distribution of profit, not an expense.' };
    },
    production: function () {
      var dm = R(60, 140) * 1000, dl = R(30, 80) * 1000, de = R(2, 8) * 1000;
      var oh = R(15, 45) * 1000, wip = pick([-4000, -2000, 0, 2000, 4000]);
      var prime = dm + dl + de;
      return { type: 'numeric', ch: 19, prefix: '$', answer: prime + oh + wip,
        stem: 'Direct materials ' + money(dm) + '; direct labour ' + money(dl) + '; direct expenses ' + money(de) + '; factory overheads ' + money(oh) + '. Work in progress decreased by ' + money(Math.abs(wip)) + '. What is the cost of production?',
        explain: 'Prime cost = ' + money(prime) + '. Cost of production = ' + money(prime) + ' + ' + money(oh) + ' + ' + money(Math.abs(wip)) + ' (decrease in WIP) = **' + money(prime + oh + wip) + '**.' };
    },
    roce: function () {
      var profit = R(20, 60) * 1000, eq = R(80, 200) * 1000, ncl = R(20, 80) * 1000;
      return { type: 'numeric', ch: 21, unit: '%', tol: 0.06, answer: r2(profit / (eq + ncl) * 100),
        stem: 'Profit ' + money(profit) + '; equity ' + money(eq) + '; non-current liabilities ' + money(ncl) + '. What is ROCE as a percentage (two decimal places)?',
        explain: 'Capital employed = ' + money(eq + ncl) + '. ROCE = ' + money(profit) + ' ÷ ' + money(eq + ncl) + ' = **' + r2(profit / (eq + ncl) * 100) + '%**.' };
    },
    liquidity: function () {
      var ca = R(60, 160) * 1000, inv = R(10, 40) * 1000, cl = R(30, 90) * 1000;
      var acid = pick([true, false]);
      var v = acid ? (ca - inv) / cl : ca / cl;
      return { type: 'numeric', ch: 21, tol: 0.02, answer: r2(v),
        stem: 'Current assets ' + money(ca) + ' (including inventory of ' + money(inv) + '); current liabilities ' + money(cl) + '. What is the ' + (acid ? 'acid test' : 'current') + ' ratio? (give a number such as 1.5)',
        explain: (acid ? '( ' + money(ca) + ' − ' + money(inv) + ' )' : money(ca)) + ' ÷ ' + money(cl) + ' = **' + r2(v) + ' : 1**.' };
    },
    margin: function () {
      var mk = pick([20, 25, 33, 50, 60]);
      return { type: 'numeric', ch: 20, unit: '%', tol: 0.08, answer: r2(mk / (100 + mk) * 100),
        stem: 'Goods are sold at a mark-up of ' + mk + '%. What is the gross profit margin as a percentage (two decimal places)?',
        explain: 'Cost 100 → selling price ' + (100 + mk) + ' → gross profit ' + mk + '. Margin = ' + mk + ' ÷ ' + (100 + mk) + ' = **' + r2(mk / (100 + mk) * 100) + '%**.' };
    }
  };

  /* ---------------- journal ---------------- */
  var JRN = [
    function () {
      var p = pick(NAMES), v = R(2, 30) * 500;
      return { type: 'journal', ch: 3, stem: 'Goods are bought on credit for ' + money(v) + ' from ' + p + '. Prepare the journal entry.',
        accounts: ['Purchases', 'Trade payables', 'Cash', 'Trade receivables', 'Inventory', 'Capital'],
        entries: [{ a: 'Purchases', s: 'dr', v: v }, { a: 'Trade payables', s: 'cr', v: v }],
        explain: 'Credit purchase: Purchases increases (debit); trade payables increase (credit).' };
    },
    function () {
      var p = pick(NAMES), v = R(2, 20) * 500;
      return { type: 'journal', ch: 3, stem: 'Goods are sold on credit for ' + money(v) + ' to ' + p + '. Prepare the journal entry.',
        accounts: ['Trade receivables', 'Sales', 'Cash', 'Trade payables', 'Purchases', 'Capital'],
        entries: [{ a: 'Trade receivables', s: 'dr', v: v }, { a: 'Sales', s: 'cr', v: v }],
        explain: 'Credit sale: trade receivables increase (debit); sales increase (credit). Cash is not affected.' };
    },
    function () {
      var p = pick(NAMES), v = R(2, 20) * 500;
      return { type: 'journal', ch: 3, stem: 'A customer, ' + p + ', pays an outstanding balance of ' + money(v) + ' in cash. Prepare the journal entry.',
        accounts: ['Cash', 'Trade receivables', 'Sales', 'Trade payables', 'Discount allowed', 'Bank'],
        entries: [{ a: 'Cash', s: 'dr', v: v }, { a: 'Trade receivables', s: 'cr', v: v }],
        explain: 'Cash increases (debit); trade receivables decrease (credit). Sales are not recorded again.' };
    },
    function () {
      var v = R(1, 10) * 500;
      return { type: 'journal', ch: 2, stem: 'The owner takes ' + money(v) + ' of cash for personal use. Prepare the journal entry.',
        accounts: ['Drawings', 'Cash', 'Expenses', 'Capital', 'Bank', 'Wages'],
        entries: [{ a: 'Drawings', s: 'dr', v: v }, { a: 'Cash', s: 'cr', v: v }],
        explain: 'Drawings are not an expense. They reduce owner’s equity: debit drawings, credit cash.' };
    },
    function () {
      var v = R(1, 8) * 500;
      return { type: 'journal', ch: 13, stem: 'A customer’s debt of ' + money(v) + ' is confirmed as irrecoverable and is written off. Prepare the journal entry.',
        accounts: ['Irrecoverable debts', 'Trade receivables', 'Allowance for irrecoverable debts', 'Cash', 'Sales'],
        entries: [{ a: 'Irrecoverable debts', s: 'dr', v: v }, { a: 'Trade receivables', s: 'cr', v: v }],
        explain: 'Debit the expense, credit trade receivables. The allowance account is not used when writing off a specific debt.' };
    },
    function () {
      var v = R(3, 15) * 1000;
      return { type: 'journal', ch: 11, stem: 'Depreciation of ' + money(v) + ' is to be charged on equipment. Prepare the journal entry.',
        accounts: ['Depreciation expense', 'Accumulated depreciation', 'Equipment', 'Cash', 'Bank'],
        entries: [{ a: 'Depreciation expense', s: 'dr', v: v }, { a: 'Accumulated depreciation', s: 'cr', v: v }],
        explain: 'Debit the expense, credit accumulated depreciation. The asset account keeps the original cost.' };
    }
  ];

  /* ---------------- table ---------------- */
  var TBL = [
    function () {
      var open = R(10, 30) * 1000, pur = R(150, 280) * 1000, ret = R(3, 10) * 1000;
      var carr = R(2, 6) * 1000, close = R(12, 35) * 1000;
      var net = pur - ret, cos = open + net + carr - close;
      return { type: 'table', ch: 14,
        stem: 'Complete the cost of sales calculation.',
        head: ['Item', 'Amount'],
        rows: [
          { type: 'row', cells: [{ t: 'Opening inventory' }, { n: money(open) }] },
          { type: 'row', cells: [{ t: 'Purchases' }, { n: money(pur) }] },
          { type: 'row', cells: [{ t: 'Less: purchase returns' }, { n: '(' + ret.toLocaleString() + ')' }] },
          { type: 'row', cells: [{ t: 'Net purchases', indent: true }, { in: net }] },
          { type: 'row', cells: [{ t: 'Add: carriage inwards' }, { n: money(carr) }] },
          { type: 'row', cells: [{ t: 'Less: closing inventory' }, { n: '(' + close.toLocaleString() + ')' }] },
          { type: 'total', cells: [{ t: 'Cost of sales' }, { in: cos }] }
        ],
        explain: 'Net purchases = ' + money(net) + '; cost of sales = ' + money(cos) + '.' };
    },
    function () {
      var sales = R(300, 600) * 1000, gpm = pick([25, 30, 40]);
      var gp = sales * gpm / 100, cos = sales - gp;
      var e1 = Math.round(gp * 0.3 / 1000) * 1000, e2 = Math.round(gp * 0.15 / 1000) * 1000;
      return { type: 'table', ch: 15,
        stem: 'Complete the income statement. Sales ' + money(sales) + ', gross profit margin ' + gpm + '%, selling expenses ' + money(e1) + ', administration expenses ' + money(e2) + '.',
        head: ['Item', 'Amount'],
        rows: [
          { type: 'row', cells: [{ t: 'Sales' }, { n: money(sales) }] },
          { type: 'row', cells: [{ t: 'Less: cost of sales' }, { in: cos }] },
          { type: 'total', cells: [{ t: 'Gross profit' }, { in: gp }] },
          { type: 'row', cells: [{ t: 'Less: selling expenses' }, { n: money(e1) }] },
          { type: 'row', cells: [{ t: 'Less: administration expenses' }, { n: money(e2) }] },
          { type: 'total', cells: [{ t: 'Profit for the year' }, { in: gp - e1 - e2 }] }
        ],
        explain: 'Cost of sales = ' + money(cos) + '; gross profit = ' + money(gp) + '; profit = ' + money(gp - e1 - e2) + '.' };
    },
    function () {
      var nca = R(30, 90) * 1000, inv = R(10, 40) * 1000, rec = R(15, 50) * 1000;
      var bank = R(10, 40) * 1000, pay = R(15, 45) * 1000;
      var cap = nca + inv + rec + bank - pay;
      return { type: 'table', ch: 15,
        stem: 'Complete the statement of financial position. Equipment ' + money(nca) + '; inventory ' + money(inv) + '; trade receivables ' + money(rec) + '; bank ' + money(bank) + '; trade payables ' + money(pay) + '. Capital is the balancing figure.',
        head: ['Item', 'Amount'],
        rows: [
          { type: 'sec', label: 'Assets' },
          { type: 'row', cells: [{ t: 'Non-current assets', indent: true }, { n: money(nca) }] },
          { type: 'row', cells: [{ t: 'Current assets', indent: true }, { in: inv + rec + bank }] },
          { type: 'total', cells: [{ t: 'Total assets' }, { in: nca + inv + rec + bank }] },
          { type: 'sec', label: 'Equity and liabilities' },
          { type: 'row', cells: [{ t: 'Current liabilities', indent: true }, { n: money(pay) }] },
          { type: 'row', cells: [{ t: 'Capital (balancing figure)', indent: true }, { in: cap }] },
          { type: 'total', cells: [{ t: 'Total equity and liabilities' }, { in: pay + cap }] }
        ],
        explain: 'Current assets = ' + money(inv + rec + bank) + '; capital = ' + money(cap) + '.' };
    }
  ];

  function mk(map, prefix) {
    var keys = Object.keys(map);
    return function () {
      var q = map[keys[Math.floor(Math.random() * keys.length)]]();
      q.id = nid(prefix);
      if (q.tol == null && q.type === 'numeric') q.tol = 0.01;
      return q;
    };
  }
  function pickOne(arr, prefix) {
    return function () { var q = arr[Math.floor(Math.random() * arr.length)](); q.id = nid(prefix); return q; };
  }

  window.GENERATORS_EN = {
    numeric: mk(NUM, 'num'),
    journal: pickOne(JRN, 'jrn'),
    table: pickOne(TBL, 'tbl')
  };
})();
