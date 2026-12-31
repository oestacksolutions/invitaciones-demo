// Estructura de "Nuestro osito" por plan. Es el plano de la tarjeta: cada bloque se construye en su tarea.
// Referencia: docs/referencia/nuestro-osito-referencia.jpg. Los flags de cada plan están en src/planes/planes.js.
//
// CONCEPTO: una tarjeta blanca de cumpleaños con un osito de acuarela. Arriba, "Nuestro osito cumple" en cursiva marrón (Alex Brush).
// Debajo, la edad en palabras ESCRITA CON FOTOS: letras enormes (Montserrat 900), cada una una ventana con una foto (background-clip: text
// o máscara), y la "o" es un globo redondo con un borde fino beige y una foto adentro. Del globo baja un hilo fino hasta la patita en alto
// de un osito de acuarela, abajo. Al lado del osito, los datos: "TE ESPERAMOS PARA FESTEJAR", "El primer cumple de Benja" en cursiva,
// la fecha, el lugar, la dirección y "Confirmale a Sara". La referencia ("ONE") fotografía la tarjeta sobre hojas blancas: esa es la portada.
//
// ESPEJO DE LA REFERENCIA: en inglés "ONE" empieza con la "o" (el globo queda a la izquierda, el osito abajo a la izquierda y los datos a
// la derecha). En español "UNO" termina en "o": el globo queda a la DERECHA de la palabra, el osito abajo a la derecha y los datos a la
// izquierda. Todo lo demás (títulos, tamaños, orden de lectura) es igual.
//
// REGLAS DE DISEÑO (las mismas de los otros temas):
//   - Nada de texto encima de los recortes con alpha: el texto va sobre la tarjeta blanca, hecha en CSS. Los recortes (osito, caja, caja
//     cerrada, etiqueta) son adornos sin texto (aria-hidden). Las letras sobre las fotos son decorativas (aria-hidden): la edad se lee en el
//     título "El primer cumple de Benja" / en el texto accesible de la tarjeta.
//   - Colores solo con variables de tema.css. El camel y el beige nunca como texto chico; el marrón, sí (≥ 4,5:1 sobre blanco, papel y crema).
//   - En eventos de una persona, evento.nombres tiene un solo elemento y no lleva "&".
//   - La edad en palabras, la "o" del globo y las fotos de cada pieza salen de edad.js (armarPalabraConGlobo, fotosParaLetras).
//   - Prefijo de las clases CSS: os-.

// ---- LA TARJETA (la tapa; la portada la apoya sobre las hojas) ----
// Proporción de la referencia: 597 × 835 px, es decir, alto = 1,4 × ancho. TODO se mide en "cqw": 1 unidad = 1 % del ANCHO de la tarjeta
// (la tarjeta es un contenedor, así que se ve igual a cualquier ancho). La tarjeta mide, entonces, 100 de ancho por ALTO (140) de alto, y el
// dibujo de la palabra, del globo y del hilo es un SVG con viewBox "0 0 100 140" (las mismas unidades).
export const TARJETA = { proporcion: 1.4, ancho: 100, alto: 140 }

// Título: "Nuestro osito cumple" en Alex Brush, marrón, centrado; en la referencia ocupa ~86 % del ancho. tam = font-size (cqw) del texto
// por defecto; se achica si el texto editable es más largo (anchoMax / (caracteres × ancho de un carácter en em)).
export const TITULO = { y: 16, tam: 10.5, anchoMax: 90, emPorLetra: 0.3 } // y = el centro

