# Antecedentes y posibilidades del Editor Braille

**Fecha:** 9 de diciembre de 2026. **Versión analizada:** 2.0.10.
**Método:** documentación del repositorio y búsquedas web en fuentes públicas: fabricantes, manuales, organismos públicos y repositorios académicos. Se integró y cotejó una investigación previa hecha con Codex, aportada por el usuario. No se instalaron ni probaron programas de terceros ni se imprimió con ellos.
**Criterio:** es una **comparación documental**. No certifica primacía y no prueba la ausencia de desarrollos internos o sin publicar.
**Marcas:** **[V]** verificado en la fuente enlazada · **[P]** fuente parcial, vieja o de un revendedor · **[NV]** no verificado: la fuente no cargó, o el dato viene de conocimiento previo o solo de la investigación de Codex.
**No repite:** las funciones de dibujo ([investigacion_editores_tactiles.md](investigacion_editores_tactiles.md)), las normas de diseño táctil ([investigacion_graficos_tactiles.md](investigacion_graficos_tactiles.md)) ni el análisis de ElPicsPrint ([analisis_elpicsprint.md](analisis_elpicsprint.md)).

---

## 1. Resumen ejecutivo

- **Hay antecedentes argentinos, pero no del mismo flujo.** En Argentina ya existían:
  - software gratuito para editar e imprimir braille: **Pequén**, nacido de un prototipo de 2002 **[V]**;
  - libros con braille impreso sobre el original en tinta: **Tiflonexos, 2019** **[V]**;
  - una impresora de bajo costo: **OpenBraille, UNLP** **[V]**;
  - formación local en Ebrai para la Everest: **Tiflonexos, 2025** **[V]**.

  **Imprimir braille sobre tinta no es una novedad argentina.**
- **En el exterior también hay comparables:**
  - **TactileView 3** (HumanWare, agosto de 2025): tinta y braille en la misma hoja con impresoras como la Everest. Es pago.
  - **Index Braille Tactile Graphics**: gratuito, con asistente «Combine Ink & Braille».
  - **Biblos** (Italia): plantillas para la Everest-D V4 desde 2017.
  - **Tiger Suite 9** (ViewPlus) y **MONET + Braille Fácil** (Brasil).

  Por eso, «gratis», «del fabricante» o «tinta y braille» **ya no son diferenciales por sí solos**.
- **El diferencial que sí se sostiene es el flujo.** Parte de un **PDF A4 existente**, recupera sus textos **en su posición**, los convierte en **cuadros braille editables**, agrega gráficos y prepara una **cobertura calibrada** para una Index Everest-D, **sin conexión y sin pagar licencia**. No se encontró documentado en otra herramienta. TactileView importa imágenes y SVG, pero no se documenta que extraiga rótulos de un PDF manteniendo su diagramación **[V/NV]**.
- **Ventajas complementarias:**
  - licencia MIT e interfaz en español rioplatense;
  - portable para **Windows 7** (32 bits);
  - transcripción **CBE B 2 y CMU 2024**: no se encontró una tabla CMU en liblouis **[NV]**;
  - accesible con teclado y lector de pantalla.
- **Transcripción:** los errores en fracciones, números mixtos, ordinales, separadores y cifras agrupadas al partir renglones están **corregidos en la 2.0.10** (commits `80e62d5` y `862a0d1`). La ficha de Chubut todavía publica la 2.0.9: falta subir los zips.
- **Brechas:**
  - solo dos modelos probados (Everest-D V3 y V4, prueba del autor del 9/12/2026); falta una matriz por modelo y firmware;
  - no hay piloto con usuarios ni medición del ahorro de tiempo;
  - no hay biblioteca de gráficos ni graficador de funciones;
  - el ejecutable no está firmado;
  - depende de un solo mantenedor.
- **Próximo paso recomendado:** un **piloto comparado chico**: tres materiales de prueba, el flujo habitual frente al Editor Braille, y lectores braille. Además, una **matriz de compatibilidad** con estados verificado, declarado y pendiente.

---

## 2. Tablas comparativas

### 2.1 Producto, precio, licencia e idioma

