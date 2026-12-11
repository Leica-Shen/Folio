#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""生成《Folio 项目消耗报告》docx。

排版约定：
· A4，页边距 2.2/2.0 cm；正文 10.5 pt 等线（中文等线 + 西文 Calibri），行距 1.5
· 标题层级：章（Heading 1，带编号）、节（Heading 2）
· 表格：三线感（表头深色底、无竖线、行间细分隔），数值列右对齐
· 页眉：报告名；页脚：页码「第 X 页 / 共 Y 页」
"""

import os
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.section import WD_SECTION
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

OUT = "/Users/Leica_Shen/Documents/deepseek-harness/Website Project/accounting-studio/docs/Folio 项目消耗报告 2026-12-11.docx"

INK = RGBColor(0x1F, 0x2A, 0x24)
MUTED = RGBColor(0x5A, 0x66, 0x60)
ACCENT = RGBColor(0x2E, 0x6B, 0x4F)
RULE = "D8D3C8"
HEAD_FILL = "2E6B4F"
ZEBRA = "F7F4EC"

doc = Document()

# ---------------- 页面与默认样式 ----------------
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21.0), Cm(29.7)
sec.top_margin = Cm(2.2); sec.bottom_margin = Cm(2.0)
sec.left_margin = Cm(2.2); sec.right_margin = Cm(2.2)

normal = doc.styles["Normal"]
normal.font.name = "Arial"
normal.font.size = Pt(10.5)
normal.font.color.rgb = INK
normal._element.rPr.rFonts.set(qn("w:eastAsia"), "PingFang SC")
normal.paragraph_format.line_spacing = 1.4
normal.paragraph_format.space_after = Pt(5)


def set_heading(style_name, size, bold=True, color=INK, before=0, after=6):
    st = doc.styles[style_name]
    st.font.name = "Arial"
    st.font.size = Pt(size)
    st.font.bold = bold
    st.font.color.rgb = color
    st._element.rPr.rFonts.set(qn("w:eastAsia"), "PingFang SC")
    st.paragraph_format.space_before = Pt(before)
    st.paragraph_format.space_after = Pt(after)
    st.paragraph_format.keep_with_next = True


set_heading("Heading 1", 16, True, INK, before=18, after=8)
set_heading("Heading 2", 12, True, ACCENT, before=12, after=4)


def cell_shade(cell, hexfill):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hexfill)
    tcPr.append(shd)


def table_borders(table, color=RULE):
    tbl = table._tbl
    tblPr = tbl.tblPr
    borders = OxmlElement("w:tblBorders")
    for edge in ("top", "bottom"):
        el = OxmlElement(f"w:{edge}")
        el.set(qn("w:val"), "single"); el.set(qn("w:sz"), "8")
        el.set(qn("w:space"), "0"); el.set(qn("w:color"), color)
        borders.append(el)
    for edge in ("left", "right", "insideV"):
        el = OxmlElement(f"w:{edge}")
        el.set(qn("w:val"), "none"); el.set(qn("w:sz"), "0")
        el.set(qn("w:space"), "0"); el.set(qn("w:color"), "auto")
        borders.append(el)
    for edge in ("insideH",):
        el = OxmlElement(f"w:{edge}")
        el.set(qn("w:val"), "single"); el.set(qn("w:sz"), "4")
        el.set(qn("w:space"), "0"); el.set(qn("w:color"), color)
        borders.append(el)
    tblPr.append(borders)


def set_cell_margins(table, top=60, bottom=60, left=90, right=90):
    tblPr = table._tbl.tblPr
    mar = OxmlElement("w:tblCellMar")
    for k, v in (("top", top), ("left", left), ("bottom", bottom), ("right", right)):
        el = OxmlElement(f"w:{k}")
        el.set(qn("w:w"), str(v)); el.set(qn("w:type"), "dxa")
        mar.append(el)
    tblPr.append(mar)


def fix_layout(table, widths):
    """把列宽写进 tblGrid 与 tblW，否则 LibreOffice/Word 会自行分配。"""
    tbl = table._tbl
    tblPr = tbl.tblPr
    for tag, val in (("w:tblW", str(int(sum(widths) * 567))), ("w:tblLayout", "fixed")):
        el = tblPr.find(qn(tag))
        if el is None:
            el = OxmlElement(tag); tblPr.append(el)
        if tag == "w:tblW":
            el.set(qn("w:w"), val); el.set(qn("w:type"), "dxa")
        else:
            el.set(qn("w:type"), "fixed")
    grid = tbl.find(qn("w:tblGrid"))
    if grid is not None:
        for gc, w in zip(grid.findall(qn("w:gridCol")), widths):
            gc.set(qn("w:w"), str(int(w * 567)))
    for i, w in enumerate(widths):
        table.columns[i].width = Cm(w)


def add_table(headers, rows, widths, align=None, font_size=9, header_size=9):
    """三线表：表头深绿底白字，正文斑马行，数值列右对齐。"""
    table = doc.add_table(rows=1, cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    table_borders(table)
    set_cell_margins(table)
    fix_layout(table, widths)

    hdr = table.rows[0]
    for i, h in enumerate(headers):
        c = hdr.cells[i]
        c.width = Cm(widths[i])
        cell_shade(c, HEAD_FILL)
        p = c.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER if i else WD_ALIGN_PARAGRAPH.LEFT
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(h)
        r.font.size = Pt(header_size); r.font.bold = True
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        r.font.name = "Arial"
        r._element.rPr.rFonts.set(qn("w:eastAsia"), "PingFang SC")

    for ri, row in enumerate(rows):
        cells = table.add_row().cells
        for i, val in enumerate(row):
            c = cells[i]
            c.width = Cm(widths[i])
            if ri % 2 == 1:
                cell_shade(c, ZEBRA)
            p = c.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.15
            a = (align[i] if align else ("left" if i == 0 else "right"))
            p.alignment = {"left": WD_ALIGN_PARAGRAPH.LEFT,
                           "right": WD_ALIGN_PARAGRAPH.RIGHT,
                           "center": WD_ALIGN_PARAGRAPH.CENTER}[a]
            r = p.add_run(str(val))
            r.font.size = Pt(font_size)
            r.font.name = "Arial"
            r._element.rPr.rFonts.set(qn("w:eastAsia"), "PingFang SC")
    return table


def caption(text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(10)
    r = p.add_run(text)
    r.font.size = Pt(8.5); r.font.color.rgb = MUTED
    r.font.name = "Arial"
    r._element.rPr.rFonts.set(qn("w:eastAsia"), "PingFang SC")


def body(text, size=10.5, space_after=6, color=INK, bold=False, italic=False):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(space_after)
    r = p.add_run(text)
    r.font.size = Pt(size); r.font.color.rgb = color
    r.font.bold = bold; r.font.italic = italic
    r.font.name = "Arial"
    r._element.rPr.rFonts.set(qn("w:eastAsia"), "PingFang SC")
    return p


def bullet(text, size=10.5):
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.line_spacing = 1.4
    r = p.add_run(text)
    r.font.size = Pt(size)
    r.font.name = "Arial"
    r._element.rPr.rFonts.set(qn("w:eastAsia"), "PingFang SC")
    return p


def rule():
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(8)
    pPr = p._p.get_or_add_pPr()
    pbdr = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    bottom.set(qn("w:val"), "single"); bottom.set(qn("w:sz"), "6")
    bottom.set(qn("w:space"), "1"); bottom.set(qn("w:color"), RULE)
    pbdr.append(bottom); pPr.append(pbdr)


def field(paragraph, code, size=8.5, color=MUTED):
    r = paragraph.add_run()
    f1 = OxmlElement("w:fldChar"); f1.set(qn("w:fldCharType"), "begin")
    it = OxmlElement("w:instrText"); it.set(qn("xml:space"), "preserve"); it.text = code
    f2 = OxmlElement("w:fldChar"); f2.set(qn("w:fldCharType"), "separate")
    t = OxmlElement("w:t"); t.text = "1"
    f3 = OxmlElement("w:fldChar"); f3.set(qn("w:fldCharType"), "end")
    r._r.append(f1); r._r.append(it); r._r.append(f2); r._r.append(t); r._r.append(f3)
    r.font.size = Pt(size); r.font.color.rgb = color
    r.font.name = "Arial"


# ---------------- 页眉页脚 ----------------
hp = sec.header.paragraphs[0]
hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
hr = hp.add_run("Folio 项目消耗报告 · 2026-12-11")
hr.font.size = Pt(8.5); hr.font.color.rgb = MUTED
hr.font.name = "Arial"
hr._element.rPr.rFonts.set(qn("w:eastAsia"), "PingFang SC")

fp = sec.footer.paragraphs[0]
fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = fp.add_run("第 "); r.font.size = Pt(8.5); r.font.color.rgb = MUTED
field(fp, "PAGE")
r = fp.add_run(" 页 · 共 "); r.font.size = Pt(8.5); r.font.color.rgb = MUTED
field(fp, "NUMPAGES")
r = fp.add_run(" 页"); r.font.size = Pt(8.5); r.font.color.rgb = MUTED
for run in fp.runs:
    run.font.name = "Arial"
    run._element.rPr.rFonts.set(qn("w:eastAsia"), "PingFang SC")

# ---------------- 封面 ----------------
for _ in range(4):
    doc.add_paragraph()

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.LEFT
r = p.add_run("PROJECT COST REPORT")
r.font.size = Pt(9); r.font.color.rgb = ACCENT; r.font.bold = True
r.font.name = "Arial"

p = doc.add_paragraph()
p.paragraph_format.space_before = Pt(6)
r = p.add_run("Folio 项目消耗报告")
r.font.size = Pt(34); r.font.bold = True; r.font.color.rgb = INK
r.font.name = "Arial"
r._element.rPr.rFonts.set(qn("w:eastAsia"), "PingFang SC")

p = doc.add_paragraph()
p.paragraph_format.space_before = Pt(2)
r = p.add_run("两个对话、三十个版本、三门学科的全过程成本还原")
r.font.size = Pt(13); r.font.color.rgb = MUTED
r.font.name = "Arial"
r._element.rPr.rFonts.set(qn("w:eastAsia"), "PingFang SC")

rule()

meta = [
    ("统计对象", "GitHub 仓库 accounting-studio 全部建造过程"),
    ("时间跨度", "2026-11-29 — 2026-12-11（13 天，含间断）"),
    ("项目版本", "v3.10.0（共 30 个 GitHub tag）"),
    ("产出规模", "三学科 60 章讲义 · 6,763 道题 · 双平台桌面端"),
    ("折算成本", "¥130.9（区间 ¥65 – ¥262）"),
    ("报告日期", "2026-12-11"),
]
t = doc.add_table(rows=0, cols=2)
t.autofit = False
for k, v in meta:
    cells = t.add_row().cells
    cells[0].width = Cm(3.0); cells[1].width = Cm(12.8)
    p0 = cells[0].paragraphs[0]; p0.paragraph_format.space_after = Pt(2)
    r0 = p0.add_run(k); r0.font.size = Pt(9.5); r0.font.color.rgb = MUTED
    r0.font.name = "Arial"; r0._element.rPr.rFonts.set(qn("w:eastAsia"), "PingFang SC")
    p1 = cells[1].paragraphs[0]; p1.paragraph_format.space_after = Pt(2)
    r1 = p1.add_run(v); r1.font.size = Pt(10)
    r1.font.name = "Arial"; r1._element.rPr.rFonts.set(qn("w:eastAsia"), "PingFang SC")

doc.add_page_break()

# ---------------- 摘要 ----------------
doc.add_heading("摘要", level=1)

body("这份报告把 Folio 从第一行代码到 v3.10.0 的全部开销折算成一笔账。数据不靠估算："
     "两个对话的会话日志逐条解出 token 用量，版本规模由 git 相邻 tag 的差异统计，"
     "内容规模由应用运行时实测。")

add_table(
    ["指标", "对话一", "对话二", "项目合计"],
    [["主会话 token", "167.5 M", "286.8 M", "454.3 M"],
     ["子代理 token", "未计入", "90.3 M", "90.3 M 以上"],
     ["合计 token", "167.5 M", "377.1 M", "544.6 M"],
     ["输出 token", "0.62 M", "2.57 M", "3.18 M"],
     ["模型步数", "412", "1,859", "2,271"],
     ["缓存命中率", "97.5%", "98.6%", "98.3%"],
     ["折算成本", "¥42.7", "¥88.2", "¥130.9"]],
    widths=[3.6, 3.6, 3.6, 4.0],
    align=["left", "right", "right", "right"])
caption("表 1  两个对话的消耗对比。单价为假设值：缓存命中 ¥0.2／未命中 ¥2／输出 ¥3（每百万 token）。")

body("一句话结论：13 天、两个对话、约 130 元，换来 30 个可回退版本、三门学科 60 章双语讲义、"
     "6,763 道题，以及 macOS 与 Windows 两个桌面应用。", bold=True)

body("每版均价从早期的 ¥2.14 涨到后期的 ¥8.82。这不是效率退化——早期一版改几百行样式，"
     "后期一版接入一整个学科或铺满 60 章教学层，单版体量变了近二十倍。")

# ---------------- 一、口径 ----------------
doc.add_heading("一、口径与数据来源", level=1)

doc.add_heading("1.1 数据从哪里来", level=2)

add_table(
    ["项目", "来源", "性质"],
    [["对话一用量", "会计系统打磨_费用报告_20261211.md（session-d7507f87）", "既有报告"],
     ["对话二用量", "session-749f6cb6，762 条 usage 记录", "日志实测"],
     ["对话二子代理", "37 个会话目录，1,097 条 usage 记录", "日志实测"],
     ["版本与规模", "git tag 排序 + 相邻 tag 的 --shortstat", "仓库实测"],
     ["内容规模", "应用运行时 window.QUESTIONS 等全局量", "运行实测"]],
    widths=[2.8, 9.6, 2.6],
    align=["left", "left", "center"])
caption("表 2  数据来源清单。凡标「实测」者均可按附录 A 的方法复算。")

doc.add_heading("1.2 三条必须知道的偏差", level=2)

bullet("对话一的子代理未计入。那份报告明确写了「12 次 subagent 各自计费，未纳入」；"
       "本对话的子代理逐个统计了（90.3 M）。两个口径并不完全对齐，对话一的真实账单应高于 ¥42.7。")
bullet("token 是「对话累计」。长会话每一步都会重发上下文，总量远大于净内容量。"
       "这不是浪费，而是上下文窗口的计价方式。")
bullet("金额是折算值，不是账单。拿到实际账单后，按附录 A 的公式替换单价即可。")

# ---------------- 二、消耗结构 ----------------
doc.add_heading("二、消耗结构", level=1)

doc.add_heading("2.1 本对话按轮次", level=2)
body("前四轮（第 3、4、5、10 轮）占用一半以上：这个项目的成本集中在大块内容生产，而不是零敲碎打。")

add_table(
    ["轮次", "步数", "总计", "输出", "该轮在做什么"],
    [["3", "139", "38.7 M", "110 K", "真题录入、交接日志重写"],
     ["4", "122", "50.6 M", "84 K", "真题筛选、旧卷提取、教学出口、更新探测"],
     ["5", "66", "33.6 M", "51 K", "开放 1,147 道真题、更新说明机制"],
     ["10", "98", "63.8 M", "66 K", "力学学科接入（最大单轮）"],
     ["7", "37", "21.1 M", "27 K", "图标重做、更名、Windows 版"],
     ["16", "65", "18.2 M", "57 K", "教学层与题库收口、发版"],
     ["8", "23", "13.7 M", "16 K", "图标与品牌收尾"],
     ["15", "54", "11.9 M", "32 K", "更新链路修复"],
     ["1", "81", "8.1 M", "84 K", "初始勘察与真题路径试探"],
     ["9", "13", "7.9 M", "9 K", "教学法纲要"],
     ["其余 5 轮", "181", "24.6 M", "34 K", "发版、核对、收尾"]],
    widths=[1.8, 1.6, 2.2, 2.0, 8.2],
    align=["center", "right", "right", "right", "left"])
caption("表 3  本对话按轮次的消耗。total 含缓存重发部分，故远大于输出的净内容量。")

doc.add_heading("2.2 子代理开销", level=2)

add_table(
    ["指标", "值", "说明"],
    [["子代理会话", "37 个", "内容并行生产：题库、教学层、英文层"],
     ["子代理 token", "90.3 M", "占本对话的 24%"],
     ["折算成本", "¥26.2", "占本对话的 30%"],
     ["最贵单个", "15.1 M", "力学第 6–9 章题库 225 题"],
     ["前八名合计", "51.4 M", "占子代理总量的 57%"]],
    widths=[3.4, 3.2, 8.2],
    align=["left", "right", "left"])
caption("表 4  子代理消耗。子代理在合并上下文时才回传结果，因此主会话承担了重发成本。")

body("一条必须记住的教训：本对话曾一次性派出六个子代理写大文件，六个全部失败。"
     "当时误判为「单次输出过大」，后来确认真因是 API 余额不足。"
     "失败任务本身也计费，重跑等于双倍成本——并发之前先确认额度。", italic=True, color=MUTED)

# ---------------- 三、按版本 ----------------
doc.add_heading("三、按版本分摊", level=1)

body("方法：以相邻 tag 的代码变更规模（插入行数 + 删除行数）归一化分摊本对话的 ¥88.2。"
     "局限：变更行数与思考量并不完全成正比。v3.5.0（Windows 封装）与 v3.10.0（更新排障）"
     "属于想得多、写得少，此表对它们偏低；v3.0.0、v3.2.0、v3.7.0 属于写得多，可能偏高。")

add_table(
    ["版本", "变更规模", "分摊成本", "内容"],
    [["v2.9.1", "552 行", "¥1.45", "首启选学科与三屏教程；修侧边栏语言不跟随"],
     ["v3.0.0", "9,615 行", "¥25.28", "IGCSE 真题录入、交接日志重写"],
     ["v3.1.0", "657 行", "¥1.73", "真题可筛、旧卷 230 题入库、教学出口"],
     ["v3.2.0", "6,646 行", "¥17.47", "开放 1,147 道真题、更新说明机制"],
     ["v3.5.0", "554 行", "¥1.46", "Windows 版、新图标、更名「课桌」"],
     ["v3.6.1", "219 行", "¥0.58", "更名 Folio、折角书页图标"],
     ["v3.7.0", "6,501 行", "¥17.09", "力学学科接入（9 章 / 840 题）"],
     ["v3.8.0", "257 行", "¥0.68", "教学法纲要与两个教学块"],
     ["v3.9.0", "6,000 行", "¥15.77", "60 章教学层、题库加 900、更新修复"],
     ["v3.10.0", "2,547 行", "¥6.70", "教学结构系统化、补充块、更新卡死修复"]],
    widths=[2.0, 2.4, 2.2, 9.6],
    align=["left", "right", "right", "left"])
caption("表 5  本对话十个版本的分摊成本。合计 ¥88.2。")

body("四个大版本（v3.0.0 / v3.2.0 / v3.7.0 / v3.9.0）合计 ¥75.6，占本对话的 86%；"
     "其余六版合计 ¥12.6。小步快跑的版本几乎不花钱，贵的是接入学科与铺教学层。")

body("对话一按 ¥42.7 / 20 版计算，均价 ¥2.14/版。需要说明：那份报告写的是 14 个 tag，"
     "但 git 到 v2.8.0 已有 20 个 tag，差额应是报告写就后仍在迭代。", size=10)

# ---------------- 四、按学科 ----------------
doc.add_heading("四、按学科分摊", level=1)

body("方法：按内容单位加权（讲义块 8、题 1.2、术语 1.5、考点 2、公式条 1、教学条目 6），"
     "并把本对话成本的 68% 判给内容、32% 判给平台。依据是：本对话有大量与学科无关的工程量——"
     "macOS 原生壳、Windows 启动器、三级回退更新器、近三十次 DMG 构建、全部文档与馆务。")

add_table(
    ["学科", "章", "讲义块", "术语", "考点", "公式", "题目", "本对话", "含前期底座"],
    [["会计 0452", "27", "264", "266", "62", "51", "2,838", "¥27.5", "¥57.3"],
     ["数学 0580", "24", "153", "160", "60", "59", "2,185", "¥19.4", "¥19.4"],
     ["力学 9709/4", "9", "67", "120", "45", "45", "1,740", "¥13.1", "¥13.1"],
     ["平台（无关学科）", "—", "—", "—", "—", "—", "—", "¥28.2", "¥41.0"],
     ["合计", "60", "484", "546", "167", "155", "6,763", "¥88.2", "¥130.9"]],
    widths=[2.6, 1.1, 1.5, 1.3, 1.3, 1.2, 1.8, 1.9, 2.1],
    align=["left", "right", "right", "right", "right", "right", "right", "right", "right"],
    font_size=8.5, header_size=8.5)
caption("表 6  按学科分摊。会计的「前期底座」¥29.9 来自对话一（其 ¥42.7 的 70% 判给会计）。")

doc.add_heading("4.1 单位成本", level=2)

add_table(
    ["学科", "每章", "每题", "每块讲义", "读法"],
    [["会计", "¥2.12", "¥0.020", "¥0.22", "分录与报表题答案须逐题验算，且维护中英双份"],
     ["数学", "¥0.81", "¥0.009", "¥0.13", "结构最标准，校验脚本能自动兜住"],
     ["力学", "¥1.46", "¥0.008", "¥0.20", "从零建，9 章摊全部固定成本"]],
    widths=[2.2, 2.0, 2.0, 2.4, 7.2],
    align=["left", "right", "right", "right", "left"])
caption("表 7  单位成本。数学最便宜不是质量差，而是题目形态让批量生产与自动校验成为可能。")

body("会计每题成本是数学的 2.2 倍：除了分录题必须逐题验算，它还额外背了 1,147 道历年真题的"
     "提取、清洗与人工校对。")

# ---------------- 五、构成与损耗 ----------------
doc.add_heading("五、成本构成与损耗", level=1)

add_table(
    ["构成", "占比", "金额", "内容"],
    [["内容生产", "68%", "¥60", "6,763 题、484 块讲义、60 章教学层"],
     ["平台工程", "32%", "¥28", "双端应用、更新链路、构建、文档"],
     ["其中：排障", "—", "¥6 – 8", "更新卡死、注入失效、文件改坏、工具自身出错"]],
    widths=[3.2, 2.0, 2.4, 8.2],
    align=["left", "right", "right", "left"])
caption("表 8  成本构成。排障属于纯损耗，但比例不高。")

add_table(
    ["损耗项", "约计", "原因"],
    [["更新卡死", "¥6", "包体积、无进度、线程三因叠加，四个版本才根治"],
     ["手改大文件", "¥2", "补充块手改三次改坏两次，最后改用生成器"],
     ["失败的子代理", "¥3 – 4", "六个并发任务因额度耗尽全灭，重跑"],
     ["体检工具自身出错", "¥1", "路径拼错、把注入块误判为缺失"]],
    widths=[3.6, 2.2, 10.0],
    align=["left", "right", "left"])
caption("表 9  主要损耗。合计约 ¥12 – 15，占总额一成。")

body("一成的损耗不算高。写工程本来就是试错，关键是每次试错都留下了可复算的校验脚本——"
     "同类问题不会重复付费。真正贵的是「没有校验手段，只能靠眼睛看」。")

# ---------------- 六、敏感性 ----------------
doc.add_heading("六、敏感性", level=1)

add_table(
    ["情景", "单价倍数", "项目合计"],
    [["低价", "× 0.5", "¥65"],
     ["参考（本报告采用）", "× 1.0", "¥131"],
     ["高价", "× 2.0", "¥262"],
     ["无缓存对照", "全部输入按未命中计", "约 ¥1,150"]],
    widths=[5.4, 5.4, 5.0],
    align=["left", "center", "right"])
caption("表 10  敏感性分析。缓存是最大的省钱项，而非「少说话」。")

body("本对话 98.6% 的输入走了缓存。同样工作量若无缓存，按未命中价约需 ¥750 以上，"
     "缓存把它压到 ¥88。优化重点在于减少上下文反复膨胀：不整段读大文件、不重复贴日志、"
     "不让单个会话无限拖长。")

# ---------------- 七、结论 ----------------
doc.add_heading("七、结论与预算参考", level=1)

add_table(
    ["工作类型", "参考成本", "说明"],
    [["接入一个完整学科", "¥13 – 18", "章节骨架、词库、考点、公式、题库、英文层、教学层"],
     ["铺满全部章节教学层", "¥16", "60 章的误区与自我解释，中英双份"],
     ["结构性扩充题库（千题级）", "¥12 – 15", "含验算与纯英池重建"],
     ["只改界面或修缺陷", "¥0.6 – 1.5", "不含结构性改动"],
     ["排障（有明确症状）", "¥2 – 6", "取决于根因是否单一"]],
    widths=[4.8, 3.0, 7.8],
    align=["left", "right", "left"])
caption("表 11  后续工作的预算参考。按此量级排期，不要把三件事塞进一轮。")

body("最后一句实话：这份报告能算出「花了多少」，但算不出「值不值」。"
     "值不值取决于这三门课有没有人真的在用、错题本里的数字有没有变小。"
     "成本只是分母，分子在教育效果那边。", italic=True, color=MUTED)

# ---------------- 附录 ----------------
doc.add_page_break()
doc.add_heading("附录 A　复算方法", level=1)

body("A.1　从会话日志解出 token。日志为 zstd 压缩、内含多个帧，需逐帧解压：", size=10)
body('node -e "zlib.zstdDecompressSync(每一帧)" —— 见 os 脚本，按 0x28B52FFD 切帧', size=9, color=MUTED)
body("每条 assistant 消息带 usage 字段：inputTokens（未命中）、cacheReadTokens（命中）、"
     "outputTokens、totalTokens。对全部记录求和即得表 1 数据。", size=10)

doc.add_heading("A.2　成本公式", level=2)
body("成本 = 命中 × 0.2 + 未命中 × 2.0 + 输出 × 3.0（单位：百万 token，人民币）", bold=True)
body("代入本对话：284.60 × 0.2 + 1.67 × 2.0 + 0.573 × 3.0 = 56.9 + 3.3 + 1.7 ≈ ¥62.0（主会话）", size=10)

doc.add_heading("A.3　版本规模", level=2)
body("git diff --shortstat 前一个tag..当前tag，取插入与删除行数之和。", size=10)

doc.add_heading("A.4　学科权重", level=2)
body("权重 = 讲义块 × 8 + 题 × 1.2 + 术语 × 1.5 + 考点 × 2 + 公式条 × 1 + 教学条目 × 6；"
     "按权重占比切分内容部分成本。", size=10)

doc.add_heading("附录 B　与前期报告的差异", level=1)

add_table(
    ["项目", "对话一报告", "本报告", "差异原因"],
    [["tag 数", "14", "20（到 v2.8.0）", "报告写就后仍在迭代"],
     ["子代理", "未计入", "90.3 M / ¥26.2", "前期未提供子代理口径"],
     ["成本", "¥42.7", "¥42.7（沿用）", "未改动其主会话数据"],
     ["每题成本", "¥0.32／道", "会计 ¥0.020／道", "分母不同：新增 134 道 vs 存量 2,838 道"]],
    widths=[2.8, 3.4, 3.4, 6.0],
    align=["left", "right", "right", "left"])
caption("表 12  口径差异。最后一行尤其重要：用「新增题数」做分母会让单价虚高十余倍，两者不可直接比较。")

doc.save(OUT)
print("saved:", OUT)
