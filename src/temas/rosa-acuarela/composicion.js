// Estructura de "Rosa acuarela" por plan. Es el plano de la tarjeta: cada bloque se construye en su tarea.
// Referencia: docs/referencia/rosa-acuarela-referencia.jpg. Los flags de cada plan están en src/planes/planes.js.
//
// CONCEPTO: una invitación con estilo de página web, en rosas suaves sobre crema rosado. Fotos en polaroids con cinta washi, flores en
// acuarela (ramos y ramitos), recuadros con manchas de acuarela, un itinerario con círculos de rosa viejo unidos por una línea punteada
// y, abajo, una barra de navegación fija con íconos. Títulos a mano en Allura, el nombre en mayúsculas y las cifras en Cormorant
// Garamond (números lining) y los textos y botones en Montserrat, en mayúsculas espaciadas. Rosa viejo para botones, círculos y barra;
// rosa pastel, durazno, salvia y lila solo como rellenos (nunca para texto); texto marrón rosado.
//
// REGLAS DE DISEÑO (las mismas de los otros temas):
//   - Nada de texto encima de los recortes con alpha (salvo el sello redondo del encabezado, que es CSS): el texto va en recuadros,
//     polaroids (pie en blanco) y bloques hechos en CSS. Los recortes son adornos sin texto (aria-hidden).
//   - Colores solo con variables de tema.css. El rosa pastel y el durazno nunca para texto.
//   - En eventos de una persona, evento.nombres tiene un solo elemento y no lleva "&".
//   - La edad en palabras sale de edad.js (edadEnPalabras: 1 -> "UNO" … 10 -> "DIEZ"); el sello, de textoSello().

// ---- ENCABEZADO (la tapa; la portada la arma con las mismas piezas) ----
// De arriba hacia abajo: "Celebremos" en Allura (textos.uneteA), "MARTINA CUMPLE UNO" en Cormorant mayúsculas, las dos polaroids
// superpuestas y rotadas con su cinta washi, el sello redondo a la derecha con el mono debajo, el ramo de esquina abajo a la
// izquierda, corazoncitos y estrellitas sueltos; después "Te invitamos a celebrar" / "El primer cumple de Martina" en Allura y la
// fila de datos. Caja de ancho completo; x, y en % del ancho de la caja (esquina superior izquierda; z = capa), ancho en % del ancho.
export const ALTO_ENCABEZADO = 116 // alto de la caja de las polaroids, en % de su ancho
export const POLAROID = { proporcion: 1.2, hueco: { x: 36, y: 36, lado: 528 }, marco: [600, 720] } // polaroid-marco.webp: hueco de la foto
export const ENCABEZADO = {
  polaroidA: { foto: 'foto1', x: 4, y: 2, ancho: 56, rotar: -5, z: 2 }, // arriba a la izquierda
  polaroidB: { foto: 'foto2', x: 44, y: 46, ancho: 48, rotar: 4, z: 3 }, // abajo a la derecha, superpuesta a la otra
  // La cinta washi va pegada a la esquina de cada polaroid (posición relativa a la polaroid, en % de su ancho; gira con ella)
  cintaA: { x: -8, y: -4, ancho: 38, rotar: -38 }, // esquina superior izquierda de la A
  cintaB: { x: 70, y: -4, ancho: 38, rotar: 38 }, // esquina superior derecha de la B
  sello: { x: 69, y: 0, ancho: 28, z: 4 }, // círculo rosa pastel con el texto del sello (CSS)
  mono: { x: 74, y: 24, ancho: 17, z: 4 }, // el moño, debajo del sello
  ramoEsquina2: { x: -7, y: 80, ancho: 36, z: 4 }, // asoma abajo a la izquierda de la foto grande
}
// Corazoncitos y estrellitas sueltos: son chicos, dibujados con CSS/SVG (sin imagen), en rosa viejo, salvia y dorado suave. x, y en % de la caja.
export const SUELTOS = [
  { tipo: 'corazon', x: 77, y: 20, tam: 3.4 },
  { tipo: 'corazon', x: 36, y: 86, tam: 2.6 },
  { tipo: 'corazon', x: 12, y: 50, tam: 2.2 },
  { tipo: 'estrella', x: 3, y: 7, tam: 2.6 },
  { tipo: 'estrella', x: 93, y: 40, tam: 2.2 },
  { tipo: 'estrella', x: 90, y: 92, tam: 2.4 },
]

