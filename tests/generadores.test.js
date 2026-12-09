const test = require('node:test');
const assert = require('node:assert/strict');
const G = require('../web/js/generadores.js');

const cuenta = (r, tipo, pred) => r.objetos.filter(o => o.tipo === tipo && (!pred || pred(o.datos))).length;

test('recta numérica 0 a 10: 11 marcas, 11 números, línea y dos puntas', () => {
  const r = G.rectaNumerica({ desde: 0, hasta: 10, paso: 1, largo: 220, x0: 10, y0: 20 });
  assert.deepEqual(r.errores, []);
  assert.deepEqual(r.avisos, []);
  assert.equal(r.objetos.filter(o => o.datos.nombre.startsWith('Marca')).length, 11);
  assert.equal(r.rotulos.length, 11);
  assert.deepEqual(r.rotulos.map(t => t.texto), ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);
  assert.equal(cuenta(r, 'polilinea'), 2);
  const eje = r.objetos.find(o => o.datos.nombre === 'Recta numérica').datos;
  assert.equal(eje.linea, 'continua');
  assert.equal(eje.vertices[0][0], 10);
  assert.equal(eje.vertices[1][0], 230);
  const marca = r.objetos.find(o => o.datos.nombre === 'Marca 5').datos;
  assert.equal(Math.abs(marca.vertices[1][1] - marca.vertices[0][1]), 6);
  assert.ok(r.rotulos.every(t => t.y > 20 + 6));
});

test('recta numérica sin flechas ni puntas extra', () => {
  const r = G.rectaNumerica({ desde: 0, hasta: 5, paso: 1, largo: 100, flechas: false });
  assert.equal(cuenta(r, 'polilinea'), 0);
});

test('recta numérica etiquetando cada 2: menos rótulos que marcas', () => {
  const r = G.rectaNumerica({ desde: 0, hasta: 10, paso: 1, etiquetasCada: 2, largo: 150 });
  assert.equal(r.objetos.filter(o => o.datos.nombre.startsWith('Marca')).length, 11);
  assert.equal(r.rotulos.length, 6);
});

test('recta numérica con negativos', () => {
  const r = G.rectaNumerica({ desde: -5, hasta: 5, paso: 1, largo: 160 });
  assert.deepEqual(r.errores, []);
  assert.equal(r.rotulos.length, 11);
  assert.equal(r.rotulos[0].texto, '-5');
  assert.equal(r.rotulos[5].texto, '0');
  // «-5» ocupa más celdas que «5»: signo de número + menos + cifra
  assert.ok(G.anchoRotulo('-5', { entrePuntos: 2, entreCeldas: 6 }) > G.anchoRotulo('5', { entrePuntos: 2, entreCeldas: 6 }));
});

test('recta numérica con decimales usa coma', () => {
  const r = G.rectaNumerica({ desde: 0, hasta: 1, paso: 0.25, largo: 160 });
  assert.deepEqual(r.rotulos.map(t => t.texto), ['0', '0,25', '0,5', '0,75', '1']);
});

test('recta numérica avisa cuando los números no entran', () => {
  const r = G.rectaNumerica({ desde: 0, hasta: 100, paso: 1, etiquetasCada: 1, largo: 150 });
  assert.ok(r.avisos.some(a => /no entran/.test(a) && /Etiquetá cada \d+/.test(a)));
  assert.ok(r.avisos.some(a => /6 mm/.test(a)));
  const ok = G.rectaNumerica({ desde: 0, hasta: 100, paso: 1, etiquetasCada: 10, largo: 400 });
  assert.ok(!ok.avisos.some(a => /no entran/.test(a)));
});

test('recta numérica: validaciones de rango', () => {
  assert.ok(G.rectaNumerica({ desde: 5, hasta: 5, paso: 1 }).errores.length);
  assert.ok(G.rectaNumerica({ desde: 0, hasta: 10, paso: 0 }).errores.length);
  assert.ok(G.rectaNumerica({ desde: 0, hasta: 10, paso: 3 }).errores.length);
  assert.ok(G.rectaNumerica({ desde: 0, hasta: 1000, paso: 1 }).errores.length);
  assert.equal(G.rectaNumerica({ desde: 0, hasta: 10, paso: 3 }).objetos.length, 0);
});

test('ejes cartesianos -5 a 5 sin cuadrícula', () => {
  const r = G.ejesCartesianos({ xDesde: -5, xHasta: 5, yDesde: -5, yHasta: 5, paso: 1, ancho: 100, alto: 100 });
  assert.deepEqual(r.errores, []);
  assert.equal(r.objetos.filter(o => o.datos.nombre === 'Eje x' || o.datos.nombre === 'Eje y').length, 2);
  assert.equal(cuenta(r, 'polilinea'), 2);
  assert.equal(r.objetos.filter(o => /^Marca x/.test(o.datos.nombre)).length, 10);   // sin la marca del cruce
  assert.equal(r.objetos.filter(o => /^Marca y/.test(o.datos.nombre)).length, 10);
  assert.equal(cuenta(r, 'linea', d => d.linea === 'punteada'), 0);
  const textos = r.rotulos.map(t => t.texto);
  assert.ok(textos.includes('x') && textos.includes('y') && textos.includes('-5') && textos.includes('5'));
  assert.ok(!textos.includes('0'), 'el 0 del origen pisaría al -1: se omite');
});

test('ejes: el 0 del origen se pone si no pisa a otro número', () => {
  const r = G.ejesCartesianos({ xDesde: -4, xHasta: 4, yDesde: -4, yHasta: 4, paso: 1, etiquetasCada: 4, ancho: 120, alto: 120 });
  assert.ok(r.rotulos.some(t => t.texto === '0'));
  assert.ok(r.ancho > 100 && r.alto > 100);
});