// La palabra de la edad (el espejo de la referencia: las letras primero y el globo al final, a la derecha).
// Cada letra es una ventana con una foto (Montserrat 900 como recorte de una imagen); el globo es una elipse con foto y borde fino beige.
// Con 5 piezas o menos va en UNA fila (como la referencia); con más (cuatro = 6) se parte en dos filas.
export const PALABRA = {
  x: 4, // margen izquierdo del área
  ancho: 92, // ancho útil de la fila
  centroY: 46, // centro vertical de la fila única (en la referencia, el centro de las letras)
  altoMax: 38, // alto de las letras en una fila (referencia: 38)
  altoMax2: 16, // alto de las letras con dos filas
  centros2: [35, 56], // centros verticales de las dos filas
  hueco: 1.2, // separación entre piezas
  condensado: 0.68, // las letras de la referencia son más angostas que Montserrat 900: ancho de la letra = avance × alto / 0,7 × condensado
  capHeight: 0.7, // altura de las mayúsculas / font-size (Montserrat)
}
// Globo: ancho = GLOBO.ancho × alto de las letras, y su alto = ancho × proporción (la referencia: 222 × 250 px junto a letras de 228 de alto)
export const GLOBO = { ancho: 0.97, proporcion: 1.13, borde: 1.1, nudo: 2.4 }
// Avance (en em) de las mayúsculas de Montserrat 900, aproximado: solo reparte el ancho entre letras; cada ventana se estira a su caja
const AVANCE = { I: 0.36, J: 0.62, L: 0.7, F: 0.72, E: 0.74, T: 0.74, S: 0.76, Z: 0.78, P: 0.82, B: 0.84, R: 0.82, K: 0.84, X: 0.82, Y: 0.8, V: 0.82, A: 0.88, C: 0.85, G: 0.9, D: 0.9, H: 0.92, N: 0.92, U: 0.9, O: 0.98, Q: 0.98, M: 1.08, W: 1.2 }

// Parte las piezas (edad.js, armarPalabraConGlobo) en filas: una fila hasta 5 piezas, dos filas con más.
export const filasDePalabra = (n) => {
  if (n <= 5) return [n]
  const primera = Math.ceil(n / 2)
  return [primera, n - primera]
}

// Posiciona cada pieza de la palabra. `piezas` viene de armarPalabraConGlobo (+ fotosParaLetras). Devuelve
//   { filas: [{ alto, centroY, piezas: [{ ...pieza, x, y, w, h, cx, cy }] }], globo: { cx, cy, rx, ry, nudo: { x, y } } }
// Letras: caja x, y, w, h (la caja es la de la ventana: la letra se estira a ella). Globo: elipse (cx, cy, rx, ry) y el punto donde nace el hilo.
export const disponerPalabra = (piezas) => {
  const { x: x0, ancho, hueco, condensado, capHeight } = PALABRA
  const cortes = filasDePalabra(piezas.length)
  const peso = (p) => (p.globo ? GLOBO.ancho : ((AVANCE[p.letra.toUpperCase()] ?? 0.85) / capHeight) * condensado)
  let desde = 0
  let globo = null
  const filas = cortes.map((cantidad, f) => {
    const fila = piezas.slice(desde, desde + cantidad)
    desde += cantidad
    const suma = fila.reduce((t, p) => t + peso(p), 0)
    const alto = Math.min(cortes.length === 1 ? PALABRA.altoMax : PALABRA.altoMax2, (ancho - hueco * (fila.length - 1)) / suma)
    const anchoFila = suma * alto + hueco * (fila.length - 1)
    const centroY = cortes.length === 1 ? PALABRA.centroY : PALABRA.centros2[f]
    let x = x0 + (ancho - anchoFila) / 2
    const colocadas = fila.map((p) => {
      const w = peso(p) * alto
      const caja = { ...p, x, w }
      if (p.globo) {
        const rx = w / 2
        const ry = rx * GLOBO.proporcion
        Object.assign(caja, { y: centroY - ry, h: ry * 2, cx: x + rx, cy: centroY })
        globo = { cx: x + rx, cy: centroY, rx, ry, nudo: { x: x + rx + rx * 0.08, y: centroY + ry + GLOBO.nudo } }
      } else {
        Object.assign(caja, { y: centroY - alto / 2, h: alto })
      }
      x += w + hueco
      return caja
    })
    return { alto, centroY, piezas: colocadas }
  })
  return { filas, globo }
}

