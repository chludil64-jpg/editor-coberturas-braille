"""Genera el mapa de ejemplo de la provincia del Chubut (web/ejemplos/mapa_chubut.svg).

Uso:  python herramientas/generar_mapa_chubut.py RUTA/ne_10m_admin_1_states_provinces.geojson [ancho_mm] [tolerancia_mm]

Fuente: Natural Earth, capa «Admin 1 - States, Provinces» 1:10m (dominio público,
https://www.naturalearthdata.com/). Se extrae solo el polígono de Chubut, se proyecta
(equirrectangular con corrección por latitud) y se simplifica con Douglas-Peucker para que, al
ocupar casi una hoja A4 horizontal, la costa no tenga dientes menores a unos 3 mm.
El archivo de Natural Earth NO se guarda en el proyecto.
Requiere shapely.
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


if __name__ == "__main__":
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    ancho = float(sys.argv[2]) if len(sys.argv) > 2 else 240.0
    tol = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
    print(generar(sys.argv[1], ancho, tol))
