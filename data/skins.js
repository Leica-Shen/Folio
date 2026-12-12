/* ============================================================
   skins.js — 皮肤注册表与主题文案
   ------------------------------------------------------------
   每套皮肤 = 一份 CSS + 一段文案 + 一套动效基调。
   引擎只认这张表：settings 用它列选项，applySkin 用它挂样式，
   Motion 用它挑动效风格。加一套皮 = 这里加一条 + 写一份 CSS。
   ============================================================ */
window.SKINS = [
  {
    id: 'warm',
    zh: '经典卡片', en: 'Classic',
    note: '侧栏 + 卡片，克制留白',
    noteEn: 'Sidebar, cards, quiet air',
    css: 'assets/skin-warm.css',
    tagline: '一张书桌，几门功课。',
    taglineEn: 'One desk, several subjects.',
    cta: '开始练习', ctaEn: 'Start practising',
    motion: 'calm'
  },
  {
    id: 'book',
    zh: '书页', en: 'Book',
    note: '去壳单栏，以文字为主角',
    noteEn: 'No chrome, text first',
    css: 'assets/skin-book.css',
    tagline: '一页一页读下去。',
    taglineEn: 'Read it page by page.',
    cta: '翻到下一页', ctaEn: 'Turn the page',
    motion: 'calm'
  },
  {
    id: 'retro',
    zh: '1980s 复古未来', en: 'Retro-future',
    note: '霓虹网格、铬字与扫描线',
    noteEn: 'Neon grid, chrome type, scanlines',
    css: 'assets/skin-retro.css',
    tagline: '把考试当成一次穿越。',
    taglineEn: 'Treat the exam as a time warp.',
    cta: '启动练习', ctaEn: 'Boot practice',
    motion: 'neon'
  },
  {
    id: 'memphis',
    zh: '孟菲斯', en: 'Memphis',
    note: '粗描边、几何拼贴与弹跳',
    noteEn: 'Bold outlines, shapes, bounce',
    css: 'assets/skin-memphis.css',
    tagline: '学习也可以很吵。',
    taglineEn: 'Learning can be loud.',
    cta: '开一局', ctaEn: 'Play a round',
    motion: 'bounce'
  },
  {
    id: 'ascii',
    zh: 'ASCII 终端', en: 'ASCII terminal',
    note: '等宽字符、方框线与打字机',
    noteEn: 'Monospace, box-drawing, typewriter',
    css: 'assets/skin-ascii.css',
    tagline: '> READY.',
    taglineEn: '> READY.',
    cta: 'RUN', ctaEn: 'RUN',
    motion: 'type'
  }
];

window.skinById = function (id) {
  var list = window.SKINS || [];
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return list[0];
};
