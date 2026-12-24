// Estructura de "Unicornio y arcoíris" por plan. Es el plano de la tarjeta: cada bloque se construye en su tarea.
// Referencia: docs/referencia/unicornio-arcoiris-referencia.jpg. Los flags de cada plan están en src/planes/planes.js.
//
// CONCEPTO: papel recortado en capas (como un libro desplegable): un arcoíris pastel detrás, un unicornio a la izquierda que
// abraza el número de la edad, nubes abajo, un manojo de globos arriba a la derecha, flores a los costados y estrellas y
// corazones sueltos. Cada pieza lleva su sombra de papel y el número de la edad (NumeroPapel.jsx) es el protagonista: Fredoka
// enorme, rosa pastel con borde dorado, la corona apoyada arriba y la cinta con "añito" cruzándolo. Rosa, celeste, lila, amarillo
// y menta sobre crema rosado, con dorado en bordes y filetes. Títulos en Prata (mayúsculas espaciadas), frases en Dancing Script
// y textos en Quicksand.
//
// REGLAS DE DISEÑO (las mismas de los otros temas):
//   - Nada de texto encima de los recortes con alpha (salvo "añito" sobre la cinta, que va en el componente NumeroPapel): el texto
//     va en tarjetas y bloques hechos en CSS. Los recortes son adornos sin texto (aria-hidden); máximo un objeto grande por sección.
//   - Colores solo con variables de tema.css. Rosa, dorado y los pasteles, nunca para texto (el texto es --t-texto-frambuesa).
//   - En eventos de una persona, evento.nombres tiene un solo elemento y no lleva "&".

// Cuántas estrellas y cuántos corazones sueltos hay en assets/ (estrella-1 a estrella-12, de la más grande a la más chica, y
// corazon-1 a corazon-6).
export const CANTIDAD = { estrella: 12, corazon: 6 }

// ---- TAPA / PORTADA ----
// La escena (secciones/Escena.jsx) es la misma en la portada y en la tapa. Es una caja de ancho completo y proporción ALTO_ESCENA
// (alto = 80 % del ancho). Cada pieza se ancla con x e y en % del ancho y del alto de la escena y su ancho en % del ancho de la escena
// (x e y = esquina superior izquierda; z = capa, de atrás hacia adelante). El alto de cada pieza sale de DIMENSIONES. El número de
// la edad (NumeroPapel) no es un recorte: su "ancho" es el de --ua-numero-ancho.
export const ALTO_ESCENA = 80
export const TAPA = {
  arcoiris: { x: 7, y: 2, ancho: 84, z: 1 }, // detrás de todo, arqueado sobre el número
  nubeGrande: { x: -14, y: 56, ancho: 58, z: 2 }, // abajo, a la izquierda
  nubeChica: { x: 58, y: 62, ancho: 50, z: 2 }, // abajo, a la derecha
  floresIzq: { x: -2, y: 52, ancho: 22, z: 3 }, // a los costados, apoyadas en las nubes
  floresDer: { x: 80, y: 58, ancho: 22, z: 3 },
  unicornio: { x: -4, y: 14, ancho: 50, z: 4 }, // a la izquierda, abrazando el número
  globos: { x: 71, y: -2, ancho: 28, z: 4 }, // arriba a la derecha
  numero: { x: 36, y: 3, ancho: 44, z: 5 }, // NumeroPapel (no es un recorte)
}
// Estrellas y corazones sueltos (x, y en % de la escena; ancho en % del ancho de la escena): se reparten entre las piezas grandes sin taparlas.
// El nombre del recorte se arma como estrella<N> / corazon<N> (las más grandes, las de número bajo, van más cerca del centro).
export const SUELTOS = [
  { tipo: 'estrella', n: 1, x: 12, y: 8, ancho: 7.0 },
  { tipo: 'estrella', n: 2, x: 78, y: 18, ancho: 6.6 },
  { tipo: 'estrella', n: 3, x: 84, y: 36, ancho: 6.2 },
  { tipo: 'estrella', n: 4, x: 60, y: 30, ancho: 5.9 },
  { tipo: 'estrella', n: 5, x: 8, y: 27, ancho: 5.2 },
  { tipo: 'estrella', n: 6, x: 46, y: 5, ancho: 5.0 },
  { tipo: 'estrella', n: 7, x: 72, y: 50, ancho: 4.7 },
  { tipo: 'estrella', n: 8, x: 30, y: 66, ancho: 4.7 },
  { tipo: 'estrella', n: 9, x: 92, y: 70, ancho: 4.3 },
  { tipo: 'estrella', n: 10, x: 6, y: 86, ancho: 4.0 },
  { tipo: 'estrella', n: 11, x: 56, y: 92, ancho: 4.0 },
  { tipo: 'estrella', n: 12, x: 24, y: 12, ancho: 4.0 },
  { tipo: 'corazon', n: 1, x: 40, y: 6, ancho: 4 },
  { tipo: 'corazon', n: 2, x: 8, y: 33, ancho: 4 },
  { tipo: 'corazon', n: 3, x: 90, y: 62, ancho: 4 },
  { tipo: 'corazon', n: 4, x: 46, y: 74, ancho: 4 },
  { tipo: 'corazon', n: 5, x: 94, y: 84, ancho: 4 },
  { tipo: 'corazon', n: 6, x: 22, y: 20, ancho: 4 },
]

