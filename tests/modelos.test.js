// Selección de modelo de impresora (Everest-D V3 / V4 / V5).
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('../web/js/modelos.js');

test('V3 y V4 usan el mismo formato; V5 usa otro', () => {
  assert.equal(M.codificadorDe('everest_v3'), 'grilla');
  assert.equal(M.codificadorDe('everest_v4'), 'grilla');
  assert.equal(M.codificadorDe('index_v5'), 'punto_libre');
  // También acepta un formato ya resuelto
  assert.equal(M.codificadorDe('grilla'), 'grilla');
  assert.equal(M.codificadorDe('punto_libre'), 'punto_libre');
});

test('nombres de los modelos para la interfaz (sin detalles técnicos)', () => {
  assert.equal(M.nombreDe('everest_v3'), 'Index Everest-D V3');
  assert.equal(M.nombreDe('everest_v4'), 'Index Everest-D V4');
  assert.equal(M.nombreDe('index_v5'), 'Index V5');
  assert.equal(M.nombreDe('desconocido'), 'Index Everest-D V4');
  for (const m of M.MODELOS) assert.ok(!/grilla|ESC|RAW/i.test(m.nombre));
});

test('modelo de un perfil: perfiles viejos sin «modelo» siguen funcionando', () => {
  assert.equal(M.modeloDePerfil({ modelo: 'everest_v3', codificador: 'grilla' }), 'everest_v3');
  assert.equal(M.modeloDePerfil({ codificador: 'grilla' }), 'everest_v4');
  assert.equal(M.modeloDePerfil({ codificador: 'punto_libre' }), 'index_v5');
  assert.equal(M.modeloDePerfil({}), 'everest_v4');
  assert.equal(M.modeloDePerfil(null), 'everest_v4');
});

test('el nombre de la impresora de Windows sugiere el modelo', () => {
  assert.equal(M.modeloDeNombre('Index Everest-D V3'), 'everest_v3');
  assert.equal(M.modeloDeNombre('Index Braille ABIndex Everest-D V4'), 'everest_v4');
  assert.equal(M.modeloDeNombre('Braille Index (Editor Braille)'), null);
  assert.equal(M.modeloDeNombre(''), null);
});
