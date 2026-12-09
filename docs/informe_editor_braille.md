# Editor Braille: antecedentes, aportes y posibilidades

**Coberturas braille y gráficos táctiles sobre materiales en tinta, para impresoras Index Everest-D**

Matias Chludil · Chubut, Argentina · Diciembre de 2026 · Versión del programa: 2.0.10

---

## Resumen

Editor Braille es un programa **gratuito, de código abierto (licencia MIT) y que funciona sin internet**. Fue desarrollado en Chubut por un docente de educación especial y lo distribuye la Secretaría de Ciencia y Tecnología provincial. Permite tomar un material escolar que ya existe en PDF, ubicar el braille **exactamente sobre el texto impreso** y agregar gráficos táctiles. El resultado se imprime como una **cobertura calibrada** en una impresora Index Everest-D. Así, el estudiante ciego y sus compañeros trabajan con la misma hoja.

Revisamos los antecedentes publicados en Argentina, Latinoamérica y el resto del mundo. La conclusión:

- Ya existían programas para transcribir braille, editores de gráficos táctiles y libros con braille impreso sobre la tinta.
- No encontramos otra herramienta **gratuita, de código abierto y sin conexión** que haga coberturas braille y gráficos táctiles sobre tinta con las **Index Everest-D V3 y V4**. Esas impresoras siguen en uso en muchas escuelas. Editor Braille está **probado en ambos modelos**.
- Lo que lo distingue es el flujo de trabajo completo: **PDF existente → textos detectados en su posición → cuadros braille editables → gráficos táctiles → cobertura calibrada**.

---

## 1. El problema

Las escuelas trabajan con fichas, planos, formularios y evaluaciones ya diagramados, casi siempre en PDF. Para que un estudiante ciego acceda al mismo material, hoy es habitual:

- volver a escribir el contenido en un editor braille, perdiendo la diagramación original;
- dibujar los gráficos desde cero en otro programa, o hacerlos a mano;
- probar, ajustar y reimprimir varias veces;
- y entregar una hoja **distinta** a la del resto del grupo.

La adaptación lleva tiempo docente y separa el material del estudiante ciego del de sus compañeros.

## 2. Qué es Editor Braille

1. **Abrir el material que ya existe.** Carga un PDF A4, horizontal o vertical, o una imagen como referencia.
2. **Detectar los textos en su lugar.** Si el PDF tiene texto, el programa encuentra cada fragmento con su posición en milímetros.
3. **Crear cuadros braille editables.** Cada texto elegido se transcribe a braille español y se ubica sobre la tinta. Se puede abreviar, alinear, partir en renglones o mover. La transcripción sigue a la Comisión Braille Española (B 2) y al *Código Matemático Unificado para Iberoamérica* (CIB, 2024): fracciones, números mixtos, decimales, ordinales y cifras agrupadas.
4. **Agregar gráficos táctiles.** Líneas, polígonos, elipses, texturas de relleno, mano alzada y lazo magnético para calcar sobre la referencia. También importa SVG y calca las líneas del PDF. Todo queda como objeto editable.
5. **Comprobar la legibilidad.** Avisa si hay puntos demasiado juntos, choques entre el braille y el dibujo, zonas no imprimibles o demasiadas texturas, según criterios de las guías BANA y CBE.
6. **Imprimir calibrado.** Usa un perfil de grilla ajustado para la Everest-D, con prueba en papel a tamaño real y regla de control de 100 mm. Así, el relieve coincide con la tinta, en papel o en acetato.

**Además:**
- Interfaz en español, accesible con teclado y lector de pantalla.
- Versión portable de 64 y 32 bits, que funciona desde **Windows 7**, sin instalar nada.
- Prepara la impresora con el controlador que ya trae Windows.
- Proyectos guardables y deshacer ilimitado.

## 3. Qué existía antes

### 3.1 Argentina

