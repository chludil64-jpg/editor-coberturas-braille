// Pruebas del agrupado de avisos.  Ejecutar:  node --test tests/
const test = require('node:test');
const assert = require('node:assert/strict');
const G = require('../web/js/grilla.js');

test('agruparAvisos: idénticos se suman con la cantidad', () => {
  const lista = [];
  for (let i = 0; i < 37; i++) lista.push({ nivel: 'aviso', id: 'c' + i, mensaje: 'Puntos de objetos distintos a menos de dos pasos de grilla.' });
  const g = G.agruparAvisos(lista);
  assert.equal(g.length, 1);
  assert.equal(g[0].mensaje, 'Puntos de objetos distintos a menos de dos pasos de grilla (37 casos).');
  assert.equal(g[0].cuenta, 37);
  assert.equal(g[0].id, undefined);
});

test('agruparAvisos: un solo caso conserva id y texto', () => {
  const g = G.agruparAvisos([{ nivel: 'error', id: 'x', mensaje: 'Algo malo.' }]);
  assert.deepEqual(g, [{ nivel: 'error', mensaje: 'Algo malo.', cuenta: 1, id: 'x' }]);
});

test('agruparAvisos: mismo texto en distinto nivel no se mezcla', () => {
  const g = G.agruparAvisos([
    { nivel: 'aviso', mensaje: 'Igual.' },
    { nivel: 'info', mensaje: 'Igual.' },
    { nivel: 'aviso', mensaje: 'Igual.' }
  ]);
  assert.equal(g.length, 2);
  assert.equal(g[0].nivel, 'aviso');
  assert.equal(g[0].mensaje, 'Igual (2 casos).');
  assert.equal(g[1].nivel, 'info');
  assert.equal(g[1].mensaje, 'Igual.');
});

test('agruparAvisos: ordena por gravedad y conserva el orden dentro de cada nivel', () => {
  const g = G.agruparAvisos([
    { nivel: 'info', mensaje: 'I1.' },
    { nivel: 'aviso', mensaje: 'A1.' },
    { nivel: 'error', mensaje: 'E1.' },
    { nivel: 'aviso', mensaje: 'A2.' },
    { nivel: 'error', mensaje: 'E2.' },
    { nivel: 'info', mensaje: 'I2.' }
  ]);
  assert.deepEqual(g.map(a => a.mensaje), ['E1.', 'E2.', 'A1.', 'A2.', 'I1.', 'I2.']);
});

test('agruparAvisos: lista vacía o ausente', () => {
  assert.deepEqual(G.agruparAvisos([]), []);
  assert.deepEqual(G.agruparAvisos(undefined), []);
});

test('Comprobar: avisa formas chicas con lados inclinados, no rectángulos ni formas grandes', () => {
  const Obj = require('../web/js/objetos.js');
  const m = { entrePuntos: 2, grilla: { px: 2, py: 2 } };
  const perfil = { codificador: 'grilla', grilla: { paso_x_mm: 2, paso_y_mm: 2 }, margenes_mm: { izquierdo: 0, derecho: 0, superior: 0, inferior: 0 } };
  const tri = (id, l, x) => Obj.crearObjeto('poligono', { id, nombre: 'Forma ' + id, x: 0, y: 0, vertices: [[x, 10], [x + l, 10], [x + l / 2, 10 + l]] });
  const objetos = [tri('chica', 20, 10), tri('grande', 60, 60), Obj.crearObjeto('rectangulo', { id: 'rect', nombre: 'Rect', x: 10, y: 120, ancho: 20, alto: 20 })];
  const p = { ancho: 297, alto: 210, cuadros: [], objetos, trazos: [] };
  const av = G.avisos(p, G.calcularPagina(p, { medidas: m }), perfil, { completo: true });
  const msg = id => av.find(a => a.id === id && /escalonados/.test(a.mensaje));
  assert.ok(msg('chica'));
  assert.match(msg('chica').mensaje, /Agrandala a 40–50 mm/);
  assert.equal(msg('grande'), undefined);
  assert.equal(msg('rect'), undefined);
  const sin = G.avisos(p, G.calcularPagina(p, { medidas: m }), perfil);
  assert.equal(sin.some(a => /escalonados/.test(a.mensaje)), false);
});
test('Comprobar: ordinales y abreviaturas ya no se avisan; la flecha sí', () => {
  const m = { entrePuntos: 2.5, entreCeldas: 6, entreRenglones: 10 };
  const perfil = { margenes_mm: { izquierdo: 0, derecho: 0, superior: 0, inferior: 0 } };
  const p = { ancho: 297, alto: 210, objetos: [], trazos: [], cuadros: [
    { id: 'ord', texto: '1.º año, 2.ª actividad, N.º 5', x: 20, y: 20 },
    { id: 'num', texto: '2½ y 3/4. Total: 3 802 197', x: 20, y: 60 },
    { id: 'fle', texto: 'A → B', x: 20, y: 100 }
  ] };
  const av = G.avisos(p, G.calcularPagina(p, { medidas: m }), perfil).filter(a => /sin transcripción/.test(a.mensaje));
  assert.deepEqual(av.map(a => a.id), ['fle']);
  assert.match(av[0].mensaje, /\(→\)/);
});