// El hilo: un trazo cúbico fino (en las unidades de la tarjeta) del nudo del globo a la patita del osito: baja casi recto y se curva
// apenas, como en la referencia.
export const hiloDelGlobo = (nudo, pata, k = 1) => {
  // k = cuánto vale una unidad de la tarjeta en las unidades de los puntos (1 en el SVG de la tarjeta; px/unidad en la portada Premium)
  const dy = pata.y - nudo.y
  return `M ${nudo.x.toFixed(2)} ${nudo.y.toFixed(2)} C ${(nudo.x + 1.5 * k).toFixed(2)} ${(nudo.y + dy * 0.35).toFixed(2)}, ${(pata.x + 2.5 * k).toFixed(2)} ${(nudo.y + dy * 0.65).toFixed(2)}, ${pata.x.toFixed(2)} ${pata.y.toFixed(2)}`
}

// El osito de acuarela (assets/osito.webp, 512 × 653, brazo en alto a la DERECHA), abajo a la derecha y ESPEJADO (scaleX(-1)): en la
// referencia el osito está abajo a la izquierda con el brazo a la derecha; aquí, abajo a la derecha con el brazo a la izquierda, hacia el
// hilo. x, y = esquina superior izquierda; ancho en cqw. `pata` = donde sostiene el hilo, en fracción de su ancho y alto, ya espejada.
export const OSITO = { x: 64, y: 87, ancho: 34, pata: { x: 0.15, y: 0.2 } }
export const pataDelOsito = () => ({ x: OSITO.x + OSITO.ancho * OSITO.pata.x, y: OSITO.y + ((OSITO.ancho * 653) / 512) * OSITO.pata.y })

// Los datos, a la izquierda del osito (espejo de la referencia: ahí están a la derecha). Un bloque centrado de arriba a abajo; los
// tamaños de letra son font-size en cqw (con un mínimo en px, en base.css).
export const DATOS = {
  x: 6,
  ancho: 56,
  y: 72, // borde superior del bloque
  esperamos: 4, // "TE ESPERAMOS PARA FESTEJAR": Cormorant Garamond 600, mayúsculas espaciadas (en dos líneas si hace falta)
  primerCumple: 8, // "El primer cumple de Benja": Alex Brush
  fecha: 4.3, // "SÁBADO, 28 DE AGOSTO" y "A LAS 14 H": Cormorant Garamond 500, mayúsculas
  texto: 3.1, // lugar, dirección y confirmación: Montserrat 600
}

