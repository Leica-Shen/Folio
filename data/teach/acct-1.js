/* ============================================================
   teach/acct-1.js — 0452/0985 会计 · 第 1–9 章「教学层」数据
   ------------------------------------------------------------
   结构对齐 docs/TEACHING.md 第 4、5 条：
     mis  = misconception 四段式
            title 学生会这样想 / think 学生口吻原话
            why   这个直觉在什么场合成立（替学生辩护）
            breaks 带数字的反例，说清丢哪一分
            fix   一句话 + 一个自检动作
     self = selfexplain，只问一个「为什么」，
            且问的是本章最容易跳步的那一步
   九章误区各落一处：目的(利润≠现金) / 恒等式(借款≠权益) /
   复式记账(借贷=好坏) / 单据(发票=付款) / 原始分录簿(全部销售) /
   试算表(平衡=没错) / 更正错误(处处开暂记) / 银行调节(未兑现符号) /
   控制账户(改控制账户去凑明细账)。
   术语按剑桥：book-keeping / double entry / trial balance /
   statement of financial position / trade receivables /
   irrecoverable debts / books of prime entry / suspense account。
   ============================================================ */
window.TEACH = window.TEACH || {};
window.TEACH.acct = window.TEACH.acct || {};
Object.assign(window.TEACH.acct, {

/* ==================== 第 1 章 · 会计的目的 ==================== */
1: {
  mis: {
    title: '利润就是口袋里多出来的钱',
    think: '「利润不就是赚到的钱吗？月底银行账户比上个月多 5,000，那这个月利润就是 5,000，账上记的应该也是这个数。」',
    why: '这个直觉在一种生意里几乎全对：菜市场摊位、奶茶店，当天卖多少收多少，没有赊账、没有存货压着、没有先买后付。一天里现金进出的净额确实接近当天赚的钱，所以「利润 = 现金增加」是从真实经验里长出来的，不是瞎猜。',
    breaks: '某月赊销 12,000 美元、现销 3,000 美元，本月收到客户还款 4,000 美元，支付本月费用 2,000 美元，另付上月欠供应商的货款 5,000 美元。银行净变动 = 3,000 + 4,000 − 2,000 − 5,000 = 0，现金一分没多；可利润 = 12,000 + 3,000 − 2,000 = 13,000。差距来自两处：12,000 的赊销还没收到钱（trade receivables），5,000 是上月的成本不是本月的费用。若答「利润 0」，13,000 分全丢；若答 3,000 + 4,000 − 2,000 − 5,000 = 0，连方向都反了——本月是在赚钱，只是钱还没进账。',
    fix: '一句话：**利润看交易发生，现金看钱到没到手，两者是两张不同的表**。自检动作：把每笔收入问一句「货或服务交出去了吗」，交出去就计入本期，别管钱在哪；再把每笔支出问一句「这是本月消耗的吗」。'
  },
  self: {
    ask: '老师会问：为什么赊销 12,000 还没收到一分钱，也要算进本月利润？等收到钱再记不是更稳妥、更不会错吗？',
    answer: '因为利润要回答的是「这段时间的经营活动创造了多少价值」，而不是「这段时间收了多少款」。货已经交付、风险和报酬已经转移、金额可以可靠计量，销售就成立了，收入与对应的成本都属于本期——这正是权责发生制（accrual basis）与配比原则要做的事。若等收款才记，同一笔生意会因为客户付款快慢而被记进不同月份：催得紧的月份利润好看，客户拖两个月的月份利润难看，两个月的经营其实一模一样。利润表于是变成一张「收款时间表」，既不能比较也不能预测。代价是期末必须做调整：未收到的记 trade receivables，未付的记 trade payables，预收预付各归其期。'
  },
  en: {
    mis: {
      title: "Profit is just the cash left over in the bank",
      think: "Profit means the money I made, right? The bank balance went up by 5,000 this month, so profit is 5,000, and that is what the accounts should show.",
      why: "The intuition is nearly correct for one kind of business: a market stall or a bubble tea shop that is paid on the spot, with no credit, no stock tied up and nothing bought on account. There the day's net cash really is close to the day's profit, so 'profit = increase in cash' grows out of real experience rather than guesswork.",
      breaks: "In one month a business makes credit sales of $12,000 and cash sales of $3,000, receives $4,000 from trade receivables, pays $2,000 of this month's expenses and pays $5,000 owed to a supplier for last month's purchases. The bank moves by 3,000 + 4,000 − 2,000 − 5,000 = 0, so cash has not increased at all; yet profit is 12,000 + 3,000 − 2,000 = $13,000. The gap has two causes: the $12,000 credit sale has not been collected (trade receivables), and the $5,000 is last month's cost, not this month's expense. Answering 'profit 0' throws away all 13,000 marks-worth of reasoning; the business was in fact profitable, the money simply had not arrived.",
      fix: "One line: **profit follows the transaction, cash follows the money, and they live on two different statements**. Self-check: for every sale ask 'has the goods or service gone out?'; if yes it belongs to this period whatever the bank says. For every payment ask 'was this month's cost consumed?'"
    },
    self: {
      ask: "A teacher will ask: the $12,000 credit sale has not produced a single dollar yet, so why does it belong in this month's profit? Is it not safer to record it when the cash arrives?",
      answer: "Because profit answers 'how much value did trading create in this period', not 'how much did we collect'. Once the goods are delivered, the risks and rewards have passed and the amount can be measured reliably, the sale exists, and both the revenue and its matching cost belong to this period — this is the accrual basis and the matching principle at work. Recording on receipt instead makes the same sale land in different months depending on how fast the customer pays: a month with firm chasing looks profitable, a month with a slow payer looks bad, although the trading was identical. The income statement then becomes a timetable of collections, useless for comparison or prediction. The price of accrual accounting is the period-end adjustments: unpaid amounts become trade receivables and trade payables, and amounts paid or received in advance are carried to the period they belong to."
    }
  }
},

/* ==================== 第 2 章 · 会计恒等式 ==================== */
2: {
  mis: {
    title: '向银行借来的钱，让我的资本变多了',
    think: '「借了 10,000 进来，银行账户一下多出 10,000，我手上能用的钱变多了，那我的资本当然也多了 10,000。会计恒等式里权益那头就该加 10,000。」',
    why: '生活里「我有多少钱」就是账户里的数字，借到钱的那一刻确实「更有钱花」了，融资成功也确实是件让人高兴的事；而且在独资企业里，老板往企业里投 10,000 现金，权益真的会增加 10,000——同一笔「钱进来」，一个加权益、一个不加，感觉上是自相矛盾。',
    breaks: '期初：资产 50,000 = 负债 10,000 + 权益 40,000。向银行借款 10,000 存入银行。正确的是资产 60,000 = 负债 20,000 + 权益 40,000，权益一分不动。若把借款记成权益：报表写成 60,000 = 10,000 + 50,000，左边 60,000、右边 60,000 居然还平——因为你在同一侧少加了一项，错误被「凑平」掩盖了。要是只加资产不加负债，就是 60,000 ≠ 50,000，差额 10,000 一眼可见。更贵的一处：若把这 10,000 当成收入，利润虚增 10,000，本年利润、期末权益、所得税推算全跟着错，一道 6 分的报表题至少丢 3 分，还会把「资本投入 / 借款 / 收入」三件事彻底学混。',
    fix: '一句话：**只有业主自己放进来或企业自己赚到的，才动权益；借来的钱是负债**。自检动作：每笔交易写完，把 A、L、E 三个数字并排抄一行，验一次 A = L + E；凡「钱进来了」先问「这钱以后要不要还」。'
  },
  self: {
    ask: '老师会问：老板投 10,000 进企业，权益 +10,000；银行借 10,000 进来，权益不动。同样是银行账户多了 10,000，凭什么一个算权益、一个不算？',
    answer: '因为权益衡量的是「企业对业主欠多少」，不是「企业手上有多少钱」。业主投入的 10,000 企业不用还，它属于业主对企业净资产的要求权，所以权益增加；银行借的 10,000 有到期日、要付利息、要还本，它是对第三方的义务，先把资产扣掉一块，剩下的才是业主的。从等式看，交易永远同时动两处：借款是「资产 +10,000、负债 +10,000」，两侧同增所以权益被夹在中间不变；业主投入是「资产 +10,000、权益 +10,000」。判别口径只有一句：这笔钱将来要不要还出去、还不还得出与业主无关。'
  },
  en: {
    mis: {
      title: "Money borrowed from the bank increases my capital",
      think: "I borrowed $10,000 and the bank account jumped by $10,000, so I have $10,000 more to use — my capital must have gone up by $10,000 too, so the equity side of the equation goes up.",
      why: "In daily life 'how much I have' is the number in the account, and borrowing really does give you more spending power; a successful loan feels like a gain. And when a sole trader pays $10,000 into the business, capital really does rise by $10,000 — the same 'money coming in' behaving two different ways feels contradictory.",
      breaks: "Opening position: assets $50,000 = liabilities $10,000 + equity $40,000. The business borrows $10,000, paid into the bank. Correctly: assets $60,000 = liabilities $20,000 + equity $40,000, with equity unchanged. Treat the loan as capital and the statement reads 60,000 = 10,000 + 50,000 — and it still balances, because the same omission on one side cancels out. Add the asset without the liability and you get 60,000 ≠ 50,000, a $10,000 gap you can see. The expensive version: treat the $10,000 as revenue and profit is overstated by $10,000, dragging this year's profit, closing capital and any tax figure with it — at least 3 of the 6 marks in a statement question, and total confusion between capital introduced, a loan and revenue.",
      fix: "One line: **only what the owner puts in or the business earns moves equity; borrowed money is a liability**. Self-check: after each transaction copy A, L and E onto one line and test A = L + E; whenever money comes in, first ask whether it has to be repaid."
    },
    self: {
      ask: "A teacher will ask: the owner pays in $10,000 and equity rises; the bank lends $10,000 and equity does not move. The bank account rose by $10,000 both times — why treat them differently?",
      answer: "Because equity measures what the business owes the owner, not how much cash it holds. The owner's $10,000 never has to be repaid, so it is the owner's claim on the net assets: equity rises. The bank's $10,000 has a repayment date and interest attached, so it is an obligation to a third party that is deducted before the owner's claim is measured. In equation terms every transaction touches two places: the loan is 'assets +10,000, liabilities +10,000', both on the same side, so equity is squeezed out unchanged; the capital introduced is 'assets +10,000, equity +10,000'. The only test you need: does this money have to be paid back to someone who is not the owner?"
    }
  }
},

/* ==================== 第 3 章 · 复式记账体系 ==================== */
3: {
  mis: {
    title: '借方是钱进来，贷方是钱出去，借方是好的一边',
    think: '「借这个字就是往自己这边借进来，贷就是贷出去。所以收到钱记借方，付出去记贷方。借方红了就是进账，贷方红了就是出账。」',
    why: '这不是瞎猜：银行月结单上 debit 一栏印的正是支出、credit 一栏印的是存入，反过来完全对得上；日常语境里「贷款」是钱借进来，「贷方余额」听起来像有余钱。而且现金销售时「Dr Cash」，收钱记借方，恰好和「借方 = 收进来」吻合，第一次记账就验证了这个错误规则。',
    breaks: '收到现金销售 800 美元：正确 Dr Cash 800 / Cr Sales 800。按「收钱记贷方、出货记借方」记成 Dr Sales 800 / Cr Cash 800。于是 Sales 账户出现 800 借方余额，本月销售从 800 变成 −800（影响利润 1,600，不是 800——因为一笔收入被反向写成了负数）；Cash 出现 800 贷方余额，等于银行透支 800，资产变负。而试算表借贷合计依然相等，差额 0，错误完全躲过检查，直到期末做报表才炸。丢的分是双份的：报表数字错 + 你用它推的所有比率错。',
    fix: '一句话：**借方贷方只是账户的左边和右边，谁增谁减由账户类型决定**，与「钱的进出方向」无关。自检动作：每笔先说出账户类型（资产/负债/资本/收入/费用），再说「这一类增加记哪一边」；五类的增加侧要能默写出来，写不出就别动笔。'
  },
  self: {
    ask: '老师会问：为什么一笔交易非要记两个地方、而且方向相反？只记「现金少了 800」不行吗？',
    answer: '因为每笔交易本质上是一次交换：给出一样东西、换来另一样东西，价值从一处流到另一处，总量不变。账簿把这件事实拆成两个问题——「价值离开哪个账户」和「价值进入哪个账户」，两个答案就是贷方与借方。只记一边，就等于只记录钱的去向而不记录它换来了什么，账簿会变成流水账：现金少了 800，可看不出是买了办公用品、付了房租还是还了债，期末既算不出费用也算不出负债。两边同记之后还多了一个免费的好处：任何一笔只写了一半的分录都会让借方合计与贷方合计不等，试算表因此能替你抓错。'
  },
  en: {
    mis: {
      title: "Debit means money coming in, credit means money going out",
      think: "Debit sounds like money coming my way and credit like money going out, so I debit what I receive and credit what I pay. A debit is a gain, a credit is a payment.",
      why: "It is not a blind guess: on a bank statement the debit column really does show payments out and the credit column shows money in, so the rule checks out there. In everyday language a 'loan' is money brought in and a 'credit balance' sounds like spare cash. And on a cash sale you do Dr Cash, which matches 'receive = debit' the first time you use it.",
      breaks: "A cash sale of $800: correctly Dr Cash 800 / Cr Sales 800. Under 'receive = credit, sell = debit' it is recorded as Dr Sales 800 / Cr Cash 800. Sales now carries a debit balance, so the month's sales read −800, not 800 — a $1,600 swing in profit, because a revenue has been written in backwards rather than merely mislaid. Cash shows a credit balance of 800, i.e. an overdraft, so an asset has turned negative. And the trial balance still agrees, difference zero, so nothing warns you until the year-end statements. You lose the marks twice: wrong figures, plus every ratio worked out from them.",
      fix: "One line: **debit and credit are simply the left and right of an account; which one increases it depends on the type of account**, not on which way the money moved. Self-check: name the account type first (asset, liability, capital, income, expense), then say which side increases it. Be able to write all five from memory before you post anything."
    },
    self: {
      ask: "A teacher will ask: why must one transaction be written in two places, in opposite directions? Why not just record 'cash down by 800'?",
      answer: "Because every transaction is an exchange: something given, something received, value flowing from one place to another while the total stays the same. Double entry splits that single fact into two questions — which account did the value leave, and which account did it enter — and the two answers are the credit and the debit. Record one side only and the books become a cash diary: cash is down 800, but nothing says whether it bought stationery, paid rent or settled a debt, so at the year end you can calculate neither an expense nor a liability. Recording both sides also buys a free check: any entry written on one side only makes the debit total differ from the credit total, which is exactly what the trial balance is there to catch."
    }
  }
},

/* ==================== 第 4 章 · 商业单据 ==================== */
4: {
  mis: {
    title: '收到发票就等于付了钱',
    think: '「供应商把发票开过来了，上面金额 2,400，那就说明这 2,400 已经付掉了，直接记现金支出。以后这张纸就是付款的凭证。」',
    why: '在生活里这句话几乎总对：买东西当场开发票、当场付款，发票握在手里就是钱已经花掉的证据；中文里「发票」本身也常被当成收付款凭证。所以「见到 invoice = 钱已出」是从几百次真实购物里提炼出来的，不是凭空想出来的。',
    breaks: '8 月 3 日收到供应商发票 2,400 美元，账期 30 天。这一刻现金移动是 0，事实是两个账户各 +2,400：采购（费用）与 trade payables。若记成已付款，现金簿贷记 2,400——银行余额立刻少 2,400，而银行对账单上根本没有这笔，编 bank reconciliation 时凭空多出 2,400 无法解释的差额；同时应付账款少记 2,400，采购分类账控制账户与明细账合计差 2,400。两处各丢分，且你会在调节表上反复找一笔不存在的付款。反向的单据错误同样常见：退货收到 credit note 300，本该冲减采购，若当成一张新账单再记一次采购，采购虚增 600（该减 300 反而加 300），利润少 600。',
    fix: '一句话：**单据只证明交易成立、证明金额与债权债务，付没付钱看现金簿和收据**。自检动作：拿到任何单据先问三句——谁开给谁、它是增加还是冲减、有没有现金同时移动；第三问答「没有」就绝不碰现金簿。'
  },
  self: {
    ask: '老师会问：既然发票不能证明付了钱，为什么记账还要从发票开始，而不是直接看银行流水？',
    answer: '因为银行流水只记录钱的移动，而会计要记录的是权利与义务的变化，两者不是一回事：赊购时义务已经产生但钱没动，预付款时钱动了但费用还没发生。发票（invoice）、贷项通知单（credit note）、借记单（debit note）记录的是「交易本身」——谁、什么货、多少钱、什么条件，它是原始证据；支票存根、收据记录的是「结算」；银行对账单记录的是「钱实际走过的路」。三者对不上是常态，也正好构成交叉验证：单据进原始分录簿，结算进现金簿，最后用银行对账单去核。这就是从单据到账簿到报表的那条证据链，缺一环就无法解释账上的数字从哪来。'
  },
  en: {
    mis: {
      title: "Receiving an invoice means the money has been paid",
      think: "The supplier has sent the invoice for 2,400, so the 2,400 has been paid — I will record it as a cash payment. The invoice in my file is my proof that the money went out.",
      why: "In ordinary shopping this is almost always true: you buy, you are handed the invoice, you pay on the spot, and the paper in your hand really is evidence that the money left. So 'invoice = already paid' is distilled from hundreds of real purchases rather than invented.",
      breaks: "On 3 August the business receives a supplier's invoice for $2,400 with 30 days' credit. No cash has moved: the truth is two accounts up by $2,400 — purchases (an expense) and trade payables. Record it as paid and the cash book is credited with 2,400, so the bank balance drops immediately while the bank statement shows nothing of the kind; the bank reconciliation then carries an unexplained $2,400 difference. At the same time trade payables is understated by 2,400, so the purchases ledger control account is out by 2,400 against the total of the ledgers. Marks lost in two places, plus an afternoon hunting a payment that never happened. The mirror-image error is just as common: a credit note for $300 on goods returned should reduce purchases, but treated as a fresh bill it adds another 300, so purchases are overstated by 600 (should be −300, ends up +300) and profit is understated by 600.",
      fix: "One line: **a document proves the transaction, the amount and the debt — the cash book and receipts prove payment**. Self-check: with any document in hand ask three questions — who issued it to whom, does it increase or reduce, and did any cash move at the same time? If the third answer is no, do not touch the cash book."
    },
    self: {
      ask: "A teacher will ask: if an invoice cannot prove payment, why does book-keeping start from documents instead of just reading the bank statement?",
      answer: "Because a bank statement records only movements of money, while accounting records changes in rights and obligations, and these are not the same event: on a credit purchase the obligation exists before any money moves, and on a prepayment the money moves before any expense is incurred. An invoice, a credit note and a debit note record the transaction itself — who, what goods, how much, on what terms — and that is the primary evidence; a cheque counterfoil or receipt records settlement; a bank statement records the route the money actually took. The three disagreeing is normal and is precisely what makes cross-checking possible: documents feed the books of prime entry, settlement feeds the cash book, and the bank statement is used to reconcile. That is the chain of evidence from document to ledger to statement, and without it nothing on the accounts can be explained."
    }
  }
},

/* ==================== 第 5 章 · 原始分录簿 ==================== */
5: {
  mis: {
    title: '销售日记账记的是这个月的全部销售',
    think: '「名字就叫销售日记账（sales day book / sales journal），那当然是所有销售都往里面写：现销 12,000、赊销 18,000，本月销售合计 30,000，最后过一笔 30,000 到分类账就完事了。」',
    why: '中文叫「销售日记账」，字面上就是「销售」两个字，直觉上没有任何理由排除现销；而且期末要的确实是销售总额 30,000，把 30,000 记进去看起来「一步到位」。再加上很多练习题只给赊销交易，学生做完十道都没被纠正过，自然以为现金销售本来就不该在那里出现——或者反之，以为现金销售也在里面。',
    breaks: '本月现销 12,000、赊销 18,000。若把 30,000 全记进销售日记账并过账：借方 trade receivables 变成 30,000，可实际只有 18,000 该进应收——应收虚增 12,000，销售分类账控制账户与各客户明细账合计差 12,000，编控制账户核对题直接归零。销售收入一侧更是双计：现金销售已通过现金簿进了 Sales，日记账再过 30,000，Sales 合计变 42,000，收入虚增 12,000，利润跟着虚增 12,000。一笔错误串到三处：利润表、资产负债表上的应收、以及控制账户核对，一道 8 分的题几乎没有得分点。',
    fix: '一句话：**原始分录簿按「交易种类 + 是否涉及现金」分工，销售日记账只收赊销**。自检动作：每笔销售落笔前问一句「钱现在到手了吗」——到手进现金簿（cash book），没到手才进销售日记账。'
  },
  self: {
    ask: '老师会问：现销和赊销最终都进 Sales 账户，那为什么现销要先经过现金簿、赊销要先经过销售日记账，不能合并成一条分录？',
    answer: '因为原始分录簿不是「收入的分栏」，而是「同类交易的备忘录」，它的存在是为了替代总账做批次汇总、并且保存明细。销售日记账要留的是每一笔「谁欠我多少」的明细，期末才能核对应收账款——现销不产生债权，放进去就没有对手方，明细账对不上。同时五本簿子按对象分工：现金簿管「钱进钱出」，销售日记账管「赊销产生的债权」，采购日记账管「赊购产生的债务」，销售退货日记账与采购退货日记账管冲减。这样的分工让每一类单据只走一条路，期末过账是逐簿加总一笔过账（double entry 只在分类账发生一次），既减少了总账里的记录条数，也让任何一本簿子都能独立与对应的控制账户核对。'
  },
  en: {
    mis: {
      title: "The sales journal holds every sale made in the month",
      think: "It is called the sales day book, so every sale goes in it: cash sales of 12,000 and credit sales of 18,000, total sales 30,000 for the month, and I post one figure of 30,000 to the ledger and I am done.",
      why: "The name itself says 'sales', so there seems no reason to leave cash sales out; and since the figure wanted at the year end really is total sales of 30,000, recording 30,000 looks like cutting out a step. Worse, most practice questions give only credit transactions, so ten exercises in a row never correct the assumption in either direction.",
      breaks: "The month has cash sales of 12,000 and credit sales of 18,000. Put all 30,000 through the sales journal and post it: trade receivables is debited with 30,000 when only 18,000 belongs there, so receivables are overstated by 12,000 and the sales ledger control account differs from the total of the ledger balances by 12,000 — the control account reconciliation question scores zero. Sales is also counted twice: the cash sales already reached Sales through the cash book, so adding 30,000 makes total sales 42,000, overstating revenue and profit by 12,000. One mistake contaminates three places — the income statement, receivables on the statement of financial position, and the control account check — so an 8-mark question yields almost nothing.",
      fix: "One line: **books of prime entry divide by type of transaction and by whether cash is involved; the sales journal takes credit sales only**. Self-check: before writing any sale, ask 'has the money arrived yet?' — arrived, it goes in the cash book; not arrived, the sales journal."
    },
    self: {
      ask: "A teacher will ask: cash sales and credit sales both end up in the Sales account, so why send one through the cash book and the other through the sales journal instead of writing a single entry?",
      answer: "Because a book of prime entry is not a column for revenue, it is a memorandum of one class of transaction, existing to summarise in batches instead of cluttering the ledger and to preserve detail. The sales journal keeps the line-by-line record of who owes what, so trade receivables can be checked at the period end; a cash sale creates no debt, so it has no counter-party there and the ledger total would not agree. The five books also divide by object: the cash book handles money in and out, the sales journal the debts from credit sales, the purchases journal the debts from credit purchases, and the sales and purchases returns journals the reductions. Each class of document then travels one route only, the double entry is made once in the ledger when the batch total is posted, and every book can be independently checked against its control account."
    }
  }
},

/* ==================== 第 6 章 · 试算平衡表 ==================== */
6: {
  mis: {
    title: '试算表借贷相等，就说明账没有错',
    think: '「借方合计和贷方合计都是 486,300，一分不差，那这一章我满分了——试算表平了就代表账是对的，可以去编报表了。」',
    why: '这个直觉有硬依据：试算表存在的目的就是查错，两边相等确实排除了「只记一边」「两边金额不同」「抄错一个数字到另一边」这一大类错误，而这些是初学者最常犯的；老师每节课也说「做完一定要 balance」，于是「平」被当成了「对」的同义词。',
    breaks: '某月把 450 美元的修理费记成 540 美元，借贷两边都写 540。试算表两边同时多 90，差额仍是 0，可费用多 90、利润少 90，期末权益、应交所得税推算全跟着偏。另一例更彻底：赊购 900 美元的办公设备整笔漏记，两个账户一起缺席，试算表一分不差，但资产少 900、负债少 900、当期费用也少 900（若计入费用）。这类错误在试算表上永远查不出来，只能靠原始单据与账簿逐笔核对、或靠控制账户与明细账核对来抓。答「试算表平衡所以账目正确」丢的是这类题的全部判断分。',
    fix: '一句话：**试算表只检验「借方合计 = 贷方合计」，它查不出成对同额、整笔漏记、记错账户、方向颠倒这几类错误**。自检动作：balance 之后，抽 5 笔交易从原始单据一路追到分类账（单据 → 原始分录簿 → 过账），追不上就说明试算表骗了你。'
  },
  self: {
    ask: '老师会问：如果一笔交易借贷两边都记了、金额也相同，试算表当然平；可这样一来试算表到底还剩下什么用？',
    answer: '它检验的是「记账动作是否对称」，不是「记账内容是否正确」。复式记账保证每笔分录借方 = 贷方，所以把所有账户余额按借贷两栏汇总，任何只写了一边、两边金额不同、单边抄错数字、单边漏过账的错误都会破坏这个总和相等。凡是「对称发生」的错误——整笔漏记、整笔重复记、借贷同时多记或少记同一金额、记错账户但方向金额都对、方向两边一起颠倒——都保持总和相等，因此从原理上就不可能被试算表发现。所以试算表是筛子而不是证明：它筛掉一大类机械错误，剩下的要靠单据核对、控制账户与明细账核对、以及银行调节去查。'
  },
  en: {
    mis: {
      title: "If the trial balance agrees, the books must be right",
      think: "Debit total and credit total are both 486,300, not a cent out, so this chapter is full marks — an agreed trial balance means the records are correct and I can go straight to the statements.",
      why: "The intuition has solid backing: the trial balance exists to find errors, and agreement really does rule out a whole family of mistakes — one side only, different amounts on the two sides, a figure miscopied to the other side — which are exactly the mistakes beginners make. Teachers also say 'always make it balance', so 'balances' quietly becomes a synonym for 'correct'.",
      breaks: "Repairs of $450 are entered as $540, on both sides. Both totals rise by 90, the difference is still nil, but the expense is overstated by 90 and profit understated by 90, taking closing capital and any tax figure with it. A cleaner case: office equipment bought on credit for $900 is omitted altogether; two accounts are missing together, the trial balance is perfect, yet assets are understated by 900, liabilities understated by 900 and the expense is missing. Such errors can never be found on a trial balance — only by checking documents against the ledger, or a control account against the ledgers. Answering 'the trial balance agrees, so the books are correct' loses every judgement mark in that question.",
      fix: "One line: **the trial balance only tests debit total = credit total; it cannot detect equal-and-opposite errors, complete omissions, errors of principle or reversals of entry**. Self-check: once it balances, trace five transactions from the source document through the book of prime entry to the ledger; if one will not trace, the trial balance has fooled you."
    },
    self: {
      ask: "A teacher will ask: if a transaction is entered on both sides with the same amount the trial balance agrees anyway — so what is the trial balance actually worth?",
      answer: "It tests whether the act of recording was symmetrical, not whether the content was right. Double entry guarantees debit equals credit in every entry, so when all balances are listed in two columns, any one-sided entry, any pair of unequal amounts, any figure miscopied on one side and any posting missed on one side breaks the equality of the totals. Every error that happens symmetrically — complete omission, complete duplication, the same amount added to or left out of both sides, the right amount and direction in the wrong account, or a reversed entry — leaves the totals equal, so it is in principle invisible to the trial balance. The trial balance is a sieve, not a proof: it removes a large class of mechanical error, and the rest must be caught by checking documents, by comparing control accounts with the ledgers, and by the bank reconciliation."
    }
  }
},

/* ==================== 第 7 章 · 错账更正 ==================== */
7: {
  mis: {
    title: '更正错误就是把错的那个数字改掉，差额往暂记账户一挂',
    think: '「记错了很简单：找到那一行，把 630 划掉写成 360 就好了。要是试算表不平，就把差额丢进暂记账户（suspense account），反正老师也说最后要把它冲掉。」',
    why: '这个直觉有真实来源：纸质账簿时代确实用划线更正法，红线划掉、上方写正确数字、经手人签章，这是合规做法；而课堂练习里几乎每道更正题都配一个暂记账户余额，做多了就形成条件反射——「改错」等于「动暂记账户」，两条动作被绑定在一起。',
    breaks: '情形一：把 1,000 美元的销售错记到客户 K. Lim 名下，应为 K. Lam。这是 error of commission，借贷两边金额与方向都对，试算表差额为 0，暂记账户根本不该出场。若硬写 Dr Suspense 1,000，凭空造出 1,000 的单边差额，一张平账变成不平，后面每一道题都带着这 1,000 走。情形二：才是真需要暂记账户的——把 630 记成 360，只有一侧错，试算表差 630 − 360 = 270，暂记账户贷方 270；此时若直接在原账户上涂改，暂记账户那 270 就永远挂着，期末资产负债表多一项说不清的余额。分清这两种，才有分。',
    fix: '一句话：**先判断这个错误有没有让试算表不平，只有不平的那一类才碰暂记账户；更正一律用日记分录（journal），不改数字**。自检动作：把借方合计与贷方合计各算一遍，两数之差为 0 就说明这是对称错误，暂记账户不参与；不为 0 时，差额应等于那一处错误的「正确数 − 错记数」。'
  },
  self: {
    ask: '老师会问：630 记成 360，错误金额是 270，为什么暂记账户差的是 270 而不是 630？',
    answer: '因为只有一侧记错了。正确分录该在一侧写 630，实际写了 360，那一侧就少了 270，另一侧照原样写对，于是借方合计与贷方合计相差 270 —— 差额永远等于「正确数 − 错记数」，不是错记的那个数本身。同理，两边都写成 360（把 630 的单边错误变成双边同错），差额就归零，钱数虽错 270 却不进暂记账户。这也是判断的技术抓手：先算差额，再看能不能用某一处的「两数之差」解释它；能，就去查那一处；不能，差额可能是两个错误叠加，或者根本没记在账簿上。'
  },
  en: {
    mis: {
      title: "Correcting an error means rubbing out the wrong figure, and any difference goes to the suspense account",
      think: "Correcting a mistake is easy: find the line, cross out 630 and write 360. And if the trial balance will not agree, I put the difference in the suspense account — the teacher said it has to be cleared in the end anyway.",
      why: "The intuition comes from somewhere real: in paper ledgers you genuinely do correct by ruling through the wrong figure and writing the right one above it, initialled — that is accepted practice. And since nearly every textbook exercise on corrections arrives with a suspense account balance, repetition welds two separate actions together: 'correct an error' comes to mean 'touch the suspense account'.",
      breaks: "Case one: a sale of $1,000 is entered in the account of K. Lim instead of K. Lam. This is an error of commission — right amount, right sides, right direction — so the trial balance difference is nil and suspense has no business appearing. Force in Dr Suspense 1,000 and you invent a one-sided difference of 1,000, turning a balanced set of books into an unbalanced one that carries the 1,000 through every later question. Case two is the genuine one: $630 entered as $360 on one side only, so the trial balance is out by 630 − 360 = 270 and suspense carries a credit of 270; rub out the figure in the account instead and that 270 sits in suspense for ever, an unexplained balance on the statement of financial position. Telling the two cases apart is where the marks are.",
      fix: "One line: **first decide whether the error unbalanced the trial balance — only that class touches suspense — and always correct by journal entry, never by altering the figure**. Self-check: total the debits and the credits; a nil difference means a symmetrical error and no suspense; a non-nil difference should equal 'correct figure − wrong figure' for that one mistake."
    },
    self: {
      ask: "A teacher will ask: $630 was entered as $360, an error of 270, so why is the suspense account out by 270 rather than by 630?",
      answer: "Because only one side was misposted. The correct entry needed 630 on that side; 360 was written, so that side is short by 270 while the other side is untouched, and the debit and credit totals differ by 270. The difference always equals correct figure minus wrong figure, never the wrong figure itself. Equally, if both sides had been written as 360, the one-sided error would have become a symmetrical one, the difference would fall to nil, and the 270 would never reach suspense at all. That is the technical handle: compute the difference first, then see whether one place's 'difference between the two figures' explains it; if it does, search that entry; if not, the difference is two errors cancelling or partly offsetting, or an amount that never reached the ledger."
    }
  }
},

/* ==================== 第 8 章 · 银行存款余额调节 ==================== */
8: {
  mis: {
    title: '未兑现支票要从银行余额加上去',
    think: '「这张支票 900 块我已经开出去了，钱迟早要付，所以要把它加到银行余额上——银行那边还没扣，我先替它加上，两边才一致。」',
    why: '方向感是有逻辑的：支票确实已经开出，钱确实要离开，而银行还没扣，所以「银行余额偏高」这句话学生也常能说出来。问题出在嘴上说偏高、手上却做加法：「还没扣」在脑子里等于「要想办法处理一下」，落到纸上就成了加号。而这类题练多了往往只背一句口诀（加未入账存款、减未兑现支票），题目换个问法、换成从现金簿出发，方向立刻翻车。',
    breaks: '现金簿银行栏借方余额 4,200；银行对账单 5,000；未兑现支票 900；未入账存款 100。正确：5,000 − 900 + 100 = 4,200，与现金簿一致。若把未兑现支票加上：5,000 + 900 + 100 = 6,000，与 4,200 差 1,800——正好是 900 的两倍，学生会认定「还有 1,800 找不到」，转头去现金簿里瞎改，把一笔本来正确的记录改错。反过来另一种典型错误是「从现金簿余额出发做全部调整」，把未兑现支票也加到 4,200 上，得 4,300 ≠ 5,000，整张调节表方向全反。这道题的分几乎全在方向对不对上。',
    fix: '一句话：**调节表从银行对账单余额出发，只调「银行还不知道的事」，且方向按银行将来会怎么做来定**。自检动作：把算出的余额与现金簿余额对齐；对不上就先算差额是不是某笔未兑现支票的两倍——是，就是符号反了。'
  },
  self: {
    ask: '老师会问：银行手续费、直接转账（standing order）、客户直接存入这些项目，为什么要在现金簿里补记，而未兑现支票却不用补记？',
    answer: '判别标准是「这件事企业自己知不知情」。银行手续费、standing order、直接借记、银行代收的款项、被退票的支票，都是银行在企业不知情时替企业动了钱，企业账簿里没有这条记录，所以必须先在现金簿补记，账簿才反映真实余额——这些项目同时出现在调节表的银行一侧和现金簿的更正里，两边各出现一次但作用不同。未兑现支票、未入账存款则相反：企业已经记过账了，只是银行还没处理，账簿是对的，动它反而错。所以调节表不是「对不上的都往上加」，而是一张清单：哪些是银行的时滞（只调银行侧），哪些是企业的遗漏（先补现金簿再调）。'
  },
  en: {
    mis: {
      title: "Unpresented cheques have to be added to the bank balance",
      think: "I wrote this cheque for 900 and it will be paid sooner or later, so I add it to the bank balance — the bank has not deducted it yet, so I add it back and then the two sides agree.",
      why: "The instinct has a logic to it: the cheque really has gone out, the money really will leave, and the bank really has not deducted it, so 'the bank balance is too high' is a sentence students can often say correctly. The failure is between saying and doing: 'not yet deducted' gets translated into 'so deduct it now' while the pen writes a plus sign. And the standard drill — add unpresented... add deposits not yet credited, deduct unpresented cheques — becomes a chant that collapses the moment the question is worded differently.",
      breaks: "Cash book bank column, debit balance 4,200; bank statement 5,000; unpresented cheques 900; deposits not yet credited 100. Correctly: 5,000 − 900 + 100 = 4,200, agreeing with the cash book. Add the unpresented cheques instead: 5,000 + 900 + 100 = 6,000, which differs from 4,200 by 1,800 — exactly twice 900. The student concludes there is 1,800 still missing and starts altering the cash book, corrupting a record that was right. The mirror error is to start from the cash book balance and apply every adjustment there, adding the unpresented cheques to 4,200 to get 4,300 against a statement of 5,000 — the whole statement runs backwards. Nearly all the marks in this question sit on getting the direction right.",
      fix: "One line: **start from the bank statement balance and adjust only for things the bank does not yet know about, in the direction the bank will eventually move**. Self-check: compare your reconciled figure with the cash book balance; if it will not agree, test whether the gap is twice one unpresented cheque — if so, a sign is reversed."
    },
    self: {
      ask: "A teacher will ask: bank charges, standing orders and amounts paid in directly by customers must be entered in the cash book, so why are unpresented cheques not entered there as well?",
      answer: "The test is whether the business knows about the item. Bank charges, standing orders, direct debits, amounts collected by the bank on the business's behalf and dishonoured cheques are all cases where the bank has moved the money without the business knowing, so the ledger has no record of them and they must be written into the cash book first — they then appear twice, once in the reconciliation and once as a cash book correction, for two different purposes. Unpresented cheques and deposits not yet credited are the opposite: the business has already recorded them, only the bank has not caught up, so the ledger is right and adjusting it would introduce an error. A reconciliation is therefore not 'add everything that does not agree' but a list with two columns of meaning: timing differences on the bank's side, and omissions on the business's side that must be corrected before the statement will agree."
    }
  }
},

/* ==================== 第 9 章 · 控制账户 ==================== */
9: {
  mis: {
    title: '两边不一致时，把控制账户改成明细账的合计数',
    think: '「控制账户 18,900，各客户账户合计 18,600，差 300。那就在控制账户里补一笔 300 的贷方，把它写成 18,600，两个数一样了，这道题就做完了。」',
    why: '这个做法有它的道理：老师反复强调「控制账户必须等于明细账合计」，于是「相等」变成了目标而不是结果；而明细账有几十个客户、几百行，看起来错的一定是它，控制账户只有几行、干净漂亮，改它成本最低。加上只要两个数一样，阅卷时表面上确实「平了」。',
    breaks: '差额 300 的成因至少有两种：控制账户里多记了一笔 300（汇总时重复），或明细账里某客户少记一笔 300 的销售。若你不动声色把控制账户写成 18,600：第一种情形你正好改对，纯属运气；第二种情形你把控制账户改错了——真正的错误（某客户少收 300）还在，客户余额依旧偏低，而下个月控制账户已经变成「明细账合计的复制品」，它再也不会报出任何差错，这枚 300 的错会一直留到年末对账。丢分的点很具体：写更正分录的那一分、说明错误性质的那一分，以及后续「控制账户的用途」那一问——因为你刚刚演示了它不能用来查错。',
    fix: '一句话：**控制账户是独立的核查工具，不是一张用来配平的橡皮**；先把差额找出成因，再决定改哪一侧。自检动作：拿到差额先看它是不是 9 的倍数（换位/移位错误的信号），再试着用某一笔的「两数之差」或「某笔金额的一半」解释它，解释得通就去查那一处，解释不通才扩大到逐笔核对。'
  },
  self: {
    ask: '老师会问：控制账户里的数字本来就是明细账那些分录汇总出来的，同一批数据算两遍，凭什么能查出错误？',
    answer: '正因为是两条互不相干的路。明细账一路是「逐笔过账」：每张发票、每张贷项通知单、每笔收款，按客户一笔一笔写进各自的账户，然后人工加总；控制账户一路是「按总额过账」：同样的交易先汇总在原始分录簿里，期末只过一笔总数（赊销总额进借方、收款总额进贷方、退货总额进贷方）。两条路的输入相同、工序完全不同，出错的时机和方式也不同：逐笔过账容易串户、抄错数字、漏过一笔；总额过账容易汇总时多加或漏加、借贷方向写反。所以只要两路结果不一致，就证明这批交易里至少有一条路走歪了，而差额的大小与形态（9 的倍数、某笔金额的两倍、正好等于某张发票）会直接指向错误位置。这就是它叫「控制」账户的原因：它不产生新信息，它提供独立复核。'
  },
  en: {
    mis: {
      title: "When the two do not agree, change the control account to the total of the ledgers",
      think: "The control account says 18,900 and the customers' accounts add up to 18,600, a difference of 300. So I put a credit of 300 in the control account, make it 18,600, the two figures match, and the question is finished.",
      why: "There is method in it: teachers say over and over that the control account must equal the total of the ledgers, so 'equal' becomes the goal rather than the result. And the ledgers hold dozens of customers and hundreds of lines, so they look like the guilty party, while the control account has a handful of tidy lines and is cheap to change. Once the two numbers match, the page even looks right.",
      breaks: "A 300 difference has at least two possible causes: the control account carries an extra 300 (double-counted in the summary), or one customer's account in the ledger is short of a 300 sale. Change the control account to 18,600 and in the first case you are right by luck; in the second you have corrupted the control account while the real error survives — that customer is still owed 300 less than they should be — and from next month the control account is merely a copy of the ledger total, so it will never report an error again and the 300 travels to the year end. The marks lost are specific: the one for the correcting journal, the one for describing the nature of the error, and the later part asking what a control account is for — since you have just demonstrated that it cannot detect errors.",
      fix: "One line: **a control account is an independent check, not a rubber used to force agreement**; find the cause of the difference before deciding which side to change. Self-check: test whether the difference is a multiple of 9 (the signature of a transposition or a slide), then try to explain it as the difference between two figures in one entry, or as half of one amount; if that works, inspect that entry, and only then widen to a line-by-line check."
    },
    self: {
      ask: "A teacher will ask: the figures in the control account are themselves summaries of the very entries in the ledgers — the same data counted twice — so how can it detect anything?",
      answer: "Precisely because it is counted along two independent routes. The ledgers take the item-by-item route: every invoice, credit note and receipt is posted customer by customer into individual accounts, which are then added up by hand. The control account takes the total route: the same transactions are summarised in the books of prime entry and posted once at the period end — total credit sales to the debit, total receipts to the credit, total returns to the credit. Same inputs, completely different processes, so the mistakes differ in kind and in timing: item-by-item posting invites wrong-account entries, miscopied figures and missed postings, while total posting invites a total added twice or left out, or a debit written where a credit belongs. Any disagreement therefore proves that at least one route has gone wrong in this batch, and the size and shape of the difference — a multiple of 9, twice one amount, exactly one invoice — points straight at where. That is why it is called a control account: it creates no new information, it supplies an independent check."
    }
  }
}
});
