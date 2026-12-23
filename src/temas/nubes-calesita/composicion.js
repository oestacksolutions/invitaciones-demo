// Estructura de "Nubes y calesita" por plan. Es el plano de la tarjeta: cada bloque se construye en su tarea.
// Referencia: docs/referencia/nubes-calesita-referencia.jpg. Los flags de cada plan están en src/planes/planes.js.
//
// CONCEPTO: bordado en relieve de mostacillas y perlas sobre papel rosado. Nubes rosas y crema en las esquinas, un globo
// aerostático arriba a la derecha, una calesita con su caballito abajo a la derecha, estrellas fugaces a los lados del centro
// y perlas sueltas. Rosa empolvado, crema y dorado. Títulos y nombre en Ephesis; textos, versalitas y números (la edad,
// enorme) en Cormorant Garamond con cifras lining.
//
// REGLAS DE DISEÑO (las mismas de los otros temas):
//   - Nada de texto encima de los recortes con alpha (nubes, globo, calesita): el texto va en tarjetas y bloques hechos en CSS.
//   - Los recortes y las perlas son adornos sin texto (aria-hidden); máximo un objeto grande por sección.
//   - Colores solo con variables de tema.css. Rosa y dorado, nunca para texto (el texto es --t-texto-rosa).
//   - En eventos de una persona, evento.nombres tiene un solo elemento y no lleva "&".

// ---- PORTADA / TAPA ----
// Posiciones en % del ANCHO del collage (también y, para que no dependa del alto): x e y = esquina superior izquierda,
// ancho = ancho del objeto, rot = grados, z = capa. VALORES DE PARTIDA: se ajustan al armar la tapa con los assets reales.
export const COLLAGE = {
  nubeRosaSup: { x: -6, y: -2, ancho: 46, rot: 0, z: 3 }, // esquina superior izquierda (nube-rosa)
  nubeCremaSup: { x: -4, y: 15, ancho: 30, rot: 0, z: 2 }, // debajo de la anterior, más chica (nube-crema)
  globo: { x: 66, y: -2, ancho: 32, rot: 0, z: 4 }, // arriba a la derecha; flota en Premium/Pro
  nubeChica: { x: 36, y: 33, ancho: 28, rot: 0, z: 2 }, // en el centro, sobre el nombre
  estrellaIzq: { x: 14, y: 52, ancho: 12, rot: 0, z: 3 }, // estrella fugaz a la izquierda del centro
  estrellaDer: { x: 72, y: 52, ancho: 12, rot: 0, z: 3, espejo: true }, // a la derecha, espejada
  nubeRosaInf: { x: -8, y: 78, ancho: 36, rot: 0, z: 3 }, // esquina inferior izquierda
  nubeCremaInf: { x: -6, y: 90, ancho: 46, rot: 0, z: 2 }, // debajo de la anterior
  calesita: { x: 66, y: 76, ancho: 40, rot: 0, z: 4 }, // abajo a la derecha, asomando por el borde
  caballito: { x: 70, y: 90, ancho: 22, rot: 0, z: 5 }, // delante de la calesita
}

// Perlas sueltas (perla-1 a perla-8; en % del ancho): chicas, repartidas alrededor de las nubes y del globo
export const PERLAS = [
  { n: 1, x: 44, y: 6, ancho: 3 },
  { n: 2, x: 6, y: 10, ancho: 2.4 },
  { n: 3, x: 20, y: 22, ancho: 2.8 },
  { n: 4, x: 8, y: 34, ancho: 2.2 },
  { n: 5, x: 86, y: 40, ancho: 2.6 },
  { n: 6, x: 30, y: 74, ancho: 2.8 },
  { n: 7, x: 58, y: 70, ancho: 2.2 },
  { n: 8, x: 18, y: 66, ancho: 2.4 },
]

// Alto del collage en % del ancho (reserva el espacio antes de que carguen las imágenes)
export const COLLAGE_ALTO = 130

// Tamaño real en px de cada recorte (ancho, alto): se completa al pegar los assets (ver assets/README.md).
// Cada "-sombra.webp" mide el recorte más un margen igual por cada lado (MARGEN_SOMBRA).
export const DIMENSIONES = {
  nubeRosa: null,
  nubeCrema: null,
  nubeChica: null,
  globo: null,
  calesita: null,
  caballito: null,
  estrellaFugaz: null,
  perlas: null,
  corazon: null,
  regalo: null,
  torta: null,
  chanchito: null,
}
export const MARGEN_SOMBRA = { default: 40 }

