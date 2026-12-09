# Signos braille soportados en la transcripción

Tabla de los signos de puntuación y matemática que transcribe `web/js/braille_es.js`, para que
la revise un especialista. Los puntos se numeran como en la CBE: 1-2-3 columna izquierda
(arriba a abajo) y 4-5-6 columna derecha. Un guion separa celdas (`3-3-3` son tres celdas).

**Fuentes (documentos oficiales de la Comisión Braille Española, CBE / ONCE):**

- **[B1]** *Signografía básica*, Guías de la CBE, 1.ª ed., Madrid 2005 (fichas 4, 6, 9 y 10).
- **[B2]** Documento técnico B 2 *Signografía básica de las lenguas cooficiales españolas*, v3.1
  (cap. 6, 8, 12 y 14). Es posterior a [B1] y prevalece cuando difieren.
- **[B5]** *Signografía matemática*, Guías de la CBE, 1.ª ed., Madrid 2007 (cap. 1 a 6; basada en el
  Código Matemático Unificado). El B 5 ya fue reemplazado por el *Código matemático unificado para
  Iberoamérica* (CIB, 2.ª ed. 2024).
- **[CMU]** *Código matemático unificado para Iberoamérica*, Consejo Iberoamericano del Braille, 2.ª ed.,
  abril de 2024 (cap. 2 y apéndice 3). Consultado en diciembre de 2026 para números enteros, decimales,
  mixtos y flechas.
- Para ordinales, agrupación de cifras y abreviaturas se cotejó el **B 2 versión 2 (enero de 2022)**,
  §8.1 y §8.3 (la versión 4, de 2026, no se pudo abrir como texto; conviene confirmar que no cambió).

⚠ = regla dudosa o con diferencias entre documentos (ver notas al final).

## Puntuación

| Signo | Puntos | Fuente | |
|---|---|---|---|
| `.` punto, abreviatura, millares | 3 | B1 4-1, B2 6.1 | |
| `,` coma y coma decimal | 2 | B1 4-1, B2 6.1 | |
| `;` | 23 | B1 4-1 | |
| `:` | 25 | B1 4-1 | |
| `…` (o tres puntos) | 3-3-3 | B1 4-1 | |
| `¿` `?` | 26 | B1 4-1 | |
| `¡` `!` | 235 | B1 4-2 | |
| `"` `“` `”` `«` `»` comillas | 236 | B1 4-2 | |
| `‹` `›` comilla simple interior | 6-236 | B1 4-2 | ⚠ 1 |
| `'` `’` `‘` apóstrofo entre dos letras | 3 | B1 4-3, B2 6.2 | |
| `(` | 126 | B1 4-2 | |
| `)` | 345 | B1 4-2 | |
| `[` | 12356 | B1 4-2, B2 6.2 | |
| `]` | 23456 | B1 4-2, B2 6.2 | |
| `{` | 5-123 | B1 4-2, B2 6.2 | |
| `}` | 456-2 | B1 4-3, B2 6.2 | |
| `-` guion, guion de corte | 36 | B1 4-3 | |
| `–` raya | 36 | B2 6.2 | ⚠ 2 |
| `—` raya de diálogo | 36-36 | B1 4-3, B2 6.2 | |
| `‒` raya de enumeración | 25-25 | B2 12 | |
| `*` asterisco | 35 | B1 4-3 | |
| `/` barra oblicua | 6-2 | B1 4-3, B2 6.2 | ⚠ 3 |
| `\` barra inversa | 5-3 | B1 9-2, B2 12 | |
| `\|` barra vertical | 456 (+ semicajetín libre a la derecha) | B1 9-3 | ⚠ 4 |
| `‖` barra vertical doble | 456-123 | B1 9-3 | |
| `@` arroba | 5 | B1 9-2 | |
| `&` ampersand | 6-12346 | B2 12 | |
| `©` | 126-46-14-345 | B1 9-2 | |
| `®` | 126-46-1235-345 | B1 9-2 | |
| `™` | 126-46-2345-46-134-345 | B2 12 | |
| `#` numeral | sin código | no figura en B1, B2 ni B5 | ⚠ 5 |

Monedas ([B1] ficha 10): `€` 456-15 · `$` 456-234 · `¢` 45-14 · `£` 5-2346 · `¥` 456-13456.

## Números y matemática

