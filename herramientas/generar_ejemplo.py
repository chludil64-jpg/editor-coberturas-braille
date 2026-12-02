"""Genera el PDF de práctica que viene con el programa (Archivo → Ejemplo).

Uso:  python herramientas/generar_ejemplo.py
Crea web/ejemplos/ejemplo_practica.pdf: A4 horizontal, con textos reales, un marco y recuadros
alineados a los ejes. Todo es inventado (sin datos de personas).
"""

import os

import pymupdf

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SALIDA = os.path.join(RAIZ, "web", "ejemplos", "ejemplo_practica.pdf")
ANCHO, ALTO = 842.0, 595.0  # A4 horizontal en puntos
NEGRO = (0, 0, 0)

# (texto, rectángulo x0, y0, x1, y1) de cada recuadro con su rótulo
RECUADROS = [
    ("BIBLIOTECA", (70, 200, 320, 300)),
    ("AULA 3", (370, 200, 560, 300)),
    ("SALIDA", (610, 200, 772, 300)),
    ("PATIO", (70, 360, 560, 520)),
]


def centrado(pagina, texto, rect, tam, fuente="hebo"):
    """Escribe el texto centrado dentro del rectángulo, en una sola línea."""
    ancho = pymupdf.get_text_length(texto, fontname=fuente, fontsize=tam)
    x = rect[0] + (rect[2] - rect[0] - ancho) / 2
    y = rect[1] + (rect[3] - rect[1]) / 2 + tam * 0.35
    pagina.insert_text((x, y), texto, fontname=fuente, fontsize=tam, color=NEGRO)


def generar(ruta=SALIDA):
    doc = pymupdf.open()
    p = doc.new_page(width=ANCHO, height=ALTO)
    p.draw_rect(pymupdf.Rect(40, 40, ANCHO - 40, ALTO - 40), color=NEGRO, width=2)
    centrado(p, "ESCUELA 1", (40, 70, ANCHO - 40, 120), 30)
    centrado(p, "MAPA DE LA PROVINCIA", (40, 125, ANCHO - 40, 165), 18, "helv")
    for texto, r in RECUADROS:
        p.draw_rect(pymupdf.Rect(*r), color=NEGRO, width=1.5)
        centrado(p, texto, r, 16)
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    doc.set_metadata({"title": "PDF de práctica - Editor Braille", "author": "Editor Braille"})
    doc.save(ruta)
    doc.close()
    return ruta


if __name__ == "__main__":
    print(generar())