// ---- ESCENA DE LA PORTADA (la referencia fotografiada) ----
// Sobre assets/fondo-hojas (vertical, 864 × 1152) o fondo-hojas-ancho (1344 × 756, pantallas apaisadas): `background-size: cover`, centrado.
// La tarjeta va centrada, apoyada y apenas girada, con --t-sombra-tarjeta; "Tocá para abrir" abajo, sobre una píldora blanca translúcida.
// ancho = ancho de la tarjeta (máximo, en px y en % del ancho de la portada); rotar en grados.
export const ESCENA = { tarjeta: { ancho: 84, maxPx: 420, rotar: -1.5 }, apaisado: 1.15 } // apaisado: desde esa relación ancho/alto se usa fondo-hojas-ancho
// Premium "El osito infla el globo" (PortadaPremium.jsx): hojas desenfocadas y, en el centro, el MISMO osito espejado de la tapa (a escala
// `escala` de su tamaño final) sosteniendo con la patita el hilo de un globo chiquito y arrugado. Al tocar, el globo se infla, sube a su lugar
// en la palabra y el osito se desliza al suyo; la tarjeta se arma alrededor. Medidas en cqw/cqh de la portada y W = ancho de la tarjeta final.
export const OSITO_PORTADA = {
  escala: 1.6, // tamaño del osito al principio / su tamaño en la tarjeta
  centroX: 54, // cqw: centro del osito al principio
  centroY: 60, // cqh: centro del osito al principio
  hilo: 16, // cqw: largo del hilo del globo chiquito (de la patita al nudo)
  hiloX: -2, // cqw: corrimiento horizontal del nudo respecto de la patita
  arriba: 4, // cqw: distancia de la tarjeta al borde superior (igual al padding de .os-tapa)
}
// Línea de tiempo en ms desde el primer toque (el CSS de PortadaPremium.css usa los mismos números)
export const APERTURA_OSITO = {
  infla: [0, 850], // el globo se infla con rebote; la foto se funde (350-850)
  sube: [700, 1500], // sube a su lugar (el hilo se estira)
  fondo: [900, 1900], // las hojas se funden a blanco
  papel: [1300, 2000], // la tarjeta de papel se arma (fundido)
  contorno: 1400, // aparecen los contornos de las letras
  letras: 1700, // la primera letra empieza a llenarse (cada una 600 ms, escalonadas; pasoLetras)
  titulo: [1500, 2800], // "Nuestro osito cumple" se escribe (máscara de izquierda a derecha)
  osito: [1700, 2700], // el osito se desliza a su lugar
  datos: 2500, // entran los datos, uno tras otro (140 ms entre ellos)
  total: 4000, // la portada se quita (el estado final es idéntico a la tapa)
  ignorarToque: 400, // un segundo toque antes de esto es un doble toque accidental y no hace nada; después, saltea
  salto: 350, // tras saltear, ms hasta quitar la portada
}
export const pasoLetras = (n) => Math.min(320, 900 / Math.max(n - 1, 1)) // separación entre letras al llenarse
// Pro "La caja del osito" (PortadaPremium.jsx con funciones.invitadoPersonal, ~5,5 s): la caja cerrada son DOS partes que se superponen en una caja
// de proporción 657 : 479 (la de caja-cerrada.webp): `base` (la bandeja, abierta, vista desde arriba) y, encima, la `tapa` con el moño. De
// la cinta cuelga la etiqueta (assets/etiqueta.webp, vertical, con piolín) con "Para {nombre}" escrito en HTML (Alex Brush; nunca en la imagen).
// Medidas en % del ancho (left, width) y del alto (top) de esa caja.
export const CAJA = {
  proporcion: 657 / 479, // ancho / alto de la caja
  ancho: { pct: 84, maxPx: 420 }, // ancho de la caja: 84 % del ancho de la portada, hasta 420 px
  centroY: 55, // cqh: centro vertical de la caja
  base: { left: 1.98, top: 12.73, width: 96.04 },
  tapa: { left: 1.22, top: 1.67, width: 97.72 },
  lazo: { x: 50, y: 33 }, // % de la caja: el moño, de donde cuelga la etiqueta
  etiqueta: { ancho: 30, rotar: -6, nudo: { x: 0.6, y: 0.09 } }, // ancho en % de la caja; `nudo` = el piolín arriba, en fracción de la etiqueta
  // el texto va en la parte clara del cartón (fracciones de la etiqueta): la etiqueta mide 379 × 964
  texto: { left: 0.14, ancho: 0.72, top: 0.4, alto: 0.46 },
  piso: { x: 50, y: 52 }, // % de la caja: el centro de la bandeja (de donde sube el globo)
  borde: 90, // % del alto de la base: el borde delantero de la bandeja (donde apoya el osito que asoma)
}
// La etiqueta con el nombre: font-size (en % del ancho de la etiqueta) para que "Para" y el nombre entren en el cartón. Parte el nombre en
// renglones por palabras y toma el mayor tamaño (hasta `maximo`) con el que ningún renglón se pasa del ancho del texto y todo entra en alto.
export const tamNombreEtiqueta = (nombre, { maximo = 24, minimo = 10, emPorLetra = 0.36 } = {}) => {
  const palabras = String(nombre).trim().split(/\s+/).filter(Boolean)
  const anchoTexto = CAJA.texto.ancho * 100 // % del ancho de la etiqueta
  const altoTexto = CAJA.texto.alto * 100 * (964 / 379) // % del ancho de la etiqueta
  for (let tam = maximo; tam > minimo; tam -= 0.5) {
    let renglones = 1
    let largo = 0
    let entra = true
    for (const p of palabras) {
      const w = p.length * emPorLetra * tam
      if (w > anchoTexto) {
        entra = false
        break
      }
      if (largo && largo + emPorLetra * tam + w > anchoTexto) {
        renglones += 1
        largo = w
      } else largo += (largo ? emPorLetra * tam : 0) + w
    }
    // el "Para" de arriba ocupa un renglón más, un poco más chico
    if (entra && (renglones + 0.8) * tam * 1.1 <= altoTexto) return tam
  }
  return minimo
}
// Portada Pro: el osito empieza más arriba (sale de la caja) y la secuencia de Premium arranca `desfase` ms después del toque.
export const OSITO_PORTADA_PRO = { ...OSITO_PORTADA, centroY: 40 }
export const APERTURA_CAJA = {
  tiembla: [0, 700], // la caja tiembla dos veces
  etiqueta: [500, 1000], // la etiqueta cae con un fundido
  tapa: [700, 1450], // la tapa salta, gira un poco y sale de cuadro
  globo: [1000, 1800], // el globo sube flotando desde adentro, con su hilo
  asoma: [1250, 2300], // el osito aparece por el borde de la bandeja (1250-1650), espía y sale de un salto (2000-2300)
  osito: [2100, 2400], // el osito entero aparece donde cae el salto y toma el hilo (el extremo del hilo pasa de la caja a su patita)
  cajaSale: 900, // la caja se desvanece (después del desfase, mientras las hojas se funden)
  desfase: 1800, // la secuencia de Premium (APERTURA_OSITO) arranca así de tarde
  total: 5500,
}

