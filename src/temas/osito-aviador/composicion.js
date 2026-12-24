// Estructura de "Osito aviador" por plan. Es el plano de la tarjeta: cada bloque se construye en su tarea.
// Referencia: docs/referencia/osito-aviador-referencia.jpg. Los flags de cada plan están en src/planes/planes.js.
//
// CONCEPTO: acuarela celeste y lavanda con un osito aviador (el primer cumple de un varón). La tapa es una foto con marco beige fino y
// nubes de acuarela en las esquinas, con el osito en su avioncito delante, abajo a la derecha, y estrellitas doradas sueltas. El
// nombre va en Caveat Brush, la edad ("1 añito") y los textos en Cormorant Garamond (números lining) y los logros del año en Caveat,
// como escritos a mano dentro de nubes unidas por una línea punteada con estrellas. Lavanda, blanco, beige y celeste, con azul noche
// para el texto y dorado solo en estrellas y adornos.
//
// REGLAS DE DISEÑO (las mismas de los otros temas):
//   - Nada de texto encima de los recortes con alpha (salvo el cartel "Para {nombre}" de la portada, que es CSS): el texto va en
//     tarjetas, nubes y bloques hechos en CSS. Los recortes son adornos sin texto (aria-hidden); máximo un objeto grande por sección.
//   - Colores solo con variables de tema.css. Los pasteles y el dorado nunca para texto (el texto es --t-texto-noche).
//   - En eventos de una persona, evento.nombres tiene un solo elemento y no lleva "&".

// Cuántas estrellas sueltas hay en assets/ (estrella-1 a estrella-12, de la más grande a la más chica) y cuántas nubes (nube-1 a nube-3).
export const CANTIDAD = { estrella: 12, nube: 3 }

// ---- TAPA / PORTADA ----
// La escena es la misma en la portada y en la tapa. Es una caja de ancho completo y proporción ALTO_ESCENA (alto = 108 % del ancho).
// Cada pieza se ancla con x e y en % del ancho y del alto de la escena y su ancho en % del ancho de la escena (x e y = esquina superior
// izquierda; z = capa, de atrás hacia adelante). El alto de cada pieza sale de DIMENSIONES. La foto (foto-1, con su marco beige fino)
// no es un recorte: su "ancho" es el de la foto y su alto sale de FOTO_PROPORCION.
export const ALTO_ESCENA = 108
export const FOTO_PROPORCION = 1.25 // alto / ancho de la foto (retrato 4:5)
export const TAPA = {
  foto: { x: 14, y: 4, ancho: 66, z: 1 }, // la foto con marco, en el centro-izquierda de la escena
  nube1: { x: -3, y: 0, ancho: 24, z: 3 }, // arriba a la izquierda, solapando la foto
  nube2: { x: -2, y: 80, ancho: 28, z: 3 }, // abajo a la izquierda, bajo la foto
  nube3: { x: 78, y: 54, ancho: 22, z: 3 }, // a la derecha, a media altura
  ositoAvion: { x: 44, y: 70, ancho: 58, z: 4 }, // delante, abajo a la derecha, asomando sobre el borde de la foto
}
// Estrellas sueltas (x, y en % de la escena; ancho en % del ancho de la escena): se reparten alrededor de la foto sin taparla.
// El nombre del recorte se arma como estrella<N> (las más grandes, las de número bajo, van más cerca del centro).
export const SUELTOS = [
  { tipo: 'estrella', n: 1, x: 6, y: 20, ancho: 6.0 },
  { tipo: 'estrella', n: 2, x: 86, y: 12, ancho: 5.6 },
  { tipo: 'estrella', n: 3, x: 90, y: 38, ancho: 5.2 },
  { tipo: 'estrella', n: 4, x: 4, y: 46, ancho: 4.8 },
  { tipo: 'estrella', n: 5, x: 30, y: 2, ancho: 4.6 },
  { tipo: 'estrella', n: 6, x: 84, y: 76, ancho: 4.4 },
  { tipo: 'estrella', n: 7, x: 8, y: 66, ancho: 4.0 },
  { tipo: 'estrella', n: 8, x: 62, y: 1, ancho: 3.8 },
  { tipo: 'estrella', n: 9, x: 92, y: 60, ancho: 3.6 },
  { tipo: 'estrella', n: 10, x: 20, y: 90, ancho: 3.4 },
  { tipo: 'estrella', n: 11, x: 50, y: 96, ancho: 3.2 },
  { tipo: 'estrella', n: 12, x: 70, y: 90, ancho: 3.0 },
]

