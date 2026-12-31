import { lazy } from 'react'
import Extras from './Extras.jsx'
import './tema.css'
import './secciones/base.css'
import './secciones/premium.css'
import './secciones/pro.css'

// Imágenes del tema (en assets/, ver assets/README.md). Si un archivo no existe queda en null y no se muestra.
const archivos = import.meta.glob('./assets/*.{jpg,jpeg,webp,png}', { eager: true, query: '?url', import: 'default' })
const buscar = (nombre) => {
  const re = new RegExp(`/${nombre}\\.(jpe?g|webp|png)$`)
  const hallado = Object.entries(archivos).find(([ruta]) => re.test(ruta))
  return hallado ? hallado[1] : null
}

// Música de fondo opcional (Premium y Pro): assets/musica.mp3 (o .m4a/.ogg/.wav). Si no existe, no hay botón.
const audios = import.meta.glob('./assets/musica.{mp3,m4a,ogg,wav}', { eager: true, query: '?url', import: 'default' })
const musica = Object.values(audios)[0] ?? null

// Recortes con alpha (cada uno con su "-sombra"): el sobre abierto, el sobre cerrado, la cinta y la flor de papel. La torta es una
// ilustración sobre blanco (sin alpha) y el fondo-lino, un mosaico repetible.
const RECORTES = ['sobre', 'sobreCerrado', 'cinta', 'flor']
const IMAGENES = [...RECORTES, ...RECORTES.map((n) => `${n}Sombra`), 'foto1', 'foto2', 'foto3', 'foto4', 'foto5', 'torta', 'fondoLino']
// sobreCerrado -> sobre-cerrado, foto1 -> foto-1, sobreCerradoSombra -> sobre-cerrado-sombra, fondoLino -> fondo-lino
const ARCHIVO = (n) => n.replace(/[A-Z]|\d+/g, (m) => `-${m.toLowerCase()}`)

// Datos del evento demo que este tema ajusta (merge sobre el de la categoría infantil; ver src/eventos/README.md).
// Todo es editable: es el primer cumpleaños de Isabella, que cumple 1 año.
const LUGAR = {
  hora: '15:00',
  lugar: 'Salón Las Camelias',
  direccion: 'Av. Santa Fe 3280',
  localidad: 'Palermo, CABA',
  mapsUrl: 'https://maps.google.com/?q=Sal%C3%B3n+Las+Camelias+Av.+Santa+Fe+3280+Palermo',
}

