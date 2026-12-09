// Signos de puntuación y matemática. Fuentes (CBE / ONCE):
//  [B1] Signografía básica, 2005   [B2] Documento técnico B 2, v3.1   [B5] Signografía matemática, 2007
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const B = require('../web/js/braille_es.js');

const L = B.LETRAS;
const MAY = [4, 6], NUM = [3, 4, 5, 6];
const celdas = t => B.transcribir(t).renglones[0];
const sin = t => B.transcribir(t).sinTranscribir;

// Cada signo suelto: [signo, celdas esperadas, fuente]
const SIGNOS = [
  ['.', [[3]], 'B1 4-1: 3'],
  ['…', [[3], [3], [3]], 'B1 4-1: 3-3-3'],
  ['¿', [[2, 6]], 'B1 4-1: 26'],
  ['!', [[2, 3, 5]], 'B1 4-2: 235'],
  ['«', [[2, 3, 6]], 'B1 4-2: comillas 236'],
  ['»', [[2, 3, 6]], 'B1 4-2: comillas 236'],
  ['‹', [[6], [2, 3, 6]], 'B1 4-2: comillas interiores 6-236'],
  ['[', [[1, 2, 3, 5, 6]], 'B1 4-2: abrir corchete 12356'],
  [']', [[2, 3, 4, 5, 6]], 'B1 4-2: cerrar corchete 23456'],
  ['{', [[5], [1, 2, 3]], 'B1 4-2: abrir llave 5-123'],
  ['}', [[4, 5, 6], [2]], 'B1 4-3: cerrar llave 456-2'],
  ['-', [[3, 6]], 'B1 4-3: guion 36'],
  ['−', [[3, 6]], 'B1 9-1: resta 36'],
  ['–', [[3, 6]], 'B2 6.2: raya 36'],
  ['—', [[3, 6], [3, 6]], 'B1 4-3: raya de diálogo 36-36'],
  ['‒', [[2, 5], [2, 5]], 'B2 12: raya de enumeración 25-25'],
  ['*', [[3, 5]], 'B1 4-3: asterisco 35'],
  ['/', [[6], [2]], 'B1 4-3: barra oblicua 6-2'],
  ['\\', [[5], [3]], 'B1 9-2: barra inversa 5-3'],
  ['|', [[4, 5, 6]], 'B1 9-3: barra vertical 456-0d'],
  ['‖', [[4, 5, 6], [1, 2, 3]], 'B1 9-3: barra vertical doble 456-123'],
  ['@', [[5]], 'B1 9-2: arroba 5'],
  ['&', [[6], [1, 2, 3, 4, 6]], 'B2 12: ampersand 6-12346'],
  ['+', [[2, 3, 5]], 'B1 9-1: suma 235'],
  ['±', [[2, 3, 5], [2, 5], [3, 6]], 'B2 12: más menos 235-25-36'],
  ['×', [[2, 3, 6]], 'B1 9-1: multiplicar 236'],
  ['·', [[6]], 'B2 12: multiplicar (punto) 6-0d'],
  ['÷', [[5], [2]], 'B2 12: dividir 5-2'],
  ['=', [[2, 3, 5, 6]], 'B1 9-1: igualdad 2356'],
  ['≠', [[4, 5], [2, 3, 5, 6]], 'B5 4.3: 45-2356'],
  ['<', [[2, 4, 6]], 'B5 4.2: menor que 246'],
  ['>', [[1, 3, 5]], 'B5 4.2: mayor que 135'],
  ['≤', [[2, 4, 6], [2, 3, 5, 6]], 'B5 4.2: 246-2356'],
  ['≥', [[1, 3, 5], [2, 3, 5, 6]], 'B5 4.2: 135-2356'],
  ['≈', [[4], [2, 3, 5, 6]], 'B5 4.2: aproximadamente igual 4-2356'],
  ['%', [[4, 5, 6], [3, 5, 6]], 'B1 9-1: por ciento 456-356'],
  ['‰', [[4, 5, 6], [3, 5, 6], [3, 5, 6]], 'B1 9-1: por mil 456-356-356'],
  ['°', [[3, 5, 6]], 'B2 14.1: grado 356'],
  ['′', [[1, 2, 5, 6]], 'B2 14.1: minuto 1256'],
  ['″', [[1, 2, 5, 6], [1, 2, 5, 6]], 'B2 14.1: segundo 1256-1256'],
  ['√', [[1, 2, 4, 6], [1, 5, 6]], 'B5 5.3: raíz 1246-156'],
  ['π', [[4], [1, 2, 3, 4]], 'B5 1.2: pi = prefijo griego 4 + p'],
  ['∞', [[6], [1, 2, 5, 6]], 'B5 6: infinito 6-1256'],
  ['€', [[4, 5, 6], [1, 5]], 'B1 10-1: euro 456-15'],
  ['$', [[4, 5, 6], [2, 3, 4]], 'B1 10-1: dólar 456-234'],
  ['¢', [[4, 5], [1, 4]], 'B1 10-1: centavo 45-14'],
  ['£', [[5], [2, 3, 4, 6]], 'B1 10-1: libra 5-2346'],
  ['¥', [[4, 5, 6], [1, 3, 4, 5, 6]], 'B1 10-1: yen 456-13456'],
  ['©', [[1, 2, 6], [4, 6], [1, 4], [3, 4, 5]], 'B1 9-2: 126-46-14-345'],
  ['®', [[1, 2, 6], [4, 6], [1, 2, 3, 5], [3, 4, 5]], 'B1 9-2: 126-46-1235-345']
];
for (const [signo, esperado, fuente] of SIGNOS) {
  test(`signo ${signo} (${fuente})`, () => {
    assert.deepEqual(celdas(signo), esperado);
    assert.deepEqual(sin(signo), []);
  });
}

