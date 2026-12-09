/* Plantillas de matemática: generadores paramétricos de recta numérica, ejes cartesianos y fracciones.
   Parte pura (sin DOM): devuelve { objetos:[{tipo,datos}], rotulos:[{texto,x,y}], ancho, alto, avisos:[], errores:[] }
   en mm. Las coordenadas son absolutas (ya sumadas a x0, y0). Si `medidas.grilla` existe, todo se ajusta a la grilla.
   La parte de interfaz (diálogo, vista previa, inserción en la página) está en generadores_dialogo.js. */
(function (raiz) {
  'use strict';

  const MEDIDAS_DEFECTO = { entrePuntos: 2.05, entreCeldas: 6.0, entreRenglones: 10.0 };
  const SEPARACION_MINIMA = 6;   // mm entre líneas paralelas para que se distingan al tacto
  const MARCA = 6;               // largo de una marca (3 mm a cada lado del eje)
  const AIRE = 4;                // mm libres entre el dibujo y el braille (más que los 3 mm de «Separar el dibujo del braille»)
  const PUNTA = 3;               // largo de los tramos de una punta de flecha
  const MAX_PASOS = 100;

  const red = n => Math.round(n * 1000) / 1000;
  const coma = n => String(red(n)).replace('.', ',');
  const medidasDe = m => Object.assign({}, MEDIDAS_DEFECTO, m || {});
  const num = (v, def) => (v === undefined || v === null || v === '' || !Number.isFinite(Number(v))) ? def : Number(v);

  /** Celdas braille de un texto numérico: signo de número + (signo menos) + cifras/coma. */
  function celdasNumero(texto) {
    return 1 + String(texto).length;
  }
  /** Ancho en mm de un rótulo numérico en braille (la última celda mide solo la separación entre puntos). */
  function anchoRotulo(texto, m) {
    const n = /^[-\d,.]+$/.test(texto) ? celdasNumero(texto) : String(texto).length + 1;
    return red((n - 1) * m.entreCeldas + m.entrePuntos);
  }
  const altoRotulo = m => red(2 * m.entrePuntos);

  /** Cantidad de pasos enteros entre dos valores, o null si el paso no divide el rango. */
  function pasosEntre(desde, hasta, paso) {
    const n = (hasta - desde) / paso;
    return Math.abs(n - Math.round(n)) < 1e-6 ? Math.round(n) : null;
  }

  function resultado() { return { objetos: [], rotulos: [], ancho: 0, alto: 0, avisos: [], errores: [] }; }

  function linea(vertices, nombre, orden, estilo) {
    return { tipo: 'linea', datos: { vertices, cerrado: false, linea: estilo || 'continua', relleno: 'ninguno', nombre, orden } };
  }
  /** Punta de flecha: dos tramos cortos desde la punta (px,py) hacia atrás según `dir` ([dx,dy] unitario). */
  function punta(px, py, dir, nombre, orden) {
    const nx = -dir[1], ny = dir[0], largo = PUNTA, medio = PUNTA * 0.6;
    return { tipo: 'polilinea', datos: { vertices: [
      [px - dir[0] * largo + nx * medio, py - dir[1] * largo + ny * medio], [px, py],
      [px - dir[0] * largo - nx * medio, py - dir[1] * largo - ny * medio]], cerrado: false, linea: 'continua', relleno: 'ninguno', nombre, orden } };
  }

  /** Ajusta todo a la grilla de la impresora (si hay) y redondea a 0,001 mm. */
  function finalizar(r, m) {
    const g = m.grilla;
    const aj = (x, y) => g ? [red(Math.round(x / g.px) * g.px), red(Math.round(y / g.py) * g.py)] : [red(x), red(y)];
    for (const o of r.objetos) {
      const d = o.datos;
      if (d.vertices) d.vertices = d.vertices.map(q => aj(q[0], q[1]));
      if (o.tipo === 'rectangulo' || o.tipo === 'elipse') {
        const a = aj(d.x, d.y), b = aj(d.x + d.ancho, d.y + d.alto);
        d.x = a[0]; d.y = a[1]; d.ancho = red(b[0] - a[0]); d.alto = red(b[1] - a[1]);
      }
      if (o.tipo === 'punto') { const a = aj(d.x, d.y); d.x = a[0]; d.y = a[1]; }
    }
    for (const t of r.rotulos) { const a = aj(t.x, t.y); t.x = a[0]; t.y = a[1]; }
    r.ancho = red(r.ancho); r.alto = red(r.alto);
    return r;
  }

  function revisarEtiquetas(r, m, separacionEtiquetadas, anchoMax, etiquetasCada, eje) {
    const necesario = anchoMax + m.entreCeldas;
    if (separacionEtiquetadas < necesario) {
      const sug = Math.ceil(necesario / (separacionEtiquetadas / etiquetasCada));
      r.avisos.push(`Los números del eje ${eje} no entran: hay ${red(separacionEtiquetadas)} mm entre números y cada uno necesita ${red(necesario)} mm (con un espacio). Etiquetá cada ${sug} marcas o agrandá la plantilla.`);
    }
  }

  /* ---------- Recta numérica ---------- */
  function rectaNumerica(op) {
    const o = op || {}, m = medidasDe(o.medidas), r = resultado();
    const desde = num(o.desde, 0), hasta = num(o.hasta, 10), paso = num(o.paso, 1);
    const cada = Math.max(1, Math.round(num(o.etiquetasCada, 1)));
    const largo = num(o.largo, 150), x0 = num(o.x0, 0), y0 = num(o.y0, 0);
    const flechas = o.flechas !== false;
    if (!(hasta > desde)) r.errores.push('«Hasta» tiene que ser mayor que «desde».');
    if (!(paso > 0)) r.errores.push('El paso tiene que ser mayor que cero.');
    if (!(largo > 0)) r.errores.push('El largo tiene que ser mayor que cero.');
    if (r.errores.length) return r;
    const n = pasosEntre(desde, hasta, paso);
    if (n === null) { r.errores.push('El paso no divide el rango: la distancia entre «desde» y «hasta» tiene que ser múltiplo del paso.'); return r; }
    if (n > MAX_PASOS) { r.errores.push(`Son demasiadas marcas (${n}); el máximo es ${MAX_PASOS}. Aumentá el paso.`); return r; }

    const margen = flechas ? PUNTA * 2 : 0, util = largo - 2 * margen;
    if (!(util > 0)) { r.errores.push('El largo es demasiado corto para las puntas de flecha.'); return r; }
    const sep = util / n, ejeY = y0 + MARCA / 2;
    if (sep < SEPARACION_MINIMA) r.avisos.push(`Las marcas quedan a ${red(sep)} mm: menos de ${SEPARACION_MINIMA} mm no se distingue al tacto. Agrandá el largo o aumentá el paso.`);

    r.objetos.push(linea([[x0, ejeY], [x0 + largo, ejeY]], 'Recta numérica', 1));
    if (flechas) {
      r.objetos.push(punta(x0, ejeY, [-1, 0], 'Flecha izquierda', 1), punta(x0 + largo, ejeY, [1, 0], 'Flecha derecha', 1));
    }
    const rotAlto = altoRotulo(m), yRot = ejeY + MARCA / 2 + AIRE;
    let anchoMax = 0;
    for (let i = 0; i <= n; i++) {
      const x = x0 + margen + i * sep, valor = red(desde + i * paso);
      r.objetos.push(linea([[x, ejeY - MARCA / 2], [x, ejeY + MARCA / 2]], 'Marca ' + coma(valor), 2));
      if (i % cada === 0) {
        const texto = coma(valor), w = anchoRotulo(texto, m);
        anchoMax = Math.max(anchoMax, w);
        r.rotulos.push({ texto, x: x - w / 2, y: yRot });
      }
    }
    revisarEtiquetas(r, m, cada * sep, anchoMax, cada, 'x');
    const izq = Math.min(0, ...r.rotulos.map(t => t.x - x0));
    if (izq < 0) r.avisos.push('El primer número se sale por la izquierda del dibujo; dejá más margen a la izquierda.');
    r.ancho = largo; r.alto = (yRot + rotAlto) - y0;
    return finalizar(r, m);
  }

  /* ---------- Ejes cartesianos ---------- */
  function ejesCartesianos(op) {
    const o = op || {}, m = medidasDe(o.medidas), r = resultado();
    const xDesde = num(o.xDesde, -5), xHasta = num(o.xHasta, 5), yDesde = num(o.yDesde, -5), yHasta = num(o.yHasta, 5);
    const paso = num(o.paso, 1), cada = Math.max(1, Math.round(num(o.etiquetasCada, 1)));
    const ancho = num(o.ancho, 100), alto = num(o.alto, 100), x0 = num(o.x0, 0), y0 = num(o.y0, 0);
    const cuadricula = !!o.cuadricula;
    if (!(xHasta > xDesde)) r.errores.push('En x, «hasta» tiene que ser mayor que «desde».');
    if (!(yHasta > yDesde)) r.errores.push('En y, «hasta» tiene que ser mayor que «desde».');
    if (!(paso > 0)) r.errores.push('El paso tiene que ser mayor que cero.');
    if (!(ancho > 0) || !(alto > 0)) r.errores.push('El ancho y el alto tienen que ser mayores que cero.');
    if (r.errores.length) return r;
    const nx = pasosEntre(xDesde, xHasta, paso), ny = pasosEntre(yDesde, yHasta, paso);
    if (nx === null || ny === null) { r.errores.push('El paso no divide los rangos: la distancia entre «desde» y «hasta» de cada eje tiene que ser múltiplo del paso.'); return r; }
    if (nx > MAX_PASOS || ny > MAX_PASOS) { r.errores.push(`Son demasiadas marcas; el máximo es ${MAX_PASOS} por eje. Aumentá el paso.`); return r; }

    const sx = ancho / (xHasta - xDesde), sy = alto / (yHasta - yDesde);
    const sepX = sx * paso, sepY = sy * paso;
    for (const [s, eje] of [[sepX, 'x'], [sepY, 'y']]) {
      if (s < SEPARACION_MINIMA) r.avisos.push(`En el eje ${eje} las marcas quedan a ${red(s)} mm: menos de ${SEPARACION_MINIMA} mm no se distingue al tacto. Agrandá la plantilla o aumentá el paso.`);
    }
    const ext = PUNTA * 2;                                        // el eje sobresale para la flecha
    const anchoMaxY = Math.max(...Array.from({ length: ny + 1 }, (_, i) => anchoRotulo(coma(yDesde + i * paso), m)));
    const ml = Math.max(8, anchoMaxY + MARCA / 2 + AIRE), mt = ext, mb = MARCA / 2 + AIRE + altoRotulo(m) + 1;
    const px0 = x0 + ml, py0 = y0 + mt;                           // esquina superior izquierda del área de valores
    const cruceX = xDesde <= 0 && xHasta >= 0 ? 0 : xDesde, cruceY = yDesde <= 0 && yHasta >= 0 ? 0 : yDesde;
    const ejeX = px0 + (cruceX - xDesde) * sx, ejeY = py0 + (yHasta - cruceY) * sy;
    const posX = v => px0 + (v - xDesde) * sx, posY = v => py0 + (yHasta - v) * sy;

    // Cuadrícula: va debajo de todo (orden 0), con línea punteada.
    if (cuadricula) {
      for (let i = 0; i <= nx; i++) {
        const v = red(xDesde + i * paso); if (Math.abs(v - cruceX) < 1e-9) continue;
        r.objetos.push(linea([[posX(v), py0], [posX(v), py0 + alto]], 'Cuadrícula vertical', 0, 'punteada'));
      }
      for (let j = 0; j <= ny; j++) {
        const v = red(yDesde + j * paso); if (Math.abs(v - cruceY) < 1e-9) continue;
        r.objetos.push(linea([[px0, posY(v)], [px0 + ancho, posY(v)]], 'Cuadrícula horizontal', 0, 'punteada'));
      }
    }
    // Ejes con flecha.
    r.objetos.push(linea([[px0 - 0, ejeY], [px0 + ancho + ext, ejeY]], 'Eje x', 2), punta(px0 + ancho + ext, ejeY, [1, 0], 'Flecha eje x', 2));
    r.objetos.push(linea([[ejeX, py0 + alto], [ejeX, py0 - ext]], 'Eje y', 2), punta(ejeX, py0 - ext, [0, -1], 'Flecha eje y', 2));
    // Marcas y números.
    const rotAlto = altoRotulo(m);
    // Un número que pisaría a otro ya puesto (con 2 mm de margen) se omite: así no se enciman
    // el -1 del eje x y el -1 del eje y cerca del origen.
    const pisa = (texto, x, y) => { const w = anchoRotulo(texto, m);
      return r.rotulos.some(q => { const qw = anchoRotulo(q.texto, m);
        return x < q.x + qw + 2 && q.x < x + w + 2 && y < q.y + rotAlto + 2 && q.y < y + rotAlto + 2; }); };
    const poner = (texto, x, y) => { if (!pisa(texto, x, y)) r.rotulos.push({ texto, x, y }); };
    let anchoMaxX = 0;
    for (let i = 0; i <= nx; i++) {
      const v = red(xDesde + i * paso), x = posX(v), esCruce = Math.abs(v - cruceX) < 1e-9;
      if (!esCruce) r.objetos.push(linea([[x, ejeY - MARCA / 2], [x, ejeY + MARCA / 2]], 'Marca x ' + coma(v), 2));
      if (!esCruce && (i % cada === 0 || i === nx)) {
        const t = coma(v), w = anchoRotulo(t, m);
        // el extremo final, si no es múltiplo de «cada», solo se rotula si no pisa al número anterior
        if (i % cada !== 0 && sepX * (i % cada) < w + m.entreCeldas) continue;
        anchoMaxX = Math.max(anchoMaxX, w);
        poner(t, x - w / 2, ejeY + MARCA / 2 + AIRE);
      }
    }
    for (let j = 0; j <= ny; j++) {
      const v = red(yDesde + j * paso), y = posY(v), esCruce = Math.abs(v - cruceY) < 1e-9;
      if (!esCruce) r.objetos.push(linea([[ejeX - MARCA / 2, y], [ejeX + MARCA / 2, y]], 'Marca y ' + coma(v), 2));
      if (!esCruce && (j % cada === 0 || j === ny)) {
        const t = coma(v), w = anchoRotulo(t, m);
        if (j % cada !== 0 && sepY * (j % cada) < rotAlto + 2) continue;
        poner(t, ejeX - MARCA / 2 - AIRE - w, y - rotAlto / 2);
      }
    }
    if (xDesde <= 0 && xHasta >= 0 && yDesde <= 0 && yHasta >= 0) {
      const w = anchoRotulo('0', m);
      poner('0', ejeX - MARCA / 2 - AIRE - w, ejeY + MARCA / 2 + AIRE);   // se omite si pisa a otro número
    }
    poner('x', px0 + ancho + ext + AIRE, ejeY - rotAlto / 2);
    poner('y', ejeX + AIRE, py0 - ext - rotAlto / 2);
    revisarEtiquetas(r, m, cada * sepX, anchoMaxX, cada, 'x');
    if (cada * sepY < rotAlto + 2) r.avisos.push(`Los números del eje y quedan a ${red(cada * sepY)} mm entre sí y no entran (necesitan ${red(rotAlto + 2)} mm). Etiquetá cada más marcas o agrandá la plantilla.`);
    r.ancho = ml + ancho + ext + 8; r.alto = mt + alto + mb;
    return finalizar(r, m);
  }

  /* ---------- Fracciones ---------- */
  function fracciones(op) {
    const o = op || {}, m = medidasDe(o.medidas), r = resultado();
    const forma = o.forma === 'rectangulo' ? 'rectangulo' : 'circulo';
    const partes = Math.round(num(o.partes, 4)), rellenas = Math.round(num(o.rellenas, 1));
    const x0 = num(o.x0, 0), y0 = num(o.y0, 0), tam = num(o.tamano, forma === 'circulo' ? 40 : 60);
    if (o.forma && !['circulo', 'rectangulo'].includes(o.forma)) r.errores.push('La forma tiene que ser «circulo» o «rectangulo».');
    if (!(partes >= 2 && partes <= 12)) r.errores.push('Las partes tienen que ser entre 2 y 12.');
    if (!(rellenas >= 0 && rellenas <= partes)) r.errores.push('Las partes rellenas tienen que estar entre 0 y el total de partes.');
    if (!(tam > 0)) r.errores.push('El tamaño tiene que ser mayor que cero.');
    if (r.errores.length) return r;
    const rotulo = o.rotulo !== false;
    let alto;
    if (forma === 'circulo') {
      const R = tam / 2, cx = x0 + R, cy = y0 + R, paso = 2 * Math.PI / partes, ini = -Math.PI / 2;
      const punto = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
      if (2 * R * Math.sin(Math.PI / partes) < SEPARACION_MINIMA) r.avisos.push(`Los sectores quedan muy angostos en el borde (${red(2 * R * Math.sin(Math.PI / partes))} mm): menos de ${SEPARACION_MINIMA} mm no se distingue al tacto. Agrandá el círculo o usá menos partes.`);
      for (let i = 0; i < rellenas; i++) {
        const a0 = ini + i * paso, tramos = Math.max(2, Math.ceil(paso / (Math.PI / 18))), v = [[cx, cy]];
        for (let k = 0; k <= tramos; k++) v.push(punto(a0 + paso * k / tramos));
        r.objetos.push({ tipo: 'poligono', datos: { vertices: v, cerrado: true, linea: 'ninguna', relleno: 'reticula', nombre: `Sector relleno ${i + 1}`, orden: 1 } });
      }
      r.objetos.push({ tipo: 'elipse', datos: { x: x0, y: y0, ancho: tam, alto: tam, linea: 'continua', relleno: 'ninguno', nombre: 'Círculo', orden: 2 } });
      for (let i = 0; i < partes; i++) r.objetos.push(linea([[cx, cy], punto(ini + i * paso)], `Radio ${i + 1}`, 2));
      alto = tam;
    } else {
      const altoRect = Math.max(SEPARACION_MINIMA, num(o.alto, tam / 3)), w = tam / partes;
      if (w < SEPARACION_MINIMA) r.avisos.push(`Las columnas quedan a ${red(w)} mm: menos de ${SEPARACION_MINIMA} mm no se distingue al tacto. Agrandá el rectángulo o usá menos partes.`);
      for (let i = 0; i < rellenas; i++) {
        r.objetos.push({ tipo: 'rectangulo', datos: { x: x0 + i * w, y: y0, ancho: w, alto: altoRect, linea: 'ninguna', relleno: 'reticula', nombre: `Parte rellena ${i + 1}`, orden: 1 } });
      }
      r.objetos.push({ tipo: 'rectangulo', datos: { x: x0, y: y0, ancho: tam, alto: altoRect, linea: 'continua', relleno: 'ninguno', nombre: 'Rectángulo', orden: 2 } });
      for (let i = 1; i < partes; i++) r.objetos.push(linea([[x0 + i * w, y0], [x0 + i * w, y0 + altoRect]], `División ${i}`, 2));
      alto = altoRect;
    }
    r.ancho = tam; r.alto = alto;
    if (rotulo) {
      const texto = `${rellenas}/${partes}`, w = (texto.length) * m.entreCeldas + m.entrePuntos;
      r.rotulos.push({ texto, x: x0 + tam / 2 - w / 2, y: y0 + alto + 3 });
      r.alto = alto + 3 + altoRotulo(m);
    }
    return finalizar(r, m);
  }

  const api = { rectaNumerica, ejesCartesianos, fracciones, anchoRotulo, altoRotulo, SEPARACION_MINIMA, MAX_PASOS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.Generadores = api;
})(typeof self !== 'undefined' ? self : this);
