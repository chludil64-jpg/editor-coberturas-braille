/* Transcripción a braille español grado 1 (integral), según la signografía
   básica de la CBE (Comisión Braille Española), de uso habitual en Argentina.
   Cada celda es un arreglo con los números de punto (1 a 6).
   Funciona en el navegador (window.BrailleES) y en Node (require). */
(function (raiz) {
  'use strict';

  const LETRAS = {
    a: [1], b: [1, 2], c: [1, 4], d: [1, 4, 5], e: [1, 5], f: [1, 2, 4], g: [1, 2, 4, 5],
    h: [1, 2, 5], i: [2, 4], j: [2, 4, 5], k: [1, 3], l: [1, 2, 3], m: [1, 3, 4],
    n: [1, 3, 4, 5], o: [1, 3, 5], p: [1, 2, 3, 4], q: [1, 2, 3, 4, 5], r: [1, 2, 3, 5],
    s: [2, 3, 4], t: [2, 3, 4, 5], u: [1, 3, 6], v: [1, 2, 3, 6], w: [2, 4, 5, 6],
    x: [1, 3, 4, 6], y: [1, 3, 4, 5, 6], z: [1, 3, 5, 6],
    'ñ': [1, 2, 4, 5, 6], 'á': [1, 2, 3, 5, 6], 'é': [2, 3, 4, 6], 'í': [3, 4],
    'ó': [3, 4, 6], 'ú': [2, 3, 4, 5, 6], 'ü': [1, 2, 5, 6]
  };

  // Los dígitos usan las letras a-j precedidas del signo de número.
  const DIGITOS = {
    '1': [1], '2': [1, 2], '3': [1, 4], '4': [1, 4, 5], '5': [1, 5], '6': [1, 2, 4],
    '7': [1, 2, 4, 5], '8': [1, 2, 5], '9': [2, 4], '0': [2, 4, 5]
  };

  /* Puntuación y signos. Cada signo es un arreglo de celdas.
     Fuentes (documentos oficiales de la Comisión Braille Española, CBE / ONCE):
       [B1] «Signografía básica», Guías de la CBE, 1.ª ed., Madrid 2005 (fichas 4, 6, 9 y 10).
       [B2] Documento técnico B 2 «Signografía básica de las lenguas cooficiales españolas»,
            v3.1 (cap. 6, 8, 12 y 14), que actualiza a [B1].
       [B5] «Signografía matemática», Guías de la CBE, 1.ª ed., Madrid 2007 (cap. 2 a 6).
     Los signos con ⚠ tienen reglas dudosas: ver docs/signos_braille.md. */
  const PUNTUACION = {
    // [B1 4-1/4-2][B2 6.1] puntuación
    '.': [[3]], ',': [[2]], ';': [[2, 3]], ':': [[2, 5]],
    '…': [[3], [3], [3]],                                   // puntos suspensivos 3-3-3
    '¿': [[2, 6]], '?': [[2, 6]], '¡': [[2, 3, 5]], '!': [[2, 3, 5]],
    '"': [[2, 3, 6]], '“': [[2, 3, 6]], '”': [[2, 3, 6]], '«': [[2, 3, 6]], '»': [[2, 3, 6]], // comillas 236
    '‹': [[6], [2, 3, 6]], '›': [[6], [2, 3, 6]],           // comillas interiores 6-236
    '(': [[1, 2, 6]], ')': [[3, 4, 5]],                     // paréntesis 126 / 345
    // [B1 4-2/4-3][B2 6.2] signos auxiliares
    '[': [[1, 2, 3, 5, 6]], ']': [[2, 3, 4, 5, 6]],         // corchetes 12356 / 23456
    '{': [[5], [1, 2, 3]], '}': [[4, 5, 6], [2]],           // llaves 5-123 / 456-2
    '-': [[3, 6]], '‐': [[3, 6]], '‑': [[3, 6]], '−': [[3, 6]], // guion y resta 36
    '–': [[3, 6]],                                          // ⚠ raya = 36 (B2 6.2)
    '—': [[3, 6], [3, 6]],                                  // raya de diálogo 36-36
    '‒': [[2, 5], [2, 5]],                                  // [B2 12] raya de enumeración 25-25
    '*': [[3, 5]],                                          // asterisco 35
    '/': [[6], [2]],                                        // ⚠ barra oblicua 6-2
    '\\': [[5], [3]],                                       // [B1 9-2] barra inversa 5-3
    '|': [[4, 5, 6]],                                       // ⚠ [B1 9-3] barra vertical 456-0d
    '‖': [[4, 5, 6], [1, 2, 3]],                            // [B1 9-3] barra vertical doble 456-123
    '@': [[5]],                                             // [B1 9-2] arroba 5
    '&': [[6], [1, 2, 3, 4, 6]],                            // [B2 12] ampersand 6-12346
    // [B1 9-1][B2 12][B5 4.1 a 4.4] operaciones y relaciones
    '+': [[2, 3, 5]],                                       // suma 235
    '±': [[2, 3, 5], [2, 5], [3, 6]],                       // más o menos 235-25-36
    '×': [[2, 3, 6]],                                       // multiplicar (aspa) 236
    '·': [[6]],                                             // ⚠ multiplicar (punto) 6-0d
    '÷': [[5], [2]],                                        // dividir 5-2
    '=': [[2, 3, 5, 6]],                                    // igualdad 2356
    '≠': [[4, 5], [2, 3, 5, 6]],                            // [B5 4.3] no igual 45-2356
    '<': [[2, 4, 6]],                                       // ⚠ [B5 4.2] menor que 246
    '>': [[1, 3, 5]],                                       // ⚠ [B5 4.2] mayor que 135
    '≤': [[2, 4, 6], [2, 3, 5, 6]],                         // [B5 4.2] 246-2356
    '≥': [[1, 3, 5], [2, 3, 5, 6]],                         // [B5 4.2] 135-2356
    '≈': [[4], [2, 3, 5, 6]],                               // ⚠ [B5 4.2] aproximadamente igual 4-2356
    '%': [[4, 5, 6], [3, 5, 6]],                            // tanto por ciento 456-356
    '‰': [[4, 5, 6], [3, 5, 6], [3, 5, 6]],                 // tanto por mil 456-356-356
    '°': [[3, 5, 6]],                                       // [B2 14.1] grado 356
    '′': [[1, 2, 5, 6]],                                    // [B2 14.1][B5 2.3.1] minuto / prima 1256
    '″': [[1, 2, 5, 6], [1, 2, 5, 6]],                      // segundo / segunda 1256-1256
    '√': [[1, 2, 4, 6], [1, 5, 6]],                         // ⚠ [B5 5.3] raíz cuadrada 1246-156
    'π': [[4], [1, 2, 3, 4]],                               // [B5 1.2] pi: prefijo griego 4 + p
    '∞': [[6], [1, 2, 5, 6]],                               // [B5 6] infinito 6-1256
    // [B1 10-1] monedas
    '€': [[4, 5, 6], [1, 5]], '$': [[4, 5, 6], [2, 3, 4]], '¢': [[4, 5], [1, 4]],
    '£': [[5], [2, 3, 4, 6]], '¥': [[4, 5, 6], [1, 3, 4, 5, 6]],
    // [B1 9-2] derechos: entre paréntesis con signo de mayúscula
    '©': [[1, 2, 6], [4, 6], [1, 4], [3, 4, 5]],
    '®': [[1, 2, 6], [4, 6], [1, 2, 3, 5], [3, 4, 5]],
    '™': [[1, 2, 6], [4, 6], [2, 3, 4, 5], [4, 6], [1, 3, 4], [3, 4, 5]]
  };
  const INTERIOR = [[6], [2, 3, 6]];   // [B1 4-2] comillas interiores 6-236
  const APOSTROFO = [[3]];             // [B1 4-3] apóstrofo entre letras
  const MARCA_SUPERINDICE = [1, 6];    // [B5 2.2] superíndice a la derecha 16
  // [B5 3.2.2] números en posición baja (5.ª serie), para el denominador de fracciones
  const BAJOS = {
    '1': [2], '2': [2, 3], '3': [2, 5], '4': [2, 5, 6], '5': [2, 6],
    '6': [2, 3, 5], '7': [2, 3, 5, 6], '8': [2, 3, 6], '9': [3, 5], '0': [3, 5, 6]
  };
  const SUPERINDICES = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6',
    '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+', 'ⁿ': 'n' };
  const MARCA = '';              // marca interna: «superíndice a la derecha»
  const FRACCIONES = { '½': '1/2', '¼': '1/4', '¾': '3/4' };
  // Marca interna entre la parte entera y la fracción de un número mixto (2½): [CMU 2.4] la
  // fracción repite el signo de número (3 1/5 = #c#a?), así 2½ no se confunde con 21/2.
  const MIXTO = '\uE001';
  // Espacios que separan grupos de tres cifras en tinta (3 802 197): normal, no separable,
  // estrecho no separable y fino. [CMU 2.2][B2 8.1] en braille se separan con el punto 3.
  const ESPACIOS_GRUPO = ' \u00A0\u202F\u2009';
  const RE_GRUPOS = new RegExp('^(\\d{1,3})((?:[' + ESPACIOS_GRUPO + ']\\d{3})+)(?![\\d/])');

  const SIGNO_MAYUSCULA = [4, 6];
  const SIGNO_NUMERO = [3, 4, 5, 6];
  const SIGNO_INTERRUPTOR = [5]; // separa un número de una letra a-j que le sigue

  function esLetra(c) {
    return /\p{L}/u.test(c);
  }
  function esMayuscula(c) {
    return c !== c.toLowerCase() && c === c.toUpperCase();
  }
  function esDigito(c) {
    return c >= '0' && c <= '9';
  }

  /**
   * ¿El punto en chars[i] (entre dos cifras) es separador decimal? [CMU 2.3][B2 8.1]
   * Solo en contexto decimal claro: un único punto en el número, que no separa un grupo
   * de tres cifras (31.720, 1.000), no convive con una coma decimal (1.234,50) y no es una
   * hora (10.30 h). Varios puntos (fechas 18.12.2026, versiones) siguen con el punto 3.
   */
  function esPuntoDecimal(chars, i) {
    const sep = ch => ch === '.' || ch === ',' || ch === "'" || ch === '’';
    let a = i, b = i;
    while (a > 0 && (esDigito(chars[a - 1]) || sep(chars[a - 1]))) a--;
    while (b + 1 < chars.length && (esDigito(chars[b + 1]) || sep(chars[b + 1]))) b++;
    const numero = chars.slice(a, b + 1).join('').replace(/\D+$/, '');
    if ((numero.match(/\./g) || []).length !== 1 || /[,'’]/.test(numero)) return false;
    const [antes, despues] = numero.split('.');
    if (despues.length === 3 && antes !== '0' && antes.length <= 3) return false;
    const sigue = chars.slice(a + numero.length).join('');
    if (despues.length === 2 && /^\s?h(?:s|oras?)?(?!\p{L})/u.test(sigue)) return false;
    return true;
  }

  /** Normaliza exponentes (², ^n) y fracciones tipográficas antes de recorrer la línea. */
  function prepararLinea(linea) {
    return linea
      .replace(/(\d?)([½¼¾])/g, (_, d, f) => (d ? d + MIXTO : '') + FRACCIONES[f])
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ]+/g, run => MARCA + Array.from(run).map(k => SUPERINDICES[k]).join(''))
      .replace(/\^(-?[\p{L}\d]+)/gu, MARCA + '$1');
  }

  /**
   * Transcribe un texto (puede tener varios renglones separados por \n).
   * opciones.mayusculas: 'signo' (por defecto) | 'sin_signo' (todo mayúsculas sin signo)
   * opciones.palabraMayusculas: 'doble' (46-46 antes de una palabra toda en
   *   mayúsculas, por defecto) | 'cada_letra' (46 antes de cada letra)
   * Devuelve { renglones: [[celda,...],...], sinTranscribir: [caracteres], unicode }.
   */
  function transcribir(texto, opciones) {
    const op = Object.assign({ mayusculas: 'signo', palabraMayusculas: 'doble' }, opciones || {});
    const lineas = String(texto == null ? '' : texto).normalize('NFC').replace(/\r/g, '').split('\n');
    const renglones = [];
    const sinTranscribir = [];
    for (const linea of lineas) {
      const celdas = [];
      const chars = Array.from(prepararLinea(linea.replace(/\t/g, ' ')));
      let enNumero = false;
      let enPalabraMayus = false;
      for (let i = 0; i < chars.length; i++) {
        const c = chars[i];
        if (c === ' ' || /\s/u.test(c)) {
          celdas.push([]);
          enNumero = false;
          enPalabraMayus = false;
          continue;
        }
        if (c === MARCA) {
          // Exponente (superíndice a la derecha): 16 y, si sigue un número, su signo de número.
          celdas.push(MARCA_SUPERINDICE.slice());
          enNumero = false;
          enPalabraMayus = false;
          continue;
        }
        if (c === MIXTO) {
          enNumero = false;  // la fracción del número mixto lleva su propio signo de número
          continue;
        }
        if (esDigito(c) && !enNumero && chars[i - 1] !== '/') {
          const resto = chars.slice(i).join('');
          // Ordinal [B2 8.3]: signo de número, cifras en posición baja (5.ª serie) y «o»/«a»
          // (1.º = 3456-2-135, 2.ª = 3456-23-1); «primer» y «tercer»: 1.er = 3456-2-1235.
          // «º» seguido de C, F, K o de una cifra es grado (20ºC, 9º18′): no entra acá.
          const o = /^(\d+)(?:\.?([ºª])(?![\p{L}\d′″'’])|\.?er(?!\p{L}))/u.exec(resto);
          if (o && (o[2] || o[1] === '1' || o[1] === '3')) {
            celdas.push(SIGNO_NUMERO.slice());
            for (const d of o[1]) celdas.push(BAJOS[d].slice());
            celdas.push(o[2] === 'ª' ? LETRAS.a.slice() : o[2] ? LETRAS.o.slice() : LETRAS.r.slice());
            i += Array.from(o[0]).length - 1;
            enPalabraMayus = false;
            continue;
          }
          // Número con grupos de tres cifras separados por espacios (3 802 197) [CMU 2.2].
          const g = RE_GRUPOS.exec(resto);
          if (g) {
            celdas.push(SIGNO_NUMERO.slice());
            for (const d of g[0]) celdas.push(esDigito(d) ? DIGITOS[d].slice() : [3]);
            i += g[0].length - 1;
            enNumero = true;
            enPalabraMayus = false;
            continue;
          }
          // Fracción simple n/m [B2 8.4]: signo de número, numerador normal, denominador en posición baja.
          // La puntuación que la sigue (3/4. 3/4, ½;) queda fuera de la fracción.
          const m = /^(\d+)\/(\d+)(?![\d/]|[.,'’]\d|\p{L})/u.exec(resto);
          if (m) {
            celdas.push(SIGNO_NUMERO.slice());
            for (const d of m[1]) celdas.push(DIGITOS[d].slice());
            for (const d of m[2]) celdas.push(BAJOS[d].slice());
            i += m[0].length - 1;
            enPalabraMayus = false;
            continue;
          }
        }
        if (esDigito(c)) {
          if (!enNumero) celdas.push(SIGNO_NUMERO.slice());
          celdas.push(DIGITOS[c].slice());
          enNumero = true;
          enPalabraMayus = false;
          continue;
        }
        if ((c === '.' || c === ',' || c === "'" || c === '’') && enNumero && i + 1 < chars.length && esDigito(chars[i + 1])) {
          // Dentro de un número: separador de grupos = punto 3; decimal (coma, punto o
          // apóstrofo) = punto 2 [CMU 2.2, 2.3][B2 8.1]. Sigue el modo número.
          celdas.push(c === '.' && !esPuntoDecimal(chars, i) ? [3] : [2]);
          continue;
        }
        if ((c === 'º' || c === 'ª') && i > 0) {
          const previo = chars[i - 1];
          const unidad = /^[CFK](?!\p{L})/u.test(chars.slice(i + 1).join(''));
          const grado = c === 'º' && (esDigito(previo) ||
            (unidad && /\s/u.test(previo) && i > 1 && esDigito(chars[i - 2])));
          if (grado) {
            // «20ºC», «20 ºC», «9º18′»: grado escrito con el indicador ordinal [B2 14.1, 14.2].
            for (const p of PUNTUACION['°']) celdas.push(p.slice());
            enNumero = false;
            enPalabraMayus = false;
            continue;
          }
          if (esLetra(previo) || (previo === '.' && i > 1 && esLetra(chars[i - 2]))) {
            // Abreviatura con letra voladita: n.º = 1345-3-135, M.ª = 46-134-3-1 [B2, tabla de abreviaturas].
            celdas.push((c === 'º' ? LETRAS.o : LETRAS.a).slice());
            enNumero = false;
            continue;
          }
        }
        if (esLetra(c) && !PUNTUACION[c]) {
          const minus = c.toLowerCase();
          const celda = LETRAS[minus];
          if (!celda) {
            sinTranscribir.push(c);
            enNumero = false;
            continue;
          }
          let signoEscrito = false;
          if (op.mayusculas !== 'sin_signo' && esMayuscula(c) && !enPalabraMayus) {
            // ¿La palabra entera está en mayúsculas? (dos letras o más)
            let j = i;
            let letras = 0;
            let todas = true;
            while (j < chars.length && esLetra(chars[j])) {
              letras++;
              if (!esMayuscula(chars[j])) todas = false;
              j++;
            }
            if (todas && letras >= 2 && op.palabraMayusculas === 'doble') {
              celdas.push(SIGNO_MAYUSCULA.slice(), SIGNO_MAYUSCULA.slice());
              enPalabraMayus = true;
            } else {
              celdas.push(SIGNO_MAYUSCULA.slice());
            }
            signoEscrito = true;
          }
          if (enNumero && !signoEscrito && 'abcdefghij'.includes(minus)) {
            celdas.push(SIGNO_INTERRUPTOR.slice());
          } else if (minus === 'o' && !signoEscrito && chars[i - 1] === '>') {
            // [B5 1.1 c] la «o» después de «mayor que» (135) lleva prefijo de letra latina (5)
            celdas.push(SIGNO_INTERRUPTOR.slice());
          }
          celdas.push(celda.slice());
          enNumero = false;
          continue;
        }
        let punt = PUNTUACION[c];
        if (c === "'" || c === '’' || c === '‘') {
          // Apóstrofo entre dos letras [B1 4-3]; en otro caso, comilla interior [B1 4-2].
          const entreLetras = i > 0 && esLetra(chars[i - 1]) && i + 1 < chars.length && esLetra(chars[i + 1]);
          punt = entreLetras ? APOSTROFO : INTERIOR;
        }
        enNumero = false;
        enPalabraMayus = false;
        if (punt) {
          for (const p of punt) celdas.push(p.slice());
        } else {
          sinTranscribir.push(c);
        }
      }
      renglones.push(celdas);
    }
    return { renglones, sinTranscribir, unicode: renglones.map(aUnicode).join('\n') };
  }

  /** Celda -> carácter Unicode braille (U+2800). */
  function celdaAUnicode(celda) {
    let bits = 0;
    for (const p of celda) bits |= 1 << (p - 1);
    return String.fromCodePoint(0x2800 + bits);
  }
  function aUnicode(celdas) {
    return celdas.map(celdaAUnicode).join('');
  }

  const api = {
    transcribir, celdaAUnicode, aUnicode,
    LETRAS, DIGITOS, PUNTUACION, SIGNO_MAYUSCULA, SIGNO_NUMERO, SIGNO_INTERRUPTOR
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.BrailleES = api;
})(typeof self !== 'undefined' ? self : this);