test('apóstrofo entre letras es 3; comilla simple suelta es interior 6-236 [B1 4-2, 4-3]', () => {
  assert.deepEqual(celdas("d'a"), [L.d, [3], L.a]);
  assert.deepEqual(celdas("'a'"), [[6], [2, 3, 6], L.a, [6], [2, 3, 6]]);
});

test('2 + 3 = 5 [B1 9-1, B5 4.1]', () => {
  assert.deepEqual(celdas('2 + 3 = 5'),
    [NUM, [1, 2], [], [2, 3, 5], [], NUM, [1, 4], [], [2, 3, 5, 6], [], NUM, [1, 5]]);
});

test('sin espacios: 6+2 repite el signo de número tras el operador [B5 4.1: #f+#b]', () => {
  assert.deepEqual(celdas('6+2'), [NUM, [1, 2, 4], [2, 3, 5], NUM, [1, 2]]);
  assert.deepEqual(celdas('6x2'.replace('x', '×')), [NUM, [1, 2, 4], [2, 3, 6], NUM, [1, 2]]);
  assert.deepEqual(celdas('-3'), [[3, 6], NUM, [1, 4]]);
});

test('x² − 4 [B5 2.2: x, 16, #b]', () => {
  assert.deepEqual(celdas('x² − 4'), [L.x, [1, 6], NUM, [1, 2], [], [3, 6], [], NUM, [1, 4, 5]]);
  assert.deepEqual(celdas('x^2'), celdas('x²'));
  assert.deepEqual(celdas('x^n'), [L.x, [1, 6], L.n]);       // B5 5.2: xân
  assert.deepEqual(celdas('x³'), [L.x, [1, 6], NUM, [1, 4]]);
  assert.deepEqual(celdas('x⁻¹'), [L.x, [1, 6], [3, 6], NUM, [1]]); // B5 5.2: xâ-#a
});