// Tamaño real en px de cada recorte (ancho, alto), medido de los archivos de assets/ (valores de partida hasta pegar las imágenes:
// completarlos con los reales). Cada "-sombra.webp" mide el recorte más MARGEN_SOMBRA px por lado.
export const DIMENSIONES = {
  ositoAvion: [760, 560],
  ositoGlobo: [520, 760],
  ositoArcoiris: [520, 520],
  nube1: [480, 300],
  nube2: [420, 260],
  nube3: [380, 240],
  regalo: [520, 561],
  torta: [560, 731],
  alcancia: [520, 498],
  estrella1: [110, 110],
  estrella2: [104, 104],
  estrella3: [98, 98],
  estrella4: [92, 92],
  estrella5: [86, 86],
  estrella6: [82, 82],
  estrella7: [78, 78],
  estrella8: [74, 74],
  estrella9: [70, 70],
  estrella10: [66, 66],
  estrella11: [62, 62],
  estrella12: [58, 58],
}
export const MARGEN_SOMBRA = { default: 40 }

// ---- FILA DE DATOS DE LA TAPA ----
// Debajo del nombre: la fecha en grande ("3 de julio"), la hora ("a las 16:00 h") y el lugar, centrados.
export const FILA_DATOS = [
  { clave: 'fecha', etiqueta: 'Fecha' }, // evento.fecha
  { clave: 'hora', etiqueta: 'Hora' }, // evento.recepcion.hora
  { clave: 'lugar', etiqueta: 'Lugar' }, // evento.recepcion.lugar
]

// ---- SECCIONES POR PLAN (reinterpretadas para infantil; mismas claves que src/planes/planes.js y que unicornio-arcoiris) ----
//
// ESTÁNDAR
//   bienvenida   Tapa (foto con marco, nubes, osito aviador, nombre "Benja" en Caveat Brush y "1 añito") y el texto en primera persona
//                del cumpleañero (evento.fraseBienvenida) con "Con mucho cariño, {anfitriones}".
//   lugar        "El festejo": fecha, horario de inicio y de fin, lugar, dirección y "Ver en el mapa". Hora de retiro si existe.
//   dresscode    "¿Cómo venir?": texto y la paleta de la fiesta (celeste, beige y crema). Sin íconos.
//   regalos      "Deseos por regalos": alias/CBU con "Copiar" y los talles de ropa y calzado (evento.talles). Recorte: regalo.
//   confirmacion "Confirmá tu asistencia" con dos botones de WhatsApp. Pie "Invitación hecha por OESTACK".
//
// PREMIUM (suma cuentaRegresiva, programa, historia; calendario, íconos en "¿Cómo venir?", enlaces, música y animaciones)
//   cuentaRegresiva "Falta para la fiesta" con DÍAS HORAS MINUTOS SEGUNDOS (en Cormorant, con el osito del globo aerostático de adorno).
//   programa        "Así será la fiesta": Recepción, Animación y juegos, Show de burbujas, Merienda, Torta y velitas, Sorpresitas.
//   historia        "Mis logros del año": evento.logros en nubes unidas por una línea punteada con estrellas (Caveat), foto-logros opcional.
//   enlaces         la lista de deseos (evento.listaDeseos): botón dentro de Regalos.
//
// PRO (suma hospedaje, mesa, album; pases, formulario y regalo en dinero dentro de las secciones existentes)
//   invitado        "¡Hola, {nombre}!" y los pases reservados (con ?i=CODIGO).
//   formulario      formulario infantil (tema.formulario.campos, ver src/comun/README-formulario.md): adulto responsable, chicos y
//                   adultos con cupo repartido, edades de los chicos, alergias o restricciones y mensaje para el cumpleañero.
//   regaloDinero    "alcancía" con montos y monto libre, simulado en la demo, con la alcancía (assets/alcancia.webp).
//   hospedaje       reinterpretado como "Para los papás": estacionamiento, cambiador y rincón de descanso (evento.hospedaje).
//   mesa, album     igual que en los otros temas.
//   Íconos animados.
export const ORDEN = {
  estandar: ['bienvenida', 'lugar', 'dresscode', 'regalos', 'confirmacion'],
  premium: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'regalos', 'confirmacion'],
  pro: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'hospedaje', 'mesa', 'regalos', 'album', 'confirmacion'],
}

// ---- PORTADAS ----
//   Estándar: portada simple con la escena de la tapa (foto con marco, nubes, osito aviador, estrellas) y "Tocá para abrir".
//     Se funde al tocar, Enter, Espacio o deslizar (600 ms).
//   Premium "Despega el avión": las nubes y las estrellas titilan y el avión del osito cruza de izquierda a derecha arrastrando
//     un cartelito y dejando una estela punteada; la foto y los textos aparecen detrás y la portada se funde en la tapa.
//   Pro "Un globo con tu nombre": el osito del globo flota en el centro con un cartel "Para {nombre}" ("¡Para vos!" sin código);
//     al tocar el cartel se suelta y el globo sube, y sigue la apertura de Premium.
// Tiempos en milisegundos desde el toque (valores de partida)
export const APERTURA_SIMPLE = { fundido: 600 } // Estándar (y Premium/Pro con prefers-reduced-motion)
export const APERTURA_PREMIUM = { total: 3600 } // "Despega el avión"
export const APERTURA_PRO = { total: 4400, previa: 800 } // "Un globo con tu nombre": el cartel se suelta y el globo sube (previa) y sigue la de Premium