| Antecedente | Qué aportó | Diferencia con Editor Braille |
|---|---|---|
| **Pequén** (Lidia Miño y Marcelo Martinotti; nació de un prototipo de 2002) | Software argentino gratuito; su editor permite escribir e imprimir en tinta o en braille | Trabaja con texto corrido: no tiene gráficos táctiles ni cobertura sobre un PDF |
| **Tiflonexos** (2019) | Libros con braille impreso sobre el original en tinta, y libros con renglones alternados y un gráfico en relieve por página | Es producción de un centro especializado; no publica una herramienta de autoría para escuelas |
| **Biblioteca Argentina para Ciegos** y **Editora Nacional Braille y Libro Parlante** | Imprentas braille nacionales; servicio gratuito de transcripción de textos, gráficos y mapas escolares | Es un servicio centralizado: la escuela envía el material y espera la versión adaptada |
| **OpenBraille** (Universidad Nacional de La Plata) | Impresora braille de bajo costo con software de control propio | Resuelve el costo del hardware, no la adaptación de materiales |
| **Cursos de Tiflonexos para Everest** (2025) | Formación en Ebrai para preparar archivos para las Everest V4 y V5 | Herramienta de texto braille, sin cobertura sobre tinta |
| **EEE N.º 501 de Pehuajó** (2026) | Experiencia escolar con impresora braille y acetato para una carta de heladería | Muestra la necesidad real en las escuelas; no es un programa |
| **Apps universitarias** (Braileo y Brailling, entre otras) | Lectura de braille por cámara y teclados braille para el celular | Otro problema: lectura y escritura, no producción de láminas |

**Síntesis:** en Argentina ya había software braille gratuito, producción en tinta y braille y gráficos en relieve. No encontramos publicada la secuencia que reúne Editor Braille.

### 3.2 Latinoamérica y el mundo hispanohablante

- **Brasil: Braille Fácil y MONET** (Universidad Federal de Río de Janeiro e Instituto Benjamin Constant). Un editor de texto braille y un editor de gráficos táctiles, públicos y con cursos oficiales. Es el antecedente regional más parecido, pero está en portugués y no trabaja sobre el PDF original.
- **España: ONCE.** Tiene programas propios de transcripción (EBrai, QuickBraille, EDICO, Lambda). Para gráficos táctiles usa una herramienta comercial extranjera.

### 3.3 Internacional

| Herramienta | Licencia y costo | Index Everest V3/V4 | Tinta y braille en la misma hoja | Parte de un PDF existente con sus textos en su lugar |
|---|---|---|---|---|
| **Editor Braille** | **Gratis, código abierto (MIT)** | **Sí, probado en V3 y V4** | **Sí, cobertura calibrada** | **Sí** |
| TactileView 3 (HumanWare, 2025) | Paga; cientos de dólares por licencia | Sí (Everest) | Sí | No documentado: importa imágenes y SVG |
| Index Braille Tactile Graphics | Gratis; cerrado | Su página solo nombra modelos V5 | Sí, con asistente | No documentado |
| Biblos (Italia) | Gratis solo para uso personal; cerrado | Sí (V4) | No encontrado | No |
| Tiger Software Suite (ViewPlus) | Paga | Orientado a impresoras ViewPlus | Sí, en sus impresoras | No documentado |
| Duxbury DBT + QuickTac | DBT pago; QuickTac gratis | Sí | Impresión interlineal (renglones alternados) | No |
| ElPicsPrint (Elita Group) | Paga | Sí | No encontrado | No |
| BrailleBlaster (APH) | Gratis, código abierto | Sí | No: es texto braille, casi sin gráficos | No |

La investigación académica reciente (Universidad de Washington, MIT y generadores de mapas táctiles con OpenStreetMap) coincide en que **faltan herramientas dedicadas** para producir gráficos táctiles, incluso para diseñadores expertos.

## 4. Qué aporta Editor Braille

