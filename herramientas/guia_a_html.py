"""Arma la guía de uso: convierte docs/guia/guia_editor_braille.md en web/guia/index.html
(+ copia las imágenes a web/guia/img). Sin dependencias externas (solo Pillow para medir las imágenes).

Uso: python herramientas/guia_a_html.py
El Markdown admite: títulos, párrafos, listas (con un nivel de anidado), citas con **Consejo:** / **Ojo:** /
**Para recordar:**, imágenes con pie («![alt](img/x.png)» seguida de «*Figura: texto*»), **negrita**, *cursiva*,
`código`, [enlace](url) y [[Tecla]] para teclas. Numera solas las figuras del .md.
"""
import html
import os
import re
import shutil
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MD = os.path.join(RAIZ, 'docs', 'guia', 'guia_editor_braille.md')
IMG_ORIGEN = os.path.join(RAIZ, 'docs', 'guia', 'img')
DESTINO = os.path.join(RAIZ, 'web', 'guia')
NO_SALTAR_DESPUES = ('1.', '3.', '5.', '6.', '7.', '8.', '9.', '10.', '12.', '13.')   # el capítulo siguiente sigue en la misma página al imprimir


def slug(t):
    """Igual que GitHub: minúsculas, sin signos, espacios a guiones (se conservan las tildes)."""
    t = re.sub(r'<[^>]+>', '', t).strip().lower()
    t = re.sub(r'[^\w\s-]', '', t, flags=re.UNICODE)
    return re.sub(r'\s', '-', t)


def numerar_figuras(texto):
    n = [0]

    def f(m):
        n[0] += 1
        return '*Figura %d. %s' % (n[0], m.group(1).upper())
    return re.sub(r'^\*Figura(?: \d+\.|:) (\S)', f, texto, flags=re.M)


def inline(t):
    guardados = []

    def guardar(s):
        guardados.append(s)
        return '\x00%d\x00' % (len(guardados) - 1)
    t = re.sub(r'`([^`]+)`', lambda m: guardar('<code>%s</code>' % html.escape(m.group(1))), t)
    t = html.escape(t, quote=False)
    t = re.sub(r'\[\[([^\]]+)\]\]', r'<kbd>\1</kbd>', t)
    t = re.sub(r'\[([^\]]+)\]\(([^)\s]+)\)', lambda m: '<a href="%s">%s</a>' % (m.group(2), m.group(1)), t)
    t = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', t)
    t = re.sub(r'(?<![\*\w])\*(?!\s)(.+?)(?<!\s)\*(?![\*\w])', r'<em>\1</em>', t)
    return re.sub(r'\x00(\d+)\x00', lambda m: guardados[int(m.group(1))], t)


def dimensiones(src):
    try:
        from PIL import Image
        with Image.open(os.path.join(IMG_ORIGEN, os.path.basename(src))) as im:
            return im.size
    except Exception:  # noqa: BLE001
        return None


def lista(lineas):
    """lineas: líneas de una lista (con posible anidado por sangría)."""
    items = []   # [(tipo, texto, hijos)]
    for ln in lineas:
        m = re.match(r'^(\s*)([-*]|\d+\.)\s+(.*)$', ln)
        if not m:
            if items:
                items[-1][1] += ' ' + ln.strip()
            continue
        sangria, marca, texto = len(m.group(1)), m.group(2), m.group(3)
        tipo = 'ol' if marca[0].isdigit() else 'ul'
        if sangria >= 2 and items:
            items[-1][2].append((tipo, texto))
        else:
            items.append([tipo, texto, []])
    tipo = items[0][0]
    out = ['<%s>' % tipo]
    for _, texto, hijos in items:
        out.append('<li>%s' % inline(texto))
        if hijos:
            t2 = hijos[0][0]
            out.append('<%s>%s</%s>' % (t2, ''.join('<li>%s</li>' % inline(h[1]) for h in hijos), t2))
        out.append('</li>')
    out.append('</%s>' % tipo)
    return '\n'.join(out)


