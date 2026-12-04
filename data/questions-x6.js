/* ============================================================
   questions-x6.js — 第 25–27 章双语新题（会计概念 / 职业道德 / 技术与自动化）
   共 20 题，每题内联 en（题干、选项、解析），与 questions-d.js 同一对象结构。
   ============================================================ */
window.QUESTIONS = (window.QUESTIONS || []).concat([

/* ---------------- Ch 25 会计概念 ---------------- */
{ id: 'x6-01', ch: 25, type: 'mcq', paper: 'P1', level: 1, lang: 'zh',
  stem: '企业只记录能够用货币金额可靠计量的交易，依据的是哪一项概念？',
  options: ['持续经营概念', '一致性概念', '货币计量概念', '实现概念'],
  answer: 2,
  explain: '**货币计量概念**要求财务报表只包含能用货币可靠计量的项目。因此员工士气、客户满意度虽然重要，却不进入报表——这也是财务报表的局限之一。',
  en: { stem: 'A business records only transactions that can be measured reliably in money. Which concept does this illustrate?',
    options: ['Going concern', 'Consistency', 'Money measurement', 'Realisation'],
    explain: 'The money measurement concept requires that the financial statements include only items that can be measured reliably in money. This is why staff morale or customer loyalty, however important, do not appear in the statements — one of the limitations of accounting.' } },

{ id: 'x6-02', ch: 25, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '即使债务人尚未拒付，企业仍按应收账款余额计提坏账准备。这主要体现哪一项概念？',
  options: ['谨慎概念', '历史成本概念', '一致性概念', '实现概念'],
  answer: 0,
  explain: '**谨慎概念**要求对可能发生的损失尽早确认，对收益则要等到实现。债务人尚未违约就计提准备，正是「不预计利润、但预计损失」的体现。注意：准备金额仍须有合理依据，不能随意多提。',
  en: { stem: 'An allowance for doubtful debts is created even though no debtor has yet refused to pay. Which concept does this best illustrate?',
    options: ['Prudence', 'Historical cost', 'Consistency', 'Realisation'],
    explain: 'Prudence requires possible losses to be recognised as soon as they are foreseen, while gains wait until they are realised. Creating an allowance before a debtor defaults reflects the idea of anticipating no profit but anticipating all losses. The amount must still be based on reasonable evidence, not arbitrarily overstated.' } },

{ id: 'x6-03', ch: 25, type: 'mcq', paper: 'P1', level: 3, lang: 'zh',
  stem: '企业购入一个 $20 的废纸篓，预计可用五年，却直接计入本年费用。这最恰当地体现了？',
  options: ['持续经营概念', '实现概念', '历史成本概念', '重要性概念'],
  answer: 3,
  explain: '**重要性概念**允许对金额极小的项目简化处理：直接作为费用，比作为资产逐年折旧更省成本，也不会误导使用者。重要性取决于金额大小与企业规模，$20 对任何企业都不重要。',
  en: { stem: 'A business buys a $20 waste-paper bin expected to last five years but charges it as an expense of the current year. This best illustrates:',
    options: ['Going concern', 'Realisation', 'Historical cost', 'Materiality'],
    explain: 'Materiality permits simplified treatment of items too small to affect users’ decisions: expensing $20 costs less than capitalising and depreciating it, and the statements are not misleading. Materiality depends on the amount and on the size of the business.' } },

{ id: 'x6-04', ch: 25, type: 'tf', paper: 'P1', level: 2, lang: 'zh',
  stem: '根据实现概念，只要收到客户的订单，就可以确认销售收入。',
  answer: false,
  explain: '错。收到订单只表明客户有购买意向，货物尚未交付、义务尚未履行，收入不能确认。应在货物交付、法定所有权转移时才确认收入，这也与权责发生制一致。',
  en: { stem: 'Under the realisation concept, sales revenue can be recognised as soon as a customer places an order.',
    explain: 'False. An order only shows an intention to buy; the goods have not been delivered and the obligation is not discharged. Revenue is recognised when the goods are delivered and legal title passes, which is also consistent with the accruals basis.' } },

{ id: 'x6-05', ch: 25, type: 'short', paper: 'P2', marks: 4, level: 3, lang: 'zh',
  stem: '解释「持续经营」概念的含义，并说明若企业即将停业，财务报表的列示基础会怎样改变。',
  keywords: ['持续经营', '可预见未来', '清算', '可变现价值', '历史成本', '折旧'],
  model: '**持续经营**假设企业在可预见的未来将继续经营下去，不会被迫清算或大幅缩减规模。正因如此，资产按**历史成本减累计折旧**列示，费用可以跨期分摊（如折旧、预付费用）。若企业即将停业，该假设不再成立：资产应按**可变现价值（清算价值）**列示，负债按立即偿付的金额列示，长期资产不再计提折旧，报表实际上转为清算基础编制，资产价值与利润都会因此发生重大变化。',
  explain: '答题要点：定义假设 → 说明它对计价与分摊的影响 → 指出停业时改用可变现价值。',
  en: { stem: 'Explain the meaning of the going concern concept, and state how the basis of presenting the financial statements would change if the business were about to cease trading.',
    explain: 'Going concern assumes the business will continue in operation for the foreseeable future and will not be forced to liquidate or scale down. Assets are therefore shown at historical cost less accumulated depreciation, and costs such as depreciation and prepayments are spread over the periods benefited. If the business were about to cease trading the assumption fails: assets would be shown at realisable (break-up) value, liabilities at the amounts payable immediately, depreciation would stop, and the statements would effectively be prepared on a break-up basis.' } },

{ id: 'x6-06', ch: 25, type: 'fill', paper: 'P1', level: 2, lang: 'zh',
  stem: '期末存货按成本与可变现净值中的较低者计价，体现 {{1}} 概念；把金额极小的办公用品直接计入费用而不作为资产，体现 {{2}} 概念。',
  answers: [['谨慎', 'prudence', 'conservatism'], ['重要性', 'materiality']],
  explain: '成本与可变现净值孰低是谨慎概念的典型应用（只确认可能的跌价损失）；小额项目直接费用化则是重要性概念的体现。',
  en: { stem: 'Valuing closing inventory at the lower of cost and net realisable value reflects the {{1}} concept; charging a very small item of stationery to expenses rather than treating it as an asset reflects the {{2}} concept.',
    explain: 'The lower of cost and net realisable value is the classic application of prudence — a possible fall in value is recognised at once. Expensing a trivial item reflects materiality.' } },

{ id: 'x6-07', ch: 25, type: 'match', paper: 'P1', level: 2, lang: 'zh',
  stem: '把会计概念与对应的做法配对。',
  pairs: [
    ['会计主体 business entity', '业主私人的电费不记入企业账目'],
    ['持续经营 going concern', '设备按成本减累计折旧列示，而非清算价值'],
    ['历史成本 historical cost', '固定资产按购买时实际支付的金额入账'],
    ['一致性 consistency', '折旧方法连续多年保持不变'],
    ['实现 realisation', '货物交付给客户后才确认销售收入']
  ],
  explain: '五组配对分别回答：这是谁的账、企业能否继续经营、按什么金额入账、年度之间能否比较、何时确认收入。',
  en: { stem: 'Match each accounting concept with the treatment it explains.',
    pairs: [
      ['Business entity', 'The owner’s private electricity bill is not recorded in the business books'],
      ['Going concern', 'Equipment is shown at cost less accumulated depreciation, not at break-up value'],
      ['Historical cost', 'A non-current asset is recorded at the amount actually paid for it'],
      ['Consistency', 'The same depreciation method is used year after year'],
      ['Realisation', 'Sales revenue is recognised only after the goods are delivered to the customer']
    ],
    explain: 'The five pairs cover whose books are being kept, whether the business continues to trade, the amount at which assets are recorded, comparability between years, and the point at which revenue is recognised.' } },

/* ---------------- Ch 26 职业道德 ---------------- */
{ id: 'x6-08', ch: 26, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '会计师被指派审计一家公司，而该公司的财务总监正是其配偶。这最可能产生哪一类威胁？',
  options: ['自我复核威胁', '熟悉（亲密）威胁', '倡导威胁', '胁迫威胁'],
  answer: 1,
  explain: '与客户关键人员存在亲属或长期密切关系，会使会计师难以保持客观，属于**熟悉威胁**。应对措施是由其他会计师执行该业务，或在无法安排时拒绝承接。',
  en: { stem: 'An accountant is assigned to audit a company whose finance director is their spouse. Which threat is most likely created?',
    options: ['Self-review threat', 'Familiarity threat', 'Advocacy threat', 'Intimidation threat'],
    explain: 'A close family or long-standing personal relationship with key client personnel makes it hard to remain objective — a familiarity threat. Safeguards include assigning the engagement to another accountant or, if that is not possible, declining it.' } },

{ id: 'x6-09', ch: 26, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '下列哪项行为违反了「职业行为」原则？',
  options: ['拒绝承接超出自身专业能力的业务', '在广告中夸大自己能够提供的服务质量', '发现客户舞弊后向监管机构报告', '每年参加继续教育以更新知识'],
  answer: 1,
  explain: '**职业行为**要求遵守法律与行业规范、维护职业声誉；夸大宣传属于误导性广告，会损害行业公信力。选项 A 是专业胜任的体现，C 是法律与公众利益的要求，D 有助于保持胜任能力。',
  en: { stem: 'Which of the following breaches the principle of professional behaviour?',
    options: ['Declining an engagement that is outside the accountant’s competence', 'Exaggerating the quality of services in an advertisement', 'Reporting a client’s fraud to the regulator', 'Completing annual continuing professional education'],
    explain: 'Professional behaviour requires compliance with the law and avoidance of any conduct that discredits the profession; misleading advertising does exactly that. Option A reflects competence, C is required in the public interest, and D maintains competence.' } },

{ id: 'x6-10', ch: 26, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '会计师在编制客户报税表时，虚增了并未实际发生的费用以降低税款。这直接违反了哪项原则？',
  options: ['诚信', '保密', '专业胜任与应有谨慎', '客观'],
  answer: 0,
  explain: '**诚信**要求诚实、真实，不得在记录或报告中故意误导。虚增费用属于故意造假，是诚信问题；若会计师还按节税金额收取佣金，则会同时产生自身利益威胁。',
  en: { stem: 'While preparing a client’s tax return, an accountant overstates expenses that were never incurred in order to reduce the tax payable. Which principle is directly breached?',
    options: ['Integrity', 'Confidentiality', 'Professional competence and due care', 'Objectivity'],
    explain: 'Integrity requires honesty and truthfulness and forbids deliberate misstatement in records or reports. Inventing expenses is intentional falsification. If the accountant also earns a fee based on the tax saved, a self-interest threat arises as well.' } },

{ id: 'x6-11', ch: 26, type: 'tf', paper: 'P1', level: 2, lang: 'zh',
  stem: '会计师若不具备处理某项复杂税务业务的能力，只要承诺对客户信息保密，就可以承接该业务。',
  answer: false,
  explain: '错。**专业胜任与应有谨慎**要求会计师只承接自己有能力完成的工作。能力不足时应拒绝、请专家协助或先取得必要技能，否则可能给出错误建议而损害客户。保密不能弥补能力不足。',
  en: { stem: 'An accountant who lacks the expertise for a complex tax engagement may accept it provided the client’s information is kept confidential.',
    explain: 'False. Professional competence and due care require the accountant to undertake only work they are competent to perform. Where competence is lacking they should decline, obtain expert help, or acquire the necessary skills first; confidentiality does not cure incompetence.' } },

{ id: 'x6-12', ch: 26, type: 'short', paper: 'P2', marks: 3, level: 2, lang: 'zh',
  stem: '列举会计师可能面临的两类道德威胁，并各举一个具体例子。',
  keywords: ['自身利益', '自我复核', '熟悉', '倡导', '胁迫', '独立性'],
  model: '① **自身利益威胁**：会计师持有客户公司的股份，或报酬按审计结果浮动，可能因利益关系而放宽判断。② **自我复核威胁**：同一会计师先为客户编制财务报表、又审计该报表，等于检查自己的工作。此外还有**熟悉威胁**（与客户关系过于密切）、**倡导威胁**（为客户股票发行做推广）、**胁迫威胁**（客户以解约相威胁要求修改意见）。应对措施包括轮换人员、独立复核、拒绝业务或向监管机构报告。',
  explain: '答出两类威胁并各配一个具体例子即可；能补上 safeguards 更好。',
  en: { stem: 'State two types of ethical threat an accountant may face and give a specific example of each.',
    explain: 'Self-interest threat: the accountant holds shares in the client or is paid a fee contingent on the audit outcome, so judgement may be relaxed for personal gain. Self-review threat: the same accountant prepares the client’s financial statements and then audits them, in effect checking their own work. Other threats include familiarity (an overly close relationship), advocacy (promoting the client’s share issue) and intimidation (a client threatening to withdraw the engagement unless the opinion is changed). Safeguards include rotating staff, independent review and declining the work.' } },

{ id: 'x6-13', ch: 26, type: 'fill', paper: 'P1', level: 2, lang: 'zh',
  stem: '会计师与客户保持多年密切关系，可能产生 {{1}} 威胁；同一会计师先为客户记账、再审计同一账目，可能产生 {{2}} 威胁。',
  answers: [['熟悉', 'familiarity', '亲密'], ['自我复核', 'self-review', '自我评价']],
  explain: '熟悉威胁来自关系过近；自我复核威胁来自「检查自己做过的事」。两者都会削弱独立性，可用人员轮换与独立复核加以控制。',
  en: { stem: 'A long and close relationship with a client may create a {{1}} threat; the same accountant keeping the client’s records and then auditing them may create a {{2}} threat.',
    explain: 'Familiarity arises from being too close; self-review arises from checking one’s own work. Both weaken independence and can be controlled by rotation and independent review.' } },

{ id: 'x6-14', ch: 26, type: 'order', paper: 'P2', level: 2, lang: 'zh',
  stem: '把会计师处理道德冲突的步骤按正确顺序排列。',
  items: [
    '识别存在的威胁并判断其类型',
    '评估威胁的严重程度，判断是否超出可接受水平',
    '设计并实施 safeguards，消除威胁或将其降至可接受水平',
    '若无法降至可接受水平，则拒绝业务或向相关方报告',
    '记录所做出的判断与采取的措施'
  ],
  explain: '顺序是：识别 → 评估 → 应对 → 无法应对则退出 → 记录。先判断再行动，最后留痕，便于事后复核。',
  en: { stem: 'Place the steps an accountant should follow when facing an ethical conflict in the correct order.',
    items: [
      'Identify the threat and classify its type',
      'Assess how serious the threat is and whether it exceeds an acceptable level',
      'Design and apply safeguards to eliminate the threat or reduce it to an acceptable level',
      'If it cannot be reduced, decline the engagement or report the matter to the appropriate party',
      'Document the judgement made and the action taken'
    ],
    explain: 'Identify, assess, respond, withdraw if the threat cannot be reduced, then document. Judgement comes before action, and the record allows later review.' } },

/* ---------------- Ch 27 技术与自动化 ---------------- */
{ id: 'x6-15', ch: 27, type: 'mcq', paper: 'P1', level: 2, lang: 'zh',
  stem: '与手工记账相比，计算机化会计系统的一项主要缺点是？',
  options: ['处理交易的速度更慢', '更容易出现计算错误', '系统故障或网络攻击可能导致大范围数据丢失', '无法生成实时报表'],
  answer: 2,
  explain: '计算机系统速度更快、计算更准确、报表更及时；真正的风险在于**数据高度集中**——一旦硬件故障、断电、勒索软件或账号被盗，可能造成大范围数据丢失或泄露，因此备份与访问控制至关重要。',
  en: { stem: 'Compared with a manual system, which is a major disadvantage of a computerised accounting system?',
    options: ['Transactions are processed more slowly', 'Arithmetic errors are more likely', 'A system failure or cyber attack may cause widespread loss of data', 'Real-time reports cannot be produced'],
    explain: 'Computerised systems are faster, arithmetically accurate and produce timely reports. The real risk is the concentration of data: a hardware failure, power cut, ransomware attack or stolen login can destroy or expose a large amount of data at once, so backups and access controls are essential.' } },

{ id: 'x6-16', ch: 27, type: 'tf', paper: 'P1', level: 2, lang: 'zh',
  stem: '计算机化会计系统中的审计线索会记录每笔交易由谁录入、何时录入以及是否被修改。',
  answer: true,
  explain: '对。**审计线索（audit trail）**记录交易的来源、录入者、时间与修改痕迹，使每笔交易都可追溯。它是计算机系统内部控制的组成部分，也便于审计与舞弊调查。',
  en: { stem: 'In a computerised accounting system, the audit trail records who entered each transaction, when it was entered and whether it was later amended.',
    explain: 'True. The audit trail records the source, the user, the time and any amendment, so every transaction can be traced. It is part of the internal control of a computerised system and supports both audit and fraud investigation.' } },

{ id: 'x6-17', ch: 27, type: 'short', paper: 'P2', marks: 4, level: 3, lang: 'zh',
  stem: '企业把账套迁移到云端。请说明三项应当采取的数据安全措施，并简述各自的作用。',
  keywords: ['密码', '访问权限', '加密', '备份', '双因素认证', '审计日志', '灾难恢复'],
  model: '以下措施**任答三项**即可：① **强密码与双因素认证**：即使密码泄露，攻击者仍需第二重验证才能登录。② **分级访问权限**：按岗位只授予必要权限，减少内部误用与舞弊。③ **数据加密**（传输与存储）：即使数据被截获或设备丢失，内容也无法被读取。④ **定期备份与灾难恢复计划**：遭遇勒索软件或服务中断时可恢复数据，保证业务连续。⑤ **审计日志与监控**：记录登录与修改，异常操作可被发现并追责。⑥ 与供应商签订服务协议，明确数据所有权与安全责任。',
  explain: '措施与作用成对写出，三项即可；只列名词不解释会丢分。',
  en: { stem: 'A business is moving its accounting records to the cloud. Explain three data security measures it should take and briefly state the purpose of each.',
    explain: 'Any three of the following: strong passwords plus two-factor authentication mean a stolen password alone is not enough to log in. Tiered access rights limit each employee to what the job requires, reducing internal error and fraud. Encryption in transit and at rest keeps data unreadable if intercepted or if a device is lost. Regular backups and a disaster recovery plan allow data to be restored after ransomware or an outage. Audit logs and monitoring record logins and amendments so unusual activity can be detected and traced. Finally, a service agreement with the provider should set out data ownership and security responsibilities.' } },

{ id: 'x6-18', ch: 27, type: 'match', paper: 'P1', level: 2, lang: 'zh',
  stem: '把会计信息技术术语与其描述配对。',
  pairs: [
    ['云端会计 cloud accounting', '软件与数据存放在远程服务器，用户通过网络访问'],
    ['电子发票 e-invoicing', '发票以电子方式生成，数据可直接传入账务系统'],
    ['审计线索 audit trail', '记录交易的录入者、时间与修改内容'],
    ['企业资源计划 ERP', '把采购、生产、销售与财务整合在同一系统中'],
    ['数据分析 data analytics', '从大量交易数据中找出趋势与异常']
  ],
  explain: '五个术语指向同一趋势：会计数据从「事后记录」转向「实时生成、自动流转、可被分析」。',
  en: { stem: 'Match each accounting technology term with its description.',
    pairs: [
      ['Cloud accounting', 'Software and data are held on remote servers and accessed over the internet'],
      ['E-invoicing', 'Invoices are produced electronically and the data flows directly into the accounting system'],
      ['Audit trail', 'A record of who entered each transaction, when, and what was amended'],
      ['ERP (enterprise resource planning)', 'Purchasing, production, sales and finance are integrated in one system'],
      ['Data analytics', 'Patterns and anomalies are identified in large volumes of transaction data']
    ],
    explain: 'All five point to the same shift: from recording after the event to data generated in real time, transferred automatically and available for analysis.' } },

{ id: 'x6-19', ch: 27, type: 'order', paper: 'P2', level: 3, lang: 'zh',
  stem: '把计算机化会计系统中处理一笔赊销交易的步骤排序。',
  items: [
    '录入客户和商品信息，生成销售发票',
    '系统校验数据并按预设规则计算金额与销售税',
    '系统自动更新销售账户与应收账款分类账',
    '交易连同时间戳写入审计线索',
    '生成应收账款账龄分析等报表'
  ],
  explain: '顺序：录入 → 校验计算 → 过账 → 留痕 → 出报表。过账由系统自动完成，但录入环节的人为错误仍会发生，因此人工复核不可取消。',
  en: { stem: 'Place the steps for processing a credit sale in a computerised accounting system in the correct order.',
    items: [
      'Enter the customer and product details and generate the sales invoice',
      'The system validates the data and calculates the amount and sales tax using preset rules',
      'The system automatically updates the sales account and the receivables ledger',
      'The transaction is written to the audit trail with a time stamp',
      'Reports such as the receivables ageing analysis are produced'
    ],
    explain: 'Enter, validate and calculate, post, record in the audit trail, then report. Posting is automatic, but input errors are still made by people, so human review remains necessary.' } },

{ id: 'x6-20', ch: 27, type: 'journal', paper: 'P2', level: 2, lang: 'zh',
  stem: '企业以银行转账支付：会计软件授权费 $4,000（作为无形资产资本化），本月云存储服务费 $500。请编制分录。',
  accounts: ['软件（无形资产）Software (intangible)', '云服务费 Cloud service expense', '银行 Bank', '设备 Equipment', '预付费用 Prepaid expenses'],
  entries: [
    { a: '软件（无形资产）Software (intangible)', s: 'dr', v: 4000 },
    { a: '云服务费 Cloud service expense', s: 'dr', v: 500 },
    { a: '银行 Bank', s: 'cr', v: 4500 }
  ],
  explain: '授权费使企业取得可长期使用的无形资产，应资本化（借无形资产 $4,000）；云存储服务费属于本期耗用的服务，计入费用（借 $500）；两者均从银行支付，贷记银行 $4,500。借方合计 = 贷方合计。',
  en: { stem: 'A business pays by bank transfer: $4,000 for an accounting software licence, capitalised as an intangible non-current asset, and $500 for this month’s cloud storage service. Prepare the journal entry.',
    explain: 'The licence gives the business a long-term intangible asset, so it is capitalised (debit intangible asset $4,000). The cloud storage fee is a service consumed this period and is expensed (debit $500). Both are paid from the bank, so bank is credited with $4,500; total debits equal total credits.' } }
]);