test('3/4 y ½ : fracción simple con denominador en posición baja [B2 8.4]', () => {
  // B2: ¾ = #c* (3 normal, 4 en posición baja = 256)
  assert.deepEqual(celdas('3/4'), [NUM, [1, 4], [2, 5, 6]]);
  assert.deepEqual(celdas('½'), [NUM, [1], [2, 3]]);          // B2: ½ = #a;
  assert.deepEqual(celdas('12/9'), [NUM, [1], [1, 2], [3, 5]]);
  // Con tres partes no es fracción: es una fecha
  assert.deepEqual(celdas('1/2/3'), [NUM, [1], [6], [2], NUM, [1, 2], [6], [2], NUM, [1, 4]]);
});

test('50 % [B1 9-1: #e%° → número y 456-356]', () => {
  assert.deepEqual(celdas('50 %'), [NUM, [1, 5], [2, 4, 5], [], [4, 5, 6], [3, 5, 6]]);
  assert.deepEqual(celdas('5%'), [NUM, [1, 5], [4, 5, 6], [3, 5, 6]]);
});

test('45° y °C [B2 14.1: #i>#ahü; B2 14.2: 356-46-14]', () => {
  assert.deepEqual(celdas('45°'), [NUM, [1, 4, 5], [1, 5], [3, 5, 6]]);
  assert.deepEqual(celdas('45 °C'), [NUM, [1, 4, 5], [1, 5], [], [3, 5, 6], MAY, [1, 4]]);
  // «º» delante de C, F o K, o de una cifra, sigue siendo grado; solo (45º) es ordinal [B2 8.3]
  assert.deepEqual(celdas('20ºC'), celdas('20°C'));
  assert.deepEqual(celdas('20 ºC'), celdas('20 °C'));
  assert.deepEqual(celdas("9°18′27″"),
    [NUM, [2, 4], [3, 5, 6], NUM, [1], [1, 2, 5], [1, 2, 5, 6], NUM, [1, 2], [1, 2, 4, 5], [1, 2, 5, 6], [1, 2, 5, 6]]);
});

test('¿Cuánto es 7 × 8? [B1 4-1, B1 9-1]', () => {
  assert.deepEqual(celdas('¿Cuánto es 7 × 8?'),
    [[2, 6], MAY, L.c, L.u, [1, 2, 3, 5, 6], L.n, L.t, L.o, [], L.e, L.s, [],
      NUM, [1, 2, 4, 5], [], [2, 3, 6], [], NUM, [1, 2, 5], [2, 6]]);
  assert.deepEqual(sin('¿Cuánto es 7 × 8? 56.'), []);
});

test('mayor que seguido de la letra o lleva prefijo 5 [B5 1.1 c: a>o = ao@o]', () => {
  assert.deepEqual(celdas('a>o'), [L.a, [1, 3, 5], [5], L.o]);
});

test('raíz, pi e infinito en expresiones [B5 5.3, 1.2, 6]', () => {
  assert.deepEqual(celdas('√x'), [[1, 2, 4, 6], [1, 5, 6], L.x]);   // ëÛx
  assert.deepEqual(celdas('2π'), [NUM, [1, 2], [4], [1, 2, 3, 4]]);
  assert.deepEqual(celdas('x ≠ 3'), [L.x, [], [4, 5], [2, 3, 5, 6], [], NUM, [1, 4]]);
});

test('monedas con número [B1 10-1]', () => {
  assert.deepEqual(celdas('$50'), [[4, 5, 6], [2, 3, 4], NUM, [1, 5], [2, 4, 5]]);
});

test('puntuación en texto corrido', () => {
  assert.deepEqual(celdas('(a) [b] {c}'),
    [[1, 2, 6], L.a, [3, 4, 5], [], [1, 2, 3, 5, 6], L.b, [2, 3, 4, 5, 6], [],
      [5], [1, 2, 3], L.c, [4, 5, 6], [2]]);
  assert.deepEqual(celdas('a...'), [L.a, [3], [3], [3]]);
  assert.deepEqual(sin('Tel. 4-5 © 2024 & Cía @ya "x" «y» ‘z’ – — … ¿? ¡!'), []);
});