def bloques(lineas, ids_usados):
    """Convierte las líneas de una sección (sin el h2) en HTML. Devuelve (html, subtitulos h3)."""
    out, subs = [], []
    i = 0
    while i < len(lineas):
        ln = lineas[i]
        if not ln.strip():
            i += 1
            continue
        m = re.match(r'^(#{3,4})\s+(.*)$', ln)
        if m:
            nivel, txt = len(m.group(1)), m.group(2).strip()
            ident = slug(txt)
            base, k = ident, 2
            while ident in ids_usados:
                ident = '%s-%d' % (base, k)
                k += 1
            ids_usados.add(ident)
            if nivel == 3:
                subs.append((ident, txt))
            out.append('<h%d id="%s">%s</h%d>' % (nivel, ident, inline(txt), nivel))
            i += 1
            continue
        m = re.match(r'^!\[([^\]]*)\]\(([^)\s]+)\)\s*$', ln)
        if m:
            alt, src = m.group(1), m.group(2)
            pie = ''
            if i + 1 < len(lineas) and re.match(r'^\*Figura', lineas[i + 1]):
                pie = lineas[i + 1].strip().strip('*')
                i += 1
            dim = dimensiones(src)
            clase = ' class="vertical"' if dim and dim[1] > dim[0] * 1.1 else ''
            wh = ' width="%d" height="%d"' % dim if dim else ''
            fig = '<figure%s><img src="%s" alt="%s"%s loading="lazy">' % (clase, html.escape(src), html.escape(alt, quote=True), wh)
            if pie:
                fig += '<figcaption>%s</figcaption>' % inline(pie)
            out.append(fig + '</figure>')
            i += 1
            continue
        if ln.startswith('>'):
            cita = []
            while i < len(lineas) and lineas[i].startswith('>'):
                cita.append(lineas[i][1:].strip())
                i += 1
            texto = ' '.join(cita)
            clase = 'nota'
            if texto.startswith('**Ojo'):
                clase += ' ojo'
            elif texto.startswith('**Para recordar') or texto.startswith('**Importante'):
                clase += ' importante'
            out.append('<aside class="%s"><p>%s</p></aside>' % (clase, inline(texto)))
            continue
        if re.match(r'^\s*([-*]|\d+\.)\s+', ln):
            bloque = []
            while i < len(lineas) and lineas[i].strip() and (re.match(r'^\s*([-*]|\d+\.)\s+', lineas[i]) or lineas[i].startswith('  ')):
                bloque.append(lineas[i])
                i += 1
            out.append(lista(bloque))
            continue
        if ln.startswith('|'):
            filas = []
            while i < len(lineas) and lineas[i].startswith('|'):
                if not re.match(r'^\|[\s:|-]+\|$', lineas[i]):
                    filas.append([c.strip() for c in lineas[i].strip().strip('|').split('|')])
                i += 1
            t = ['<table>', '<thead><tr>' + ''.join('<th scope="col">%s</th>' % inline(c) for c in filas[0]) + '</tr></thead>', '<tbody>']
            for f in filas[1:]:
                t.append('<tr>' + ''.join('<td>%s</td>' % inline(c) for c in f) + '</tr>')
            t.append('</tbody></table>')
            out.append(''.join(t))
            continue
        par = []
        while i < len(lineas) and lineas[i].strip() and not re.match(r'^(#|!\[|>|\||\s*([-*]|\d+\.)\s+)', lineas[i]):
            par.append(lineas[i].strip())
            i += 1
        out.append('<p>%s</p>' % inline(' '.join(par)))
    return '\n'.join(out), subs


