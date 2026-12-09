# Antecedentes y posibilidades del Editor Braille

**Fecha:** 9 de diciembre de 2026. **Versión del programa analizada:** 2.0.10.
**Método:** documentación del repositorio, más búsquedas web en fuentes públicas: sitios de fabricantes, manuales, organismos públicos y artículos académicos. No se instalaron ni probaron programas de terceros.
**Convenciones:** **[V]** verificado en una fuente enlazada · **[P]** fuente parcial, vieja o de un revendedor · **[NV]** no verificado: dato que no se pudo confirmar, o que viene de conocimiento previo.
**No repite:** la comparación de funciones de dibujo ([investigacion_editores_tactiles.md](investigacion_editores_tactiles.md)), las normas de diseño táctil ([investigacion_graficos_tactiles.md](investigacion_graficos_tactiles.md)) ni el análisis de ElPicsPrint ([analisis_elpicsprint.md](analisis_elpicsprint.md)). Este documento los amplía con precio, licencia, idioma, contexto argentino y estrategia.

---

## 1. Resumen ejecutivo

- **No se encontró en Argentina un antecedente equivalente.** Hay servicios de producción (Biblioteca Argentina para Ciegos, Editora Nacional Braille y Libro Parlante), bibliotecas digitales (Tiflonexos) y prototipos universitarios (impresora de bajo costo de la UNLP, apps de la UTN). Ninguno es un editor de gráficos táctiles con braille superpuesto a un PDF en tinta. **[V para lo encontrado; la ausencia no se puede probar]**
- **En Latinoamérica, el antecedente más cercano es brasileño:** Braille Fácil (texto) junto con Monet (gráficos táctiles), de la UFRJ (proyecto DOSVOX) y el Instituto Benjamin Constant. Se distribuye sin costo, pero está en portugués y no trabaja sobre un PDF de fondo. **[V para la función; licencia NV]**
- **A nivel internacional, el competidor más directo es TactileView 3** (HumanWare, agosto de 2025). Su modo «braille after ink» imprime braille encima de una hoja ya impresa en tinta, con asistente de calibración, y menciona las Index V4. Es pago (alrededor de USD 295 a 775 según el revendedor) y cerrado. **[V/P]** Por eso el Editor Braille **ya no es el único** en la función de cobertura, aunque es la única opción **gratuita, libre y pensada en español rioplatense**.
- **Los otros referentes** son pagos (Duxbury DBT, Tiger Software Suite 9, ElPicsPrint) o gratuitos con alcance limitado: QuickTac no tiene objetos editables, BrailleBlaster casi no tiene gráficos y el software gratuito de Index solo convierte imágenes.
- **Diferenciales del Editor Braille:** gratuito y con licencia MIT; interfaz en español; portable de 64 y de 32 bits que funciona en **Windows 7**; cobertura sobre PDF con detección de textos; transcripción **CBE B 2 y CMU 2024**, que no aparece en liblouis (**[NV]**: no se encontró una tabla CMU); grilla calibrada para la Everest-D V4; funciona sin internet.
- **Brechas frente a la competencia:** solo maneja una impresora (Everest-D V4); no tiene biblioteca de gráficos, graficador de funciones ni de datos; el ejecutable no está firmado; hay un solo mantenedor; falta validación táctil documentada con lectores.
- **Oportunidad principal:** las escuelas especiales argentinas recibieron impresoras Index (por ejemplo, por Conectar Igualdad en Catamarca) y les falta software gratuito en español para gráficos y coberturas. Conviene ampliar a otros modelos Index, publicar una validación con usuarios y buscar el respaldo de las instituciones nacionales de producción braille.

---

## 2. Tablas comparativas

### 2.1 Producto, precio, licencia e idioma

