/* Diálogo «Plantillas de matemática»: formulario, vista previa e inserción en la página actual.
   La geometría sale de generadores.js (parte pura, con pruebas). */
(function () {
  'use strict';
  const App = window.App, G = window.Generadores, O = window.Objetos, doc = document;
  if (!App || !G || !doc.getElementById('dlg-matematica')) return;
  const $ = id => doc.getElementById(id);
  const num = id => Number($(id).value);
  const NOMBRES = { recta: 'Recta numérica', ejes: 'Ejes cartesianos', fraccion: 'Fracción' };

  function opciones() {
    const tipo = $('mat-tipo').value, base = { x0: num('mat-x') || 0, y0: num('mat-y') || 0, medidas: App.medidas() };
    if (tipo === 'recta') return Object.assign(base, { desde: num('mat-r-desde'), hasta: num('mat-r-hasta'), paso: num('mat-r-paso'),
      etiquetasCada: num('mat-r-cada'), largo: num('mat-r-largo'), flechas: $('mat-r-flechas').checked });
    if (tipo === 'ejes') return Object.assign(base, { xDesde: num('mat-e-xdesde'), xHasta: num('mat-e-xhasta'), yDesde: num('mat-e-ydesde'),
      yHasta: num('mat-e-yhasta'), paso: num('mat-e-paso'), etiquetasCada: num('mat-e-cada'), ancho: num('mat-e-ancho'), alto: num('mat-e-alto'),
      cuadricula: $('mat-e-cuadricula').checked });
    return Object.assign(base, { forma: $('mat-f-forma').value, partes: num('mat-f-partes'), rellenas: num('mat-f-rellenas'),
      tamano: num('mat-f-tamano'), rotulo: $('mat-f-rotulo').checked });
  }
  function generar() {
    const tipo = $('mat-tipo').value, op = opciones();
    return tipo === 'recta' ? G.rectaNumerica(op) : tipo === 'ejes' ? G.ejesCartesianos(op) : G.fracciones(op);
  }

  /** Dibuja la plantilla en el canvas (formas en trazo oscuro, rótulos como rectángulos punteados). */
  function pintarPrevia(r) {
    const cv = $('mat-previa'), g = cv.getContext('2d'), W = cv.width, H = cv.height;
    g.clearRect(0, 0, W, H); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
    const m = App.medidas();
    const cajas = r.objetos.map(o => O.caja(O.crearObjeto(o.tipo, o.datos)));
    const rot = r.rotulos.map(t => ({ x0: t.x, y0: t.y, x1: t.x + G.anchoRotulo(t.texto, m), y1: t.y + G.altoRotulo(m), texto: t.texto }));
    const todos = cajas.map(c => ({ x0: c.x0, y0: c.y0, x1: c.x1, y1: c.y1 })).concat(rot);
    if (!todos.length) return;
    const x0 = Math.min(...todos.map(c => c.x0)), y0 = Math.min(...todos.map(c => c.y0));
    const x1 = Math.max(...todos.map(c => c.x1)), y1 = Math.max(...todos.map(c => c.y1));
    const k = Math.min((W - 20) / Math.max(1, x1 - x0), (H - 20) / Math.max(1, y1 - y0));
    const X = x => 10 + (x - x0) * k, Y = y => 10 + (y - y0) * k;
    g.strokeStyle = '#123'; g.lineWidth = 1.2; g.lineJoin = 'round';
    for (const o of r.objetos) {
      const d = o.datos;
      g.setLineDash(d.linea === 'punteada' ? [2, 4] : []);
      g.strokeStyle = d.linea === 'punteada' ? '#678' : '#123';
      g.beginPath();
      if (o.tipo === 'elipse') g.ellipse(X(d.x + d.ancho / 2), Y(d.y + d.alto / 2), d.ancho / 2 * k, d.alto / 2 * k, 0, 0, 2 * Math.PI);
      else if (o.tipo === 'rectangulo') g.rect(X(d.x), Y(d.y), d.ancho * k, d.alto * k);
      else { d.vertices.forEach((q, i) => (i ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1])))); if (d.cerrado) g.closePath(); }
      if (d.relleno && d.relleno !== 'ninguno') { g.fillStyle = 'rgba(11,110,110,.35)'; g.fill(); }
      if (d.linea !== 'ninguna') g.stroke();
    }
    g.setLineDash([3, 2]); g.strokeStyle = '#0b6e6e'; g.fillStyle = '#0b6e6e';
    for (const t of rot) {
      g.strokeRect(X(t.x0), Y(t.y0), Math.max(2, (t.x1 - t.x0) * k), Math.max(2, (t.y1 - t.y0) * k));
      g.font = `${Math.max(8, Math.min(13, (t.y1 - t.y0) * k))}px sans-serif`; g.textBaseline = 'top';
      g.fillText(t.texto, X(t.x0) + 1, Y(t.y0) + 1, Math.max(10, (t.x1 - t.x0) * k));
    }
    g.setLineDash([]);
  }

  function actualizar() {
    const tipo = $('mat-tipo').value;
    for (const t of ['recta', 'ejes', 'fraccion']) $('mat-' + t).hidden = t !== tipo;
    const r = generar();
    if (r.errores.length) {
      $('mat-estado').textContent = 'Revisá los datos: ' + r.errores.join(' ');
      $('mat-insertar').disabled = true;
      const cv = $('mat-previa'); cv.getContext('2d').clearRect(0, 0, cv.width, cv.height);
      return null;
    }
    $('mat-insertar').disabled = false;
    $('mat-estado').textContent = `${r.objetos.length} trazos y ${r.rotulos.length} rótulos braille, ${r.ancho.toFixed(0)} por ${r.alto.toFixed(0)} mm.` +
      (r.avisos.length ? ' Atención: ' + r.avisos.join(' ') : '');
    pintarPrevia(r);
    return r;
  }

  function insertar() {
    const r = actualizar();
    if (!r) return;
    const tipo = $('mat-tipo').value, p = App.pagina(), grupo = App.nuevoId('g'), base = (p.objetos || []).length;
    const ordenados = r.objetos.map((o, i) => ({ o, i })).sort((a, b) => (a.o.datos.orden - b.o.datos.orden) || (a.i - b.i)).map(q => q.o);
    const objs = ordenados.map((o, i) => O.crearObjeto(o.tipo, Object.assign({}, o.datos, { id: App.nuevoId('o'), capa: 'dibujo', grupo, orden: base + i })));
    const cuadros = r.rotulos.map(t => ({ id: App.nuevoId('c'), texto: t.texto, x: t.x, y: t.y, tinta: null, alineacion: 'libre', grupo,
      opciones: { mayusculas: 'signo', palabraMayusculas: 'doble' } }));
    App.registrar('Insertar plantilla: ' + NOMBRES[tipo]);
    p.objetos.push(...objs);
    if (cuadros.length) p.cuadros.push(...cuadros);
    if (objs.length) App.EditorObjetos.seleccionar(objs[0].id, false);
    App.cambio('objetos');
    if (cuadros.length) App.cambio('cuadros');
    // ¿Algo se sale de la hoja?
    const m = App.medidas();
    const cajas = objs.map(O.caja).concat(cuadros.map(c => ({ x0: c.x, y0: c.y, x1: c.x + G.anchoRotulo(c.texto, m), y1: c.y + G.altoRotulo(m) })));
    const fuera = cajas.some(c => c.x0 < 0 || c.y0 < 0 || c.x1 > p.ancho || c.y1 > p.alto);
    const avisos = r.avisos.slice();
    if (fuera) avisos.push(`Parte de la plantilla queda fuera de la hoja (${Math.round(p.ancho)} × ${Math.round(p.alto)} mm). Movela o achicala.`);
    const msj = `${NOMBRES[tipo]} insertada: ${objs.length} trazos agrupados y ${cuadros.length} rótulos braille, en x ${num('mat-x')}, y ${num('mat-y')} mm. Control+Z la deshace.` +
      (avisos.length ? ' Atención: ' + avisos.join(' ') : '');
    $('mat-estado').textContent = msj;
    App.anunciar(msj);
    $('dlg-matematica').close();
  }

  function abrir() {
    const d = $('dlg-matematica');
    actualizar();
    d.showModal();
    $('mat-tipo').focus();
  }
  $('dlg-matematica').querySelectorAll('input, select').forEach(e => e.addEventListener('input', actualizar));
  $('mat-tipo').addEventListener('change', actualizar);
  $('mat-insertar').addEventListener('click', insertar);
  $('mat-cerrar').addEventListener('click', () => $('dlg-matematica').close());

  if (App.grupoCinta) {
    App.grupoCinta('insertar', 'Matemática', [
      App.botonCinta({ id: 'btn-plantillas-matematica', texto: 'Plantillas de matemática', icono: 'ruler',
        titulo: 'Inserta una recta numérica, ejes cartesianos o fracciones con sus números en braille', alClic: abrir })
    ]);
  }
  App.Matematica = { abrir };
})();
