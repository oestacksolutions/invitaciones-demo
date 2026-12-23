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
// Para este tema es la "cajita musical".
const audios = import.meta.glob('./assets/musica.{mp3,m4a,ogg,wav}', { eager: true, query: '?url', import: 'default' })
const musica = Object.values(audios)[0] ?? null

// Recortes con transparencia (cada uno tiene su "-sombra"), fotos y texturas. Las perlas son 8 sueltas (perla-1 a perla-8) y un racimo (perlas).
const RECORTES = ['nubeRosa', 'nubeCrema', 'nubeChica', 'globo', 'calesita', 'caballito', 'estrellaFugaz', 'perlas', 'corazon', 'regalo', 'torta', 'chanchito']
const PERLAS = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `perla${n}`)
const IMAGENES = [...RECORTES, ...PERLAS, ...RECORTES.map((n) => `${n}Sombra`), ...PERLAS.map((n) => `${n}Sombra`), 'fotoCumpleanera', 'papelRosado']
// nubeRosa -> nube-rosa, perla3Sombra -> perla-3-sombra
const ARCHIVO = (n) => n.replace(/[A-Z]|\d+/g, (m) => `-${m.toLowerCase()}`)

// Datos del evento demo que este tema ajusta (merge sobre el de la categoría infantil; ver src/eventos/README.md).
// Todo es editable: es el cumpleaños de Emma, que cumple 1 año.
const LUGAR = {
  hora: '15:00',
  lugar: 'Salón Nubecitas',
  direccion: 'Av. Rivadavia 4520',
  localidad: 'Caballito, CABA',
  mapsUrl: 'https://maps.google.com/?q=Sal%C3%B3n+Nubecitas+Av.+Rivadavia+4520+Caballito',
}

const eventoDemo = {
  nombres: ['Emma'],
  iniciales: ['E'],
  edad: 1,
  fecha: '2027-05-15', // sábado
  huso: '-03:00',
  finFiesta: '18:00', // hora de fin (se muestra con la de inicio en Lugar)
  // Un solo lugar: la ceremonia repite a la recepción
  ceremonia: { ...LUGAR },
  recepcion: { ...LUGAR },
  fraseBienvenida: 'Emma cumple su primer añito y queremos festejarlo con todo el cariño de quienes más la quieren. ¡Vengan a jugar, a reír y a soplar su primera velita!',
  fraseBienvenidaGrupal: 'Emma cumple su primer añito y queremos festejarlo con todo el cariño de quienes más la quieren. ¡Los esperamos a todos!',
  anfitriones: ['Sofía y Martín'], // los papás
  dressCode: {
    texto: 'Vení cómodo para jugar',
    descripcion: 'Habrá juegos, música y mucho lugar para correr.',
    nota: 'Si querés sumarte a la paleta de la fiesta: rosa, crema y dorado.',
    vestimenta: [
      { nombre: 'Ellas', detalle: 'ropa cómoda', icono: 'vestido' },
      { nombre: 'Ellos', detalle: 'ropa cómoda', icono: 'traje' },
    ],
    colores: [
      { variable: '--t-rosa', nombre: 'Rosa' },
      { variable: '--t-crema', nombre: 'Crema' },
      { variable: '--t-dorado', nombre: 'Dorado' },
    ],
  },
  fraseRegalos: 'Tu presencia es el mejor regalo. Si querés tener un detalle con Emma, acá van sus talles.',
  alias: 'emma.cumple1',
  titularAlias: 'Sofía Márquez',
  // Talles de Emma, para regalar ropa y calzado
  talles: { ropa: '12 meses', calzado: '20' },
  programa: [
    { hora: '15:00', texto: 'Recepción' },
    { hora: '15:30', texto: 'Juegos y animación' },
    { hora: '16:15', texto: 'Show de títeres' },
    { hora: '16:45', texto: 'Merienda' },
    { hora: '17:15', texto: 'Torta y velitas' },
    { hora: '17:40', texto: 'Piñata y sorpresitas' },
  ],
  // "Todo sobre mí" (Historia en Premium): foto-cumpleanera y estos datos
  todoSobreMi: [
    { etiqueta: 'Peso al nacer', valor: '3,2 kg' },
    { etiqueta: 'Mi primera palabra', valor: '"Mamá"' },
    { etiqueta: 'Mi comida favorita', valor: 'Banana con yogur' },
    { etiqueta: 'Mi juguete favorito', valor: 'Mi conejito de tela' },
  ],
  galeria: [
    { src: 'salon', alt: 'Emma recién nacida', texto: 'Recién llegada' },
    { src: 'hortensias', alt: 'Emma en la plaza', texto: 'Su lugar favorito' },
    { src: 'pared', alt: 'Emma con su conejito', texto: 'Su conejito de tela' },
  ],
  playlist: 'https://open.spotify.com/playlist/demo-emma-1',
  fechaLimiteConfirmacion: '2027-05-08',
  // "Para los papás" (Hospedaje en Pro)
  hospedaje: [
    { nombre: 'Estacionamiento', detalle: 'Cochera en el salón', distancia: 'En el salón', texto: 'Cochera gratuita para invitados, a metros de la entrada.', mapsUrl: LUGAR.mapsUrl },
    { nombre: 'Cambiador', detalle: 'Baño con cambiador', distancia: 'Planta baja', texto: 'Con pañales y toallitas, por si hacen falta.', mapsUrl: LUGAR.mapsUrl },
    { nombre: 'Rincón de descanso', detalle: 'Sillones y silla de lactancia', distancia: 'Entrada', texto: 'Un lugar tranquilo para que los más chiquitos descansen.', mapsUrl: LUGAR.mapsUrl },
  ],
}