| Programa | Responsable | Precio | Licencia | Español | Sistema | Estado |
|---|---|---|---|---|---|---|
| **Editor Braille** | M. Chludil (Chubut) | Gratis | MIT (el `.exe` incluye PyMuPDF, AGPL) | Sí, rioplatense | Windows 7 a 11; código en Python | Activo, v2.0.10 |
| TactileView 3 | Thinkable → HumanWare | USD 295 (Capterra), 775 (revendedor canadiense) **[P]**; gratis con PageBlaster de APH **[V]** | Propietaria, compra única **[V]** | Sí, según la tienda de HumanWare **[V]** | Windows | Activo (v3.0, ago. 2025) |
| Tiger Software Suite 9 | ViewPlus | USD 195 a 595 **[V]** | Suscripción anual o perpetua **[V]** | NV | Windows | Activo |
| Duxbury DBT | Duxbury Systems | USD 695 a 795 **[P]** | Propietaria | Sí: tablas de español y matemática CMU de 1987 **[V]** | Windows, Mac | Activo |
| QuickTac | Duxbury Systems | Gratis, sin soporte **[V]** | Freeware | NV | Windows 7 o posterior, Mac **[V]** | Sin cambios recientes visibles |
| BrailleBlaster | APH | Gratis **[V]** | GPL-3 (v3 en adelante) **[V]** | NV (usa liblouis) | Windows, Mac, Linux | Activo |
| Firebird | APH | Incluido con PageBlaster **[V]** | Propietaria | NV | NV | Activo |
| ElPicsPrint | Elita Group (Rusia) | No publicado; versión de prueba **[V]** | Propietaria y ofuscada | NV | Windows (.NET, 32 bits) | Activo (2.5) |
| Software de gráficos de Index | Index Braille | Gratis para usuarios de Index **[V]** | Propietaria | NV | NV | Activo |
| Braille Fácil + Monet | UFRJ/DOSVOX + IBC (Brasil) | Gratis **[NV]** | NV | No (portugués) | Windows | Activo (cursos del IBC 2026) **[V]** |
| QuickBraille / EBrai / Lambda / EDICO | ONCE (España) | EBrai y Braitico gratis **[V]**; el resto NV | Propietaria | Sí, español de España | Windows | Activo |
| Monarch (dispositivo) | APH + HumanWare | USD 17.900 **[V]** | — | NV | Hardware | Activo |

### 2.2 Funciones clave para el uso escolar argentino

| Función | Editor Braille | TactileView 3 | Tiger SS 9 | DBT (con QuickTac) | ElPicsPrint | Monet + Braille Fácil | BrailleBlaster |
|---|---|---|---|---|---|---|---|
| Braille encima de un PDF o una hoja impresa en tinta (cobertura) | **Sí**: PDF de fondo, detecta los textos y ubica cada cuadro sobre la tinta | **Sí**: «braille after ink» con calibración **[V]** | Combina tinta y relieve en impresoras ViewPlus que imprimen ambos **[P]** | Impresión interlineal de tinta y braille, que es otra cosa **[V]** | NV | No **[NV]** | No |
| Grilla calibrada de la impresora | Sí (2,05 × 2,02 mm, perfil propio) | Grillas de braille y de medidas; asistente de calibración **[V]** | Grilla propia de ViewPlus (20 dpi) | Grilla de puntos en QuickTac | Probable redondeo en «Emboss rápido» **[I]** | NV | No aplica |
| Everest-D V4 | Sí, protocolo propio por `ESC BEL` | Sí, Index V4 **[V]** | No es su objetivo | Sí, por controlador | Sí, firmware 1.5.3 o posterior **[V]** | Depende del controlador **[NV]** | Sí |
| Braille español CBE | Sí (B 2) | NV | NV | Sí | liblouis (es-g1) **[V]** | No (portugués) | liblouis (es-g1/g2) |
| Matemática CMU 2024 | Sí: fracciones, mixtos, decimales, ordinales | NV | NV | CMU 1987 **[V]** | No **[NV]** | Matemática en portugués | No se encontró tabla CMU **[NV]** |
| Objetos vectoriales editables | Sí | Sí | Sí (TSS 9) | No (QuickTac fija los puntos) | Sí | Sí **[P]** | No |
| Funciona sin internet | Sí | Sí | Sí | Sí | Activación **[NV]** | Sí | Sí |
| Windows 7 | **Sí** (portable de 32 bits) | NV | NV | QuickTac sí | NV (.NET 4.8 funciona en Win7 SP1) | NV | NV |