// Tamaño real en px de cada recorte (ancho, alto), medido de los archivos de assets/.
// Cada "-sombra.webp" mide el recorte más MARGEN_SOMBRA px por lado; cinta-washi no lleva sombra.
export const DIMENSIONES = {
  ramoEsquina: [600, 651],
  ramoEsquina2: [520, 534],
  ramito: [460, 162], // horizontal
  ramaFina: [300, 503], // vertical
  ramasPar: [520, 436],
  mono: [360, 472], // vertical
  polaroidMarco: [600, 720],
  cintaWashi: [360, 80], // sin sombra
}
// Fotos (webp sin alpha): foto-1, foto-4 y foto-5 800×1001 (4:5), foto-2 700×700 (1:1), foto-3 900×675 (4:3, horizontal). El hueco de la
// polaroid es cuadrado (528×528): las fotos se recortan al centro (object-fit: cover).
export const MARGEN_SOMBRA = { default: 40 }

// ---- FILA DE DATOS (debajo del encabezado) ----
// Tres columnas, separadas por líneas finas: la fecha con barras ("20 | JUNIO | 2027") y "SÁBADO" debajo, la hora con un ícono de reloj
// ("05:00 PM" -> "17:00") y el lugar con un ícono de pin (salón y ciudad).
export const FILA_DATOS = [
  { clave: 'fecha', etiqueta: 'Fecha' }, // evento.fecha: día | MES | año, y el día de la semana debajo
  { clave: 'hora', etiqueta: 'Hora', icono: 'reloj' }, // evento.recepcion.hora
  { clave: 'lugar', etiqueta: 'Lugar', icono: 'pin' }, // evento.recepcion.lugar y localidad
]

// ---- BARRA DE NAVEGACIÓN FIJA (abajo, como en la referencia) ----
// Cinco ítems con ícono y rótulo; cada uno lleva al ancla de su sección. Un ítem se oculta si su sección no existe en el plan
// (por ejemplo "Fotos" en Estándar, que no tiene galería). "Contacto" lleva al cierre (la confirmación y el pie), que está en todos los planes.
export const BARRA_NAV = [
  { id: 'inicio', texto: 'navInicio', icono: 'casa', ancla: 'ra-inicio', seccion: 'bienvenida' },
  { id: 'fiesta', texto: 'navFiesta', icono: 'calendario', ancla: 'ra-lugar', seccion: 'lugar' },
  { id: 'fotos', texto: 'navFotos', icono: 'foto', ancla: 'ra-galeria', seccion: 'historia' },
  { id: 'confirmar', texto: 'navConfirmar', icono: 'sobre', ancla: 'ra-confirmacion', seccion: 'confirmacion' },
  { id: 'contacto', texto: 'navContacto', icono: 'telefono', ancla: 'ra-contacto', seccion: 'confirmacion' },
]
// Los ítems de la barra de un plan ('estandar' | 'premium' | 'pro'), según las secciones que tiene
export const itemsBarra = (plan) => BARRA_NAV.filter((i) => (ORDEN[plan] ?? ORDEN.estandar).includes(i.seccion))

// ---- SECCIONES POR PLAN (mismas claves que src/planes/planes.js y que osito-aviador; historia = "Galería de fotos", programa = "Itinerario") ----
//
// ESTÁNDAR
//   bienvenida   Encabezado (polaroids con washi, sello, ramo), "Te invitamos a celebrar / El primer cumple de Martina", fila de datos y
//                el recuadro con mancha de acuarela "Una pequeña princesa" (evento.princesa, editable).
//   lugar        "¿Dónde es la fiesta?": fecha, horario de inicio y de fin, lugar, dirección y "Ver en el mapa". Hora de retiro si existe.
//   dresscode    "Dress code": "Vení con tu color favorito" y la paleta de la fiesta (rosa, durazno, salvia y lila).
//   regalos      "Si querés hacerle un regalo": alias/CBU con "Copiar" y los talles (evento.talles).
//   confirmacion "Una nota" (evento.nota, editable), "Confirmá tu asistencia" con dos botones de WhatsApp y el pie "Invitación hecha por OESTACK".
//
// PREMIUM (suma cuentaRegresiva, programa, historia; calendario, íconos en el dress code, enlaces, música y animaciones)
//   cuentaRegresiva "Cuenta regresiva": DÍAS HS MIN SEG en un recuadro rosa pastel con ramitas.
//   programa        "Itinerario": hasta 6 ítems (evento.programa: hora, título y descripción) en círculos de rosa viejo con ícono blanco,
//                   unidos por una línea punteada que serpentea de lado a lado.
//   historia        "Galería de fotos": evento.galeria en polaroids con washi y "Ver galería".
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

