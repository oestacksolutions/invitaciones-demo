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

// Recortes con alpha (cada uno con su "-sombra", salvo la cinta washi), polaroid, fotos y fondos. Acuarela rosa con detalles verdes.
const RECORTES = ['ramoEsquina', 'ramoEsquina2', 'ramito', 'ramaFina', 'ramasPar', 'mono', 'polaroidMarco', 'cintaWashi']
const SIN_SOMBRA = ['cintaWashi'] // semitransparente: no lleva sombra
const IMAGENES = [
  ...RECORTES,
  ...RECORTES.filter((n) => !SIN_SOMBRA.includes(n)).map((n) => `${n}Sombra`),
  'foto1', 'foto2', 'foto3', 'foto4', 'foto5', 'manchaRosa', 'manchaCrema', 'papelCrema',
]
// ramoEsquina2 -> ramo-esquina-2, ramaFina -> rama-fina, polaroidMarco -> polaroid-marco, ramoEsquinaSombra -> ramo-esquina-sombra
const ARCHIVO = (n) => n.replace(/[A-Z]|\d+/g, (m) => `-${m.toLowerCase()}`)

// Datos del evento demo que este tema ajusta (merge sobre el de la categoría infantil; ver src/eventos/README.md).
// Todo es editable: es el primer cumpleaños de Martina, que cumple 1 año.
const LUGAR = {
  hora: '17:00',
  lugar: 'Salón Jardín de Rosas',
  direccion: 'Av. Cabildo 2450',
  localidad: 'Belgrano, CABA',
  mapsUrl: 'https://maps.google.com/?q=Sal%C3%B3n+Jard%C3%ADn+de+Rosas+Av.+Cabildo+2450+Belgrano',
}

const eventoDemo = {
  nombres: ['Martina'],
  iniciales: ['M'],
  edad: 1,
  fecha: '2027-06-19', // sábado (el 20 de junio de 2027 cae domingo)
  huso: '-03:00',
  finFiesta: '20:00', // hora de fin (se muestra con la de inicio)
  horaRetiro: '20:00', // se muestra como "Hora de retiro"; sacarlo para ocultarlo
  // Un solo lugar: la ceremonia repite a la recepción
  ceremonia: { ...LUGAR },
  recepcion: { ...LUGAR },
  // Textos editables de la invitación
  princesa: {
    titulo: 'Una pequeña princesa',
    texto: 'Un año lleno de risas, amor y felicidad. Nuestros corazones están llenos mientras festejamos el gran día de nuestra estrellita.',
  },
  nota: {
    titulo: 'Una nota',
    texto: 'Tu presencia va a hacer este día todavía más especial. ¡No vemos la hora de festejar con vos!',
  },
  // El sello redondo del encabezado sale de la edad (edad.js): "Mi primer añito" con 1 año y "¡Cumplo {n}!" con otra. Si se escribe
  // evento.sello (por ejemplo sello: '¡Mi cumple!') se usa ese texto tal cual.
  fraseBienvenida: 'Un año lleno de risas, amor y felicidad. Nuestros corazones están llenos mientras festejamos el gran día de nuestra estrellita.',
  fraseBienvenidaGrupal: 'Un año lleno de risas, amor y felicidad. Queremos festejar el gran día de nuestra estrellita con ustedes.',
  anfitriones: ['Sofía y Lucas'], // los papás
  dressCode: {
    texto: 'Vení con tu color favorito',
    descripcion: 'Vení con tu color favorito.',
    nota: '',
    vestimenta: [
      { nombre: 'Ellas', detalle: 'tu color favorito', icono: 'vestido' },
      { nombre: 'Ellos', detalle: 'tu color favorito', icono: 'traje' },
    ],
    colores: [
      { variable: '--t-rosa', nombre: 'Rosa' },
      { variable: '--t-durazno', nombre: 'Durazno' },
      { variable: '--t-salvia', nombre: 'Salvia' },
      { variable: '--t-lila', nombre: 'Lila' },
    ],
  },
  fraseRegalos: 'Tu presencia es nuestro mejor regalo. Si querés tener un detalle con Martina, podés colaborar con el alias o mirar sus talles.',
  alias: 'martina.cumple1',
  titularAlias: 'Sofía Herrera',
  // Talles de Martina, para regalar ropa y calzado
  talles: { ropa: '12 meses', calzado: '20' },
  // Itinerario (Premium y Pro): hora, título, descripción corta e icono (torta, vela, campana, regalito o cotillon; si falta, se deduce del título); de 4 a 6 ítems
  programa: [
    { hora: '17:00', texto: 'Llegada de invitados', descripcion: 'Bienvenida y merienda', icono: 'campana' },
    { hora: '18:00', texto: 'Torta', descripcion: '¡A cantar y soplar las velitas!', icono: 'torta' },
    { hora: '18:30', texto: 'Juegos', descripcion: 'Diversión para todos', icono: 'cotillon' },
    { hora: '19:30', texto: 'Sorpresitas', descripcion: 'Un recuerdo para cada invitado', icono: 'regalito' },
  ],
  // Galería de fotos (Premium y Pro): la clave es la imagen de assets/ (foto-3 -> foto3)
  fotosDeEjemplo: true,
  galeria: [
    { src: 'foto3', alt: 'Martina sentada entre flores', texto: '' },
    { src: 'foto4', alt: 'Martina sonriendo con un globo', texto: '' },
    { src: 'foto5', alt: 'Martina con su vestido rosa', texto: '' },
    { src: 'foto1', alt: 'Martina con su vincha de flores', texto: '' },
    { src: 'foto2', alt: 'Martina en brazos de mamá', texto: '' },
  ],
  fechaLimiteConfirmacion: '2027-06-10',
  // Redes del pie (editables): enlace de ejemplo de Instagram; el de WhatsApp sale de VITE_WHATSAPP
  instagram: 'https://www.instagram.com/',
  // "Para los papás" (Hospedaje en Pro)
  hospedaje: [
    { nombre: 'Estacionamiento', detalle: 'Cochera en el salón', distancia: 'En el lugar', texto: 'Cochera gratuita para invitados, a metros de la entrada.', mapsUrl: LUGAR.mapsUrl },
    { nombre: 'Cambiador', detalle: 'Baño con cambiador', distancia: 'Planta baja', texto: 'Con pañales y toallitas, por si hacen falta.', mapsUrl: LUGAR.mapsUrl },
    { nombre: 'Rincón de descanso', detalle: 'Sillones y silla de lactancia', distancia: 'Entrada', texto: 'Un lugar tranquilo para que los más chiquitos descansen.', mapsUrl: LUGAR.mapsUrl },
  ],
}

