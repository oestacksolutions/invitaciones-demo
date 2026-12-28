// Estructura de "Fotos y letras" por plan. Es el plano de la tarjeta: cada bloque se construye en su tarea.
// Referencia: docs/referencia/fotos-letras-referencia.jpg. Los flags de cada plan están en src/planes/planes.js.
//
// CONCEPTO: una tarjeta blanca minimalista, impresa, con dos columnas. A la izquierda, tres fotos apiladas con una letra cursiva blanca
// enorme sobre cada una: juntas forman la edad en palabras (o-n-e en la referencia; aquí u-n-o). A la derecha, una torta ilustrada plana,
// el nombre en cursiva rosa, "CUMPLE UNO", "Te esperamos para festejar", el día grande con una línea vertical fina y "SÁBADO / 15 de mayo /
// a las 15 h", la dirección y "Confirmale a Caro". La referencia está fotografiada sobre lino gris con un sobre rosa, una flor de papel
// y una cinta: esa escena es la portada. Yellowtail para las letras y el nombre, Dancing Script para las frases, Lora para los textos, el
// número del día y las mayúsculas espaciadas. Rosa viejo para el nombre y los títulos grandes, texto marrón rosado, bordó como acento.
//
// REGLAS DE DISEÑO (las mismas de los otros temas):
//   - Nada de texto encima de los recortes con alpha: el texto va sobre la tarjeta blanca, hecha en CSS. Los recortes (sobre, cinta, flor)
//     son adornos sin texto (aria-hidden). La única excepción son las letras blancas sobre las fotos, con una sombra muy leve.
//   - Colores solo con variables de tema.css. El rosa viejo, solo en tamaños grandes; el coral, el crema y el color del sobre nunca para texto.
//   - En eventos de una persona, evento.nombres tiene un solo elemento y no lleva "&".
//   - La edad en palabras y sus letras salen de edad.js (edadEnPalabras: 1 -> "uno", letrasDeEdad: ["u", "n", "o"], fotosParaLetras).

// ---- LA TARJETA (la tapa; la portada la apoya sobre el lino) ----
// Proporción de la referencia: 540 × 753 px, es decir, alto = 1,394 × ancho. x, y y ancho en % del ancho (x, ancho) o del alto (y, alto) de la tarjeta.
export const TARJETA = { proporcion: 1.394, ancho: 100 }

// Columna de fotos (izquierda): ~46 % del ancho. Cada franja lleva su foto con borde blanco y un margen blanco entre franjas. Con 3 letras
// ("uno" y "dos") las franjas son las de la referencia; con más letras ("cuatro" = 6) se achican para que entren todas.
export const COLUMNA_FOTOS = { x: 4.5, ancho: 46, arriba: 2.6, abajo: 2.2, hueco: 1.8 }
export const franjasDeFotos = (n) => {
  const { arriba, abajo, hueco } = COLUMNA_FOTOS
  const alto = (100 - arriba - abajo - (n - 1) * hueco) / n // % del alto de la tarjeta
  return Array.from({ length: n }, (_, i) => ({ y: arriba + i * (alto + hueco), alto }))
}
// La letra blanca de cada foto: abajo a la derecha, sobresaliendo un poco del borde derecho de la foto hacia el blanco, con una sombra
// muy leve (--t-sombra-letra) para que se lea sobre la foto. tam = font-size como fracción del alto de la franja (en px de la tarjeta).
export const LETRA = { tam: 0.9, derecha: -3, abajo: -4, sombra: '--t-sombra-letra' } // derecha y abajo en % del ancho/alto de la foto (negativo = sobresale)

