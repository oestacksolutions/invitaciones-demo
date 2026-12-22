// Estructura de "Salvia y polaroid" por plan. Es el plano de la tarjeta: cada bloque se construye en su tarea.
// Referencia: docs/referencia/salvia-polaroid-referencia.jpg (arriba a la izquierda = portada; abajo a la izquierda = tapa;
// columna derecha = secciones). Los flags de cada plan están en src/planes/planes.js.
//
// CONCEPTO: scrapbook liviano sobre blanco. Polaroids pegadas con cinta washi, un sobre blanco con lacre dorado, manchas de
// acuarela salvia, rosas blancas con eucalipto y cajitas verdes (salvia oscuro) superpuestas, con filetes finos dorados o salvia.
//
// REGLAS DE DISEÑO (las mismas de los otros temas):
//   - Nada de texto encima de los recortes con alpha (ramos, sobre, cinta): el texto va en tarjetas, cajitas y polaroids
//     hechas en CSS. Excepciones: la leyenda manuscrita de la polaroid y la tarjeta "Save the date", que son piezas propias.
//   - Los ramos y el moño (assets/mono.webp) son adornos sin texto (aria-hidden); máximo un ramo grande por sección.
//   - Colores solo con variables de tema.css. Dorado y salvia, nunca para texto.

// ---- TAPA (la sección "bienvenida" abre con este collage) ----
// Posiciones en % del ANCHO del collage (también y, para que no dependa del alto): x e y = esquina superior izquierda,
// ancho = ancho del objeto, rot = grados, z = capa. VALORES DE PARTIDA: se ajustan al armar la tapa.
export const COLLAGE = {
  acuarela: { x: -12, y: -4, ancho: 124, rot: 0, z: 0 }, // acuarela-salvia (sobre blanco, mix-blend-mode multiply) detrás del sobre
  ramoEsquina: { x: -0.5, y: -1, ancho: 34, rot: 0, z: 4 }, // ramo-esquina-sup, pegado al borde izquierdo (su lado izquierdo es recto)
  sobreAbierto: { x: 28, y: 8, ancho: 56, rot: 0, z: 2 }, // sobre blanco abierto; ya trae el lacre dorado en la punta de la solapa
  tarjetaFecha: { x: 14, y: 46, ancho: 36, rot: -2, z: 5 }, // tarjeta blanca (CSS) "Save the date" + fecha, delante del sobre
  ramillete: { x: 62, y: 61, ancho: 34, rot: 4, z: 4 }, // rosas blancas apoyadas en la esquina inferior derecha del sobre
  polaroid: { x: 42, y: 76, ancho: 52, rot: 3, z: 3 }, // polaroid-marco con foto-abrazo y la leyenda "te amo" en Caveat
  cinta: { x: 34, y: 76.5, ancho: 21, rot: -38, z: 6 }, // cinta-washi pegada cruzada en la esquina superior izquierda de la polaroid
  tarjetaNombres: { x: 5, y: 100, ancho: 45, rot: -1, z: 4 }, // salvia oscuro: invitación, nombres con "&" y la hora
}

// Alto del collage en % del ancho (reserva el espacio antes de que carguen las imágenes)
export const COLLAGE_ALTO = 172

// Proporción (alto / ancho) de lo que se hace en CSS; los recortes usan DIMENSIONES
export const ASPECTO = { tarjetaFecha: 0.72, polaroid: 1.2, tarjetaNombres: 1.5 }
// Ventana de la polaroid donde va la foto (en % del marco: izquierda, arriba, ancho, alto): hueco transparente de 528 x 528 desde (36, 36) en el marco de 600 x 720.
export const VENTANA_POLAROID = { x: 6, y: 5, ancho: 88, alto: 73.33 }

// Tamaño real en px de cada recorte (ancho, alto) y margen de su "-sombra.webp" por lado (la sombra mide el recorte + 2 márgenes:
// todas miden 80 px más, o sea 40 por lado). cintaWashi no tiene sombra. Las fotos miden 800 x 1001.
export const DIMENSIONES = {
  ramoEsquinaSup: [640, 931],
  ramoEsquinaInf: [620, 898],
  ramillete: [620, 235],
  ramoPie: [1000, 363],
  sobreCerrado: [760, 543],
  sobreAbierto: [720, 874],
  lacreDorado: [260, 258],
  mono: [560, 564], // moño de cinta de raso blanco marfil
  polaroidMarco: [600, 720],
  cintaWashi: [360, 80],
}
export const MARGEN_SOMBRA = { default: 40 }

