/* ============================================================
   generators.js — 生成式题目（数字随机，答案由公式算出）
   接口：GENERATORS[type]({ch}) -> question
   ============================================================ */
(function () {
  'use strict';

  var R = window.U.randInt;
  var pick = window.U.pick;
  var r2 = window.U.round2;
  var idc = 0;
  function nid(prefix) { return prefix + '-g' + (++idc) + '-' + Math.random().toString(36).slice(2, 6); }

  var NAMES = ['Amigo', '晴天书店', '北岸豆业', 'Yagmur 贸易', 'Ian 供应', '青禾花店', '晨光文具', 'Maya 设计'];

  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }

  /* ============================================================
     数值计算题
     ============================================================ */
  var NUM = {

    /** 由资产与负债求权益 */
    capital: function () {
      var a = R(80, 240) * 1000, l = R(20, 70) * 1000;
      return {
        type: 'numeric', ch: 2, prefix: '$', answer: a - l,
        stem: '某企业资产合计 ' + money(a) + '，负债合计 ' + money(l) + '。所有者权益是多少？',
        explain: '权益 = 资产 − 负债 = ' + money(a) + ' − ' + money(l) + ' = **' + money(a - l) + '**。'
      };
    },

    /** 期末资本滚动 */
    closingCapital: function () {
      var o = R(40, 90) * 1000, p = R(8, 30) * 1000, d = R(3, 12) * 1000, c = R(5, 20) * 1000;
      return {
        type: 'numeric', ch: 2, prefix: '$', answer: o + p + c - d,
        stem: '期初资本 ' + money(o) + '；本年利润 ' + money(p) + '；所有者提款 ' + money(d) + '；年中追加投资 ' + money(c) + '。期末资本是多少？',
        explain: '期末 = 期初 + 利润 + 追加投资 − 提款 = ' + money(o) + ' + ' + money(p) + ' + ' + money(c) + ' − ' + money(d) + ' = **' + money(o + p + c - d) + '**。'
      };
    },

    /** 零用金补回 */
    imprest: function () {
      var f = R(4, 10) * 100, spent = R(1, f / 100 - 1) * 100;
      return {
        type: 'numeric', ch: 5, prefix: '$', answer: spent,
        stem: '零用金定额 ' + money(f) + '，本期共支出 ' + money(spent) + '，期末结存 ' + money(f - spent) + '。为恢复定额应补回多少？',
        explain: '定额备用金制：补回金额 = **本期已支出额** = ' + money(spent) + '。补回后结存 ' + money(f - spent) + ' + ' + money(spent) + ' = ' + money(f) + '，恢复定额。'
      };
    },

    /** 直线法折旧 */
    depSL: function () {
      var c = R(20, 80) * 1000, res = R(1, 5) * 1000, life = R(4, 10);
      return {
        type: 'numeric', ch: 11, prefix: '$', answer: r2((c - res) / life),
        stem: '设备成本 ' + money(c) + '，预计使用 ' + life + ' 年，残值 ' + money(res) + '，采用直线法。每年折旧额是多少？',
        explain: '直线法 =（成本 − 残值）÷ 年限 =（' + money(c) + ' − ' + money(res) + '）÷ ' + life + ' = **' + money((c - res) / life) + '**。'
      };
    },

    /** 余额递减法第 N 年 */
    depRB: function () {
      var c = R(20, 60) * 1000;
      var pct = pick([10, 20, 25, 40, 50]);
      var year = R(2, 3);
      var nbv = c;
      for (var i = 1; i < year; i++) nbv = nbv * (1 - pct / 100);
      var charge = nbv * pct / 100;
      return {
        type: 'numeric', ch: 11, prefix: '$', answer: r2(charge),
        stem: '设备成本 ' + money(c) + '，按余额递减法每年计提 ' + pct + '%。第 ' + year + ' 年的折旧额是多少？',
        explain: '第 1 年折旧 ' + money(c * pct / 100) + '，净值 ' + money(c * (1 - pct / 100)) + '……逐年滚到第 ' + year + ' 年，净值 ' + money(nbv) + ' × ' + pct + '% = **' + money(charge) + '**。切记分母是**净值**。'
      };
    },

    /** 处置损益 */
    disposal: function () {
      var c = R(20, 60) * 1000, acc = R(5, c / 1000 - 5) * 1000;
      var nbv = c - acc;
      var proceeds = Math.max(1000, nbv + pick([-3000, -2000, -1000, 1000, 2000, 3000]));
      return {
        type: 'numeric', ch: 11, prefix: '$', answer: proceeds - nbv,
        stem: '设备原价 ' + money(c) + '，累计折旧 ' + money(acc) + '，以 ' + money(proceeds) + ' 出售。处置损益是多少？（利润为正，亏损为负）',
        explain: '账面净值 = ' + money(c) + ' − ' + money(acc) + ' = ' + money(nbv) + '。处置损益 = 售价 ' + money(proceeds) + ' − 净值 ' + money(nbv) + ' = **' + money(proceeds - nbv) + '**。'
      };
    },

    /** 应计费用后的费用总额 */
    accrued: function () {
      var paid = R(40, 120) * 100, acc = R(3, 12) * 100;
      return {
        type: 'numeric', ch: 12, prefix: '$', answer: paid + acc,
        stem: '本年已付水电费 ' + money(paid) + '，年末另有 ' + money(acc) + ' 属本年已发生但未支付。利润表中应列示多少？',
        explain: '按权责发生制，本年应负担 = 已付 ' + money(paid) + ' + 应计 ' + money(acc) + ' = **' + money(paid + acc) + '**。未付部分在资产负债表列为流动负债。'
      };
    },

    /** 坏账准备变动 */
    allowance: function () {
      var rec = R(40, 120) * 1000, pct = pick([2, 3, 4, 5, 6]);
      var openAllow = R(1, 4) * 1000;
      var target = r2(rec * pct / 100);
      return {
        type: 'numeric', ch: 13, prefix: '$', answer: r2(target - openAllow),
        stem: '年末应收账款 ' + money(rec) + '，按 ' + pct + '% 计提坏账准备。年初坏账准备余额 ' + money(openAllow) + '。本年应计入利润表的金额是多少？',
        explain: '年末应有准备 = ' + money(rec) + ' × ' + pct + '% = ' + money(target) + '。本年费用 = 年末 − 年初 = ' + money(target) + ' − ' + money(openAllow) + ' = **' + money(target - openAllow) + '**。只计变动额，不是全额。'
      };
    },

    /** 销售成本 */
    cos: function () {
      var open = R(8, 30) * 1000, pur = R(120, 300) * 1000, ret = R(2, 12) * 1000;
      var carr = R(1, 6) * 1000, close = R(8, 30) * 1000;
      return {
        type: 'numeric', ch: 14, prefix: '$', answer: open + (pur - ret) + carr - close,
        stem: '期初存货 ' + money(open) + '；采购 ' + money(pur) + '；采购退货 ' + money(ret) + '；进货运费 ' + money(carr) + '；期末存货 ' + money(close) + '。销售成本是多少？',
        explain: '净采购 = ' + money(pur) + ' − ' + money(ret) + ' = ' + money(pur - ret) + '。销售成本 = ' + money(open) + ' + ' + money(pur - ret) + ' + ' + money(carr) + ' − ' + money(close) + ' = **' + money(open + pur - ret + carr - close) + '**。'
      };
    },

    /** 毛利与净利 */
    gp: function () {
      var sales = R(200, 600) * 1000;
      var gpm = pick([20, 25, 30, 35, 40]);
      var cos = sales * (100 - gpm) / 100;
      var gpv = sales - cos;
      var exp = Math.round(gpv * R(50, 85) / 100 / 1000) * 1000;
      return {
        type: 'numeric', ch: 15, prefix: '$', answer: gpv - exp,
        stem: '本年销售 ' + money(sales) + '，毛利率 ' + gpm + '% ，各项费用合计 ' + money(exp) + '。净利润是多少？',
        explain: '毛利 = ' + money(sales) + ' × ' + gpm + '% = ' + money(gpv) + '。净利润 = 毛利 − 费用 = ' + money(gpv) + ' − ' + money(exp) + ' = **' + money(gpv - exp) + '**。'
      };
    },

    /** 留存收益滚动 */
    retained: function () {
      var o = R(20, 60) * 1000, p = R(10, 40) * 1000, d = R(3, 15) * 1000;
      return {
        type: 'numeric', ch: 17, prefix: '$', answer: o + p - d,
        stem: '年初留存收益 ' + money(o) + '；本年利润 ' + money(p) + '；本年发放股利 ' + money(d) + '。年末留存收益是多少？',
        explain: '年末 = 年初 ' + money(o) + ' + 利润 ' + money(p) + ' − 股利 ' + money(d) + ' = **' + money(o + p - d) + '**。股利是利润分配，不是费用。'
      };
    },

    /** 制造账户：生产成本 */
    production: function () {
      var dm = R(60, 140) * 1000, dl = R(30, 80) * 1000, de = R(2, 8) * 1000;
      var oh = R(15, 45) * 1000, wipDrop = pick([-4000, -2000, 0, 2000, 4000]);
      var prime = dm + dl + de;
      return {
        type: 'numeric', ch: 19, prefix: '$', answer: prime + oh + wipDrop,
        stem: '直接材料 ' + money(dm) + '；直接人工 ' + money(dl) + '；直接费用 ' + money(de) + '；制造费用 ' + money(oh) + '；在产品期末比期初' + (wipDrop >= 0 ? '减少 ' : '增加 ') + money(Math.abs(wipDrop)) + '。本期生产成本是多少？',
        explain: '主要成本 = ' + money(dm) + ' + ' + money(dl) + ' + ' + money(de) + ' = ' + money(prime) + '。生产成本 = 主要成本 + 制造费用 ' + (wipDrop >= 0 ? '+ 在产品减少 ' : '− 在产品增加 ') + money(Math.abs(wipDrop)) + ' = **' + money(prime + oh + wipDrop) + '**。'
      };
    },

    /** 差额法求利润 */
    diffProfit: function () {
      var o = R(30, 70) * 1000, close = R(60, 120) * 1000, d = R(4, 15) * 1000, ci = pick([0, 0, R(3, 10) * 1000]);
      return {
        type: 'numeric', ch: 20, prefix: '$', answer: close - o + d - ci,
        stem: '年初资本 ' + money(o) + '；年末资本 ' + money(close) + '；本年提款 ' + money(d) + '；追加投资 ' + money(ci) + '。本年利润是多少？',
        explain: '利润 = 年末 − 年初 + 提款 − 追加投资 = ' + money(close) + ' − ' + money(o) + ' + ' + money(d) + ' − ' + money(ci) + ' = **' + money(close - o + d - ci) + '**。'
      };
    },

    /** ROCE */
    roce: function () {
      var profit = R(20, 60) * 1000, eq = R(80, 200) * 1000, ncl = R(20, 80) * 1000;
      return {
        type: 'numeric', ch: 21, unit: '%', tol: 0.06, answer: r2(profit / (eq + ncl) * 100),
        stem: '本年利润 ' + money(profit) + '；权益 ' + money(eq) + '；非流动负债 ' + money(ncl) + '。求 ROCE（保留两位小数，填数字）。',
        explain: '运用资本 = 权益 ' + money(eq) + ' + 非流动负债 ' + money(ncl) + ' = ' + money(eq + ncl) + '。ROCE = ' + money(profit) + ' ÷ ' + money(eq + ncl) + ' × 100% = **' + r2(profit / (eq + ncl) * 100) + '%**。'
      };
    },

    /** 流动比率与速动比率 */
    liquidity: function () {
      var ca = R(60, 160) * 1000, inv = R(10, 40) * 1000, cl = R(30, 90) * 1000;
      var which = pick(['current', 'acid']);
      var v = which === 'current' ? ca / cl : (ca - inv) / cl;
      return {
        type: 'numeric', ch: 21, tol: 0.02, answer: r2(v),
        stem: '流动资产 ' + money(ca) + '（其中存货 ' + money(inv) + '）；流动负债 ' + money(cl) + '。求' +
          (which === 'current' ? '流动比率' : '速动比率') + '（填数字，如 1.5）。',
        explain: (which === 'current'
          ? '流动比率 = 流动资产 ÷ 流动负债 = ' + money(ca) + ' ÷ ' + money(cl)
          : '速动比率 =（流动资产 − 存货）÷ 流动负债 =（' + money(ca) + ' − ' + money(inv) + '）÷ ' + money(cl)) +
          ' = **' + r2(v) + ' : 1**。'
      };
    },

    /** 存货周转率 */
    inventoryTurn: function () {
      var cos = R(180, 480) * 1000, ai = R(20, 60) * 1000;
      return {
        type: 'numeric', ch: 21, tol: 0.06, answer: r2(cos / ai),
        stem: '本年销售成本 ' + money(cos) + '，平均存货 ' + money(ai) + '。存货周转率是几次？（保留两位小数）',
        explain: '存货周转率 = 销售成本 ÷ 平均存货 = ' + money(cos) + ' ÷ ' + money(ai) + ' = **' + r2(cos / ai) + ' 次**。分子用销售成本，不是销售额。'
      };
    },

    /** 毛利率 / 加成率互换 */
    marginMarkup: function () {
      var mk = pick([20, 25, 33, 50, 60]);
      var margin = r2(mk / (100 + mk) * 100);
      var mode = pick(['toMargin', 'toMarkup']);
      if (mode === 'toMargin') {
        return {
          type: 'numeric', ch: 20, unit: '%', tol: 0.06, answer: margin,
          stem: '某商品按成本加成（mark-up）' + mk + '% 定价。其毛利率（margin）是多少？（填数字，保留两位小数）',
          explain: '设成本 100，售价 100 + ' + mk + ' = ' + (100 + mk) + '，毛利 ' + mk + '。margin = ' + mk + ' ÷ ' + (100 + mk) + ' × 100% = **' + margin + '%**。'
        };
      }
      var cost = pick([100, 200, 400]);
      return {
        type: 'numeric', ch: 20, unit: '%', tol: 0.06, answer: r2(mk),
        stem: '某商品成本 $' + cost + '，售价 $' + (cost + cost * margin / 100 | 0) + '。加成率（mark-up）是多少？（填数字）',
        explain: '毛利 = 售价 − 成本。mark-up = 毛利 ÷ **成本** × 100% = **' + r2(mk) + '%**。注意分母是成本，不是售价。'
      };
    }
  };

  /* ============================================================
     分录题
     ============================================================ */
  var JRN = [
    function creditPurchase() {
      var p = pick(NAMES), v = R(2, 30) * 500;
      return {
        type: 'journal', ch: 3, stem: '向「' + p + '」赊购商品 ' + money(v) + '。请编制分录。',
        accounts: ['采购 Purchases', '应付账款 Trade payables', '现金 Cash', '应收账款 Trade receivables', '存货 Inventory', '资本 Capital'],
        entries: [{ a: '采购 Purchases', s: 'dr', v: v }, { a: '应付账款 Trade payables', s: 'cr', v: v }],
        explain: '赊购商品：采购（费用类）增加记借，应付账款（负债）增加记贷。'
      };
    },
    function creditSale() {
      var p = pick(NAMES), v = R(2, 20) * 500;
      return {
        type: 'journal', ch: 3, stem: '向「' + p + '」赊销商品 ' + money(v) + '。请编制分录。',
        accounts: ['应收账款 Trade receivables', '销售 Sales', '现金 Cash', '应付账款 Trade payables', '采购 Purchases', '资本 Capital'],
        entries: [{ a: '应收账款 Trade receivables', s: 'dr', v: v }, { a: '销售 Sales', s: 'cr', v: v }],
        explain: '赊销：应收账款（资产）增加记借，销售（收入）增加记贷。现金不动。'
      };
    },
    function receiveCash() {
      var p = pick(NAMES), v = R(2, 20) * 500;
      return {
        type: 'journal', ch: 3, stem: '客户「' + p + '」以现金偿还欠款 ' + money(v) + '。请编制分录。',
        accounts: ['现金 Cash', '应收账款 Trade receivables', '销售 Sales', '应付账款 Trade payables', '折扣允许 Discounts allowed', '银行 Bank'],
        entries: [{ a: '现金 Cash', s: 'dr', v: v }, { a: '应收账款 Trade receivables', s: 'cr', v: v }],
        explain: '收到现金：现金（资产）增加记借；应收账款（资产）减少记贷。不能再贷记销售——收入早已确认。'
      };
    },
    function paySupplier() {
      var p = pick(NAMES), v = R(2, 30) * 500;
      return {
        type: 'journal', ch: 3, stem: '以银行转账偿还「' + p + '」货款 ' + money(v) + '。请编制分录。',
        accounts: ['应付账款 Trade payables', '银行 Bank', '采购 Purchases', '现金 Cash', '应收账款 Trade receivables', '折扣收到 Discounts received'],
        entries: [{ a: '应付账款 Trade payables', s: 'dr', v: v }, { a: '银行 Bank', s: 'cr', v: v }],
        explain: '还债：应付账款（负债）减少记借；银行（资产）减少记贷。'
      };
    },
    function capitalIn() {
      var v = R(10, 60) * 1000;
      return {
        type: 'journal', ch: 2, stem: '所有者向企业投入现金 ' + money(v) + '。请编制分录。',
        accounts: ['现金 Cash', '资本 Capital', '销售 Sales', '提款 Drawings', '银行 Bank', '贷款 Loan'],
        entries: [{ a: '现金 Cash', s: 'dr', v: v }, { a: '资本 Capital', s: 'cr', v: v }],
        explain: '投入资本：资产（现金）增加记借，所有者权益（资本）增加记贷。'
      };
    },
    function drawings() {
      var v = R(1, 10) * 500;
      return {
        type: 'journal', ch: 2, stem: '所有者从企业取走现金 ' + money(v) + ' 用于个人开支。请编制分录。',
        accounts: ['提款 Drawings', '现金 Cash', '费用 Expenses', '资本 Capital', '银行 Bank', '工资 Wages'],
        entries: [{ a: '提款 Drawings', s: 'dr', v: v }, { a: '现金 Cash', s: 'cr', v: v }],
        explain: '提款不是费用，不进利润表。它减少所有者权益：借提款、贷现金，年末再结转到资本账户。'
      };
    },
    function badDebt() {
      var v = R(1, 8) * 500;
      return {
        type: 'journal', ch: 13, stem: '客户破产，其欠款 ' + money(v) + ' 确认无法收回，予以注销。请编制分录。',
        accounts: ['坏账 Irrecoverable debts', '应收账款 Trade receivables', '坏账准备 Allowance', '现金 Cash', '销售 Sales'],
        entries: [{ a: '坏账 Irrecoverable debts', s: 'dr', v: v }, { a: '应收账款 Trade receivables', s: 'cr', v: v }],
        explain: '注销坏账：坏账（费用）增加记借；应收账款（资产）减少记贷。不碰坏账准备账户。'
      };
    },
    function accrue() {
      var v = R(4, 20) * 100, kind = pick(['水电费 Utilities', '工资 Wages', '租金 Rent']);
      return {
        type: 'journal', ch: 12, stem: '年末计提尚未支付的' + kind.split(' ')[1] + ' ' + money(v) + '。请编制分录。',
        accounts: [kind, '应计费用 Accrued expenses', '预付费用 Prepaid expenses', '现金 Cash', '银行 Bank'],
        entries: [{ a: kind, s: 'dr', v: v }, { a: '应计费用 Accrued expenses', s: 'cr', v: v }],
        explain: '应计费用：费用（借方）增加，同时形成一项负债（应计费用，贷方）。付款时再冲销该负债。'
      };
    },
    function depCharge() {
      var v = R(3, 15) * 1000;
      return {
        type: 'journal', ch: 11, stem: '年末计提设备折旧 ' + money(v) + '。请编制分录。',
        accounts: ['折旧费用 Depreciation expense', '累计折旧 Accumulated depreciation', '设备 Equipment', '现金 Cash', '银行 Bank'],
        entries: [{ a: '折旧费用 Depreciation expense', s: 'dr', v: v }, { a: '累计折旧 Accumulated depreciation', s: 'cr', v: v }],
        explain: '折旧费用记借；累计折旧记贷（它是资产的减项账户，本身是贷方余额）。不能直接贷记「设备」——原价要保留在账上。'
      };
    }
  ];

  /* ============================================================
     填表题
     ============================================================ */
  var TBL = [
    function depSchedule() {
      var c = R(20, 50) * 1000, life = 5, res = 0;
      var annual = c / life;
      return {
        type: 'table', ch: 11,
        stem: '设备成本 ' + money(c) + '，使用 5 年，无残值，直线法折旧。请补全折旧表（第 2 年）。',
        head: ['年度', '本年折旧', '累计折旧', '账面净值'],
        rows: [
          { type: 'row', cells: [{ t: '第 1 年' }, { n: money(annual) }, { n: money(annual) }, { n: money(c - annual) }] },
          { type: 'row', cells: [{ t: '第 2 年' }, { in: annual }, { in: annual * 2 }, { in: c - annual * 2 }] },
          { type: 'row', cells: [{ t: '第 3 年' }, { n: money(annual) }, { n: money(annual * 3) }, { n: money(c - annual * 3) }] }
        ],
        explain: '直线法每年折旧额相同 = ' + money(c) + ' ÷ 5 = ' + money(annual) + '。累计折旧逐年累加，账面净值 = 成本 − 累计折旧。'
      };
    },
    function cosTable() {
      var open = R(10, 30) * 1000, pur = R(150, 280) * 1000, ret = R(3, 10) * 1000;
      var carr = R(2, 6) * 1000, close = R(12, 35) * 1000;
      var net = pur - ret, cosv = open + net + carr - close;
      return {
        type: 'table', ch: 14,
        stem: '根据下列数据编制销售成本计算表（金额单位 $）。',
        head: ['项目', '金额'],
        rows: [
          { type: 'row', cells: [{ t: '期初存货' }, { n: money(open) }] },
          { type: 'row', cells: [{ t: '采购' }, { n: money(pur) }] },
          { type: 'row', cells: [{ t: '减：采购退货' }, { n: '(' + ret.toLocaleString() + ')' }] },
          { type: 'row', cells: [{ t: '净采购', indent: true }, { in: net }] },
          { type: 'row', cells: [{ t: '加：进货运费' }, { n: money(carr) }] },
          { type: 'row', cells: [{ t: '减：期末存货' }, { n: '(' + close.toLocaleString() + ')' }] },
          { type: 'total', cells: [{ t: '销售成本' }, { in: cosv }] }
        ],
        explain: '净采购 = ' + money(pur) + ' − ' + money(ret) + ' = ' + money(net) + '；销售成本 = ' + money(open) + ' + ' + money(net) + ' + ' + money(carr) + ' − ' + money(close) + ' = ' + money(cosv) + '。注意进货运费进成本，销货运费不进。'
      };
    },
    function profitTable() {
      var sales = R(300, 600) * 1000, gpm = pick([25, 30, 40]);
      var gp = sales * gpm / 100, cosv = sales - gp;
      var e1 = Math.round(gp * 0.3 / 1000) * 1000, e2 = Math.round(gp * 0.15 / 1000) * 1000;
      return {
        type: 'table', ch: 15,
        stem: '已知销售 ' + money(sales) + '、毛利率 ' + gpm + '%、销售费用 ' + money(e1) + '、管理费用 ' + money(e2) + '。补全利润表。',
        head: ['项目', '金额'],
        rows: [
          { type: 'row', cells: [{ t: '销售' }, { n: money(sales) }] },
          { type: 'row', cells: [{ t: '减：销售成本' }, { in: cosv }] },
          { type: 'total', cells: [{ t: '毛利' }, { in: gp }] },
          { type: 'row', cells: [{ t: '减：销售费用' }, { n: money(e1) }] },
          { type: 'row', cells: [{ t: '减：管理费用' }, { n: money(e2) }] },
          { type: 'total', cells: [{ t: '净利润' }, { in: gp - e1 - e2 }] }
        ],
        explain: '销售成本 = 销售 × (1 − 毛利率) = ' + money(cosv) + '；毛利 = ' + money(gp) + '；净利润 = 毛利 − 费用 = ' + money(gp - e1 - e2) + '。'
      };
    },
    function sfpTable() {
      var nca = R(30, 90) * 1000, inv = R(10, 40) * 1000, rec = R(15, 50) * 1000;
      var bank = R(10, 40) * 1000, pay = R(15, 45) * 1000;
      var cap = nca + inv + rec + bank - pay;
      return {
        type: 'table', ch: 15,
        stem: '根据下列余额补全资产负债表（金额单位 $）：设备 ' + money(nca) + '、存货 ' + money(inv) + '、应收账款 ' + money(rec) + '、银行 ' + money(bank) + '、应付账款 ' + money(pay) + '。资本为倒挤数。',
        head: ['项目', '金额'],
        rows: [
          { type: 'sec', label: '资产' },
          { type: 'row', cells: [{ t: '非流动资产', indent: true }, { n: money(nca) }] },
          { type: 'row', cells: [{ t: '流动资产', indent: true }, { in: inv + rec + bank }] },
          { type: 'total', cells: [{ t: '资产合计' }, { in: nca + inv + rec + bank }] },
          { type: 'sec', label: '权益与负债' },
          { type: 'row', cells: [{ t: '流动负债', indent: true }, { n: money(pay) }] },
          { type: 'row', cells: [{ t: '资本（倒挤）', indent: true }, { in: cap }] },
          { type: 'total', cells: [{ t: '权益与负债合计' }, { in: pay + cap }] }
        ],
        explain: '流动资产 = ' + money(inv + rec + bank) + '；资产合计 = ' + money(nca + inv + rec + bank) + '。资本 = 资产合计 − 负债 = ' + money(nca + inv + rec + bank) + ' − ' + money(pay) + ' = ' + money(cap) + '。两边必须相等。'
      };
    }
  ];

  /* ============================================================
     出口
     ============================================================ */
  function makeNum() {
    var keys = Object.keys(NUM);
    var k = keys[Math.floor(Math.random() * keys.length)];
    var q = NUM[k]();
    q.id = nid('num-' + k);
    if (q.tol == null) q.tol = 0.01;
    return q;
  }
  function makeJournal() {
    var f = JRN[Math.floor(Math.random() * JRN.length)];
    var q = f();
    q.id = nid('jrn');
    return q;
  }
  function makeTable() {
    var f = TBL[Math.floor(Math.random() * TBL.length)];
    var q = f();
    q.id = nid('tbl');
    return q;
  }

  window.GENERATORS = {
    numeric: makeNum,
    journal: makeJournal,
    table: makeTable
  };
})();
