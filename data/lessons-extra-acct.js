/* ============================================================
   lessons-extra-acct.js — 会计 27 章补充块（自动生成，勿手改）
   生成器：tools/gen-extra-acct.py
   每章补一套可复用的解题流程；缺范例/速查的章再补一块。中英逐块对应。
   ============================================================ */
window.LESSONS_EXTRA = window.LESSONS_EXTRA || {};
window.LESSONS_EXTRA.acct = {
  1: {
    blocks: [
      {
        "t": "steps",
        "title": "会计题的四问",
        "items": [
          "这件事属于哪个环节：记录、分类、汇总、分析？先分清簿记与会计的边界。",
          "它影响哪张报表：利润表（流量）、财务状况表（存量），还是都影响？",
          "有没有一笔「对方」：复式记账每笔都要有对手方，找不到说明分类错了。",
          "它给谁看：管理者、银行、税务，关注点不同，措辞也不同。"
        ]
      },
      {
        "t": "worked",
        "title": "判断：这属于簿记还是会计？",
        "body": "某公司本月做了三件事：①录入 50 笔销售；②编制利润表；③分析毛利率下降的原因。",
        "steps": [
          "① 只是按规则记录，不需判断 → 簿记。",
          "② 需要汇总、分类、按准则列报 → 会计。",
          "③ 需要解释数字背后的经营含义 → 会计（分析层）。"
        ],
        "answer": "簿记负责「记下来」，会计负责「说明白」。判断标准只有一条：这件事需不需要专业判断。"
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four questions to ask of any accounting task",
        "items": [
          "Which stage is this — recording, classifying, summarising, analysing? That separates book-keeping from accounting.",
          "Which statement does it touch: income statement (flows), statement of financial position (stocks), or both?",
          "Where is the other side? Every entry needs a counterpart; if you cannot find it, the classification is wrong.",
          "Who reads it — managers, the bank, the tax office? The audience shapes the answer."
        ]
      },
      {
        "t": "worked",
        "title": "Book-keeping or accounting?",
        "body": "Three tasks this month: (i) entering 50 sales; (ii) preparing the income statement; (iii) explaining a fall in gross margin.",
        "steps": [
          "(i) Recording under fixed rules, no judgement → book-keeping.",
          "(ii) Summarising, classifying and presenting under standards → accounting.",
          "(iii) Explaining what the numbers mean for the business → accounting (analysis)."
        ],
        "answer": "Book-keeping records; accounting explains. The test is whether professional judgement is needed."
      }
    ] }
  },
  2: {
    blocks: [
      {
        "t": "steps",
        "title": "用恒等式做题的四步",
        "items": [
          "写出 A = C + L，先把已知量填进去。",
          "每笔交易只问：它同时改变哪两个（或几个）位置？",
          "按「同增同减仍平」检查：资产增、负债增，两边同加。",
          "最后代入数字验证，两边必须相等。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps with the accounting equation",
        "items": [
          "Write A = C + L and fill in what you know.",
          "For each transaction ask: which two (or more) positions change at once?",
          "Check the rule: assets up with liabilities up keeps it balanced.",
          "Substitute the numbers at the end; both sides must agree."
        ]
      }
    ] }
  },
  3: {
    blocks: [
      {
        "t": "steps",
        "title": "写分录的四步",
        "items": [
          "认出两个受影响的账户：先问「得到什么、付出什么」。",
          "判断账户类型：资产、负债、资本、收入、费用。",
          "按增减定方向：资产增加记借，负债与资本增加记贷，收入记贷，费用记借。",
          "写完立刻查：借贷合计相等，且账户名用账簿原名。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps to write an entry",
        "items": [
          "Identify the accounts affected: what was received, what was given.",
          "Classify each: asset, liability, capital, income or expense.",
          "Apply the rules: assets increase on debit; liabilities, capital and income on credit; expenses on debit.",
          "Check at once: debits equal credits and every name matches the ledger."
        ]
      }
    ] }
  },
  4: {
    blocks: [
      {
        "t": "steps",
        "title": "看单据的三步",
        "items": [
          "认来源：谁开的、给谁的——发票由卖方开给买方。",
          "看作用：发票证明赊销/赊购，贷项通知单减少应收。",
          "落到账上：决定它进销货、购货还是退货日记账。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Three steps to read a business document",
        "items": [
          "Identify the source: an invoice is issued by the seller to the buyer.",
          "Identify the effect: an invoice evidences a credit sale or purchase; a credit note reduces receivables.",
          "Record it: this decides sales, purchases or returns journal."
        ]
      }
    ] }
  },
  5: {
    blocks: [
      {
        "t": "steps",
        "title": "原始分录簿的四步",
        "items": [
          "按交易性质选本子：赊销→销售日记账，赊购→购货日记账。",
          "只记赊账；现销现购直接进现金簿。",
          "每笔写清日期、对方名称、金额与发票号。",
          "月末合计一次，做总额过账。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps for books of prime entry",
        "items": [
          "Choose the book by nature: credit sales to the sales journal, credit purchases to the purchases journal.",
          "Record credit transactions only; cash sales and purchases go straight to the cash book.",
          "Write date, name, amount and invoice number for every line.",
          "Total the book once a month and post the total."
        ]
      }
    ] }
  },
  6: {
    blocks: [
      {
        "t": "steps",
        "title": "试算平衡表的三步",
        "items": [
          "把总账余额列成借贷两栏。",
          "各栏相加比较，不等先求差额。",
          "拿差额找线索：能被 2 整除可能是方向记反，能被 9 整除可能是数字颠倒。"
        ]
      },
      {
        "t": "worked",
        "title": "差额怎么用（示例）",
        "body": "借方合计 48,600，贷方合计 48,330，差额 270。",
        "steps": [
          "270 能被 9 整除 → 怀疑数字颠倒。",
          "试 630 与 360：差正好 270。",
          "也可能是漏记 270：查有没有只过一边的分录。"
        ],
        "answer": "先按「能否被 9 整除」分类，再回账簿找那一笔，比从头翻一遍快十倍。"
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Three steps for a trial balance",
        "items": [
          "List every ledger balance in debit and credit columns.",
          "Add each column and find the difference.",
          "Read the difference: divisible by 2 suggests a reversed entry, by 9 suggests transposed digits."
        ]
      },
      {
        "t": "worked",
        "title": "Using the difference",
        "body": "Debit total 48,600, credit total 48,330. The difference is 270.",
        "steps": [
          "270 is divisible by 9, so suspect transposed digits.",
          "Try 630 and 360: the difference is exactly 270.",
          "Also check for a 270 posted to one side only."
        ],
        "answer": "Classify the difference first, then hunt the one entry."
      }
    ] }
  },
  7: {
    blocks: [
      {
        "t": "steps",
        "title": "改错题的四步",
        "items": [
          "先判断错误有没有让试算表不平：单边错不平，双边同错平。",
          "不平的才动暂记账户；对称错误只用日记分录。",
          "更正写成「冲掉错的 + 记对的」，或一行净额。",
          "暂记账户期末必须为零。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps for correcting errors",
        "items": [
          "Decide whether the error makes the trial balance disagree.",
          "Only the disagreeing kind uses the suspense account.",
          "Write the correction as “reverse then record”, or as one net entry.",
          "The suspense account must be nil at the year end."
        ]
      }
    ] }
  },
  8: {
    blocks: [
      {
        "t": "steps",
        "title": "银行调节表的四步",
        "items": [
          "两个起点选一个，全题只用一种。",
          "现金簿这边：未兑现支票减，未入账存款加。",
          "对账单这边：银行代收、利息、手续费、退票。",
          "两边调成同一个数，写进财务状况表。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps for a bank reconciliation",
        "items": [
          "Pick one starting point and stay with it.",
          "Cash book side: deduct unpresented cheques, add unrecorded deposits.",
          "Statement side: direct credits, interest, charges, dishonoured cheques.",
          "Both sides must end at the same figure for the statement of financial position."
        ]
      }
    ] }
  },
  9: {
    blocks: [
      {
        "t": "steps",
        "title": "控制账户的四步",
        "items": [
          "分清控制账户（总额）与明细账（逐笔）。",
          "把明细账余额加总，与控制账户比。",
          "差额找原因：漏过账、过错方向、加总错。",
          "不能只调控制账户去凑明细账。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps for control accounts",
        "items": [
          "Keep the control account (totals) and the ledger (line by line) apart.",
          "Add the ledger balances and compare with the control balance.",
          "Trace the difference: missed posting, wrong side, addition slip.",
          "Never adjust the control account merely to match."
        ]
      }
    ] }
  },
  10: {
    blocks: [
      {
        "t": "steps",
        "title": "资本性还是收益性：三问",
        "items": [
          "能用超过一个会计期间吗？能 → 资本性。",
          "让资产变大变强，还是维持原样？变大 → 资本性。",
          "买资产本身，还是买相关服务？前者资本化，后者费用化。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Capital or revenue: three questions",
        "items": [
          "Will it last more than one period? Yes means capital.",
          "Does it make the asset bigger and better? Yes means capital.",
          "Buying the asset itself, or services around it? Capitalise the former."
        ]
      }
    ] }
  },
  11: {
    blocks: [
      {
        "t": "steps",
        "title": "折旧与处置的四步",
        "items": [
          "算本期折旧：直线法（成本 − 残值）÷ 年限，余额递减法用净值 × 百分比。",
          "处置时把成本与累计折旧一起转出。",
          "卖价与净值之差是处置盈亏，进利润表。",
          "处置后该资产两个账户都必须归零。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps for depreciation and disposal",
        "items": [
          "Compute the charge: straight line (cost − residual) ÷ life; reducing balance net book value × %.",
          "On disposal transfer out both cost and accumulated depreciation.",
          "Proceeds minus net book value is the profit or loss on disposal.",
          "Both accounts for that asset must be nil afterwards."
        ]
      }
    ] }
  },
  12: {
    blocks: [
      {
        "t": "steps",
        "title": "应计与预付的三步",
        "items": [
          "判断时点：钱已动，服务跨期。",
          "分清其他应收（已付属下期）与其他应付（已用未付）。",
          "调整只动两个账户：费用/收入 与 应收/应付。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Three steps for accruals and prepayments",
        "items": [
          "Check the timing: cash has moved but the service falls elsewhere.",
          "Separate other receivables (paid, next period) from other payables (used, unpaid).",
          "The adjustment touches one expense/income account and one receivable/payable."
        ]
      }
    ] }
  },
  13: {
    blocks: [
      {
        "t": "steps",
        "title": "坏账题的四步",
        "items": [
          "分清已确认坏账（直接冲销）与估计（做准备）。",
          "算准备时基数先扣掉已确认坏账。",
          "本年准备与上年准备之差进利润表。",
          "净应收 = 应收总额 − 已确认坏账 − 坏账准备。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps for bad debts",
        "items": [
          "Separate written-off debts from the estimate of doubtful ones.",
          "Deduct written-off debts before computing the allowance.",
          "Only the change in the allowance goes to the income statement.",
          "Net receivables = total − written off − allowance."
        ]
      }
    ] }
  },
  14: {
    blocks: [
      {
        "t": "steps",
        "title": "存货计价的四步",
        "items": [
          "确认成本包含什么：买价 + 运费 + 关税，不含可退的税。",
          "FIFO：先买先卖，期末按最近进价。",
          "AVCO：每次进货重算加权平均。",
          "期末按成本与可变现净值孰低计量。"
        ]
      },
      {
        "t": "table",
        "title": "FIFO 与 AVCO 对照",
        "head": [
          "项目",
          "FIFO",
          "AVCO"
        ],
        "rows": [
          [
            "销货成本",
            "按最早进价",
            "按加权平均单价"
          ],
          [
            "期末存货",
            "按最近进价",
            "按加权平均单价"
          ],
          [
            "物价上涨时",
            "毛利偏高、存货偏高",
            "两者居中"
          ],
          [
            "适用场合",
            "易腐、有批次",
            "同质、大量"
          ]
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps for inventory valuation",
        "items": [
          "Decide what cost includes: price plus carriage and duty, excluding recoverable tax.",
          "FIFO: earliest units sold first, closing inventory at latest prices.",
          "AVCO: recompute the weighted average after each purchase.",
          "Measure at the lower of cost and net realisable value."
        ]
      },
      {
        "t": "table",
        "title": "FIFO against AVCO",
        "head": [
          "Item",
          "FIFO",
          "AVCO"
        ],
        "rows": [
          [
            "Cost of sales",
            "Earliest prices",
            "Weighted average"
          ],
          [
            "Closing inventory",
            "Latest prices",
            "Weighted average"
          ],
          [
            "When prices rise",
            "Higher profit, higher inventory",
            "Middle values"
          ],
          [
            "Best suited to",
            "Perishable or batched goods",
            "Homogeneous bulk goods"
          ]
        ]
      }
    ] }
  },
  15: {
    blocks: [
      {
        "t": "steps",
        "title": "编报表的四步",
        "items": [
          "先算销货成本：期初 + 采购 − 购货退回 + 运费进 − 期末。",
          "毛利 = 收入 − 销货成本；利润 = 毛利 + 其他收入 − 费用。",
          "财务状况表按非流动→流动、资本→负债排。",
          "资产合计必须等于资本 + 负债。"
        ]
      },
      {
        "t": "worked",
        "title": "销货成本算一遍",
        "body": "期初存货 3,000，采购 20,000，购货退回 500，期末存货 4,000，收入 30,000。",
        "steps": [
          "净采购 = 20,000 − 500 = 19,500。",
          "可供销售 = 3,000 + 19,500 = 22,500。",
          "销货成本 = 22,500 − 4,000 = 18,500。",
          "毛利 = 30,000 − 18,500 = 11,500。"
        ],
        "answer": "销货成本 18,500，毛利 11,500（毛利率 38.3%）。漏掉购货退回会使销货成本多 500。"
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps to build the statements",
        "items": [
          "Cost of sales: opening + purchases − returns outwards + carriage inwards − closing.",
          "Gross profit = revenue − cost of sales; profit = gross profit + other income − expenses.",
          "Order the statement of financial position: non-current then current; capital then liabilities.",
          "Total assets must equal capital plus liabilities."
        ]
      },
      {
        "t": "worked",
        "title": "Cost of sales worked",
        "body": "Opening inventory 3,000, purchases 20,000, returns outwards 500, closing 4,000, revenue 30,000.",
        "steps": [
          "Net purchases = 20,000 − 500 = 19,500.",
          "Goods available = 3,000 + 19,500 = 22,500.",
          "Cost of sales = 22,500 − 4,000 = 18,500.",
          "Gross profit = 30,000 − 18,500 = 11,500."
        ],
        "answer": "Cost of sales 18,500 and gross profit 11,500 (38.3%). Omitting returns overstates cost by 500."
      }
    ] }
  },
  16: {
    blocks: [
      {
        "t": "steps",
        "title": "合伙企业分配的四步",
        "items": [
          "先定可供分配利润。",
          "按顺序扣：薪金 → 资本利息 → 剩余按比例。",
          "薪金与利息是分配，不是费用。",
          "各人所得之和必须等于可分配利润。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps for partnership appropriation",
        "items": [
          "Start from the profit available.",
          "Deduct in order: salaries, interest on capital, then the remainder in ratio.",
          "Salaries and interest are appropriations, not expenses.",
          "The shares must add back to the profit available."
        ]
      }
    ] }
  },
  17: {
    blocks: [
      {
        "t": "steps",
        "title": "有限公司的四步",
        "items": [
          "分清股本（名义价值）与股本溢价。",
          "股利从留存收益分，不是费用。",
          "留存收益 = 期初 + 利润 − 股利。",
          "权益合计 = 股本 + 溢价 + 公积 + 留存收益。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps for limited companies",
        "items": [
          "Separate share capital (nominal value) from share premium.",
          "Dividends come out of retained earnings; they are not an expense.",
          "Retained earnings = opening + profit − dividends.",
          "Total equity = capital + premium + reserves + retained earnings."
        ]
      }
    ] }
  },
  18: {
    blocks: [
      {
        "t": "steps",
        "title": "俱乐部账的三步",
        "items": [
          "会费按权责发生制：本年应收才计收入。",
          "收支账户不是利润表；用累积基金代替资本。",
          "累积基金期末 = 期初 + 盈余（或 − 赤字）。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Three steps for club accounts",
        "items": [
          "Subscriptions follow accruals: only this year's entitlement is income.",
          "The receipts and payments account is not an income statement; an accumulated fund replaces capital.",
          "Closing fund = opening fund + surplus (or − deficit)."
        ]
      }
    ] }
  },
  19: {
    blocks: [
      {
        "t": "steps",
        "title": "制造账户的四步",
        "items": [
          "先算直接材料消耗：期初材料 + 采购 − 期末。",
          "材料 + 直接人工 + 直接费用 = 直接成本。",
          "加制造费用、调在产品，得生产成本。",
          "生产成本转产成品，再进销货成本。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps for a manufacturing account",
        "items": [
          "Materials consumed: opening materials + purchases − closing.",
          "Materials + direct labour + direct expenses = prime cost.",
          "Add factory overheads and adjust work in progress for cost of production.",
          "Transfer to finished goods, then into cost of sales."
        ]
      }
    ] }
  },
  20: {
    blocks: [
      {
        "t": "steps",
        "title": "不完整记录的四步",
        "items": [
          "先编期初与期末财务状况表求资本。",
          "利润 = 期末资本 − 期初资本 + 提款 − 追加投入。",
          "缺项用倒挤：把已知量代入上式。",
          "结果为负，说明某项方向反了。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps for incomplete records",
        "items": [
          "Prepare opening and closing statements of affairs to find capital.",
          "Profit = closing capital − opening capital + drawings − capital introduced.",
          "Find a missing item by substitution into that relation.",
          "A negative result means one item has the wrong sign."
        ]
      }
    ] }
  },
  21: {
    blocks: [
      {
        "t": "steps",
        "title": "算比率的四步",
        "items": [
          "先写公式再代数，公式错整题零分。",
          "分子分母口径一致：都用期末，或都用平均。",
          "结果写成百分比或倍数，注明保留位数。",
          "自检：毛利率不超过 100%，流动比率低于 1 说明吃紧。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps for ratio calculations",
        "items": [
          "Write the formula before substituting.",
          "Keep numerator and denominator consistent.",
          "State the result as a percentage or multiple with the rounding asked.",
          "Check: gross margin cannot exceed 100%; a current ratio below 1 signals strain."
        ]
      }
    ] }
  },
  22: {
    blocks: [
      {
        "t": "steps",
        "title": "解读比率的三步",
        "items": [
          "先比趋势，再比同业。",
          "每个变化写「原因 + 后果」两句。",
          "警惕矛盾：毛利率升而净利率降，说明费用失控。"
        ]
      },
      {
        "t": "worked",
        "title": "一句话怎么写成两句话",
        "body": "毛利率由 25% 升至 30%，但毛利额由 50,000 降到 45,000。",
        "steps": [
          "原因：提价或采购成本下降。",
          "后果：销量下降，总额少了 5,000。",
          "结论：提价伤了销量。"
        ],
        "answer": "比率与金额要一起看，单看比率会得出「经营变好」的错误结论。"
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Three steps for interpreting ratios",
        "items": [
          "Compare over time first, then against the industry.",
          "Every change needs a cause and a consequence.",
          "Watch contradictions: rising gross margin with falling net margin means costs are out of control."
        ]
      },
      {
        "t": "worked",
        "title": "Turning one sentence into two",
        "body": "Gross margin rose from 25% to 30%, but gross profit fell from 50,000 to 45,000.",
        "steps": [
          "Cause: higher prices or cheaper buying.",
          "Consequence: volume fell, so the absolute profit dropped by 5,000.",
          "Conclusion: the price rise damaged sales."
        ],
        "answer": "Read the ratio and the amount together; the ratio alone misleads."
      }
    ] }
  },
  23: {
    blocks: [
      {
        "t": "steps",
        "title": "利益相关者题的三步",
        "items": [
          "列出使用者：所有者、管理者、银行、供应商、员工、税务。",
          "每人只关心一两件事：银行看偿债，供应商看流动性。",
          "把具体数字指给对应的人，不要泛泛说「有助于决策」。"
        ]
      },
      {
        "t": "worked",
        "title": "把数字指给对的人看",
        "body": "流动比率 0.8，速动比率 0.5，资产负债率 70%。",
        "steps": [
          "银行：短期偿债偏弱，续贷需担保。",
          "供应商：变现慢，建议缩短账期。",
          "员工：负债率偏高，长期承诺需关注。"
        ],
        "answer": "同一份报表，三个人看三件事。"
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Three steps for stakeholders",
        "items": [
          "List the users: owners, managers, banks, suppliers, employees, tax authorities.",
          "Each cares about one or two things: banks about solvency, suppliers about liquidity.",
          "Point each user at specific numbers; never write a vague “helps decision-making”."
        ]
      },
      {
        "t": "worked",
        "title": "Point the numbers at the right reader",
        "body": "Current ratio 0.8, quick ratio 0.5, gearing 70%.",
        "steps": [
          "Bank: short-term solvency is weak; refinancing needs security.",
          "Supplier: slow conversion to cash; shorten credit terms.",
          "Staff: high gearing; long-term promises deserve attention."
        ],
        "answer": "One set of statements, three different concerns."
      }
    ] }
  },
  24: {
    blocks: [
      {
        "t": "steps",
        "title": "局限性的四个角度",
        "items": [
          "历史成本：按买入价记，与现值无关。",
          "货币计量：品牌、员工能力无法入账。",
          "估计判断：折旧年限、坏账比例由人定。",
          "期间切割：跨期项目靠应计与递延。"
        ]
      },
      {
        "t": "worked",
        "title": "账面值 vs 实际值",
        "body": "十年前 200,000 买的店铺现价 900,000；自创品牌每年溢价约 100,000。",
        "steps": [
          "店铺按历史成本 200,000 列示，差 700,000 不体现。",
          "自创品牌不入账。",
          "权益被低估约 800,000。"
        ],
        "answer": "历史成本与货币计量两条局限的合体：看得见的按旧价，看不见的不入账。"
      },
      {
        "t": "table",
        "title": "四类局限与对应例子",
        "head": [
          "角度",
          "问题",
          "例子"
        ],
        "rows": [
          [
            "历史成本",
            "与市价脱节",
            "十年前买的地按原价记"
          ],
          [
            "货币计量",
            "非财务信息缺失",
            "员工培训、客户忠诚度"
          ],
          [
            "估计判断",
            "可被人为调整",
            "折旧年限由 5 年改 10 年"
          ],
          [
            "期间切割",
            "跨期项目需分摊",
            "年末大额赊销"
          ]
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four angles on the limitations",
        "items": [
          "Historical cost: carried at what was paid, not what it is worth.",
          "Money measurement: brands and staff skill cannot be entered.",
          "Estimation: useful lives and allowances are chosen by people.",
          "Period cut-off: accruals and deferrals shift figures between years."
        ]
      },
      {
        "t": "worked",
        "title": "Book value against real value",
        "body": "A shop bought ten years ago for 200,000 is worth 900,000; a self-created brand adds about 100,000 a year.",
        "steps": [
          "The shop stays at 200,000; the 700,000 difference is invisible.",
          "The brand is not recognised at all.",
          "Equity is understated by about 800,000."
        ],
        "answer": "Historical cost plus money measurement: old prices for visible assets, nothing for invisible ones."
      },
      {
        "t": "table",
        "title": "Four limitations and an example each",
        "head": [
          "Angle",
          "Problem",
          "Example"
        ],
        "rows": [
          [
            "Historical cost",
            "Out of step with market value",
            "Land bought ten years ago at cost"
          ],
          [
            "Money measurement",
            "Non-financial information missing",
            "Staff training, customer loyalty"
          ],
          [
            "Estimation",
            "Can be adjusted by choice",
            "Useful life changed from 5 to 10 years"
          ],
          [
            "Period cut-off",
            "Items must be apportioned",
            "Large credit sales near year end"
          ]
        ]
      }
    ] }
  },
  25: {
    blocks: [
      {
        "t": "steps",
        "title": "会计原则题的四步",
        "items": [
          "先认情境属于哪条原则。",
          "用「违反会怎样」反推：数字偏大还是偏小。",
          "审慎不等于故意低估：不预计利润，但要预计损失。",
          "点名原则 + 说明处理，两句话即可。"
        ]
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Four steps for accounting principles",
        "items": [
          "Identify which principle the situation tests.",
          "Argue from the consequence: too high or too low, and who is harmed.",
          "Prudence is not understatement: do not anticipate profit, but provide for losses.",
          "Name the principle and state the treatment."
        ]
      }
    ] }
  },
  26: {
    blocks: [
      {
        "t": "steps",
        "title": "伦理题的答题框架",
        "items": [
          "指出谁受影响：股东、员工、债权人、公众。",
          "指出违反什么：诚信、客观、胜任、保密。",
          "给出应该怎么做：拒绝、上报、记录、辞职。",
          "不要只写「不道德」，要写具体动作。"
        ]
      },
      {
        "t": "worked",
        "title": "一个情境，四种反应",
        "body": "会计发现经理把私人支出记作公司费用，金额不大，经理说「下月补回来」。",
        "steps": [
          "先记录事实：金额、日期、凭证号。",
          "按诚信与客观原则，这笔支出必须调整。",
          "沟通顺序：先说明依据，被拒再上报。",
          "若被要求伪造凭证，保留证据并考虑向监管反映。"
        ],
        "answer": "伦理题的分不在「说不道德」，而在「做什么、按什么顺序做」。"
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "An answer frame for ethics questions",
        "items": [
          "Name who is affected: shareholders, employees, creditors, the public.",
          "Name what is breached: integrity, objectivity, competence, confidentiality.",
          "Say what should be done: refuse, escalate, document, resign.",
          "Never stop at “it is unethical”; give the action."
        ]
      },
      {
        "t": "worked",
        "title": "One situation, four moves",
        "body": "An accountant finds a private expense recorded as a company cost; the manager says it will be “put back next month”.",
        "steps": [
          "Record the facts: amount, date, document number.",
          "Under integrity and objectivity the expense must be adjusted.",
          "Escalate in order: explain, then follow the reporting line.",
          "If asked to falsify documents, preserve evidence and consider reporting."
        ],
        "answer": "Marks come from what you do and in what order."
      }
    ] }
  },
  27: {
    blocks: [
      {
        "t": "steps",
        "title": "技术与可持续性题的三步",
        "items": [
          "先说技术改变了哪个环节：录入、分类、对账、报表、审计。",
          "再说新风险：数据安全、系统错误、依赖单一供应商。",
          "最后说可持续性：环境与社会成本怎么计量、为何难入账。"
        ]
      },
      {
        "t": "worked",
        "title": "自动化到底改变了什么",
        "body": "上线发票识别后录入量降 70%，月末出现三笔重复入账。",
        "steps": [
          "改变的是录入环节：人工抄录变机器识别。",
          "新风险：识别错误与重复入账。",
          "应对：重复校验（供应商 + 发票号 + 金额）。",
          "对会计：工作从「录」转向「查与解释」。"
        ],
        "answer": "技术不消灭会计，它把会计从录入推向校验与分析。"
      }
    ],
    en: { blocks: [
      {
        "t": "steps",
        "title": "Three steps for technology and sustainability",
        "items": [
          "Say which stage changed: capture, classification, reconciliation, reporting, audit.",
          "Say what new risk appeared: data security, systematic error, supplier dependence.",
          "Say what sustainability adds: how to measure environmental and social costs, and why they are hard to record."
        ]
      },
      {
        "t": "worked",
        "title": "What automation actually changed",
        "body": "Invoice recognition cuts data entry by 70%, but three duplicates appear at month end.",
        "steps": [
          "The changed stage is capture: typing became machine reading.",
          "New risk: recognition errors and duplicates.",
          "Control: duplicate checks on supplier + invoice number + amount.",
          "For the accountant the job moves from entering to checking and explaining."
        ],
        "answer": "Technology pushes accounting from data entry towards verification and interpretation."
      }
    ] }
  },
};