// ---- ADORNOS DE SECCIÓN (sin texto, aria-hidden; posición y rotación en secciones/base.css) ----
//   Portada Estándar: ramo-esquina-sup y ramo-esquina-inf en dos esquinas, acuarela-salvia detrás del sobre.
//   Bienvenida: ramillete junto a la cajita salvia oscuro.
//   Lugar: moño de cinta de raso arriba de la tarjeta blanca; ramillete asomando por un costado del círculo del mapa.
//   Dress code: siluetas de traje y vestido (Premium); ramillete en la cajita de la paleta.
//   Regalos: ramillete en la esquina de la cajita.
//   Confirmación: ramo-pie debajo de la cajita.
//   Historia (Premium): polaroid con foto-beso y cinta-washi.
// Un objeto grande por sección como máximo.

// ---- POR PLAN ----
//
// ESTÁNDAR
//   Portada simple: acuarela-salvia detrás, ramo-esquina-sup y ramo-esquina-inf en dos esquinas, monograma en arco dorado fino
//     (SVG/CSS, sin imagen: las iniciales del evento dentro de un arco fino dorado),
//     "Querido invitado" (Parisienne), "Tenemos una invitación especial para vos", sobre-cerrado con el lacre-dorado y
//     "Tocá para abrir". Se funde al tocar, Enter, Espacio o deslizar (600 ms).
//   Tapa: sobre-abierto con la tarjeta "Save the date" y el lacre, ramillete, acuarela detrás; polaroid con foto-abrazo,
//     "te amo" en Caveat y cinta-washi; cajita salvia oscuro "Nos invitan a celebrar su casamiento", nombres grandes con "&" y la hora.
//   Bienvenida: frase o versículo en una cajita salvia oscuro con el ramillete en una esquina.
//   Lugar: tarjeta blanca con borde fino y el moño arriba; "Lugar" en Parisienne, nombre, dirección y ciudad; y un círculo
//     salvia oscuro con ícono de mapa y "Ver en Google Maps" (solo en la primera tarjeta; la segunda lleva un enlace "Cómo llegar ›").
//   Dress code: cajita salvia oscuro "Paleta del casamiento" con 3 círculos (oliva claro, oliva, oliva oscuro) y el texto;
//     tarjeta "Traje: formal". Sin íconos.
//   Regalos: cajita salvia oscuro con ícono de regalo, alias y CBU con "Copiar".
//   Confirmación: cajita salvia oscuro "Confirmá tu asistencia" con el ramo-pie abajo y dos botones de WhatsApp.
//   Pie: "Invitación hecha por OESTACK".
//
// PREMIUM (suma cuentaRegresiva, programa, historia; "Manual del invitado" dentro de Dress code)
//   Portada "El sobre se abre" (portadaAnimada): el sobre blanco se abre y la tapa sale de adentro.
//   Cuenta regresiva: "Cada segundo, más cerca de nuestro sí" y números grandes con DÍAS HORAS MINUTOS SEGUNDOS.
//   Manual del invitado: tarjeta crema con el lacre arriba y 4 consejos con ícono de línea fina (llegar con tiempo, el ramo,
//     los celulares, la cámara); va como bloque dentro de Dress code.
//   Historia: polaroid con foto-beso y cinta-washi.
//   Programa. Siluetas de traje y vestido en Dress code (iconosDressCode).
//   Funciones: calendario, enlaces (playlist), música y animaciones.
//
// PRO (suma hospedaje, mesa, album; pases y formulario dentro de las secciones existentes)
//   Portada "Con tu nombre" (portadaAnimada + invitadoPersonal): sobre atado con el moño (mono.webp) y "Para {nombre}" en Caveat
//     ("Con amor" sin código). Al tocar se desata y sigue la apertura de Premium.
//   Suma: pases, formulario, regalo en dinero, hospedaje, mesa, álbum e íconos animados.

export const ORDEN = {
  estandar: ['bienvenida', 'lugar', 'dresscode', 'regalos', 'confirmacion'],
  premium: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'regalos', 'confirmacion'],
  pro: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'hospedaje', 'mesa', 'regalos', 'album', 'confirmacion'],
}

// Tiempos de las portadas, en milisegundos desde el toque (valores de partida)
export const APERTURA_SIMPLE = { fundido: 600 } // Estándar (y Premium/Pro con prefers-reduced-motion)
export const APERTURA_PREMIUM = { total: 3600 } // "El sobre se abre": lacre y sobre (0-1 s), tarjeta (1-1,6 s), el sobre vuelve a su lugar (1,6-2,6 s), polaroid, cinta y nombres (1,9-3,6 s)

// Dónde está el lacre horneado en cada sobre (fracción del ancho y del alto del recorte; ancho = diámetro / ancho del recorte).
// La portada Premium dibuja un lacre aparte encima del sobre cerrado, lo hace viajar hasta la punta de la solapa y lo cambia por el del sobre abierto.
export const LACRE_EN_CERRADO = { x: 0.4987, y: 0.6593, ancho: 0.208 }
export const LACRE_EN_ABIERTO = { x: 0.498, y: 0.1276, ancho: 0.284 }
export const APERTURA_PRO = { total: 4200, previa: 600 } // "Con tu nombre": el nudo se desata (previa) y sigue la de Premium
