/* Pestaña Ver → «Para quien no lee Braille»: quitar el PDF de fondo, mostrar sobre cada cuadro braille el
   texto en tinta que transcribe y exportar una imagen para comparar braille y tinta. Sirve también con
   una disposición importada en otro proyecto: cada cuadro trae su texto. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  if (!App.grupoCinta) return;
  App.ui.textoTinta = false;

  const visibles = p => (p.cuadros || []).filter(c => !c.oculto && !(p.capasVisibles && p.capasVisibles[c.capa || 'rotulos'] === false) && String(c.texto || '').trim());

  /** Reparte el texto en renglones que entren en el ancho del cuadro, con la letra más grande que quepa en su alto. */
  function acomodar(ctx, texto, ancho, alto, maxima, minima) {
    const parrafos = String(texto).trim().split(/\r?\n/).map(s => s.trim().split(/\s+/));
    const partir = f => {
      ctx.font = `600 ${f}px system-ui, sans-serif`;
      const lineas = [];
      for (const palabras of parrafos) {
        let l = '';
        for (const w of palabras) { const prueba = l ? l + ' ' + w : w; if (l && ctx.measureText(prueba).width > ancho) { lineas.push(l); l = w; } else l = prueba; }
        lineas.push(l);
      }
      return lineas;
    };
    let f = maxima, lineas = partir(f);
    while (f > minima) {
      const anchoT = Math.max(...lineas.map(l => ctx.measureText(l).width));
      if (lineas.length * f * 1.15 <= alto && anchoT <= ancho) break;
      f = Math.max(minima, f * 0.9); lineas = partir(f);
    }
    return { f, lineas };
  }

  /** Escribe el texto en tinta encima de cada cuadro braille (lo usa el lienzo y la imagen exportada). */
  function dibujarTextos(ctx, p, calc, aPx, e) {
    ctx.save();
    ctx.setLineDash([]); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    for (const c of visibles(p)) {
      const cc = calc.cuadros.get(c.id);
      if (!cc) continue;
      const r = Grilla.rectCuadro(c, cc);
      const ancho = Math.max(12, (r.x1 - r.x0) * e), alto = Math.max(10, (r.y1 - r.y0) * e);
      // Misma letra para todos los cuadros (unos 4,5 mm); los renglones se parten al ancho del cuadro.
      const { f, lineas } = acomodar(ctx, c.texto, ancho, Infinity, Math.max(11, Math.min(4.5 * e, 40)), 11);
      const anchoT = Math.max(...lineas.map(l => ctx.measureText(l).width)), altoT = f * 1.15 * lineas.length;
      const x = aPx(r.x0), y = Math.max(aPx(r.y0) - 1, aPx((r.y0 + r.y1) / 2) - altoT / 2);
      ctx.fillStyle = 'rgba(255, 252, 235, 0.72)';
      ctx.fillRect(x - 2, y - 1, anchoT + 4, altoT + 2);
      ctx.strokeStyle = '#0e6b6b'; ctx.lineWidth = 1; ctx.strokeRect(x - 2, y - 1, anchoT + 4, altoT + 2);
      ctx.fillStyle = '#0b3030';
      lineas.forEach((l, i) => ctx.fillText(l, x, y + f * 1.15 * (i + 0.5)));
    }
    ctx.restore();
  }

  /** PDF de fondo de la página (si está visible en el editor), como imagen. */
  function fondoPdf(p) {
    if (App.ui.vista !== 'boleta' || !App.pdf || !App.pdf.id || p.pdfPagina == null) return Promise.resolve(null);
    return new Promise(listo => { const img = new Image(); img.onload = () => listo(img); img.onerror = () => listo(null);
      img.src = `/api/pdf/${App.pdf.id}/pagina/${p.pdfPagina}.png?dpi=150`; });
  }

  /** Imagen PNG de la página: a la izquierda el braille solo, a la derecha el braille con su texto en tinta.
      Si el PDF de fondo está visible, va debajo en las dos mitades (con la opacidad del editor). */
  async function exportarImagen() {
    const p = App.pagina(), calc = App.calculo();
    if (!p || !calc) return;
    if (!visibles(p).length) { App.anunciar('Esta página no tiene cuadros braille con texto para comparar.'); return; }
    const fondo = await fondoPdf(p);
    const e = 6, M = 12 * e / 2, titulo = 70, ancho = p.ancho * e, alto = p.alto * e;
    const lienzo = document.createElement('canvas');
    lienzo.width = ancho * 2 + M * 3; lienzo.height = alto + M * 2 + titulo;
    const ctx = lienzo.getContext('2d');
    ctx.fillStyle = '#e8e4da'; ctx.fillRect(0, 0, lienzo.width, lienzo.height);
    ctx.fillStyle = '#0b3030'; ctx.font = '600 44px system-ui, sans-serif'; ctx.textBaseline = 'middle';
    const nombre = p.nombre || `Página ${App.ui.pagina + 1}`;
    ctx.fillText(`${nombre} — braille`, M, M / 2 + titulo / 2);
    ctx.fillText('Braille con su texto en tinta', ancho + M * 2, M / 2 + titulo / 2);
    [0, 1].forEach(lado => {
      const ox = M + lado * (ancho + M), oy = M + titulo;
      const aPx = mm => mm * e;
      ctx.save(); ctx.translate(ox, oy);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, ancho, alto);
      if (fondo) { ctx.globalAlpha = App.ui.opacidad ?? 0.6; ctx.drawImage(fondo, 0, 0, ancho, alto); ctx.globalAlpha = 1; }
      ctx.strokeStyle = '#555'; ctx.lineWidth = 1; ctx.strokeRect(0.5, 0.5, ancho - 1, alto - 1);
      ctx.setLineDash([6, 4]); ctx.strokeStyle = '#999';
      for (const c of visibles(p)) { const cc = calc.cuadros.get(c.id); if (!cc) continue; const r = Grilla.rectCuadro(c, cc); ctx.strokeRect(aPx(r.x0 - 1.2), aPx(r.y0 - 1.2), (r.x1 - r.x0 + 2.4) * e, (r.y1 - r.y0 + 2.4) * e); }
      ctx.setLineDash([]);
      for (const [origen, color] of [['braille', '#000'], ['dibujo', '#0b3d91'], ['objeto', '#0b3d91']]) {
        ctx.fillStyle = color; ctx.beginPath();
        for (const pt of calc.puntos) if (pt.origen === origen) { ctx.moveTo(aPx(pt.x) + 0.75 * e, aPx(pt.y)); ctx.arc(aPx(pt.x), aPx(pt.y), 0.75 * e, 0, Math.PI * 2); }
        ctx.fill();
        if (fondo) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke(); }
      }
      if (lado === 1) dibujarTextos(ctx, p, calc, aPx, e);
      ctx.restore();
    });
    const archivo = `comparacion-braille-tinta-pagina-${App.ui.pagina + 1}${fondo ? '-con-pdf' : ''}.png`;
    lienzo.toBlob(b => { App.descargarBlob(archivo, b); App.anunciar(`Se guardó la imagen ${archivo}: a la izquierda el braille, a la derecha el braille con su texto en tinta${fondo ? ', las dos sobre el PDF' : ', sin el PDF de fondo'}.`); }, 'image/png');
  }

  function marcar() {
    $('btn-fondo-pdf').setAttribute('aria-pressed', String(App.ui.vista === 'boleta'));
    $('btn-texto-tinta').setAttribute('aria-pressed', String(!!App.ui.textoTinta));
  }
  function alternarFondo() {
    App.ui.vista = App.ui.vista === 'boleta' ? 'puntos' : 'boleta';
    if ($('vista')) $('vista').value = App.ui.vista;
    marcar(); App.Lienzo.dibujar();
    App.anunciar(App.ui.vista === 'boleta' ? 'PDF de fondo visible.' : 'PDF de fondo oculto: se ven solo los puntos.');
  }
  function alternarTinta() {
    App.ui.textoTinta = !App.ui.textoTinta;
    marcar(); App.Lienzo.dibujar();
    App.anunciar(App.ui.textoTinta ? `Texto en tinta visible sobre ${visibles(App.pagina() || {}).length} cuadro(s) braille.` : 'Texto en tinta oculto.');
  }
  App.grupoCinta('ver', 'Para quien no lee Braille', [
    App.botonCinta({ id: 'btn-fondo-pdf', texto: 'Fondo PDF', icono: 'image',
      titulo: 'Muestra u oculta el PDF de fondo (los puntos braille y los dibujos quedan)', alClic: alternarFondo }),
    App.botonCinta({ id: 'btn-texto-tinta', texto: 'Texto en tinta', icono: 'type',
      titulo: 'Escribe sobre cada cuadro braille el texto que transcribe', alClic: alternarTinta }),
    App.botonCinta({ id: 'btn-exp-comparacion', texto: 'Imagen para comparar', icono: 'download',
      titulo: 'Guarda una imagen PNG de esta página: el braille solo y, al lado, el braille con su texto en tinta (con el PDF de fondo si está visible)', alClic: exportarImagen })
  ]);
  if ($('vista')) $('vista').addEventListener('change', marcar);
  marcar();
  App.VerTinta = { alternarFondo, alternarTinta, dibujarTextos, exportarImagen };
})();
