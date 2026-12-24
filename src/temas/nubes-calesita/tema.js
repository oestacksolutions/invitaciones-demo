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
  horaRetiro: '18:00', // se muestra como "Hora de retiro" en Lugar; sacarlo para ocultarlo
  // Un solo lugar: la ceremonia repite a la recepción
  ceremonia: { ...LUGAR },
  recepcion: { ...LUGAR },
  fraseBienvenida: 'Estamos felices de festejar un año lleno de risas, mimos y primeras veces. ¡Nos encantaría que nos acompañes!',
  fraseBienvenidaGrupal: 'Estamos felices de festejar un año lleno de risas, mimos y primeras veces. ¡Nos encantaría que nos acompañen!',
  anfitriones: ['Sofía y Martín'], // los papás
  dressCode: {
    texto: 'Vení cómodo para jugar',
    descripcion: '¡Vení cómodo para jugar! Si querés, sumate a la paleta de la fiesta.',
    nota: '',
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
  fraseRegalos: 'Tu presencia es mi mejor regalo. Si querés tener un detalle conmigo, podés colaborar con el alias o mirar mis talles.',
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
  // Campos extra del formulario de confirmación (src/comun/README-formulario.md): el ejemplo infantil
  formulario: {
    campos: [
      { id: 'responsable', tipo: 'texto', etiqueta: 'Adulto responsable', requerido: true, siempre: true, maxLength: 80 },
      { id: 'chicos', tipo: 'numero', etiqueta: 'Chicos', min: 0, cupo: true },
      { id: 'adultos', tipo: 'numero', etiqueta: 'Adultos', min: 0, cupo: true },
      { id: 'edades', tipo: 'lista-edades', etiqueta: 'Edades de los chicos', cantidadDe: 'chicos' },
      { id: 'alergias', tipo: 'textarea', etiqueta: 'Alergias o restricciones' },
      { id: 'mensajeCumple', tipo: 'textarea', etiqueta: 'Mensaje para Emma' },
    ],
  },
  Portada: lazy(() => import('./Portada.jsx')),
  Extras,
  // Panel de los anfitriones (src/panel/README.md): adorno chico en el encabezado
  panel: { adorno: buscar('globo'), adornoPos: 'encabezado' },
  secciones: {
    bienvenida: lazy(() => import('./secciones/Bienvenida.jsx')),
    lugar: lazy(() => import('./secciones/Lugar.jsx')),
    dresscode: lazy(() => import('./secciones/Dresscode.jsx')),
    regalos: lazy(() => import('./secciones/Regalos.jsx')),
    confirmacion: lazy(() => import('./secciones/Confirmacion.jsx')),
    cuentaRegresiva: lazy(() => import('./secciones/CuentaRegresiva.jsx')),
    programa: lazy(() => import('./secciones/Programa.jsx')),
    historia: lazy(() => import('./secciones/Historia.jsx')),
    hospedaje: lazy(() => import('./secciones/Hospedaje.jsx')),
    mesa: lazy(() => import('./secciones/Mesa.jsx')),
    album: lazy(() => import('./secciones/Album.jsx')),
  },
  assets: {
    ...Object.fromEntries(IMAGENES.map((n) => [n, buscar(ARCHIVO(n))])),
    miniatura: buscar('globo'),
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
    teInvito: '¡Te invito a mi cumple!',
    cumpleVerbo: 'cumple',
    cumploVerbo: 'cumplo', // portada simple "El cofre bordado"
    // bienvenida
    bienvenida: '¡{nombre} cumple {edad}!',
    bienvenidaTexto: 'Estamos felices de festejar un año lleno de risas, mimos y primeras veces. ¡Nos encantaría que nos acompañes!',
    deParteDe: 'Con mucho cariño, {anfitriones}',
    // lugar
    lugar: '¿Dónde y cuándo?',
    horario: 'de {desde} a {hasta} h',
    retiro: 'Hora de retiro: {hora} h',
    verUbicacion: 'Ver ubicación',
    comoLlegar: 'Cómo llegar ›',
    // dress code
    vestimenta: '¿Cómo venir?',
    paleta: 'Paleta de la fiesta',
    dressCodeTexto: '¡Vení cómodo para jugar! Si querés, sumate a la paleta de la fiesta.',
    // regalos
    regalos: 'Si querés hacerme un regalo',
    copiar: 'Copiar',
    copiado: '¡Copiado!',
    talles: 'Mis talles',
    tallesRopa: 'Ropa',
    tallesCalzado: 'Calzado',
    // confirmación
    confirmacion: '¿Venís a jugar?',
    confirmaAntes: 'Confirmá antes del {fecha}',
    antesDel: 'antes del {fecha}',
    confirmar: '¡Voy!',
    noPodemos: 'No podemos ir',
    pie: 'Invitación hecha por OESTACK',
    // Premium
    cuentaFrase: '¡Falta poquito!',
    cuentaTitulo: 'para la fiesta',
    cuentaLlego: '¡Llegó el día!',
    programa: 'Así va a ser la fiesta',
    historia: 'Todo sobre mí',
    playlist: 'Las canciones de {nombre}',
    playlistTexto: 'Sumá una canción para bailar en la fiesta.',
    sumarCancion: 'Sumar canción',
    agendar: 'Agregar al calendario',
    agendarCorto: 'Agendar',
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
    paraVosCompleto: '¡Para vos!',
    rsvpLegend: 'Tu respuesta',
    nombreInvitado: 'Invitado o familia',
    confirmarEnviar: '¡Confirmar!',
    cambiarRespuesta: 'Cambiar mi respuesta',
    teEsperamos: '¡Te esperamos!',
    rsvpNoGracias: 'Lamentamos que no puedan venir. ¡Gracias por avisar!',
    // regalo en dinero como alcancía
    alcancia: 'Mi alcancía',
    regaloDinero: 'Si querés colaborar con la alcancía de Emma, elegí un monto o escribí el tuyo.',
    // "Para los papás" (hospedaje)
    hospedaje: 'Para los papás',
    hospedajeTexto: 'Cosas que van a ayudar a que pasen un buen momento con los más chiquitos.',
    verMapa: 'Ver mapa',
    mesa: 'Tu mesa',
    mesaTexto: 'Escribí tu nombre y te contamos dónde te sentás.',
    album: 'Las fotos del cumple',
    albumTexto: 'Escaneá el código y subí tus fotos de la fiesta.',
    verFotos: 'Ver fotos',
    subirFotos: 'Subir fotos',
  },
}

export default tema