**Lectura:** la cobertura existe en TactileView 3, pero detrás de una licencia paga y en un flujo pensado para el diseño desde cero. El Editor Braille parte del **PDF de la escuela**: detecta los textos, los transcribe con reglas en español y los ubica sobre la tinta. Esa es la diferencia que conviene comunicar.

---

## 3. Argentina y Latinoamérica

### 3.1 Instituciones y servicios de producción

| Actor | Qué hace | Relación con el Editor Braille |
|---|---|---|
| **Biblioteca Argentina para Ciegos (BAC)** | Fundada en 1924; imprenta braille desde 1932, descripta como «única de su tipo en Latinoamérica»; revistas gratuitas **[V]** | Productor de referencia. No se encontró software propio publicado. Posible aliado para validación y difusión. |
| **Editora Nacional Braille y Libro Parlante** (Estado nacional) | Servicio **gratuito** de transcripción: textos escolares, gráficos, tablas periódicas, mapas y calendarios; libros interpunto, renglón separado, tinta y braille, relieve y QR; biblioteca de esquemas de ciencias en relieve **[V]** | Hace a escala central lo que el Editor Braille permite hacer **en la escuela**. Su ficha técnica fija la celda (6 a 6,9 mm de alto, relieve de 0,2 a 0,5 mm) y pide probar con un lector braille **[V]**. No se encontró qué software usa **[NV]**. |
| **Tiflonexos / Tiflolibros** | Biblioteca digital en español (desde 1999; asociación desde 2001); más de 48.000 libros; premio UNESCO 2016; impulsó la reforma de 2007 a la Ley 11.723; proyecto «puntos de lectura» con materiales en braille y relieve **[V]** | Modelo de proyecto argentino con difusión internacional (Zero Project, UNESCO). Aliado natural para la difusión. |
| **ANDIS** (antes CONADIS) | Entregas de máquinas Perkins a alumnos **[V]** | Posible canal de difusión. No se encontró un programa de software. |
| **Ministerios de Educación** | Catamarca: Conectar Igualdad entregó impresoras **Index** a 18 escuelas especiales (la fecha de la nota es dudosa) **[P]** | Muestra que hay Index instaladas en escuelas sin un editor gráfico gratuito. |
| **Chubut, Secretaría de Ciencia y Tecnología** | Teclado braille impreso en 3D (2017); capacitación en tecnologías para la inclusión, con el autor como docente (2026) **[V]**; aloja la descarga del Editor | Respaldo institucional existente. |

### 3.2 Desarrollos académicos y de software

- **UNLP (Diseño Industrial e Informática):** impresora braille de bajo costo hecha con inkjet recicladas y software de control propio; prototipo de 2019, sin noticias posteriores **[V]**. Es hardware y braille de texto; no hace gráficos ni cobertura.
- **UTN Buenos Aires, Braileo:** app que fotografía braille y lo transcribe a tinta **[V]**. Hace el camino inverso.
- **Brailling (La Plata):** teclado braille para el celular **[V]**.
- **UTN Córdoba:** proyecto para interpretar braille con las convenciones Nemeth, UEB y EDICO **[V]**. **UTN (San Juan):** tablet que muestra gráficos en relieve **[V]**.
- **Matemática táctil (Córdoba):** tablero con marcadores para gráficas de funciones **[P]**. Es un recurso manual, no software.
- **Conclusión:** **no apareció ningún editor argentino de gráficos táctiles para impresoras braille, ni de cobertura sobre tinta.** Las búsquedas fueron en español, con términos como «tinta y braille», «gráficos en relieve», «software braille argentino» o «editor braille». No incluyeron catálogos cerrados ni repositorios provinciales sin indexar **[NV]**.

### 3.3 Referentes hispanohablantes y lusohablantes

