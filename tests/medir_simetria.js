/* Mide la simetría y la parejura del trazado de formas en la grilla de la impresora.
   Uso: node tests/medir_simetria.js
   - Simetría: cada punto se refleja respecto del centro de la caja de puntos y se mide la distancia al
     punto más cercano del conjunto original (máximo, en mm). Un trazo simétrico da 0.
   - Parejura: desvío estándar de la distancia entre puntos consecutivos y cantidad de pares a menos de 2,3 mm. */
const O = require('../web/js/objetos.js');
const m = { entrePuntos: 2, grilla: { px: 2.05, py: 2.02 } };
const obj = (tipo, d) => O.crearObjeto(tipo, Object.assign({ id: 'x' }, d));
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);

function simetria(p, eje) {
  const k = eje === 'x' ? 0 : 1;
  const lo = Math.min(...p.map(q => q[k])), hi = Math.max(...p.map(q => q[k])), c = (lo + hi) / 2;
  const ref = p.map(q => (eje === 'x' ? [2 * c - q[0], q[1]] : [q[0], 2 * c - q[1]]));
  let max = 0;
  for (const r of ref) max = Math.max(max, Math.min(...p.map(q => dist(q, r))));
  return max;
}
function parejura(p) {
  const d = p.map((q, i) => dist(q, p[(i + 1) % p.length]));
  const media = d.reduce((s, x) => s + x, 0) / d.length;
  return { n: p.length, sd: Math.sqrt(d.reduce((s, x) => s + (x - media) ** 2, 0) / d.length),
    cortos: d.filter(x => x < 2.3).length, min: Math.min(...d), max: Math.max(...d) };
}
function duplicados(p) { return p.length - new Set(p.map(q => q.join(','))).size; }

const formas = {
  'Círculo 40 mm': { f: () => obj('elipse', { x: 20, y: 20, ancho: 40, alto: 40 }), x: true, y: true },
  'Elipse 60×30': { f: () => obj('elipse', { x: 20, y: 20, ancho: 60, alto: 30 }), x: true, y: true },
  'Hexágono 50 mm': { f: () => obj('poligono', { vertices: O.verticesForma('regular', [20, 20], [70, 70], 6) }), x: true, y: true },
  'Triángulo 50 mm': { f: () => obj('poligono', { vertices: O.verticesForma('regular', [20, 20], [70, 70], 3) }), x: true, y: false }
};
function medir() {
  return Object.entries(formas).map(([nombre, d]) => {
    const p = O.objetoAPuntos(d.f(), m);
    return { nombre, ...parejura(p), simX: simetria(p, 'x'), simY: d.y ? simetria(p, 'y') : null, dup: duplicados(p) };
  });
}
if (require.main === module) {
  const t = n => (n === null ? '–' : n.toFixed(2));
  console.log('| Forma | Puntos | Asimetría X (mm) | Asimetría Y (mm) | DE distancias (mm) | Mín–máx (mm) | Pares <2,3 mm | Duplicados |');
  console.log('|---|---|---|---|---|---|---|---|');
  for (const r of medir())
    console.log(`| ${r.nombre} | ${r.n} | ${t(r.simX)} | ${t(r.simY)} | ${t(r.sd)} | ${t(r.min)}–${t(r.max)} | ${r.cortos} | ${r.dup} |`);
}
module.exports = { medir, simetria, parejura, duplicados };
