import { lazy } from 'react'
import { CANTIDAD } from './composicion.js'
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

// Recortes con transparencia (cada uno tiene su "-sombra"), estrellas y corazones sueltos, foto y papel. Papel recortado en capas.
// Cuántas estrellas y corazones sueltos hay: CANTIDAD en composicion.js (estrella-1…, corazon-1…).
const RECORTES = ['unicornio', 'arcoiris', 'nubeGrande', 'nubeChica', 'globos', 'globoSolo', 'corona', 'cinta', 'floresIzq', 'floresDer', 'torta', 'regalo', 'chanchito']
const ESTRELLAS = Array.from({ length: CANTIDAD.estrella }, (_, i) => `estrella${i + 1}`)
const CORAZONES = Array.from({ length: CANTIDAD.corazon }, (_, i) => `corazon${i + 1}`)
const SUELTOS = [...ESTRELLAS, ...CORAZONES]
const IMAGENES = [...RECORTES, ...SUELTOS, ...RECORTES.map((n) => `${n}Sombra`), ...SUELTOS.map((n) => `${n}Sombra`), 'fotoCumpleanera', 'papelCrema']
// nubeGrande -> nube-grande, estrella3Sombra -> estrella-3-sombra
const ARCHIVO = (n) => n.replace(/[A-Z]|\d+/g, (m) => `-${m.toLowerCase()}`)

// Datos del evento demo que este tema ajusta (merge sobre el de la categoría infantil; ver src/eventos/README.md).
// Todo es editable: es el cumpleaños de Martina, que cumple 1 año.
const LUGAR = {
  hora: '16:00',
  lugar: 'Salón Mundo Arcoíris',
  direccion: 'Av. Cabildo 2380',
  localidad: 'Belgrano, CABA',
  mapsUrl: 'https://maps.google.com/?q=Sal%C3%B3n+Mundo+Arco%C3%ADris+Av.+Cabildo+2380+Belgrano',
}

const eventoDemo = {
  nombres: ['Martina'],
  iniciales: ['M'],
  edad: 1,
  fecha: '2027-06-12', // sábado
  huso: '-03:00',
  finFiesta: '19:00', // hora de fin (se muestra con la de inicio en Lugar)
  horaRetiro: '19:00', // se muestra como "Hora de retiro" en Lugar; sacarlo para ocultarlo
  // Frase de la tapa: "¡Te invitamos al cumple de nuestra {apodo}!". Se cambia solo el apodo (evento.apodo, por defecto "princesa")
  // o la frase entera (evento.fraseTapa, que tiene prioridad).
  apodo: 'princesa',
  // Un solo lugar: la ceremonia repite a la recepción
  ceremonia: { ...LUGAR },
  recepcion: { ...LUGAR },
  fraseBienvenida: 'Estamos felices de festejar el primer añito de Martina, un año lleno de risas, mimos y primeras veces. ¡Nos encantaría que nos acompañes!',
  fraseBienvenidaGrupal: 'Estamos felices de festejar el primer añito de Martina, un año lleno de risas, mimos y primeras veces. ¡Nos encantaría que nos acompañen!',
  anfitriones: ['Carolina y Diego'], // los papás
  dressCode: {
    texto: 'Vení cómodo para jugar',
    descripcion: '¡Vení cómodo para jugar! Si querés, sumate con algo de unicornio o arcoíris.',
    nota: '',
    vestimenta: [
      { nombre: 'Ellas', detalle: 'ropa cómoda', icono: 'vestido' },
      { nombre: 'Ellos', detalle: 'ropa cómoda', icono: 'traje' },
    ],
    colores: [
      { variable: '--t-rosa', nombre: 'Rosa' },
      { variable: '--t-celeste', nombre: 'Celeste' },
      { variable: '--t-lila', nombre: 'Lila' },
      { variable: '--t-amarillo', nombre: 'Amarillo' },
      { variable: '--t-menta', nombre: 'Menta' },
    ],
  },
  fraseRegalos: 'Tu presencia es mi mejor regalo. Si querés tener un detalle conmigo, podés colaborar con el alias o mirar mis talles.',
  alias: 'martina.cumple1',
  titularAlias: 'Carolina Suárez',
  // Talles de Martina, para regalar ropa y calzado
  talles: { ropa: '12 meses', calzado: '20' },
  programa: [
    { hora: '16:00', texto: 'Recepción' },
    { hora: '16:30', texto: 'Juegos y animación' },
    { hora: '17:15', texto: 'Show de magia' },
    { hora: '17:45', texto: 'Merienda' },
    { hora: '18:15', texto: 'Torta y velitas' },
    { hora: '18:40', texto: 'Sorpresitas' },
  ],
  // "Todo sobre mí" (Historia en Premium): foto-cumpleanera y estos datos
  todoSobreMi: [
    { etiqueta: 'Peso al nacer', valor: '3,4 kg' },
    { etiqueta: 'Mi primera palabra', valor: '"Papá"' },
    { etiqueta: 'Mi comida favorita', valor: 'Puré de zapallo' },
    { etiqueta: 'Mi juguete favorito', valor: 'Mi unicornio de peluche' },
  ],
  galeria: [
    { src: 'salon', alt: 'Martina recién nacida', texto: 'Recién llegada' },
    { src: 'hortensias', alt: 'Martina en la plaza', texto: 'Su lugar favorito' },
    { src: 'pared', alt: 'Martina con su unicornio', texto: 'Su unicornio de peluche' },
  ],
  playlist: 'https://open.spotify.com/playlist/demo-martina-1',
  fechaLimiteConfirmacion: '2027-06-05',
  // "Para los papás" (Hospedaje en Pro)
  hospedaje: [
    { nombre: 'Estacionamiento', detalle: 'Cochera en el salón', distancia: 'En el salón', texto: 'Cochera gratuita para invitados, a metros de la entrada.', mapsUrl: LUGAR.mapsUrl },
    { nombre: 'Cambiador', detalle: 'Baño con cambiador', distancia: 'Planta baja', texto: 'Con pañales y toallitas, por si hacen falta.', mapsUrl: LUGAR.mapsUrl },
    { nombre: 'Rincón de descanso', detalle: 'Sillones y silla de lactancia', distancia: 'Entrada', texto: 'Un lugar tranquilo para que los más chiquitos descansen.', mapsUrl: LUGAR.mapsUrl },
  ],
}

