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
// La escena (nubes, globo, calesita con su caballito, estrellas fugaces y perlas) es la misma en la portada y en la tapa
// (secciones/Escena.jsx). Cada pieza está anclada a una esquina o a un costado, con su ancho en cqw (% del ancho de la
// portada o la tapa), así no depende del alto de la pantalla. Las posiciones y los anchos están en secciones/base.css
// (.nc-obj--*); acá solo van las perlas, que se reparten en % del ancho (x) y del alto (y).
// Perlas sueltas (perla-1 a perla-8; en % del ancho): chicas, repartidas alrededor de las nubes y del globo
export const PERLAS = [
  { recorte: 'perla1', x: 46, y: 5, ancho: 3.6 },
  { recorte: 'perla2', x: 9, y: 13, ancho: 2.8 },
  { recorte: 'perla3', x: 30, y: 19, ancho: 2.6 },
  { recorte: 'perla4', x: 14, y: 34, ancho: 2.4 },
  { recorte: 'perla5', x: 88, y: 41, ancho: 3 },
  { recorte: 'perla6', x: 66, y: 50, ancho: 2.4 },
  { recorte: 'perla7', x: 34, y: 78, ancho: 2.6 },
  { recorte: 'perla8', x: 60, y: 66, ancho: 2.8 },
]

// Tamaño real en px de cada recorte (ancho, alto). Cada "-sombra.webp" mide el recorte más 40 px por lado (MARGEN_SOMBRA).
export const DIMENSIONES = {
  nubeRosa: [680, 443],
  nubeCrema: [640, 425],
  nubeChica: [520, 341],
  globo: [520, 839],
  calesita: [640, 848],
  caballito: [600, 642],
  estrellaFugaz: [560, 526],
  perlas: [600, 592],
  perla1: [160, 162],
  perla2: [120, 121],
  perla3: [120, 121],
  perla4: [120, 120],
  perla5: [120, 121],
  perla6: [120, 119],
  perla7: [120, 121],
  perla8: [120, 120],
  corazon: [380, 356],
  regalo: [560, 607],
  torta: [560, 733],
  chanchito: [600, 510],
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
// Portada simple de Estándar "El cofre bordado": perlas desparramadas detrás de la tarjeta (x, y en % de la portada, ancho en cqw);
// las que tienen "lejos" van con un desenfoque leve para dar profundidad.
export const COFRE_PERLAS = [
  { recorte: 'perla1', x: 8, y: 30, ancho: 7, lejos: false },
  { recorte: 'perla2', x: 80, y: 28, ancho: 4.4, lejos: true },
  { recorte: 'perla3', x: 18, y: 12, ancho: 3.4, lejos: true },
  { recorte: 'perla4', x: 90, y: 50, ancho: 6, lejos: false },
  { recorte: 'perla5', x: 6, y: 56, ancho: 4, lejos: true },
  { recorte: 'perla6', x: 62, y: 7, ancho: 3, lejos: true },
  { recorte: 'perla7', x: 44, y: 91, ancho: 5, lejos: false },
  { recorte: 'perla8', x: 74, y: 88, ancho: 3.4, lejos: true },
]
export const APERTURA_SIMPLE = { fundido: 600 } // Estándar (y Premium/Pro con prefers-reduced-motion)
export const APERTURA_PREMIUM = { total: 3200 } // "Llega el globo": el globo sale (0-1,3 s), el telón de nubes (0,2-2,2 s), las estrellas (0,4-1,7 s), pop de la edad y lluvia de perlas (1,4-2,8 s) y fundido a la tapa (2,6-3,2 s)
export const APERTURA_PRO = { total: 4000, previa: 800 } // "Tu calesita": el cartelito cae (previa) y sigue la de Premium
