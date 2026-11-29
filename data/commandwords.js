/* ============================================================
   commandwords.js — Paper 2 答题指令词（command words）
   来源：Cambridge IGCSE / O Level Accounting 0452 / 0985 / 7707
   ============================================================ */
window.COMMANDWORDS = [
  {
    en: 'State', zh: '陈述', marks: '1 分', kind: 'recall',
    def: 'Express in clear terms. 直接说出答案，不需要解释。',
    how: '一句短句，给准确定义或事实。不要写背景、不要举例。',
    fail: '写了一大段铺垫，答案藏在最后一句——阅卷人找不到关键词。',
    eg: { q: 'State what is meant by an accrued expense.', a: 'An expense that has been incurred but not yet paid at the end of the period.' }
  },
  {
    en: 'Define', zh: '下定义', marks: '1–2 分', kind: 'recall',
    def: 'Give precise meaning. 给精确含义。',
    how: '套「术语 = 属 + 种差」结构：先说它属于哪一类，再说它区别于同类的那一点。',
    fail: '循环定义（「折旧就是资产的折旧」），或只给同义词。',
    eg: { q: 'Define depreciation.', a: 'The allocation of the cost of a non-current asset over its estimated useful life.' }
  },
  {
    en: 'Identify', zh: '指认', marks: '1 分', kind: 'recall',
    def: 'Name / select / recognise. 从给定材料里挑出来或叫出名字。',
    how: '只写名称或数字，一行一个，不要写句子。',
    fail: '在需要「列举两项」时写了三四项——多写不倒扣，但浪费时间；漏项才是失分主因。',
    eg: { q: 'Identify two current liabilities from the list.', a: 'Trade payables; bank overdraft.' }
  },
  {
    en: 'Give', zh: '给出', marks: '1 分', kind: 'recall',
    def: 'Produce an answer from a given source, or recall from memory. 从材料中取用或凭记忆作答。',
    how: '与 Identify 类似，但常指向材料里的数据或例子。',
    fail: '自己编一个材料里没有的例子。',
    eg: { q: 'Give one example of capital expenditure.', a: 'Purchase of a delivery van.' }
  },
  {
    en: 'Calculate', zh: '计算', marks: '2–3 分', kind: 'calc',
    def: 'Work out from given facts, figures or information. 算出数值。',
    how: '**必须写算式**。答案给 1 分，过程给 1–2 分。带单位、保留题目要求的小数位。',
    fail: '只写结果不写过程；单位漏写；百分比与小数混用。',
    eg: { q: 'Calculate the gross profit margin.', a: '(420,000 − 252,000) ÷ 420,000 × 100% = 40%' }
  },
  {
    en: 'Prepare', zh: '编制', marks: '4–10 分', kind: 'calc',
    def: 'Present information in a suitable format. 按规范格式呈现。',
    how: '**格式本身就是分**。标题、项目名称、小计、合计、括号表示负数，一样不能少。',
    fail: '顺序错乱（如资产表里先写流动后写非流动）；合计不平；不写表头。',
    eg: { q: 'Prepare the statement of financial position as at 31 December 2027.', a: '非流动资产 → 流动资产 → 流动负债 → 净流动资产 → 非流动负债 → 权益，逐项列示并给出合计。' }
  },
  {
    en: 'Describe', zh: '描述', marks: '2 分', kind: 'explain',
    def: 'State the points of a topic, its characteristics and main features. 说清「是什么样」。',
    how: '给特征，不给原因。一件事一个特征，两点两分。',
    fail: '把「描述」写成了「解释」——多写了原因，但特征没写全。',
    eg: { q: 'Describe how a bank reconciliation is prepared.', a: '先以银行对账单余额为起点，加上未入账存款，减去未兑现支票，得出调整后余额，并与更新后的现金簿余额核对。' }
  },
  {
    en: 'Explain', zh: '解释', marks: '2–4 分', kind: 'explain',
    def: 'Set out purposes or reasons; make relationships clear; say why and/or how, with evidence. 说清「为什么 / 怎么做」。',
    how: '**「因为……所以……」句式**。每个得分点 = 一个原因 + 一个后果。',
    fail: '只重复题干（「因为它增加了」）；只给结论不给因果链。',
    eg: { q: 'Explain why a business provides for depreciation.', a: '因为非流动资产的使用寿命有限，其成本应与它带来的收入在同一期间配比，所以按年分摊；同时避免高估资产与利润。' }
  },
  {
    en: 'Analyse', zh: '分析', marks: '3–6 分', kind: 'explain',
    def: 'Examine in detail to show meaning, identify elements and the relationship between them. 拆开看结构。',
    how: '**拆成几个组成部分，再说明它们之间的关系**。常配合数据：先指出变化，再拆成因。',
    fail: '只是罗列事实，没有说明各部分之间如何相互影响。',
    eg: { q: 'Analyse the change in the current ratio from 2.1 to 1.4.', a: '流动负债上升（新增短期借款）而流动资产基本持平，分子分母反向变动导致比率下降；这意味着短期偿债缓冲收窄，若存货周转同时放慢，风险会叠加。' }
  },
  {
    en: 'Compare', zh: '比较', marks: '4 分', kind: 'explain',
    def: 'Identify and comment on similarities and/or differences. 指出异同并评论。',
    how: '**成对写**：A 如何，B 如何，所以……。给两方各一点才拿两分。',
    fail: '只写一方的情况；或只列不同、不提相同（题干若说 similarities and differences，两者都要）。',
    eg: { q: 'Compare the liquidity of A and B.', a: 'A 的流动比率为 2.2，B 为 1.3；A 的短期偿债能力更强，但 B 的资金利用效率可能更高。两者都高于 1，均无即时偿债危机。' }
  },
  {
    en: 'Discuss', zh: '讨论', marks: '4–6 分', kind: 'evaluate',
    def: 'Write about the issue in depth in a structured way. 有结构地展开正反两面。',
    how: '**正 → 反 → 结论**。每一面至少两点，结论要有立场。',
    fail: '只写好处不写坏处；或写完两面却不给结论。',
    eg: { q: 'Discuss whether the business should switch to a cloud accounting system.', a: '好处：实时数据、协作便利、降低人工错误、减少纸张。代价：依赖网络、订阅成本、数据安全与隐私风险、迁移与培训成本。结论：若业务分散且有多人协作，收益大于成本；否则可先用本地软件过渡。' }
  },
  {
    en: 'Evaluate', zh: '评估', marks: '4–6 分', kind: 'evaluate',
    def: 'Judge the quality, importance, amount or value of something. 作出判断并给出依据。',
    how: '**判断 + 依据 + 限定条件**。好的评估会说明「在什么情况下成立」。',
    fail: '只描述不判断；或判断了却没有任何依据。',
    eg: { q: 'Evaluate the performance of the business this year.', a: '整体改善：毛利率由 35% 升至 40%，说明定价或采购更有效；但净利率由 12% 降至 9%，费用增长吞噬了毛利收益，因此改善并不稳固。若能控制管理费用，明年净利率有望回升。' }
  },
  {
    en: 'Suggest', zh: '建议', marks: '2–4 分', kind: 'evaluate',
    def: 'Apply knowledge to a situation where several valid responses exist, in order to make proposals. 提出可行方案。',
    how: '**具体、可执行、与题干情境挂钩**。每条建议最好带一句「为什么可行」。',
    fail: '给空泛建议（「加强管理」「提高效率」），没有具体动作。',
    eg: { q: 'Suggest how the business could improve its cash flow.', a: '对提前付款的客户提供 2% 现金折扣以加速回款；与供应商协商将账期从 30 天延长至 45 天；对滞销存货打折清理，减少资金占用。' }
  },
  {
    en: 'Advise', zh: '建议（含立场）', marks: '4 分', kind: 'evaluate',
    def: 'Write down a suggested course of action in a given situation. 在具体情境下给出行动方案。',
    how: '与 Suggest 类似，但更强调整体方案与取舍：**推荐 A 而非 B，理由是……，风险是……**。',
    fail: '两边都说好，最后不做选择。',
    eg: { q: 'Advise the owner whether to accept the bank loan.', a: '建议接受，但需压缩额度：贷款可解决设备更新的资金缺口，且利率低于预期回报；不过现有流动比率已降至 1.4，全额借款会进一步恶化偿债能力，因此建议只借七成并延长还款期。' }
  },
  {
    en: 'Justify', zh: '论证', marks: '2–4 分', kind: 'evaluate',
    def: 'Support a case with evidence or argument. 为某个立场提供证据。',
    how: '**先亮明立场，再给 2 条以上证据**，证据要引用题目数据。',
    fail: '只给结论不复述依据；或证据与立场无关。',
    eg: { q: 'Justify treating the item as capital expenditure.', a: '该支出使设备产能提升 50%，属于提高未来经济利益的支出；其受益期超过一个会计期间，因此应资本化并在使用年限内折旧，而非计入当期费用。' }
  },
  {
    en: 'Demonstrate', zh: '演示', marks: '2 分', kind: 'calc',
    def: 'Show how, or give an example. 展示做法或举例。',
    how: '给一个**完整的小例子**，含数字和结论。',
    fail: '只解释概念不举例，或例子不完整（缺数字、缺结论）。',
    eg: { q: 'Demonstrate how a contra entry is recorded.', a: '将现金 3,000 存入银行：借「银行 3,000」，贷「现金 3,000」。两侧均为企业自有账户，故不影响总资产。' }
  }
];
