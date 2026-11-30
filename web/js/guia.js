/* Guía de uso: botón en Archivo > Programa y enlace en la ayuda F1. Abre /guia/ en una pestaña nueva
   (la guía es una página aparte, con capturas, que el servidor local entrega desde web/guia/). */
(function () {
  'use strict';
  const App = window.App, $ = id => document.getElementById(id);
  const URL_GUIA = '/guia/';
  const abrir = () => { window.open(URL_GUIA, '_blank', 'noopener'); };

  if (App && App.botonCinta) {
    const g = document.querySelector('#cinta-panel-archivo [aria-label="Programa"] .cinta-grupo-cuerpo');
    if (g) {
      const b = App.botonCinta({ id: 'btn-guia', texto: 'Guía de uso', icono: 'book-open',
        titulo: 'Abrir la guía de uso, con capturas y paso a paso (se abre en una pestaña nueva)', alClic: abrir });
      g.insertBefore(b, g.querySelector('#btn-actualizar, #btn-atajos, #btn-salir'));
      if (window.Iconos) window.Iconos.aplicar(g);
    }
  }

  // Enlace en la ayuda de atajos (F1).
  const ayuda = $('dlg-atajos');
  if (ayuda && !$('ayuda-guia')) {
    const enlace = document.createElement('a');
    enlace.id = 'ayuda-guia';
    enlace.href = URL_GUIA;
    enlace.target = '_blank';
    enlace.rel = 'noopener';
    enlace.textContent = 'Guía de uso (se abre en una pestaña nueva)';
    const p = document.createElement('p');
    p.className = 'nota';
    p.append(document.createTextNode('¿Primera vez? Leé la '), enlace, document.createTextNode('.'));
    const primero = ayuda.querySelector('.tabla-atajos');
    if (primero) primero.before(p);
    else ayuda.firstElementChild.append(p);
  }
  App.Guia = { abrir };
})();