1. **Parte del material del aula.** No hay que rediseñar: el PDF de la ficha es el punto de partida y queda como referencia.
2. **Hoja compartida.** El braille queda sobre la tinta. El estudiante ciego y sus compañeros leen la misma página, y la docente puede seguir lo que el estudiante toca.
3. **Les da nuevas posibilidades a las impresoras que ya están en las escuelas.** Las Index Everest-D **V3 y V4**, sin comprar licencias ni equipos nuevos.
4. **Sin costos ni dependencias.** Es gratis, de código abierto y sin internet. Los materiales de los estudiantes no salen de la computadora.
5. **Llega a equipos viejos.** Funciona desde Windows 7, en 32 y 64 bits, como portable.
6. **Braille español actual.** Sigue a la CBE y al Código Matemático Unificado para Iberoamérica de 2024.
7. **Accesible para docentes ciegos.** Se maneja con teclado y lector de pantalla.
8. **Hecho desde la práctica.** Lo diseñó un docente de educación especial, a partir de las necesidades reales del aula.

## 5. Marco normativo

- **Ley 26.378** (2008) y **Ley 27.044** (2014): aprueban la *Convención sobre los Derechos de las Personas con Discapacidad* y le dan jerarquía constitucional. La Convención garantiza la accesibilidad y una educación inclusiva con braille y apoyos.
- **Ley 26.206** de Educación Nacional y **Resolución CFE 311/16:** configuraciones de apoyo para las trayectorias de estudiantes con discapacidad.
- **Ley 27.061** (Tratado de Marrakech) y **Ley 27.588**, que incorpora el artículo 36 quater a la Ley 11.723: permiten producir versiones accesibles de obras protegidas para personas con discapacidad visual.

Por este marco, adaptar en braille y relieve los materiales que usa un estudiante ciego es un derecho y una práctica respaldada.

## 6. Alcance y límites actuales

- **Impresoras probadas:** Index Everest-D V3 y V4. Otros modelos (Basic-D, familia V5) todavía no están probados.
- **PDF con texto:** la detección automática necesita un PDF con texto seleccionable. Un escaneo requiere escribir los rótulos a mano.
- **Diseño táctil:** un calco visual no garantiza una buena lectura táctil. Las láminas complejas conviene simplificarlas, poner la leyenda en otra hoja y probarlas con lectores braille.
- **Ahorro de tiempo:** está previsto medirlo en un piloto comparado.

## 7. Próximos pasos

- **Piloto comparado en escuelas.** Tres materiales de prueba (un formulario, un plano escolar y una ficha de matemática con gráfico y fracción) se preparan con el flujo habitual y con Editor Braille. Se mide el tiempo, los errores, la alineación y si los lectores resuelven la tarea sin ayuda.
- **Revisión externa de la transcripción** por especialistas en braille.
- **Más modelos de impresora**, según la demanda de las escuelas.
- **Plantillas y biblioteca local:** mapas de Chubut y de Argentina, recta numérica, ejes cartesianos y figuras.
- **Trabajo con instituciones:** Editora Nacional Braille, Biblioteca Argentina para Ciegos, Tiflonexos, escuelas especiales y equipos de otras provincias.

## 8. Cómo obtenerlo