const tema = {
  id: 'rosa-acuarela',
  nombre: 'Rosa acuarela',
  categoria: 'infantil',
  coloresMuestra: ['--t-fondo-crema', '--t-rosa-viejo', '--t-rosa-pastel', '--t-salvia'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Allura&family=Cormorant+Garamond:wght@500;600&family=Montserrat:wght@400;500;600&display=swap',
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
  panel: { adorno: buscar('ramito'), adornoPos: 'encabezado' },
  // Estándar: construidas. Premium y Pro (cuentaRegresiva, programa, historia, hospedaje, mesa, album): solo el título por ahora.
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
    miniatura: buscar('foto-2'),
    musica,
  },
  paletaDressCode: [
    { variable: '--t-rosa', nombre: 'Rosa' },
    { variable: '--t-durazno', nombre: 'Durazno' },
    { variable: '--t-salvia', nombre: 'Salvia' },
    { variable: '--t-lila', nombre: 'Lila' },
  ],
  textos: {
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    tocar: 'Tocá para abrir',
    teInvito: 'Te invito a mi cumple', // portada simple "La tarjetita"
    anito: 'añito',
    anitos: 'añitos',
    // encabezado y tapa
    cumple: 'cumple', // "MARTINA CUMPLE UNO": el nombre, esta palabra y la edad en palabras (edad.js)
    festejemos: '¡Festejemos!', // arriba del nombre
    esperamos: 'Te esperamos para festejar', // debajo de las polaroids
    primerCumple: 'el primer cumple de {nombre}', // con otra edad: cumpleEdad (edad.js, textoCumple)
    cumpleEdad: 'el cumple N° {n} de {nombre}',
    selloPrimero: 'Mi primer añito',
    selloEdad: '¡Cumplo {n}!',
    inicioFiesta: 'Inicio de la fiesta',
    // bienvenida
    princesa: 'Una pequeña princesa',
    princesaTexto: 'Un año lleno de risas, amor y felicidad. Nuestros corazones están llenos mientras festejamos el gran día de nuestra estrellita.',
    deParteDe: 'Con mucho cariño, {anfitriones}',
    // lugar
    lugar: '¿Dónde es?',
    horario: 'de {desde} a {hasta} h',
    retiro: 'Hora de retiro: {hora} h',
    verUbicacion: 'Ver ubicación',
    comoLlegar: 'Cómo llegar ›',
    // dress code
    vestimenta: 'Dress code',
    dressCodeTexto: 'Vení con tu color favorito',
    // regalos
    regalos: 'Si querés hacerme un regalo',
    copiar: 'Copiar',
    copiado: '¡Copiado!',
    talles: 'Mis talles',
    paleta: 'Paleta de colores',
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
    cuentaTitulo: 'Cuenta regresiva',
    cuentaDias: 'Días',
    cuentaHoras: 'Hs',
    cuentaMinutos: 'Min',
    cuentaSegundos: 'Seg',
    cuentaLlego: '¡Llegó el día!',
    programa: 'Itinerario',
    historia: 'Galería de fotos',
    verGaleria: 'Ver galería',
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
    pasesLugar: 'lugar para vos',
    pasesLugares: 'lugares para vos',
    pasesPorDefecto: 2,
    reserva: 'Reservamos {lugares} para vos.',
    reservaGrupal: 'Reservamos {lugares} para ustedes.',
    formularioTexto: 'Contanos quiénes vienen así dejamos todo listo.',
    rsvpSi: '¡Voy!',
    rsvpNo: 'No podemos ir',
    rsvpGracias: '¡Gracias! Tu respuesta les llegó a los papás de Martina.',
    rsvpLegend: 'Tu respuesta',
    nombreInvitado: 'Invitado o familia',
    confirmarEnviar: 'Confirmar mi asistencia',
    teLoHicimosFacil: '¡Te lo hicimos fácil! Confirmá desde acá.',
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
