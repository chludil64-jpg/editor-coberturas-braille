# Guía del Editor Braille

*Guía rápida para usar el programa desde cero. Versión 2.0.5.*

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

El Editor Braille es un programa para preparar hojas en braille e imprimirlas con las impresoras **Index Everest-D V3 y V4** (también la V5, con archivo `.ibe`). Sirve para dos trabajos:

- **Coberturas braille.** Tenés un papel impreso en tinta (un formulario, una ficha, una plantilla). El programa arma una lámina transparente (acetato) con el mismo texto en braille, justo encima de cada texto impreso.
- **Gráficos y mapas táctiles.** Dibujás líneas, formas y símbolos en relieve de puntos, o traés dibujos de afuera (imágenes, SVG) y los convertís.

Funciona **sin internet**. Se ve en el navegador (Chrome o Edge), pero todo corre en tu computadora y no se sube nada.

> **Para recordar:** primero se prueba en papel común. El acetato es más caro y no se puede corregir.

## 2. Instalar y abrir

Necesitás Windows 7, 10 u 11 y un navegador (Chrome, Edge o Firefox). Para imprimir por USB, la Index conectada y encendida.

1. Descargá el `.zip` desde [ciencia.chubut.gov.ar/app-inclusion/editor-braille](https://www.ciencia.chubut.gov.ar/app-inclusion/editor-braille/). Hay dos versiones: **64 bits** (Windows 10 u 11) y **32 bits** (también anda en Windows 7).
2. Clic derecho sobre el archivo y **Extraer todo**. Descomprimí **toda** la carpeta «Editor Braille» donde quieras, **menos dentro de una carpeta de OneDrive**. No lo ejecutes desde dentro del `.zip`.
3. Hacé doble clic en **Editor Braille.exe**. Se abre el navegador con el programa. Para abrirlo más cómodo, creá un **acceso directo** en el Escritorio (clic derecho sobre el `.exe`, **Enviar a**, **Escritorio**).
4. Para cerrarlo, usá el botón **Cerrar** (pestaña Archivo). Si cerrás solo la pestaña del navegador, el programa sigue prendido.

> **Ojo:** no separes **Editor Braille.exe** de la carpeta **_internal** que está al lado: sin ella no abre. Por eso conviene usar el acceso directo y no sacar el `.exe` de su carpeta.

> **Ojo:** la primera vez Windows puede mostrar «Windows protegió su PC». Es normal: el programa no está firmado. Elegí **Más información** y **Ejecutar de todas formas**.

**Si tenés Windows 7:** usá la versión de 32 bits, instalá primero **vc_redist.x86.exe** (viene en la carpeta) y abrí el programa con **Chrome 109** o **Firefox ESR**. Los navegadores más nuevos no andan en Windows 7.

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

Vamos a abrir un PDF, pasar sus textos a braille, revisarlo e imprimirlo. Para practicar, usá el PDF de práctica que trae el programa: en **Archivo**, tocá **Ejemplo** y elegí **PDF de práctica (escuela)**.

1. **Abrir el PDF.** Para practicar, en **Archivo**, **Ejemplo**, **PDF de práctica (escuela)**. Con un PDF tuyo, **Abrir PDF** ([[Ctrl+O]]). La hoja aparece con el PDF de fondo.
2. **Elegir los textos.** En el panel **Textos del PDF**, tildá los que querés pasar a braille (o **Elegir todos**). En **Alinear con la tinta** elegí **Izq.**, **Centro** o **Der.**

![Panel Textos del PDF con tres textos detectados, los botones Elegir todos y Ninguno, el selector Alinear con la tinta y el botón Crear cuadros braille con los elegidos.](img/panel_textos.png)
*Figura 2. El panel «Textos del PDF».*

3. **Crear los cuadros.** Tocá el botón destacado **Crear cuadros braille con los elegidos**. Cada texto pasa a braille español grado 1.
4. **Acomodarlos.** En **Cuadros braille**, elegí un cuadro. El braille ocupa más lugar que la tinta: si es largo, abreviá el texto o poné un **Ancho máximo** y tocá **Partir en renglones**. Para moverlo, arrastralo o usá las flechas. Para volver a ponerlo sobre el texto impreso, **Ubicar sobre la tinta**. El editor del cuadro está explicado en la pestaña Insertar.
5. **Revisar.** En **Inicio**, **Comprobar**. Se abre la lista de **Avisos**. Un aviso no impide imprimir, pero te dice que algo puede salir mal.

![Avisos abiertos sobre la hoja, con una lista de advertencias, entre ellas puntos muy juntos y braille más ancho que el texto impreso.](img/avisos.png)
*Figura 3. La lista de avisos después de apretar «Comprobar».*

6. **Probar en tinta.** En **Archivo**, **PDF 1:1**. Imprimilo al **100 %** en una impresora común y ponelo contra la luz sobre el papel original: los puntos tienen que caer donde corresponde.
7. **Guardar.** [[Ctrl+S]]. El proyecto guarda el PDF, los cuadros y los dibujos.
8. **Preparar la impresora** (solo la primera vez). Conectá la Index (V3 o V4) por USB y encendela. En **Impresora**, **Preparar impresora**: el programa detecta las dos. Si hace falta, tocá **Preparar (Windows pedirá permiso)** y aceptá.

![Ventana Preparar impresora con el resultado de la búsqueda: ya hay una impresora lista en Windows, con el botón Usar esta impresora.](img/dlg_preparar.png)
*Figura 4. La ventana «Preparar impresora».*

9. **Imprimir en papel.** Cargá papel común. **Imprimir…**, elegí la impresora, elegí el **modelo** (Index Everest-D V3 o V4) en **Formato**, tildá la casilla de confirmación y **Enviar a la impresora**.

![Ventana Imprimir con el resumen de avisos, el destino, el selector de modelo (Formato), las copias, la casilla de confirmación y el botón Enviar a la impresora.](img/dlg_imprimir.png)
*Figura 5. La ventana para imprimir.*

10. **Imprimir en acetato.** Cuando el papel calza bien, cargá el acetato y repetí el paso 9.

## 5. Pestaña Archivo

Para abrir, guardar y sacar archivos.

![Cinta de Archivo con los grupos Documento, Importar, Exportar y Programa: Nuevo, Abrir, Guardar, Guardar como, Recuperar copia, Ejemplo, Abrir PDF, Abrir .ibe, Disposición, PDF 1:1, PNG, .prn, .ibe, Imprimir, Guía de uso, Actualizar, Atajos, Comentario y Cerrar.](img/cinta_archivo.png)
*Figura 6. La pestaña Archivo.*

- **Nuevo** empieza una hoja A4 en blanco. **Abrir PDF** carga un PDF de fondo (A4, horizontal o vertical). **Ejemplo** abre un menú con el PDF de práctica de la escuela y el mapa de Chubut, ideal para aprender sin riesgo.
- **Guardar** ([[Ctrl+S]]) guarda el **proyecto**; **Guardar como** lo guarda con otro nombre. **Abrir** lo vuelve a abrir.
- El programa guarda solo una copia cada dos minutos (**autoguardado**). Si se cerró sin guardar, al abrirlo ofrece **Recuperar**. También está en **Recuperar copia**.
- **Disposición** guarda solo los cuadros y dibujos, sin el PDF. Sirve si cambia el PDF: abrís el nuevo e importás la disposición.
- **PDF 1:1** es la hoja de prueba para imprimir en tinta. **PNG**, **.prn** y **.ibe** son otras salidas; si solo querés imprimir, usá **Imprimir…**.
- **Guía de uso** abre esta guía. **Atajos** ([[F1]]) muestra la lista de teclas. **Actualizar** busca una versión nueva.
- **Comentario** abre un correo para escribirnos a cienciachubut@gmail.com.

## 6. Pestaña Inicio

Lo que más se usa todos los días.

![Cinta de Inicio con los grupos Portapapeles, Edición, Herramienta, Revisar e Imprimir.](img/cinta_inicio.png)
*Figura 7. La pestaña Inicio.*

- **Cortar**, **Copiar** y **Pegar** funcionan con cuadros, líneas y formas. [[Ctrl+D]] duplica.
- **Deshacer** ([[Ctrl+Z]]) y **Rehacer** ([[Ctrl+Y]]). **Historial** lista todos los pasos y podés volver a cualquiera.
- **Herramienta:** **Elegir y mover** ([[V]]), **Lazo magnético** ([[L]]) y **Medir** ([[M]]).
- **Elegir varias cosas a la vez:** arrastrá un recuadro alrededor (también toma los cuadros braille que queden adentro) o hacé clic con **Mayús** apretada. Si una pieza está agrupada, por ejemplo una recta numérica con sus números braille, un clic en cualquier parte elige el grupo entero y se mueve, duplica o borra junto.
- **Alinear** (clic derecho sobre lo elegido): cada grupo se mueve entero, sin desarmarse. Con una sola pieza elegida, se alinea con la hoja (por ejemplo, centrada).
- **Comprobar** abre los avisos. Usalo siempre antes de imprimir.
- **Imprimir…** abre la ventana de impresión.

## 7. Pestaña Insertar

Para poner cosas nuevas en la hoja. Los botones tienen nombres cortos: si pasás el mouse por encima, aparece el nombre completo.

![Cinta de Insertar con los grupos Braille, Imágenes y mapas, Clave, Símbolos, Mapas y Matemática.](img/cinta_insertar.png)
*Figura 8. La pestaña Insertar.*

- **Cuadro braille:** un cuadro vacío. Escribí el texto en el panel de la derecha y mirá los puntos mientras escribís. En el editor también elegís la posición (X, Y en mm), la alineación y las mayúsculas.
- **Desde el PDF:** abre el panel **Textos del PDF**, donde elegís los textos del PDF para pasarlos a braille con el botón **Crear cuadros braille con los elegidos**.
- **Imagen…:** un PNG o JPG de fondo para calcar. No se imprime.
- **SVG…:** convierte un dibujo vectorial (un mapa, un plano) en contornos de puntos. Elegí ancho y posición, mirá la vista previa y tocá **Importar dibujo**.
- **Vectorizar…:** convierte una imagen simple (líneas gruesas, fondo blanco) en contornos editables.
- **Calcar PDF…:** pasa las líneas y recuadros del PDF a puntos.
- **Símbolos táctiles:** norte, escala, escuela, puente, río y otros. El tamaño mínimo es 6 mm.
- **Generar clave:** arma la leyenda con una muestra de cada línea y relleno, con su nombre en braille.
- **Mapas:** abre los mapas incluidos, el **mapa de Chubut** y el **mapa de Argentina** (con las Islas Malvinas), en hoja horizontal o vertical. **Crear página nueva** lo pone en una hoja aparte; **Agregar a esta hoja** lo suma a la hoja que estás viendo, ya elegido para que lo arrastres a su lugar.
- **Plantillas de matemática:** en el grupo **Matemática**, inserta una **recta numérica**, unos **ejes cartesianos** o una **fracción** (círculo o rectángulo partido en partes, con las partes rellenas que elijas), con sus números en braille ya ubicados y separados del dibujo. Todo queda agrupado: se mueve como una sola pieza.

![Ventana Plantillas de hoja con las plantillas incluidas: mapa de Chubut y mapa de Argentina en hoja horizontal y vertical, cada una con los botones Crear página nueva y Agregar a esta hoja.](img/dlg_mapas.png)
*Figura. Los mapas incluidos: en una página nueva o agregados a la hoja actual.*

**Signos de puntuación y matemática.** Escribilos directo en el cuadro braille, como en un procesador de texto. El programa los transcribe solo, según la signografía de la ONCE y la CBE:

- Puntuación: ¿ ? ¡ ! ; : « » ( ) [ ] raya y puntos suspensivos.
- Matemática: + − × ÷ = ≠ < > ≤ ≥ % ° √ π, potencias como `x²`, fracciones como `3/4`, números mixtos como `2 1/2` y decimales como `3,5`.
- Ordinales: `1.º`, `2.ª`, `3.er`.

Por ejemplo, escribí `2 + 3 = 5` y, en otro renglón, `¿Cuánto es 7 × 8?`. El signo **#** no tiene signo oficial: el programa lo avisa.

![Panel Cuadros braille con la lista de cuadros y el editor de un cuadro con el texto «2 + 3 = 5» y «¿Cuánto es 7 × 8?», su vista en braille, la posición y la alineación con la tinta.](img/panel_cuadro.png)
*Figura 9. Un cuadro braille con signos matemáticos.*

## Ejemplo: mapa táctil de Chubut

El programa trae un mapa de la provincia del Chubut para practicar con un mapa de verdad. Es un PDF de fondo con el contorno en gris y los nombres escritos en tinta, así quien te acompaña puede leer qué dice cada rótulo braille:

1. Tocá **Archivo → Ejemplo → Mapa de Chubut**. Dejá tildado **importar también el contorno táctil** y el mapa se abre como fondo, con el contorno en puntos (**Contorno parejo**, 2,8 mm) ya ubicado sobre el dibujo gris.
2. En el panel **Textos del PDF** aparecen tres textos: «CHUBUT», «PENÍNSULA VALDÉS» y «OCÉANO ATLÁNTICO». Tocá **Elegir todos**.
3. Tocá **Crear cuadros braille con los elegidos**. Cada rótulo braille queda sobre su nombre en tinta, que se ve debajo.
4. En **Inicio**, tocá **Comprobar** y corregí los avisos; si hace falta, movelo con X e Y (el braille debe quedar a 3 mm o más del contorno).
5. Imprimí desde **Imprimir…**.
![Mapa táctil de la provincia del Chubut de 240 mm de ancho, con el contorno de puntos y los rótulos braille Chubut, Península Valdés y Océano Atlántico sobre sus nombres en tinta.](img/mapa_chubut.png)
*Figura. Mapa de Chubut con rótulos braille y su nombre en tinta debajo. Contorno: Natural Earth (dominio público), simplificado.*

## 8. Pestaña Formato

Orientación de la hoja, páginas nuevas y estilo del dibujo.

![Cinta de Formato con los grupos Orientación de esta hoja (Horizontal y Vertical), Páginas, Estilo del dibujo, Puntos y Plantillas de hoja.](img/cinta_formato.png)
*Figura 10. La pestaña Formato.*

- **Orientación de esta hoja:** **Horizontal** o **Vertical** giran la hoja que estás viendo, como en Word, **sin perder el trabajo**. Si al girarla el dibujo no entra, se achica y se acomoda solo (el braille conserva su tamaño) y el programa avisa en cuánto. [[Ctrl+Z]] lo deshace.
- **Página nueva:** suma una hoja A4 en blanco con la misma orientación que la actual.
- **Estilo de línea:** continua, punteada, rayada, punto y raya. **Relleno táctil:** retícula, horizontales, diagonales o disperso (solo en formas cerradas). Elegilos antes de dibujar o cambialos después en **Propiedades**.
- **Ralear puntos:** quita los puntos de dibujo demasiado juntos. Nunca toca el braille.
- **Plantillas de hoja:** guardan lo que hay en la página para crear páginas nuevas con eso ya puesto. En **Página desde plantilla** también están las **plantillas incluidas**: el **mapa de Chubut** y el **mapa de Argentina** (con las Islas Malvinas), en hoja horizontal o vertical, con sus límites en puntos listos para rotular.

## 9. Pestaña Dibujar

Para dibujar líneas, formas y mapas en relieve, y corregirlos. Todo se mide en milímetros.

![Cinta de Dibujar con los grupos Elegir, Formas, Mapas, Medir y Corregir.](img/cinta_dibujar.png)
*Figura 11. La pestaña Dibujar.*

1. Elegí la herramienta en la cinta. El panel **Opciones de la herramienta** explica cómo usarla.
2. Dibujá en la hoja. Al terminar, volvé a **Elegir y mover** ([[V]]).

Herramientas principales:

- **Línea, rectángulo, elipse y punto:** arrastrá de un punto a otro (el punto, un clic).
- Para un cuadrado o un círculo usá **Rectángulo** o **Elipse** con **Mayús**. Para un triángulo, un hexágono o una forma con medidas exactas, usá **Agregar forma por coordenadas** en el panel **Opciones de la herramienta**.
- **Mano alzada:** dibujá como con un lápiz.
- **Lazo magnético:** traza un mapa siguiendo los bordes de una imagen de referencia. Cada clic fija un punto; cerrá haciendo clic cerca del primero.
- **Medir:** mide una distancia en mm. No crea nada.
- **Corregir:** **Editar vértices**, **Borrar línea**, **Tijera** (corta en dos), **Goma** y **Unir líneas**. Todo se puede deshacer.

> **Consejo:** al mover un dibujo, avanza de a un punto de la grilla: así los puntos que borraste con la **Goma** siguen borrados. Las líneas casi rectas se enderezan solas. Con **Mayús** el ángulo salta de 15° en 15°. Para enderezar algo ya dibujado, elegilo y tocá el botón **Enderezar** en **Propiedades**. En el mismo panel podés activar **Separar el dibujo del braille** y el modo **Mapa táctil**, que deja 6 mm libres alrededor del braille.

**Contorno parejo.** En círculos, elipses y formas cerradas está activado: reparte los puntos con la misma separación, deja un punto en cada esquina y traza círculos y elipses idénticos a su reflejo (simétricos). **Comprobar** avisa si una forma cerrada mide menos de 6 mm. Podés cambiar la separación (**Sep.**) en las opciones de la herramienta y en **Propiedades**.

> **Nota:** en las líneas inclinadas vas a ver «escalones». No es un error: la impresora pone los puntos en una grilla fija y una diagonal no puede caer siempre justo. Por eso, para que se vea prolijo, dibujá formas grandes (de 40 a 50 mm o más) o usá rectángulos y cuadrados; **Comprobar** te avisa si una forma inclinada es chica.

## 10. Pestaña Ver

Cambia cómo se ve la hoja, sin cambiar lo que se imprime.

![Cinta de Ver con la opacidad del fondo, la vista, marcar texto en tinta, las capas visibles y el grupo Para quien no lee Braille con Fondo PDF, Texto en tinta e Imagen para comparar.](img/cinta_ver.png)
*Figura 12. La pestaña Ver.*

- **Opacidad del fondo:** aclara u oscurece el PDF para ver mejor los puntos.
- **Vista:** **Puntos sobre el fondo** o **Solo puntos** (lo que se va a imprimir).
- **Capas visibles:** referencia, dibujo, rótulos y claves. Una capa oculta **no se imprime**.

**Para quien no lee Braille.** Sirve para mostrarle a alguien que no conoce el sistema braille qué dice cada código:

- **Fondo PDF:** oculta o muestra el PDF de fondo. Los puntos braille y los dibujos quedan.
- **Texto en tinta:** escribe sobre cada cuadro braille el texto que transcribe, tal cual se generó el cuadro. Funciona también con una **disposición** importada en otro proyecto, porque cada cuadro trae su texto.
- **Imagen para comparar:** guarda una imagen PNG de la página con dos mitades: a la izquierda el braille solo y a la derecha el braille con su texto en tinta. Si el **Fondo PDF** está visible, las dos mitades llevan el PDF debajo.

![Imagen para comparar de una hoja de práctica: a la izquierda los cuadros braille solos y a la derecha los mismos cuadros con su texto en tinta escrito encima: Escuela 1, Mapa de la provincia, Biblioteca, Aula 3, Salida y Patio.](img/ver_tinta.png)
*Figura. «Imagen para comparar»: el braille solo y el braille con su texto en tinta.*
- **Zoom:** **−**, **+** y **Ajustar**, en la barra de arriba de la hoja.

## 11. Pestaña Impresora

Para preparar la impresora, calibrarla e imprimir.

![Cinta de Impresora con los grupos Imprimir, Configuración y Pruebas.](img/cinta_impresora.png)
*Figura 13. La pestaña Impresora.*

- **Preparar impresora:** busca la Index conectada por USB y la deja lista con lo que trae Windows. Pide permiso de administrador una sola vez. Si no tenés USB, podés usar una impresora por red (**IP de la impresora de red**).
- **Imprimir…:** se imprime la **página que estás viendo**. Revisá los avisos, elegí el destino, elegí el modelo en **Formato** (**Index Everest-D V3** o **V4**), poné las copias y tildá la confirmación.
- **Perfil:** el modelo de impresora, cómo entra la hoja y los márgenes no imprimibles. Casi siempre se deja como está.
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

El programa se puede usar con teclado y lector de pantalla. La lista **Páginas y elementos** es la alternativa en texto al dibujo: ahí podés elegir, renombrar y borrar.

## 13. Problemas frecuentes

- **El programa no abre.** Si Windows lo bloquea, elegí **Más información** y **Ejecutar de todas formas**. Asegurate de haber descomprimido **toda** la carpeta y de no haber separado **Editor Braille.exe** de la carpeta **_internal**. No lo abras desde una carpeta de OneDrive: copiá la carpeta a otro lugar (por ejemplo `C:\Editor Braille`) y usá un acceso directo.
- **En Windows 7 no abre.** Usá la versión de 32 bits, instalá antes **vc_redist.x86.exe** y abrilo con Chrome 109 o Firefox ESR. Si el antivirus lo frena, agregá la carpeta a las excepciones.
- **Aparece «Failed to fetch».** El programa se cerró. Abrí **Editor Braille.exe** de nuevo: ofrece recuperar tu último trabajo (o **Archivo → Recuperar copia**).
- **No aparece la impresora.** Revisá que esté encendida y con el cable USB. En **Impresora → Preparar impresora**, tocá **Buscar la impresora**. Probá otro cable o puerto.
- **El braille sale corrido.** Hacé la **calibración** y revisá el **Perfil** (cómo entra la hoja). Probá siempre en papel.

![Ventana Calibración con los pasos para medir la hoja impresa y los campos de distancias.](img/dlg_calibracion.png)
*Figura 14. La ventana de calibración.*

- **El braille es más ancho que la tinta.** Es normal: el braille ocupa más lugar. Abreviá el texto o partilo en renglones.
- **El trazo no termina.** Hacé doble clic en el último punto o apretá **Enter**. **Escape** lo cancela.

## 14. Contacto

¿Una duda, una sugerencia o un error? Escribinos desde el programa (**Archivo → Comentario → Escribir correo**) o a **cienciachubut@gmail.com**. Contanos qué querías hacer, qué pasó y la versión del programa (aparece en la ayuda F1).