const eventoDemo = {
  nombres: ['Isabella'],
  iniciales: ['I'],
  edad: 1, // "UNO": sus letras (u-n-o) van sobre las fotos de la tarjeta (edad.js)
  fecha: '2027-05-15', // sábado (el 18 de mayo de 2027 cae martes)
  huso: '-03:00',
  finFiesta: '18:00', // hora de fin (se muestra con la de inicio: "de 15 a 18 h")
  horaRetiro: '18:00', // se muestra como "Hora de retiro"; sacarlo para ocultarlo
  // Un solo lugar: la ceremonia repite a la recepción
  ceremonia: { ...LUGAR },
  recepcion: { ...LUGAR },
  // Textos editables de la invitación. bienvenida: título y texto (sin ellos, los de tema.textos); la firma sale de evento.anfitriones
  bienvenida: {
    titulo: '¡Mi primer añito!',
    texto: 'Queremos festejarlo con las personas que más queremos.',
  },
  nota: {
    titulo: 'Una nota',
    texto: 'Tu presencia va a hacer este día todavía más especial. ¡No vemos la hora de festejar con vos!',
  },
  fraseBienvenida: 'Un año lleno de risas, mimos y primeras veces. ¡Nos encantaría que nos acompañes a festejarlo!',
  fraseBienvenidaGrupal: 'Un año lleno de risas, mimos y primeras veces. ¡Nos encantaría que nos acompañen a festejarlo!',
  anfitriones: ['Caro'], // quien recibe las confirmaciones: "Confirmale a Caro" (textos.confirmaleA)
  dressCode: {
    texto: 'Vení con tu color favorito',
    descripcion: 'Vení con tu color favorito. Si querés, sumate a la paleta de la fiesta: rosa, crema y bordó.',
    nota: '',
    vestimenta: [
      { nombre: 'Ellas', detalle: 'tu color favorito', icono: 'vestido' },
      { nombre: 'Ellos', detalle: 'tu color favorito', icono: 'traje' },
    ],
    colores: [
      { variable: '--t-rosa', nombre: 'Rosa' },
      { variable: '--t-crema', nombre: 'Crema' },
      { variable: '--t-bordo', nombre: 'Bordó' },
    ],
  },
  fraseRegalos: 'Tu presencia es mi mejor regalo. Si querés tener un detalle conmigo, podés colaborar con el alias o mirar mis talles.',
  alias: 'isabella.cumple1',
  titularAlias: 'Carolina Méndez',
  // Talles de Isabella, para regalar ropa y calzado
  talles: { ropa: '12 meses', calzado: '20' },
  // Itinerario (Premium y Pro): hora, título y descripción corta; de 4 a 6 ítems
  programa: [
    { hora: '15:00', texto: 'Llegada de invitados', descripcion: 'Bienvenida y merienda' },
    { hora: '16:00', texto: 'Juegos', descripcion: 'Diversión para todos' },
    { hora: '17:00', texto: 'Torta', descripcion: '¡A cantar y soplar la velita!' },
    { hora: '17:30', texto: 'Sorpresitas', descripcion: 'Un recuerdo para cada invitado' },
  ],
  // "Mi año en fotos" (Premium y Pro): la clave es la imagen de assets/ (foto-3 -> foto3). Las primeras fotos son también las de las
  // letras de la tarjeta (edad.js, fotosParaLetras).
  fotosDeEjemplo: true,
  galeria: [
    { src: 'foto1', alt: 'Isabella sonriendo entre globos', texto: '' },
    { src: 'foto2', alt: 'Isabella sentada con su vestido rosa', texto: '' },
    { src: 'foto3', alt: 'Isabella frente al espejo', texto: '' },
    { src: 'foto4', alt: 'Isabella jugando', texto: '' },
    { src: 'foto5', alt: 'Isabella en brazos de mamá', texto: '' },
  ],
  fechaLimiteConfirmacion: '2027-05-05',
  // "Para los papás" (Hospedaje en Pro)
  hospedaje: [
    { nombre: 'Estacionamiento', detalle: 'Cochera en el salón', distancia: 'En el lugar', texto: 'Cochera gratuita para invitados, a metros de la entrada.', mapsUrl: LUGAR.mapsUrl },
    { nombre: 'Cambiador', detalle: 'Baño con cambiador', distancia: 'Planta baja', texto: 'Con pañales y toallitas, por si hacen falta.', mapsUrl: LUGAR.mapsUrl },
    { nombre: 'Rincón de descanso', detalle: 'Sillones y silla de lactancia', distancia: 'Entrada', texto: 'Un lugar tranquilo para que los más chiquitos descansen.', mapsUrl: LUGAR.mapsUrl },
  ],
}