// Tamaño real en px de cada recorte (ancho, alto), medido de los archivos de assets/.
// Cada "-sombra.webp" mide el recorte más MARGEN_SOMBRA px por lado.
export const DIMENSIONES = {
  osito: [512, 653],
  ositoAsoma: [492, 407],
  ositoSentado: [493, 646],
  cajaBase: [631, 411],
  cajaTapa: [642, 415],
  etiqueta: [379, 964],
}
export const MARGEN_SOMBRA = { default: 40 }

// ---- BARRA DE NAVEGACIÓN FIJA ----
// Cinco ítems con ícono y rótulo; cada uno lleva al ancla de su sección. Un ítem se oculta si su sección no existe en el plan
// (por ejemplo "Fotos" en Estándar, que no tiene "Mi año en globos"). "Contacto" lleva al cierre (la confirmación y el pie).
export const BARRA_NAV = [
  { id: 'inicio', texto: 'navInicio', icono: 'casa', ancla: 'os-inicio', seccion: 'bienvenida' },
  { id: 'fiesta', texto: 'navFiesta', icono: 'calendario', ancla: 'os-lugar', seccion: 'lugar' },
  { id: 'fotos', texto: 'navFotos', icono: 'foto', ancla: 'os-galeria', seccion: 'historia' },
  { id: 'confirmar', texto: 'navConfirmar', icono: 'sobre', ancla: 'os-confirmacion', seccion: 'confirmacion' },
  { id: 'contacto', texto: 'navContacto', icono: 'telefono', ancla: 'os-contacto', seccion: 'confirmacion' },
]
// Los ítems de la barra de un plan ('estandar' | 'premium' | 'pro'), según las secciones que tiene
export const itemsBarra = (plan) => BARRA_NAV.filter((i) => (ORDEN[plan] ?? ORDEN.estandar).includes(i.seccion))

