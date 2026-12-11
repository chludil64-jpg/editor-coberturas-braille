/* Pestaña Ver → «Para quien no lee braille»: quitar el PDF de fondo y mostrar, sobre cada cuadro braille,
   el texto en tinta que transcribe, en el lugar del texto impreso que cubre. Sirve también con una
   disposición importada en otro proyecto: cada cuadro trae su texto y su posición en tinta. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  if (!App.grupoCinta) return;
  App.ui.textoTinta = false;

  function marcar() {
    $('btn-fondo-pdf').setAttribute('aria-pressed', String(App.ui.vista === 'boleta'));
    $('btn-texto-tinta').setAttribute('aria-pressed', String(!!App.ui.textoTinta));
  }
  function alternarFondo() {
    App.ui.vista = App.ui.vista === 'boleta' ? 'puntos' : 'boleta';
    if ($('vista')) $('vista').value = App.ui.vista;
    marcar(); App.Lienzo.dibujar();
    App.anunciar(App.ui.vista === 'boleta' ? 'PDF de fondo visible.' : 'PDF de fondo oculto: se ven solo los puntos.');
  }
  function alternarTinta() {
    App.ui.textoTinta = !App.ui.textoTinta;
    marcar(); App.Lienzo.dibujar();
    const n = ((App.pagina() || {}).cuadros || []).filter(c => String(c.texto || '').trim()).length;
    App.anunciar(App.ui.textoTinta ? `Texto en tinta visible sobre ${n} cuadro(s) braille.` : 'Texto en tinta oculto.');
  }
  App.grupoCinta('ver', 'Para quien no lee braille', [
    App.botonCinta({ id: 'btn-fondo-pdf', texto: 'Fondo PDF', icono: 'image',
      titulo: 'Muestra u oculta el PDF de fondo (los puntos braille y los dibujos quedan)', alClic: alternarFondo }),
    App.botonCinta({ id: 'btn-texto-tinta', texto: 'Texto en tinta', icono: 'type',
      titulo: 'Escribe sobre cada cuadro braille el texto que transcribe, en el lugar del texto impreso que cubre',
      alClic: alternarTinta })
  ]);
  if ($('vista')) $('vista').addEventListener('change', marcar);
  marcar();
  App.VerTinta = { alternarFondo, alternarTinta };
})();