// Tamaño real en px de cada recorte (ancho, alto), medido de los archivos de assets/. Cada "-sombra.webp" mide el recorte más
// MARGEN_SOMBRA px por lado.
export const DIMENSIONES = {
  unicornio: [640, 858],
  arcoiris: [760, 532],
  nubeGrande: [640, 390],
  nubeChica: [520, 317],
  globos: [480, 723],
  globoSolo: [300, 732],
  corona: [420, 312],
  cinta: [640, 200],
  floresIzq: [560, 568],
  floresDer: [520, 482],
  torta: [560, 731],
  regalo: [520, 561],
  chanchito: [520, 498],
  estrella1: [123, 125],
  estrella2: [116, 118],
  estrella3: [108, 113],
  estrella4: [103, 107],
  estrella5: [92, 94],
  estrella6: [88, 92],
  estrella7: [82, 86],
  estrella8: [82, 84],
  estrella9: [76, 77],
  estrella10: [70, 72],
  estrella11: [70, 71],
  estrella12: [70, 73],
  corazon1: [70, 68],
  corazon2: [70, 66],
  corazon3: [70, 68],
  corazon4: [70, 67],
  corazon5: [70, 67],
  corazon6: [70, 65],
}
export const MARGEN_SOMBRA = { default: 40 }

// ---- FILA DE DATOS DE LA TAPA ----
// Debajo del nombre: fecha · hora · lugar, cada uno con su ícono de línea fina dorada y un separador vertical entre ellos.
// "valor" sale del evento (se arma en la tarea de la tapa); los íconos son SVG de trazo fino con --t-dorado.
export const FILA_DATOS = [
  { clave: 'fecha', icono: 'calendario', etiqueta: 'Fecha' }, // evento.fecha, ej. "12 de junio"
  { clave: 'hora', icono: 'reloj', etiqueta: 'Hora' }, // evento.recepcion.hora, ej. "16 h"
  { clave: 'lugar', icono: 'ubicacion', etiqueta: 'Lugar' }, // evento.recepcion.lugar
]

// ---- FRASE DE LA TAPA ----
// "¡Te invitamos al cumple de nuestra princesa!": textos.fraseTapa con {apodo}. El cliente cambia solo el apodo (evento.apodo,
// por defecto textos.apodoPorDefecto) o la frase entera (evento.fraseTapa, que tiene prioridad). Va en Dancing Script.
export const fraseDeTapa = (evento, textos) => evento.fraseTapa ?? textos.fraseTapa.replace('{apodo}', evento.apodo ?? textos.apodoPorDefecto)

// Parte la frase de la tapa para ponerla en dos estilos: lo primero en Prata (mayúsculas espaciadas) y, desde "de nuestra …", la frase
// destacada en Dancing Script. Devuelve { arriba: [palabras…], destacada }. "¡Te invitamos al cumple de nuestra princesa!" da
// arriba = ['¡Te invitamos', 'al cumple'] y destacada = "de nuestra princesa!". Si la frase no tiene ese corte (frase propia), va
// entera en Dancing Script. Las dos primeras palabras forman la primera línea y el resto la segunda.
export function partirFraseTapa(frase) {
  const corte = /\s(?=de nuestr[oa]s?\b)/i.exec(frase)
  if (!corte) return { arriba: [], destacada: frase }
  const arriba = frase.slice(0, corte.index).split(' ')
  return { arriba: [arriba.slice(0, 2).join(' '), arriba.slice(2).join(' ')].filter(Boolean), destacada: frase.slice(corte.index + 1) }
}