| Programa | Responsable | Precio | Licencia | Español | Impresoras | Estado |
|---|---|---|---|---|---|---|
| **Editor Braille** | M. Chludil (Chubut) | Gratis | MIT (el `.exe` incluye PyMuPDF, AGPL) | Sí, rioplatense | Everest-D V3 y V4, probadas en impresoras reales | Activo, v2.0.10 (la ficha muestra 2.0.9) |
| TactileView 3 | Thinkable → HumanWare | USD 295 a 775 según el revendedor **[P]**; USD 595 en APH (según Codex) **[NV]**; gratis con PageBlaster **[V]** | Propietaria, compra única | Sí, según el manual de 2024 y la tienda **[V]** | Varias, incluidas Index; tinta y braille en Everest **[V]** | v3.0, 13/08/2025 **[V]** |
| Index Braille Tactile Graphics | Index Braille | **Gratis [V]** | Propietaria | NV | La página lista modelos V5; la V4 no está confirmada **[V]** | Activo (2026) |
| Index WinBraille | Index Braille | Gratis con cada impresora Index, en su época **[P]** | Propietaria | Manual en español (2006, según Codex) **[NV]** | Index | Antiguo; Windows 2000/XP según una fuente **[P]** |
| Biblos | Di Grande (Italia) | Gratis para uso personal; suscripción para otros usos **[V]** | Propietaria | NV | Plantillas para Basic-D/Everest-D V4 desde 2017 **[V]** | Activo |
| Tiger Software Suite 9 | ViewPlus | USD 195 a 595 **[V]** | Suscripción anual o perpetua **[V]** | NV | ViewPlus | v9.1.17 **[V]** |
| Duxbury DBT + QuickTac | Duxbury | DBT USD 695 a 795 **[P]**; QuickTac gratis **[V]** | Propietaria y freeware | Sí (CMU 1987) **[V]** | Varias | Activo |
| ElPicsPrint | Elita Group (Rusia) | No publicado; versión de prueba **[V]** | Propietaria | NV | Index, ViewPlus | v2.5 |
| BrailleBlaster | APH | Gratis | GPL-3 **[V]** | Vía liblouis | Varias | Activo; gráficos «iniciales» |
| MONET + Braille Fácil | UFRJ/DOSVOX + IBC (Brasil) | Gratis **[NV]** | NV | No (portugués) | Según el controlador **[NV]** | Cursos del IBC 2022 y 2026 **[V parcial]** |
| LibreEmbosser | UTP (Panamá), 2026 | NV | «Software libre», según Codex **[NV]** | Sí, según Codex **[NV]** | Index Basic-D V5 **[NV]** | Sitio inaccesible al verificar |
| Sao Mai Graphics / Braille | Sao Mai Center (Vietnam) | Gratis **[V]** | Freeware | NV | No figuran en la página **[NV]** | Activo |
| DesktopBrailleRAP | BrailleRAP | Gratis | GPL-3.0 **[V]** | NV | Su propio hardware abierto (BrailleRAP) **[V]** | Activo |
| Pequén | L. Miño y M. Martinotti (Argentina) | Gratis («la gratuidad para el usuario») **[V]** | Sin licencia formal publicada **[V]** | Sí | Impresoras de tinta o braille por Windows **[V]** | v4.0; novedades de 2026 |

### 2.2 El flujo de cobertura, función por función

| Paso del flujo | Editor Braille | TactileView 3 | Index Tactile Graphics | Tiger Suite 9 | Biblos | Pequén |
|---|---|---|---|---|---|---|
| Usar un PDF A4 existente como fondo de referencia | Sí | Imágenes y SVG; PDF NV | Imágenes y SVG **[V]** | Imágenes, Word y Excel; PDF no figura en la página de TSS 9 **[V]** (Codex lo cita en el manual de TSS 8) | NV | No |
| Recuperar los textos del PDF con sus coordenadas | **Sí** | No documentado | No documentado | No documentado | No documentado | No |
| Convertirlos en cuadros braille editables en su lugar | **Sí** | Rótulos manuales | Rótulos con liblouis **[V]** | Rótulos manuales | NV | Texto corrido |
| Gráficos táctiles editables | Sí | Sí | Básico | Sí | Plantillas y gráficos **[V]** | No |
| Tinta y braille en la misma hoja | Cobertura (dos pasadas) con calibración | Sí, con asistente **[V]** | Asistente «Combine Ink & Braille» **[V]** | En impresoras ViewPlus | NV | No |
| Calibración propia para la Everest-D (escala y desplazamiento, regla de 100 mm) | **Sí** | Asistente de calibración genérico | NV | No aplica | NV | No |
| Transcripción CBE y CMU 2024 | Sí | NV | liblouis (sin CMU) **[NV]** | NV | NV (italiano) | NV |
| Sin conexión, gratis y libre | Sí, los tres | Sin conexión; pago | Gratis; cerrado | Pago | Gratis solo para uso personal | Gratis; cerrado |

