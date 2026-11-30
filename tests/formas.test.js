'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const O = require('../web/js/objetos.js');

const caja = v => ({ x0: Math.min(...v.map(q => q[0])), x1: Math.max(...v.map(q => q[0])), y0: Math.min(...v.map(q => q[1])), y1: Math.max(...v.map(q => q[1])) });
const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;

test('formas: cantidad de vértices y caja exacta', () => {
  const casos = { triangulo: 3, pentagono: 5, hexagono: 6, octogono: 8, cuadrado: 4, rombo: 4, estrella: 10, flecha: 7 };
  for (const [f, n] of Object.entries(casos)) {
    const v = O.verticesForma(f, [10, 20], [50, 60]);
    assert.equal(v.length, n, f);
    const b = caja(v);
    assert.deepEqual([b.x0, b.y0, b.x1, b.y1], [10, 20, 50, 60], f);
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
  assert.deepEqual([b.x0, b.y0, b.x1, b.y1], [10, 20, 50, 60]);
});
test('estrella: punta arriba y puntas alternadas', () => {
  const v = O.verticesForma('estrella', [0, 0], [100, 100]);
  assert.equal(v[0][1], 0);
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
