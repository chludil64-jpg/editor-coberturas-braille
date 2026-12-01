"""Convierte docs/guia/guia_editor_braille.md en un documento Word accesible (docs/guia/Guia_Editor_Braille.docx).

Usa estilos reales de Word (Título 1-3, listas, cita) para que el lector de pantalla y el panel de
navegación funcionen, y guarda el texto alternativo de cada imagen.

Uso: python herramientas/guia_a_word.py
"""
import re
from PIL import Image
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

RAIZ = Path(__file__).resolve().parent.parent / "docs" / "guia"
MD = RAIZ / "guia_editor_braille.md"
SALIDA = RAIZ / "Guia_Editor_Braille.docx"
VERDE = RGBColor(0x1E, 0x3D, 0x2F)

INLINE = re.compile(r"(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*|\[[^\]]+\]\([^)]+\))")


def agregar_texto(par, texto):
    """Texto con **negrita**, *cursiva*, `código` y [enlaces](url) (el enlace queda como texto)."""
    for trozo in INLINE.split(texto):
        if not trozo:
            continue
        if trozo.startswith("**") and trozo.endswith("**"):
            par.add_run(trozo[2:-2]).bold = True
        elif trozo.startswith("`") and trozo.endswith("`"):
            r = par.add_run(trozo[1:-1])
            r.font.name = "Consolas"
            r.bold = True
        elif trozo.startswith("*") and trozo.endswith("*") and len(trozo) > 2:
            par.add_run(trozo[1:-1]).italic = True
        elif trozo.startswith("[") and re.match(r"\[([^\]]+)\]\(([^)]+)\)", trozo):
            m = re.match(r"\[([^\]]+)\]\(([^)]+)\)", trozo)
            texto_enlace, url = m.group(1), m.group(2)
            if url.startswith("http"):
                par.add_run(f"{texto_enlace} ({url})")
            else:
                par.add_run(texto_enlace)
        else:
            par.add_run(trozo)


def poner_alt(forma, alt):
    doc_pr = forma._inline.docPr
    doc_pr.set("descr", alt)
    doc_pr.set("title", alt[:80])


def indice(doc):
    par = doc.add_paragraph()
    run = par.add_run()
    for tipo, texto in (("begin", None), (None, 'TOC \\o "1-2" \\h \\z \\u'), ("separate", None), (None, None), ("end", None)):
        if tipo:
            el = OxmlElement("w:fldChar")
            el.set(qn("w:fldCharType"), tipo)
            run._r.append(el)
        elif texto:
            el = OxmlElement("w:instrText")
            el.set(qn("xml:space"), "preserve")
            el.text = texto
            run._r.append(el)
        else:
            t = OxmlElement("w:t")
            t.text = "Clic derecho → Actualizar campo para ver el índice."
            run._r.append(t)


def main():
    doc = Document()
    sec = doc.sections[0]
    sec.page_height, sec.page_width = Cm(29.7), Cm(21)
    for m in ("left_margin", "right_margin", "top_margin", "bottom_margin"):
        setattr(sec, m, Cm(2))
    base = doc.styles["Normal"]
    base.font.name = "Calibri"
    base.font.size = Pt(12)
    for nivel, tam in ((1, 20), (2, 15), (3, 13)):
        st = doc.styles[f"Heading {nivel}"]
        st.font.size = Pt(tam)
        st.font.color.rgb = VERDE
    doc.core_properties.title = "Guía del Editor Braille"
    doc.core_properties.language = "es-AR"
    doc.core_properties.author = "Matias Chludil"

    lineas = MD.read_text(encoding="utf-8").splitlines()
    en_indice = False
    tabla = None
    lista_num = 0
    for i, linea in enumerate(lineas):
        s = linea.rstrip()
        if not s.startswith("|"):
            tabla = None
        if s.startswith("## Índice"):
            doc.add_heading("Índice", level=1)
            indice(doc)
            en_indice = True
            continue
        if en_indice:
            if s.startswith("## "):
                en_indice = False
                doc.add_page_break()
            else:
                continue
        if not s.strip():
            lista_num = 0
            continue
        if s.startswith("# "):
            t = doc.add_heading(s[2:], level=0)
            t.alignment = WD_ALIGN_PARAGRAPH.CENTER
            continue
        m = re.match(r"^(#{2,4}) (.*)", s)
        if m:
            nivel = len(m.group(1)) - 1
            doc.add_heading(m.group(2), level=min(nivel, 3))
            continue
        m = re.match(r"^!\[([^\]]*)\]\(([^)]+)\)", s)
        if m:
            ruta = RAIZ / m.group(2)
            par = doc.add_paragraph()
            par.alignment = WD_ALIGN_PARAGRAPH.CENTER
            with Image.open(ruta) as im:
                vertical = im.height > im.width * 1.1
            forma = par.add_run().add_picture(str(ruta), width=Cm(6.5 if vertical else 16))
            poner_alt(forma, m.group(1))
            continue
        m = re.match(r"^\*(Figura [^*]+)\*$", s)
        if m:
            par = doc.add_paragraph(style="Caption")
            par.alignment = WD_ALIGN_PARAGRAPH.CENTER
            par.add_run(m.group(1))
            continue
        if s.startswith("> "):
            par = doc.add_paragraph(style="Intense Quote")
            agregar_texto(par, s[2:])
            continue
        m = re.match(r"^(\s*)(\d+)\. (.*)", s)
        if m:
            # Número escrito como texto: así cada lista empieza en 1 (las listas automáticas de
            # python-docx siguen la numeración en todo el documento).
            sangria = len(m.group(1))
            par = doc.add_paragraph()
            par.paragraph_format.left_indent = Cm(1.6 if sangria else 0.9)
            par.paragraph_format.first_line_indent = Cm(-0.7)
            par.paragraph_format.space_after = Pt(3)
            par.add_run(f"{m.group(2)}. ").bold = True
            agregar_texto(par, m.group(3))
            continue
        m = re.match(r"^(\s*)[-*] (.*)", s)
        if m:
            sangria = len(m.group(1))
            par = doc.add_paragraph(style="List Bullet 2" if sangria else "List Bullet")
            agregar_texto(par, m.group(2))
            continue
        if s.startswith("|"):
            if re.match(r"^\|[\s:|-]+\|$", s):
                continue
            celdas = [c.strip() for c in s.strip("|").split("|")]
            if tabla is None:
                tabla = doc.add_table(rows=0, cols=len(celdas))
                tabla.style = "Table Grid"
                fila = tabla.add_row().cells
                for c, t in zip(fila, celdas):
                    c.paragraphs[0].add_run(t).bold = True
                trPr = tabla.rows[0]._tr.get_or_add_trPr()
                h = OxmlElement("w:tblHeader")
                h.set(qn("w:val"), "true")
                trPr.append(h)
            else:
                fila = tabla.add_row().cells
                for c, t in zip(fila, celdas):
                    agregar_texto(c.paragraphs[0], t)
            continue
        par = doc.add_paragraph()
        agregar_texto(par, s.strip())

    doc.save(SALIDA)
    print(f"Guardado: {SALIDA}")


if __name__ == "__main__":
    main()
