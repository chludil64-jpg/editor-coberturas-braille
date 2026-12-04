'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const O = require('../web/js/objetos.js');

const caja = v => ({ x0: Math.min(...v.map(q => q[0])), x1: Math.max(...v.map(q => q[0])), y0: Math.min(...v.map(q => q[1])), y1: Math.max(...v.map(q => q[1])) });
const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;

// Compatibilidad: estrella, flecha, rombo y los nombres con preset ya no se ofrecen para crear (ver el selector de Polígono),
// pero verticesForma los sigue entendiendo y los proyectos viejos guardan sus vértices, así que se abren y se dibujan igual.
test('formas: cantidad de vértices', () => {
  const casos = { triangulo: 3, pentagono: 5, hexagono: 6, octogono: 8, cuadrado: 4, rombo: 4, estrella: 10, flecha: 7 };
  for (const [f, n] of Object.entries(casos)) {
    assert.equal(O.verticesForma(f, [10, 20], [50, 60]).length, n, f);
  }
});
test('formas regulares: entran centradas y sin deformarse', () => {
  const esperado = {
    triangulo: [10, 22.679, 50, 57.321],
    cuadrado:  [10, 20,     50, 60],
    pentagono: [10, 20.979, 50, 59.021],
    hexagono:  [12.679, 20, 47.321, 60],
    octogono:  [10, 20,     50, 60],
    estrella:  [10, 20.979, 50, 59.021],
  };
  for (const [f, e] of Object.entries(esperado)) {
    const b = caja(O.verticesForma(f, [10, 20], [50, 60]));
    const v = [b.x0, b.y0, b.x1, b.y1];
    for (let i = 0; i < 4; i++) assert.ok(Math.abs(v[i] - e[i]) < 0.002, `${f}[${i}]: ${v[i]}`);
  }
});
test('rombo y flecha siguen llenando la caja', () => {
  for (const f of ['rombo', 'flecha']) {
    const b = caja(O.verticesForma(f, [10, 20], [50, 60]));
    assert.deepEqual([b.x0, b.y0, b.x1, b.y1], [10, 20, 50, 60], f);
  }
});
test('formas: relación ancho/alto propia con caja cuadrada', () => {
  const esperado = { pentagono: 100 / 95.106, estrella: 100 / 95.106, hexagono: 86.602 / 100, triangulo: 100 / 86.602,
                     cuadrado: 1, octogono: 1, rombo: 1, flecha: 1 };
  for (const [f, r] of Object.entries(esperado)) {
    const b = caja(O.verticesForma(f, [0, 0], [100, 100]));
    const q = (b.x1 - b.x0) / (b.y1 - b.y0);
    assert.ok(Math.abs(q - r) < 0.002, `${f}: ${q}`);
  }
});
test('regular con N lados (3 a 12, se acota)', () => {
  assert.equal(O.verticesForma('regular', [0, 0], [30, 30], 7).length, 7);
  assert.equal(O.verticesForma('regular', [0, 0], [30, 30], 12).length, 12);
  assert.equal(O.verticesForma('regular', [0, 0], [30, 30], 2).length, 3);
  assert.equal(O.verticesForma('regular', [0, 0], [30, 30], 99).length, 12);
});
test('la forma funciona arrastrando hacia cualquier lado', () => {
  const b = caja(O.verticesForma('hexagono', [50, 60], [10, 20]));
  const e = [12.679, 20, 47.321, 60], v = [b.x0, b.y0, b.x1, b.y1];
  for (let i = 0; i < 4; i++) assert.ok(Math.abs(v[i] - e[i]) < 0.002, `[${i}]: ${v[i]}`);
});
test('estrella: punta arriba y puntas alternadas', () => {
  const v = O.verticesForma('estrella', [0, 0], [100, 100]);
  assert.ok(Math.abs(v[0][1] - 2.447) < 0.002);
  assert.ok(Math.abs(v[0][0] - 50) < 0.002);
  const c = [50, 52], r = i => Math.hypot(v[i][0] - c[0], v[i][1] - c[1]);
  assert.ok(r(1) < r(0) && r(1) < r(2));
});
test('flecha: apunta a la derecha', () => {
  const v = O.verticesForma('flecha', [0, 0], [100, 50]);
  assert.ok(v.some(q => q[0] === 100 && q[1] === 25));
});
test('Mayúscula: caja cuadrada conservando el sentido', () => {
  assert.deepEqual(O.cajaCuadrada([0, 0], [30, 10]), [30, 30]);
  assert.deepEqual(O.cajaCuadrada([10, 10], [-10, 12]), [-10, 30]);
  assert.deepEqual(O.cajaCuadrada([10, 10], [12, -10]), [30, -10]);
});
test('cajaForma: la elipse se ajusta sola sólo si es casi cuadrada (≤3 %)', () => {
  assert.deepEqual(O.cajaForma('elipse', [0, 0], [120, 123], false), { fin: [123, 123], ajustado: true });
  assert.deepEqual(O.cajaForma('elipse', [0, 0], [120, 130], false), { fin: [120, 130], ajustado: false });
  assert.deepEqual(O.cajaForma('elipse', [100, 100], [80, 79.5], false), { fin: [79.5, 79.5], ajustado: true });
});
test('cajaForma: Mayúscula fuerza cuadrado exacto en elipse y rectángulo', () => {
  assert.deepEqual(O.cajaForma('elipse', [0, 0], [120, 130], true), { fin: [130, 130], ajustado: false });
  assert.deepEqual(O.cajaForma('rectangulo', [0, 0], [120, 130], true), { fin: [130, 130], ajustado: false });
});
test('cajaForma: el rectángulo NO se ajusta solo', () => {
  assert.deepEqual(O.cajaForma('rectangulo', [0, 0], [120, 123], false), { fin: [120, 123], ajustado: false });
});
test('ajuste de ángulo a múltiplos de 15 grados', () => {
  const p = O.ajustarAngulo([0, 0], [10, 3], 15);
  assert.ok(Math.abs(ang([0, 0], p) - 15) < 0.1);
  assert.ok(Math.abs(Math.hypot(p[0], p[1]) - Math.hypot(10, 3)) < 0.01);
  assert.deepEqual(O.ajustarAngulo([5, 5], [5, 25], 15), [5, 25]);
  assert.ok(Math.abs(O.ajustarAngulo([0, 0], [10, 0.4], 15)[1]) < 1e-6);
});
test('enderezar punto: umbral de 3 grados', () => {
  assert.deepEqual(O.enderezarPunto([0, 0], [100, 2], 3), [100, 0]);
  assert.deepEqual(O.enderezarPunto([0, 0], [2, 100], 3), [0, 100]);
  assert.deepEqual(O.enderezarPunto([0, 0], [100, 6], 3), [100, 6]);
  assert.deepEqual(O.enderezarPunto([0, 0], [100, 100], 3), [100, 100]);
});
test('enderezar vértices: sólo los tramos a menos del umbral', () => {
  const r = O.enderezarVertices([[0, 0], [100, 3], [103, 100], [60, 130]], 5, false);
  assert.equal(r.cambios, 2);
  assert.deepEqual(r.vertices[1], [100, 0]);
  assert.equal(r.vertices[2][0], 100);
  assert.deepEqual(r.vertices[3], [60, 130]);
  assert.equal(O.enderezarVertices([[0, 0], [100, 20]], 5, false).cambios, 0);
});
test('enderezar polígono cerrado incluye el tramo de cierre', () => {
  const r = O.enderezarVertices([[0, 0], [50, 1], [50, 40], [2, 40]], 5, true);
  assert.deepEqual(r.vertices.map(q => q[1]), [0, 0, 40, 40]);
  assert.deepEqual(r.vertices.map(q => q[0]), [0, 50, 50, 0]);
});
test('enderezar objeto: línea, rectángulo casi recto y objeto ya recto', () => {
  const l = O.crearObjeto('linea', { id: 'a', vertices: [[10, 10], [12, 100]] });
  const r = O.enderezar(l, 5);
  assert.equal(r.cambios, 1);
  assert.deepEqual(r.objeto.vertices, [[10, 10], [10, 100]]);
  assert.deepEqual(l.vertices, [[10, 10], [12, 100]]);
  const rect = O.crearObjeto('rectangulo', { id: 'b', x: 0, y: 0, ancho: 20, alto: 10, rotacion: 3 });
  assert.equal(O.enderezar(rect, 5).objeto.rotacion, 0);
  assert.equal(O.enderezar(O.crearObjeto('rectangulo', { id: 'c', x: 0, y: 0, ancho: 20, alto: 10, rotacion: 30 }), 5).cambios, 0);
  assert.equal(O.enderezar(O.crearObjeto('linea', { id: 'd', vertices: [[0, 0], [50, 0]] }), 5).cambios, 0);
});

