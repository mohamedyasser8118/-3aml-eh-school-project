import os
import re
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MD_PATH = os.path.join(BASE_DIR, "Workshop_Deliverables_Pack.md")
DOCX_PATH = os.path.join(BASE_DIR, "Workshop_Deliverables_Pack.docx")

NAVY = RGBColor(0x1B, 0x36, 0x5D)
TEAL = RGBColor(0x0D, 0x94, 0x88)
INK = RGBColor(0x0F, 0x17, 0x2A)
MUTED = RGBColor(0x47, 0x55, 0x69)


def set_cell_shading(cell, hex_color):
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def set_cell_margins(cell, top=80, bottom=80, left=110, right=110):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement("w:tcMar")
    for m, val in [("top", top), ("bottom", bottom), ("left", left), ("right", right)]:
        node = OxmlElement(f"w:{m}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def add_formatted_runs(p, text, base_size=10.5, base_color=INK, force_bold=False):
    text = text.replace("`", "")
    parts = re.split(r"(\*\*.*?\*\*|\*[^*]+\*)", text)
    for part in parts:
        if not part:
            continue
        if part.startswith("**") and part.endswith("**"):
            run = p.add_run(part[2:-2])
            run.bold = True
            run.font.size = Pt(base_size)
            run.font.color.rgb = base_color
        elif part.startswith("*") and part.endswith("*") and len(part) > 2:
            run = p.add_run(part[1:-1])
            run.italic = True
            run.bold = force_bold
            run.font.size = Pt(base_size)
            run.font.color.rgb = base_color
        else:
            run = p.add_run(part)
            run.bold = force_bold
            run.font.size = Pt(base_size)
            run.font.color.rgb = base_color


def add_table(doc, rows):
    if len(rows) < 2:
        return
    headers = rows[0]
    body = [r for r in rows[1:] if not all(re.match(r"^:?-{2,}:?$", c.strip()) for c in r)]
    cols = len(headers)
    table = doc.add_table(rows=1 + len(body), cols=cols)
    table.style = "Table Grid"

    # Header row
    hdr_row = table.rows[0]
    trPr = hdr_row._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:tblHeader"))
    trPr.append(OxmlElement("w:cantSplit"))
    for j, val in enumerate(headers):
        cell = hdr_row.cells[j]
        set_cell_shading(cell, "1B365D")
        set_cell_margins(cell, 90, 90, 100, 100)
        p = cell.paragraphs[0]
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        add_formatted_runs(p, val.strip(), base_size=9.5, base_color=RGBColor(0xFF, 0xFF, 0xFF), force_bold=True)

    # Body rows
    for i, r in enumerate(body):
        row = table.rows[i + 1]
        row._tr.get_or_add_trPr().append(OxmlElement("w:cantSplit"))
        bg = "F8FAFC" if i % 2 == 1 else "FFFFFF"
        for j in range(cols):
            val = r[j].strip() if j < len(r) else ""
            cell = row.cells[j]
            set_cell_shading(cell, bg)
            set_cell_margins(cell, 75, 75, 100, 100)
            p = cell.paragraphs[0]
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(0)
            add_formatted_runs(p, val, base_size=9.2, base_color=INK)

    sp = doc.add_paragraph()
    sp.paragraph_format.space_before = Pt(0)
    sp.paragraph_format.space_after = Pt(4)


def build():
    doc = docx.Document()
    for section in doc.sections:
        section.top_margin = Inches(0.65)
        section.bottom_margin = Inches(0.65)
        section.left_margin = Inches(0.7)
        section.right_margin = Inches(0.7)

    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(10.5)
    normal.font.color.rgb = INK

    lines = open(MD_PATH, "r", encoding="utf-8").read().splitlines()
    i = 0
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        if not stripped or stripped == "---":
            i += 1
            continue

        # Markdown table block
        if stripped.startswith("|") and stripped.endswith("|"):
            tbl_rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                raw_cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                tbl_rows.append(raw_cells)
                i += 1
            add_table(doc, tbl_rows)
            continue

        if stripped.startswith("# "):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(2)
            p.paragraph_format.space_after = Pt(6)
            r = p.add_run(stripped[2:].replace("`", ""))
            r.bold = True
            r.font.size = Pt(20)
            r.font.color.rgb = NAVY
            i += 1
            continue

        if stripped.startswith("## "):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(12)
            p.paragraph_format.space_after = Pt(4)
            r = p.add_run(stripped[3:].replace("`", ""))
            r.bold = True
            r.font.size = Pt(14.5)
            r.font.color.rgb = NAVY
            i += 1
            continue

        if stripped.startswith("### "):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(9)
            p.paragraph_format.space_after = Pt(3)
            r = p.add_run(stripped[4:].replace("`", ""))
            r.bold = True
            r.font.size = Pt(12)
            r.font.color.rgb = TEAL
            i += 1
            continue

        if stripped.startswith("#### "):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(6)
            p.paragraph_format.space_after = Pt(2)
            r = p.add_run(stripped[5:].replace("`", ""))
            r.bold = True
            r.font.size = Pt(10.8)
            r.font.color.rgb = NAVY
            i += 1
            continue

        if stripped.startswith("> "):
            p = doc.add_paragraph()
            p.paragraph_format.left_indent = Inches(0.25)
            p.paragraph_format.space_before = Pt(3)
            p.paragraph_format.space_after = Pt(5)
            add_formatted_runs(p, stripped[2:], base_size=10.2, base_color=NAVY)
            i += 1
            continue

        m_num = re.match(r"^(\d+)\.\s+(.*)$", stripped)
        if m_num:
            p = doc.add_paragraph()
            p.paragraph_format.left_indent = Inches(0.22)
            p.paragraph_format.space_before = Pt(1.5)
            p.paragraph_format.space_after = Pt(2.5)
            add_formatted_runs(p, f"{m_num.group(1)}. {m_num.group(2)}", base_size=10.2, base_color=INK)
            i += 1
            continue

        if stripped.startswith("* ") or stripped.startswith("- "):
            p = doc.add_paragraph(style="List Bullet")
            p.paragraph_format.space_before = Pt(1.5)
            p.paragraph_format.space_after = Pt(2.5)
            add_formatted_runs(p, stripped[2:], base_size=10.2, base_color=INK)
            i += 1
            continue

        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(1.5)
        p.paragraph_format.space_after = Pt(3.5)
        add_formatted_runs(p, stripped, base_size=10.3, base_color=INK)
        i += 1

    doc.save(DOCX_PATH)
    print(f"Saved {DOCX_PATH}: {len(doc.paragraphs)} paragraphs, {len(doc.tables)} tables")


if __name__ == "__main__":
    build()