- **Brasil: Braille Fácil + Monet.** Desarrollados por José Antonio Borges y Geraldo J. F. Chagas Jr. (UFRJ, DOSVOX) junto con la imprenta del Instituto Benjamin Constant. Monet dibuja gráficos táctiles con texturas y los exporta a Braille Fácil. El IBC da cursos oficiales en 2026 **[V]**. Es el **modelo público latinoamericano más parecido**: software académico y estatal, gratuito y con formación docente. No trabaja sobre un PDF de fondo **[NV]** y está en portugués.
- **España: ONCE, CIDAT y CTI.** Tiene QuickBraille, EBrai (gratuito), Lambda y EDICO (matemática), y Braitico (gratuito); para gráficos **vende TactileView** a través del CTI **[V]**. Es decir, **la ONCE no tiene un editor gráfico propio y gratuito**: usa uno comercial. También publica las normas CBE (B 2, R 2) y los documentos del CIB.
- **CIB, Código Matemático Unificado para Iberoamérica:** publicado en marzo de 2023, con segunda edición en abril de 2024; reemplaza al B 5 de la CBE **[V]**. Duxbury documenta el CMU de 1987 **[V]**. **No se encontró software libre que implemente el CMU 2023/2024 [NV]**: es un diferencial concreto del Editor Braille, que conviene hacer verificar por un especialista (ver [signos_braille.md](signos_braille.md)).

---

## 4. Internacional

### 4.1 Editores comerciales (novedades respecto de las investigaciones anteriores)

- **TactileView 3 (HumanWare, agosto de 2025).** Es la primera versión desde que HumanWare tomó el desarrollo. Agrega «braille after ink», que imprime braille sobre un diseño ya impreso en tinta sin necesidad de una impresora dos en uno, con asistente de calibración y página de prueba. Las notas de versión mencionan arreglos para las **Index V4** **[V]**. APH lo regala con la PageBlaster **[V]** y tiene modo demostración **[V]**. **Es el antecedente funcional más cercano a la cobertura.**
- **Tiger Software Suite 9 (ViewPlus).** Cuesta entre USD 195 y 595, en suscripción o licencia perpetua **[V]**. Está orientado a las impresoras ViewPlus de puntos de varias alturas; la impresión de tinta y relieve depende de ese hardware.
- **Duxbury DBT.** Hace impresión interlineal (tinta y braille alternados para revisar) y no superpone braille a una hoja existente **[V]**. QuickTac es gratuito, sin soporte, y sus gráficos se importan en DBT **[V]**.
- **ElPicsPrint (Elita Group).** Editor para Index que trabaja en SVG; no publica precio **[V]**. Ver [analisis_elpicsprint.md](analisis_elpicsprint.md).
- **Index Braille.** Ofrece software gratuito de gráficos (conversión de imágenes) para sus usuarios; la impresión directa de PDF (idB) viene en las V4 y V5; las V5 traen BrailleApp y una interfaz web **[V]**. No se confirmó un editor vectorial ni la cobertura **[NV]**.
- **APH.** Ofrece BrailleBlaster (GPL-3, gráficos «iniciales»), Firebird (incluido con PageBlaster), la biblioteca TGIL y el Monarch (USD 17.900; muestra gráficos táctiles, pero no es un editor) **[V]**.
- **Sin confirmar:** «Index Easy Graphics», «EasyTactile», «BrailleArt» y «Tactile Graphics Designer» no aparecieron como productos actuales con esos nombres **[NV]**. Para el último, el sitio de Duxbury tiene una página `tgd.asp` sin detalle.

### 4.2 Herramientas académicas y de código abierto