test('Polígono: sólo se ofrece «regular» (3 a 12 lados) y «libre»; sin estrella, flecha, rombo ni presets', () => {
  const fs = require('node:fs'), html = fs.readFileSync(require('node:path').join(__dirname, '..', 'web', 'index.html'), 'utf8');
  const sel = html.match(/<select id="forma-poligono">([\s\S]*?)<\/select>/)[1];
  assert.deepEqual([...sel.matchAll(/value="([^"]+)"/g)].map(x => x[1]), ['regular', 'libre']);
  assert.ok(!/estrella|flecha|rombo|tri[aá]ngulo|cuadrado|pent[aá]gono|hex[aá]gono|oct[aá]gono/i.test(sel));
  const lados = html.match(/<input[^>]*id="poligono-lados"[^>]*>/)[0];
  assert.ok(/min="3"/.test(lados) && /max="12"/.test(lados) && /value="6"/.test(lados));
});
test('proyecto viejo con estrella, flecha y rombo: se abre y se dibuja', () => {
  const m = { entrePuntos: 2, grilla: { px: 2.05, py: 2.02 } };
  for (const f of ['estrella', 'flecha', 'rombo']) {
    const o = O.crearObjeto('poligono', { id: f, vertices: O.verticesForma(f, [20, 20], [70, 70]) });
    const p = O.objetoAPuntos(JSON.parse(JSON.stringify(o)), m);
    assert.ok(p.length > 12, f);
  }
});

// ---- Trazado fiel en la grilla de la impresora ----
const M = { entrePuntos: 2, grilla: { px: 2.05, py: 2.02 } };
const obj = (tipo, d) => O.crearObjeto(tipo, Object.assign({ id: 'x' }, d));
const puntos = o => O.objetoAPuntos(o, M);
const celdas = p => p.map(q => [Math.round(q[0] / 2.05), Math.round(q[1] / 2.02)]);
const clave = c => c.join(',');
// Distancia máxima de un punto al reflejo más cercano (cero = figura idéntica a su espejo).
function asimetria(p, eje) {
  const k = eje === 'x' ? 0 : 1, lo = Math.min(...p.map(q => q[k])), hi = Math.max(...p.map(q => q[k])), c = (lo + hi) / 2;
  const ref = p.map(q => (k === 0 ? [2 * c - q[0], q[1]] : [q[0], 2 * c - q[1]]));
  return Math.max(...ref.map(r => Math.min(...p.map(q => Math.hypot(q[0] - r[0], q[1] - r[1])))));
}
const brechas = p => p.map((q, i) => Math.hypot(q[0] - p[(i + 1) % p.length][0], q[1] - p[(i + 1) % p.length][1]));

test('círculo y elipse: simétricos en x e y, sin duplicados ni huecos, en varias posiciones y tamaños', () => {
  const casos = [[20, 20, 40, 40], [20, 20, 60, 30], [13.3, 7.1, 25.2, 63.4], [51.7, 33.9, 90.1, 44.4], [10, 10, 12, 12]];
  for (const [x, y, w, h] of casos) for (const sep of [2.4, 2.8, 3.2]) {
    const p = puntos(obj('elipse', { x, y, ancho: w, alto: h, separacionParejo: sep }));
    const id = `${w}x${h} sep ${sep}`;
    assert.ok(asimetria(p, 'x') < 0.01 && asimetria(p, 'y') < 0.01, `asimetría ${id}`);
    assert.equal(new Set(p.map(q => q.join(','))).size, p.length, `duplicados ${id}`);
    const d = brechas(p);
    assert.ok(Math.min(...d) >= 2.0 && Math.max(...d) <= 3.6, `separación ${id}: ${Math.min(...d)}–${Math.max(...d)}`);
  }
});
test('elipse girada 90°: también simétrica; con otro giro usa el trazo común', () => {
  const p90 = puntos(obj('elipse', { x: 20, y: 20, ancho: 60, alto: 30, rotacion: 90 }));
  assert.ok(asimetria(p90, 'x') < 0.01 && asimetria(p90, 'y') < 0.01);
  assert.ok(puntos(obj('elipse', { x: 20, y: 20, ancho: 60, alto: 30, rotacion: 30 })).length > 20);
});
test('círculo: queda a menos de 1,5 mm del círculo ideal y centrado a media celda como mucho', () => {
  const p = puntos(obj('elipse', { x: 20, y: 20, ancho: 40, alto: 40 }));
  for (const q of p) assert.ok(Math.abs(Math.hypot(q[0] - 40, q[1] - 40) - 20) < 1.5);
});
test('polígono regular: cada vértice tiene su punto (ancla) y la figura es simétrica en x', () => {
  for (let n = 3; n <= 12; n++) for (const L of [30, 50, 83.3]) {
    const v = O.verticesForma('regular', [11.3, 9.1], [11.3 + L, 9.1 + L], n);
    const p = puntos(obj('poligono', { vertices: v })), c = new Set(celdas(p).map(clave));
    for (const q of v) {
      const i = Math.round(q[0] / 2.05), j = Math.round(q[1] / 2.02);
      let ok = false; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) ok = ok || c.has(clave([i + a, j + b]));
      assert.ok(ok, `n=${n} L=${L}: falta la esquina ${q}`);
    }
    assert.ok(asimetria(p, 'x') < 0.01, `n=${n} L=${L}: asimetría ${asimetria(p, 'x')}`);
    assert.equal(new Set(p.map(q => q.join(','))).size, p.length, `duplicados n=${n} L=${L}`);
    assert.ok(Math.max(...brechas(p)) <= 3.6, `huecos n=${n} L=${L}`);
  }
});
test('hexágono de 50 mm y triángulo de 50 mm: simétricos (hexágono también en y)', () => {
  const h = puntos(obj('poligono', { vertices: O.verticesForma('regular', [20, 20], [70, 70], 6) }));
  assert.ok(asimetria(h, 'x') < 0.01 && asimetria(h, 'y') < 0.01);
  const t = puntos(obj('poligono', { vertices: O.verticesForma('regular', [20, 20], [70, 70], 3) }));
  assert.ok(asimetria(t, 'x') < 0.01);
});
test('Comprobar: avisa si una forma mide menos de 5 mm (círculo, polígono regular); una de 8 mm no', () => {
  const G = require('../web/js/grilla.js');
  const perfil = { codificador: 'grilla', grilla: { paso_x_mm: 2.05, paso_y_mm: 2.02 }, margenes_mm: { izquierdo: 0, derecho: 0, superior: 0, inferior: 0 } };
  const objetos = [
    obj('elipse', { id: 'c4', nombre: 'Círculo', x: 10, y: 10, ancho: 4, alto: 4 }),
    obj('poligono', { id: 'h4', nombre: 'Hexágono', vertices: O.verticesForma('regular', [30, 10], [34, 14], 6) }),
    obj('elipse', { id: 'c8', nombre: 'Círculo grande', x: 50, y: 10, ancho: 8, alto: 8 })
  ];
  const pag = { ancho: 100, alto: 60, cuadros: [], trazos: [], objetos };
  const a = G.avisos(pag, G.calcularPagina(pag, { medidas: M }), perfil);
  assert.ok(a.some(x => x.id === 'c4' && /mm de diámetro/.test(x.mensaje)));
  assert.ok(a.some(x => x.id === 'h4' && /mm de diámetro/.test(x.mensaje)));
  assert.ok(!a.some(x => x.id === 'c8' && /mm de diámetro/.test(x.mensaje)));
});