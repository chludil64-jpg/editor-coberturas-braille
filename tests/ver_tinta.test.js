'use strict';
const test = require('node:test');
const assert = require('node:assert');
const D = require('../web/js/disposicion.js');

test('una disposición importada en otro proyecto conserva el texto y su lugar en tinta (para «Texto en tinta»)', () => {
  const origen = { paginas: [{ ancho: 297, alto: 210, cuadros: [
    { id: 'c1', texto: 'LISTA 160', x: 40, y: 50, tinta: { x0: 40, y0: 48, x1: 78, y1: 54 }, alineacion: 'izquierda', opciones: {} },
    { id: 'c2', texto: 'PARTIDO CHUBUT\nSOMOS TODOS', x: 100, y: 80, tinta: null, alineacion: 'libre', opciones: {} }
  ], trazos: [], objetos: [] }] };
  const archivo = JSON.parse(JSON.stringify(D.extraer(origen, 'boleta.pdf')));
  let n = 0;
  const otro = { paginas: [] };
  D.aplicar(otro, archivo, 'reemplazar', p => p + 'nuevo' + (++n), (ancho, alto) => ({ ancho, alto, cuadros: [], trazos: [], objetos: [] }));
  const cs = otro.paginas[0].cuadros;
  assert.deepStrictEqual(cs.map(c => c.texto), ['LISTA 160', 'PARTIDO CHUBUT\nSOMOS TODOS']);
  assert.deepStrictEqual(cs[0].tinta, { x0: 40, y0: 48, x1: 78, y1: 54 });
  assert.strictEqual(cs[1].tinta, null);
  assert.notStrictEqual(cs[0].id, 'c1');
});

test('una plantilla con números braille agrupados mantiene el grupo entre dibujo y braille', () => {
  const P = require('../web/js/plantillas.js');
  let n = 0;
  const pl = { formato: 'editor-braille-plantilla', version: 1, nombre: 'Recta', ancho: 297, alto: 210,
    objetos: [{ id: 'o1', tipo: 'linea', vertices: [[0, 0], [10, 0]], grupo: 'gA' }],
    cuadros: [{ id: 'c1', texto: '1', x: 0, y: 5, grupo: 'gA' }] };
  const p = P.paginaDesdePlantilla(pl, pre => pre + 'n' + (++n));
  assert.strictEqual(p.objetos[0].grupo, p.cuadros[0].grupo);
  assert.notStrictEqual(p.cuadros[0].grupo, 'gA');
});