const tema = {
  id: 'fotos-letras',
  nombre: 'Fotos y letras',
  categoria: 'infantil',
  coloresMuestra: ['--t-blanco', '--t-rosa-viejo', '--t-bordo', '--t-crema'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Yellowtail&family=Dancing+Script:wght@500;600&family=Lora:wght@400;500;600&display=swap',
  ],
  eventoDemo,
  // Campos extra del formulario de confirmación (src/comun/README-formulario.md): el ejemplo infantil
  formulario: {
    campos: [
      { id: 'responsable', tipo: 'texto', etiqueta: 'Adulto responsable', requerido: true, siempre: true, maxLength: 80 },
      { id: 'chicos', tipo: 'numero', etiqueta: 'Chicos', min: 0, cupo: true },
      { id: 'adultos', tipo: 'numero', etiqueta: 'Adultos', min: 0, cupo: true },
      { id: 'edades', tipo: 'lista-edades', etiqueta: 'Edades de los chicos', cantidadDe: 'chicos' },
      { id: 'alergias', tipo: 'textarea', etiqueta: 'Alergias o restricciones' },
      { id: 'mensajeCumple', tipo: 'textarea', etiqueta: 'Mensaje para Isabella' },
    ],
  },
  Portada: lazy(() => import('./Portada.jsx')),
  Extras,
  // Panel de los anfitriones (src/panel/README.md): la flor de papel, chica, en el encabezado
  panel: { adorno: buscar('flor'), adornoPos: 'encabezado' },
  // Estándar: sus cinco secciones; Premium suma cuenta regresiva, programa e historia; Pro, para los papás, mesa y álbum.
  secciones: {
    bienvenida: lazy(() => import('./secciones/Bienvenida.jsx')),
    lugar: lazy(() => import('./secciones/Lugar.jsx')),
    dresscode: lazy(() => import('./secciones/Dresscode.jsx')),
    regalos: lazy(() => import('./secciones/Regalos.jsx')),
    confirmacion: lazy(() => import('./secciones/Confirmacion.jsx')),
    // Premium (y Pro, que las hereda)
    cuentaRegresiva: lazy(() => import('./secciones/CuentaRegresiva.jsx')),
    programa: lazy(() => import('./secciones/Programa.jsx')),
    historia: lazy(() => import('./secciones/Historia.jsx')),
    // Pro
    hospedaje: lazy(() => import('./secciones/Hospedaje.jsx')),
    mesa: lazy(() => import('./secciones/Mesa.jsx')),
    album: lazy(() => import('./secciones/Album.jsx')),
  },
  assets: {
    ...Object.fromEntries(IMAGENES.map((n) => [n, buscar(ARCHIVO(n))])),
    miniatura: buscar('foto-1'),
    musica,
  },
  paletaDressCode: [
    { variable: '--t-rosa', nombre: 'Rosa' },
    { variable: '--t-crema', nombre: 'Crema' },
    { variable: '--t-bordo', nombre: 'Bordó' },
  ],
  textos: {
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    tocar: 'Tocá para abrir',
    // la tarjeta (portada y tapa)
    cumple: 'cumple', // "ISABELLA CUMPLE UNO": el nombre, esta palabra y la edad en palabras (edad.js, en mayúsculas por CSS)
    esperamos: 'Te esperamos para festejar', // arriba del bloque de la fecha
    confirmaleA: 'Confirmale a {anfitrion}', // al pie de la tarjeta: el anfitrión sale de evento.anfitriones[0]
    aLas: 'a las {hora} h', // "SÁBADO / 15 de mayo / a las 15 h"
    inicioFiesta: 'Inicio de la fiesta',
    // bienvenida
    primerAnito: '¡Mi primer añito!', // con otra edad: cumploEdad
    cumploEdad: '¡Cumplo {n}!',
    bienvenidaTexto: 'Queremos festejarlo con las personas que más queremos.',
    deParteDe: 'Con mucho cariño, {anfitriones}',
    // lugar
    lugar: '¿Dónde y cuándo?',
    fecha: 'Fecha',
    horarioEtiqueta: 'Horario',
    retiroEtiqueta: 'Retiro',
    direccion: 'Dirección',
    horario: 'de {desde} a {hasta} h',
    retiro: 'Hora de retiro: {hora} h',
    verUbicacion: 'Ver ubicación',
    comoLlegar: 'Cómo llegar ›',
    // dress code
    vestimenta: '¿Cómo venir?',
    dressCodeTexto: 'Vení con tu color favorito',
    paleta: 'Paleta de colores',
    // regalos
    regalos: 'Si querés hacerme un regalo',
    copiar: 'Copiar',
    copiado: '¡Copiado!',
    talles: 'Mis talles',
    tallesRopa: 'Ropa',
    tallesCalzado: 'Calzado',
    // confirmación
    nota: 'Una nota',
    notaTexto: 'Tu presencia va a hacer este día todavía más especial. ¡No vemos la hora de festejar con vos!',
    confirmacion: 'Confirmá tu asistencia',
    confirmaAntes: 'Confirmá antes del {fecha}',
    antesDel: 'antes del {fecha}',
    confirmar: '¡Voy!',
    noPodemos: 'No podemos ir',
    seguinos: 'Seguinos para novedades',
    pie: 'Invitación hecha por OESTACK',
    // Premium
    cuentaTitulo: '¡Falta poquito!',
    cuentaDias: 'Días',
    cuentaHoras: 'Horas',
    cuentaMinutos: 'Min',
    cuentaSegundos: 'Seg',
    cuentaLlego: '¡Llegó el día!',
    programa: 'Así va a ser la fiesta',
    historia: 'Mi año en fotos',
    historiaPalabras: ['mi', '{n}°', 'año'], // en Yellowtail blanca sobre las fotos de la grilla ("{n}" es la edad)
    verGaleria: 'Ver todas las fotos',
    cerrar: 'Cerrar',
    anterior: 'Foto anterior',
    siguiente: 'Foto siguiente',
    playlist: 'Las canciones de {nombre}',
    playlistTexto: 'Sumá los temas que no pueden faltar en la fiesta.',
    sumarCancion: 'Sumar canciones',
    musicaPausar: 'Pausar música',
    musicaPlay: 'Reproducir música',
    agendar: 'Agregar al calendario',
    agendarCorto: 'Agendar',
    // Pro
    para: 'Para',
    paraVos: 'vos',
    paraVosCompleto: 'Para vos',
    hola: '¡Hola, {nombre}!',
    pasesReservados: 'Tenemos reservados',
    pasesLugar: 'lugar reservado para vos',
    pasesLugares: 'lugares reservados para vos',
    invitacionPara: 'Invitación para {nombre}',
    pasesPorDefecto: 2,
    reserva: 'Reservamos {lugares} para vos.',
    reservaGrupal: 'Reservamos {lugares} para ustedes.',
    formularioTexto: 'Contanos quiénes vienen así dejamos todo listo.',
    rsvpSi: '¡Voy!',
    rsvpNo: 'No podemos ir',
    rsvpGracias: '¡Gracias! Tu respuesta les llegó a los papás de Isabella.',
    rsvpLegend: 'Tu respuesta',
    nombreInvitado: 'Invitado o familia',
    confirmarEnviar: 'Confirmar',
    rsvpLetra: '¡sí!', // la letra de la mini franja de foto cuando ya confirmaron
    teLoHicimosFacil: '¡Te lo hicimos fácil! Confirmá desde acá.',
    cambiarRespuesta: 'Cambiar mi respuesta',
    teEsperamos: '¡Te esperamos!',
    rsvpNoGracias: 'Lamentamos que no puedan venir. ¡Gracias por avisar!',
    // regalo en dinero como alcancía
    alcancia: 'Su alcancía',
    regaloDinero: 'Si querés colaborar con la alcancía de Isabella, elegí un monto o escribí el tuyo.',
    // "Para los papás" (hospedaje)
    hospedaje: 'Para los papás',
    hospedajeTexto: 'Cosas que van a ayudar a que pasen un buen momento con los más chiquitos.',
    verMapa: 'Ver mapa',
    mesa: 'Tu mesa',
    mesaRotulo: 'mesa',
    mesaTexto: 'Escribí tu nombre y te contamos dónde te sentás.',
    album: 'Las fotos del cumple',
    albumTexto: 'Escaneá el código y subí tus fotos de la fiesta.',
    verFotos: 'Ver fotos',
    subirFotos: 'Subir fotos',
    // barra de navegación fija (composicion.js, BARRA_NAV)
    navInicio: 'Inicio',
    navFiesta: 'Fiesta',
    navFotos: 'Fotos',
    navConfirmar: 'Confirmar',
    navContacto: 'Contacto',
    navEtiqueta: 'Ir a las secciones de la invitación',
  },
}

export default tema