// ---- SECCIONES POR PLAN (reinterpretadas para infantil; mismas claves que src/planes/planes.js e iguales a nubes-calesita) ----
//
// ESTÁNDAR
//   bienvenida   Tapa (NumeroPapel, nombre, frase de la tapa y fila de datos) y el texto de los papás (evento.fraseBienvenida) con
//                "Con mucho cariño, {anfitriones}".
//   lugar        "Dónde y cuándo": fecha, horario de inicio y de fin, lugar, dirección y "Ver ubicación". Hora de retiro si existe.
//   dresscode    "¿Cómo venir?": texto y la paleta de la fiesta (rosa, celeste, lila, amarillo y menta). Sin íconos.
//   regalos      alias/CBU con "Copiar" y los talles de ropa y calzado (evento.talles). Recorte: regalo.
//   confirmacion "¿Venís a jugar?" con dos botones de WhatsApp: "¡Voy!" y "No podemos ir". Pie "Invitación hecha por OESTACK".
//
// PREMIUM (suma cuentaRegresiva, programa, historia; calendario, íconos en "¿Cómo venir?", playlist, música y animaciones)
//   cuentaRegresiva "Faltan… para la fiesta" con DÍAS HORAS MINUTOS SEGUNDOS.
//   programa        "Así va a ser la fiesta": Recepción, Juegos y animación, Show de magia, Merienda, Torta y velitas, Sorpresitas.
//   historia        "Todo sobre mí": foto-cumpleanera y los datos de evento.todoSobreMi.
//
// PRO (suma hospedaje, mesa, album; pases, formulario y regalo en dinero dentro de las secciones existentes)
//   invitado        "¡Hola, {nombre}!" y los pases reservados (con ?i=CODIGO).
//   formulario      formulario infantil (tema.formulario.campos, ver src/comun/README-formulario.md): adulto responsable, chicos y
//                   adultos con cupo repartido, edades de los chicos, alergias o restricciones y mensaje para la cumpleañera.
//   regaloDinero    "alcancía" con montos y monto libre, simulado en la demo, con el chanchito (assets/chanchito.webp).
//   hospedaje       reinterpretado como "Para los papás": estacionamiento, cambiador y rincón de descanso (evento.hospedaje).
//   mesa, album     igual que en los otros temas.
//   Íconos animados.
export const ORDEN = {
  estandar: ['bienvenida', 'lugar', 'dresscode', 'regalos', 'confirmacion'],
  premium: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'regalos', 'confirmacion'],
  pro: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'hospedaje', 'mesa', 'regalos', 'album', 'confirmacion'],
}

// ---- PORTADAS ----
//   Estándar: portada simple con la escena de la tapa (arcoíris, unicornio, nubes, globos, flores) y "Tocá para abrir".
//     Se funde al tocar, Enter, Espacio o deslizar (600 ms).
//   Premium "Se arma el arcoíris": las piezas de papel entran una a una (el arcoíris se va armando por franjas, las nubes y las
//     flores asoman, el unicornio llega y el número de la edad hace pop) y la portada se funde en la tapa.
//   Pro "Un globo para vos": un globo baja desde arriba con una etiqueta "Para {nombre}" ("Para vos" sin código); al tocar
//     la etiqueta se suelta, el globo sube y sigue la apertura de Premium.
// Tiempos en milisegundos desde el toque (valores de partida)
// Portada simple de Estándar "El teatrito de papel" (x, y en % de la portada; ancho en cqw; giro en grados; z = capa)
// Estrellas y corazones pegados, repartidos en los huecos entre el cartel, las cortinas y las nubes.
export const TEATRITO_SUELTOS = [
  { tipo: 'estrella', n: 1, x: 24, y: 13, ancho: 7.4, giro: -10 },
  { tipo: 'corazon', n: 2, x: 66, y: 11, ancho: 5.6, giro: 8 },
  { tipo: 'estrella', n: 4, x: 49, y: 8.5, ancho: 5, giro: 14 },
  { tipo: 'estrella', n: 3, x: 20, y: 58, ancho: 6.2, giro: 12 },
  { tipo: 'corazon', n: 1, x: 75, y: 54, ancho: 5.8, giro: -8 },
  { tipo: 'estrella', n: 6, x: 79, y: 64, ancho: 4.6, giro: 0 },
  { tipo: 'corazon', n: 4, x: 63, y: 85, ancho: 4.6, giro: 10 },
  { tipo: 'estrella', n: 5, x: 38, y: 87, ancho: 4.8, giro: -14 },
]
export const TEATRITO_BANDERINES = ['--t-rosa', '--t-celeste', '--t-lila', '--t-amarillo', '--t-menta'] // los 5 pasteles, en orden
export const APERTURA_SIMPLE = { fundido: 600 } // Estándar (y Premium/Pro con prefers-reduced-motion)
export const APERTURA_PREMIUM = { total: 3400 } // "Se arma el arcoíris"
export const APERTURA_PRO = { total: 4200, previa: 800 } // "Un globo para vos": la etiqueta se suelta y el globo sube (previa) y sigue la de Premium