| Proyecto | Qué hace | Interés para el Editor |
|---|---|---|
| Tactile Graphics Assistant (Universidad de Washington) | Ayuda a traducir gráficos visuales a táctiles en lotes | Ideas de automatización y ubicación de rótulos |
| Tactile Vega-Lite (MIT) | Gráficos estadísticos táctiles con espaciado y braille automáticos | Referencia para un futuro graficador de datos |
| Touch Mapper | Mapas de OpenStreetMap para impresión 3D o en relieve | Posible fuente de mapas locales (Chubut) |
| HaptoRender, HaptOSM / OSMtoCNC | Mapas OSM en papel braille, por G-Code | Antecedente de mapas automáticos |
| Mapas con GAN (arXiv 2412.07191) | Conversión automática de mapa visual a táctil | Tendencia: IA para simplificar |
| tactile-map (PyPI, microbeca de OSM) | SVG para mapas cortados con láser | Formato reutilizable |

Una conclusión que se repite en la literatura: **faltan herramientas dedicadas incluso para diseñadores expertos** (Tactile Vega-Lite, 2025) **[V]**. Ese hueco justifica el proyecto.

---

## 5. Marco normativo argentino

| Norma | Contenido pertinente | Estado |
|---|---|---|
| **Ley 26.378** (2008) | Aprueba la Convención de la ONU sobre los Derechos de las Personas con Discapacidad: accesibilidad (art. 9) y educación inclusiva, con braille y apoyos (art. 24) | **[NV]** en esta búsqueda; dato conocido |
| **Ley 27.044** (2014) | Da jerarquía constitucional a la Convención | **[NV]**; dato conocido |
| **Ley 26.206** (2006) | Ley de Educación Nacional; modalidad de Educación Especial | **[V]**, citada en la Res. CFE 311/16 |
| **Res. CFE 311/16** y **Res. ME 2509/17** | Promoción, acreditación y trayectorias de estudiantes con discapacidad; configuraciones de apoyo, con un anexo sobre discapacidad visual | **[V]**; no se leyó el texto completo del anexo |
| **Ley 26.285** (2007) | Excepción en la Ley 11.723 para reproducir obras en sistemas especiales para personas ciegas | **[P]**: una fuente académica confirma las excepciones desde 2007; el número no se verificó |
| **Ley 27.061** (2014) | Aprueba el Tratado de Marrakech | **[V]** |
| **Ley 27.588** (2020) | Implementa Marrakech: art. 36 quater de la Ley 11.723 para entidades autorizadas | **[V]** |

**Consecuencia práctica:** una escuela o una entidad autorizada puede producir una versión braille o táctil de un material con copyright para alumnos con discapacidad visual. Así, la cobertura sobre el PDF de un manual tiene respaldo legal. Conviene que la guía lo diga, sin reemplazar el asesoramiento legal. El README pide no subir al repositorio material de terceros, y esa regla sigue vigente.

---

## 6. Posibilidades

### 6.1 Diferenciales para comunicar

1. **Gratuito, con licencia MIT y en español rioplatense:** no hay otra opción con las tres cosas.
2. **Cobertura a partir del PDF escolar:** detección de textos, transcripción y alineación a la tinta. TactileView 3 imprime braille sobre la tinta, pero no se confirmó que parta del PDF ya existente ni que detecte textos **[NV]**.
3. **Braille español CBE y CMU 2024:** sin tabla equivalente encontrada en liblouis.
4. **Funciona donde están las escuelas:** portable de 32 bits para Windows 7, sin internet y sin instalar controladores de Index.
5. **Pensado para la Everest-D V4 calibrada:** impresora que ya hay en escuelas y centros.
6. **Hecho por un docente de educación especial:** el diseño responde a la práctica del aula.

### 6.2 Oportunidades

