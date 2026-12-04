/* Geometría editable en mm. Las tablas de ciclos se ajustarán con muestras impresas. */
(function (raiz) {
  'use strict';
  const LINEAS = Object.freeze({
    continua: [1],
    punteada: [1, 0, 0, 0],                 // puntos sueltos: 1 punto y 3 huecos
    rayada: [1, 1, 1, 1, 0, 0],             // trazos: 4 puntos y 2 huecos
    puntoraya: [1, 1, 1, 1, 0, 0, 1, 0, 0], // trazo, hueco, punto, hueco (rutas)
    ninguna: [0]
  });
  const RELLENOS = Object.freeze({ ninguno: 0, reticula: 3, horizontales: 3, diagonales: 3, disperso: 4 });
  const CAPAS = ['referencia', 'dibujo', 'rotulos', 'claves'];
  const red = n => Math.round(n * 1000) / 1000;
  const par = q => [Number(q[0]) || 0, Number(q[1]) || 0];
  const copiar = o => JSON.parse(JSON.stringify(o));

  function crearObjeto(tipo, datos) {
    const d = datos || {};
    return Object.assign({ id: null,
      tipo, nombre: tipo, capa: 'dibujo', rotacion: 0, bloqueado: false, oculto: false,
      grupo: null, orden: 0, linea: 'continua', relleno: 'ninguno',
      x: 0, y: 0, ancho: 0, alto: 0, vertices: [], puntos: [], borrados: [], cerrado: false }, copiar(d));
  }
  function migrarTrazos(pagina) {
    pagina.objetos = pagina.objetos || [];
    for (const t of pagina.trazos || []) {
      if (pagina.objetos.some(o => o.id === t.id)) continue;
      pagina.objetos.push(crearObjeto('puntos', { id: t.id, nombre: t.nombre || 'Puntos importados',
        capa: 'dibujo', puntos: copiar(t.puntos || []), orden: pagina.objetos.length }));
    }
    pagina.trazos = [];
    return pagina;
  }
  function vertices(o) {
    if (o.tipo === 'imagen' || o.tipo === 'referencia') return [[o.x,o.y],[o.x+o.ancho,o.y],[o.x+o.ancho,o.y+o.alto],[o.x,o.y+o.alto]];
    if (o.tipo === 'puntos') return (o.puntos || []).map(par);
    if (o.tipo === 'punto') return [[o.x, o.y]];
    if (o.tipo === 'linea' || o.tipo === 'polilinea' || o.tipo === 'poligono') return (o.vertices || []).map(par);
    const x = o.x, y = o.y, w = o.ancho, h = o.alto;
    if (o.tipo === 'rectangulo') return [[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
    if (o.tipo === 'elipse') {
      const a = [];
      for (let i = 0; i < 72; i++) {
        const ang = i * Math.PI / 36;
        a.push([x+w/2 + w/2*Math.cos(ang), y+h/2 + h/2*Math.sin(ang)]);
      }
      return a;
    }
    return [];
  }
  function centro(o) {
    const v = vertices(o);
    if (!v.length) return [o.x || 0, o.y || 0];
    let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
    for(const q of v){x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1]);}
    return [(x0+x1)/2,(y0+y1)/2];
  }
  function geometria(o) {
    const v=vertices(o),ang = (o.rotacion || 0) * Math.PI / 180;
    if(!ang)return v;
    const c = centro(o);
    return v.map(q => [red(c[0]+(q[0]-c[0])*Math.cos(ang)-(q[1]-c[1])*Math.sin(ang)),
      red(c[1]+(q[0]-c[0])*Math.sin(ang)+(q[1]-c[1])*Math.cos(ang))]);
  }
  function caja(o) {
    const v = geometria(o);
    if (!v.length) return { x0:0,y0:0,x1:0,y1:0,ancho:0,alto:0 };
    let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
    for(const q of v){x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1]);}
    return { x0,y0,x1,y1,ancho:red(x1-x0),alto:red(y1-y0) };
  }
  function mover(o, dx, dy) {
    const n=copiar(o);
    n.borrados=(n.borrados||[]).map(q=>[red(q[0]+dx),red(q[1]+dy),q[2]]);
    if (['puntos','linea','polilinea','poligono'].includes(n.tipo)) {
      const k=n.tipo==='puntos'?'puntos':'vertices';
      n[k]=(n[k]||[]).map(q=>[red(q[0]+dx),red(q[1]+dy)]);
    } else { n.x=red((n.x||0)+dx); n.y=red((n.y||0)+dy); }
    return n;
  }
  /* Transformación afín alrededor de UN pivote: m=[a,b,c,d] con x'=a·x+c·y, y'=b·x+d·y (relativos al pivote).
     Polilíneas, polígonos y puntos se «hornean» en los vértices; rectángulo/elipse/imagen conservan
     su tipo si la transformación es una semejanza (giro, espejo, escala pareja) y, si no, pasan a polígono. */
  const EPS=1e-9, GEOM=['puntos','linea','polilinea','poligono'];
  function centroConjunto(lista){
    let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
    for(const o of lista||[]){const b=caja(o);if(b.ancho===0&&b.alto===0&&!vertices(o).length)continue;x0=Math.min(x0,b.x0);y0=Math.min(y0,b.y0);x1=Math.max(x1,b.x1);y1=Math.max(y1,b.y1);}
    return x0===Infinity?[0,0]:[(x0+x1)/2,(y0+y1)/2];
  }
  function transformar(o, m, pivote) {
    const n=copiar(o), [a,b,c,d]=m, det=a*d-b*c, s=Math.sqrt(Math.abs(det))||1;
    const p=pivote||centroConjunto([o]);
    const pt=q=>[red(p[0]+a*(q[0]-p[0])+c*(q[1]-p[1])), red(p[1]+b*(q[0]-p[0])+d*(q[1]-p[1]))];
    n.borrados=(n.borrados||[]).map(q=>{const r=pt(q);return [r[0],r[1],q[2]*s];});
    if(GEOM.includes(n.tipo)||n.tipo==='punto'){
      if(n.tipo==='punto'){const r=pt([n.x||0,n.y||0]);n.x=r[0];n.y=r[1];return n;}
      const k=n.tipo==='puntos'?'puntos':'vertices';
      n[k]=geometria(o).map(pt); n.rotacion=0; return n;
    }
    // rectángulo, elipse, imagen, referencia: caja con centro y giro propios
    const w=n.ancho||0,h=n.alto||0,C=pt([(n.x||0)+w/2,(n.y||0)+h/2]);
    const rot=n.rotacion||0, esImg=n.tipo==='imagen';
    const sim=Math.abs(a*a+b*b-(c*c+d*d))<=EPS*(a*a+b*b+c*c+d*d+1)&&Math.abs(a*c+b*d)<=EPS*(a*a+b*b+1);
    const poner=(w2,h2,rot2)=>{n.ancho=red(w2);n.alto=red(h2);n.x=red(C[0]-w2/2);n.y=red(C[1]-h2/2);n.rotacion=red(((rot2%360)+360)%360);return n;};
    if(sim){
      const th=Math.atan2(b,a)*180/Math.PI, flip=det<0;
      if(flip&&esImg){n.espejoY=!n.espejoY;}
      return poner(w*s,h*s,flip?th-rot:th+rot);
    }
    const axial=Math.abs(b)<=EPS&&Math.abs(c)<=EPS, r2=((rot%180)+180)%180;
    if(axial&&(Math.abs(r2)<EPS||Math.abs(r2-90)<EPS)){
      const girado=Math.abs(r2-90)<EPS, sx=girado?d:a, sy=girado?a:d;  // escala sobre los ejes locales
      if(esImg){ if(a<0)n[girado?'espejoY':'espejoX']=!n[girado?'espejoY':'espejoX']; if(d<0)n[girado?'espejoX':'espejoY']=!n[girado?'espejoX':'espejoY']; }
      return poner(w*Math.abs(sx),h*Math.abs(sy),rot);
    }
    if(esImg){ // imagen con deformación oblicua: se aproxima con una semejanza
      const th=Math.atan2(b,a)*180/Math.PI, flip=det<0; if(flip)n.espejoY=!n.espejoY;
      return poner(w*s,h*s,flip?th-rot:th+rot);
    }
    if(n.tipo==='referencia'){const th=Math.atan2(b,a)*180/Math.PI;return poner(w*s,h*s,det<0?th-rot:th+rot);}
    const v=geometria(o).map(pt), q=crearObjeto('poligono',Object.assign({},n,{tipo:'poligono',vertices:v,rotacion:0,x:0,y:0,ancho:0,alto:0}));
    return q;
  }
  const rad=g=>g*Math.PI/180;
  function escalar(o, sx, sy, origen) { return transformar(o,[sx,0,0,sy],origen||centroConjunto([o])); }
  function rotar(o, grados, pivote) {
    const t=rad(grados),cs=Math.cos(t),sn=Math.sin(t);
    return transformar(o,[Math.abs(cs)<1e-12?0:cs,Math.abs(sn)<1e-12?0:sn,Math.abs(sn)<1e-12?0:-sn,Math.abs(cs)<1e-12?0:cs],pivote||centroConjunto([o]));
  }
  function voltear(o, eje, pivote) {
    return transformar(o,eje==='horizontal'?[-1,0,0,1]:[1,0,0,-1],pivote||centroConjunto([o]));
  }
  const esCerrado=o=>['rectangulo','elipse','poligono'].includes(o.tipo)||(['polilinea','linea'].includes(o.tipo)&&!!o.cerrado);
  /* Aplica linea/relleno a una lista de objetos (grupo o selección). El relleno solo va a formas cerradas. */
  function aplicarEstilo(lista,clave,valor){
    const aplica=o=>clave==='relleno'?esCerrado(o):o.tipo!=='imagen'&&o.tipo!=='referencia'&&o.tipo!=='puntos'&&o.tipo!=='punto';
    const objetos=lista.map(o=>aplica(o)?Object.assign(copiar(o),{[clave]:valor}):o);
    return {objetos,cambiados:lista.filter(aplica).length};
  }
  function valorComun(lista,clave){
    const v=lista.filter(o=>clave!=='relleno'||esCerrado(o)).map(o=>o[clave]);
    return v.length&&v.every(x=>x===v[0])?v[0]:null;
  }
  function pasos(m) { return [m && m.grilla && m.grilla.px || m && m.entrePuntosX || m && m.entrePuntos || 2,
    m && m.grilla && m.grilla.py || m && m.entrePuntosY || m && m.entrePuntos || 2]; }
  function dentro(x,y,v) {
    let ok=false;
    for(let i=0,j=v.length-1;i<v.length;j=i++) {
      if (((v[i][1]>y)!==(v[j][1]>y)) && x < (v[j][0]-v[i][0])*(y-v[i][1])/(v[j][1]-v[i][1])+v[i][0]) ok=!ok;
    }
    return ok;
  }
  function distanciaSegmento(x,y,a,b) {
    const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));
    return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);
  }
  function editarVertice(o,i,p){const n=copiar(o);if(!Array.isArray(n.vertices)||i<0||i>=n.vertices.length)throw Error('Vértice inválido');n.vertices[i]=par(p);return n;}
  function agregarVertice(o,i,p){const n=copiar(o);if(!Array.isArray(n.vertices)||i<0||i>=n.vertices.length)throw Error('Tramo inválido');n.vertices.splice(i+1,0,par(p));return n;}
  function quitarVertice(o,i){const n=copiar(o),min=n.tipo==='poligono'?3:2;if(!n.vertices||n.vertices.length<=min||i<0||i>=n.vertices.length)throw Error('No se puede borrar ese vértice');n.vertices.splice(i,1);return n;}
  function cortarLinea(o,i,p){if(o.tipo!=='polilinea'&&o.tipo!=='linea')throw Error('Elegí una línea abierta');const a=agregarVertice(o,i,p),primero=copiar(a),segundo=copiar(a);primero.tipo=segundo.tipo='polilinea';primero.vertices=a.vertices.slice(0,i+2);segundo.vertices=a.vertices.slice(i+1);return [primero,segundo];}
  function borrarTramo(o,i){if(!['linea','polilinea'].includes(o.tipo)||i<0||i>=o.vertices.length-1)throw Error('Tramo inválido');const n=o.vertices,partes=[n.slice(0,i+1),n.slice(i+1)].filter(v=>v.length>=2);return partes.map(v=>crearObjeto('polilinea',{...o,vertices:v}));}
  function unirLineas(a,b,tolerancia=3){if(!['linea','polilinea'].includes(a.tipo)||!['linea','polilinea'].includes(b.tipo))throw Error('Elegí dos líneas abiertas');let av=a.vertices.slice(),bv=b.vertices.slice(),pares=[[0,0],[0,1],[1,0],[1,1]].map(([i,j])=>({i,j,d:Math.hypot(av[i?av.length-1:0][0]-bv[j?bv.length-1:0][0],av[i?av.length-1:0][1]-bv[j?bv.length-1:0][1])})).sort((x,y)=>x.d-y.d);const q=pares[0];if(q.d>tolerancia)throw Error('Los extremos están demasiado lejos');if(q.i===0)av.reverse();if(q.j===1)bv.reverse();return crearObjeto('polilinea',{...a,vertices:av.concat(bv.slice(1)),grupo:a.grupo===b.grupo?a.grupo:null});}
  /* ---- Contorno parejo ----
     Elige los puntos de un contorno cerrado recorriendo la forma ideal por longitud de arco: busca una
     separación pareja S (por defecto 2,8 mm), ajusta cada punto a la celda de la grilla de la impresora
     y resuelve la mejor combinación de celdas con programación dinámica (separación casi igual a S y
     poca distancia a la curva). Los vértices que son esquinas (giro de 20° o más) siempre conservan su
     punto y cada lado se reparte de forma pareja entre esquinas. Los tramos que quedan exactamente
     horizontales o verticales se trazan con un punto por celda (2,02 o 2,05 mm): es lo más parejo que
     permite la grilla, porque un paso doble mide 4,1 mm y supera el hueco máximo.
     Campos del objeto (opcionales, un proyecto viejo sin ellos usa los valores por defecto):
     parejo (true por defecto) y separacionParejo (mm, de 2,4 a 3,2; 2,8 por defecto). */
  const PAREJO = Object.freeze({ separacion: 2.8, sepMin: 2.4, sepMax: 3.2, min: 2.3, max: 3.6, lambda: 0.5, emax: 1.25, giro: 20 });
  const usaParejo = o => !!o && o.parejo !== false;
  const sepParejo = o => { const s = Number(o && o.separacionParejo); return Number.isFinite(s) && s > 0 ? Math.min(PAREJO.sepMax, Math.max(PAREJO.sepMin, s)) : PAREJO.separacion; };
  const cacheParejo = new Map();

  function cadena(pts, cerrada) {
    const n = pts.length, m = cerrada ? n : n - 1, cum = [0];
    for (let i = 0; i < m; i++) { const a = pts[i], b = pts[(i + 1) % n]; cum.push(cum[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
    return { pts, cum, L: cum[m], m, cerrada, n };
  }
  function enArco(c, s) {
    let lo = 0, hi = c.m - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (c.cum[mid] <= s) lo = mid; else hi = mid - 1; }
    const a = c.pts[lo], b = c.pts[(lo + 1) % c.n], l = c.cum[lo + 1] - c.cum[lo], t = l ? Math.min(1, Math.max(0, (s - c.cum[lo]) / l)) : 0;
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, lo];
  }
  // Distancia de un punto a la curva, mirando solo los segmentos cercanos al arco s.
  function distCurva(c, x, y, idx) {
    const r = c.m <= 24 ? c.m : Math.ceil(2.6 / (c.L / c.m || 1)) + 1;
    let d = Infinity;
    for (let k = -r; k <= r; k++) {
      let i = idx + k;
      if (c.cerrada) i = ((i % c.m) + c.m) % c.m; else if (i < 0 || i >= c.m) continue;
      const a = c.pts[i], b = c.pts[(i + 1) % c.n], dx = b[0] - a[0], dy = b[1] - a[1];
      const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1)));
      const e = Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy);
      if (e < d) d = e;
    }
    return d;
  }
  function candidatas(c, s, px, py, fijo) {
    if (fijo) return [{ i: fijo[0], j: fijo[1], e: 0 }];
    const q = enArco(c, s), i0 = Math.round(q[0] / px), j0 = Math.round(q[1] / py), lista = [];
    for (let di = -2; di <= 2; di++) for (let dj = -2; dj <= 2; dj++) {
      const e = distCurva(c, (i0 + di) * px, (j0 + dj) * py, q[2]);
      if (e <= PAREJO.emax || (!di && !dj)) lista.push({ i: i0 + di, j: j0 + dj, e });
    }
    lista.sort((a, b) => a.e - b.e);
    return lista.slice(0, 9);
  }
  // Costo de pasar de una celda a la siguiente: parejo respecto de la separación buscada.
  function costoPaso(p, q, Sm, px, py) {
    const d = Math.hypot((p.i - q.i) * px, (p.j - q.j) * py);
    if (d < 1.9) return 1e4;
    let c = (d - Sm) * (d - Sm);
    if (d > PAREJO.max) c += 50 * (d - PAREJO.max);
    return c;
  }
  // Programación dinámica sobre las candidatas de cada punto; devuelve [costo, camino].
  function resolverDP(cand, Sm, px, py, cierra) {
    const n = cand.length, lam = PAREJO.lambda;
    let mejor = null;
    const inicios = cierra ? cand[0] : [cand[0][0]];
    for (const c0 of inicios) {
      let costos = [lam * c0.e * c0.e], previos = [[null]], capaAnterior = [c0];
      const prev = [];
      for (let k = 1; k < n; k++) {
        const act = cand[k], nuevo = [], ref = [];
        for (let a = 0; a < act.length; a++) {
          let m = Infinity, mi = 0;
          for (let b = 0; b < capaAnterior.length; b++) {
            const v = costos[b] + costoPaso(capaAnterior[b], act[a], Sm, px, py);
            if (v < m) { m = v; mi = b; }
          }
          nuevo.push(m + lam * act[a].e * act[a].e); ref.push(mi);
        }
        prev.push(ref); costos = nuevo; capaAnterior = act;
      }
      let fin = 0, mf = Infinity;
      for (let b = 0; b < capaAnterior.length; b++) {
        const v = costos[b] + (cierra ? costoPaso(capaAnterior[b], c0, Sm, px, py) : 0);
        if (v < mf) { mf = v; fin = b; }
      }
      if (!mejor || mf < mejor[0]) {
        const camino = new Array(n); let b = fin;
        for (let k = n - 1; k >= 0; k--) { camino[k] = k === 0 ? c0 : cand[k][b]; if (k > 0) b = prev[k - 1][b]; }
        mejor = [mf, camino];
      }
    }
    return mejor;
  }
  // Tramo entre dos esquinas: ruta celda a celda (Bresenham) cuando queda exacto horizontal o vertical.
  function rectaCeldas(A, B) {
    const ruta = []; let cx = A[0], cy = A[1];
    const dx = Math.abs(B[0] - A[0]), dy = -Math.abs(B[1] - A[1]), sx = A[0] < B[0] ? 1 : -1, sy = A[1] < B[1] ? 1 : -1; let err = dx + dy;
    for (;;) { ruta.push([cx, cy]); if (cx === B[0] && cy === B[1]) break; const e2 = 2 * err; if (e2 >= dy) { err += dy; cx += sx; } if (e2 <= dx) { err += dx; cy += sy; } }
    return ruta;
  }
  function esquinas(v, cerrado) {
    const n = v.length, res = new Array(n).fill(false), lim = Math.cos(PAREJO.giro * Math.PI / 180);
    for (let i = 0; i < n; i++) {
      if (!cerrado && (i === 0 || i === n - 1)) { res[i] = true; continue; }
      const a = v[(i + n - 1) % n], b = v[i], c = v[(i + 1) % n];
      const ux = b[0] - a[0], uy = b[1] - a[1], wx = c[0] - b[0], wy = c[1] - b[1], l = Math.hypot(ux, uy) * Math.hypot(wx, wy);
      res[i] = l > 1e-9 ? (ux * wx + uy * wy) / l < lim : false;
    }
    return res;
  }
  function elipseDensa(o, N) {
    const x = o.x, y = o.y, w = o.ancho, h = o.alto, ang = (o.rotacion || 0) * Math.PI / 180, cx = x + w / 2, cy = y + h / 2, a = [];
    for (let i = 0; i < N; i++) {
      const t = i * 2 * Math.PI / N, ex = w / 2 * Math.cos(t), ey = h / 2 * Math.sin(t);
      a.push([cx + ex * Math.cos(ang) - ey * Math.sin(ang), cy + ex * Math.sin(ang) + ey * Math.cos(ang)]);
    }
    return a;
  }
  /* Círculo y elipse simétricos: el centro se ancla a una celda y se resuelve UN cuadrante (muestreo por
     longitud de arco real, puntos parejos, cada punto en la mejor celda); los otros tres son su reflejo
     en x e y. Así la figura sale idéntica a su espejo, sin puntos duplicados ni grupitos. Los puntos sobre
     los ejes (los 4 extremos) quedan en su propia celda. Sólo con giro 0° o 90° (si no, devuelve null y se
     usa el trazo común). Devuelve { lista, perimetro, caja } o null si la figura es demasiado chica. */
  function elipseSimetrica(o, px, py, S) {
    const rot = ((((o.rotacion || 0) % 180) + 180) % 180);
    if (rot > 1e-6 && Math.abs(rot - 90) > 1e-6) return null;
    const Rx = (rot < 45 ? o.ancho : o.alto) / 2, Ry = (rot < 45 ? o.alto : o.ancho) / 2;
    const cx = o.x + o.ancho / 2, cy = o.y + o.alto / 2, ci = Math.round(2 * cx / px) / 2, cj = Math.round(2 * cy / py) / 2;   // centro en celda o media celda
    const mi = ci % 1 ? 0.5 : 0, mj = cj % 1 ? 0.5 : 0;   // desplazamiento mínimo de un punto respecto de cada eje
    const N = 240, P = [], cum = [0];
    for (let t = 0; t <= N; t++) { const a = t * Math.PI / 2 / N; P.push([Rx * Math.cos(a), Ry * Math.sin(a)]); if (t) cum.push(cum[t - 1] + Math.hypot(P[t][0] - P[t - 1][0], P[t][1] - P[t - 1][1])); }
    const Lq = cum[N], nq0 = Math.round(Lq / S);
    if (nq0 < 2) return null;
    const en = s => { let k = 0; while (k < N - 1 && cum[k + 1] < s) k++; const l = cum[k + 1] - cum[k], f = l ? (s - cum[k]) / l : 0; return [P[k][0] + (P[k + 1][0] - P[k][0]) * f, P[k][1] + (P[k + 1][1] - P[k][1]) * f]; };
    const dCurva = (x, y) => { let d = Infinity; for (let k = 0; k < N; k++) d = Math.min(d, distanciaSegmento(x, y, P[k], P[k + 1])); return d; };
    const intento = nq => {
      const Sm = Lq / nq, cand = [];
      for (let k = 0; k <= nq; k++) {
        const q = en(k * Sm), i0 = Math.round(q[0] / px - mi) + mi, j0 = Math.round(q[1] / py - mj) + mj, l = [];
        for (let di = -2; di <= 2; di++) for (let dj = -2; dj <= 2; dj++) {
          const i = i0 + di, j = j0 + dj;
          if (i < mi || j < mj || (k === 0 && j !== mj) || (k === nq && i !== mi)) continue;   // extremos sobre los ejes; el resto, dentro del cuadrante
          if (k > 0 && k < nq && (i === mi || j === mj)) continue;                           // los ejes son sólo para los extremos
          l.push({ i, j, e: dCurva(i * px, j * py) });
        }
        l.sort((a, b) => a.e - b.e);
        cand.push(l.filter((c, n) => n === 0 || c.e <= PAREJO.emax).slice(0, 7));
      }
      let mejor = null;
      for (const c0 of cand[0]) { const r = resolverDP([[c0]].concat(cand.slice(1)), Sm, px, py, false); if (r && (!mejor || r[0] < mejor[0])) mejor = r; }
      if (!mejor) return null;
      const lista = [], vis = new Set();
      const poner = (i, j, s) => { const c = i + ',' + j; if (!vis.has(c)) { vis.add(c); lista.push({ i, j, s, esq: false }); } };
      const cam = mejor[1].map((q, k) => ({ i: q.i, j: q.j, s: k * Sm })), dd = (a, b) => Math.hypot((a.i - b.i) * px, (a.j - b.j) * py);
      for (let vuelta = 0; vuelta < 40; vuelta++) {   // huecos de más de 3,6 mm: se inserta la celda más cercana a la curva (en el cuadrante, así el reflejo también la lleva)
        let g = -1, gd = PAREJO.max;
        for (let k = 0; k + 1 < cam.length; k++) { const d = dd(cam[k], cam[k + 1]); if (d > gd) { gd = d; g = k; } }
        if (g < 0) break;
        const a = cam[g], b = cam[g + 1]; let mc = null;
        for (let di = -2; di <= 2; di++) for (let dj = -2; dj <= 2; dj++) {
          const c = { i: Math.round((a.i + b.i) / 2 - mi) + mi + di, j: Math.round((a.j + b.j) / 2 - mj) + mj + dj };
          if (c.i < mi || c.j < mj || c.i === mi || c.j === mj || cam.some(r => r.i === c.i && r.j === c.j)) continue;
          const d1 = dd(c, a), d2 = dd(c, b), cost = dCurva(c.i * px, c.j * py) + 3 * Math.max(0, PAREJO.min - Math.min(d1, d2)) + 5 * Math.max(0, Math.max(d1, d2) - PAREJO.max);
          if (!mc || cost < mc.cost) mc = { c, cost, d1, d2 };
        }
        if (!mc || mc.d1 >= gd - 1e-6 || mc.d2 >= gd - 1e-6) break;
        cam.splice(g + 1, 0, { i: mc.c.i, j: mc.c.j, s: (a.s + b.s) / 2 });
      }
      cam.forEach(q => { const s = q.s; poner(ci + q.i, cj + q.j, s); poner(ci - q.i, cj + q.j, 2 * Lq - s); poner(ci - q.i, cj - q.j, 2 * Lq + s); poner(ci + q.i, cj - q.j, 4 * Lq - s); });
      lista.sort((a, b) => a.s - b.s);
      // Puntaje del cierre completo: separación pareja respecto de S y castigo fuerte a los huecos de más de 3,6 mm.
      let costo = 0;
      for (let k = 0; k < lista.length; k++) {
        const a = lista[k], b = lista[(k + 1) % lista.length], d = Math.hypot((a.i - b.i) * px, (a.j - b.j) * py);
        costo += (d - S) * (d - S) + (d > PAREJO.max ? 1000 * (d - PAREJO.max) : 0) + (d < 1.9 ? 1e4 : 0);
      }
      return { lista, costo: costo / lista.length };
    };
    let mejor = null;
    for (let nq = Math.max(2, nq0 - 1); nq <= nq0 + 3; nq++) { const r = intento(nq); if (r && (!mejor || r.costo < mejor.costo)) mejor = r; }
    if (!mejor) return null;
    return { lista: mejor.lista, perimetro: 4 * Lq, caja: { x: ci * px - o.ancho / 2, y: cj * py - o.alto / 2, ancho: o.ancho, alto: o.alto, rotacion: o.rotacion || 0 } };
  }
  /* Devuelve { lista:[{i,j,s,esq}], vistas:Set, perimetro } o null si la forma es demasiado chica. */
  function trazarParejo(o, v, px, py, S) {
    const clave = [o.tipo, o.tipo === 'elipse' ? [o.x, o.y, o.ancho, o.alto, o.rotacion || 0] : v.map(q => q[0] + ',' + q[1]).join(';'), px, py, S].join('|');
    if (cacheParejo.has(clave)) return cacheParejo.get(clave);
    const r = calcularParejo(o, v, px, py, S);
    if (cacheParejo.size > 400) cacheParejo.clear();
    cacheParejo.set(clave, r);
    return r;
  }
  function calcularParejo(o, v, px, py, S) {
    const celda = q => [Math.round(q[0] / px), Math.round(q[1] / py)];
    const k = (i, j) => i + ',' + j, vistas = new Set(), lista = [];
    const marcarCurva = c => { // celdas por las que pasa la curva ideal (para dejar libre el borde del relleno)
      const paso = Math.max(0.4, Math.min(px, py) / 3), n = Math.max(1, Math.ceil(c.L / paso));
      for (let t = 0; t <= n; t++) { const q = enArco(c, Math.min(c.L, c.L * t / n)), ce = celda(q); vistas.add(k(ce[0], ce[1])); }
    };
    const curvaCerrada = c => { // curva lisa: se prueban varias fases iniciales y se queda la más pareja
      const n = Math.round(c.L / S);
      if (n < 4) return null;
      const Sm = c.L / n, fases = 6; let mejor = null;
      for (let f = 0; f < fases; f++) {
        const cand = []; for (let i = 0; i < n; i++) cand.push(candidatas(c, (f * Sm / fases + i * Sm) % c.L, px, py, null));
        const r = resolverDP(cand, Sm, px, py, true);
        if (!mejor || r[0] < mejor.r[0]) mejor = { r, f };
      }
      mejor.r[1].forEach((q, i) => lista.push({ i: q.i, j: q.j, s: (mejor.f * Sm / fases + i * Sm) % c.L, esq: false }));
      lista.sort((a, b) => a.s - b.s);
      marcarCurva(c);
      return afinar(lista, vistas, c.L, px, py);
    };
    if (o.tipo === 'elipse') {
      const sim = elipseSimetrica(o, px, py, S);   // simétrica en x e y si el giro lo permite
      if (sim) { marcarCurva(cadena(elipseDensa(sim.caja, 360), true)); for (const p of sim.lista) vistas.add(k(p.i, p.j)); return { lista: sim.lista, vistas, perimetro: sim.perimetro }; }
      return curvaCerrada(cadena(elipseDensa(o, 360), true));
    }
    // Polígonos y polilíneas cerradas: se parte en las esquinas.
    const esq = esquinas(v, true), nV = v.length, idx = [];
    esq.forEach((e, i) => { if (e) idx.push(i); });
    let perimetro = 0;
    const cumV = [0]; for (let i = 0; i < nV; i++) cumV.push(cumV[i] + Math.hypot(v[(i + 1) % nV][0] - v[i][0], v[(i + 1) % nV][1] - v[i][1]));
    perimetro = cumV[nV];
    if (perimetro <= 0) return null;
    if (!idx.length) return curvaCerrada(cadena(v, true));   // contorno liso, sin esquinas
    // Cada esquina se ancla a una celda, de forma simétrica respecto del centro de la figura, y los lados
    // se trazan entre las celdas ancladas (no entre los vértices ideales): las esquinas siempre tienen su
    // punto y los lados no quedan achatados ni torcidos.
    const mx = v.reduce((s, q) => s + q[0], 0) / nV, my = v.reduce((s, q) => s + q[1], 0) / nV;
    // Centro en celda o media celda; si un vértice cae justo sobre un eje, el centro va en una celda (un punto no se puede partir).
    const cci = v.some(q => Math.abs(q[0] - mx) < 0.01) ? Math.round(mx / px) : Math.round(2 * mx / px) / 2;
    const ccj = v.some(q => Math.abs(q[1] - my) < 0.01) ? Math.round(my / py) : Math.round(2 * my / py) / 2;
    const anclar = (d, cc) => { const a = Math.round(Math.abs(d) * 1e6) / 1e6, r = Math.round(cc + a) - cc; return cc + (d < 0 ? -r : r); };   // depende sólo de |d|: reflejos exactos
    const celdaV = q => [anclar((q[0] - mx) / px, cci), anclar((q[1] - my) / py, ccj)];
    const lados = [];
    for (let t = 0; t < idx.length; t++) {
      const i0 = idx[t], i1 = idx[(t + 1) % idx.length], pts = [v[i0]];
      let j = i0; do { j = (j + 1) % nV; pts.push(v[j]); } while (j !== i1);
      if (idx.length === 1) pts.push(v[i0]);
      const A = celdaV(v[i0]), B = celdaV(pts[pts.length - 1]);
      pts[0] = [A[0] * px, A[1] * py]; pts[pts.length - 1] = [B[0] * px, B[1] * py];
      const c = cadena(pts, false), s0 = cumV[i0], sL = (i1 > i0 ? cumV[i1] : perimetro + cumV[i1]) - s0;
      const lado = { A, B, s0, sL, p: [], hecho: false };   // p: celdas interiores con su fracción f (0 a 1) del lado
      lados.push(lado);
      marcarCurva(c);
      if (c.L < 1e-6) continue;
      // ¿tramo recto que cae exacto en una fila o columna? Un punto por celda.
      let desvio = 0; for (let q = 1; q < pts.length - 1; q++) desvio = Math.max(desvio, distanciaSegmento(pts[q][0], pts[q][1], pts[0], pts[pts.length - 1]));
      if (desvio < 0.3 && (A[0] === B[0] || A[1] === B[1])) {
        const ruta = rectaCeldas(A, B), ex = pts[pts.length - 1][0] - pts[0][0], ey = pts[pts.length - 1][1] - pts[0][1], l2 = ex * ex + ey * ey || 1;
        for (let q = 1; q < ruta.length - 1; q++) lado.p.push({ i: ruta[q][0], j: ruta[q][1], f: Math.min(1, Math.max(0, ((ruta[q][0] * px - pts[0][0]) * ex + (ruta[q][1] * py - pts[0][1]) * ey) / l2)) });
        continue;
      }
      const n = Math.max(1, Math.round(c.L / S));
      if (n < 2) continue;
      const Sm = c.L / n, cand = [candidatas(c, 0, px, py, A)];
      for (let q = 1; q < n; q++) cand.push(candidatas(c, q * Sm, px, py, null));
      cand.push(candidatas(c, c.L, px, py, B));
      const r = resolverDP(cand, Sm, px, py, false);
      for (let q = 1; q < n; q++) lado.p.push({ i: r[1][q].i, j: r[1][q].j, f: q / n });
    }
    // Simetría: si la figura tiene un lado espejo de otro (respecto del centro, en x, en y o en ambos),
    // el lado espejo se obtiene reflejando el ya resuelto, así la figura queda idéntica a su reflejo.
    // Reflejar en x o en y invierte el recorrido del contorno (rev); reflejar en ambos (giro de 180°) lo conserva.
    const espejos = [q => [2 * cci - q[0], q[1]], q => [q[0], 2 * ccj - q[1]], q => [2 * cci - q[0], 2 * ccj - q[1]]];
    espejos[0].rev = espejos[1].rev = true;
    const igual = (a, b) => a[0] === b[0] && a[1] === b[1], nl = lados.length;
    for (let t = 0; t < nl; t++) {
      if (lados[t].hecho) continue;
      lados[t].hecho = true;
      for (const M of espejos) {
        const t2 = lados.findIndex(l => !l.hecho && (M.rev ? igual(l.A, M(lados[t].B)) && igual(l.B, M(lados[t].A)) : igual(l.A, M(lados[t].A)) && igual(l.B, M(lados[t].B))));
        if (t2 < 0) continue;
        const im = lados[t].p.map(q => { const c = M([q.i, q.j]); return { i: c[0], j: c[1], f: M.rev ? 1 - q.f : q.f }; });
        lados[t2].p = M.rev ? im.reverse() : im;
        lados[t2].hecho = true;
      }
    }
    for (const l of lados) {
      lista.push({ i: l.A[0], j: l.A[1], s: l.s0, esq: true });
      for (const q of l.p) lista.push({ i: q.i, j: q.j, s: l.s0 + q.f * l.sL, esq: false });
    }
    const enLista = new Set(lista.map(p => p.i + ',' + p.j));
    return afinar(lista, vistas, perimetro, px, py, espejos.filter(M => lista.every(p => { const m = M([p.i, p.j]); return enLista.has(m[0] + ',' + m[1]); })));
  }
  // Limpieza final: sin celdas repetidas, sin grupitos (menos de 2,3 mm) y sin huecos de más de 3,6 mm.
  function afinar(lista, vistas, perimetro, px, py, sim) {
    const d = (a, b) => Math.hypot((a.i - b.i) * px, (a.j - b.j) * py);
    let a = [];
    for (const p of lista) { // celdas repetidas (también al cerrar)
      const ya = a.find(q => q.i === p.i && q.j === p.j);
      if (ya) { ya.esq = ya.esq || p.esq; } else a.push(p);
    }
    for (let vuelta = 0; vuelta < 60 && a.length > 3; vuelta++) {
      let peor = -1, pd = Infinity;
      for (let i = 0; i < a.length; i++) {
        if (a[i].esq) continue;
        const p = a[(i + a.length - 1) % a.length], q = a[(i + 1) % a.length], m = Math.min(d(a[i], p), d(a[i], q));
        if (m < PAREJO.min && d(p, q) <= PAREJO.max && m < pd) { pd = m; peor = i; }
      }
      if (peor < 0) break;
      const quitar = a[peor];
      a.splice(peor, 1);
      for (const M of sim || []) {   // figura simétrica: se quita también el punto espejo
        const m = M([quitar.i, quitar.j]), k = a.findIndex(r => r.i === m[0] && r.j === m[1]);
        if (k >= 0 && !a[k].esq) a.splice(k, 1);
      }
    }
    for (let vuelta = 0; vuelta < 200; vuelta++) { // huecos grandes: se inserta la celda más cercana a la curva
      let g = -1, gd = PAREJO.max;
      for (let i = 0; i < a.length; i++) { const dd = d(a[i], a[(i + 1) % a.length]); if (dd > gd) { gd = dd; g = i; } }
      if (g < 0) break;
      const p = a[g], q = a[(g + 1) % a.length], mx = (p.i + q.i) / 2, my = (p.j + q.j) / 2;
      // Figura simétrica: el hueco espejo se rellena con la celda espejo (y no se usan celdas sobre el eje, que no tienen reflejo distinto).
      const hueco = M => { const p2 = M.rev ? M([q.i, q.j]) : M([p.i, p.j]), q2 = M.rev ? M([p.i, p.j]) : M([q.i, q.j]), k = a.findIndex(r => r.i === p2[0] && r.j === p2[1]); return k >= 0 && a[(k + 1) % a.length].i === q2[0] && a[(k + 1) % a.length].j === q2[1] ? k : -1; };
      const gemelos = (sim || []).map(M => ({ M, k: hueco(M) })).filter(x => x.k >= 0 && x.k !== g);
      let mejor = null, simetrico = true;
      for (let intento = 0; intento < 2 && !mejor; intento++, simetrico = false) for (let di = -2; di <= 2; di++) for (let dj = -2; dj <= 2; dj++) {
        const c = { i: Math.round(mx) + di, j: Math.round(my) + dj };
        if (a.some(r => r.i === c.i && r.j === c.j)) continue;
        if (simetrico && gemelos.some(x => { const m = x.M([c.i, c.j]); return (m[0] === c.i && m[1] === c.j) || a.some(r => r.i === m[0] && r.j === m[1]); })) continue;
        const d1 = d(c, p), d2 = d(c, q), e = distanciaSegmento(c.i * px, c.j * py, [p.i * px, p.j * py], [q.i * px, q.j * py]);
        const cost = e + 3 * Math.max(0, PAREJO.min - Math.min(d1, d2)) + 5 * Math.max(0, Math.max(d1, d2) - PAREJO.max);
        if (!mejor || cost < mejor.cost) mejor = { c, cost };
      }
      if (!mejor || d(mejor.c, p) >= gd - 1e-6 || d(mejor.c, q) >= gd - 1e-6) break;
      let sq = q.s; if (g === a.length - 1) sq += perimetro;
      a.splice(g + 1, 0, { i: mejor.c.i, j: mejor.c.j, s: ((p.s + sq) / 2) % perimetro, esq: false });
      for (const x of gemelos) {
        const m = x.M([mejor.c.i, mejor.c.j]), k = hueco(x.M);
        if (k < 0 || a.some(r => r.i === m[0] && r.j === m[1])) continue;
        const a2 = a[k], b2 = a[(k + 1) % a.length]; let sb = b2.s; if (k === a.length - 1) sb += perimetro;
        a.splice(k + 1, 0, { i: m[0], j: m[1], s: ((a2.s + sb) / 2) % perimetro, esq: false });
      }
    }
    a.sort((x, y) => x.s - y.s);
    for (const p of a) vistas.add(p.i + ',' + p.j);
    return { lista: a, vistas, perimetro };
  }
  /* Con grilla de impresora: el contorno se traza celda por celda (Bresenham) en la misma grilla
     donde se imprime, así sigue la forma sin escalones dobles ni huecos (todas las celdas
     vecinas quedan a 2,05, 2,02 o 2,88 mm: la proporción de pasos diagonales la fija la pendiente).
     Las líneas discontinuas se miden por distancia real en mm, no por cantidad de celdas: cada
     unidad del ciclo equivale a un paso de grilla en la dirección del tramo, y los extremos de
     cada trazo se ajustan a la celda más cercana a su posición ideal. Los vértices conservan su
     punto. El relleno deja libre una celda alrededor del contorno. */
  function aGrilla(o,v,cerrado,ciclo,px,py) {
    const celdas=[], emitidas=new Set(), vistas=new Set(), clave=(i,j)=>i+','+j;
    const n=ciclo.length, continuo=ciclo.every(x=>x), vacio=!ciclo.some(x=>x);
    const emitir=(i,j)=>{ const c=clave(i,j); if(!emitidas.has(c)){ emitidas.add(c); celdas.push([i,j]); } };
    let fase=0;
    const tramos=v.length-(cerrado?0:1);
    // Contorno parejo: formas cerradas (elipse, polígono, polilínea cerrada, rectángulo).
    const pj=cerrado&&v.length>=3&&usaParejo(o)?trazarParejo(o,v,px,py,sepParejo(o)):null;
    if(pj) {
      for(const c of pj.vistas) vistas.add(c);
      const L=pj.lista, N=L.length, P=pj.perimetro;
      if(continuo) for(const p of L) emitir(p.i,p.j);
      else if(!vacio) {
        // El patrón se mide en mm sobre el perímetro (una unidad ≈ un paso de grilla) y cada trazo
        // arranca y termina en el punto elegido más cercano a su posición ideal.
        const U=(px+py)/2;
        const cercano=q=>{ let m=0,md=Infinity; for(let k=0;k<N;k++){ const e=Math.abs(L[k].s-q); if(e<md-1e-9){md=e;m=k;} } return m; };
        for(let K=0;K*U<P;K++) {
          if(!ciclo[K%n]) continue;
          let K1=K+1; while(ciclo[K1%n]&&K1<K+n) K1++;
          const a=K*U, b=Math.min(K1*U,P);
          if(K1-K<=1) { const p=L[cercano((a+b)/2)]; emitir(p.i,p.j); }
          else { const i0=cercano(a), i1=cercano(b); for(let k=i0;k<=i1;k++) emitir(L[k].i,L[k].j); }
          K=K1;
        }
        for(const p of L) if(p.esq) emitir(p.i,p.j);   // las esquinas conservan su punto
      }
    }
    for(let t=0;t<(pj?0:tramos);t++) {
      const a=v[t], b=v[(t+1)%v.length];
      const x0=Math.round(a[0]/px), y0=Math.round(a[1]/py), x1=Math.round(b[0]/px), y1=Math.round(b[1]/py);
      const ruta=[];
      { let cx=x0, cy=y0; const dx=Math.abs(x1-x0), dy=-Math.abs(y1-y0), sx=x0<x1?1:-1, sy=y0<y1?1:-1; let err=dx+dy;
        for(;;) { ruta.push([cx,cy]); if(cx===x1&&cy===y1)break; const e2=2*err; if(e2>=dy){err+=dy;cx+=sx;} if(e2<=dx){err+=dx;cy+=sy;} } }
      for(const [i,j] of ruta) vistas.add(clave(i,j));
      const L=Math.hypot(b[0]-a[0],b[1]-a[1]);
      if(continuo) { for(const [i,j] of ruta) emitir(i,j); continue; }
      if(vacio) continue;
      const ux=L?(b[0]-a[0])/L:1, uy=L?(b[1]-a[1])/L:0;
      const u=1/Math.hypot(ux/px,uy/py), Lu=L/u;
      const arcos=ruta.map(([i,j])=>Math.min(Math.max(((i*px-a[0])*ux+(j*py-a[1])*uy)/u,0),Lu));
      const cercana=q=>{ let m=0,md=Infinity; for(let k=0;k<arcos.length;k++){ const e=Math.abs(arcos[k]-q); if(e<md-1e-9){md=e;m=k;} } return m; };
      for(let K=Math.floor(fase);K<=Math.ceil(fase+Lu);K++) {
        if(!ciclo[((K%n)+n)%n]) continue;
        let K1=K; while(ciclo[(((K1+1)%n)+n)%n] && K1<fase+Lu+n) K1++;   // trazo de K a K1 (en unidades)
        if(K1>=fase-0.5 && K<=fase+Lu+0.5) {
          const i0=cercana(Math.max(K-fase,0)), i1=cercana(Math.min(K1-fase,Lu));
          for(let k=i0;k<=i1;k++) emitir(ruta[k][0],ruta[k][1]);
        }
        K=K1;
      }
      if(t>0||cerrado) emitir(x0,y0);   // las esquinas conservan su punto
      fase+=Lu;
    }
    // Las celdas del contorno (aunque la línea sea punteada) marcan el borde para el relleno.
    const salida=celdas.map(([i,j])=>[red(i*px),red(j*py)]);
    const relleno=RELLENOS[o.relleno]===undefined?'ninguno':o.relleno;
    if (cerrado && relleno!=='ninguno' && v.length>=3) {
      const b=caja(o);
      for(let iy=Math.ceil(b.y0/py);iy<=Math.floor(b.y1/py);iy++) for(let ix=Math.ceil(b.x0/px);ix<=Math.floor(b.x1/px);ix++) {
        let usar=false;
        if(relleno==='reticula') usar=ix%3===0&&iy%3===0;
        else if(relleno==='horizontales') usar=iy%3===0;
        else if(relleno==='diagonales') usar=(ix+iy)%3===0;
        else if(relleno==='disperso') usar=iy%4===0 ? ix%4===0 : iy%4===2&&ix%4===2;
        if (!usar || !dentro(ix*px,iy*py,v)) continue;
        let cerca=false;
        for(let di=-1;di<=1&&!cerca;di++) for(let dj=-1;dj<=1;dj++) if(vistas.has(clave(ix+di,iy+dj))){cerca=true;break;}
        if (!cerca) salida.push([red(ix*px),red(iy*py)]);
      }
    }
    return (o.borrados||[]).length?salida.filter(p=>!o.borrados.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<=q[2])):salida;
  }
  function objetoAPuntos(o,m) {
    if (!o || o.oculto) return [];
    if(o.tipo==='referencia')return [];
    if(o.tipo==='imagen') {
      const [px,py]=pasos(m),paso=Math.min(px,py),salida=[];
      const baseW=o.baseAncho||o.ancho,baseH=o.baseAlto||o.alto;
      if(!baseW||!baseH)return salida;
      const ang=(o.rotacion||0)*Math.PI/180,cx=o.x+o.ancho/2,cy=o.y+o.alto/2;
      const llevar=p=>{
        let xx=p[0]/baseW,yy=p[1]/baseH;
        if(o.espejoX)xx=1-xx;if(o.espejoY)yy=1-yy;
        const x=o.x+xx*o.ancho-cx,y=o.y+yy*o.alto-cy;
        return [red(cx+x*Math.cos(ang)-y*Math.sin(ang)),red(cy+x*Math.sin(ang)+y*Math.cos(ang))];
      };
      if(o.mapaCapa){
        const estilo=o.estiloMapa||'continua', ciclo=estilo==='ultrafina'?[1,0,0]:estilo==='punteada'?[1,0]:LINEAS[estilo]||LINEAS.continua;
        for(const linea of o.polilineas||[]){const v=linea.map(llevar);let arco=0;
          for(let i=0;i<v.length-1;i++){const a=v[i],b=v[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(l/paso));
            for(let j=0;j<=n;j++)if(ciclo[Math.floor((arco+j*l/n)/paso)%ciclo.length])salida.push([red(a[0]+(b[0]-a[0])*j/n),red(a[1]+(b[1]-a[1])*j/n)]);arco+=l;}}
        for(const p of o.simbolos||[]){const q=llevar(p);salida.push(q);if(estilo==='cuadradito')for(const d of [[px,0],[-px,0],[0,py],[0,-py]])salida.push([red(q[0]+d[0]),red(q[1]+d[1])]);}
        if(o.mascara&&estilo!=='sin-relleno'){
          const mask=o.mascara,ang=-(o.rotacion||0)*Math.PI/180,cx=o.x+o.ancho/2,cy=o.y+o.alto/2;
          const x0=Math.min(...geometria(o).map(q=>q[0])),x1=Math.max(...geometria(o).map(q=>q[0]));
          const y0=Math.min(...geometria(o).map(q=>q[1])),y1=Math.max(...geometria(o).map(q=>q[1]));
          const cada=estilo==='reticula8'?4:3;
          for(let iy=Math.ceil(y0/py);iy<=Math.floor(y1/py);iy++)for(let ix=Math.ceil(x0/px);ix<=Math.floor(x1/px);ix++){
            const usar=estilo==='reticula6'||estilo==='reticula8'?ix%cada===0&&iy%cada===0:estilo==='horizontales'?iy%3===0:estilo==='diagonales'?(ix+iy)%3===0:estilo==='disperso'?iy%4===0&&ix%4===0:false;
            if(!usar)continue;const x=ix*px-cx,y=iy*py-cy,rx=cx+x*Math.cos(ang)-y*Math.sin(ang),ry=cy+x*Math.sin(ang)+y*Math.cos(ang);
            let u=(rx-o.x)/o.ancho,v=(ry-o.y)/o.alto;if(o.espejoX)u=1-u;if(o.espejoY)v=1-v;
            const mx=Math.floor(u*mask.W),my=Math.floor(v*mask.H);if(mx<0||my<0||mx>=mask.W||my>=mask.H)continue;
            const row=mask.filas[my]||[];if(row.some(r=>mx>=r[0]&&mx<=r[1]))salida.push([red(ix*px),red(iy*py)]);
          }
        }
        return salida;
      }
      for(const linea of o.polilineas||[]){
        const v=linea.map(llevar);let distancia=0,ciclo=LINEAS[o.linea]||LINEAS.continua;
        for(let i=0;i<v.length-1;i++){
          const a=v[i],b=v[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);
          const n=Math.max(1,Math.ceil(l/paso));
          for(let j=0;j<=n;j++)if(ciclo[Math.round((distancia+j*l/n)/paso)%ciclo.length])salida.push([red(a[0]+(b[0]-a[0])*j/n),red(a[1]+(b[1]-a[1])*j/n)]);
          distancia+=l;
        }
        if(o.relleno&&o.relleno!=='ninguno'&&v.length>2&&Math.hypot(v[0][0]-v.at(-1)[0],v[0][1]-v.at(-1)[1])<paso){
          const b={x0:Math.min(...v.map(p=>p[0])),x1:Math.max(...v.map(p=>p[0])),y0:Math.min(...v.map(p=>p[1])),y1:Math.max(...v.map(p=>p[1]))};
          for(let iy=Math.ceil(b.y0/py);iy<=Math.floor(b.y1/py);iy++)for(let ix=Math.ceil(b.x0/px);ix<=Math.floor(b.x1/px);ix++){
            const usar=o.relleno==='reticula'?ix%3===0&&iy%3===0:o.relleno==='horizontales'?iy%3===0:o.relleno==='diagonales'?(ix+iy)%3===0:ix%4===0&&iy%4===0;
            if(usar&&dentro(ix*px,iy*py,v)&&!v.some((p,i)=>distanciaSegmento(ix*px,iy*py,p,v[(i+1)%v.length])<=paso))salida.push([red(ix*px),red(iy*py)]);
          }
        }
      }
      return salida;
    }
    const v=geometria(o), [px,py]=pasos(m), paso=Math.min(px,py), salida=[];
    if (o.tipo==='puntos' || o.tipo==='punto') return v;
    const cerrado=o.tipo==='rectangulo'||o.tipo==='elipse'||o.tipo==='poligono'||!!o.cerrado;
    const ciclo=LINEAS[o.linea]||LINEAS.continua;
    if (m && m.grilla) return aGrilla(o,v,cerrado,ciclo,px,py);
    let distancia=0;
    for(let i=0;i<v.length-(cerrado?0:1);i++) {
      const a=v[i],b=v[(i+1)%v.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);
      const n=Math.max(1,Math.ceil(l/paso));
      for(let j=0;j<(cerrado?n:n+1);j++) {
        const fase=Math.round((distancia+j*l/n)/paso)%ciclo.length;
        if(ciclo[fase]) salida.push([red(a[0]+(b[0]-a[0])*j/n),red(a[1]+(b[1]-a[1])*j/n)]);
      }
      distancia+=l;
    }
    const relleno=RELLENOS[o.relleno]===undefined?'ninguno':o.relleno;
    if (cerrado && relleno!=='ninguno' && v.length>=3) {
      const b=caja(o), nx=Math.floor(b.x1/px),ny=Math.floor(b.y1/py);
      for(let iy=Math.ceil(b.y0/py);iy<=ny;iy++) for(let ix=Math.ceil(b.x0/px);ix<=nx;ix++) {
        let usar=false;
        if(relleno==='reticula') usar=ix%3===0&&iy%3===0;
        else if(relleno==='horizontales') usar=iy%3===0;
        else if(relleno==='diagonales') usar=(ix+iy)%3===0;
        else if(relleno==='disperso') usar=iy%4===0 ? ix%4===0 : iy%4===2&&ix%4===2;
        if (!usar) continue;
        const x=red(ix*px),y=red(iy*py);
        if (!dentro(x,y,v)) continue;
        if (v.some((a,i)=>distanciaSegmento(x,y,a,v[(i+1)%v.length])<=paso+1e-6)) continue;
        salida.push([x,y]);
      }
    }
    return (o.borrados||[]).length?salida.filter(p=>!o.borrados.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<=q[2])):salida;
  }

  /* ---- Formas por arrastre y enderezado ---- */
  /** Vértices de una forma dentro de la caja a-b (la forma llena la caja, como en Word).
      forma: triangulo, cuadrado, rombo, regular (usa `lados`), pentagono, hexagono, octogono, estrella, flecha. */
  const LADOS_FORMA={triangulo:3,pentagono:5,hexagono:6,octogono:8};
  const FORMAS_REGULARES=new Set(['triangulo','cuadrado','pentagono','hexagono','octogono','regular','estrella']);
  function unidadForma(forma,lados){
    const reg=(n,fase)=>{const a=[];for(let i=0;i<n;i++){const t=fase+i*2*Math.PI/n;a.push([Math.cos(t),Math.sin(t)]);}return a;};
    if(forma==='cuadrado')return [[0,0],[1,0],[1,1],[0,1]];
    if(forma==='rombo')return [[.5,0],[1,.5],[.5,1],[0,.5]];
    if(forma==='estrella'){const a=[];for(let i=0;i<10;i++){const t=-Math.PI/2+i*Math.PI/5,r=i%2?0.382:1;a.push([r*Math.cos(t),r*Math.sin(t)]);}return a;}
    if(forma==='flecha')return [[0,.3],[.6,.3],[.6,0],[1,.5],[.6,1],[.6,.7],[0,.7]];
    const n=LADOS_FORMA[forma]||Math.max(3,Math.min(12,Math.round(Number(lados))||5));
    return reg(n,-Math.PI/2);
  }
  function verticesForma(forma,a,b,lados){
    const u=unidadForma(forma,lados);
    let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
    for(const q of u){x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1]);}
    const uw=(x1-x0)||1, uh=(y1-y0)||1;                    // tamaño propio de la forma
    const bx=Math.min(a[0],b[0]),by=Math.min(a[1],b[1]),bw=Math.abs(b[0]-a[0]),bh=Math.abs(b[1]-a[1]);
    if(!FORMAS_REGULARES.has(forma)){                       // rombo y flecha: llenan la caja
      return u.map(q=>[red(bx+(q[0]-x0)/uw*bw),red(by+(q[1]-y0)/uh*bh)]);
    }
    const k=Math.min(bw/uw,bh/uh);                          // UNA sola escala: no deforma
    const ox=bx+(bw-uw*k)/2, oy=by+(bh-uh*k)/2;             // centrada en la caja
    return u.map(q=>[red(ox+(q[0]-x0)*k),red(oy+(q[1]-y0)*k)]);
  }
  /** Con Shift: la caja se vuelve cuadrada (conserva el signo del arrastre). */
  function cajaCuadrada(a,b){const dx=b[0]-a[0],dy=b[1]-a[1],m=Math.max(Math.abs(dx),Math.abs(dy));return [a[0]+(dx<0?-m:m),a[1]+(dy<0?-m:m)];}
  /** Caja final al dibujar rectángulo/elipse.
      Mayúscula fuerza cuadrado/círculo; un arrastre casi cuadrado (≤3 %) se ajusta solo en la elipse.
      Devuelve {fin, ajustado}: `ajustado` true = el ajuste fue automático (hay que anunciarlo). */
  const TOL_CASI_CUADRADO=0.03;
  function cajaForma(forma,ini,fin,shift){
    if(forma==='linea') return {fin,ajustado:false};
    const w=Math.abs(fin[0]-ini[0]), h=Math.abs(fin[1]-ini[1]), m=Math.max(w,h);
    if(!w||!h) return {fin,ajustado:false};
    const casi=(m-w)/m<=TOL_CASI_CUADRADO&&(m-h)/m<=TOL_CASI_CUADRADO;
    if(forma==='elipse'&&(shift||casi)) return {fin:cajaCuadrada(ini,fin).map(red),ajustado:casi&&!shift};
    if(forma!=='elipse'&&shift)        return {fin:cajaCuadrada(ini,fin).map(red),ajustado:false};
    return {fin,ajustado:false};
  }
  /** Ajusta p para que el tramo a-p tenga un ángulo múltiplo de `paso` grados (mismo largo). */
  function ajustarAngulo(a,p,paso){
    const dx=p[0]-a[0],dy=p[1]-a[1],l=Math.hypot(dx,dy);if(!l)return [p[0],p[1]];
    const t=Math.round(Math.atan2(dy,dx)/(paso*Math.PI/180))*paso*Math.PI/180;
    const cx=Math.cos(t),cy=Math.sin(t);
    return [red(a[0]+(Math.abs(cx)<1e-9?0:cx)*l),red(a[1]+(Math.abs(cy)<1e-9?0:cy)*l)];
  }
  /** Si el tramo a-p queda a menos de `umbral` grados de horizontal o vertical, lo endereza (se mueve p). */
  function enderezarPunto(a,p,umbral){
    const dx=p[0]-a[0],dy=p[1]-a[1];if(!dx&&!dy)return [p[0],p[1]];
    const ang=Math.atan2(Math.abs(dy),Math.abs(dx))*180/Math.PI;
    if(ang>0&&ang<umbral)return [p[0],a[1]];
    if(ang<90&&90-ang<umbral)return [a[0],p[1]];
    return [p[0],p[1]];
  }
  /** Endereza los tramos de una lista de vértices que estén a menos de `umbral` grados de horizontal o vertical.
      Devuelve {vertices, cambios}. No mueve un vértice ya fijado por un tramo anterior en el mismo eje. */
  function enderezarVertices(v,umbral,cerrado){
    const w=v.map(q=>[q[0],q[1]]),n=w.length,fx=new Array(n).fill(false),fy=new Array(n).fill(false);let cambios=0;
    const tramos=[];for(let i=0;i<n-1;i++)tramos.push([i,i+1]);if(cerrado&&n>2)tramos.push([0,n-1]);
    for(const [i,j] of tramos){   // i es el ancla y j el que se mueve (en el cierre, el último vértice)
      const dx=w[j][0]-w[i][0],dy=w[j][1]-w[i][1];if(!dx&&!dy)continue;
      const ang=Math.atan2(Math.abs(dy),Math.abs(dx))*180/Math.PI;
      const hor=ang>0&&ang<umbral,ver=ang<90&&90-ang<umbral;
      if(hor){
        if(!fy[j]){w[j][1]=w[i][1];cambios++;}else if(!fy[i]){w[i][1]=w[j][1];cambios++;}else continue;
        fy[i]=fy[j]=true;
      }else if(ver){
        if(!fx[j]){w[j][0]=w[i][0];cambios++;}else if(!fx[i]){w[i][0]=w[j][0];cambios++;}else continue;
        fx[i]=fx[j]=true;
      }
    }
    return {vertices:w.map(q=>[red(q[0]),red(q[1])]),cambios};
  }
  /** Endereza un objeto: tramos de línea/polilínea/polígono; giro casi recto de rectángulo/elipse.
      Devuelve {objeto, cambios}: objeto es una copia y cambios vale 0 si no había nada que enderezar. */
  function enderezar(o,umbral){
    const n=copiar(o);
    if(['linea','polilinea','poligono'].includes(o.tipo)){
      const r=enderezarVertices(geometria(o),umbral,o.tipo==='poligono'||!!o.cerrado);
      if(!r.cambios)return {objeto:n,cambios:0};
      n.vertices=r.vertices;n.rotacion=0;return {objeto:n,cambios:r.cambios};
    }
    if(['rectangulo','elipse'].includes(o.tipo)){
      const rot=((o.rotacion||0)%360+360)%360,m=Math.round(rot/90)*90,d=Math.abs(rot-m);
      if(d>0&&d<umbral){n.rotacion=m%360;return {objeto:n,cambios:1};}
    }
    return {objeto:n,cambios:0};
  }
  const api={ PAREJO,usaParejo,sepParejo,verticesForma,cajaCuadrada,cajaForma,ajustarAngulo,enderezarPunto,enderezarVertices,enderezar,LADOS_FORMA,LINEAS,RELLENOS,CAPAS,crearObjeto,migrarTrazos,mover,escalar,rotar,voltear,transformar,centroConjunto,aplicarEstilo,valorComun,esCerrado,caja,centro,geometria,objetoAPuntos,pasos,editarVertice,agregarVertice,quitarVertice,cortarLinea,borrarTramo,unirLineas,distanciaSegmento };
  if(typeof module!=='undefined'&&module.exports) module.exports=api; else raiz.Objetos=api;
})(typeof self!=='undefined'?self:this);