| Signo | Puntos | Fuente | |
|---|---|---|---|
| signo de número (antes de cada número) | 3456 | B1 6-1 | |
| separador de grupos de tres cifras (`31.720`, `3 802 197`, también con espacio no separable o estrecho) | 3 | CMU 2.2, B2 8.1 | |
| separador decimal (`3,2`, `3.2`, `3’2`) | 2 | CMU 2.3, B2 8.1 | ⚠ 12 |
| ordinal `1.º` `1º` `2.ª` `1.er` `3.er` | signo de número, cifras en posición baja, `o`/`a` (`er` → `r`): 3456-2-135, 3456-23-1, 3456-2-1235 | B2 8.3 | ⚠ 13 |
| abreviatura con letra voladita `n.º` `N.º` `M.ª` | letras normales: 1345-3-135, 46-1345-3-135, 46-134-3-1 | B2 (abreviaturas) | |
| número mixto `2½`, `3¾` | parte entera, y la fracción con su propio signo de número: 3456-12-3456-1-23 | CMU 2.4 | |
| letra a-j pegada a un número | 5 antes de la letra | B1 6-3 | |
| `+` suma | 235 | B1 9-1, B5 4.1 | |
| `−` `-` resta, signo negativo | 36 | B1 9-1, B5 4.1 | |
| `±` | 235-25-36 | B2 12, B5 4.1 | |
| `×` multiplicar (aspa) | 236 | B1 9-1, B5 4.1 | |
| `·` multiplicar (punto) | 6 + semicajetín libre a la derecha | B2 12 | ⚠ 6 |
| `÷` dividir | 5-2 | B2 12 | |
| `=` | 2356 | B1 9-1, B5 4.2 | |
| `≠` | 45-2356 | B5 4.3 | |
| `<` menor que | 246 | B5 4.2 | ⚠ 7 |
| `>` mayor que | 135 | B5 4.2 | ⚠ 7 |
| `≤` | 246-2356 | B5 4.2 | |
| `≥` | 135-2356 | B5 4.2 | |
| `≈` aproximadamente igual | 4-2356 | B5 4.2 | ⚠ 8 |
| `%` | 456-356 | B1 9-1, B5 4.4 | |
| `‰` | 456-356-356 | B1 9-1, B5 4.4 | |
| `°` grado (también `º` delante de C, F, K o de una cifra: `20ºC`, `9º18′`) | 356 | B2 14.1, 14.2 | ⚠ 13 |
| `′` minuto / prima | 1256 | B2 14.1, B5 2.3.1 | |
| `″` segundo / segunda | 1256-1256 | B2 14.1, B5 2.3.1 | |
| `√` raíz cuadrada | 1246-156 | B5 5.3 | ⚠ 9 |
| `π` | 4-1234 (prefijo griego 4 + p) | B5 1.2 | |
| `∞` | 6-1256 | B5 6 | |
| exponente `²` `³` `^n` | 16 y después el número (con su signo de número) | B5 2.2, 5.2 | ⚠ 10 |
| fracción simple `3/4`, `½` `¼` `¾` | signo de número, numerador normal, denominador en posición baja | B2 8.4 | ⚠ 11 |

Números en posición baja ([B5] 3.2.2): 1 = 2 · 2 = 23 · 3 = 25 · 4 = 256 · 5 = 26 · 6 = 235 ·
7 = 2356 · 8 = 236 · 9 = 35 · 0 = 356.

## Ejemplos transcriptos

| Texto | Celdas |
|---|---|
| `2 + 3 = 5` | 3456-12 · · 235 · · 3456-14 · · 2356 · · 3456-15 |
| `x² − 4` | 1346-16-3456-12 · · 36 · · 3456-145 |
| `3/4` | 3456-14-256 |
| `50 %` | 3456-15-245 · · 456-356 |
| `45°` | 3456-145-15-356 |
| `¿Cuánto es 7 × 8? 56.` | 26-46-14-136-12356-1345-2345-135 · 15-234 · 3456-1245 · 236 · 3456-125-26 · 3456-15-124-3 |

## Notas sobre reglas dudosas

1. **Comillas interiores.** [B1] las da como 6-236 al abrir y cerrar (en [B1] aparecen también como `<>`). Se usan
   para `‹ ›` y para la comilla simple que no está entre dos letras.
