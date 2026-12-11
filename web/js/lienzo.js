/* Lienzo: dibuja la página en milímetros reales (fondo del PDF, reglas,
   márgenes, cuadros y puntos) y maneja el mouse y el teclado. */
(function () {
  'use strict';
  const App = window.App;

  const MARGEN = 30;          // px para las reglas
  const PX_POR_MM = 3;        // a zoom 100 %
  const DIAM_PUNTO = 1.5;     // mm (como se ve el punto en relieve)

  const lienzo = document.getElementById('lienzo');
  const ctx = lienzo.getContext('2d');
  const contenedor = document.getElementById('contenedor-lienzo');
  const fondos = new Map(); // clave -> Image
  const referencias=new Map();
  let mapaLazo=null,claveLazo='';
  let lazo=null,cursorLazo=[10,10],verticeElegido=null,cursorLazoTeclado=false;
  let arrastre = null;      // estado del gesto en curso
  let vistaPrevia = null;   // puntos de la forma que se está dibujando
  let verticesPendientes = null;
  let cursorTrazo = null;   // último punto (ya ajustado) del trazo de polilínea/polígono libre
  let medicion = null;      // etiqueta con medidas junto al cursor: {texto, accesible, en:[x,y], a, b}
  let textoCursor = '';
  let cursorMedir = [10, 10], anclaMedir = null, medirConTeclado = false;

  function escala() { return PX_POR_MM * App.ui.zoom; }
  function aPx(mm) { return MARGEN + mm * escala(); }
  function aMm(px) { return (px - MARGEN) / escala(); }

  function imagenFondo() {
    const p = App.pagina();
    if (!App.pdf.id || p.pdfPagina == null) return null;
    const clave = App.pdf.id + ':' + p.pdfPagina;
    if (!fondos.has(clave)) {
      const img = new Image();
      img.onload = () => dibujar();
      img.onerror = () => App.anunciar('No se pudo cargar el fondo del PDF.');
      img.src = `/api/pdf/${App.pdf.id}/pagina/${p.pdfPagina}.png?dpi=150`;
      fondos.set(clave, img);
    }
    const img = fondos.get(clave);
    return img.complete && img.naturalWidth ? img : null;
  }

  function dimensionar() {
    const p = App.pagina();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.ceil(aPx(p.ancho) + 20), h = Math.ceil(aPx(p.alto) + 20);
    // Asignar width/height reasigna todo el lienzo: solo si el tamaño cambió.
    if (lienzo.style.width === w + 'px' && lienzo.style.height === h + 'px' && lienzo.width === Math.round(w * dpr) && lienzo.height === Math.round(h * dpr)) return;
    lienzo.style.width = w + 'px';
    lienzo.style.height = h + 'px';
    lienzo.width = Math.round(w * dpr);
    lienzo.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function dibujarReglas(p) {
    const e = escala();
    ctx.fillStyle = '#ececec';
    ctx.fillRect(0, 0, lienzo.width, MARGEN);
    ctx.fillRect(0, 0, MARGEN, lienzo.height);
    ctx.strokeStyle = '#333';
    ctx.fillStyle = '#111';
    ctx.font = '10px system-ui, sans-serif';
    ctx.lineWidth = 1;
    ctx.beginPath();
    const paso = e >= 6 ? 1 : (e >= 2.5 ? 2 : 5);
    for (let mm = 0; mm <= p.ancho; mm += paso) {
      const x = Math.round(aPx(mm)) + 0.5;
      const largo = mm % 10 === 0 ? 12 : (mm % 5 === 0 ? 8 : 4);
      ctx.moveTo(x, MARGEN); ctx.lineTo(x, MARGEN - largo);
      if (mm % (e < 2 ? 50 : 10) === 0) ctx.fillText(String(mm), x + 2, 10);
    }
    for (let mm = 0; mm <= p.alto; mm += paso) {
      const y = Math.round(aPx(mm)) + 0.5;
      const largo = mm % 10 === 0 ? 12 : (mm % 5 === 0 ? 8 : 4);
      ctx.moveTo(MARGEN, y); ctx.lineTo(MARGEN - largo, y);
      if (mm % (e < 2 ? 50 : 10) === 0) {
        ctx.save(); ctx.translate(10, y + 2); ctx.rotate(-Math.PI / 2);
        ctx.fillText(String(mm), -ctx.measureText(String(mm)).width - 2, 0); ctx.restore();
      }
    }
    ctx.stroke();
    ctx.fillText('mm', 3, 22);
  }

  function rectPx(r) {
    return [aPx(r.x0), aPx(r.y0), (r.x1 - r.x0) * escala(), (r.y1 - r.y0) * escala()];
  }
  function cajaSeleccion(){
    const ids=App.ui.seleccion||[],v=(App.pagina().objetos||[]).filter(o=>ids.includes(o.id)&&!o.oculto);
    if(!v.length)return null;
    const b=v.map(Objetos.caja);return {x0:Math.min(...b.map(q=>q.x0)),y0:Math.min(...b.map(q=>q.y0)),x1:Math.max(...b.map(q=>q.x1)),y1:Math.max(...b.map(q=>q.y1))};
  }
  function manijas(b){const cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2;
    return {nw:[b.x0,b.y0],n:[cx,b.y0],ne:[b.x1,b.y0],e:[b.x1,cy],se:[b.x1,b.y1],s:[cx,b.y1],sw:[b.x0,b.y1],w:[b.x0,cy],rotar:[cx,b.y0-7]};}
  function hayDesbloqueado(){const ids=App.ui.seleccion||[];return (App.pagina().objetos||[]).some(o=>ids.includes(o.id)&&!o.oculto&&!o.bloqueado);}
  function tocarManija(mm){const b=cajaSeleccion();if(!b||!hayDesbloqueado())return null;
    return Object.entries(manijas(b)).find(([,p])=>Math.hypot(mm[0]-p[0],mm[1]-p[1])<=Math.max(2,8/escala()))?.[0]||null;}

  /** Muestra una medida (en mm) junto al cursor y en la barra de estado. Si hay `a` y `b`, dibuja el segmento medido. */
  function ponerMedicion(m, en, a, b) {
    medicion = { texto: m.corto, accesible: m.largo, en, a, b };
    const c = document.getElementById('cursor-mm');
    if (c) c.textContent = textoCursor + ' · ' + m.corto;
  }
  function limpiarMedicion() { medicion = null; anclaMedir = null; }
  /** Cancela el gesto en curso sin tocar el documento: trazo de polilínea/polígono, vista previa,
      medición y vértice elegido. Devuelve true si había algo. */
  function cancelarPendiente() {
    const habia = !!verticesPendientes || !!vistaPrevia || !!verticeElegido || !!medicion || !!anclaMedir;
    verticesPendientes = null; vistaPrevia = null; verticeElegido = null; cursorTrazo = null;
    medicion = null; anclaMedir = null; medirConTeclado = false;
    if (habia) dibujar();
    return habia;
  }
  function esHerrVertices() { return App.ui.herramienta === 'polilinea' || App.ui.herramienta === 'poligono'; }
  // ---- Polígono por forma, enderezado y vista del trazo completo ----
  const elId = id => document.getElementById(id);
  // Para crear sólo se ofrece el polígono regular (3 a 12 lados), como ElpicsPrint; las formas viejas (estrella, flecha, rombo) siguen abriéndose porque se guardan como polígonos.
  const NOMBRES_FORMA = { 3: 'Triángulo', 5: 'Pentágono', 6: 'Hexágono', 8: 'Octógono' };
  function formaElegida() { const s = elId('forma-poligono'); return s && (s.value === 'libre' || s.value === 'regular') ? s.value : 'regular'; }
  function esLibre() { return formaElegida() === 'libre'; }
  function ladosForma() { return Math.max(3, Math.min(12, Math.round(Number(elId('poligono-lados') && elId('poligono-lados').value)) || 6)); }
  function enderezarActivo() { const c = elId('enderezar-auto'); return !c || c.checked; }
  /** Punto final de un tramo que sale de `a`: Mayúscula ajusta a múltiplos de 15°; si no, se endereza si queda a menos de 3° del eje. */
  function ajustarTramo(a, p, ev) {
    if (!a) return p;
    if (ev && ev.shiftKey) return Objetos.ajustarAngulo(a, p, 15);
    return enderezarActivo() ? Objetos.enderezarPunto(a, p, 3) : p;
  }
  function objetoPrevio(tipo, v) {
    const sl = elId('estilo-linea'), sr = elId('estilo-relleno');
    return Objetos.crearObjeto(tipo, { id: 'previa', vertices: v, cerrado: tipo === 'poligono', linea: sl ? sl.value : 'continua', relleno: sr ? sr.value : 'ninguno', parejo: !elId('parejo-dibujo') || elId('parejo-dibujo').checked, separacionParejo: elId('separacion-parejo') ? Number(elId('separacion-parejo').value) : undefined });
  }
  function puntosPrevios(tipo, v) { try { return Objetos.objetoAPuntos(objetoPrevio(tipo, v), App.medidas()); } catch (e) { return []; } }
  /** Vista previa del trazo pendiente: los puntos que se imprimirían con el cursor incluido. */
  function vistaTrazo(cur) {
    const t = verticesPendientes; if (!t) return;
    const pts = t.puntos.slice(); if (cur) pts.push(cur);
    cursorTrazo = cur || null;
    vistaPrevia = pts.length >= 2 ? puntosPrevios(t.tipo === 'poligono' && pts.length >= 3 ? 'poligono' : 'polilinea', pts) : pts;
  }
  /** Contorno vectorial continuo de lo que se está dibujando (línea fina), o null. */
  function contornoVivo() {
    if (arrastre && arrastre.tipo === 'poliforma' && arrastre.vertices) return { v: arrastre.vertices, cerrado: true, marcas: 0 };
    if (arrastre && arrastre.tipo === 'forma' && arrastre.forma === 'linea' && arrastre.fin) return { v: [arrastre.inicio, arrastre.fin], cerrado: false, marcas: 2 };
    if (verticesPendientes && verticesPendientes.puntos.length && esHerrVertices() && verticesPendientes.pagina === App.ui.pagina) {
      const v = verticesPendientes.puntos.slice(); if (cursorTrazo) v.push(cursorTrazo);
      return { v, cerrado: false, cierre: verticesPendientes.tipo === 'poligono', marcas: verticesPendientes.puntos.length };
    }
    return null;
  }
  function dibujarMedicion() {
    if (medirConTeclado && App.ui.herramienta === 'medir') {
      ctx.strokeStyle = '#a32600'; ctx.lineWidth = 2; ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(aPx(cursorMedir[0]), aPx(cursorMedir[1]), 6, 0, Math.PI * 2); ctx.stroke();
      if (anclaMedir) { ctx.beginPath(); ctx.arc(aPx(anclaMedir[0]), aPx(anclaMedir[1]), 4, 0, Math.PI * 2); ctx.fillStyle = '#a32600'; ctx.fill(); }
    }
    if (!medicion) return;
    if (medicion.a && medicion.b) {
      ctx.strokeStyle = '#a32600'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(aPx(medicion.a[0]), aPx(medicion.a[1])); ctx.lineTo(aPx(medicion.b[0]), aPx(medicion.b[1])); ctx.stroke();
      ctx.setLineDash([]);
      for (const q of [medicion.a, medicion.b]) { ctx.fillStyle = '#a32600'; ctx.beginPath(); ctx.arc(aPx(q[0]), aPx(q[1]), 3.5, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.font = 'bold 12px system-ui, sans-serif';
    const w = ctx.measureText(medicion.texto).width + 12, h = 20;
    let x = aPx(medicion.en[0]) + 14, y = aPx(medicion.en[1]) - h - 8;
    const maxX = parseFloat(lienzo.style.width) - w - 4;
    if (x > maxX) x = aPx(medicion.en[0]) - w - 14;
    if (y < 2) y = aPx(medicion.en[1]) + 14;
    ctx.fillStyle = '#1e3d2f'; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.fillStyle = '#ffffff'; ctx.textBaseline = 'middle'; ctx.fillText(medicion.texto, x + 6, y + h / 2 + 0.5);
    ctx.textBaseline = 'alphabetic';
  }

  /* «Texto en tinta»: escribe sobre cada cuadro braille el texto que transcribe, en el lugar del texto
     impreso que cubre (o sobre el propio cuadro si se creó a mano). Es para quien no lee braille. */
  function dibujarTextoTinta(p, calc) {
    const e = escala();
    ctx.save();
    ctx.setLineDash([]); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    for (const c of p.cuadros || []) {
      if (c.oculto || p.capasVisibles && p.capasVisibles[c.capa || 'rotulos'] === false) continue;
      const texto = String(c.texto || '').trim();
      const cc = calc.cuadros.get(c.id);
      if (!texto || !cc) continue;
      const r = c.tinta || Grilla.rectCuadro(c, cc);
      const lineas = texto.split(/\r?\n/);
      const ancho = Math.max(8, (r.x1 - r.x0) * e), alto = Math.max(10, (r.y1 - r.y0) * e);
      let fuente = Math.max(9, Math.min(alto / lineas.length * 0.85, 40));
      ctx.font = `600 ${fuente}px system-ui, sans-serif`;
      const ancho0 = Math.max(...lineas.map(l => ctx.measureText(l).width));
      if (ancho0 > ancho) { fuente = Math.max(9, fuente * ancho / ancho0); ctx.font = `600 ${fuente}px system-ui, sans-serif`; }
      const anchoT = Math.max(...lineas.map(l => ctx.measureText(l).width)), altoT = fuente * 1.15 * lineas.length;
      const x = aPx(r.x0), y = aPx((r.y0 + r.y1) / 2) - altoT / 2;
      ctx.fillStyle = 'rgba(255, 252, 235, 0.88)';
      ctx.fillRect(x - 3, y - 2, anchoT + 6, altoT + 4);
      ctx.strokeStyle = '#0e6b6b'; ctx.lineWidth = 1; ctx.strokeRect(x - 3, y - 2, anchoT + 6, altoT + 4);
      ctx.fillStyle = '#123c3c';
      lineas.forEach((l, i) => ctx.fillText(l, x, y + fuente * 1.15 * (i + 0.5)));
    }
    ctx.restore();
  }
  function dibujar() {
    const p = App.pagina();
    if (!p) return;
    dimensionar();
    ctx.save();
    ctx.setLineDash([]); ctx.lineWidth = 1; ctx.globalAlpha = 1; ctx.textBaseline = 'alphabetic';
    const e = escala();
    ctx.clearRect(0, 0, lienzo.width, lienzo.height);
    ctx.fillStyle = '#8d8d8d';
    ctx.fillRect(0, 0, lienzo.width, lienzo.height);
    // Hoja
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(aPx(0), aPx(0), p.ancho * e, p.alto * e);
    const img = App.ui.vista === 'boleta' ? imagenFondo() : null;
    if (img) {
      ctx.globalAlpha = App.ui.opacidad;
      ctx.drawImage(img, aPx(0), aPx(0), p.ancho * e, p.alto * e);
      ctx.globalAlpha = 1;
    }
    for(const o of p.objetos||[]){if(o.tipo!=='referencia'||o.oculto||p.capasVisibles?.referencia===false)continue;let ref=referencias.get(o.src);if(!ref){ref=new Image();ref.onload=()=>dibujar();ref.src=o.src;referencias.set(o.src,ref);}if(ref.complete&&ref.naturalWidth){ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,o.opacidad??.5));const c=[o.x+o.ancho/2,o.y+o.alto/2];ctx.translate(aPx(c[0]),aPx(c[1]));ctx.rotate((o.rotacion||0)*Math.PI/180);ctx.drawImage(ref,-o.ancho*e/2,-o.alto*e/2,o.ancho*e,o.alto*e);ctx.restore();}}
    // Zona no imprimible
    const mg = App.perfil ? Grilla.margenesDeDiseno(App.perfil, p.ancho, p.alto) : null;
    if (mg) {
      ctx.fillStyle = 'rgba(200, 30, 30, 0.12)';
      ctx.fillRect(aPx(0), aPx(0), p.ancho * e, mg.superior * e);
      ctx.fillRect(aPx(0), aPx(p.alto - mg.inferior), p.ancho * e, mg.inferior * e);
      ctx.fillRect(aPx(0), aPx(0), mg.izquierdo * e, p.alto * e);
      ctx.fillRect(aPx(p.ancho - mg.derecho), aPx(0), mg.derecho * e, p.alto * e);
    }
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 1;
    ctx.strokeRect(aPx(0) - 0.5, aPx(0) - 0.5, p.ancho * e + 1, p.alto * e + 1);

    const calc = App.calculo();
    const sel = App.ui.sel;
    // Texto en tinta resaltado desde la lista
    if (App.ui.resaltado) {
      ctx.fillStyle = 'rgba(255, 200, 0, 0.35)';
      ctx.fillRect(...rectPx(App.ui.resaltado));
    }
    // Cuadros
    for (const c of p.cuadros) {
      if(c.oculto||p.capasVisibles&&p.capasVisibles[c.capa||'rotulos']===false)continue;
      const cc = calc.cuadros.get(c.id);
      if (!cc) continue;
      if (App.ui.verTinta && c.tinta) {
        ctx.setLineDash([2, 3]);
        ctx.strokeStyle = '#1565c0';
        ctx.lineWidth = 1;
        ctx.strokeRect(...rectPx(c.tinta));
      }
      const elegido = (sel && sel.tipo === 'cuadro' && sel.id === c.id) || (App.ui.cuadrosSel || []).includes(c.id);
      const r = Grilla.rectCuadro(c, cc);
      const m = 1.2;
      ctx.setLineDash(elegido ? [] : [5, 3]);
      ctx.strokeStyle = elegido ? '#0047b3' : '#555';
      ctx.lineWidth = elegido ? 2.5 : 1;
      ctx.strokeRect(aPx(r.x0 - m), aPx(r.y0 - m), (r.x1 - r.x0 + 2 * m) * e, (r.y1 - r.y0 + 2 * m) * e);
      if (elegido) {
        ctx.fillStyle = 'rgba(0, 71, 179, 0.08)';
        ctx.fillRect(aPx(r.x0 - m), aPx(r.y0 - m), (r.x1 - r.x0 + 2 * m) * e, (r.y1 - r.y0 + 2 * m) * e);
      }
    }
    ctx.setLineDash([]);
    // Puntos
    const radio = Math.max(1.2, DIAM_PUNTO / 2 * e);
    const lotes = { braille: [], dibujo: [], objeto: [], elegido: [] };
    for (const pt of calc.puntos) {
      const esSel = App.ui.seleccion && App.ui.seleccion.includes(pt.id);
      (esSel ? lotes.elegido : lotes[pt.origen]).push(pt);
    }
    const colores = { braille: '#000000', dibujo: '#0b3d91', objeto: '#0b3d91', elegido: '#a32600' };
    for (const k of Object.keys(lotes)) {
      ctx.fillStyle = colores[k];
      ctx.beginPath();
      for (const pt of lotes[k]) {
        const x = aPx(pt.x), y = aPx(pt.y);
        ctx.moveTo(x + radio, y);
        ctx.arc(x, y, radio, 0, Math.PI * 2);
      }
      ctx.fill();
      // Borde blanco para que el punto se vea también sobre fondos oscuros.
      if (img && lotes[k].length) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 0.8; ctx.stroke(); }
    }
    if (vistaPrevia && vistaPrevia.length) {
      ctx.fillStyle = 'rgba(211, 84, 0, 0.75)';
      ctx.beginPath();
      for (const pt of vistaPrevia) {
        const x = aPx(pt[0]), y = aPx(pt[1]);
        ctx.moveTo(x + radio, y);
        ctx.arc(x, y, radio, 0, Math.PI * 2);
      }
      ctx.fill();
    }
    if (App.ui.textoTinta) dibujarTextoTinta(p, calc);
    const cv = contornoVivo();
    if (cv && cv.v.length) {
      ctx.save(); ctx.strokeStyle = '#a32600'; ctx.lineWidth = 1.5; ctx.setLineDash([]); ctx.lineJoin = 'round';
      ctx.beginPath(); cv.v.forEach((q, i) => i ? ctx.lineTo(aPx(q[0]), aPx(q[1])) : ctx.moveTo(aPx(q[0]), aPx(q[1]))); if (cv.cerrado) ctx.closePath(); ctx.stroke();
      if (cv.cierre && cv.v.length >= 3) { ctx.setLineDash([4, 4]); ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.moveTo(aPx(cv.v.at(-1)[0]), aPx(cv.v.at(-1)[1])); ctx.lineTo(aPx(cv.v[0][0]), aPx(cv.v[0][1])); ctx.stroke(); ctx.globalAlpha = 1; ctx.setLineDash([]); }
      for (let i = 0; i < Math.min(cv.marcas, cv.v.length); i++) { const q = cv.v[i]; ctx.fillStyle = i === 0 ? '#a32600' : '#fff'; ctx.beginPath(); ctx.arc(aPx(q[0]), aPx(q[1]), i === 0 ? 4.5 : 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      ctx.restore();
    }
    if(lazo?.anclas.length){const pts=puntosLazo().concat(lazo.preview||[]);ctx.strokeStyle='#9b2d00';ctx.lineWidth=3;ctx.setLineDash([]);ctx.beginPath();pts.forEach((q,i)=>i?ctx.lineTo(aPx(q[0]),aPx(q[1])):ctx.moveTo(aPx(q[0]),aPx(q[1])));ctx.stroke();
      // Anclajes: cada clic queda marcado y se puede arrastrar. El primero es cuadrado (clic ahí cierra la forma).
      lazo.anclas.forEach((q,i)=>{ctx.fillStyle=i===lazo.anclas.length-1?'#9b2d00':'#fff';ctx.strokeStyle='#9b2d00';ctx.lineWidth=2;ctx.beginPath();if(i===0)ctx.rect(aPx(q[0])-6,aPx(q[1])-6,12,12);else ctx.arc(aPx(q[0]),aPx(q[1]),6,0,Math.PI*2);ctx.fill();ctx.stroke();});}
    if(verticesPendientes&&verticesPendientes.tipo==='poligono'&&verticesPendientes.puntos.length>=3){const q=verticesPendientes.puntos[0];ctx.strokeStyle='#a32600';ctx.lineWidth=2;ctx.beginPath();ctx.arc(aPx(q[0]),aPx(q[1]),8,0,Math.PI*2);ctx.stroke();}
    if(verticeElegido&&App.ui.herramienta==='editar-vertices'){ctx.fillStyle='#a32600';ctx.beginPath();ctx.arc(aPx(verticeElegido.p[0]),aPx(verticeElegido.p[1]),7,0,Math.PI*2);ctx.fill();}
    const bs=cajaSeleccion();if(bs){
      ctx.strokeStyle='#a32600';ctx.lineWidth=2;ctx.setLineDash([5,3]);
      ctx.strokeRect(aPx(bs.x0),aPx(bs.y0),(bs.x1-bs.x0)*e,(bs.y1-bs.y0)*e);ctx.setLineDash([]);
      if(!hayDesbloqueado()){
        // Bloqueado: sin manijas, con un candado de texto para que se entienda por qué no se mueve.
        ctx.fillStyle='#a32600';ctx.font='bold 13px system-ui, sans-serif';ctx.fillText('🔒 Bloqueado (desbloquealo en Propiedades)',aPx(bs.x0),aPx(bs.y0)-6);
      } else {
      const h=manijas(bs);ctx.beginPath();ctx.moveTo(aPx(h.n[0]),aPx(h.n[1]));ctx.lineTo(aPx(h.rotar[0]),aPx(h.rotar[1]));ctx.stroke();
      for(const [nombre,[x,y]] of Object.entries(h)){
        ctx.fillStyle=nombre==='rotar'?'#a32600':'#fff';ctx.beginPath();ctx.arc(aPx(x),aPx(y),5,0,Math.PI*2);ctx.fill();ctx.stroke();
      }
      }
    }
    if(arrastre&&arrastre.tipo==='marco') {const a=arrastre.inicio,b=arrastre.ultimo;
      ctx.strokeStyle='#0047b3';ctx.setLineDash([4,2]);ctx.strokeRect(aPx(Math.min(a[0],b[0])),aPx(Math.min(a[1],b[1])),Math.abs(a[0]-b[0])*e,Math.abs(a[1]-b[1])*e);ctx.setLineDash([]);}
    if (arrastre && arrastre.tipo === 'goma' && arrastre.ultimo) {
      ctx.strokeStyle = '#c0392b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(aPx(arrastre.ultimo[0]), aPx(arrastre.ultimo[1]), radioGoma() * e, 0, Math.PI * 2);
      ctx.stroke();
    }
    dibujarMedicion();
    dibujarReglas(p);
    ctx.restore();
  }

  function radioGoma() {
    return Number(document.getElementById('radio-goma').value) || 2;
  }
  function pasoDibujo() {
    return Math.max(0.5, Number(document.getElementById('paso-dibujo').value) || 2);
  }

  function posicion(ev) {
    const r = lienzo.getBoundingClientRect();
    return [Math.round(aMm(ev.clientX - r.left) * 100) / 100, Math.round(aMm(ev.clientY - r.top) * 100) / 100];
  }

  /** Busca qué hay bajo el puntero: primero cuadros, después trazos. */
  function tocar(mm) {
    const p = App.pagina();
    const calc = App.calculo();
    const dentro = c => {
      if(c.oculto||p.capasVisibles&&p.capasVisibles[c.capa||'rotulos']===false)return false;
      const cc = calc.cuadros.get(c.id);
      if (!cc) return false;
      const r = Grilla.rectCuadro(c, cc);
      return mm[0] >= r.x0 - 1.5 && mm[0] <= r.x1 + 1.5 && mm[1] >= r.y0 - 1.5 && mm[1] <= r.y1 + 1.5;
    };
    // Si el elemento ya elegido está bajo el puntero, tiene prioridad (cuadros superpuestos).
    const s = App.ui.sel;
    if (s && s.tipo === 'cuadro') {
      const c = p.cuadros.find(x => x.id === s.id);
      if (c && dentro(c)) return { tipo: 'cuadro', id: c.id };
    }
    for (let i = p.cuadros.length - 1; i >= 0; i--) {
      if (dentro(p.cuadros[i])) return { tipo: 'cuadro', id: p.cuadros[i].id };
    }
    const tol = Math.max(1.5, 6 / escala());
    for(const o of (p.objetos||[]).slice().sort((a,b)=>(b.orden||0)-(a.orden||0))) {
      if(o.oculto||p.capasVisibles&&p.capasVisibles[o.capa]===false)continue;
      const b=Objetos.caja(o);
      if(mm[0]>=b.x0-tol&&mm[0]<=b.x1+tol&&mm[1]>=b.y0-tol&&mm[1]<=b.y1+tol) return {tipo:'objeto',id:o.id};
    }
    for (let i = p.trazos.length - 1; i >= 0; i--) {
      const t = p.trazos[i];
      if (t.puntos.some(q => Math.hypot(q[0] - mm[0], q[1] - mm[1]) <= tol)) return { tipo: 'trazo', id: t.id };
    }
    return null;
  }

  function puntosForma(tipo, a, b) {
    const paso = pasoDibujo();
    if (tipo === 'linea') return Grilla.muestrearLinea(a, b, paso);
    if (tipo === 'rectangulo') return Grilla.muestrearRectangulo(a[0], a[1], b[0], b[1], paso);
    if (tipo === 'elipse') return Grilla.muestrearElipse(a[0], a[1], b[0], b[1], paso);
    return [a];
  }

  function borrarConGoma(mm) {
    const p = App.pagina();
    const r = radioGoma();
    let quitados = 0;
    for (const t of p.objetos.filter(o=>o.tipo==='puntos'&&!o.bloqueado)) {
      const antes = t.puntos.length;
      t.puntos = t.puntos.filter(q => Math.hypot(q[0] - mm[0], q[1] - mm[1]) > r);
      quitados += antes - t.puntos.length;
    }
    for(const o of p.objetos.filter(q=>['linea','polilinea','poligono','rectangulo','elipse'].includes(q.tipo)&&!q.bloqueado)){
      const cerca=Objetos.objetoAPuntos(o,App.medidas()).some(q=>Math.hypot(q[0]-mm[0],q[1]-mm[1])<=r);
      if(cerca){o.borrados=o.borrados||[];o.borrados.push([mm[0],mm[1],r]);quitados++;}
    }
    p.objetos = p.objetos.filter(t => t.tipo!=='puntos'||t.puntos.length > 0);
    return quitados;
  }
  function fuenteLazo(){const p=App.pagina(),o=(p.objetos||[]).find(q=>q.tipo==='referencia'&&!q.oculto),img=o?referencias.get(o.src):imagenFondo();if(!img||!img.naturalWidth)return null;return {img,o,x:o?.x||0,y:o?.y||0,w:o?.ancho||p.ancho,h:o?.alto||p.alto,clave:o?.src||`${App.pdf.id}:${p.pdfPagina}`};}
  function prepararLazo(){const f=fuenteLazo();if(!f)return null;if(claveLazo!==f.clave){const c=document.createElement('canvas'),s=Math.min(1,700/Math.max(f.img.naturalWidth,f.img.naturalHeight));c.width=Math.max(1,Math.round(f.img.naturalWidth*s));c.height=Math.max(1,Math.round(f.img.naturalHeight*s));const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(f.img,0,0,c.width,c.height);mapaLazo=window.Lazo.costos(g.getImageData(0,0,c.width,c.height).data,c.width,c.height);claveLazo=f.clave;}return f;}
  function tramoLazo(a,b){const f=prepararLazo();if(!f||!document.getElementById('lazo-iman').checked)return [a,b];const px=q=>[(q[0]-f.x)/f.w*mapaLazo.W,(q[1]-f.y)/f.h*mapaLazo.H],mm=q=>[f.x+q[0]/mapaLazo.W*f.w,f.y+q[1]/mapaLazo.H*f.h];const radio=Number(document.getElementById('lazo-radio').value)||8,inten=Number(document.getElementById('lazo-intensidad').value)/5;return window.Lazo.camino(mapaLazo,px(a),px(b),Math.ceil(radio*mapaLazo.W/f.w),inten).map(mm);}
  /** Puntos del trazo: primer anclaje y, después, cada tramo sin repetir su inicio. */
  function puntosLazo(){if(!lazo||!lazo.anclas.length)return [];return [lazo.anclas[0]].concat(...lazo.tramos.map(s=>s.slice(1)));}
  function iniciarLazo(mm){lazo={anclas:[mm],tramos:[],quitadas:[],preview:[]};App.anunciar('Lazo iniciado. Cada clic fija un punto; arrastrá un punto para corregirlo; Ctrl+Z o Retroceso borra el último; Enter o doble clic termina la línea sin cerrarla; clic derecho abre más opciones; Escape cancela.');}
  function agregarAncla(mm){const ant=lazo.anclas.at(-1);lazo.tramos.push(tramoLazo(ant,mm));lazo.anclas.push(mm);lazo.quitadas=[];cursorLazoTeclado=false;App.anunciar(`Punto ${lazo.anclas.length} fijado.`);}
  /** Saca el último punto del lazo (Ctrl+Z / Retroceso). Devuelve false si no había lazo. */
  function deshacerLazo(){if(!lazo)return false;if(lazo.anclas.length<=1){lazo=null;App.anunciar('Lazo cancelado.');dibujar();return true;}lazo.quitadas.push({ancla:lazo.anclas.pop(),tramo:lazo.tramos.pop()});lazo.preview=[];App.anunciar(`Punto borrado. Quedan ${lazo.anclas.length}.`);dibujar();return true;}
  /** Vuelve a poner el último punto quitado (Ctrl+Y). */
  function rehacerLazo(){if(!lazo||!lazo.quitadas.length)return !!lazo;const q=lazo.quitadas.pop();lazo.anclas.push(q.ancla);lazo.tramos.push(q.tramo);App.anunciar(`Punto ${lazo.anclas.length} repuesto.`);dibujar();return true;}
  /** Mueve un anclaje y recalcula los dos tramos que lo tocan. */
  function moverAncla(i,mm){lazo.anclas[i]=mm;if(i>0)lazo.tramos[i-1]=tramoLazo(lazo.anclas[i-1],mm);if(i<lazo.anclas.length-1)lazo.tramos[i]=tramoLazo(mm,lazo.anclas[i+1]);}
  function anclaCercana(mm){if(!lazo)return -1;const tol=Math.max(2,8/escala());let mejor=-1,dmin=Infinity;lazo.anclas.forEach((q,i)=>{const d=Math.hypot(q[0]-mm[0],q[1]-mm[1]);if(d<tol&&d<dmin){dmin=d;mejor=i;}});return mejor;}
  function cancelarLazo(){if(!lazo)return;lazo=null;cursorLazoTeclado=false;App.anunciar('Lazo cancelado.');dibujar();}
  /** Menú del lazo (clic derecho o tecla de menú): terminar la línea abierta, cerrar la forma, deshacer o cancelar. */
  function menuLazo(x,y,desde){if(!lazo)return false;const n=lazo.anclas.length;if(n<2){App.anunciar('Fijá al menos 2 puntos para terminar la línea.');if(App.MenuContextual)App.MenuContextual.abrirLista(x,y,desde||lienzo,[{texto:'Cancelar lazo',alClic:cancelarLazo}],'Acciones del lazo');return true;}
    const acciones=[{texto:'Terminar línea aquí',alClic:()=>terminarLazo(false)}];if(n>=3)acciones.push({texto:'Cerrar forma',alClic:()=>terminarLazo(true)});acciones.push({texto:'Deshacer último punto',alClic:()=>deshacerLazo()},{texto:'Cancelar lazo',alClic:cancelarLazo});
    if(App.MenuContextual)App.MenuContextual.abrirLista(x,y,desde||lienzo,acciones,'Acciones del lazo');return true;}
  function terminarLazo(cerrar=false){if(!lazo)return;if(cerrar&&lazo.anclas.length>=3){lazo.tramos.push(tramoLazo(lazo.anclas.at(-1),lazo.anclas[0]));}const puntos=puntosLazo();const minimo=cerrar?3:2;if(puntos.length>=minimo){const tipo=cerrar?'poligono':'polilinea',tol=Number(document.getElementById('lazo-simplificar').value)||0,v=window.Lazo.simplificar(puntos,tol);const sig=document.getElementById('lazo-significado').value;App.EditorObjetos.crear(tipo,{nombre:sig[0].toUpperCase()+sig.slice(1),vertices:v,cerrado:cerrar});App.anunciar(`${sig}: ${v.length} vértices. ${cerrar?'Forma cerrada.':'Trazo terminado.'}`);}lazo=null;dibujar();}
  function lineaCercana(mm){const tol=Math.max(2,7/escala());let mejor=null;for(const o of App.pagina().objetos||[]){if(o.bloqueado||o.oculto||!['linea','polilinea','poligono'].includes(o.tipo))continue;const v=Objetos.geometria(o);for(let i=0;i<v.length-(o.tipo==='poligono'?0:1);i++){const d=Objetos.distanciaSegmento(mm[0],mm[1],v[i],v[(i+1)%v.length]);if(d<tol&&(!mejor||d<mejor.d))mejor={o,i,d};}}return mejor;}
  function verticeCercano(mm){const o=App.ui.sel?.tipo==='objeto'&&App.EditorObjetos.buscar(App.ui.sel.id);if(!o||o.bloqueado||!['linea','polilinea','poligono'].includes(o.tipo))return null;const v=Objetos.geometria(o),i=v.findIndex(p=>Math.hypot(mm[0]-p[0],mm[1]-p[1])<Math.max(2,8/escala()));return i<0?null:{o,i,p:v[i]};}

  lienzo.addEventListener('pointerdown', ev => {
    if (ev.button !== 0) return;
    lienzo.focus();
    const mm = posicion(ev);
    const h = App.ui.herramienta;
    lienzo.setPointerCapture(ev.pointerId);
    medicion = null; anclaMedir = null; medirConTeclado = false;
    if (h === 'medir') {
      arrastre = { tipo: 'medir', inicio: mm, ultimo: mm };
      ponerMedicion(Medir.describir('linea', { a: mm, b: mm }), mm, mm, mm);
      dibujar(); return;
    }
    if(h==='lazo'){if(!lazo){iniciarLazo(mm);dibujar();return;}const i=anclaCercana(mm);if(i>=0){arrastre={tipo:'ancla',i,inicio:mm,movido:false};return;}agregarAncla(mm);lazo.preview=[];dibujar();return;}
    if(h==='editar-vertices'){const v=verticeCercano(mm);if(v){verticeElegido=v;arrastre={tipo:'vertice',id:v.o.id,i:v.i,registrado:false};dibujar();}else{const hit=lineaCercana(mm);if(hit)App.EditorObjetos.seleccionar(hit.o.id,false);}return;}
    if(h==='borrar-linea'||h==='tijera'){const hit=lineaCercana(mm);if(!hit)return;App.registrar(h==='borrar-linea'?'Borrar línea':'Cortar línea con la tijera');if(h==='borrar-linea'){if(ev.altKey){const partes=Objetos.borrarTramo(hit.o,hit.i);App.pagina().objetos=App.pagina().objetos.filter(o=>o.id!==hit.o.id);for(const parte of partes){parte.id=App.nuevoId('o');parte.grupo=null;App.pagina().objetos.push(parte);}App.anunciar('Tramo borrado.');}else{App.pagina().objetos=App.pagina().objetos.filter(o=>o.id!==hit.o.id);App.anunciar('Línea borrada.');}App.EditorObjetos.seleccionar(null,false);}else{try{const partes=Objetos.cortarLinea(hit.o,hit.i,mm);partes[0].id=hit.o.id;partes[1].id=App.nuevoId('o');partes[0].grupo=partes[1].grupo=null;App.EditorObjetos.reemplazar(hit.o.id,partes[0]);App.pagina().objetos.push(partes[1]);App.anunciar('Línea cortada en dos.');}catch(e){App.descartarRegistro();App.anunciar(e.message);return;}}App.cambio('objetos');return;}
    if (h === 'seleccionar') {
      const manija=tocarManija(mm);
      if(manija){
        const ids=(App.ui.seleccion||[]).filter(id=>!App.EditorObjetos.buscar(id)?.bloqueado);
        if(ids.length){const b=cajaSeleccion();arrastre={tipo:manija==='rotar'?'rotar':'escalar',manija,ids,base:b,
          originales:ids.map(id=>JSON.parse(JSON.stringify(App.EditorObjetos.buscar(id)))),inicio:mm,registrado:false};return;}
      }
      const t = tocar(mm);
      if(t&&t.tipo==='objeto') App.EditorObjetos.seleccionar(t.id,ev.shiftKey);
      else if(t){const c=t.tipo==='cuadro'&&App.pagina().cuadros.find(q=>q.id===t.id),o=c&&c.grupo&&(App.pagina().objetos||[]).find(q=>q.grupo===c.grupo);
        if(o)App.EditorObjetos.seleccionar(o.id,ev.shiftKey);else App.seleccionar(t.tipo,t.id);}
      else if(!ev.shiftKey) App.EditorObjetos.seleccionar(null,false);
      if (t) {
        const o=t.tipo==='objeto'&&App.EditorObjetos.buscar(t.id);
        if((o&&o.bloqueado)||(t.tipo==='cuadro'&&App.buscarSel()?.bloqueado)){App.anunciar('Elemento bloqueado: para moverlo o cambiarle el tamaño, usá «Bloquear o desbloquear» en el panel de elementos.');return;}
        arrastre = { tipo: 'mover', inicio: mm, ultimo: mm, registrado: false };
      } else arrastre={tipo:'marco',inicio:mm,ultimo:mm};
      return;
    }
    if (h === 'punto') {
      App.EditorObjetos.crear('punto',{x:mm[0],y:mm[1]});
      return;
    }
    if(h==='poligono'&&!esLibre()) {
      // Polígono por forma: se arrastra y se ve la forma completa (como en Word); al soltar queda elegida.
      if(verticesPendientes)cancelarPendiente();
      arrastre={tipo:'poliforma',forma:formaElegida(),lados:ladosForma(),inicio:mm,fin:mm,vertices:null};vistaPrevia=[mm];dibujar();return;
    }
    if(h==='polilinea'||h==='poligono') {
      if(verticesPendientes&&verticesPendientes.pagina!==App.ui.pagina)cancelarPendiente();
      if(!verticesPendientes){verticesPendientes={tipo:h,puntos:[],pagina:App.ui.pagina};App.anunciar(h==='poligono'?'Polígono iniciado. Cada clic agrega un vértice. Para cerrarlo: clic en el primer punto, doble clic o Enter. Escape cancela.':'Polilínea iniciada. Cada clic agrega un vértice. Para terminar: doble clic, Enter o clic derecho y Terminar. Escape cancela.');}
      else verticesPendientes.tipo=h;
      // Clic sobre el primer punto de un polígono con 3 vértices o más: cierra la forma.
      if(h==='poligono'&&verticesPendientes.puntos.length>=3){const p0=verticesPendientes.puntos[0];if(Math.hypot(p0[0]-mm[0],p0[1]-mm[1])<=Math.max(2,8/escala())){terminarVertices();return;}}
      const ult=verticesPendientes.puntos.at(-1),q=ult?ajustarTramo(ult,mm,ev):mm;
      if(!ult||Math.hypot(ult[0]-q[0],ult[1]-q[1])>0.5)verticesPendientes.puntos.push(q);
      vistaTrazo(null);dibujar();return;
    }
    if (h === 'goma') {
      App.registrar('Borrar con la goma');
      arrastre = { tipo: 'goma', ultimo: mm, quitados: borrarConGoma(mm) };
      App.cambio('dibujo');
      return;
    }
    if (h === 'mano') {
      arrastre = { tipo: 'mano', camino: [mm] };
      vistaPrevia = [mm];
      dibujar();
      return;
    }
    arrastre = { tipo: 'forma', forma: h, inicio: mm };
    vistaPrevia = puntosForma(h, mm, mm);
    dibujar();
  });

  lienzo.addEventListener('pointermove', ev => {
    const mm = posicion(ev);
    textoCursor = `x ${mm[0].toFixed(1)} mm · y ${mm[1].toFixed(1)} mm`;
    document.getElementById('cursor-mm').textContent = textoCursor;
    cursorLazo=mm;cursorLazoTeclado=false;
    if(lazo&&arrastre&&arrastre.tipo==='ancla'){if(Math.hypot(mm[0]-arrastre.inicio[0],mm[1]-arrastre.inicio[1])>0.8)arrastre.movido=true;if(arrastre.movido){const now=performance.now();if(!arrastre.ultima||now-arrastre.ultima>60){moverAncla(arrastre.i,mm);arrastre.ultima=now;dibujar();}}return;}
    if(lazo&&!arrastre&&App.ui.herramienta==='lazo'){const now=performance.now();if(!lazo.ultimaVista||now-lazo.ultimaVista>80){lazo.preview=tramoLazo(lazo.anclas.at(-1),mm).slice(1);lazo.ultimaVista=now;dibujar();}}
    if(!arrastre&&App.ui.herramienta==='seleccionar'){
      const h=tocarManija(mm);lienzo.style.cursor=h==='rotar'?'grab':h?({n:'ns-resize',s:'ns-resize',e:'ew-resize',w:'ew-resize',nw:'nwse-resize',se:'nwse-resize',ne:'nesw-resize',sw:'nesw-resize'}[h]):tocar(mm)?'move':'default';}
    if (!arrastre && verticesPendientes && verticesPendientes.pagina !== App.ui.pagina) cancelarPendiente();
    if (!arrastre && verticesPendientes && verticesPendientes.puntos.length && esHerrVertices()) {
      const u = verticesPendientes.puntos.at(-1);
      const q = ajustarTramo(u, mm, ev);
      ponerMedicion(Medir.describir('linea', { a: u, b: q }), q, u, q);
      vistaTrazo(q);
      dibujar();
    }
    if (!arrastre) return;
    if (arrastre.tipo === 'medir') {
      arrastre.ultimo = mm;
      ponerMedicion(Medir.describir('linea', { a: arrastre.inicio, b: mm }), mm, arrastre.inicio, mm);
      dibujar();
    } else if (arrastre.tipo === 'mover') {
      // Un clic con temblor no mueve nada ni agrega un paso al historial.
      if (!arrastre.registrado && Math.hypot(mm[0] - arrastre.inicio[0], mm[1] - arrastre.inicio[1]) * escala() < 4) return;
      // Las formas se mueven de a pasos de grilla: así cada punto conserva su celda y los puntos borrados
      // con la goma siguen borrados. Los cuadros braille solos se mueven libres.
      let dx = mm[0] - arrastre.ultimo[0], dy = mm[1] - arrastre.ultimo[1];
      if (App.ui.sel && App.ui.sel.tipo === 'objeto') {
        const [px, py] = Objetos.pasos(App.medidas()), r3 = v => Math.round(v * 1000) / 1000;
        const tx = r3(Math.round((mm[0] - arrastre.inicio[0]) / px) * px), ty = r3(Math.round((mm[1] - arrastre.inicio[1]) / py) * py);
        const hecho = arrastre.hecho || [0, 0];
        dx = r3(tx - hecho[0]); dy = r3(ty - hecho[1]);
        if (!dx && !dy) return;
        arrastre.hecho = [tx, ty];
      }
      if (!dx && !dy) return;
      if (!arrastre.registrado) { App.registrar('Mover'); arrastre.registrado = true; }
      ponerMedicion(Medir.describir('mover', { dx: mm[0] - arrastre.inicio[0], dy: mm[1] - arrastre.inicio[1] }), mm);
      mover(dx, dy, true);
      arrastre.ultimo = mm;
    } else if(arrastre.tipo==='vertice'){const o=App.EditorObjetos.buscar(arrastre.id);if(!arrastre.registrado){App.registrar('Mover vértice');arrastre.registrado=true;}App.EditorObjetos.reemplazar(o.id,Objetos.editarVertice(o,arrastre.i,mm));verticeElegido={o,i:arrastre.i,p:mm};App.cambio('arrastre');
    } else if(arrastre.tipo==='marco') { arrastre.ultimo=mm;dibujar();
    } else if(arrastre.tipo==='escalar') {
      if(!arrastre.registrado){App.registrar('Cambiar tamaño');arrastre.registrado=true;}
      const a=arrastre,b=a.base,h=a.manija,cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2;
      const ox=h.includes('w')?b.x1:h.includes('e')?b.x0:cx,oy=h.includes('n')?b.y1:h.includes('s')?b.y0:cy;
      let sx=h==='n'||h==='s'?1:(mm[0]-ox)/((h.includes('w')?b.x0:h.includes('e')?b.x1:cx)-ox||1);
      let sy=h==='e'||h==='w'?1:(mm[1]-oy)/((h.includes('n')?b.y0:h.includes('s')?b.y1:cy)-oy||1);
      sx=Math.max(.01,sx);sy=Math.max(.01,sy);
      const proporcional=ev.shiftKey||(!ev.altKey&&a.originales.length===1&&a.originales[0].tipo==='imagen'&&h.length===2);
      if(proporcional){const s=Math.abs(sx-1)>Math.abs(sy-1)?sx:sy;sx=s;sy=s;}
      ponerMedicion(Medir.describir('caja',{ancho:(b.x1-b.x0)*sx,alto:(b.y1-b.y0)*sy}),mm);
      a.originales.forEach(o=>App.EditorObjetos.reemplazar(o.id,Objetos.escalar(o,sx,sy,[ox,oy])));App.cambio('arrastre');
    } else if(arrastre.tipo==='rotar') {
      if(!arrastre.registrado){App.registrar('Girar');arrastre.registrado=true;}
      const a=arrastre,b=a.base,c=[(b.x0+b.x1)/2,(b.y0+b.y1)/2];
      let ang=(Math.atan2(mm[1]-c[1],mm[0]-c[0])-Math.atan2(a.inicio[1]-c[1],a.inicio[0]-c[0]))*180/Math.PI;
      if(ev.shiftKey)ang=Math.round(ang/15)*15;
      const rad=ang*Math.PI/180;
      ponerMedicion(Medir.describir('rotar',{grados:ang}),mm);
      a.originales.forEach(o=>App.EditorObjetos.reemplazar(o.id,Objetos.rotar(o,ang,c)));App.cambio('arrastre');
    } else if (arrastre.tipo === 'goma') {
      arrastre.ultimo = mm;
      arrastre.quitados += borrarConGoma(mm);
      App.cambio('dibujo');
    } else if (arrastre.tipo === 'mano') {
      const u = arrastre.camino[arrastre.camino.length - 1];
      if (Math.hypot(u[0] - mm[0], u[1] - mm[1]) >= 0.3) arrastre.camino.push(mm);
      vistaPrevia = Grilla.muestrearTrayecto(arrastre.camino, pasoDibujo(), false);
      dibujar();
    } else if (arrastre.tipo === 'poliforma') {
      const ini = arrastre.inicio, b = ev.shiftKey ? Objetos.cajaCuadrada(ini, mm) : mm;
      arrastre.fin = b; arrastre.vertices = Objetos.verticesForma(arrastre.forma, ini, b, arrastre.lados);
      vistaPrevia = puntosPrevios('poligono', arrastre.vertices);
      ponerMedicion(Medir.describir('caja', { ancho: b[0] - ini[0], alto: b[1] - ini[1] }), mm);
      dibujar();
    } else if (arrastre.tipo === 'forma') {
      const ini = arrastre.inicio;
      const r = arrastre.forma === 'linea'
        ? { fin: ajustarTramo(ini, mm, ev), ajustado: false }
        : Objetos.cajaForma(arrastre.forma, ini, mm, ev.shiftKey);
      const fin = r.fin;
      arrastre.fin = fin; arrastre.ajustado = r.ajustado;
      vistaPrevia = puntosForma(arrastre.forma, ini, fin);
      ponerMedicion(arrastre.forma === 'linea' ? Medir.describir('linea', { a: ini, b: fin }) : Medir.describir('caja', { ancho: fin[0] - ini[0], alto: fin[1] - ini[1] }),
        fin, arrastre.forma === 'linea' ? ini : null, arrastre.forma === 'linea' ? fin : null);
      dibujar();
    }
  });

  function terminar(ev) {
    if (!arrastre) return;
    const a = arrastre;
    arrastre = null;
    const mm = ev ? posicion(ev) : null;
    const medidaFinal = medicion && medicion.accesible;
    if (a.tipo === 'medir') {
      const b = mm || a.ultimo;
      ponerMedicion(Medir.describir('linea', { a: a.inicio, b }), b, a.inicio, b);
      App.anunciar('Medida: ' + medicion.accesible);
      dibujar();
      return;
    }
    medicion = null;
    if (a.tipo === 'ancla') {
      // Soltar un anclaje del lazo: si se arrastró, queda en su lugar nuevo; si fue un clic
      // sobre el PRIMER punto y hay al menos 3, se cierra la forma.
      if (!lazo) return;
      if (a.movido) { if (mm) moverAncla(a.i, mm); App.anunciar(`Punto ${a.i + 1} movido.`); dibujar(); return; }
      if (a.i === 0 && lazo.anclas.length >= 3) { terminarLazo(true); return; }
      return;
    }
    if (a.tipo === 'poliforma') {
      vistaPrevia = null;
      const b = a.fin || a.inicio;
      if (!a.vertices || Math.abs(b[0] - a.inicio[0]) < 1 || Math.abs(b[1] - a.inicio[1]) < 1) { dibujar(); App.anunciar('Arrastrá en diagonal para dibujar la forma completa.'); return; }
      const nombre = NOMBRES_FORMA[a.lados] ? `${NOMBRES_FORMA[a.lados]} regular` : `Polígono regular de ${a.lados} lados`;
      App.EditorObjetos.crear('poligono', { nombre, vertices: a.vertices, cerrado: true });
      if (App.elegirHerramienta) App.elegirHerramienta('seleccionar');
      App.anunciar(`${nombre} creado y elegido: arrastrá las manijas para cambiar el tamaño o girarlo. ${medidaFinal || ''}`);
      dibujar();
      return;
    }
    if (a.tipo === 'forma') {
      vistaPrevia = null;
      const b = a.fin || mm || a.inicio;
      // Sin arrastre no hay forma: evita objetos de 0 mm y pasos de historial inútiles.
      if (Math.hypot(b[0] - a.inicio[0], b[1] - a.inicio[1]) < 0.5) { dibujar(); App.anunciar('Arrastrá para dibujar la forma.'); return; }
      const datos=a.forma==='linea'?{vertices:[a.inicio,b]}:
        {x:Math.min(a.inicio[0],b[0]),y:Math.min(a.inicio[1],b[1]),ancho:Math.abs(b[0]-a.inicio[0]),alto:Math.abs(b[1]-a.inicio[1])};
      const nuevo = App.EditorObjetos.crear(a.forma,datos);
      if (a.ajustado && nuevo) App.anunciar(`Círculo ajustado a ${datos.ancho.toFixed(1)} × ${datos.alto.toFixed(1)} mm.`);
      else if (medidaFinal && nuevo) App.anunciar(`${nuevo.nombre} creado. ${medidaFinal}`);
    } else if (a.tipo === 'mano') {
      const pts = Grilla.muestrearTrayecto(a.camino, pasoDibujo(), false);
      vistaPrevia = null;
      if (a.camino.length < 2) { dibujar(); App.anunciar('Arrastrá el mouse para dibujar a mano alzada.'); return; }
      App.registrar('Mano alzada');
      App.Dibujo.agregarTrazo('mano', pts, 'Mano alzada');
    } else if (a.tipo === 'goma') {
      if (!a.quitados) App.descartarRegistro();   // no borró nada: no ensucia el historial
      App.anunciar(`Goma: se borraron ${a.quitados} puntos.`);
      App.cambio('dibujo');
    } else if (a.tipo === 'mover' && a.registrado) {
      const el = App.buscarSel();
      if (el && App.ui.sel.tipo === 'cuadro') App.anunciar(`Cuadro en x ${el.x.toFixed(1)}, y ${el.y.toFixed(1)} mm. ${medidaFinal || ''}`);
      else if (medidaFinal) App.anunciar(medidaFinal);
      App.cambio('mover');
    } else if(a.tipo==='marco') {
      const b=a.ultimo||a.inicio,x0=Math.min(a.inicio[0],b[0]),x1=Math.max(a.inicio[0],b[0]),y0=Math.min(a.inicio[1],b[1]),y1=Math.max(a.inicio[1],b[1]);
      const ids=App.pagina().objetos.filter(o=>{const r=Objetos.caja(o);return r.x0>=x0&&r.x1<=x1&&r.y0>=y0&&r.y1<=y1;}).map(o=>o.id);
      const calc=App.calculo(),cs=App.pagina().cuadros.filter(c=>{const cc=calc.cuadros.get(c.id);if(!cc)return false;const r=Grilla.rectCuadro(c,cc);return r.x0>=x0&&r.x1<=x1&&r.y0>=y0&&r.y1<=y1;}).map(c=>c.id);
      App.ui.seleccion=ids;App.ui.sel=ids.length?{tipo:'objeto',id:ids.at(-1)}:(cs.length?{tipo:'cuadro',id:cs[0]}:null);
      App.ui.cuadrosSel=[...new Set(cs.concat(App.EditorObjetos.cuadrosDeGrupos(ids)))];App.cambio('seleccion');
      if(ids.length||cs.length)App.anunciar(`${ids.length} elemento(s) y ${App.ui.cuadrosSel.length} cuadro(s) braille elegidos.`);
    } else if(a.tipo==='vertice'&&a.registrado){App.cambio('objetos');App.anunciar('Vértice movido.');
    } else if((a.tipo==='escalar'||a.tipo==='rotar')&&a.registrado){App.cambio('objetos');App.anunciar('Forma transformada. '+(medidaFinal||''));
    }
  }
  lienzo.addEventListener('pointerup', terminar);
  lienzo.addEventListener('pointercancel', () => { arrastre = null; vistaPrevia = null; medicion = null; dibujar(); });

  /** Mueve el elemento elegido. `silencioso` evita anunciar en cada paso del arrastre. */
  function mover(dx, dy, silencioso) {
    const el = App.buscarSel();
    if (!el) return;
    const r = v => Math.round(v * 1000) / 1000;
    if (App.ui.sel.tipo === 'cuadro') {
      if(el.bloqueado)return;
      el.x = r(el.x + dx);
      el.y = r(el.y + dy);
      el.alineacion = 'libre';
    } else if(App.ui.sel.tipo==='objeto') {
      for(const id of App.ui.seleccion||[el.id]) {const o=App.EditorObjetos.buscar(id);if(o&&!o.bloqueado)App.EditorObjetos.reemplazar(id,Objetos.mover(o,dx,dy));}
    } else {
      el.puntos = el.puntos.map(q => [r(q[0] + dx), r(q[1] + dy)]);
    }
    // Los cuadros braille que acompañan a la selección (números de una plantilla, recuadro) se mueven con ella.
    for (const id of App.ui.cuadrosSel || []) {
      if (App.ui.sel.tipo === 'cuadro' && id === el.id) continue;
      const c = App.pagina().cuadros.find(q => q.id === id);
      if (c && !c.bloqueado) { c.x = r(c.x + dx); c.y = r(c.y + dy); c.alineacion = 'libre'; }
    }
    App.cambio(silencioso ? 'arrastre' : 'mover');
  }

  function elementosOrdenados() {
    const p = App.pagina();
    return p.cuadros.map(c => ({ tipo: 'cuadro', id: c.id })).concat((p.objetos||[]).map(t => ({ tipo: 'objeto', id: t.id })));
  }

  function describirSel() {
    const el = App.buscarSel();
    if (!el) return 'Nada elegido.';
    if (App.ui.sel.tipo === 'cuadro') {
      return `Cuadro «${el.texto.replace(/\n/g, ' / ')}», x ${el.x.toFixed(1)}, y ${el.y.toFixed(1)} mm.`;
    }
    return `Objeto «${el.nombre}», tipo ${el.tipo}.`;
  }

  /* Edición de vértices con teclado (herramienta «Editar vértices»): Tab / Mayúscula+Tab eligen vértice,
     flechas lo mueven (un paso de grilla; Mayúscula = 5 pasos), Insertar o «+» agrega uno después, Supr lo borra.
     Devuelve true si la tecla se usó. */
  function objetoDeVertices(){
    const o=App.ui.sel?.tipo==='objeto'&&App.EditorObjetos.buscar(App.ui.sel.id);
    return o&&!o.bloqueado&&['linea','polilinea','poligono'].includes(o.tipo)&&Array.isArray(o.vertices)?o:null;
  }
  function anunciarVertice(o,i,prefijo){
    const p=o.vertices[i];
    App.anunciar(`${prefijo?prefijo+' ':''}Vértice ${i+1} de ${o.vertices.length}, x ${p[0].toFixed(1)}, y ${p[1].toFixed(1)} mm.`);
  }
  function elegirVertice(o,i){verticeElegido={o,i,p:o.vertices[i]};dibujar();anunciarVertice(o,i);}
  function teclasVertices(ev,flechas){
    if(ev.ctrlKey||ev.metaKey||ev.altKey)return false;
    const o=objetoDeVertices();
    if(!o){
      return false;
    }
    if(verticeElegido&&(verticeElegido.o.id!==o.id||verticeElegido.i>=o.vertices.length))verticeElegido=null;
    const n=o.vertices.length;
    if(ev.key==='Tab'){
      let i=verticeElegido?verticeElegido.i+(ev.shiftKey?-1:1):(ev.shiftKey?n-1:0);
      if(i<0||i>=n){verticeElegido=null;dibujar();return false;} // fuera de los extremos: el Tab sale del lienzo
      elegirVertice(o,i);ev.preventDefault();return true;
    }
    if(!verticeElegido)return false;
    const i=verticeElegido.i,r=v=>Math.round(v*1000)/1000;
    if(flechas[ev.key]){
      const k=ev.shiftKey?5:1,m=Objetos.pasos(App.medidas()),p=o.vertices[i];
      App.registrar('Mover vértice con las flechas');
      const nuevo=Objetos.editarVertice(o,i,[r(p[0]+flechas[ev.key][0]*k*m[0]),r(p[1]+flechas[ev.key][1]*k*m[1])]);
      App.EditorObjetos.reemplazar(o.id,nuevo);
      verticeElegido={o:nuevo,i,p:nuevo.vertices[i]};
      App.cambio('objetos');anunciarVertice(nuevo,i);ev.preventDefault();return true;
    }
    if(ev.key==='Insert'||ev.key==='+'){
      const v=o.vertices,cierra=o.tipo==='poligono';
      let q;
      if(i<n-1||cierra){const a=v[i],b=v[(i+1)%n];q=[(a[0]+b[0])/2,(a[1]+b[1])/2];}
      else{const a=v[n-2],b=v[i],m=Objetos.pasos(App.medidas());q=[b[0]+Math.sign(b[0]-a[0])*m[0],b[1]+Math.sign(b[1]-a[1])*m[1]];}
      App.registrar('Agregar vértice');
      const nuevo=Objetos.agregarVertice(o,i,[r(q[0]),r(q[1])]);
      App.EditorObjetos.reemplazar(o.id,nuevo);
      verticeElegido={o:nuevo,i:i+1,p:nuevo.vertices[i+1]};
      App.cambio('objetos');anunciarVertice(nuevo,i+1,'Vértice agregado.');ev.preventDefault();return true;
    }
    if(ev.key==='Delete'){
      try{
        App.registrar('Borrar vértice');
        const nuevo=Objetos.quitarVertice(o,i);
        App.EditorObjetos.reemplazar(o.id,nuevo);
        const j=Math.min(i,nuevo.vertices.length-1);
        verticeElegido={o:nuevo,i:j,p:nuevo.vertices[j]};
        App.cambio('objetos');anunciarVertice(nuevo,j,'Vértice borrado.');
      }catch(e){App.descartarRegistro();App.anunciar(e.message);}
      ev.preventDefault();return true;
    }
    return false;
  }

  lienzo.addEventListener('keydown', ev => {
    const flechas = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (App.ui.herramienta === 'medir') {
      const paso = Objetos.pasos(App.medidas());
      if (flechas[ev.key]) {
        const k = ev.shiftKey ? 5 : 1;
        medirConTeclado = true;
        cursorMedir = [cursorMedir[0] + flechas[ev.key][0] * k * paso[0], cursorMedir[1] + flechas[ev.key][1] * k * paso[1]];
        textoCursor = `x ${cursorMedir[0].toFixed(1)} mm · y ${cursorMedir[1].toFixed(1)} mm`;
        document.getElementById('cursor-mm').textContent = textoCursor;
        if (anclaMedir) {
          ponerMedicion(Medir.describir('linea', { a: anclaMedir, b: cursorMedir }), cursorMedir, anclaMedir, cursorMedir);
          App.anunciar(medicion.accesible);
        } else App.anunciar(`Cursor de medición en x ${cursorMedir[0].toFixed(1)}, y ${cursorMedir[1].toFixed(1)} mm. Enter fija el primer punto.`);
        ev.preventDefault(); dibujar(); return;
      }
      if (ev.key === 'Enter') {
        medirConTeclado = true;
        if (!anclaMedir) { anclaMedir = cursorMedir.slice(); medicion = null; App.anunciar('Primer punto fijado. Mové con las flechas y Enter para fijar el segundo.'); }
        else { ponerMedicion(Medir.describir('linea', { a: anclaMedir, b: cursorMedir }), cursorMedir, anclaMedir, cursorMedir); App.anunciar('Medida: ' + medicion.accesible); anclaMedir = null; }
        ev.preventDefault(); dibujar(); return;
      }
      if (ev.key === 'Escape') { limpiarMedicion(); medirConTeclado = false; App.anunciar('Medición cancelada.'); ev.preventDefault(); dibujar(); return; }
    }
    if(App.ui.herramienta==='lazo'){if(flechas[ev.key]){cursorLazo=[cursorLazo[0]+flechas[ev.key][0],cursorLazo[1]+flechas[ev.key][1]];cursorLazoTeclado=true;App.anunciar(`Cursor x ${cursorLazo[0].toFixed(1)}, y ${cursorLazo[1].toFixed(1)} mm.`);ev.preventDefault();return;}if(ev.key==='Enter'){if(!lazo){iniciarLazo(cursorLazo);}else if(cursorLazoTeclado&&Math.hypot(cursorLazo[0]-lazo.anclas.at(-1)[0],cursorLazo[1]-lazo.anclas.at(-1)[1])>=.5){agregarAncla(cursorLazo);}else if(lazo.anclas.length>=2){terminarLazo(false);}else{App.anunciar('Fijá al menos 2 puntos para terminar la línea.');}ev.preventDefault();dibujar();return;}if(ev.key==='Backspace'&&lazo){deshacerLazo();ev.preventDefault();return;}if(ev.key==='Escape'&&lazo){cancelarLazo();ev.preventDefault();return;}}
    // Escape sin nada en curso: volver a «Elegir y mover» (para poder mover cuadros y formas).
    if(teclaTrazo(ev))return;
    if(ev.key==='Escape'&&!lazo&&App.ui.herramienta!=='seleccionar'&&App.elegirHerramienta){App.elegirHerramienta('seleccionar');ev.preventDefault();return;}
    if(App.ui.herramienta==='editar-vertices'&&teclasVertices(ev,flechas))return;
    if (flechas[ev.key]) {
      if (!App.buscarSel()) { App.anunciar('Elegí un elemento con Av Pág o desde la lista.'); ev.preventDefault(); return; }
      if(ev.ctrlKey&&App.ui.sel.tipo==='objeto'){
        App.EditorObjetos.transformarSeleccion('escalar',flechas[ev.key][0]+flechas[ev.key][1]<0?.95:1.05);ev.preventDefault();return;}
      const paso = ev.shiftKey ? 5 : 1;
      const medidas=Objetos.pasos(App.medidas());
      App.registrar('Mover con las flechas');
      mover(flechas[ev.key][0] * paso * medidas[0], flechas[ev.key][1] * paso * medidas[1], false);
      App.anunciar(describirSel());
      ev.preventDefault();
    } else if(App.ui.sel?.tipo==='objeto'&&!ev.ctrlKey&&['+','-','r','R'].includes(ev.key)){
      if(ev.key.toLowerCase()==='r')App.EditorObjetos.transformarSeleccion('rotar',ev.shiftKey?-15:15);
      else App.EditorObjetos.transformarSeleccion('escalar',ev.key==='+'?1.05:.95);
      ev.preventDefault();
    } else if (ev.key === 'PageDown' || ev.key === 'PageUp') {
      const lista = elementosOrdenados();
      if (!lista.length) { App.anunciar('La página no tiene elementos.'); ev.preventDefault(); return; }
      const s = App.ui.sel;
      let i = s ? lista.findIndex(x => x.id === s.id) : -1;
      i = ev.key === 'PageDown' ? (i + 1) % lista.length : (i - 1 + lista.length) % lista.length;
      App.seleccionar(lista[i].tipo, lista[i].id);
      App.anunciar(describirSel());
      ev.preventDefault();
    } else if (ev.key === 'Delete' || ev.key === 'Backspace') {
      if (App.buscarSel()) {
        if(App.ui.sel.tipo==='objeto'||App.ui.sel.tipo==='cuadro')App.EditorObjetos.operar('borrar');else App.Cuadros.borrarSeleccion();
        ev.preventDefault();
      }
    } else if (ev.key === 'Escape') {
      verticesPendientes=null;vistaPrevia=null;medicion=null;App.seleccionar(null);
      App.anunciar('Nada elegido.');
    } else if(ev.ctrlKey&&ev.key.toLowerCase()==='d'){App.EditorObjetos.operar('duplicar');ev.preventDefault();
    } else if(ev.ctrlKey&&ev.key.toLowerCase()==='g'){App.EditorObjetos.operar(ev.shiftKey?'desagrupar':'agrupar');ev.preventDefault();
    } else if(ev.ctrlKey&&ev.key.toLowerCase()==='a'){App.ui.seleccion=App.pagina().objetos.map(o=>o.id);App.ui.sel=App.ui.seleccion.length?{tipo:'objeto',id:App.ui.seleccion.at(-1)}:null;App.cambio('seleccion');ev.preventDefault();
    }
  });
  /** Termina el trazo de polilínea/polígono. Con menos vértices de los necesarios no crea nada y avisa. */
  function terminarVertices(volver){if(!verticesPendientes)return false;const v=verticesPendientes;
    if(v.pagina!==App.ui.pagina){cancelarPendiente();return false;}
    const minimo=v.tipo==='poligono'?3:2;
    if(v.puntos.length<minimo){App.anunciar(`Faltan vértices: hacen falta al menos ${minimo} para ${v.tipo==='poligono'?'el polígono':'la polilínea'}. Seguí con clics o Escape cancela.`);return false;}
    verticesPendientes=null;vistaPrevia=null;medicion=null;cursorTrazo=null;
    App.EditorObjetos.crear(v.tipo,{vertices:v.puntos,cerrado:v.tipo==='poligono'});
    // Queda elegida, con manijas para cambiar el tamaño: se vuelve a «Elegir y mover».
    if(volver!==false&&App.elegirHerramienta)App.elegirHerramienta('seleccionar');
    dibujar();return true;}
  /** Antes de guardar: termina el trazo pendiente si ya tiene vértices suficientes; si no, lo descarta. */
  function resolverPendiente(){if(!verticesPendientes)return false;const v=verticesPendientes,minimo=v.tipo==='poligono'?3:2;
    if(v.pagina===App.ui.pagina&&v.puntos.length>=minimo)return terminarVertices(false);cancelarPendiente();return false;}
  function deshacerVertice(){if(!verticesPendientes)return;verticesPendientes.puntos.pop();
    if(!verticesPendientes.puntos.length){cancelarPendiente();App.anunciar('Trazo cancelado.');return;}
    vistaPrevia=verticesPendientes.puntos.slice();medicion=null;App.anunciar(`Vértice borrado. Quedan ${verticesPendientes.puntos.length}.`);dibujar();}
  /** Teclas del trazo pendiente: Enter lo termina, Escape lo cancela (y un segundo Escape vuelve a «Elegir y mover»).
      Sirve con el foco en el lienzo o fuera de él. Devuelve true si usó la tecla. */
  function teclaTrazo(ev){
    if(!verticesPendientes||ev.ctrlKey||ev.metaKey||ev.altKey)return false;
    if(ev.key==='Enter'){terminarVertices();ev.preventDefault();return true;}
    if(ev.key==='Escape'){cancelarPendiente();App.anunciar('Trazo cancelado. Escape otra vez vuelve a Elegir y mover.');ev.preventDefault();return true;}
    return false;}
  // Con el foco fuera del lienzo (por ejemplo en un botón de la cinta) Enter y Escape también valen.
  document.addEventListener('keydown',ev=>{if(ev.target===lienzo||!verticesPendientes||App.atajosBloqueados(ev))return;teclaTrazo(ev);});
  /** Menú del trazo pendiente (clic derecho o tecla de menú). */
  function menuTrazo(x,y,desde){if(!verticesPendientes)return false;const v=verticesPendientes,poli=v.tipo==='poligono';
    const acciones=[{texto:poli?'Terminar (cerrar polígono)':'Terminar polilínea',alClic:()=>{terminarVertices();}},{texto:'Deshacer último vértice',alClic:deshacerVertice},{texto:'Cancelar trazo',alClic:()=>{cancelarPendiente();App.anunciar('Trazo cancelado.');}}];
    if(App.MenuContextual)App.MenuContextual.abrirLista(x,y,desde||lienzo,acciones,'Acciones del trazo');return true;}
  // Clic derecho sobre un elemento: lo elige (si no estaba elegido) y abre el menú de acciones.
  lienzo.addEventListener('contextmenu', ev => {
    ev.preventDefault();
    if (lazo) { menuLazo(ev.clientX, ev.clientY, lienzo); return; }
    if (verticesPendientes) { menuTrazo(ev.clientX, ev.clientY, lienzo); return; }
    const mm = posicion(ev), t = tocar(mm);
    if (t && t.tipo === 'objeto' && !(App.ui.seleccion || []).includes(t.id)) App.EditorObjetos.seleccionar(t.id, false);
    else if (t && t.tipo !== 'objeto') App.seleccionar(t.tipo, t.id);
    if (!t && !(App.ui.seleccion || []).length) {
      if (App.Portapapeles && App.Portapapeles.hayContenido()) { App.MenuContextual.abrir(ev.clientX, ev.clientY, lienzo); return; }
      App.anunciar('No hay ningún elemento ahí.'); return;
    }
    if (App.MenuContextual) App.MenuContextual.abrir(ev.clientX, ev.clientY, lienzo);
  });
  lienzo.addEventListener('dblclick',ev=>{if(App.ui.herramienta==='lazo'){terminarLazo();return;}if(App.ui.herramienta==='editar-vertices'){const mm=posicion(ev),hit=lineaCercana(mm);if(hit){App.registrar('Agregar vértice');App.EditorObjetos.reemplazar(hit.o.id,Objetos.agregarVertice(hit.o,hit.i,mm));App.cambio('objetos');App.anunciar('Vértice agregado.');}return;}terminarVertices();});

  window.addEventListener('pointerup', () => { if (arrastre) terminar(null); });
  // Cambiar la forma del polígono a mitad de un trazo libre lo cancela.
  if (elId('forma-poligono')) elId('forma-poligono').addEventListener('change', () => { cancelarPendiente(); });

  function ajustarZoom() {
    const p = App.pagina();
    const ancho = contenedor.clientWidth - MARGEN - 30;
    const alto = contenedor.clientHeight - MARGEN - 30;
    const z = Math.min(ancho / (p.ancho * PX_POR_MM), alto > 100 ? alto / (p.alto * PX_POR_MM) : 99);
    App.ui.zoom = Math.max(0.3, Math.min(6, Math.round(z * 20) / 20));
    actualizarZoom();
  }
  function actualizarZoom() {
    document.getElementById('zoom-valor').textContent = Math.round(App.ui.zoom * 100) + ' %';
    dibujar();
  }

  App.Lienzo = { centroVisibleMm: () => {
    const p = App.pagina();
    const x = aMm(contenedor.scrollLeft + contenedor.clientWidth / 2 - lienzo.offsetLeft), y = aMm(contenedor.scrollTop + contenedor.clientHeight / 2 - lienzo.offsetTop);
    return [Math.max(0, Math.min(p.ancho, x)), Math.max(0, Math.min(p.alto, y))];
  }, limpiarMedicion: () => { limpiarMedicion(); medirConTeclado = false; dibujar(); }, cancelarPendiente, resolverPendiente, terminarTrazo: terminarVertices, hayTrazoPendiente: () => !!verticesPendientes, menuTrazo, lazoActivo: () => !!lazo, menuLazo, terminarLazo, cancelarLazo, deshacerLazo, rehacerLazo, dibujar, ajustarZoom, actualizarZoom, mover, describirSel, limpiarFondos: () => fondos.clear() };
  App.alCambiar(() => { if (verticesPendientes && verticesPendientes.pagina !== App.ui.pagina) { verticesPendientes = null; vistaPrevia = null; medicion = null; } dibujar(); });
  window.addEventListener('resize', () => dibujar());
})();