// ---- SECCIONES POR PLAN (mismas claves que src/planes/planes.js y que fotos-letras; historia = "Mi año en globos", programa = "Itinerario") ----
//
// ESTÁNDAR
//   bienvenida   La tarjeta completa (título, palabra con fotos y globo, hilo, osito y datos) y, debajo, el texto de bienvenida
//                (evento.fraseBienvenida).
//   lugar        "¿Dónde es la fiesta?": fecha, horario de inicio y de fin, lugar, dirección y "Ver en el mapa". Hora de retiro si existe.
//   dresscode    "Dress code": "Vení con tu color favorito" y la paleta de la fiesta (beige, camel y crema).
//   regalos      "Si querés hacerle un regalo": alias/CBU con "Copiar" y los talles (evento.talles).
//   confirmacion "Una nota" (evento.nota, editable), "Confirmá tu asistencia" con dos botones de WhatsApp y el pie "Invitación hecha por OESTACK".
//
// PREMIUM (suma cuentaRegresiva, programa, historia; calendario, íconos en el dress code, enlaces, música y animaciones)
//   cuentaRegresiva "Cuenta regresiva": DÍAS HS MIN SEG.
//   programa        "Itinerario": hasta 6 ítems (evento.programa: hora, título y descripción).
//   historia        "Mi año en globos" (sin visor de galería): evento.galeria con cada foto en un globo redondo; los hilos salen de la mano del osito
//                   (assets/osito.webp, el del brazo en alto; no se usa osito-sentado) y "Ver galería" abre el visor.
//
// PRO (suma hospedaje, mesa, album; pases, formulario y regalo en dinero dentro de las secciones existentes)
//   invitado        "¡Hola, {nombre}!" y los pases reservados (con ?i=CODIGO).
//   formulario      formulario infantil (tema.formulario.campos, ver src/comun/README-formulario.md).
//   regaloDinero    alcancía con montos y monto libre, simulado en la demo.
//   hospedaje       reinterpretado como "Para los papás": estacionamiento, cambiador y rincón de descanso (evento.hospedaje).
//   mesa, album     igual que en los otros temas.
//   Íconos animados.
export const ORDEN = {
  estandar: ['bienvenida', 'lugar', 'dresscode', 'regalos', 'confirmacion'],
  premium: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'regalos', 'confirmacion'],
  pro: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'hospedaje', 'mesa', 'regalos', 'album', 'confirmacion'],
}

// ---- PORTADAS ----
//   Estándar "Sobre las hojas": la escena de la referencia, quieta: las hojas blancas, la tarjeta apoyada y apenas girada y "Tocá para
//     abrir". Se funde al tocar, Enter, Espacio o deslizar (600 ms). Sin animaciones.
//   Premium "El osito infla el globo" (hecha, PortadaPremium.jsx, ~4 s): las hojas desenfocadas y, en el centro, el mismo osito espejado de la
//     tapa, que sostiene con la patita el hilo de un globo chiquito y arrugado ("Tocá para inflar el globo"). Al tocar, el globo se infla con
//     rebote y se funde la foto; sube a su lugar en la palabra con el hilo estirándose (SVG redibujado por rAF entre el nudo y la patita); las
//     hojas se funden a blanco y la tarjeta se arma; las letras aparecen como contorno beige y se llenan de foto de abajo hacia arriba, una
//     tras otra; "Nuestro osito cumple" se escribe (máscara); el osito se desliza a su lugar y entran los datos. El estado final es idéntico a
//     la tapa. Un segundo toque (tras 400 ms) saltea al estado final. Con prefers-reduced-motion se usa la portada simple (fundido de 600 ms).
//   Pro "La caja del osito": una caja con moño y una etiqueta con el nombre del invitado escrito a mano en Alex Brush ("Para {nombre}",
//     "Para vos" sin código); al tocar, el moño se suelta, la caja se abre, el osito sale con el globo y sigue la secuencia de Premium.
// Tiempos en milisegundos desde el toque (valores de partida)
export const APERTURA_SIMPLE = { fundido: 600 } // Estándar (y Premium/Pro con prefers-reduced-motion)
export const APERTURA_PREMIUM = { total: APERTURA_OSITO.total } // "El osito infla el globo" (ver APERTURA_OSITO)
export const APERTURA_PRO = { total: APERTURA_CAJA.total } // "La caja del osito" (ver APERTURA_CAJA)