2. **Raya `–`.** [B2] 6.2 la lista junto al guion (36); `—` es la raya de diálogo (36-36). Antes el programa
   usaba 36-36 para `–`; conviene confirmar el criterio con el especialista.
3. **Barra oblicua `/`.** [B1] y [B2] la dan como 6-2. La doble barra `//` figura como 6-26-2 (dato
   que parece inconsistente con «dos barras»); el programa escribe 6-2 dos veces. Antes el programa
   usaba 456-256, que no figura en ninguna de las fuentes consultadas. Entre dos números sueltos (`3/4`) se
   transcribe como fracción (nota 11); en fechas con tres partes (`13/12/20`) se usa 6-2.
4. **Barra vertical.** La fuente exige un semicajetín libre a la derecha; el programa no inserta ese espacio.
5. **`#` numeral.** No se halló su código en B1, B2 ni B5; queda sin transcripción y la interfaz avisa.
6. **Punto de multiplicar.** 6 con semicajetín libre a la derecha (no se inserta espacio). [B5] 4.1 daba
   el punto 3 para esta función.
7. **`<` y `>`.** Se transcriben con el significado matemático. En un texto corrido `<` también puede ser el
   paréntesis angular (5-13 / 46-2, [B1] 9-3). Después de `>` la letra `o` lleva el prefijo 5 ([B5] 1.1 c).
8. **`≈`.** [B5] da 4-2356 para «≐ aproximadamente igual» (con punto encima); se usa para `≈` también.
9. **Raíz.** Solo se escribe el signo (1246-156) y a continuación el radicando; no se agrega la delimitación
   de radicandos largos ni el índice de otras raíces.
10. **Exponentes.** Solo exponentes simples (cifras o letras); los exponentes compuestos (`x^(a+b)`) requieren
    la delimitación de [B5] 5.2 y no están implementados. El exponente termina con el espacio o un signo.
11. **Fracciones.** [B1] (2005) y [B5] (2007) escriben numerador en posición baja y denominador normal; [B2] v3.1
    (posterior) lo invierte: numerador normal y denominador en posición baja. Se siguió [B2]. Si el especialista
    prefiere la forma anterior, es un cambio de una línea en `braille_es.js`. Dos números con barra (`13/12`)
    se toman siempre como fracción (no se convierten en fecha). La puntuación que sigue a la fracción
    (`3/4.`, `3/4,`, `½;`) queda fuera de ella. El [CMU] 2.4 coincide con [B2] v3.1 (numerador arriba,
    denominador en posición baja) y pide un cajetín en blanco después de la fracción, que el programa
    no agrega. Número mixto pegado (`2½`): la fracción repite el signo de número, como en el [CMU] 2.4
    (`3 1/5` = 3456-14-3456-1-26); así no se confunde con `21/2`.
12. **Punto decimal.** El punto 2 se usa solo en contexto decimal claro: un único punto en el número que
    no separa un grupo de tres cifras (`3.2`, `0.125`, `1234.5`). `31.720`, `1.000` y `3.250` se toman como
    millares (punto 3); con coma decimal (`1.234,50`) el punto es de millares; `10.30 h` es hora y varios
    puntos (`18.12.2026`, versiones) siguen con punto 3. Cifras separadas por espacio solo se juntan si
    cada grupo siguiente tiene exactamente tres cifras (`3 802 197`); `12 34` son dos números.
13. **Ordinal `º` frente a grado.** Según [B2] 8.3, `º` después de un número es ordinal: `45º` ahora se
    transcribe como «45.º» (3456-256-26-135). Para grados hay que escribir `°` (U+00B0). Se conserva como
    grado `º` delante de C, F o K (`20ºC`, `20 ºC`, el propio [B2] escribe `ºF`) o de otra cifra (`9º18′`).
14. **Flecha `→`.** No tiene un signo único en las fuentes: el [CMU] usa 25-2 para «tiende a» (9.2,
    límites), 25-135 para «implica» y como flecha derecha del apéndice 3, y 25-25 entre conjuntos en una
    aplicación (`f: A→B`). [B1] y [B2] no la incluyen. Como depende del significado, `→` (y las demás
    flechas) sigue sin transcripción y la interfaz avisa; el docente elige el signo según el contexto.

Sin transcripción (se avisa en pantalla): `#`, `§`, flechas (`→` `←` `↑` `↓`, nota 14), y letras fuera del
alfabeto español (salvo `π`).