test('el carácter § sigue sin transcripción y se avisa', () => {
  assert.deepEqual(sin('§'), ['§']);
});

// ---- Regresiones de la versión 2.0.9 ----
const BAJ = { 1: [2], 2: [2, 3], 3: [2, 5], 4: [2, 5, 6] };

test('fracción seguida de puntuación: la puntuación queda fuera [B2 8.4]', () => {
  const tresCuartos = [NUM, [1, 4], BAJ[4]];
  assert.deepEqual(celdas('3/4'), tresCuartos);
  assert.deepEqual(celdas('¾'), tresCuartos);
  assert.deepEqual(celdas('3/4.'), [...tresCuartos, [3]]);
  assert.deepEqual(celdas('¾.'), [...tresCuartos, [3]]);
  assert.deepEqual(celdas('3/4, luego').slice(0, 5), [...tresCuartos, [2], []]);
  assert.deepEqual(celdas('½,'), [NUM, [1], BAJ[2], [2]]);
  assert.deepEqual(celdas('(3/4)'), [[1, 2, 6], ...tresCuartos, [3, 4, 5]]);
  assert.deepEqual(sin('3/4. 3/4, ½; ¾:'), []);
  // un decimal o una fecha después de la barra no son fracción
  assert.deepEqual(celdas('3/4,5'), [NUM, [1, 4], [6], [2], NUM, [1, 4, 5], [2], [1, 5]]);
});

test('número mixto: la fracción repite el signo de número [CMU 2.4: 3 1/5 = #c#a?]', () => {
  assert.deepEqual(celdas('2½'), [NUM, [1, 2], NUM, [1], BAJ[2]]);
  assert.deepEqual(celdas('3¾'), [NUM, [1, 4], NUM, [1, 4], BAJ[4]]);
  assert.notDeepEqual(celdas('2½'), celdas('21/2'));
  assert.notDeepEqual(celdas('3¾'), celdas('33/4'));
  assert.deepEqual(celdas('21/2'), [NUM, [1, 2], [1], BAJ[2]]);
  assert.deepEqual(celdas('33/4'), [NUM, [1, 4], [1, 4], BAJ[4]]);
  assert.deepEqual(celdas('2½.'), [NUM, [1, 2], NUM, [1], BAJ[2], [3]]);
});

test('ordinales: signo de número, cifras bajas y o/a [B2 8.3: 1.º = 3456-2-135, 2.ª = 3456-23-1]', () => {
  const primero = [NUM, [2], L.o];
  assert.deepEqual(celdas('1.º'), primero);
  assert.deepEqual(celdas('1º'), primero);
  assert.deepEqual(celdas('1º año'), [...primero, [], L.a, L['ñ'], L.o]);
  assert.deepEqual(celdas('1.º año'), celdas('1º año'));
  assert.deepEqual(celdas('2.ª actividad').slice(0, 4), [NUM, [2, 3], L.a, []]);
  assert.deepEqual(celdas('2ª'), [NUM, [2, 3], L.a]);
  assert.deepEqual(celdas('21.º'), [NUM, [2, 3], [2], L.o]);
  assert.deepEqual(celdas('1.er'), [NUM, [2], L.r]);    // B2 8.3: 3456-2-1235
  assert.deepEqual(celdas('3er'), [NUM, [2, 5], L.r]);   // B2 8.3: 3456-25-1235
  assert.deepEqual(sin('1.º año, 2.ª actividad, 3.er grado'), []);
});

test('N.º y otras abreviaturas con letra voladita no son ordinales [B2: n.º = 1345-3-135]', () => {
  assert.deepEqual(celdas('n.º'), [L.n, [3], L.o]);
  assert.deepEqual(celdas('N.º 5'), [MAY, L.n, [3], L.o, [], NUM, [1, 5]]);
  assert.deepEqual(celdas('Nº 5'), [MAY, L.n, L.o, [], NUM, [1, 5]]);
  assert.deepEqual(celdas('M.ª'), [MAY, L.m, [3], L.a]);   // B2: 46-134-3-1
  assert.deepEqual(sin('N.º 5, M.ª'), []);
});

