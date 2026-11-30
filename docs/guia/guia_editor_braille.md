# Guía del Editor Braille

*Para usar el programa desde cero, con capturas y paso a paso. Versión 2.0.3.*

Esta guía es para vos si nunca usaste el programa. No hace falta saber de computación. Si algo te suena raro, mirá el glosario del final.

Los ejemplos usan un PDF de práctica con datos inventados.

## Índice

- [1. Qué es y para qué sirve](#1-qué-es-y-para-qué-sirve)
- [2. Instalar y abrir el programa](#2-instalar-y-abrir-el-programa)
- [3. Conocer la pantalla](#3-conocer-la-pantalla)
- [4. Tu primer trabajo en 10 minutos](#4-tu-primer-trabajo-en-10-minutos)
- [5. Pestaña Archivo](#5-pestaña-archivo)
- [6. Pestaña Inicio](#6-pestaña-inicio)
- [7. Pestaña Insertar](#7-pestaña-insertar)
- [8. Pestaña Formato](#8-pestaña-formato)
- [9. Pestaña Dibujar](#9-pestaña-dibujar)
- [10. Pestaña Ver](#10-pestaña-ver)
- [11. Pestaña Impresora](#11-pestaña-impresora)
- [12. Actualizar, atajos y comentarios](#12-actualizar-atajos-y-comentarios)
- [13. Trabajar con el teclado y el lector de pantalla](#13-trabajar-con-el-teclado-y-el-lector-de-pantalla)
- [14. Buenas prácticas para gráficos táctiles](#14-buenas-prácticas-para-gráficos-táctiles)
- [15. Solución de problemas](#15-solución-de-problemas)
- [16. Glosario](#16-glosario)
- [17. Contacto](#17-contacto)

## 1. Qué es y para qué sirve

El Editor Braille es un programa para preparar hojas en braille que se imprimen con la impresora **Index Everest-D V4**.

Sirve para dos trabajos principales:

- **Coberturas braille sobre boletas o plantillas.** Tenés un papel impreso en tinta, por ejemplo una boleta de votación. El programa arma una lámina transparente (acetato) con el mismo texto en braille, justo encima de cada texto impreso. Se superpone al papel y la persona ciega lee con los dedos.
- **Gráficos y mapas táctiles.** Podés dibujar líneas, formas, símbolos y mapas en relieve de puntos. También podés traer dibujos de afuera (imágenes, SVG) y convertirlos.

Cómo funciona, en resumen:

1. Abrís un PDF o una hoja en blanco.
2. Ponés textos en braille y dibujos sobre la hoja.
3. Revisás en pantalla y en una hoja de prueba.
4. Imprimís en papel y, cuando está bien, en acetato.

Funciona **sin internet**. Se ve en el navegador (Chrome o Edge), pero todo corre en tu computadora. No se sube nada a ningún lado.

> **Para recordar:** primero se prueba en papel común. El acetato es más caro y no se puede corregir.

## 2. Instalar y abrir el programa

### Qué necesitás

- Una computadora con **Windows 10 u 11**.
- **Google Chrome** o **Microsoft Edge**.
- Para imprimir por USB: la impresora Index Everest-D V4 conectada y encendida. No hace falta instalar controladores de Index (el programa lo resuelve, ver el capítulo 11).

### Descargar y abrir (versión portable)

La versión portable no se instala: se descomprime y se usa. Para conseguirla, entrá a la página de descarga: [ciencia.chubut.gov.ar/app-inclusion/editor-braille](https://www.ciencia.chubut.gov.ar/app-inclusion/editor-braille/).

1. Descargá el archivo `.zip`.
2. Hacé clic derecho sobre el archivo y elegí **Extraer todo**. Descomprimí **toda** la carpeta «Editor Braille» donde quieras (Escritorio, Documentos, un pendrive).
3. Abrí la carpeta descomprimida. No ejecutes el programa desde dentro del `.zip`.
4. Hacé doble clic en **Editor Braille.exe**.
5. Se abre el navegador con el programa. No aparece ventana negra.

> **Ojo:** la primera vez Windows puede mostrar un cartel azul «Windows protegió su PC» (SmartScreen). Es normal: el programa no está firmado digitalmente. Hacé clic en **Más información** y después en **Ejecutar de todas formas**.

### Crear un acceso directo

Hacé clic derecho sobre `Editor Braille.exe`, elegí **Mostrar más opciones**, después **Enviar a** y **Escritorio (crear acceso directo)**. Así lo abrís desde el escritorio.

### Instalarlo como aplicación (opcional)

Con el programa abierto en Chrome o Edge:

1. Abrí el menú del navegador (los tres puntos).
2. Elegí **Instalar Editor Braille** (o **Aplicaciones** y **Instalar este sitio como aplicación**).
3. Se abre en su propia ventana, con el logo, como un programa más.

El programa tiene que estar prendido: la aplicación instalada sigue necesitando que `Editor Braille.exe` esté abierto.

### Cerrar el programa

Usá el botón **Cerrar** (pestaña Archivo, grupo Programa). Si cerrás solo la pestaña del navegador, el programa sigue prendido en segundo plano.

### Dónde guarda sus datos

El perfil de la impresora y la calibración quedan en la carpeta `%LOCALAPPDATA%\EditorBraille`. Si algo falla, el registro está en `log.txt` dentro de esa carpeta. Actualizar el programa no los borra.

## 3. Conocer la pantalla

Esta es la pantalla con un ejemplo armado: un PDF de fondo, dos cuadros braille («ESCUELA» y «MAPA DE CHUBUT»), un dibujo y símbolos.

![Pantalla completa del programa con seis zonas marcadas con recuadros numerados: pestañas, cinta de botones, barra de página y zoom, hoja, paneles de la derecha y barra de estado.](img/pantalla_general.png)
*Figura 1. La pantalla del Editor Braille con sus seis zonas numeradas.*

Las zonas, de arriba hacia abajo:

1. **Pestañas.** Archivo, Inicio, Insertar, Formato, Dibujar, Ver e Impresora. Cada una cambia los botones de la cinta.
2. **Cinta de botones.** Muestra las acciones de la pestaña elegida, agrupadas con un nombre abajo.
3. **Barra de página y zoom.** Elegís la página (si el PDF tiene varias), acercás o alejás (**−**, **+**) y **Ajustar** encaja la hoja en la pantalla.
4. **Hoja (lienzo).** Es la página real, en milímetros, con reglas. Ahí se ve el PDF de fondo, el braille (puntos negros con un recuadro de rayitas) y los dibujos (puntos azules). Lo que elegís se ve en rojo.
5. **Paneles de la derecha.** Cambian según lo que hagas: opciones de la herramienta, propiedades del elemento elegido, lista de páginas y elementos, textos del PDF y cuadros braille.
6. **Barra de estado.** Abajo de todo: un mensaje de lo último que pasó, si hay cambios sin guardar, la posición del mouse en milímetros, el total de puntos y el botón **Avisos**.

### Qué significan los colores de la hoja

- **Puntos negros con recuadro de rayitas:** texto en braille.
- **Puntos azules:** dibujos (líneas, formas, símbolos).
- **Rojo:** lo que tenés elegido.
- **Franja rosada en los bordes:** zona donde la impresora no puede imprimir.

### Las pestañas de la cinta

Hacé clic en una pestaña para ver sus botones. Con el teclado, usá las flechas izquierda y derecha.

![Cinta de la pestaña Archivo con los grupos Documento, Importar, Exportar y Programa.](img/cinta_archivo.png)
*Figura 2. La cinta de la pestaña Archivo.*

## 4. Tu primer trabajo en 10 minutos

Vamos a hacer una cobertura braille de punta a punta: abrir un PDF, pasar sus textos a braille, revisarla e imprimirla.

Antes de empezar, conseguí un PDF de una boleta o plantilla (A4 horizontal o vertical). Si querés practicar, el programa trae uno de ejemplo en `tests/fixtures/plantilla_sintetica.pdf`.

### Paso 1. Abrir el PDF

1. Abrí el programa (ver el capítulo 2).
2. En la pestaña **Archivo**, hacé clic en **Abrir PDF**. También podés apretar [[Ctrl+O]].
3. Elegí el archivo PDF y aceptá.
4. La hoja aparece en pantalla, con el PDF de fondo. Si el PDF tiene varias páginas, las elegís arriba, en **Página**.

### Paso 2. Elegir los textos

1. En el panel derecho buscá **Textos del PDF**. Es la lista de todo lo que el programa leyó del PDF, con su posición.
2. Tildá los textos que querés pasar a braille. Si querés todos, usá **Elegir todos**.
3. Dejá tildado **Agrupar renglones vecinos** si querés que los renglones de un mismo bloque vayan juntos.
4. Abajo, en **Alinear con la tinta**, elegí **Izq.**, **Centro** o **Der.** Indica de qué lado del texto impreso queda el braille.

![Panel Textos del PDF con tres textos detectados, los botones Elegir todos y Ninguno, el selector Alinear con la tinta y el botón Crear cuadros con los elegidos.](img/panel_textos.png)
*Figura 3. El panel «Textos del PDF».*

### Paso 3. Crear los cuadros braille

1. Hacé clic en **Crear cuadros con los elegidos**.
2. Cada texto se transcribe a braille español grado 1 y aparece en la hoja como un recuadro de rayitas con puntos negros.
3. El mensaje de abajo dice cuántos cuadros se crearon.

Si el PDF es un escaneo (una foto, sin texto), la lista sale vacía. En ese caso usá **Insertar** y después **Cuadro braille**, y escribí el texto a mano.

### Paso 4. Ubicarlos sobre la tinta

El braille suele ocupar **más lugar** que la tinta. Por eso conviene revisar cada cuadro.

1. En el panel **Cuadros braille**, hacé clic en un cuadro de la lista. Se abre su editor.
2. Mirá la tarjeta con los puntos: te dice cuántas celdas tiene y cuánto mide en milímetros.
3. Si es muy largo, abreviá el texto o partilo en renglones: escribí un **Ancho máximo** (en milímetros) y tocá el botón **Partir en renglones**.
4. Para moverlo: arrastralo con el mouse, o usá las flechas del teclado con la hoja enfocada. Cada flecha mueve medio milímetro; con Mayúscula, cinco.
5. Si lo movés y querés volver a ponerlo sobre el texto impreso, tocá **Ubicar sobre la tinta**.

![Panel Cuadros braille con la lista de cuadros y el editor del cuadro MAPA DE CHUBUT: texto, vista en braille, posición, alineación con la tinta, mayúsculas y acciones.](img/panel_cuadro.png)
*Figura 4. El editor de un cuadro braille.*

### Paso 5. Revisar

1. En la pestaña **Inicio**, hacé clic en **Comprobar**.
2. Se abre la lista de **Avisos**: braille más ancho que la tinta, puntos muy juntos, cuadros que se chocan, puntos fuera de la hoja.
3. Corregí lo que sea necesario. Un aviso no impide imprimir, pero te avisa que algo puede salir mal.

![Avisos abiertos sobre la hoja, con cinco avisos: la escala gráfica ocupa solo dos celdas, líneas casi paralelas, puntos a menos de dos pasos de grilla y braille más ancho que el texto impreso.](img/avisos.png)
*Figura 5. La lista de avisos después de apretar «Comprobar».*

### Paso 6. Hoja de prueba en tinta

Antes de gastar papel braille, mirá cómo calza:

1. En **Archivo**, hacé clic en **PDF 1:1**. Se descarga un PDF con tu diseño y los puntos de braille en color magenta.
2. Imprimilo en una impresora común al **100 %** (tamaño real, sin «ajustar a la página»).
3. Ponelo encima de la boleta contra una ventana o luz. Los puntos tienen que caer donde corresponde. El PDF trae una barra de 100 mm para controlar que la escala sea la correcta.

### Paso 7. Guardar tu trabajo

Apretá [[Ctrl+S]]. La primera vez te pregunta dónde guardarlo. Es el archivo del proyecto: guarda el PDF, los cuadros y los dibujos.

### Paso 8. Preparar la impresora

La primera vez (y solo esa vez):

1. Conectá la Index por USB y encendela.
2. En la pestaña **Impresora**, hacé clic en **Preparar impresora**.
3. El programa busca la impresora y te dice si ya está lista. Si no, tocá **Preparar (Windows pedirá permiso)** y aceptá el permiso de administrador.

![Ventana Preparar impresora con el resultado de la búsqueda: ya hay una impresora lista en Windows, con el botón Usar esta impresora.](img/dlg_preparar.png)
*Figura 6. La ventana «Preparar impresora» después de buscar.*

### Paso 9. Imprimir en papel de prueba

1. Cargá en la impresora una hoja de **papel común**, en el sentido que indica el perfil (por defecto, la hoja entra parada).
2. En la pestaña **Impresora** (o en **Inicio**), hacé clic en **Imprimir…**.
3. Revisá el resumen y los avisos que aparecen arriba.
4. Elegí la impresora de la lista. Dejá el formato **Grilla ESC BEL** y las copias en 1.
5. Tildá la casilla **Confirmo que la impresora tiene cargada la hoja correcta…**.
6. Hacé clic en **Enviar a la impresora**.
7. Superponé la hoja sobre la boleta y comprobá que todo calce.

![Ventana Imprimir con el resumen de avisos, el destino, el formato, las copias, la casilla de confirmación y el botón Enviar a la impresora.](img/dlg_imprimir.png)
*Figura 7. La ventana para imprimir.*

Si el braille sale corrido, hacé la calibración (capítulo 11) y volvé a probar.

### Paso 10. Imprimir en acetato

Cuando el papel calza bien:

1. Cargá el acetato.
2. Repetí el paso 9.
3. Cuidá el acetato: es transparente y los puntos son delicados. No lo apiles apenas sale.

> **Consejo:** si un trabajo vale la pena, guardalo. La próxima vez abrilo con **Archivo → Abrir** y solo cambiás lo que haga falta.

## 5. Pestaña Archivo

**Para qué sirve:** abrir, guardar y sacar archivos, y las acciones generales del programa.

Tiene cuatro grupos: **Documento**, **Importar**, **Exportar** y **Programa**.

![Cinta de Archivo con los botones Nuevo, Abrir, Guardar, Guardar como, Recuperar copia, Abrir PDF, Abrir .ibe, Disposición, PDF 1:1, PNG, .prn, .ibe, Imprimir, Guía de uso, Actualizar, Atajos, Comentario y Cerrar.](img/cinta_archivo.png)
*Figura 8. La pestaña Archivo.*

### Nuevo

Empieza un documento vacío: una hoja A4 horizontal en blanco. Si hay cambios sin guardar, el programa pregunta si querés crearlo igual.

1. Hacé clic en **Nuevo**.
2. Si aparece la pregunta, elegí **Aceptar** para seguir o **Cancelar** para volver y guardar.

### Abrir PDF

Carga un PDF de fondo (A4 horizontal o vertical, también mezclados). El programa lee sus textos.

1. Hacé clic en **Abrir PDF** (o [[Ctrl+O]]).
2. Elegí el archivo.
3. Mirá la lista **Textos del PDF** a la derecha.

Las páginas más grandes que A4 muestran un aviso: la impresora no puede imprimirlas.

### Abrir (proyecto) y Guardar

Un **proyecto** es un archivo `.braille.json` que guarda todo: el PDF, los cuadros, los dibujos y el perfil.

1. Para abrir un proyecto: **Abrir**, elegí el archivo.
2. Para guardar: **Guardar** o [[Ctrl+S]]. La primera vez pregunta dónde; después reescribe el mismo archivo.
3. Para guardar con otro nombre o en otro lugar: **Guardar como** o [[Ctrl+Mayús+S]].

Abajo, en la barra de estado, aparece «Cambios sin guardar» cuando hay algo sin guardar.

### Autoguardado y recuperar copia

El programa guarda solo una copia de seguridad cada dos minutos, y también cuando cerrás o cambiás de pestaña. Guarda hasta **tres** copias.

Si el programa se cerró sin guardar, al abrirlo aparece este cartel:

![Cartel Trabajo sin guardar que ofrece recuperar el trabajo no guardado de una fecha y hora, con los botones Recuperar y Descartar.](img/dlg_recuperar.png)
*Figura 9. El cartel que ofrece recuperar el trabajo.*

1. Hacé clic en **Recuperar** para volver a donde estabas.
2. Si elegís **Descartar**, la copia se borra.

También podés buscarla vos: **Archivo → Recuperar copia**.

![Ventana Recuperar copia automática con una copia disponible y el botón Cerrar.](img/dlg_copias.png)
*Figura 10. La lista de copias automáticas.*

Una copia automática no reemplaza a **Guardar**. Guardá siempre tu proyecto.

### Abrir .ibe

Abre un archivo `.ibe` (formato de Index) en una página nueva para verlo.

### Importar y exportar disposición

La **disposición** es solo los cuadros braille y los dibujos, sin el PDF. Es un archivo liviano `.disposicion.json`.

Sirve cuando cambia el PDF (por ejemplo, una versión corregida de la plantilla):

1. Abrí el PDF nuevo.
2. En **Archivo → Importar → Disposición**, elegí el archivo de disposición.
3. Si ya hay cuadros, el programa pregunta si reemplazarlos o agregarlos.
4. Se puede deshacer con [[Ctrl+Z]].

Para sacar la disposición, usá **Exportar → Disposición**. Las páginas se emparejan por número. Si una página mide distinto, el programa avisa para que revises que todo caiga bien.

### Exportar: PDF 1:1, PNG, .prn y .ibe

Todas las salidas salen de la **página que estás viendo**.

- **PDF 1:1:** tu diseño con los puntos en magenta, a tamaño real. Imprimilo al 100 % en una impresora común para probar el calce.
- **PNG:** una imagen con la matriz de puntos (10 píxeles por milímetro).
- **.prn:** el archivo para la Everest, con la grilla calibrada. Es el que se manda a imprimir.
- **.ibe:** formato de punto libre para equipos Index que lo acepten (V5).

Los archivos se guardan en la carpeta de descargas del navegador.

> **Consejo:** si lo único que querés es imprimir, no hace falta exportar el `.prn`: usá **Imprimir…**.

## 6. Pestaña Inicio

**Para qué sirve:** lo que más se usa todos los días: copiar, deshacer, elegir herramienta, revisar e imprimir.

![Cinta de Inicio con los grupos Portapapeles, Edición, Herramienta, Revisar e Imprimir.](img/cinta_inicio.png)
*Figura 11. La pestaña Inicio.*

### Portapapeles

**Cortar**, **Copiar** y **Pegar** funcionan con los elementos de la hoja: cuadros braille, líneas y formas.

1. Elegí un elemento con un clic.
2. Hacé clic en **Copiar** ([[Ctrl+C]]).
3. Hacé clic en **Pegar** ([[Ctrl+V]]). Aparece una copia.

Para duplicar rápido, usá [[Ctrl+D]].

### Edición: Deshacer, Rehacer e Historial

- **Deshacer** ([[Ctrl+Z]]) vuelve un paso atrás. **Rehacer** ([[Ctrl+Y]]) lo repite.
- **Historial** muestra la lista de todos los pasos. Podés volver a cualquiera.

![Ventana Historial de cambios con la lista de pasos del más antiguo al más nuevo.](img/dlg_historial.png)
*Figura 12. El historial de cambios.*

Para usar el historial:

1. Hacé clic en **Historial**.
2. Elegí un paso. La hoja vuelve a cómo estaba en ese momento.
3. Los pasos «deshechos» se pueden recuperar mientras no hagas un cambio nuevo.

### Herramienta

Tres herramientas siempre a mano:

- **Elegir y mover** (tecla [[V]]): elegir y mover elementos. Es la herramienta normal.
- **Lazo magnético** (tecla [[L]]): trazar un mapa siguiendo los bordes de una imagen. Mirá el capítulo 9.
- **Medir** (tecla [[M]]): medir distancias. Mirá el capítulo 9.

### Revisar: Comprobar

**Comprobar** abre la lista de **Avisos** de la página. Úsalo siempre antes de imprimir.

### Imprimir

El botón verde **Imprimir…** abre la ventana de impresión (capítulo 11).

## 7. Pestaña Insertar

**Para qué sirve:** poner cosas nuevas en la hoja: braille, imágenes, mapas, símbolos y la clave.

![Cinta de Insertar con los grupos Braille, Imágenes y mapas, Clave y Símbolos.](img/cinta_insertar.png)
*Figura 13. La pestaña Insertar.*

### Cuadro braille

Un cuadro braille es un texto transcripto a braille español grado 1.

1. Hacé clic en **Cuadro braille**. Aparece un cuadro vacío elegido.
2. En el panel de la derecha, escribí el texto en **Texto**.
3. Mirá la tarjeta con los puntos: se actualiza mientras escribís.
4. Poné la posición en **X** e **Y** (en milímetros) o arrastralo en la hoja.

### Braille desde los textos del PDF

Es el mismo recorrido que en el capítulo 4: el botón te lleva a la lista de textos para crear los cuadros. Sirve cuando el PDF tiene texto que se puede leer.

### Editar un cuadro braille

Hacé clic en un cuadro de la hoja o de la lista **Cuadros braille**. En el editor podés cambiar:

- **Texto.** Con Enter hacés un renglón nuevo.
- **Posición** (X, Y) y **ancho máximo** para partir en renglones.
- **Alineación con la tinta:** izquierda, centro o derecha.
- **Mayúsculas:** **Con signo** (una marca antes de la palabra), **Cada letra** (una marca en cada letra) o **Sin signo**.
- **Acciones:** partir en renglones, ubicar sobre la tinta, duplicar y borrar.

Reglas de transcripción: las mayúsculas llevan el signo de mayúscula; los números llevan el signo de número; hay acentos, ñ, ü y la puntuación española. Los caracteres que no se pueden transcribir se avisan y se omiten. La barra `/` conviene confirmarla con la normativa vigente.

### Imagen de referencia

Una imagen de **fondo** para calcar encima. No genera puntos ni se imprime.

1. Hacé clic en **Imagen de referencia**.
2. Elegí un PNG o JPG, o tocá **Usar el fondo de la página** para calcar el PDF que ya tenés abierto.
3. Poné el **Ancho** (milímetros), la posición **X** e **Y** y la **Opacidad**.
4. Si querés que no se mueva por accidente, tildá **Bloquear referencia**.
5. Hacé clic en **Colocar como fondo**.

![Ventana Imagen de referencia con un mapa cargado, ancho de 200 milímetros, posición y opacidad.](img/dlg_imagen.png)
*Figura 14. La ventana de la imagen de referencia.*

### Importar SVG

Un **SVG** es un dibujo vectorial (un mapa o un plano hecho con líneas). El programa lo convierte en contornos de puntos.

1. Hacé clic en **Importar SVG**.
2. Elegí el archivo `.svg`.
3. Escribí el **Ancho final**, y la posición **X** e **Y** en milímetros.
4. Mirá la vista previa: muestra los contornos que se van a importar.
5. Si querés que las formas lleven textura, tildá **Rellenar formas con textura** y elegí la **Textura**.
6. Elegí qué hacer con los textos del SVG (ver abajo).
7. Hacé clic en **Importar dibujo**.
8. Quedan agrupados y los podés mover o escalar con un clic. Un solo **Deshacer** los quita a todos.

![Ventana Importar SVG con la vista previa de una casa dibujada con contornos, el ancho, la posición y las opciones de textura y de textos.](img/dlg_svg.png)
*Figura 15. La ventana de importar SVG.*

**Opciones para los textos del SVG:**

- **Como braille:** cada texto pasa a un cuadro braille en la capa «rotulos». Suelen quedar más anchos que la tinta: revisalos.
- **Como contorno de letras:** las letras se dibujan como líneas (no es braille).
- **Ignorar:** los textos no se importan.

![Ventana Importar SVG con la opción Textos como braille: cuatro textos pasarán a braille y se ven como rectángulos punteados.](img/dlg_svg_texto.png)
*Figura 16. Un SVG con textos convertidos a braille.*

**Modo mapa (agrupar por colores):** para mapas con colores. Abrí **Modo mapa** y tildá la opción. El programa arma una tabla: cada color es una capa, con un **Significado** y un **Estilo** táctil.

- Significados: agua, tierra, costa, río, límite, ruta, símbolo, texto, ignorar.
- El agua y la tierra se vuelven áreas con textura; costas, ríos, límites y rutas se vuelven líneas.
- El color no siempre dice el significado: **revisá y corregí** la tabla a mano antes de importar.

![Ventana Importar SVG con el modo mapa tildado: tabla de capas por color con muestra, cantidad de elementos, significado y estilo.](img/dlg_svg_mapa.png)
*Figura 17. La tabla del modo mapa.*

Cuando termina, el dibujo queda en la hoja:

![Hoja con una casa dibujada con puntos azules, a la izquierda, y un recuadro con textos en braille, a la derecha.](img/svg_resultado.png)
*Figura 18. El resultado de importar un SVG con textos.*

### Imagen a dibujo (vectorizar)

Convierte una foto o un escaneo de un dibujo de libro en contornos editables.

1. Hacé clic en **Imagen a dibujo (vectorizar)**.
2. Elegí una imagen PNG o JPG.
3. En **Qué trazar** elegí **Solo contornos (siluetas)** o **Líneas del dibujo (una línea por trazo)**.
4. Ajustá el **Suavizado** (0 a 3) y el **Umbral de tinta**. Si dejás tildado **Umbral automático**, el programa lo elige.
5. **Limpiar manchas** borra los puntitos chicos que sobran.
6. Poné el **Ancho**, **X** e **Y** en milímetros. La vista previa se actualiza al instante.
7. Hacé clic en **Importar dibujo**.

![Ventana Imagen a dibujo con la vista previa de un faro dibujado en contornos y los ajustes de umbral, suavizado, ancho y posición.](img/dlg_vectorizar.png)
*Figura 19. La ventana de vectorizar un dibujo.*

![Hoja con el contorno de un faro hecho con puntos azules, resultado de vectorizar.](img/vectorizar_resultado.png)
*Figura 20. El dibujo vectorizado en la hoja.*

> **Consejo:** funciona mejor con dibujos simples, de líneas gruesas y fondo blanco. Las fotos con muchos detalles dan resultados confusos.

### Calcar vectores del PDF

Pasa las líneas y recuadros del PDF (por ejemplo los casilleros de marcar) a líneas de puntos.

1. Hacé clic en **Calcar vectores del PDF**.
2. Si querés incluir el borde de las formas rellenas, tildá la opción.
3. Poné el **Largo mínimo** en milímetros: las líneas más cortas se ignoran.
4. Hacé clic en **Calcar**.
5. Los objetos quedan elegidos. Movelos juntos o agrupalos con el clic derecho.

![Ventana Calcar vectores del PDF con las opciones de incluir bordes y largo mínimo.](img/dlg_calcar.png)
*Figura 21. La ventana de calcar vectores.*

Si dice «No se encontraron vectores con esas opciones», el PDF no tiene líneas para calcar (o son más cortas que el mínimo). En el PDF de práctica, la página 2 tiene un recuadro.

![Hoja de la página 2 del PDF con un recuadro calcado y elegido, y sus propiedades a la derecha.](img/calcar_pagina2.png)
*Figura 22. Un recuadro calcado del PDF.*

### Símbolos táctiles

Son dibujos listos para usar: **Norte**, **Escala**, **Capital**, **Ciudad**, **Interés**, **Escuela**, **Puente**, **Río** y **Ruta**.

1. En **Tamaño (mm)** escribí el tamaño. El mínimo es **6 mm**: un símbolo más chico no se distingue al tacto. Por defecto es 8.
2. Hacé clic en el símbolo que querés. Aparece en la hoja y queda elegido.
3. Movelo con las flechas del teclado o con el mouse. Con Mayúscula mueve más rápido.

Los símbolos son objetos comunes: los podés mover, escalar, rotar o editar vértice por vértice.

### Generar clave

La **clave** (o leyenda) explica qué significa cada línea o textura del gráfico. El programa la arma solo.

1. Dibujá tu gráfico con distintas líneas y rellenos.
2. En **Insertar**, grupo **Clave**, hacé clic en **Generar clave**.
3. Aparece una muestra de cada combinación, con su nombre en braille, en la capa «claves».
4. Si hay lugar libre abajo de la hoja, la arma ahí. Si no, la arma en una **página nueva**, del mismo tamaño.
5. Se puede deshacer con [[Ctrl+Z]].

![Página de la clave con tres muestras de línea y relleno y su nombre en braille a la derecha de cada una.](img/clave_resultado.png)
*Figura 23. Una clave armada en una hoja aparte.*

> **Consejo:** poné nombres a tus elementos (en la lista **Páginas y elementos**, botón **Renombrar**). El nombre se usa para el rótulo braille de la clave.

## 8. Pestaña Formato

**Para qué sirve:** páginas nuevas, estilo de las líneas y los rellenos, y plantillas de hoja.

![Cinta de Formato con los grupos Página nueva, Estilo del dibujo, Puntos y Plantillas de hoja.](img/cinta_formato.png)
*Figura 24. La pestaña Formato.*

### Página nueva

**Horizontal** y **Vertical** agregan una hoja A4 en blanco al documento, en esa orientación. Se suman como una página más: la elegís arriba, en **Página**.

### Estilo del dibujo: línea y relleno

Antes de dibujar, elegí cómo va a ser el trazo. También lo podés cambiar después en las **Propiedades** del elemento elegido.

- **Estilo de línea:** Continua, Punteada, Rayada, Punto y raya o Ninguna.
- **Relleno táctil:** Ninguno, Retícula, Horizontales, Diagonales o Disperso. Solo se aplica a las formas cerradas (polígono, rectángulo, elipse).

Cada estilo se siente distinto al tacto. En el panel de la derecha, **Ver muestras de líneas y rellenos** te muestra cómo quedan a escala real.

![Propiedades de un polígono elegido: nombre, posición y tamaño, botones para transformar, estilo de línea, relleno y capa.](img/panel_propiedades.png)
*Figura 25. Las propiedades de un elemento elegido.*

Cambiar el estilo de un elemento ya dibujado:

1. Elegilo con un clic (herramienta **Elegir y mover**).
2. En **Propiedades**, elegí el estilo en **Línea** o **Relleno**.

### Ralear puntos

Si hay puntos demasiado juntos, **Ralear puntos** quita los puntos de dibujo que están a menos de la separación mínima (2 mm por defecto). Nunca toca el braille.

1. Hacé clic en **Ralear puntos**.
2. Mirá el mensaje de abajo: dice cuántos puntos quitó, o que no hizo falta quitar ninguno.
3. Se puede deshacer.

### Plantillas de hoja

Una plantilla guarda lo que hay en la página (encabezado, cuadros, marcos, símbolos) para crear páginas nuevas con eso ya puesto.

1. Armá la página como quieras.
2. Hacé clic en **Guardar plantilla**.
3. Escribí un nombre y tocá **Guardar plantilla**.
4. Para usarla: **Página desde plantilla**, elegila de la lista y tocá **Crear página nueva**.

Se guarda en este navegador. Con **Exportar .json** la llevás a otra computadora, y con **Importar plantilla .json** la traés.

![Ventana Plantillas de hoja con el nombre para guardar la página actual y la lista de plantillas guardadas.](img/dlg_plantillas.png)
*Figura 26. La ventana de plantillas.*

## 9. Pestaña Dibujar

**Para qué sirve:** dibujar líneas, formas y mapas en relieve, y corregirlos.

![Cinta de Dibujar con los grupos Elegir, Formas, Mapas, Medir y Corregir.](img/cinta_dibujar.png)
*Figura 27. La pestaña Dibujar.*

Los dibujos se convierten en puntos cada cierta distancia (**Paso**, 2 mm por defecto). Todo se dibuja en **milímetros**.

### Cómo usar las herramientas

1. Elegí la herramienta en la cinta. El botón queda marcado.
2. Elegí antes el **Estilo de línea** y el **Relleno** en la pestaña Formato.
3. Dibujá en la hoja.
4. Cuando termines, volvé a **Elegir y mover** (o apretá [[V]]).

El panel de la derecha, **Opciones de la herramienta**, cambia según la herramienta y te explica cómo usarla.

![Panel Opciones de la herramienta de Elegir y mover, con la explicación, las muestras de líneas, la separación entre dibujo y braille y el modo mapa táctil.](img/panel_herramienta.png)
*Figura 28. El panel «Opciones de la herramienta».*

### Elegir y mover

- Un clic elige un elemento; arrastrar lo mueve.
- Con **Mayúscula** podés elegir varios.
- Con el elemento elegido, las flechas lo mueven un paso de grilla y **Suprimir** lo borra.
- **Escape** lo suelta.
- **Clic derecho** abre el menú de acciones: cortar, copiar, pegar, traer al frente, enviar atrás, bloquear, ocultar, agrupar, desagrupar, duplicar, borrar y alinear.

![Menú de clic derecho sobre un elemento con las opciones Cortar, Copiar, Pegar, Traer al frente, Enviar atrás, Bloquear, Ocultar, Agrupar, Desagrupar, Duplicar, Borrar y Alinear.](img/menu_clic_derecho.png)
*Figura 29. El menú de clic derecho.*

### Línea, rectángulo, elipse y punto

1. Elegí la herramienta (**Línea**, **Rectángulo**, **Elipse** o **Punto**).
2. Para línea, rectángulo y elipse: apretá en el punto de inicio, arrastrá y soltá en el final.
3. Para **Punto**: hacé un clic donde va el punto.

### Polígono (formas completas)

Con **Polígono** dibujás una forma entera, como en Word: arrastrás y ves toda la forma antes de soltar.

1. Elegí **Polígono**.
2. En **Opciones de la herramienta**, elegí la **Forma**: triángulo, cuadrado, rombo, pentágono, hexágono, octógono, polígono regular (con la cantidad de **Lados**, de 3 a 12), estrella de 5 puntas o flecha.
3. Apretá en una esquina de la hoja, arrastrá y soltá. Mientras arrastrás ves el contorno completo (línea fina) y los puntos que se van a imprimir.
4. Con **Mayúscula** la forma mantiene la proporción (queda regular).
5. Al soltar, la forma queda elegida con sus **manijas**: arrastrá una esquina para cambiar el tamaño, la manija de arriba para girarla, o el interior para moverla.

![Hexágono mientras se arrastra: contorno fino continuo y los puntos que se imprimirán.](img/poligono_forma.png)
*Figura 30. Un hexágono mientras se dibuja.*

Si preferís ir punto por punto, elegí la forma **Libre (punto por punto)**.

### Polilínea y polígono libre

La **polilínea** es una línea con muchos vértices. El **polígono libre** es lo mismo, pero se cierra solo.

1. Elegí **Polilínea** (o **Polígono** con la forma **Libre**).
2. Hacé un clic en cada vértice (cada esquina). Mientras movés el mouse ves el trazo completo como una línea fina desde el primer vértice hasta el cursor, con los vértices marcados, los puntos que se imprimirán y una medida con el largo y el ángulo del tramo.
3. Para **terminar**, elegí una forma:
   - **Doble clic** en el último punto.
   - Apretar **Enter**.
   - **Clic derecho** y elegir **Terminar polilínea**.
   - En el polígono también cierra un clic sobre el primer punto.
4. Al terminar queda elegida, con manijas para cambiar el tamaño, girarla o moverla.
5. Para **cancelar** todo el trazo, apretá **Escape** (o clic derecho → **Cancelar trazo**).
6. Para sacar solo el último vértice, clic derecho → **Deshacer último vértice**.

### Líneas rectas: que no se vean «escalonadas»

En la grilla de la impresora, una línea apenas inclinada se dibuja con saltos de una columna, y parece cortada. Para evitarlo:

- Con **Línea**, **Polilínea** o **Polígono libre**, un tramo que queda a menos de 3° de la horizontal o la vertical **se endereza solo**. Se puede desactivar en **Opciones de la herramienta → Enderezar líneas casi rectas**.
- Con **Mayúscula** apretada, el ángulo se ajusta a múltiplos de 15°.
- Para un objeto que ya existe: elegilo y apretá **Enderezar** (en **Propiedades → Transformar**, o en el menú de clic derecho). Endereza los tramos a menos de 5° de la horizontal o la vertical, en un solo paso que se puede deshacer.

![Polilínea en construcción con una etiqueta oscura que indica el largo del tramo en milímetros y el ángulo.](img/polilinea_medida.png)
*Figura 31. Una polilínea mientras se dibuja: trazo completo, vértices marcados y medida del tramo.*

![Menú de clic derecho durante el trazo con las opciones Terminar polilínea, Deshacer último vértice y Cancelar trazo.](img/menu_trazo.png)
*Figura 32. El menú de clic derecho durante el trazo.*

> **Ojo:** si abriste el menú de clic derecho y apretás Escape, se cierra el menú pero el trazo sigue. Apretá Escape otra vez para cancelarlo.

### Mano alzada

Dibuja como con un lápiz.

1. Elegí **Mano alzada**.
2. Mantené apretado el botón del mouse y dibujá.
3. Soltá para terminar. El mensaje dice cuántos puntos se agregaron.

### Lazo magnético

Sirve para **trazar un mapa** siguiendo los bordes de una imagen de fondo. El imán pega el trazo a las líneas.

Antes, cargá la imagen: **Insertar → Imagen de referencia** (capítulo 7).

1. Elegí **Lazo magnético** (o apretá [[L]]).
2. En el panel de la derecha elegí el **Significado del lazo** (costa, río, límite, ruta, área de agua u otro).
3. Hacé clic sobre el borde, para empezar. Cada clic siguiente fija un punto: el imán propone el recorrido pegado a la línea.
4. Podés arrastrar un punto fijado para corregirlo, o apretar **Retroceso** (o [[Ctrl+Z]]) para quitar el último.
5. Para **terminar la línea sin cerrarla**: doble clic o **Enter** (hacen falta al menos 2 puntos).
6. Para **cerrar la forma**: hacé clic cerca del primer punto. El mensaje dice «Forma cerrada».
7. **Escape** cancela todo el lazo.

![Lazo magnético en uso sobre un mapa de referencia: el trazo rojo sigue la costa gris y hay varios puntos ya fijados.](img/lazo_en_uso.png)
*Figura 33. El lazo magnético siguiendo la costa.*

![Mapa con la costa ya trazada con puntos rojos y el panel Propiedades con el nombre Costa.](img/lazo_final.png)
*Figura 34. El lazo ya cerrado. El elemento se llama «Costa».*

En el panel de la herramienta podés ajustar:

- **Imán** (casilla): apagado, el lazo une tus clics con tramos rectos.
- **Intensidad:** cuánto se pega a los bordes.
- **Radio** (mm): hasta dónde busca el borde.
- **Simpl.** (simplificación): cuánto alisa el trazo.

![Panel de opciones del lazo magnético con el significado, el imán, la intensidad, el radio y la simplificación.](img/panel_lazo.png)
*Figura 35. El panel del lazo magnético.*

> **Consejo:** si el mapa tiene bordes muy finos, subí el radio. Si el trazo sale con muchos zigzags, subí la simplificación.

### Medir

Mide distancias en milímetros. **No crea nada.**

1. Elegí **Medir** (o apretá [[M]]).
2. Apretá en el primer punto y **arrastrá** hasta el segundo.
3. La etiqueta oscura muestra el largo (en mm) y el ángulo.
4. El mensaje de abajo, y el lector de pantalla, leen el largo y los desplazamientos horizontal y vertical.

![Medición en la hoja: una línea punteada roja entre dos puntos con una etiqueta que dice 76,2 mm y 336,8 grados.](img/medir.png)
*Figura 36. Midiendo una distancia.*

Con el teclado: las flechas mueven el cursor, **Enter** fija el primer punto y el segundo.

### Editar vértices

Mueve, agrega o borra las esquinas de una línea o polígono ya dibujado.

1. Elegí **Editar vértices**.
2. Hacé clic en la línea o forma. Aparecen sus vértices.
3. **Arrastrá** un vértice para moverlo.
4. **Doble clic** sobre un tramo agrega un vértice.
5. Para borrar un vértice, elegilo y apretá **Supr**.
6. Con el teclado: **Tab** elige el vértice siguiente, las flechas lo mueven y **Insertar** (o +) agrega uno después.

![Línea con vértices en edición: el vértice elegido se ve más grande y la barra de estado dice Vértice 3 de 4.](img/editar_vertices.png)
*Figura 37. Editando los vértices de una línea.*

### Borrar línea

Borra una línea entera con un clic.

1. Elegí **Borrar línea**.
2. Hacé clic sobre la línea. Se borra.
3. Con **Alt** apretado, solo se borra el tramo donde hiciste clic.
4. Se puede deshacer con [[Ctrl+Z]].

### Tijera

Corta una línea en dos.

1. Elegí **Tijera**.
2. Hacé clic en el lugar de la línea donde querés cortar. El mensaje dice «Línea cortada en dos».

### Goma

Borra puntos fijos de una zona.

1. Elegí **Goma**.
2. Arrastrá sobre los puntos que querés borrar.
3. El mensaje dice cuántos puntos se borraron.
4. El tamaño de la goma se cambia con **Radio de la goma** en el panel de la derecha.

### Unir líneas

Une dos líneas por sus extremos cercanos.

1. Elegí **Elegir y mover**.
2. Hacé clic en una línea. Después, con **Mayúscula** apretada, hacé clic en la otra.
3. En **Dibujar**, grupo Corregir, hacé clic en **Unir líneas**.
4. El mensaje dice «Dos líneas unidas».

### Agregar una forma por coordenadas

Si no podés usar el mouse, abrí **Agregar forma por coordenadas** en el panel de la derecha. Elegís el tipo de forma y escribís las posiciones en milímetros.

### Separar el dibujo del braille

En el panel **Opciones de la herramienta** hay dos opciones para que el dibujo no tape al braille:

- **Separar el dibujo del braille:** quita los puntos del dibujo que quedan a menos de cierta distancia de un cuadro braille. Por defecto, 3 mm.
- **Modo «Mapa táctil»:** deja **6 mm** libres entre el braille y el dibujo, medidos sobre los puntos ya ajustados a la grilla. Úsalo en mapas.

## 10. Pestaña Ver

**Para qué sirve:** cambiar cómo se ve la hoja, sin cambiar lo que se imprime.

![Cinta de Ver con la opacidad del fondo, la vista, marcar texto en tinta y las capas visibles.](img/cinta_ver.png)
*Figura 38. La pestaña Ver.*

### Fondo y marcas

- **Opacidad del fondo:** hace más claro o más oscuro el PDF de fondo. Probá bajarlo para ver mejor los puntos.
- **Vista:** **Puntos sobre el fondo** (el PDF y los puntos) o **Solo puntos** (solo lo que se va a imprimir).
- **Marcar texto en tinta:** resalta los textos del PDF.

![Hoja en la vista Solo puntos: se ve únicamente el braille y los dibujos, sin el PDF de fondo.](img/vista_solo_puntos.png)
*Figura 39. La vista «Solo puntos».*

### Capas visibles

Los elementos viven en cuatro capas: **referencia**, **dibujo**, **rotulos** y **claves**. Tildá o destildá una capa para mostrarla u ocultarla. Una capa oculta **no se imprime**.

### Zoom

En la barra de arriba de la hoja: **−** aleja, **+** acerca, y **Ajustar** encaja la hoja en pantalla. A mayor zoom, más fácil dibujar con precisión.

## 11. Pestaña Impresora

**Para qué sirve:** preparar la impresora, calibrarla e imprimir.

![Cinta de Impresora con los grupos Imprimir, Configuración y Pruebas.](img/cinta_impresora.png)
*Figura 40. La pestaña Impresora.*

### Preparar impresora

No hace falta buscar ni instalar controladores de Index. La Everest-D V4 por USB usa la clase estándar de Windows y el programa le manda los datos en crudo (RAW).

1. Conectá la Index por USB y encendela.
2. En **Impresora**, hacé clic en **Preparar impresora**.
3. Tocá **Buscar la impresora**. El programa te dice si la encontró (por ejemplo, en `USB004`).
4. Si ya hay una impresora lista, usala con **Usar esta impresora**.
5. Si falta crearla, tocá **Preparar (Windows pedirá permiso)**. Windows muestra **un solo** pedido de permiso de administrador. Aceptalo.
6. Se crea la impresora «Braille Index (Editor Braille)». No se comparte ni queda como predeterminada.
7. Para probar, usá **Imprimir hoja de prueba…**: manda una hoja chica con una fila de puntos.

Si cancelás el permiso, no se crea nada.

**Impresora por red (sin USB):** desplegá esa opción, escribí la IP y probá la conexión (puerto 9100). No pide permiso de administrador.

### Imprimir

1. Revisá el resumen y los avisos de arriba en la ventana.
2. Elegí el **Destino**: **Impresora de Windows (envío RAW)** o **Por red (IP y puerto)**.
3. En **Formato** dejá **Grilla ESC BEL (.prn, Everest V4)**. Es el que anda con esta impresora.
4. Poné las **Copias**.
5. Tildá la casilla de confirmación. Sin ella, el botón **Enviar a la impresora** no se activa.
6. Hacé clic en **Enviar a la impresora**.

Se imprime la **página que estás viendo**. Para imprimir otra, cambiala arriba en **Página**.

### Perfil de impresora

El perfil guarda cómo entra la hoja y los ajustes finos de la impresora. Casi siempre lo dejás como está.

![Ventana Perfil de impresora con las secciones Carga de la hoja, Márgenes no imprimibles, Braille y puntos, Formato de salida e Impresora.](img/dlg_perfil.png)
*Figura 41. La ventana del perfil de impresora.*

Datos importantes:

- **Cómo entra la hoja:** con la Everest real, la hoja entra **parada**. Una página horizontal se gira 90° al imprimir.
- **Márgenes no imprimibles:** la franja donde no se puede imprimir.
- Los cambios se guardan con **Guardar perfil**. **Valores por defecto** vuelve a los de fábrica.

> **Ojo:** no cambies los valores de «Formato de salida» si no sabés qué hacés. Una cifra mal puesta puede dejar de imprimir.

### Calibración

Si el braille sale corrido, hay que calibrar.

![Ventana Calibración con los pasos para medir la hoja impresa y los campos de distancias.](img/dlg_calibracion.png)
*Figura 42. La ventana de calibración.*

1. En **Impresora**, hacé clic en **Calibración…**.
2. Tocá **Imprimir la hoja…** (o **Descargar hoja .ibe**). Imprimila en **papel**.
3. Con una regla, medí en la hoja impresa: el centro de la cruz de arriba a la izquierda desde el borde izquierdo y desde el borde de arriba (deberían ser 20 mm), la distancia entre las dos cruces de arriba y entre las dos de la izquierda.
4. Escribí las medidas en la ventana.
5. Tocá **Calcular y guardar en el perfil**.
6. Volvé a imprimir la hoja para comprobar.

### Hoja de prueba de texturas

Crea una página nueva con **todos los estilos** para que los imprimas y los sientas con los dedos. Tiene líneas continua, punteada y rayada en pares separados a 2,0, 4,1 y 6,2 mm, los cuatro rellenos y rótulos braille a esas mismas distancias de una línea.

1. En **Impresora**, grupo Pruebas, hacé clic en **Hoja de prueba de texturas**.
2. Se agrega una página al final.
3. Imprimila en papel o acetato y pasá el dedo.
4. Anotá qué estilos se distinguen y a qué distancia.

![Hoja de prueba de texturas con pares de líneas, cuatro rellenos y rótulos braille.](img/hoja_texturas.png)
*Figura 43. La hoja de prueba de texturas.*

> **Consejo:** hacela imprimir a alguien que lea braille. Sus dedos son la mejor prueba.

## 12. Actualizar, atajos y comentarios

Estas opciones están en **Archivo**, grupo **Programa**.

### Guía de uso

El botón **Guía de uso** abre esta guía en una pestaña nueva del navegador. También hay un enlace en la ayuda de atajos (F1).

### Actualizar

El programa puede buscar versiones nuevas.

1. Hacé clic en **Actualizar**.
2. Si ya tenés la última, lo dice.
3. Si hay una nueva, pide confirmación, la descarga, verifica su huella SHA256 y se reabre actualizado.
4. Tu perfil y tu calibración no se tocan.

![Ventana Buscar actualizaciones que dice Ya tenés la última versión (2.0.3).](img/dlg_actualizar.png)
*Figura 44. La ventana de actualizaciones.*

Si la carpeta del programa no se puede modificar (por ejemplo, está en «Archivos de programa»), descargá el `.zip` nuevo y reemplazá la carpeta a mano. Se necesita internet solo para esto.

### Atajos de teclado

Apretá **F1** (o el botón **Atajos**). Se abre la lista de atajos y la versión del programa.

![Ventana Atajos de teclado con la tabla de atajos, un enlace a la Guía de uso y otro para enviar un comentario.](img/dlg_atajos.png)
*Figura 45. La ayuda de atajos (F1).*

### Comentarios

Si tenés una sugerencia o encontraste un error, escribinos.

1. Hacé clic en **Comentario**.
2. Tocá **Escribir correo**. Se abre tu programa de correo con la versión y el navegador ya escritos.
3. Si tu computadora no tiene programa de correo, tocá **Copiar dirección** y escribí desde donde quieras: **cienciachubut@gmail.com**.

![Ventana Envianos tu comentario con la dirección de correo y los botones Escribir correo, Copiar dirección y Cerrar.](img/dlg_comentario.png)
*Figura 46. La ventana para enviar un comentario.*

## 13. Trabajar con el teclado y el lector de pantalla

El programa está pensado para usarse con teclado y con lector de pantalla.

### Moverte por la pantalla

- **Tab** va al siguiente control. **Mayús+Tab** vuelve al anterior.
- En las pestañas de la cinta, usá las **flechas izquierda y derecha**. **Inicio** va a la primera y **Fin** a la última.
- Los paneles de la derecha son títulos que se abren y cierran. Los leés con los atajos de encabezados de tu lector.
- La hoja es un «lienzo». Cuando la enfocás, el lector te explica qué teclas funcionan.
- **Páginas y elementos** es una lista de todo lo que hay en la hoja. Es la alternativa en texto al dibujo: ahí podés elegir, renombrar y borrar.

![Panel Páginas y elementos con las capas Referencia, Dibujo, Rótulos y Claves y la lista de elementos de la página, cada uno con su botón Renombrar.](img/panel_elementos.png)
*Figura 47. El panel «Páginas y elementos», la lista en texto de todo lo que hay en la hoja.*

### Atajos principales

- [[Ctrl+O]]: abrir un PDF.
- [[Ctrl+S]]: guardar. [[Ctrl+Mayús+S]]: guardar como.
- [[Ctrl+P]]: imprimir.
- [[Ctrl+Z]] / [[Ctrl+Y]]: deshacer / rehacer.
- [[Ctrl+C]], [[Ctrl+X]], [[Ctrl+V]]: copiar, cortar, pegar. [[Ctrl+D]]: duplicar.
- [[Ctrl+G]] / [[Ctrl+Mayús+G]]: agrupar / desagrupar. [[Ctrl+A]]: elegir todo.
- [[V]], [[L]], [[M]]: elegir y mover, lazo, medir (fuera de los campos de texto).
- Flechas: mover el elemento un paso de grilla. Con Mayús, cinco pasos.
- **Av Pág** / **Re Pág:** elegir el elemento siguiente o anterior.
- **Supr:** borrar. **Escape:** cancelar o soltar.
- **Enter** o doble clic: terminar la polilínea o cerrar el polígono libre.
- **Mayúscula** al dibujar: ángulos de 15° (línea, polilínea, polígono libre) o proporción (polígono por forma).
- **Tecla de menú** o [[Mayús+F10]]: abrir el menú de acciones del elemento (es el clic derecho).
- [[F1]] o **?**: la ayuda de atajos.

### Dibujar sin mouse

- Con **Editar vértices**: **Tab** elige el vértice, las flechas lo mueven, **Insertar** agrega y **Supr** borra.
- Con el **lazo** y **Medir**: las flechas mueven el cursor y **Enter** fija un punto.
- Con **Agregar forma por coordenadas** escribís las posiciones en milímetros.
- Los cuadros braille se crean y se mueven desde sus campos de texto y números, sin mouse.

## 14. Buenas prácticas para gráficos táctiles

Estos criterios vienen de guías internacionales de gráficos táctiles (BANA, CBE/ONCE, UKAAF). Son **criterios para probar** con lectores reales: no son normas obligatorias para esta impresora. El detalle está en `docs/investigacion_graficos_tactiles.md`.

### Separaciones

- **Entre un símbolo y otro elemento:** al menos 3 mm.
- **Entre líneas paralelas:** 5 mm es lo mejor para que se distingan.
- **Entre el braille y el relieve del mapa** (un río, una costa): unos 6 mm. Por eso existe el **Modo «Mapa táctil»**.
- La grilla de la impresora es de 2,05 × 2,02 mm: para tener 3 mm reales hacen falta **dos pasos** de grilla; para 5 mm, **tres pasos**.

### Cuántos estilos usar

- No más de **cinco** texturas ni cinco estilos de línea en una hoja. Más que eso se vuelve difícil de leer.
- Para esta impresora, empezá con **2 o 3 texturas** y **2 o 3 líneas** por hoja.
- Si hay más información, repartila en varias hojas.

### Símbolos

- Un símbolo de un solo punto no se reconoce. Hacelos de **6 mm o más** de diámetro.
- Usá símbolos distintos entre sí, y siempre los mismos en todo el trabajo.

### La clave

- Poné siempre una **clave** que explique cada línea y cada textura.
- Usá **Generar clave** (capítulo 7). Ponela en una zona lisa o en una hoja aparte.
- Anunciá dónde está la clave antes de que la persona lea el mapa.

### Orientación y escala

- Poné el **norte arriba** y usá el símbolo **Norte**. Si giraste el mapa, es todavía más importante.
- Agregá un título en braille y, si el mapa no está a escala, una nota que lo diga.
- Un marco ayuda a ubicarse, pero que no se confunda con una costa o un límite.

### Simplificar

- Dibujá solo lo necesario para lo que querés enseñar.
- Evitá zigzags mínimos, ríos que se cruzan, cuadrículas muy densas y texturas en zonas diminutas.
- Los rótulos van en zonas lisas, no sobre una textura.

### Antes de imprimir

1. Apretá **Comprobar** y leé los avisos.
2. Usá **PDF 1:1** para ver el calce.
3. Imprimí primero en papel y pasá los dedos.
4. Probá con una persona que lea braille.
5. Recién ahí, acetato.

## 15. Solución de problemas

### El programa no abre

- **Windows bloquea el programa («Windows protegió su PC»):** elegí **Más información** y **Ejecutar de todas formas**. El programa no está firmado, pero es el mismo que descargaste.
- **El antivirus lo borra o lo frena:** agregá la carpeta «Editor Braille» a las excepciones del antivirus. Pedí ayuda a quien administra tu computadora.
- **No pasa nada al hacer doble clic:** asegurate de haber descomprimido **toda** la carpeta. No se puede abrir desde dentro del `.zip`.
- **Se abre una pestaña en blanco:** esperá unos segundos y recargá la página (tecla F5).

### Aparece «Failed to fetch»

Quiere decir que **el programa se cerró** y el navegador ya no puede hablar con él.

1. Volvé a abrir **Editor Braille.exe**.
2. Al abrirse, el programa ofrece **recuperar** tu último trabajo.
3. Si no aparece, usá **Archivo → Recuperar copia**.

### No aparece la impresora

1. Revisá que la Index esté **encendida** y conectada por **USB**.
2. En **Impresora → Preparar impresora**, tocá **Buscar la impresora**.
3. Si el programa dice que ya hay una lista, elegila en la ventana de **Imprimir**.
4. Si dice que falta, tocá **Preparar (Windows pedirá permiso)** y aceptá.
5. Si Windows no te deja, pedile a alguien con cuenta de administrador que ponga su clave en el cartel. El programa lo detecta.
6. Probá otro cable USB o otro puerto.
7. Si querés usar la red, probá la IP en **Impresora por red**.

### El trazo no termina

Estás dibujando una polilínea, un polígono o un lazo y no se cierra.

1. Hacé **doble clic** en el último punto.
2. O apretá **Enter**.
3. O hacé **clic derecho** y elegí **Terminar**.
4. Para cancelar, **Escape**. Si abriste el menú, apretá Escape dos veces.
5. Si el teclado no responde, hacé un clic en la hoja para enfocarla.

### Se cerró y no guardé

1. Abrí el programa de nuevo.
2. Si aparece **Trabajo sin guardar**, tocá **Recuperar**.
3. Si no, **Archivo → Recuperar copia** y elegí la más nueva.
4. Si al guardar aparece **No se pudo guardar**, tocá **Descargar una copia**.

### El braille sale corrido

- Hacé la **calibración** (capítulo 11).
- Revisá el **Perfil**: cómo entra la hoja (parada o apaisada).
- Probá siempre en papel antes de usar acetato.

### El braille es más ancho que la tinta

Es normal: el braille ocupa más lugar que la tinta. Por ejemplo, «LISTA 1005» ocupa 74,5 mm en braille contra 38 mm impresos. Abreviá el texto o partilo en renglones.

### Entender los avisos

El botón **Avisos** (abajo a la derecha) muestra la lista. Los avisos más comunes:

- **El braille ocupa más que el texto impreso:** abreviá o partí en renglones.
- **Puntos fuera de la hoja o en la zona no imprimible:** movelos hacia adentro.
- **Cuadros que se chocan:** separalos.
- **Puntos a menos de la separación mínima (2 mm):** usá **Ralear puntos** o separá los elementos.
- **Líneas casi paralelas a menos de 5 mm:** aparece al apretar **Comprobar**. Conviene separarlas.
- **Caracteres sin transcripción:** el programa no sabe pasar ese signo a braille y lo omitió.

Un aviso no bloquea la impresión: es una advertencia.

### La clave salió vacía o en otra hoja

La clave se arma en una página nueva cuando no hay lugar abajo de la hoja. Buscala en **Página**. Si dice que no hay líneas ni rellenos, dibujá algo primero.

## 16. Glosario

- **Acetato:** lámina transparente sobre la que se imprime el braille. Se superpone al papel con tinta.
- **Aviso:** mensaje del programa que advierte un posible problema antes de imprimir.
- **Braille grado 1:** braille letra por letra, sin abreviaturas (integral).
- **Capa:** grupo de elementos que se puede mostrar u ocultar (referencia, dibujo, rótulos, claves).
- **Celda braille:** el conjunto de seis puntos (dos columnas de tres) que forma una letra.
- **Clave (o leyenda):** explicación de qué significa cada línea o textura de un gráfico.
- **Cobertura braille:** lámina con el texto en braille que se pone sobre un documento en tinta.
- **Cuadro braille:** un texto en braille dentro de la hoja, que se puede mover y editar.
- **Disposición:** los cuadros braille y los dibujos de un trabajo, sin el PDF.
- **Grilla:** la cuadrícula invisible de puntos de la impresora. Los puntos solo pueden estar en sus cruces. Aquí mide 2,05 × 2,02 mm.
- **.ibe:** archivo de Index en formato de punto libre.
- **Lienzo:** la hoja que ves en pantalla, donde dibujás.
- **Perfil:** los ajustes de la impresora (cómo entra la hoja, márgenes, calibración).
- **.prn:** archivo con los datos para la Everest, en modo grilla.
- **Proyecto:** archivo `.braille.json` con todo tu trabajo.
- **RAW:** forma de enviar datos a la impresora sin que Windows los cambie.
- **Relleno táctil:** textura de puntos que llena una forma (retícula, horizontales, diagonales, disperso).
- **SVG:** archivo de dibujo vectorial (formas y líneas, no píxeles).
- **Tinta:** lo que está impreso en el papel común, en contraste con el braille en relieve.
- **Vector:** línea o forma definida por puntos y no por píxeles. Se puede agrandar sin perder calidad.
- **Vértice:** punto donde cambia de dirección una línea (una esquina).
- **Vectorizar:** convertir una imagen (píxeles) en líneas editables.

## 17. Contacto

¿Una duda, una sugerencia o un error? Escribinos.

- Desde el programa: **Archivo → Comentario → Escribir correo**.
- Por correo: **cienciachubut@gmail.com**.

Contanos qué querías hacer, qué pasó y, si podés, la versión del programa (aparece en la ayuda F1).
