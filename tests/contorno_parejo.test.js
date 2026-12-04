const test = require('node:test');
const assert = require('node:assert/strict');
const O = require('../web/js/objetos.js');
const m = { entrePuntos: 2, grilla: { px: 2.05, py: 2.02 } };
const obj = (tipo, d) => O.crearObjeto(tipo, Object.assign({ id: 'x' }, d));
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const celda = q => [Math.round(q[0] / 2.05), Math.round(q[1] / 2.02)].join(',');
// Las esquinas se anclan a una celda simétrica respecto del centro de la figura: puede quedar a una celda del redondeo simple.
const hayCerca = (set, q) => { const i = Math.round(q[0] / 2.05), j = Math.round(q[1] / 2.02); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (set.has(`${i + a},${j + b}`)) return true; return false; };
const brecha = p => p.map((q, i) => dist(q, p[(i + 1) % p.length]));
const formas = () => [
  obj('elipse', { x: 20, y: 20, ancho: 40, alto: 40 }),
  obj('elipse', { x: 20, y: 20, ancho: 60, alto: 30 }),
  obj('poligono', { vertices: O.verticesForma('pentagono', [20, 20], [60, 60]) }),
  obj('poligono', { vertices: O.verticesForma('hexagono', [20, 20], [60, 60]) }),
  obj('poligono', { vertices: O.verticesForma('estrella', [20, 20], [70, 70]) })
];

test('contorno parejo: sin grupitos (menos de 2 mm) ni huecos de más de 3,6 mm, también al cerrar', () => {
  for (const o of formas()) {
    const d = brecha(O.objetoAPuntos(o, m));
    assert.ok(Math.min(...d) >= 2.0, `${o.tipo}: mínimo ${Math.min(...d)}`);
    assert.ok(Math.max(...d) <= 3.6, `${o.tipo}: máximo ${Math.max(...d)}`);
  }
});
test('curvas: no quedan puntos de codo (el del medio de un trío a menos de 3 mm)', () => {
  for (const o of formas().slice(0, 2)) {
    const p = O.objetoAPuntos(o, m);
    p.forEach((q, i) => assert.ok(dist(p[(i + p.length - 1) % p.length], p[(i + 1) % p.length]) >= 3.0, `codo en ${i}`));
  }
});
test('polígonos: cada vértice conserva su punto (esquinas)', () => {
  for (const o of formas().slice(2)) {
    const c = new Set(O.objetoAPuntos(o, m).map(celda));
    for (const q of o.vertices) assert.ok(hayCerca(c, q), `falta la esquina ${q}`);
  }
});
test('cierre sin puntos duplicados', () => {
  for (const o of formas()) {
    const p = O.objetoAPuntos(o, m);
    assert.equal(new Set(p.map(celda)).size, p.length);
  }
});
test('los puntos siguen la forma: a menos de 1,5 mm de la curva ideal', () => {
  const o = obj('elipse', { x: 20, y: 20, ancho: 40, alto: 40 });
  for (const q of O.objetoAPuntos(o, m)) assert.ok(Math.abs(dist(q, [40, 40]) - 20) < 1.5, `radio ${dist(q, [40, 40])}`);
});
test('lados horizontales y verticales: un punto por celda', () => {
  const p = O.objetoAPuntos(obj('rectangulo', { x: 0, y: 0, ancho: 41, alto: 40.4 }), m);
  assert.equal(p.length, 80);
  const d = brecha(p);
  assert.ok(d.every(x => Math.abs(x - 2.05) < 0.01 || Math.abs(x - 2.02) < 0.01));
});
test('proyecto viejo sin los campos: se comporta como parejo con 2,8 mm; parejo:false mantiene el trazado anterior', () => {
  const base = obj('elipse', { x: 20, y: 20, ancho: 40, alto: 40 });
  delete base.parejo; delete base.separacionParejo;
  assert.equal(O.usaParejo(base), true);
  assert.equal(O.sepParejo(base), 2.8);
  assert.deepEqual(O.objetoAPuntos(base, m), O.objetoAPuntos(Object.assign({}, base, { parejo: true, separacionParejo: 2.8 }), m));
  const viejo = O.objetoAPuntos(Object.assign({}, base, { parejo: false }), m);
  assert.ok(viejo.length > O.objetoAPuntos(base, m).length);
  const copia = JSON.parse(JSON.stringify(base));
  assert.deepEqual(O.objetoAPuntos(copia, m), O.objetoAPuntos(base, m));
});
test('separación configurable entre 2,4 y 3,2 mm (se limita fuera de rango)', () => {
  assert.equal(O.sepParejo({ separacionParejo: 1 }), 2.4);
  assert.equal(O.sepParejo({ separacionParejo: 9 }), 3.2);
  for (const s of [2.4, 3.2]) {
    const d = brecha(O.objetoAPuntos(obj('elipse', { x: 0, y: 0, ancho: 50, alto: 30, separacionParejo: s }), m));
    assert.ok(Math.min(...d) >= 2.0 && Math.max(...d) <= 3.6);
  }
});
test('línea discontinua sobre el contorno parejo: hay huecos y las esquinas siguen', () => {
  const v = O.verticesForma('pentagono', [20, 20], [70, 70]);
  const cont = O.objetoAPuntos(obj('poligono', { vertices: v }), m);
  const ray = O.objetoAPuntos(obj('poligono', { vertices: v, linea: 'rayada' }), m);
  const pun = O.objetoAPuntos(obj('poligono', { vertices: v, linea: 'punteada' }), m);
  assert.ok(ray.length < cont.length && pun.length < ray.length);
  assert.ok(brecha(ray).some(x => x > 3.3));
  const c = new Set(ray.map(celda));
  for (const q of v) assert.ok(hayCerca(c, q));
  const cc = new Set(cont.map(celda));
  assert.ok(ray.every(q => cc.has(celda(q))));
  const circ = O.objetoAPuntos(obj('elipse', { x: 0, y: 0, ancho: 50, alto: 50, linea: 'rayada' }), m);
  assert.ok(circ.length > 10 && brecha(circ).some(x => x > 3.3));
});
test('relleno: deja una celda libre alrededor del contorno parejo', () => {
  const o = obj('elipse', { x: 0, y: 0, ancho: 50, alto: 40, relleno: 'horizontales' });
  const cont = O.objetoAPuntos(Object.assign({}, o, { relleno: 'ninguno' }), m), todo = O.objetoAPuntos(o, m);
  const c = new Set(cont.map(q => q + ''));
  const extra = todo.filter(q => !c.has(q + ''));
  assert.ok(extra.length > 20);
  assert.ok(extra.every(q => cont.every(r => dist(q, r) > 2.0)));
});