const tema = {
  id: 'nubes-calesita',
  nombre: 'Nubes y calesita',
  categoria: 'infantil',
  coloresMuestra: ['--t-papel', '--t-rosa', '--t-crema', '--t-dorado'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Ephesis&family=Cormorant+Garamond:wght@400;500;600&display=swap',
  ],
  eventoDemo,
  Portada: lazy(() => import('./Portada.jsx')),
  Extras,
  // Panel de los anfitriones (src/panel/README.md): adorno chico en el encabezado
  panel: { adorno: buscar('globo'), adornoPos: 'encabezado' },
  secciones: {
    bienvenida: lazy(() => import('./secciones/Pendiente.jsx')),
    lugar: lazy(() => import('./secciones/Pendiente.jsx')),
    dresscode: lazy(() => import('./secciones/Pendiente.jsx')),
    regalos: lazy(() => import('./secciones/Pendiente.jsx')),
    confirmacion: lazy(() => import('./secciones/Pendiente.jsx')),
    cuentaRegresiva: lazy(() => import('./secciones/Pendiente.jsx')),
    programa: lazy(() => import('./secciones/Pendiente.jsx')),
    historia: lazy(() => import('./secciones/Pendiente.jsx')),
    hospedaje: lazy(() => import('./secciones/Pendiente.jsx')),
    mesa: lazy(() => import('./secciones/Pendiente.jsx')),
    album: lazy(() => import('./secciones/Pendiente.jsx')),
  },
  assets: {
    ...Object.fromEntries(IMAGENES.map((n) => [n, buscar(ARCHIVO(n))])),
    miniatura: buscar('nube-rosa'),
    musica,
  },
  paletaDressCode: [
    { variable: '--t-rosa', nombre: 'Rosa' },
    { variable: '--t-crema', nombre: 'Crema' },
    { variable: '--t-dorado', nombre: 'Dorado' },
  ],
  textos: {
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    tocar: 'Tocá para abrir',
    // portada y tapa
    invitacion: 'Te invitamos a festejar',
    cumple: '¡{nombre} cumple {edad}!',
    // bienvenida
    bienvenida: '¡{nombre} cumple {edad}!',
    anos: 'año',
    anosPlural: 'años',
    deParteDe: 'Con mucho cariño, {anfitriones}',
    // lugar
    lugar: 'Dónde y cuándo',
    desde: 'Desde las {hora} hs',
    hasta: 'hasta las {hora} hs',
    verUbicacion: 'Ver ubicación',
    comoLlegar: 'Cómo llegar ›',
    // dress code
    vestimenta: '¿Cómo venir?',
    paleta: 'Paleta de la fiesta',
    // regalos
    regalos: 'Regalos',
    copiar: 'Copiar',
    talles: 'Sus talles',
    tallesRopa: 'Ropa',
    tallesCalzado: 'Calzado',
    // confirmación
    confirmacion: '¿Venís a jugar?',
    antesDel: 'antes del {fecha}',
    confirmar: '¡Voy!',
    noPodemos: 'No podemos ir',
    pie: 'Invitación hecha por OESTACK',
    // Premium
    cuentaFrase: 'Faltan…',
    cuentaTitulo: 'para la fiesta',
    cuentaLlego: '¡Llegó el día!',
    programa: 'Así va a ser la fiesta',
    historia: 'Todo sobre mí',
    playlist: 'Nuestra playlist',
    playlistTexto: 'Sumá una canción para bailar en la fiesta.',
    sumarCancion: 'Sumar canción',
    agendar: 'Agregar al calendario',
    // Pro
    para: 'Para',
    paraVos: 'vos',
    hola: '¡Hola, {nombre}!',
    pasesReservados: 'Tenemos reservados',
    pasesLugar: 'lugar para vos',
    pasesLugares: 'lugares para vos',
    pasesPorDefecto: 2,
    reserva: 'Reservamos {lugares} para vos.',
    reservaGrupal: 'Reservamos {lugares} para ustedes.',
    formularioTexto: 'Contanos quiénes vienen así dejamos todo listo.',
    rsvpSi: '¡Voy!',
    rsvpNo: 'No podemos ir',
    rsvpGracias: '¡Gracias! Tu respuesta les llegó a los papás de Emma.',
    // Formulario infantil: responsable, cantidad de chicos y adultos, edades, alergias, mensaje
    responsable: 'Adulto responsable',
    cantidadChicos: 'Cantidad de chicos',
    cantidadAdultos: 'Cantidad de adultos',
    edadesChicos: 'Edades de los chicos',
    alergias: 'Alergias o restricciones alimentarias',
    mensajeCumpleanera: 'Mensaje para la cumpleañera',
    // regalo en dinero como alcancía
    alcancia: 'La alcancía de {nombre}',
    regaloDinero: 'Si querés colaborar con la alcancía de Emma, elegí un monto o escribí el tuyo.',
    // "Para los papás" (hospedaje)
    hospedaje: 'Para los papás',
    hospedajeTexto: 'Cosas que van a ayudar a que pasen un buen momento con los más chiquitos.',
    verMapa: 'Ver mapa',
    mesa: 'Tu mesa',
    mesaTexto: 'Escribí tu nombre y te contamos dónde te sentás.',
    album: 'Compartí tus fotos',
    albumTexto: 'Escaneá el código y subí tus fotos de la fiesta.',
    verFotos: 'Ver fotos',
    subirFotos: 'Subir fotos',
  },
}

export default tema