- **Escuelas:** relevar qué modelos Index hay (Everest y Basic-D, V4 y V5) en las escuelas especiales de Chubut y de otras provincias, empezando por las entregas de Conectar Igualdad. Ofrecer capacitación con la Secretaría de CyT y la Dirección de Educación Especial.
- **Otras impresoras:** sumar perfiles para **Basic-D V4, Everest V5 y Basic V5**, con el mismo protocolo de grilla, en un perfil aparte y sin tocar `motor/index_v4.py`. Más adelante, evaluar la salida para ViewPlus o Braillo. Es la ampliación de mayor impacto.
- **Alianzas:** Editora Nacional Braille (validación y catálogo de gráficos), BAC, Tiflonexos (difusión y Zero Project), IBC de Brasil (intercambio con Monet), ONCE/CBE y CIB (revisión de la transcripción CMU).
- **Financiamiento (a confirmar en cada convocatoria):** fondos provinciales de CyT; Agencia I+D+i (proyectos de desarrollo tecnológico y social) **[NV]**; premios como Zero Project y UNESCO, que ya distinguieron a Tiflonexos **[V]**; microbecas de OpenStreetMap si se suman mapas **[V]**.
- **Publicación académica:** experiencia de aula con validación por lectores ciegos, en jornadas o revistas como las JAIIO (SADIO), ICCHP o ASSETS, revistas del IBC o *Integración* (ONCE) **[NV para cada convocatoria]**. El aporte publicable es la cobertura sobre PDF, el CMU en software libre y la calibración de la grilla de la Index.
- **Comunidad:** el código está en GitHub con licencia MIT. Faltan issues de «primera contribución», traducción de la guía y una página de casos de uso.

### 6.3 Riesgos y brechas

| Riesgo o brecha | Efecto | Mitigación |
|---|---|---|
| TactileView 3 ya ofrece braille sobre tinta con las Index V4 | Pierde exclusividad la función estrella | Destacar la gratuidad, el español, el CMU, la detección de textos del PDF y Windows 7 |
| Solo maneja la Everest-D V4 | Deja afuera escuelas con otros modelos | Perfiles para Basic-D y V5, probados en impresoras reales |
| Sin biblioteca de gráficos, graficador de funciones ni de datos | Desventaja frente a TactileView y Monet | Plantillas locales (mapas de Chubut, recta numérica, ejes); ver las fases 2 y 3 en [investigacion_editores_tactiles.md](investigacion_editores_tactiles.md) |
| Transcripción sin revisión externa | Errores de signos que llegan al alumno | Revisión de [signos_braille.md](signos_braille.md) por un transcriptor certificado |
| Ejecutable sin firma; el `.exe` queda bajo AGPL por PyMuPDF | Desconfianza por SmartScreen; dudas de licencia en las redistribuciones | Firma de código (con costo; consultar antes); mantener visible el aviso AGPL |
| Un solo mantenedor | Continuidad | Documentación, pruebas automáticas y alguna institución que lo adopte |
| Windows 7 y Python 3.8 sin soporte del fabricante | Seguridad y dependencias congeladas | Mantener la versión de 32 bits como rama de compatibilidad, con fecha de fin anunciada |
| Falta validación táctil documentada | Débil para publicar y para financiamiento | Protocolo de prueba con lectores, con las láminas de prueba ya propuestas |

---

## 7. Recomendaciones (en orden)

1. **Validar con usuarios:** 5 a 10 lectores braille de distinta experiencia, con coberturas y gráficos de prueba. Registrar los resultados en `docs/`. Esto sostiene la publicación y el financiamiento.
2. **Revisión externa de la transcripción CBE y CMU**, por la Editora Nacional Braille, la BAC o la CBE/CIB.
3. **Ampliar los perfiles a otros modelos Index** (Basic-D V4 y familia V5), después de relevar qué modelos hay en las escuelas.
4. **Comunicar los diferenciales** en la página de descarga: una tabla corta frente a TactileView y QuickTac, sin desacreditar a nadie.
5. **Plantillas y biblioteca local:** mapas de Chubut y de Argentina, recta numérica, ejes cartesianos y figuras geométricas.
6. **Presentación institucional** ante la Editora Nacional Braille y Tiflonexos, y contacto con el IBC por Monet.
7. **Publicación** de la experiencia de aula con datos de la validación.

---

## 8. Fuentes