const tema = {
  id: 'unicornio-arcoiris',
  nombre: 'Unicornio y arcoíris',
  categoria: 'infantil',
  coloresMuestra: ['--t-papel', '--t-rosa', '--t-celeste', '--t-lila'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Prata&family=Dancing+Script:wght@500;700&family=Quicksand:wght@400;500;600&family=Fredoka:wght@600;700&display=swap',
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
      { id: 'mensajeCumple', tipo: 'textarea', etiqueta: 'Mensaje para Martina' },
    ],
  },
  Portada: lazy(() => import('./Portada.jsx')),
  Extras,
  // Panel de los anfitriones (src/panel/README.md): adorno chico en el encabezado
  panel: { adorno: buscar('globo-solo'), adornoPos: 'encabezado' },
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
    miniatura: buscar('unicornio'),
    musica,
  },
  paletaDressCode: [
    { variable: '--t-rosa', nombre: 'Rosa' },
    { variable: '--t-celeste', nombre: 'Celeste' },
    { variable: '--t-lila', nombre: 'Lila' },
    { variable: '--t-amarillo', nombre: 'Amarillo' },
    { variable: '--t-menta', nombre: 'Menta' },
  ],
  textos: {
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    tocar: 'Tocá para abrir',
    teInvito: '¡Te invito a mi cumple!', // portada simple "El teatrito de papel"
    // portada y tapa
    fraseTapa: '¡Te invitamos al cumple de nuestra {apodo}!',
    apodoPorDefecto: 'princesa',
    tapaTexto: '¡Nos encantaría compartir este día tan especial con vos!',
    nosVemos: '¡Nos vemos!',
    inicioFiesta: 'Inicio de la fiesta',
    anito: 'añito',
    anitos: 'añitos',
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
    dressCodeTexto: '¡Vení cómodo para jugar! Si querés, sumate con algo de unicornio o arcoíris.',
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
    rsvpGracias: '¡Gracias! Tu respuesta les llegó a los papás de Martina.',
    paraVosCompleto: '¡Para vos!',
    rsvpLegend: 'Tu respuesta',
    nombreInvitado: 'Invitado o familia',
    confirmarEnviar: '¡Confirmar!',
    cambiarRespuesta: 'Cambiar mi respuesta',
    teEsperamos: '¡Te esperamos!',
    rsvpNoGracias: 'Lamentamos que no puedan venir. ¡Gracias por avisar!',
    // regalo en dinero como alcancía
    alcancia: 'Mi alcancía',
    regaloDinero: 'Si querés colaborar con la alcancía de Martina, elegí un monto o escribí el tuyo.',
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