- **Descarga** (Windows, 32 y 64 bits): [ciencia.chubut.gov.ar/app-inclusion/editor-braille](https://www.ciencia.chubut.gov.ar/app-inclusion/editor-braille/)
- **Código fuente y manual:** [github.com/chludil64-jpg/editor-coberturas-braille](https://github.com/chludil64-jpg/editor-coberturas-braille)
- **Licencia:** MIT. El ejecutable incluye PyMuPDF (AGPL-3.0); el código fuente está disponible en el repositorio.

---

## Fuentes

**Argentina**
- Pequén: [Acerca del proyecto](https://www.pequen.info/Acerca.html) y [Manual 4.0](https://www.pequen.info/Manual.pdf).
- Tiflonexos: [libros en braille sobre tinta (2019)](https://tiflonexos.org/node/283), [curso de impresoras Everest (2025)](https://www.tiflonexos.org/node/994).
- Presidencia de la Nación: [Biblioteca Argentina para Ciegos](https://www.argentina.gob.ar/node/115585), [Editora Nacional Braille y Libro Parlante](https://www.argentina.gob.ar/node/429425), [transcripción de materiales didácticos](https://www.argentina.gob.ar/servicio/solicitar-la-transcripcion-de-materiales-didacticos-braille).
- UNLP: [impresora braille de bajo costo](https://www.aacademica.org/del.giorgio.solfa/512.pdf?view).
- Dirección General de Cultura y Educación (Buenos Aires): [«Accesibilidad a la carta», EEE N.º 501 de Pehuajó](https://educaciondigital.abc.gob.ar/experiencias/accesibilidad-a-la-carta/).
- educ.ar: [Braileo](https://www.educ.ar/recursos/131881/braileo-una-app-que-apuesta-a-la-inclusion); Presidencia de la Nación: [Brailling](https://www.argentina.gob.ar/noticias/brailling-una-app-que-ayuda-personas-con-discapacidad-visual).

**Latinoamérica y España**
- Instituto Benjamin Constant: [Braille Fácil](https://www.gov.br/ibc/pt-br/centrais-de-conteudos/publicacoes/revista-cientifica-2014-benjamin-constant/copy_of_livros/materiais-didaticos-1/apostila_transcricao_bf_secadi_2021.pdf) y [curso de MONET](https://www.gov.br/ibc/pt-br/extensao/cursos-de-formacao-continuada/anexos/ementa-do-curso-introducao-ao-programa-monet_presencial_2026.pdf).
- ONCE: [guía de EBrai](https://educacion.once.es/enlaces-guia-tic/7-3-guia-basica-del-programa-ebrai-ene-2023.pdf/at_download/file), [publicaciones del Consejo Iberoamericano del Braille](https://www.once.es/servicios-sociales/braille/consejo-iberoamericano/publicaciones-tecnicas-del-consejo-iberoamericano-del-braille-cib).

**Internacional**
- HumanWare: [TactileView 3](https://www.humanware.com/en-usa/news/product-announcements/tactileview-update-v-3/).
- Index Braille: [Tactile Graphics](https://indexbraille.com/learn-more/index-braille-tactile-graphics/).
- Di Grande: [Biblos 5.01](https://www.digrande.it/en/Books/WhatsNew/biblos-5-01) y [licencia](https://www.digrande.it/en/Books/BiblosGuide/download-and-install-biblos).
- ViewPlus: [Tiger Software Suite 9](https://viewplus.com/product/tiger-software-suite9/).
- Duxbury: [QuickTac](https://duxburysystems.com/quicktac.asp); APH: [BrailleBlaster](https://brailleblaster.org/faq.php).
- Elita Group: [ElPicsPrint](https://www.indexbraille.com/en-us/support/braille-editors/elpicsprint-tactile-graphic-editor).
- Investigación: [Tactile Graphics, Universidad de Washington](https://tactilegraphics.cs.washington.edu/), [Tactile Vega-Lite, MIT](https://vis.mit.edu/pubs/tactile-vega-lite.pdf), [Touch Mapper](https://github.com/skarkkai/touch-mapper).
- Normas de diseño táctil: [BANA, *Guidelines and Standards for Tactile Graphics*](https://www.brailleauthority.org/guidelines-and-standards-tactile-graphics); [CBE, documento R2 sobre mapas](https://www.once.es/servicios-sociales/braille/comision-braille-espanola/documentos-tecnicos/documentos-tecnicos-relacionados-con-materiales-en-relieve).

**Normativa**
- [Ley 27.061](https://www.argentina.gob.ar/normativa/nacional/ley-27061-240786/texto) · [Boletín Oficial: Ley 27.588](https://www.boletinoficial.gob.ar/detalleAviso/primera/324835/1) · [Resolución CFE 311/16](https://argentina.gob.ar/sites/default/files/2023/06/res._cfe_311-16_anexos.pdf) · [Normativa nacional](https://www.argentina.gob.ar/normativa).

*La comparación se basa en documentación pública a diciembre de 2026. No se probaron físicamente los programas de terceros. Puede haber desarrollos internos o no publicados que no figuran aquí.*