**Internacional**
- HumanWare, [TactileView 3: anuncio](https://www.humanware.com/news/product-announcements/tactileview-update-v-3/), [notas de la versión 3.0](https://www.humanware.com/wp-content/uploads/2025/08/Version-3.0-Release-notes-EN.docx), [preguntas frecuentes](https://www.humanware.com/wp-content/uploads/2025/08/Tactile-View-FAQS-1.docx), [tienda](https://store.humanware.com/tactileview-drawing-software.html).
- APH, [TactileView](https://www.aph.org/product/tactileview/), [TactileView gratis con PageBlaster](https://www.aph.org/blog/enhancing-accessibility-get-tactileview-for-free-with-the-pageblaster-embosser/), [PageBlaster y Firebird](https://www.aph.org/making-graphics-for-pixblaster-and-pageblaster/), [Monarch](https://aph.org/product/monarch), [BrailleBlaster](https://www.aph.org/product/brailleblaster/), [preguntas frecuentes de BrailleBlaster](https://brailleblaster.org/faq.php).
- Capterra, [TactileView, precio](https://www.capterra.com/p/168961/TactileView-Design-Software/) **[P]**; Special Needs Computers, [TactileView](https://specialneedscomputers.ca/products/tactileview-design-software) **[P]**.
- ViewPlus, [Tiger Software Suite 9](https://viewplus.com/product/tiger-software-suite9).
- Duxbury, [QuickTac](https://duxburysystems.com/quicktac.asp), [compra de DBT](https://www.duxburysystems.com/dbt_purchase.asp?f3=PAK), [matemática en español y portugués](https://duxburysystems.com/documentation/dbt12.5/mathematics/math_spanish.htm).
- Index Braille, [Get started / software gratuito](https://indexbraille.com/print-braille/), [BrailleApp e interfaz web](https://www.indexbraille.com/en-us/braille-embossers/common-v5-features/brailleapp-web-interface), [ElPicsPrint](https://www.indexbraille.com/en-us/support/braille-editors/elpicsprint-tactile-graphic-editor); Elita Group, [manual de ElPicsPrint](https://www.elitagroup.com/manuals/elpicsprint).
- California School for the Blind, [producción de braille y gráficos](https://www.csb-cde.ca.gov/resources/whatsavailable/brailletactilegraphics.aspx) **[P]**.
- Universidad de Washington, [Tactile Graphics](https://tactilegraphics.cs.washington.edu/); MIT, [Tactile Vega-Lite](https://vis.mit.edu/pubs/tactile-vega-lite.pdf); [Touch Mapper](https://github.com/skarkkai/touch-mapper); [HaptoRender](https://wiki.openstreetmap.org/wiki/HaptoRender); [mapas táctiles con GAN](https://arxiv.org/html/2412.07191v1); [tactile-map en PyPI](https://pypi.org/project/tactile-map).

**Brasil y España**
- IBC, [apostila de transcripción con Braille Fácil](https://www.gov.br/ibc/pt-br/centrais-de-conteudos/publicacoes/revista-cientifica-2014-benjamin-constant/copy_of_livros/materiais-didaticos-1/apostila_transcricao_bf_secadi_2021.pdf), [curso de Monet 2026](https://www.gov.br/ibc/pt-br/extensao/cursos-de-formacao-continuada/anexos/ementa-do-curso-introducao-ao-programa-monet_presencial_2026.pdf); UFJF/NAI, [Monet y Braille Fácil](https://www2.ufjf.br/nai/?p=612). Licencia de ambos: **[NV]**.
- ONCE, [guía de QuickBraille](https://educacion.once.es/enlaces-guia-tic/7-1-guia-basica-del-programa-quickbraille-may-2017.pdf/at_download/file), [guía de EBrai](https://educacion.once.es/enlaces-guia-tic/7-3-guia-basica-del-programa-ebrai-ene-2023.pdf/at_download/file), [publicaciones técnicas del CIB](https://www.once.es/servicios-sociales/braille/consejo-iberoamericano/publicaciones-tecnicas-del-consejo-iberoamericano-del-braille-cib), [novedades del CMU (REDVisual 81)](https://www.once.es/dejanos-ayudarte/la-discapacidad-visual/revista-red-visual/numeros-publicados-red-visual/2023-redvisual-81/novedades-que-incluye-el-codigo-matematico-unificado-para-iberoamerica-del-consejo-iberoamericano-del-braille).

**Argentina**
- Presidencia de la Nación, [Biblioteca Argentina para Ciegos e imprenta](https://www.argentina.gob.ar/node/115585), [Editora Nacional Braille y Libro Parlante](https://www.argentina.gob.ar/node/429425), [trámite de transcripción](https://www.argentina.gob.ar/node/40632), [ficha de accesibilidad braille](https://argentina.gob.ar/sites/default/files/2023/08/ficha_accesibilidad_braille.docx), [Brailling](https://www.argentina.gob.ar/noticias/brailling-una-app-que-ayuda-personas-con-discapacidad-visual).
- Tiflonexos, [sitio](https://www.tiflonexos.org/node/154); Internet Society, [premio UNESCO](https://www.internetsociety.org/blog/2017/01/tiflolibros-digital-library-for-visually-impaired-in-latin-america-awarded-by-unesco/); [Zero Project](https://zeroproject.org/view/project/21bb43b6-ad4a-ec11-8c62-000d3ab5a6d0).
- El Ancasti, [impresoras braille de Conectar Igualdad en Catamarca](https://www.elancasti.com.ar/informacion-general/educacion-entrego-impresoras-braille-escuelas-educacion-especial-n541084) **[P: fecha dudosa]**.
- UNLP, [impresora braille de bajo costo](https://www.aacademica.org/del.giorgio.solfa/512.pdf?view); educ.ar, [Braileo](https://www.educ.ar/recursos/131881/braileo-una-app-que-apuesta-a-la-inclusion); UTN FRC, [proyecto de interpretación braille](https://ciii.frc.utn.edu.ar/ciii/wp-content/uploads/2023/03/pid8723_pub.pdf); Diario de Cuyo, [tablet en relieve de la UTN](https://www.diariodecuyo.com.ar/noticias/alumnos-de-la-utn-desarrollan-una-tablet-para-ver-grafica-con-el-tacto-667294.html).
- Chubut: Diario Jornada, [teclado braille en 3D](https://diariojornada.com.ar/199289/magazine/entregaron_teclado_braille_impreso_en_3d_para_centro_de_discapacitados), [capacitación en ciencia y tecnología para la inclusión](https://www.diariojornada.com.ar/422585/magazine/capacitacion_la_ciencia_y_la_tecnologia_al_servicio_de_la_inclusion).

**Normativa**
- [Ley 27.061](https://www.argentina.gob.ar/normativa/nacional/ley-27061-240786/texto); Boletín Oficial, [Marrakech y Ley 11.723](https://www.boletinoficial.gob.ar/detalleAviso/primera/324835/1); Marval, [aprobación del Tratado de Marrakech](https://www.marval.com/Publicacion/aprobacion-argentina-del-tratado-de-marrakech-12651); [Res. CFE 311/16, anexos](https://argentina.gob.ar/sites/default/files/2023/06/res._cfe_311-16_anexos.pdf); [Res. 2509/17, guía](https://ensalberdi-tuc.infd.edu.ar/sitio/inscripciones-2019/material-de-lectura-y-ejercitacion-para-examen-2018/upload/Res_2509_2017_MEyD_Anexo_1.pdf).
- Leyes 26.378, 27.044 y 26.285: **no verificadas en esta búsqueda**. Confirmarlas en [InfoLEG / argentina.gob.ar/normativa](https://www.argentina.gob.ar/normativa) antes de citarlas en un documento formal.

## 9. Límites

- Las búsquedas fueron públicas y en inglés, español y portugués. Pueden existir desarrollos provinciales o de escuelas sin presencia en la web.
- Los precios cambian y algunos vienen de revendedores o de páginas viejas: hay que confirmarlos con el fabricante.
- No se probó TactileView 3: no se sabe si detecta textos de un PDF ni qué tan precisa es su alineación con la Everest-D V4.
- No se verificaron las licencias de Braille Fácil y Monet, ni la ausencia de una tabla CMU en la versión más reciente de liblouis.
