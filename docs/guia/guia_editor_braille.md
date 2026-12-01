# Guía del Editor Braille

*Guía rápida para usar el programa desde cero. Versión 2.0.3.*

Esta guía es para vos si nunca usaste el programa. No hace falta saber de computación. Los ejemplos usan un PDF de práctica con datos inventados.

## Índice

- [1. Qué es](#1-qué-es)
- [2. Instalar y abrir](#2-instalar-y-abrir)
- [3. Conocer la pantalla](#3-conocer-la-pantalla)
- [4. Tu primer trabajo en 10 minutos](#4-tu-primer-trabajo-en-10-minutos)
- [5. Pestaña Archivo](#5-pestaña-archivo)
- [6. Pestaña Inicio](#6-pestaña-inicio)
- [7. Pestaña Insertar](#7-pestaña-insertar)
- [8. Pestaña Formato](#8-pestaña-formato)
- [9. Pestaña Dibujar](#9-pestaña-dibujar)
- [10. Pestaña Ver](#10-pestaña-ver)
- [11. Pestaña Impresora](#11-pestaña-impresora)
- [12. Atajos de teclado](#12-atajos-de-teclado)
- [13. Problemas frecuentes](#13-problemas-frecuentes)
- [14. Contacto](#14-contacto)

## 1. Qué es

El Editor Braille es un programa para preparar hojas en braille e imprimirlas con la impresora **Index Everest-D V4**. Sirve para dos trabajos:

- **Coberturas braille.** Tenés un papel impreso en tinta (un formulario, una ficha, una plantilla). El programa arma una lámina transparente (acetato) con el mismo texto en braille, justo encima de cada texto impreso.
- **Gráficos y mapas táctiles.** Dibujás líneas, formas y símbolos en relieve de puntos, o traés dibujos de afuera (imágenes, SVG) y los convertís.

Funciona **sin internet**. Se ve en el navegador (Chrome o Edge), pero todo corre en tu computadora y no se sube nada.

> **Para recordar:** primero se prueba en papel común. El acetato es más caro y no se puede corregir.

## 2. Instalar y abrir

Necesitás Windows 10 u 11 y Google Chrome o Microsoft Edge. Para imprimir por USB, la Index conectada y encendida.

1. Descargá el `.zip` desde [ciencia.chubut.gov.ar/app-inclusion/editor-braille](https://www.ciencia.chubut.gov.ar/app-inclusion/editor-braille/).
2. Clic derecho sobre el archivo y **Extraer todo**. Descomprimí **toda** la carpeta «Editor Braille» donde quieras. No lo ejecutes desde dentro del `.zip`.
3. Hacé doble clic en **Editor Braille.exe**. Se abre el navegador con el programa.
4. Para cerrarlo, usá el botón **Cerrar** (pestaña Archivo). Si cerrás solo la pestaña del navegador, el programa sigue prendido.

> **Ojo:** la primera vez Windows puede mostrar «Windows protegió su PC». Es normal: el programa no está firmado. Elegí **Más información** y **Ejecutar de todas formas**.

## 3. Conocer la pantalla

![Pantalla completa del programa con seis zonas marcadas con recuadros numerados: pestañas, cinta de botones, barra de página y zoom, hoja, paneles de la derecha y barra de estado.](img/pantalla_general.png)
*Figura 1. La pantalla del Editor Braille con sus seis zonas numeradas.*

1. **Pestañas.** Archivo, Inicio, Insertar, Formato, Dibujar, Ver e Impresora.
2. **Cinta de botones.** Muestra las acciones de la pestaña elegida.
3. **Barra de página y zoom.** Elegís la página, acercás o alejás y **Ajustar** encaja la hoja.
4. **Hoja.** Es la página real, en milímetros. Puntos negros con recuadro de rayitas: braille. Puntos azules: dibujos. Rojo: lo que tenés elegido. Franja rosada: zona donde la impresora no puede imprimir.
5. **Paneles de la derecha.** Cambian según lo que hagas: opciones de la herramienta, propiedades, páginas y elementos, textos del PDF y cuadros braille.
6. **Barra de estado.** Un mensaje de lo último que pasó, la posición del mouse y el botón **Avisos**.

## 4. Tu primer trabajo en 10 minutos

Vamos a abrir un PDF, pasar sus textos a braille, revisarlo e imprimirlo. Para practicar, usá el PDF de ejemplo `tests/fixtures/plantilla_sintetica.pdf`.

1. **Abrir el PDF.** En **Archivo**, **Abrir PDF** ([[Ctrl+O]]). La hoja aparece con el PDF de fondo.
2. **Elegir los textos.** En el panel **Textos del PDF**, tildá los que querés pasar a braille (o **Elegir todos**). En **Alinear con la tinta** elegí **Izq.**, **Centro** o **Der.**

![Panel Textos del PDF con tres textos detectados, los botones Elegir todos y Ninguno, el selector Alinear con la tinta y el botón Crear cuadros con los elegidos.](img/panel_textos.png)
*Figura 2. El panel «Textos del PDF».*

3. **Crear los cuadros.** Tocá **Crear cuadros con los elegidos**. Cada texto pasa a braille español grado 1.
4. **Acomodarlos.** En **Cuadros braille**, elegí un cuadro. El braille ocupa más lugar que la tinta: si es largo, abreviá el texto o poné un **Ancho máximo** y tocá **Partir en renglones**. Para moverlo, arrastralo o usá las flechas. Para volver a ponerlo sobre el texto impreso, **Ubicar sobre la tinta**.

![Panel Cuadros braille con la lista de cuadros y el editor de un cuadro: texto, vista en braille, posición, alineación con la tinta, mayúsculas y acciones.](img/panel_cuadro.png)
*Figura 3. El editor de un cuadro braille.*

5. **Revisar.** En **Inicio**, **Comprobar**. Se abre la lista de **Avisos**. Un aviso no impide imprimir, pero te dice que algo puede salir mal.

![Avisos abiertos sobre la hoja, con una lista de advertencias sobre la escala, líneas casi paralelas, puntos muy juntos y braille más ancho que el texto impreso.](img/avisos.png)
*Figura 4. La lista de avisos después de apretar «Comprobar».*

6. **Probar en tinta.** En **Archivo**, **PDF 1:1**. Imprimilo al **100 %** en una impresora común y ponelo contra la luz sobre el papel original: los puntos tienen que caer donde corresponde.
7. **Guardar.** [[Ctrl+S]]. El proyecto guarda el PDF, los cuadros y los dibujos.
8. **Preparar la impresora** (solo la primera vez). Conectá la Index por USB y encendela. En **Impresora**, **Preparar impresora**. Si hace falta, tocá **Preparar (Windows pedirá permiso)** y aceptá.

![Ventana Preparar impresora con el resultado de la búsqueda: ya hay una impresora lista en Windows, con el botón Usar esta impresora.](img/dlg_preparar.png)
*Figura 5. La ventana «Preparar impresora».*

9. **Imprimir en papel.** Cargá papel común. **Imprimir…**, elegí la impresora, dejá el formato **Index Everest-D V4**, tildá la casilla de confirmación y **Enviar a la impresora**.

![Ventana Imprimir con el resumen de avisos, el destino, el formato, las copias, la casilla de confirmación y el botón Enviar a la impresora.](img/dlg_imprimir.png)
*Figura 6. La ventana para imprimir.*

10. **Imprimir en acetato.** Cuando el papel calza bien, cargá el acetato y repetí el paso 9.

## 5. Pestaña Archivo

Para abrir, guardar y sacar archivos.

![Cinta de Archivo con los botones Nuevo, Abrir, Guardar, Guardar como, Recuperar copia, Abrir PDF, Abrir .ibe, Disposición, PDF 1:1, PNG, .prn, .ibe, Imprimir, Guía de uso, Actualizar, Atajos, Comentario y Cerrar.](img/cinta_archivo.png)
*Figura 7. La pestaña Archivo.*

- **Nuevo** empieza una hoja A4 en blanco. **Abrir PDF** carga un PDF de fondo (A4, horizontal o vertical).
- **Guardar** ([[Ctrl+S]]) guarda el **proyecto** (`.braille.json`). **Abrir** lo vuelve a abrir.
- El programa guarda solo una copia cada dos minutos. Si se cerró sin guardar, al abrirlo ofrece **Recuperar**. También está en **Recuperar copia**.
- **Disposición** guarda solo los cuadros y dibujos, sin el PDF. Sirve si cambia el PDF: abrís el nuevo e importás la disposición.
- **PDF 1:1** es la hoja de prueba para imprimir en tinta. **PNG**, **.prn** y **.ibe** son otras salidas; si solo querés imprimir, usá **Imprimir…**.
- **Actualizar** busca una versión nueva y **Comentario** abre un correo para escribirnos.

## 6. Pestaña Inicio

Lo que más se usa todos los días.

![Cinta de Inicio con los grupos Portapapeles, Edición, Herramienta, Revisar e Imprimir.](img/cinta_inicio.png)
*Figura 8. La pestaña Inicio.*

- **Cortar**, **Copiar** y **Pegar** funcionan con cuadros, líneas y formas. [[Ctrl+D]] duplica.
- **Deshacer** ([[Ctrl+Z]]) y **Rehacer** ([[Ctrl+Y]]). **Historial** lista todos los pasos y podés volver a cualquiera.
- **Herramienta:** **Elegir y mover** ([[V]]), **Lazo magnético** ([[L]]) y **Medir** ([[M]]).
- **Comprobar** abre los avisos. Usalo siempre antes de imprimir.
- **Imprimir…** abre la ventana de impresión.

## 7. Pestaña Insertar

Para poner cosas nuevas en la hoja.

![Cinta de Insertar con los grupos Braille, Imágenes y mapas, Clave y Símbolos.](img/cinta_insertar.png)
*Figura 9. La pestaña Insertar.*

- **Cuadro braille:** un cuadro vacío. Escribí el texto en el panel de la derecha y mirá los puntos mientras escribís. En el editor también elegís la posición (X, Y en mm), la alineación y las mayúsculas.
- **Imagen de referencia:** un PNG o JPG de fondo para calcar. No se imprime.
- **Importar SVG:** convierte un dibujo vectorial (un mapa, un plano) en contornos de puntos. Elegí ancho y posición, mirá la vista previa y tocá **Importar dibujo**.
- **Imagen a dibujo (vectorizar):** convierte una imagen simple (líneas gruesas, fondo blanco) en contornos editables.
- **Calcar vectores del PDF:** pasa las líneas y recuadros del PDF a puntos.
- **Símbolos táctiles:** norte, escala, escuela, puente, río y otros. El tamaño mínimo es 6 mm.
- **Generar clave:** arma la leyenda con una muestra de cada línea y relleno, con su nombre en braille.

## 8. Pestaña Formato

Páginas nuevas y estilo del dibujo.

![Cinta de Formato con los grupos Página nueva, Estilo del dibujo, Puntos y Plantillas de hoja.](img/cinta_formato.png)
*Figura 10. La pestaña Formato.*

- **Página nueva:** **Horizontal** o **Vertical** suman una hoja A4 en blanco.
- **Estilo de línea:** continua, punteada, rayada, punto y raya. **Relleno táctil:** retícula, horizontales, diagonales o disperso (solo en formas cerradas). Elegilos antes de dibujar o cambialos después en **Propiedades**.
- **Ralear puntos:** quita los puntos de dibujo demasiado juntos. Nunca toca el braille.
- **Plantillas de hoja:** guardan lo que hay en la página para crear páginas nuevas con eso ya puesto.

## 9. Pestaña Dibujar

Para dibujar líneas, formas y mapas en relieve, y corregirlos. Todo se mide en milímetros.

![Cinta de Dibujar con los grupos Elegir, Formas, Mapas, Medir y Corregir.](img/cinta_dibujar.png)
*Figura 11. La pestaña Dibujar.*

1. Elegí la herramienta en la cinta. El panel **Opciones de la herramienta** explica cómo usarla.
2. Dibujá en la hoja. Al terminar, volvé a **Elegir y mover** ([[V]]).

Herramientas principales:

- **Línea, rectángulo, elipse y punto:** arrastrá de un punto a otro (el punto, un clic).
- **Polígono:** elegí la forma (triángulo, hexágono, estrella, flecha…) y arrastrá. Con **Mayús** mantiene la proporción.
- **Polilínea:** un clic en cada vértice. Terminá con **Enter**, doble clic o clic derecho. **Escape** cancela.
- **Mano alzada:** dibujá como con un lápiz.
- **Lazo magnético:** traza un mapa siguiendo los bordes de una imagen de referencia. Cada clic fija un punto; cerrá haciendo clic cerca del primero.
- **Medir:** mide una distancia en mm. No crea nada.
- **Corregir:** **Editar vértices**, **Borrar línea**, **Tijera** (corta en dos), **Goma** y **Unir líneas**. Todo se puede deshacer.

> **Consejo:** las líneas casi rectas se enderezan solas, para que no se vean escalonadas. En el mismo panel podés activar **Separar el dibujo del braille** y el modo **Mapa táctil**, que deja 6 mm libres alrededor del braille.

## 10. Pestaña Ver

Cambia cómo se ve la hoja, sin cambiar lo que se imprime.

![Cinta de Ver con la opacidad del fondo, la vista, marcar texto en tinta y las capas visibles.](img/cinta_ver.png)
*Figura 12. La pestaña Ver.*

- **Opacidad del fondo:** aclara u oscurece el PDF para ver mejor los puntos.
- **Vista:** **Puntos sobre el fondo** o **Solo puntos** (lo que se va a imprimir).
- **Capas visibles:** referencia, dibujo, rótulos y claves. Una capa oculta **no se imprime**.
- **Zoom:** **−**, **+** y **Ajustar**, en la barra de arriba de la hoja.

## 11. Pestaña Impresora

Para preparar la impresora, calibrarla e imprimir.

![Cinta de Impresora con los grupos Imprimir, Configuración y Pruebas.](img/cinta_impresora.png)
*Figura 13. La pestaña Impresora.*

- **Preparar impresora:** busca la Index conectada por USB y la deja lista con lo que trae Windows. Pide permiso de administrador una sola vez. Si no tenés USB, podés usar una impresora por red (IP, puerto 9100).
- **Imprimir…:** se imprime la **página que estás viendo**. Revisá los avisos, elegí el destino, dejá el formato **Index Everest-D V4**, poné las copias y tildá la confirmación.
- **Perfil:** cómo entra la hoja y los márgenes no imprimibles. Casi siempre se deja como está.
- **Calibración:** si el braille sale corrido. Imprimí la hoja de calibración en papel, medí con regla y escribí las medidas.
- **Hoja de prueba de texturas:** una página con todos los estilos para sentirlos con los dedos. Lo mejor es que la pruebe alguien que lea braille.

## 12. Atajos de teclado

Con **F1** se abre la lista completa.

| Atajo | Qué hace |
| --- | --- |
| [[Ctrl+O]] / [[Ctrl+S]] | Abrir un PDF / guardar |
| [[Ctrl+P]] | Imprimir |
| [[Ctrl+Z]] / [[Ctrl+Y]] | Deshacer / rehacer |
| [[Ctrl+C]] / [[Ctrl+X]] / [[Ctrl+V]] | Copiar / cortar / pegar |
| [[Ctrl+D]] | Duplicar |
| [[V]] / [[L]] / [[M]] | Elegir y mover / lazo / medir |
| Flechas | Mover lo elegido un paso (con **Mayús**, cinco) |
| **Supr** / **Escape** | Borrar / cancelar o soltar |
| **Enter** | Terminar la polilínea |

El programa se puede usar con teclado y lector de pantalla. La lista **Páginas y elementos** es la alternativa en texto al dibujo: ahí podés elegir, renombrar y borrar.

## 13. Problemas frecuentes

- **El programa no abre.** Si Windows lo bloquea, elegí **Más información** y **Ejecutar de todas formas**. Asegurate de haber descomprimido **toda** la carpeta. Si el antivirus lo frena, agregá la carpeta a las excepciones.
- **Aparece «Failed to fetch».** El programa se cerró. Abrí **Editor Braille.exe** de nuevo: ofrece recuperar tu último trabajo (o **Archivo → Recuperar copia**).
- **No aparece la impresora.** Revisá que esté encendida y con el cable USB. En **Impresora → Preparar impresora**, tocá **Buscar la impresora**. Probá otro cable o puerto.
- **El braille sale corrido.** Hacé la **calibración** y revisá el **Perfil** (cómo entra la hoja). Probá siempre en papel.

![Ventana Calibración con los pasos para medir la hoja impresa y los campos de distancias.](img/dlg_calibracion.png)
*Figura 14. La ventana de calibración.*

- **El braille es más ancho que la tinta.** Es normal: el braille ocupa más lugar. Abreviá el texto o partilo en renglones.
- **El trazo no termina.** Hacé doble clic en el último punto o apretá **Enter**. **Escape** lo cancela.

## 14. Contacto

¿Una duda, una sugerencia o un error? Escribinos desde el programa (**Archivo → Comentario → Escribir correo**) o a **cienciachubut@gmail.com**. Contanos qué querías hacer, qué pasó y la versión del programa (aparece en la ayuda F1).