// ---- SECCIONES POR PLAN (reinterpretadas para infantil; mismas claves que src/planes/planes.js) ----
//
// ESTÁNDAR
//   bienvenida   "¡Emma cumple 1!" con el número de la edad enorme (Cormorant) y, debajo, el texto de los papás
//                (evento.fraseBienvenida) con "Con mucho cariño, {anfitriones}". Corazón como separador.
//   lugar        "Dónde y cuándo": fecha, horario de inicio y de fin (evento.recepcion.hora y evento.finFiesta), lugar,
//                dirección y localidad, y el botón "Ver ubicación" (Google Maps). Un solo lugar (ceremonia = recepcion).
//   dresscode    "¿Cómo venir?": texto (evento.dressCode.texto, ej. "Vení cómodo para jugar") y la paleta de la fiesta
//                (rosa, crema y dorado). Sin íconos.
//   regalos      alias/CBU con "Copiar" y los talles de ropa y calzado (evento.talles). Recorte: regalo.
//   confirmacion "¿Venís a jugar?" con dos botones de WhatsApp: "¡Voy!" y "No podemos ir". Pie "Invitación hecha por OESTACK".
//
// PREMIUM (suma cuentaRegresiva, programa, historia; calendario, íconos en "¿Cómo venir?", playlist, música y animaciones)
//   cuentaRegresiva "Faltan… para la fiesta" con DÍAS HORAS MINUTOS SEGUNDOS.
//   programa        "Así va a ser la fiesta": Recepción, Juegos y animación, Show de títeres, Merienda, Torta y velitas,
//                   Piñata y sorpresitas (evento.programa). Recorte: torta.
//   historia        "Todo sobre mí": foto-cumpleanera y los datos de evento.todoSobreMi (peso al nacer, primera palabra,
//                   comida y juguete favorito).
//   Funciones: calendario, íconos de vestimenta en "¿Cómo venir?", playlist, música (la "cajita musical", solo con
//   assets/musica.*) y animaciones.
//
// PRO (suma hospedaje, mesa, album; pases, formulario y regalo en dinero dentro de las secciones existentes)
//   invitado        "¡Hola, {nombre}!" y los pases reservados (con ?i=CODIGO).
//   formulario      formulario infantil de confirmación: adulto responsable, cantidad de chicos y de adultos (hasta el cupo
//                   de pases), edades de los chicos, alergias o restricciones, y mensaje para la cumpleañera.
//                   (src/comun/useFormularioRsvp.js hoy no soporta estos campos: ver el reporte de la tarea.)
//   regaloDinero    "alcancía" con el chanchito: montos y monto libre, simulado en la demo.
//   hospedaje       reinterpretado como "Para los papás": estacionamiento, cambiador y rincón de descanso (evento.hospedaje).
//   mesa, album     igual que en los otros temas.
//   Íconos animados.

export const ORDEN = {
  estandar: ['bienvenida', 'lugar', 'dresscode', 'regalos', 'confirmacion'],
  premium: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'regalos', 'confirmacion'],
  pro: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'hospedaje', 'mesa', 'regalos', 'album', 'confirmacion'],
}

// ---- PORTADAS ----
//   Estándar: portada simple con el collage de nubes, globo y calesita; nombre en Ephesis, "Te invitamos a festejar" y
//     "Tocá para abrir". Se funde al tocar, Enter, Espacio o deslizar (600 ms).
//   Premium "Llega el globo": el globo baja desde arriba con un balanceo suave, las nubes se acomodan y aparece la tapa.
//   Pro "Tu calesita": la calesita gira con el caballito y un cartelito colgado dice "Para {nombre}" ("Para vos" sin código);
//     al tocar el cartelito cae y sigue la apertura de Premium.
// Tiempos de las portadas, en milisegundos desde el toque (valores de partida)
export const APERTURA_SIMPLE = { fundido: 600 } // Estándar (y Premium/Pro con prefers-reduced-motion)
export const APERTURA_PREMIUM = { total: 3600 } // "Llega el globo"
export const APERTURA_PRO = { total: 4200, previa: 600 } // "Tu calesita": el cartelito cae (previa) y sigue la de Premium