test('grados reales: 45° y 20 °C siguen igual [B2 14.1, 14.2]', () => {
  assert.deepEqual(celdas('45°'), [NUM, [1, 4, 5], [1, 5], [3, 5, 6]]);
  assert.deepEqual(celdas('20 °C'), [NUM, [1, 2], [2, 4, 5], [], [3, 5, 6], MAY, [1, 4]]);
  assert.deepEqual(celdas('9º18′27″'), celdas('9°18′27″'));
});

test('separador decimal: coma, punto o apóstrofo dan 3456-14-2-12 [CMU 2.3, B2 8.1]', () => {
  const esperado = [NUM, [1, 4], [2], [1, 2]];
  assert.deepEqual(celdas('3,2'), esperado);
  assert.deepEqual(celdas('3.2'), esperado);
  assert.deepEqual(celdas('3’2'), esperado);
  assert.deepEqual(celdas("3'2"), esperado);
  assert.deepEqual(celdas('0.125'), [NUM, [2, 4, 5], [2], [1], [1, 2], [1, 5]]);
});

test('agrupación de cifras: punto 3 entre grupos, también si en tinta hay espacios [CMU 2.2, B2 8.1]', () => {
  const esperado = [NUM, [1, 4], [3], [1, 2, 5], [2, 4, 5], [1, 2], [3], [1], [2, 4], [1, 2, 4, 5]];
  assert.deepEqual(celdas('3 802 197'), esperado);                       // CMU 2.2: #c.hjb.aig
  assert.deepEqual(celdas('3 802 197'), esperado);             // espacio no separable
  assert.deepEqual(celdas('3 802 197'), esperado);             // no separable estrecho
  assert.deepEqual(celdas('3.802.197'), esperado);
  assert.deepEqual(celdas('31.720'), [NUM, [1, 4], [1], [3], [1, 2, 4, 5], [1, 2], [2, 4, 5]]);
  assert.deepEqual(celdas('1.234,50'), [NUM, [1], [3], [1, 2], [1, 4], [1, 4, 5], [2], [1, 5], [2, 4, 5]]);
  assert.deepEqual(celdas('1 234,5'), [NUM, [1], [3], [1, 2], [1, 4], [1, 4, 5], [2], [1, 5]]);
  // números sueltos separados por espacio no se juntan
  assert.deepEqual(celdas('2 1/2'), [NUM, [1, 2], [], NUM, [1], BAJ[2]]);
  assert.deepEqual(celdas('12 34'), [NUM, [1], [1, 2], [], NUM, [1, 4], [1, 4, 5]]);
});

test('horas y fechas no cambian', () => {
  assert.deepEqual(celdas('10:30'), [NUM, [1], [2, 4, 5], [2, 5], NUM, [1, 4], [2, 4, 5]]);   // B2 14.3
  assert.deepEqual(celdas('10.30 h'), [NUM, [1], [2, 4, 5], [3], [1, 4], [2, 4, 5], [], L.h]);
  assert.deepEqual(celdas('18/12/2026'),
    [NUM, [1], [1, 2, 5], [6], [2], NUM, [1], [1, 2], [6], [2], NUM, [1, 2], [2, 4, 5], [1, 2], [1, 2, 4]]);
  assert.deepEqual(celdas('18.12.2026'),
    [NUM, [1], [1, 2, 5], [3], [1], [1, 2], [3], [1, 2], [2, 4, 5], [1, 2], [1, 2, 4]]);
  // 18/12 sin año no se convierte en fecha: queda como fracción
  assert.deepEqual(celdas('18/12'), [NUM, [1], [1, 2, 5], [2], [2, 3]]);
});

test('flecha →: sin signo único en las referencias; se omite y se avisa', () => {
  assert.deepEqual(celdas('A → B'), [MAY, L.a, [], [], MAY, L.b]);
  assert.deepEqual(sin('A → B'), ['→']);
});
