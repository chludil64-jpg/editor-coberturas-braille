/* Mide la parejura del contorno: desvío estándar de la distancia entre puntos consecutivos.
   Uso: node tests/medir_contorno.js   (compara «antes» = parejo:false con «después» = parejo por defecto) */
const O = require('../web/js/objetos.js');
const m = { entrePuntos: 2, grilla: { px: 2.05, py: 2.02 } };
const obj = (tipo, d) => O.crearObjeto(tipo, Object.assign({ id: 'x' }, d));
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
function estadistica(p) {
  const d = p.map((q, i) => dist(q, p[(i + 1) % p.length]));
  const media = d.reduce((s, x) => s + x, 0) / d.length;
  const grupitos = p.filter((q, i) => dist(p[(i + p.length - 1) % p.length], p[(i + 1) % p.length]) < 3.0).length; // puntos de «codo» (L): sobran
  return { n: p.length, grupitos, media, sd: Math.sqrt(d.reduce((s, x) => s + (x - media) ** 2, 0) / d.length), min: Math.min(...d), max: Math.max(...d) };
}
const formas = {
  'Círculo 40 mm': () => obj('elipse', { x: 20, y: 20, ancho: 40, alto: 40 }),
  'Elipse 60×30': () => obj('elipse', { x: 20, y: 20, ancho: 60, alto: 30 }),
  'Pentágono': () => obj('poligono', { vertices: O.verticesForma('pentagono', [20, 20], [60, 60]) }),
  'Hexágono': () => obj('poligono', { vertices: O.verticesForma('hexagono', [20, 20], [60, 60]) }),
  'Estrella': () => obj('poligono', { vertices: O.verticesForma('estrella', [20, 20], [70, 70]) })
};
function medir() {
  const filas = [];
  for (const [nombre, f] of Object.entries(formas)) {
    const a = estadistica(O.objetoAPuntos(Object.assign(f(), { parejo: false }), m));
    const d = estadistica(O.objetoAPuntos(f(), m));
    filas.push({ nombre, a, d });
  }
  return filas;
}
if (require.main === module) {
  const t = n => n.toFixed(2);
  console.log('| Forma | Puntos antes | Puntos después | DE antes (mm) | DE después (mm) | Codos (L) antes | Codos después | Mín–máx antes | Mín–máx después |');
  console.log('|---|---|---|---|---|---|---|---|---|');
  for (const { nombre, a, d } of medir())
    console.log(`| ${nombre} | ${a.n} | ${d.n} | ${t(a.sd)} | ${t(d.sd)} | ${a.grupitos} | ${d.grupitos} | ${t(a.min)}–${t(a.max)} | ${t(d.min)}–${t(d.max)} |`);
}
module.exports = { medir, estadistica };