def main():
    with open(MD, encoding='utf-8') as f:
        texto = f.read()
    nuevo = numerar_figuras(texto)
    if nuevo != texto:
        with open(MD, 'w', encoding='utf-8', newline='\n') as f:
            f.write(nuevo)
        texto = nuevo
    lineas = texto.split('\n')
    titulo = lineas[0].lstrip('# ').strip()
    # subtítulo: primer párrafo en cursiva
    subtitulo = ''
    for ln in lineas[1:6]:
        if ln.startswith('*') and ln.endswith('*'):
            subtitulo = ln.strip('*')
            break
    # secciones
    secciones, actual = [], None
    for ln in lineas[1:]:
        m = re.match(r'^##\s+(.*)$', ln)
        if m:
            actual = [m.group(1).strip(), []]
            secciones.append(actual)
        elif actual is not None:
            actual[1].append(ln)
    intro = []
    for ln in lineas[1:]:
        if ln.startswith('## '):
            break
        if not ln.startswith('*') or ln.strip('*') != subtitulo:
            intro.append(ln)
    ids = set()
    cuerpo, indice = [], []
    intro_html, _ = bloques(intro, ids)
    for nombre, ls in secciones:
        if nombre.lower() in ('índice', 'indice'):
            continue
        ident = slug(nombre)
        ids.add(ident)
        html_sec, subs = bloques(ls, ids)
        indice.append((ident, nombre, subs))
        clase = 'seccion' + (' sin-salto' if nombre.startswith(NO_SALTAR_DESPUES) else '')
        cuerpo.append('<section class="%s" aria-labelledby="t-%s">\n<h2 id="%s"><span id="t-%s">%s</span></h2>\n%s\n</section>'
                      % (clase, ident, ident, ident, inline(nombre), html_sec))
    nav = ['<nav class="indice" aria-labelledby="t-indice">', '<h2 id="t-indice">Índice</h2>', '<ul>']
    for ident, nombre, subs in indice:
        nav.append('<li><a href="#%s">%s</a>' % (ident, html.escape(nombre)))
        if subs:
            nav.append('<ul>%s</ul>' % ''.join('<li><a href="#%s">%s</a></li>' % (a, html.escape(b)) for a, b in subs))
        nav.append('</li>')
    nav += ['</ul>', '</nav>']
    doc = '''<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>{titulo}</title>
<meta name="description" content="Guía paso a paso del Editor Braille, con capturas: coberturas braille, gráficos y mapas táctiles, impresión en la Index Everest-D V4.">
<link rel="icon" href="../iconos/icono-192.png">
<link rel="stylesheet" href="guia.css">
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="cabecera" role="banner">
<div class="cabecera-in">
<img src="../iconos/logo.png" alt="" width="56" height="56">
<div>
<h1>{titulo}</h1>
<p>{subtitulo}</p>
</div>
</div>
</header>
<div class="contenedor">
{nav}
<main id="contenido" tabindex="-1">
<div class="introduccion">
{intro}
</div>
{cuerpo}
</main>
</div>
<footer class="pie" role="contentinfo">
<p>Editor Braille. Guía de uso. ¿Dudas o sugerencias? Escribinos a <strong>cienciachubut@gmail.com</strong>.</p>
</footer>
</body>
</html>
'''.format(titulo=html.escape(titulo), subtitulo=inline(subtitulo), nav='\n'.join(nav), intro=intro_html, cuerpo='\n'.join(cuerpo))
    os.makedirs(os.path.join(DESTINO, 'img'), exist_ok=True)
    with open(os.path.join(DESTINO, 'index.html'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(doc)
    usadas = set(re.findall(r'\]\(img/([^)\s]+)\)', texto))
    existentes = set(os.listdir(IMG_ORIGEN))
    faltan = usadas - existentes
    sobran = existentes - usadas
    for nombre in usadas & existentes:
        shutil.copy2(os.path.join(IMG_ORIGEN, nombre), os.path.join(DESTINO, 'img', nombre))
    # no dejar imágenes viejas
    for nombre in os.listdir(os.path.join(DESTINO, 'img')):
        if nombre not in usadas:
            os.remove(os.path.join(DESTINO, 'img', nombre))
    print('Guía armada: %d capítulos, %d imágenes usadas.' % (len(indice), len(usadas & existentes)))
    if faltan:
        print('FALTAN imágenes:', sorted(faltan))
        sys.exit(1)
    if sobran:
        print('Imágenes sin usar en la guía (no se copian):', sorted(sobran))


if __name__ == '__main__':
    main()