// ---- PORTADA PREMIUM: piezas propias del estado inicial (el resto es el encabezado de Estándar) ----
// Ramos de las esquinas (se corren hacia afuera y se desvanecen al abrir): ancho en % del ancho de la portada.
export const PORTADA_RAMOS = [
  { recorte: 'ramoEsquina', lado: 'a', ancho: 46 }, // arriba a la izquierda (espejado en vertical)
  { recorte: 'ramoEsquina2', lado: 'b', ancho: 42 }, // abajo a la derecha (girado 180°)
]
// Corazoncitos y estrellitas que titilan en el papel vacío; x, y en % de la portada, tam en px, ritmo en ms
export const PORTADA_BRILLOS = [
  { tipo: 'corazon', x: 14, y: 30, tam: 12, retraso: 0 },
  { tipo: 'estrella', x: 80, y: 24, tam: 16, retraso: 600 },
  { tipo: 'estrella', x: 28, y: 52, tam: 14, retraso: 1200 },
  { tipo: 'corazon', x: 76, y: 54, tam: 14, retraso: 300 },
  { tipo: 'estrella', x: 50, y: 30, tam: 10, retraso: 1700 },
  { tipo: 'corazon', x: 86, y: 62, tam: 12, retraso: 900 },
  { tipo: 'estrella', x: 18, y: 72, tam: 12, retraso: 1500 },
  { tipo: 'corazon', x: 58, y: 66, tam: 10, retraso: 2100 },
]

// ---- PORTADAS ----
//   Estándar: portada simple con el encabezado (polaroids, sello, ramo) y "Tocá para abrir". Se funde al tocar, Enter, Espacio o
//     deslizar (600 ms).
//   Premium "Se pegan las fotos": arranca el papel crema con la mancha rosa y el ramo; al tocar, las dos polaroids caen desde arriba
//     con un rebote de papel, la cinta washi se pega con un pequeño golpe, el sello hace pop y el moño se ata, el ramo crece, el
//     nombre se escribe y la portada se funde en la tapa.
//   Pro "Un sobre con tu nombre": un sobre crema con una etiqueta "Para {nombre}" ("¡Para vos!" sin código) y un sello de rosa viejo;
//     al tocar, la solapa se abre, las polaroids salen del sobre y se acomodan, y sigue la secuencia de Premium.
// Tiempos en milisegundos desde el toque (valores de partida)
// Portada simple de Estándar "La tarjetita": corazoncitos y estrellitas quietos sueltos en el papel (x, y en % de la portada, tam en px)
export const TARJETA_BRILLOS = [
  { tipo: 'estrella', x: 70, y: 9, tam: 15 },
  { tipo: 'corazon', x: 86, y: 18, tam: 13 },
  { tipo: 'estrella', x: 12, y: 74, tam: 14 },
  { tipo: 'corazon', x: 24, y: 86, tam: 12 },
  { tipo: 'estrella', x: 90, y: 64, tam: 11 },
  { tipo: 'corazon', x: 8, y: 36, tam: 11 },
]
export const APERTURA_SIMPLE = { fundido: 600 } // Estándar (y Premium/Pro con prefers-reduced-motion)
export const APERTURA_PREMIUM = { total: 3600, salida: 300 } // salida: el fundido final hacia la tapa, dentro del total // "Se pegan las fotos"
export const APERTURA_PRO = { total: 4200, previa: 600, salida: 300 } // "Un sobre con tu nombre": se abre la solapa y sale la polaroid (previa, ~0,6 s) y sigue la de Premium corrida esa previa
