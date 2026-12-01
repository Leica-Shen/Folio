/* ============================================================
   真题本地层（模板）——复制为 questions-pastpaper.local.js 后使用
   ============================================================

   为什么单独放一层：
   剑桥真题的复制与再分发受版权保护。「课堂教学使用」与「以 MIT 协议
   公开再分发」是两层不同的权利，后者通常不在学校授权范围内。
   因此本文件被 .gitignore 排除，只存在于你的本机，不会被推送。

   用法：
   1) 复制本文件为 data/questions-pastpaper.local.js
   2) 按下面的格式填入你获授权使用的题目
   3) 刷新页面即可，题库页会出现「真题」标记，并参与混合练习

   字段说明：
   - id        唯一即可，建议 pp-0452-2023-11-q14 这种可追溯的写法
   - lang      'zh' 或 'en'；英文卷请写 'en'
   - source    必须写 kind:'real'，ref 写清试卷号/年份/题号
   - 其余字段与 data/questions-a.js 中同类型题目一致

   注意：本文件不联网，也不会上传；如需彻底排除，直接删除即可。
   ============================================================ */
window.QUESTIONS = (window.QUESTIONS || []).concat([

  /* ---- 示例（占位内容，请替换为你自己的题目） ---- */
  {
    id: 'pp-sample-1',
    lang: 'zh',
    ch: 11,
    type: 'mcq',
    paper: 'P1',
    level: 3,
    source: { kind: 'real', ref: '0452/11 20XX Q14' },
    stem: '在此粘贴题干…',
    options: ['选项 A', '选项 B', '选项 C', '选项 D'],
    answer: 0,
    explain: '在此写解析…'
  },

  {
    id: 'pp-sample-2',
    lang: 'en',
    ch: 14,
    type: 'numeric',
    paper: 'P2',
    level: 3,
    prefix: '$',
    source: { kind: 'real', ref: '0452/21 20XX Q3(a)' },
    stem: 'Paste the question stem here…',
    answer: 0,
    explain: 'Workings and reasoning…'
  }

]);
