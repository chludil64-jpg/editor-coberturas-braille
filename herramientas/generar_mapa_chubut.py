"""Genera el mapa de ejemplo de la provincia del Chubut (web/ejemplos/mapa_chubut.svg).

Uso:  python herramientas/generar_mapa_chubut.py RUTA/ne_10m_admin_1_states_provinces.geojson [ancho_mm] [tolerancia_mm]

Fuente: Natural Earth, capa «Admin 1 - States, Provinces» 1:10m (dominio público,
https://www.naturalearthdata.com/). Se extrae solo el polígono de Chubut, se proyecta
(equirrectangular con corrección por latitud) y se simplifica con Douglas-Peucker para que, al
ocupar casi una hoja A4 horizontal, la costa no tenga dientes menores a unos 3 mm.
El archivo de Natural Earth NO se guarda en el proyecto.
Requiere shapely.

PDF de fondo (contorno gris + rótulos en tinta), a partir del SVG ya generado y sin Natural Earth:
    python herramientas/generar_mapa_chubut.py --pdf     ->  web/ejemplos/mapa_chubut.pdf  (requiere pymupdf)
"""

import json
import math
import os
import sys

from shapely.geometry import Polygon

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SALIDA = os.path.join(RAIZ, "web", "ejemplos", "mapa_chubut.svg")


def contorno_chubut(ruta):
    with open(ruta, encoding="utf-8") as f:
        datos = json.load(f)
    for f in datos["features"]:
        p = f["properties"]
        if p.get("admin") == "Argentina" and p.get("name") == "Chubut":
            g = f["geometry"]
            anillos = g["coordinates"] if g["type"] == "Polygon" else max(g["coordinates"], key=lambda c: len(c[0]))
            return anillos[0]
    raise SystemExit("No se encontró Chubut en el archivo.")


def generar(ruta_geojson, ancho_mm=240.0, tolerancia_mm=1.0, salida=SALIDA):
    pts = contorno_chubut(ruta_geojson)
    lat0 = sum(p[1] for p in pts) / len(pts)
    k = math.cos(math.radians(lat0))
    xs = [p[0] * k for p in pts]
    ys = [-p[1] for p in pts]  # el norte arriba
    esc = ancho_mm / (max(xs) - min(xs))
    mm = [((x - min(xs)) * esc, (y - min(ys)) * esc) for x, y in zip(xs, ys)]
    poli = Polygon(mm).buffer(0).simplify(tolerancia_mm, preserve_topology=True)
    if poli.geom_type != "Polygon":
        poli = max(poli.geoms, key=lambda g: g.area)
    c = list(poli.exterior.coords)[:-1]
    alto = max(y for _, y in c)
    d = "M " + " L ".join(f"{x:.2f},{y:.2f}" for x, y in c) + " Z"
    svg = f"""<?xml version="1.0" encoding="UTF-8"?>
<!-- Contorno de la provincia del Chubut (Argentina), simplificado para imprimir en braille.
     Fuente: Natural Earth, Admin 1 - States, Provinces 1:10m (dominio público), naturalearthdata.com.
     Generado con herramientas/generar_mapa_chubut.py (Douglas-Peucker, tolerancia {tolerancia_mm} mm). -->
<svg xmlns="http://www.w3.org/2000/svg" width="{ancho_mm:g}mm" height="{alto:.1f}mm" viewBox="0 0 {ancho_mm:g} {alto:.1f}">
  <title>Provincia del Chubut</title>
  <path d="{d}" fill="none" stroke="#000000" stroke-width="0.5" stroke-linejoin="round"/>
</svg>
"""
    os.makedirs(os.path.dirname(salida), exist_ok=True)
    with open(salida, "w", encoding="utf-8", newline="\n") as f:
        f.write(svg)
    return len(c), ancho_mm, alto


# ---- PDF de fondo (Archivo -> Ejemplo -> Mapa de Chubut) ----
SALIDA_PDF = os.path.join(RAIZ, "web", "ejemplos", "mapa_chubut.pdf")
MM = 72.0 / 25.4
# Posición del contorno en la hoja A4 horizontal (mm). Debe coincidir con DESPLAZAMIENTO_MAPA de web/js/principal.js.
MAPA_X, MAPA_Y = 12.0, 22.0
# (renglones, centro x mm, centro y mm, cuerpo pt): lugares libres, sin pisar el contorno.
ROTULOS = [
    (["CHUBUT"], 112.0, 80.0, 26),
    (["PENÍNSULA", "VALDÉS"], 252.0, 82.0, 22),
    (["OCÉANO", "ATLÁNTICO"], 238.0, 152.0, 22),
]


def generar_pdf(svg=SALIDA, salida=SALIDA_PDF):
    """PDF de fondo: contorno en gris suave y los rótulos en tinta (texto real, extraíble)."""
    import re

    import pymupdf

    with open(svg, encoding="utf-8") as f:
        d = re.search(r' d="([^"]+)"', f.read()).group(1)
    pts = [(float(a), float(b)) for a, b in re.findall(r"(-?[\d.]+),(-?[\d.]+)", d)]
    doc = pymupdf.open()
    p = doc.new_page(width=297 * MM, height=210 * MM)
    p.draw_polyline([pymupdf.Point((MAPA_X + x) * MM, (MAPA_Y + y) * MM) for x, y in pts + [pts[0]]],
                    color=(0.72, 0.72, 0.72), width=1.5, lineJoin=1)
    for renglones, cx, cy, tam in ROTULOS:
        alto_linea = tam * 1.25
        y0 = cy * MM - alto_linea * len(renglones) / 2
        for i, texto in enumerate(renglones):
            ancho = pymupdf.get_text_length(texto, fontname="helv", fontsize=tam)
            p.insert_text((cx * MM - ancho / 2, y0 + alto_linea * (i + 1) - tam * 0.25), texto,
                          fontname="helv", fontsize=tam, color=(0.35, 0.35, 0.35))
    os.makedirs(os.path.dirname(salida), exist_ok=True)
    doc.set_metadata({"title": "Mapa de la provincia del Chubut - Editor Braille", "author": "Editor Braille"})
    doc.save(salida)
    doc.close()
    return salida


if __name__ == "__main__":
    if len(sys.argv) == 2 and sys.argv[1] == "--pdf":
        print(generar_pdf())
        raise SystemExit(0)
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    ancho = float(sys.argv[2]) if len(sys.argv) > 2 else 240.0
    tol = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
    print(generar(sys.argv[1], ancho, tol))