// Columna derecha: x centrada en ~75 % del ancho. y en % del alto de la tarjeta (borde superior de cada bloque); tam = font-size en % del ancho.
export const COLUMNA_DERECHA = {
  centro: 75,
  ancho: 42,
  torta: { y: 9.5, ancho: 27 }, // ilustración plana (assets/torta.webp, sobre blanco: se mezcla con multiply), ancho en % del ancho de la tarjeta
  nombre: { y: 49, tam: 11.5 }, // Yellowtail, rosa viejo
  cumple: { y: 58.6, tam: 3.2 }, // "CUMPLE UNO": Lora 500 en mayúsculas espaciadas, marrón rosado
  frase: { y: 64, tam: 3.8 }, // "Te esperamos para festejar": Dancing Script 600, rosa de texto
  fecha: { y: 68, dia: 7.2, linea: 11, texto: 3.4 }, // el día grande (Lora 500, rosa viejo), la línea vertical fina y "SÁBADO / 15 de mayo / a las 15 h"
  direccion: { y: 82.6, tam: 3.4 }, // dos líneas: la dirección y la localidad
  confirmacion: { y: 90.6, tam: 3.4 }, // "Confirmale a Caro"
}

// ---- ESCENA DE LA PORTADA (la referencia fotografiada) ----
// Sobre fondo-lino (mosaico repetible): la tarjeta apoyada y apenas girada, el sobre rosa detrás y corrido abajo a la derecha (se sale
// de la pantalla), la flor de papel arriba a la izquierda asomando del borde y la cinta abajo a la derecha, sobre el sobre.
// Caja de ancho completo con proporción de la referencia (736 × 981); x, y en % del ancho de la caja (esquina superior izquierda), ancho
// en % del ancho, rotar en grados, z = capa de atrás hacia adelante.
export const ALTO_ESCENA = 133
export const ESCENA = {
  sobre: { x: 18, y: 25, ancho: 92, rotar: -3, z: 1 }, // abierto, detrás de la tarjeta
  tarjeta: { x: 9.8, y: 14.3, ancho: 73.4, rotar: -1.5, z: 2 },
  flor: { x: -8, y: 11, ancho: 20, rotar: 0, z: 3 }, // asoma del borde izquierdo
  cinta: { x: 40, y: 99, ancho: 70, rotar: -8, z: 3 }, // abajo a la derecha, cruzando el sobre
}
// Premium y Pro, "Sale del sobre": el sobre abierto (assets/sobre.webp) en el centro, con la tarjeta ADENTRO (solo asoma su borde de
// arriba por la boca del sobre), la flor arriba a la izquierda y la cinta cruzando el sobre por delante. El sobre son dos capas de la misma
// imagen: el fondo (entero, con su sombra) y el frente, recortado con clip-path (`boca`: la silueta del bolsillo, en % del sobre), que
// tapa la parte de abajo de la tarjeta. Medidas relativas al ancho de la tarjeta de la tapa (Portada.css, --fl-ancho-tarjeta).
export const SOBRE_PREMIUM = {
  ancho: 0.917, // ancho del sobre / ancho de la tarjeta final
  proporcion: 1.25, // alto del sobre / su ancho (560 × 700)
  centroY: 47, // % del alto de la portada donde queda el centro del sobre
  tarjeta: { escala: 0.58, rotar: -4, nido: 0.26 }, // dentro del sobre: tamaño, giro y dónde asoma su borde de arriba (fracción del alto del sobre)
  boca: '0 42.5%, 33.5% 68.8%, 66.5% 68.8%, 100% 42.5%, 100% 100%, 0 100%',
}

// Tamaño real en px de cada recorte (ancho, alto), medido de los archivos de assets/.
// Cada "-sombra.webp" mide el recorte más MARGEN_SOMBRA px por lado.
export const DIMENSIONES = {
  sobre: [560, 700],
  sobreCerrado: [720, 543],
  cinta: [760, 537],
  flor: [520, 497],
  torta: [480, 621], // sin alpha: la ilustración sobre blanco
}
export const MARGEN_SOMBRA = { default: 40 }