**Límite:** el flujo del Editor Braille necesita un PDF con capa de texto. Un escaneo requiere rótulos manuales u OCR previo. La referencia no se realza sola. La cobertura es una capa de relieve que se superpone a la tinta en una segunda pasada: no es lo mismo que imprimir ambas cosas en un soporte, ni que alternar renglones.

---

## 3. Argentina

### 3.1 Antecedentes en orden cronológico

| Año | Caso | Qué demuestra | Qué no demuestra | Estado |
|---|---|---|---|---|
| 2002 | Escuela Técnica N.º 1 de Brandsen ([Diario de Sesiones, HCDN](https://www4.hcdn.gob.ar/dependencias/dtaquigrafos/diarios/periodo-120/diario_2002073116.pdf#page=49)) | Desarrollo escolar de un programa de edición y transcripción unido a una impresora prototipo | Composición gráfica, superposición o salida para Index | **[NV]** |
| 2002 → 2005 → hoy | **Pequén** ([Acerca](https://www.pequen.info/Acerca.html), [manual 4.0, pp. 28 y 29](https://www.pequen.info/Manual.pdf#page=28)) | Software argentino y gratuito. Su «Módulo Editor» es un «procesador de texto que permite editar e imprimir textos en impresoras de tinta o braille» **[V]** | Capa táctil, editor espacial o uso de un PDF de fondo | **[V]** |
| 2006–2009 | «Con Tacto», suplemento en tinta y braille de la BAC, distribuido en Rosario ([HCD Mendoza](https://www.hcdmza.gob.ar/site/images/informacion_publica/info_legislativa/diario_de_sesiones/2009/09-Septiembre/diario_de_sesiones-2009-09-09.pdf#page=28)) | Producción de doble impresión | Software ni método de alineación | **[NV]** |
| 2014 / 2019 | **OpenBraille, UNLP** ([nota de la UNLP](https://unlp.edu.ar/investigacion/desarrollan_impresora_braille_de_bajo_costo_con_componentes_reciclados-1593-6593/), [artículo](https://www.aacademica.org/del.giorgio.solfa/512.pdf?view)) | Impresora de bajo costo con software de control propio | Editor de coberturas | **[V]** (artículo) |
| 2015 | Universidad Nacional del Sur, Anatomía Comparada ([libro RID, p. 87](https://eudene.unne.edu.ar/images/PDFs_Descarga/RID_PoliticasenEducacionSuperiorenlasUniversidadesPublicas_opt.pdf#page=87)) | Láminas adaptadas a mano, con rótulos en braille y validación con un estudiante ciego | El mismo tipo de programa | **[NV]** |
| 2019 | **Tiflonexos** ([nota](https://tiflonexos.org/node/283), 9 de mayo de 2019) | *Los tiempos cambian*: «impreso en braille sobre el libro original en tinta». *El paraguas del mago*: renglones alternados y un gráfico en relieve por página **[V]** | Programa usado, PDF de base o calibración | **[V]**: el antecedente más cercano **por resultado** |
| 2022 | BAC difunde un curso del editor EDICO ([nota](https://bac.org.ar/2022/07/11/bac-difunde-aprendamos-a-usar-el-editor-edico/)) | Formación local en herramientas de la ONCE | Cobertura | **[NV]**: la página pidió una verificación anti-robot |
| 2025 | Tiflonexos, «Curso corto de impresoras Braille Everest» ([nota](https://www.tiflonexos.org/node/994), 11 de abril de 2025) | Uso de Ebrai para preparar archivos para la Everest DV4 y DV5 **[V]** | Cobertura | **[V]** |
| 2026 | EEE N.º 501 de Pehuajó, «Accesibilidad a la carta» ([experiencia](https://educaciondigital.abc.gob.ar/experiencias/accesibilidad-a-la-carta/), 1 de diciembre de 2026) | Configuraron la impresora braille «para imprimir en acetato» y generaron una carta de heladería que quedó por completar **[V]** | Prioridad entre herramientas; muestra una **necesidad real** | **[V]** |

### 3.2 Instituciones y servicios

- **Biblioteca Argentina para Ciegos:** fundada en 1924; imprenta braille desde 1932 **[V]**.
- **Editora Nacional Braille y Libro Parlante:** servicio gratuito de transcripción de textos escolares, gráficos, mapas y tablas, con una biblioteca de esquemas en relieve **[V]**. No se sabe qué software usa **[NV]**.
- **Tiflonexos / Tiflolibros:** biblioteca digital desde 1999; premio UNESCO 2016; impulsó la reforma de 2007 a la Ley 11.723 **[V]**.
- **Conectar Igualdad:** entregó impresoras Index a 18 escuelas especiales de Catamarca (fecha dudosa) **[P]**.
- **ANDIS:** entrega de máquinas Perkins **[V]**.
- **Chubut, Secretaría de Ciencia y Tecnología:** teclado braille en 3D (2017) y capacitación en tecnologías para la inclusión (2026) **[V]**. Su [ficha del Editor Braille](https://www.ciencia.chubut.gov.ar/app-inclusion/editor-braille/) publica la 2.0.9 en 32 y 64 bits, para Windows 7 a 11, y declara compatibilidad con la Everest-D **V3 y V4** **[V]**.

### 3.3 Otros desarrollos académicos argentinos

- **UTN:** Braileo (de braille a tinta), un proyecto que interpreta Nemeth, UEB y EDICO, y una tablet en relieve **[V]**.
- **Brailling (La Plata):** teclado braille para el celular **[V]**.
- Ninguno es un editor de coberturas.

**Síntesis para Argentina:** ya había software braille gratuito, producción en tinta y braille y gráficos en relieve. No se encontró documentada la secuencia completa del Editor Braille: PDF existente, cuadros braille en su posición y cobertura calibrada.

---

## 4. Latinoamérica y referentes en español y portugués

- **Brasil: MONET + Braille Fácil.** UFRJ/DOSVOX junto con el Instituto Benjamin Constant. MONET dibuja gráficos táctiles con texturas y los exporta a Braille Fácil; hay cursos del IBC en 2022 y 2026 ([ementa 2026](https://www.gov.br/ibc/pt-br/extensao/cursos-de-formacao-continuada/anexos/ementa-do-curso-introducao-ao-programa-monet_presencial_2026.pdf) **[V]**; la [página del curso 2022](https://ead.ibc.gov.br/cursos/14-informacao-curso/193-elaboracao-graficos-tateis-turma-1-2022) rechazó la conexión **[NV]**). Es el modelo público latinoamericano más parecido: software estatal, gratuito y con formación docente. No usa un PDF de fondo **[NV]**.
- **Panamá: LibreEmbosser.** Software libre de la UTP para traducir e imprimir en español con una Index Basic-D V5, según Codex. El dominio no resolvió al verificar **[NV]**.
- **España: ONCE.** Tiene QuickBraille, EBrai (gratuito), Lambda, EDICO y Braitico. Para gráficos **vende TactileView**: no tiene un editor gráfico propio y gratuito **[V]**.
- **CIB:** el Código Matemático Unificado para Iberoamérica se publicó en 2023, con segunda edición en 2024, y reemplaza al B 5 **[V]**. Duxbury documenta el CMU de 1987 **[V]**. No se encontró software libre con el CMU 2024 **[NV]**.

---

## 5. Internacional

- **TactileView 3** (13 de agosto de 2025): disponible «for embossers that can cater for printable paper, such as the Index Everest» **[V]**. Trae asistente de calibración y arreglos para las Index V4 en sus notas de versión **[V]**. El manual de 2024 menciona español y edición sin conexión **[V]**. Es el **comparable comercial más cercano**.
- **Index Braille Tactile Graphics:** gratuito; importa imágenes y SVG, pone rótulos con liblouis y trae el asistente «Combine Ink & Braille» **[V]**. La página lista modelos V5; **no está confirmado para la V4** **[V]**. Hace que «gratis y del fabricante» no sea un diferencial.
- **Index WinBraille:** editor gratuito que venía con las impresoras Index; producía gráficos y braille sobre imágenes, según el manual en español de 2006 que cita Codex **[P/NV]**. No se encontró el flujo desde PDF.
- **Biblos (Italia):** desde el 28 de junio de 2017 incluye plantillas para Basic-D y Everest-D V4 y gráficos en cuatro resoluciones (2,0 a 0,5 mm) **[V]**. Demuestra que la V4 ya tenía alternativas.
- **Tiger Suite 9:** tinta completa y herramienta de texto en la capa de tinta **[V]**. Pertenece a otra familia de impresoras. La importación de PDF aparece en el manual de TSS 8, según Codex **[NV]**, y no implica conservar el PDF como fondo.
- **Otros:**
  - BrailleBlaster (GPL-3; mejor para documentos completos que para láminas);
  - Sao Mai Graphics (gratuito);
  - DesktopBrailleRAP (GPL-3; mezcla SVG con braille para el BrailleRAP abierto);
  - QuickTac (gratuito);
  - ElPicsPrint;
  - Monarch (USD 17.900; visor, no editor) **[V]**.
- **Investigación académica:** Tactile Graphics Assistant (Universidad de Washington), Tactile Vega-Lite (MIT), Touch Mapper, HaptOSM y mapas con GAN (arXiv 2412.07191) **[V]**. La literatura coincide en que **faltan herramientas dedicadas** incluso para diseñadores expertos.
- **No hay evidencia para presentar al Editor Braille como el primer editor táctil libre del mundo.**

---

## 6. Marco normativo argentino

| Norma | Contenido | Estado |
|---|---|---|
| Ley 26.378 (2008) | Convención de la ONU sobre los Derechos de las Personas con Discapacidad (arts. 9 y 24) | **[NV]** |
| Ley 27.044 (2014) | Jerarquía constitucional de la Convención | **[NV]** |
| Ley 26.206 (2006) y Res. CFE 311/16 / Res. ME 2509/17 | Educación Especial; configuraciones de apoyo, con un anexo sobre discapacidad visual | **[V]** |
| Ley 26.285 (2007) | Excepción en la Ley 11.723 para sistemas especiales | **[P]** |
| Ley 27.061 (2014) | Aprueba el Tratado de Marrakech | **[V]** |
| Ley 27.588 (2020) | Art. 36 quater de la Ley 11.723: entidades autorizadas | **[V]** |

**Consecuencia práctica:** una escuela o una entidad autorizada puede producir una versión braille o táctil de un material con copyright para alumnos con discapacidad visual. Así, la cobertura sobre el PDF de un manual tiene respaldo legal, sin reemplazar el asesoramiento jurídico. Al repositorio solo se sube material propio o sintético.

---

## 7. Posibilidades

### 7.1 Cómo presentarlo

> Editor Braille es un desarrollo de Chubut, de código abierto, gratuito y sin conexión, que permite adaptar fichas, planos y formularios ya diagramados. Conserva el original como referencia y permite editar, comprobar y calibrar una capa de braille y gráficos táctiles para impresoras Index Everest-D.

La afirmación a poner a prueba es: **«reduce el trabajo de convertir materiales existentes en láminas compartidas en tinta y relieve, con impresoras que las escuelas ya tienen».** Hoy es una hipótesis plausible, no un resultado medido.

### 7.2 Piloto comparado (prioridad)

- **Materiales:** tres originales ficticios y reutilizables: un formulario con casilleros, un plano escolar simple y una ficha de matemática con un gráfico y una fracción.
- **Comparación:** el mismo equipo prepara cada pieza con su flujo habitual (por ejemplo, Ebrai o EDICO con la Everest) y con el Editor Braille.
- **Qué medir:**
  - tiempo hasta tener una copia utilizable;
  - hojas rechazadas o reimpresas;
  - errores de texto;
  - desalineación medida en cuatro puntos de la hoja;
  - si los lectores resuelven la tarea sin ayuda (en el plano: ubicar dos referencias y seguir un recorrido).
- **Prueba de operabilidad aparte:** que una persona usuaria de NVDA pueda importar, corregir y exportar sin mouse. Que la lámina sea legible no demuestra que el editor sea operable.
- **Dónde:** Chubut y, como comparación independiente, otra escuela que ya use la Everest. La EEE 501 de Pehuajó trabaja con acetato y podría ser un caso natural.

### 7.3 Calibración repetible y compatibilidad

- **Carpeta por ejemplo:** PDF original, proyecto editable, prueba 1:1, perfil, foto del resultado con descripción, versión, modelo, firmware, orientación, soporte y conexión.
- **Matriz de compatibilidad** con estados *verificado*, *declarado* y *pendiente*. Hoy están verificadas la Everest-D V4 y la V3 (prueba del autor del 9/12/2026); conviene registrar el firmware y el soporte de cada prueba.
- **Otros modelos:** Basic-D y la familia V5 se suman **cuando el piloto o la demanda lo justifiquen**, en perfiles aparte y sin tocar `motor/index_v4.py`.

### 7.4 Desarrollo, según lo que muestre el piloto

- Plantillas reutilizables: mapas de Chubut, recta numérica, ejes.
- Aviso de PDF escaneado, y OCR local optativo que marque el texto a confirmar.
- Mejor edición espacial accesible.
- En una segunda etapa: más impresoras, biblioteca de gráficos, interoperabilidad con eBraille (DAISY eBraille 1.0 es un formato de lectura, no reemplaza al archivo calibrado).
- Recordar que **un calco no garantiza una buena representación táctil**: a veces conviene simplificar, poner la leyenda en otra hoja o usar un modelo 3D.

### 7.5 Alianzas, financiamiento y difusión

- **Alianzas:**
  - Editora Nacional Braille y BAC: revisión de la transcripción y catálogo de gráficos;
  - Tiflonexos: difusión, cursos para la Everest, Zero Project;
  - Pequén: intercambio entre proyectos argentinos gratuitos;
  - IBC, por MONET, y CBE/CIB, por el CMU.
- **Financiamiento (a confirmar en cada convocatoria):** fondos provinciales de ciencia y tecnología; Agencia I+D+i **[NV]**; premios como Zero Project y UNESCO **[V]**; microbecas de OpenStreetMap si se suman mapas **[V]**.
- **Publicación:** JAIIO (SADIO), ICCHP o ASSETS, revistas del IBC o *Integración* (ONCE) **[NV]**. El aporte publicable es el flujo de cobertura desde PDF, el CMU en software libre y la calibración, con los datos del piloto.

### 7.6 Riesgos

| Riesgo | Mitigación |
|---|---|
| Comparables gratuitos o del fabricante (Index Tactile Graphics, Biblos) y pagos con tinta y braille (TactileView 3) | Comunicar el **flujo PDF → cuadros en su lugar → cobertura calibrada**, no «gratis» ni «tinta y braille» |
| Otros modelos (Basic-D, V5) sin probar | Matriz por modelo y firmware |
| Transcripción sin revisión externa | Revisión de [signos_braille.md](signos_braille.md) por un transcriptor; casos de prueba con las celdas esperadas (los de la 2.0.10 ya están) |
| Escaneos sin capa de texto | Aviso y OCR local optativo |
| `.exe` sin firma y bajo AGPL por PyMuPDF | Firma de código (con costo: consultar antes); mantener visible el aviso AGPL |
| Un solo mantenedor | Documentación, pruebas y adopción institucional |
| Windows 7 y Python 3.8 congelados | Rama de compatibilidad con fecha de fin anunciada |

---

## 8. Recomendaciones (en orden)

1. Publicar la 2.0.10 en la ficha de Chubut, con la Everest-D V3 y V4 como modelos probados.
2. Hacer el piloto comparado (§7.2) con lectores braille y medir tiempo, errores y alineación.
3. Pedir una revisión externa de la transcripción CBE y CMU 2024.
4. Armar la carpeta de calibración repetible y la matriz de compatibilidad.
5. Presentar el proyecto ante la Editora Nacional Braille, la BAC y Tiflonexos, y contactar a Pequén y al IBC.
6. Decidir con los datos del piloto qué sigue: plantillas, OCR u otros modelos Index.
7. Publicar la experiencia.

---

## 9. Fuentes

**Argentina**
- Pequén: [Acerca](https://www.pequen.info/Acerca.html) y [manual 4.0](https://www.pequen.info/Manual.pdf) (pp. 28 y 29 leídas) **[V]**.
- Tiflonexos: [libros en braille sobre tinta, 2019](https://tiflonexos.org/node/283) **[V]**, [curso Everest 2025](https://www.tiflonexos.org/node/994) **[V]**, [sitio](https://www.tiflonexos.org/node/154); Internet Society, [premio UNESCO](https://www.internetsociety.org/blog/2017/01/tiflolibros-digital-library-for-visually-impaired-in-latin-america-awarded-by-unesco/); [Zero Project](https://zeroproject.org/view/project/21bb43b6-ad4a-ec11-8c62-000d3ab5a6d0).
- ABC (Buenos Aires), [EEE 501 de Pehuajó, «Accesibilidad a la carta»](https://educaciondigital.abc.gob.ar/experiencias/accesibilidad-a-la-carta/) **[V]**.
- Chubut, [ficha del Editor Braille](https://www.ciencia.chubut.gov.ar/app-inclusion/editor-braille/) **[V]**; Diario Jornada, [teclado braille en 3D](https://diariojornada.com.ar/199289/magazine/entregaron_teclado_braille_impreso_en_3d_para_centro_de_discapacitados) y [capacitación](https://www.diariojornada.com.ar/422585/magazine/capacitacion_la_ciencia_y_la_tecnologia_al_servicio_de_la_inclusion).
- Presidencia de la Nación, [BAC](https://www.argentina.gob.ar/node/115585), [Editora Nacional Braille](https://www.argentina.gob.ar/node/429425), [transcripción de materiales didácticos](https://www.argentina.gob.ar/servicio/solicitar-la-transcripcion-de-materiales-didacticos-braille), [ficha de accesibilidad braille](https://argentina.gob.ar/sites/default/files/2023/08/ficha_accesibilidad_braille.docx), [Brailling](https://www.argentina.gob.ar/noticias/brailling-una-app-que-ayuda-personas-con-discapacidad-visual).
- UNLP, [OpenBraille](https://unlp.edu.ar/investigacion/desarrollan_impresora_braille_de_bajo_costo_con_componentes_reciclados-1593-6593/), [artículo de 2019](https://www.aacademica.org/del.giorgio.solfa/512.pdf?view), [revista IDTS](https://revistas.unlp.edu.ar/IDTS/article/view/7744) **[NV]**; educ.ar, [Braileo](https://www.educ.ar/recursos/131881/braileo-una-app-que-apuesta-a-la-inclusion); UTN FRC, [proyecto](https://ciii.frc.utn.edu.ar/ciii/wp-content/uploads/2023/03/pid8723_pub.pdf); El Ancasti, [Conectar Igualdad en Catamarca](https://www.elancasti.com.ar/informacion-general/educacion-entrego-impresoras-braille-escuelas-educacion-especial-n541084) **[P]**.
- Citadas por Codex, sin abrir: [HCDN 2002, Brandsen](https://www4.hcdn.gob.ar/dependencias/dtaquigrafos/diarios/periodo-120/diario_2002073116.pdf#page=49), [HCD Mendoza 2009, «Con Tacto»](https://www.hcdmza.gob.ar/site/images/informacion_publica/info_legislativa/diario_de_sesiones/2009/09-Septiembre/diario_de_sesiones-2009-09-09.pdf#page=28), [UNS 2015](https://eudene.unne.edu.ar/images/PDFs_Descarga/RID_PoliticasenEducacionSuperiorenlasUniversidadesPublicas_opt.pdf#page=87), [BAC y EDICO 2022](https://bac.org.ar/2022/07/11/bac-difunde-aprendamos-a-usar-el-editor-edico/) **[NV]**.

**Latinoamérica y España**
- IBC, [apostila de Braille Fácil](https://www.gov.br/ibc/pt-br/centrais-de-conteudos/publicacoes/revista-cientifica-2014-benjamin-constant/copy_of_livros/materiais-didaticos-1/apostila_transcricao_bf_secadi_2021.pdf), [curso de MONET 2026](https://www.gov.br/ibc/pt-br/extensao/cursos-de-formacao-continuada/anexos/ementa-do-curso-introducao-ao-programa-monet_presencial_2026.pdf) **[V]**, [curso de 2022](https://ead.ibc.gov.br/cursos/14-informacao-curso/193-elaboracao-graficos-tateis-turma-1-2022) **[NV]**; UFJF, [MONET](https://www2.ufjf.br/nai/?p=612).
- UTP Panamá, [LibreEmbosser](https://gisc.utp.ac.pa/article.php?slug=libreembosser-una-soluci-n-de-software-libre-para-la-impresi-n-de-documentos-en-braille) **[NV: el dominio no resolvió]**.
- ONCE, [guía de EBrai](https://educacion.once.es/enlaces-guia-tic/7-3-guia-basica-del-programa-ebrai-ene-2023.pdf/at_download/file), [publicaciones del CIB](https://www.once.es/servicios-sociales/braille/consejo-iberoamericano/publicaciones-tecnicas-del-consejo-iberoamericano-del-braille-cib), [novedades del CMU](https://www.once.es/dejanos-ayudarte/la-discapacidad-visual/revista-red-visual/numeros-publicados-red-visual/2023-redvisual-81/novedades-que-incluye-el-codigo-matematico-unificado-para-iberoamerica-del-consejo-iberoamericano-del-braille).

**Internacional**
- HumanWare, [TactileView 3](https://www.humanware.com/en-usa/news/product-announcements/tactileview-update-v-3/) **[V]**, [notas de la versión 3.0](https://www.humanware.com/wp-content/uploads/2025/08/Version-3.0-Release-notes-EN.docx), [manual 2024](https://www.humanware.com/wp-content/uploads/2024/11/TactileView-manual-2024.pdf), [tienda](https://store.humanware.com/tactileview-drawing-software.html); APH, [TactileView](https://www.aph.org/product/tactileview/), [PageBlaster](https://www.aph.org/blog/enhancing-accessibility-get-tactileview-for-free-with-the-pageblaster-embosser/), [Monarch](https://aph.org/product/monarch), [preguntas frecuentes de BrailleBlaster](https://brailleblaster.org/faq.php); Capterra, [TactileView](https://www.capterra.com/p/168961/TactileView-Design-Software/) **[P]**.
- Index Braille, [Tactile Graphics](https://indexbraille.com/learn-more/index-braille-tactile-graphics/) **[V]**, [Print braille](https://indexbraille.com/print-braille/), [manual Basic v3 en español, WinBraille](https://www.indexbraille.com/getmedia/ddabb15c-c8b1-47fe-91d8-8cf6ef23193d/Manual_Basic_v3_Spanish.pdf) **[NV en su detalle]**, [ElPicsPrint](https://www.indexbraille.com/en-us/support/braille-editors/elpicsprint-tactile-graphic-editor).
- Di Grande, [Biblos 5.01](https://www.digrande.it/en/Books/WhatsNew/biblos-5-01) y [licencia](https://www.digrande.it/en/Books/BiblosGuide/download-and-install-biblos) **[V]**.
- ViewPlus, [Tiger Software Suite 9](https://viewplus.com/product/tiger-software-suite9/) **[V]** y [manual de TSS 8](https://viewplus.com/downloads/docs/manuals/VPTSS8UserManual_2022Jun.pdf); Duxbury, [QuickTac](https://duxburysystems.com/quicktac.asp), [matemática en español](https://duxburysystems.com/documentation/dbt12.5/mathematics/math_spanish.htm).
- Sao Mai, [Graphics](https://saomaicenter.org/en/smsoft/smg) **[V]** y [Braille](https://saomaicenter.org/en/news/technology/smb-2310-release-announcement); [DesktopBrailleRAP](https://github.com/braillerap/DesktopBrailleRAP) **[V]**; [liblouis 3.40](https://liblouis.io/liblouis/2026/12/01/liblouis-release-3.40.0.html); [DAISY eBraille](https://daisy.org/activities/standards/ebraille/); [BANA, gráficos táctiles](https://www.brailleauthority.org/guidelines-and-standards-tactile-graphics).
- Investigación: [Universidad de Washington](https://tactilegraphics.cs.washington.edu/), [Tactile Vega-Lite](https://vis.mit.edu/pubs/tactile-vega-lite.pdf), [Touch Mapper](https://github.com/skarkkai/touch-mapper), [HaptoRender](https://wiki.openstreetmap.org/wiki/HaptoRender), [mapas con GAN](https://arxiv.org/html/2412.07191v1).

**Normativa**
- [Ley 27.061](https://www.argentina.gob.ar/normativa/nacional/ley-27061-240786/texto), [Boletín Oficial: Marrakech](https://www.boletinoficial.gob.ar/detalleAviso/primera/324835/1), [Res. CFE 311/16](https://argentina.gob.ar/sites/default/files/2023/06/res._cfe_311-16_anexos.pdf), [Res. 2509/17](https://ensalberdi-tuc.infd.edu.ar/sitio/inscripciones-2019/material-de-lectura-y-ejercitacion-para-examen-2018/upload/Res_2509_2017_MEyD_Anexo_1.pdf). Las leyes 26.378, 27.044 y 26.285 hay que confirmarlas en [argentina.gob.ar/normativa](https://www.argentina.gob.ar/normativa).

## 10. Límites

- No se pueden descartar programas internos, proyectos sin indexar ni prácticas de taller sin manual publicado.
- Los precios cambian y algunos vienen de revendedores.
- No se probaron TactileView 3, Index Tactile Graphics ni Biblos. No se sabe si alguno extrae textos de un PDF de forma no documentada, ni qué tan precisa es su alineación con la Everest-D V4.
- No se midió el ahorro de tiempo: eso queda para el piloto.
