/* Modelos de impresora Index que reconoce el programa. La Everest-D V3 y la V4 usan el
   mismo formato de impresión; la V5 usa otro. El perfil guarda el id del modelo.
   Funciona en el navegador (window.Modelos) y en Node (require). */
(function (raiz) {
  'use strict';

  const MODELOS = [
    { id: 'everest_v3', nombre: 'Index Everest-D V3', codificador: 'grilla', patron: /V3/i },
    { id: 'everest_v4', nombre: 'Index Everest-D V4', codificador: 'grilla', patron: /V4/i },
    { id: 'index_v5', nombre: 'Index V5', codificador: 'punto_libre', patron: /V5/i }
  ];
  const PREDETERMINADO = 'everest_v4';

  function buscar(id) {
    return MODELOS.find(m => m.id === id) || null;
  }
  function nombreDe(id) {
    return (buscar(id) || buscar(PREDETERMINADO)).nombre;
  }
  /** Formato de impresión de un modelo; acepta también un formato ya resuelto ('grilla' / 'punto_libre'). */
  function codificadorDe(id) {
    const m = buscar(id);
    if (m) return m.codificador;
    return id === 'punto_libre' ? 'punto_libre' : 'grilla';
  }
  /** Modelo de un perfil; los perfiles viejos (sin «modelo») se deducen de su codificador. */
  function modeloDePerfil(perfil) {
    if (perfil && buscar(perfil.modelo)) return perfil.modelo;
    return perfil && perfil.codificador === 'punto_libre' ? 'index_v5' : PREDETERMINADO;
  }
  /** Modelo que sugiere el nombre de una impresora de Windows («… Everest-D V3»); null si no dice. */
  function modeloDeNombre(nombre) {
    const m = MODELOS.find(x => x.patron.test(String(nombre || '')));
    return m ? m.id : null;
  }

  const api = { MODELOS, PREDETERMINADO, buscar, nombreDe, codificadorDe, modeloDePerfil, modeloDeNombre };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.Modelos = api;
})(typeof self !== 'undefined' ? self : this);