test('ejes cartesianos con cuadrícula punteada debajo de los ejes', () => {
  const r = G.ejesCartesianos({ xDesde: -5, xHasta: 5, yDesde: -5, yHasta: 5, paso: 1, cuadricula: true });
  const rejilla = r.objetos.filter(o => o.datos.linea === 'punteada');
  assert.equal(rejilla.length, 20);
  const ejes = r.objetos.filter(o => o.datos.nombre === 'Eje x' || o.datos.nombre === 'Eje y');
  assert.ok(rejilla.every(g => ejes.every(e => g.datos.orden < e.datos.orden)));
  assert.ok(ejes.every(e => e.datos.linea === 'continua'));
});

test('ejes cartesianos: eje en el borde si 0 no está en el rango, y validaciones', () => {
  const r = G.ejesCartesianos({ xDesde: 2, xHasta: 8, yDesde: 1, yHasta: 5, paso: 1, ancho: 120, alto: 80 });
  assert.deepEqual(r.errores, []);
  assert.ok(!r.rotulos.some(t => t.texto === '0'));
  assert.ok(G.ejesCartesianos({ xDesde: 5, xHasta: -5, yDesde: -5, yHasta: 5, paso: 1 }).errores.length);
  assert.ok(G.ejesCartesianos({ xDesde: -5, xHasta: 5, yDesde: -5, yHasta: 5, paso: 0 }).errores.length);
  assert.ok(G.ejesCartesianos({ xDesde: -5, xHasta: 5, yDesde: -5, yHasta: 5, paso: 3 }).errores.length);
});

test('ejes cartesianos avisan si las marcas quedan a menos de 6 mm', () => {
  const r = G.ejesCartesianos({ xDesde: -10, xHasta: 10, yDesde: -10, yHasta: 10, paso: 1, ancho: 60, alto: 60 });
  assert.ok(r.avisos.some(a => /6 mm/.test(a)));
});

test('fracción 3/4 en círculo: 3 sectores rellenos, borde y 4 radios', () => {
  const r = G.fracciones({ forma: 'circulo', partes: 4, rellenas: 3, tamano: 40, x0: 10, y0: 10 });
  assert.deepEqual(r.errores, []);
  const sectores = r.objetos.filter(o => o.tipo === 'poligono');
  assert.equal(sectores.length, 3);
  assert.ok(sectores.every(s => s.datos.relleno === 'reticula' && s.datos.cerrado === true));
  assert.equal(cuenta(r, 'elipse'), 1);
  assert.equal(cuenta(r, 'linea'), 4);
  assert.equal(r.rotulos.length, 1);
  assert.equal(r.rotulos[0].texto, '3/4');
  assert.ok(r.rotulos[0].y > 50);
});

test('fracción 3/4 en rectángulo: 4 columnas, 3 rellenas', () => {
  const r = G.fracciones({ forma: 'rectangulo', partes: 4, rellenas: 3, tamano: 80, x0: 0, y0: 0 });
  assert.deepEqual(r.errores, []);
  const rellenos = r.objetos.filter(o => o.tipo === 'rectangulo' && o.datos.relleno === 'reticula');
  assert.equal(rellenos.length, 3);
  assert.equal(rellenos[0].datos.ancho, 20);
  assert.equal(cuenta(r, 'rectangulo'), 4);    // 3 rellenos + contorno
  assert.equal(cuenta(r, 'linea'), 3);         // divisiones internas
  assert.equal(r.rotulos[0].texto, '3/4');
});

test('fracciones sin rótulo y validaciones de partes', () => {
  assert.equal(G.fracciones({ forma: 'circulo', partes: 4, rellenas: 1, rotulo: false }).rotulos.length, 0);
  assert.ok(G.fracciones({ partes: 1, rellenas: 0 }).errores.length);
  assert.ok(G.fracciones({ partes: 13, rellenas: 0 }).errores.length);
  assert.ok(G.fracciones({ partes: 4, rellenas: 5 }).errores.length);
  assert.ok(G.fracciones({ partes: 4, rellenas: -1 }).errores.length);
  assert.ok(G.fracciones({ partes: 4, rellenas: 1, tamano: 0 }).errores.length);
});

test('fracciones avisan cuando las partes quedan demasiado chicas', () => {
  assert.ok(G.fracciones({ forma: 'circulo', partes: 12, rellenas: 1, tamano: 20 }).avisos.some(a => /6 mm/.test(a)));
  assert.ok(G.fracciones({ forma: 'rectangulo', partes: 12, rellenas: 1, tamano: 40 }).avisos.some(a => /6 mm/.test(a)));
  assert.deepEqual(G.fracciones({ forma: 'circulo', partes: 4, rellenas: 1, tamano: 40 }).avisos, []);
});

test('ajuste a la grilla y redondeo a 0,001 mm', () => {
  const r = G.rectaNumerica({ desde: 0, hasta: 3, paso: 1, largo: 100, x0: 3.3, y0: 4.4, medidas: { grilla: { px: 2.05, py: 2.02 } } });
  for (const o of r.objetos) for (const q of o.datos.vertices) {
    assert.ok(Math.abs(q[0] / 2.05 - Math.round(q[0] / 2.05)) < 1e-3, `x ${q[0]} fuera de grilla`);
    assert.ok(Math.abs(q[1] / 2.02 - Math.round(q[1] / 2.02)) < 1e-3, `y ${q[1]} fuera de grilla`);
  }
  const f = G.fracciones({ forma: 'circulo', partes: 3, rellenas: 1, tamano: 33.33333 });
  for (const o of f.objetos) for (const q of o.datos.vertices || []) assert.equal(q[0], Math.round(q[0] * 1000) / 1000);
});