// ---- BARRA DE NAVEGACIÓN FIJA ----
// Cinco ítems con ícono y rótulo; cada uno lleva al ancla de su sección. Un ítem se oculta si su sección no existe en el plan
// (por ejemplo "Fotos" en Estándar, que no tiene "Mi año en fotos"). "Contacto" lleva al cierre (la confirmación y el pie).
export const BARRA_NAV = [
  { id: 'inicio', texto: 'navInicio', icono: 'casa', ancla: 'fl-inicio', seccion: 'bienvenida' },
  { id: 'fiesta', texto: 'navFiesta', icono: 'calendario', ancla: 'fl-lugar', seccion: 'lugar' },
  { id: 'fotos', texto: 'navFotos', icono: 'foto', ancla: 'fl-galeria', seccion: 'historia' },
  { id: 'confirmar', texto: 'navConfirmar', icono: 'sobre', ancla: 'fl-confirmacion', seccion: 'confirmacion' },
  { id: 'contacto', texto: 'navContacto', icono: 'telefono', ancla: 'fl-contacto', seccion: 'confirmacion' },
]
// Los ítems de la barra de un plan ('estandar' | 'premium' | 'pro'), según las secciones que tiene
export const itemsBarra = (plan) => BARRA_NAV.filter((i) => (ORDEN[plan] ?? ORDEN.estandar).includes(i.seccion))

// ---- SECCIONES POR PLAN (mismas claves que src/planes/planes.js y que rosa-acuarela; historia = "Mi año en fotos", programa = "Itinerario") ----
//
// ESTÁNDAR
//   bienvenida   La tarjeta completa (fotos con sus letras, torta, nombre, "CUMPLE UNO", frase, fecha, dirección y "Confirmale a Caro") y,
//                debajo, el texto de bienvenida (evento.fraseBienvenida).
//   lugar        "¿Dónde es la fiesta?": fecha, horario de inicio y de fin, lugar, dirección y "Ver en el mapa". Hora de retiro si existe.
//   dresscode    "Dress code": "Vení con tu color favorito" y la paleta de la fiesta (rosa, crema y bordó).
//   regalos      "Si querés hacerle un regalo": alias/CBU con "Copiar" y los talles (evento.talles).
//   confirmacion "Una nota" (evento.nota, editable), "Confirmá tu asistencia" con dos botones de WhatsApp y el pie "Invitación hecha por OESTACK".
//
// PREMIUM (suma cuentaRegresiva, programa, historia; calendario, íconos en el dress code, enlaces, música y animaciones)
//   cuentaRegresiva "Cuenta regresiva": DÍAS HS MIN SEG.
//   programa        "Itinerario": hasta 6 ítems (evento.programa: hora, título y descripción).
//   historia        "Mi año en fotos": evento.galeria en tiras de fotos con borde blanco y "Ver galería".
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
//   Estándar "La mesa": la escena de la referencia, quieta: el lino, la tarjeta apoyada, el sobre rosa detrás, la flor y la cinta, y "Tocá
//     para abrir". Se funde al tocar, Enter, Espacio o deslizar (600 ms). Sin animaciones.
//   Premium "Sale del sobre": arranca con el sobre cerrado sobre el lino, con la flor y la cinta; al tocar, la solapa se abre, la tarjeta
//     sube y se acomoda, las fotos se destapan una a una, las letras (u-n-o) se escriben sobre ellas, la torta aparece y el nombre se
//     escribe; la portada se funde en la tapa.
//   Pro "Tu nombre en el sobre": el sobre cerrado lleva, en el frente, el nombre del invitado escrito a mano en Yellowtail ("Para {nombre}",
//     "Para vos" sin código); al tocar, el sobre se abre, la tarjeta sale y sigue la secuencia de Premium.
// Tiempos en milisegundos desde el toque (valores de partida)
export const APERTURA_SIMPLE = { fundido: 600 } // Estándar (y Premium/Pro con prefers-reduced-motion)
export const APERTURA_PREMIUM = { total: 3600 } // "Sale del sobre": el último movimiento termina a los ~3300 ms (ver Portada.css)
export const APERTURA_PRO = { total: 4600, previa: 800 } // "Tu nombre en el sobre": la solapa se abre y sale la tarjeta (previa) y sigue la de Premium
