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

// Recortes con transparencia (cada uno tiene su "-sombra"), nubes y estrellas sueltas, fotos y fondos. Acuarela con detalles dorados.
// Cuántas estrellas y nubes hay: CANTIDAD en composicion.js (estrella-1…, nube-1…).
const NUBES = Array.from({ length: CANTIDAD.nube }, (_, i) => `nube${i + 1}`)
const RECORTES = ['ositoAvion', 'ositoGlobo', 'ositoArcoiris', ...NUBES, 'regalo', 'torta', 'alcancia']
const ESTRELLAS = Array.from({ length: CANTIDAD.estrella }, (_, i) => `estrella${i + 1}`)
const IMAGENES = [...RECORTES, ...ESTRELLAS, ...RECORTES.map((n) => `${n}Sombra`), ...ESTRELLAS.map((n) => `${n}Sombra`), 'foto1', 'foto2', 'fotoLogros', 'acuarelaCielo', 'papelLavanda']
// ositoAvion -> osito-avion, nube1 -> nube-1, estrella3Sombra -> estrella-3-sombra
const ARCHIVO = (n) => n.replace(/[A-Z]|\d+/g, (m) => `-${m.toLowerCase()}`)

// Datos del evento demo que este tema ajusta (merge sobre el de la categoría infantil; ver src/eventos/README.md).
// Todo es editable: es el primer cumpleaños de Benja, que cumple 1 año.
const LUGAR = {
  hora: '16:00',
  lugar: 'Café Nube Blanca',
  direccion: 'Av. del Libertador 3150',
  localidad: 'Palermo, CABA',
  mapsUrl: 'https://maps.google.com/?q=Caf%C3%A9+Nube+Blanca+Av.+del+Libertador+3150+Palermo',
}

const eventoDemo = {
  nombres: ['Benja'],
  iniciales: ['B'],
  edad: 1,
  fecha: '2027-07-03', // sábado
  huso: '-03:00',
  finFiesta: '19:00', // hora de fin (se muestra con la de inicio en Lugar)
  horaRetiro: '19:00', // se muestra como "Hora de retiro" en Lugar; sacarlo para ocultarlo
  // Un solo lugar: la ceremonia repite a la recepción
  ceremonia: { ...LUGAR },
  recepcion: { ...LUGAR },
  // En primera persona del cumpleañero (editable)
  fraseBienvenida: 'Hace un año llegué para llenar de alegría a mi familia. Crezco día a día rodeado de amor, ¡y quiero festejar mi primer cumple con vos!',
  fraseBienvenidaGrupal: 'Hace un año llegué para llenar de alegría a mi familia. Crezco día a día rodeado de amor, ¡y quiero festejar mi primer cumple con ustedes!',
  anfitriones: ['Lucía y Mateo'], // los papás
  dressCode: {
    texto: 'Vení cómodo para jugar',
    descripcion: '¡Vení cómodo para jugar! Si querés, sumate a la paleta de la fiesta.',
    nota: '',
    vestimenta: [
      { nombre: 'Ellas', detalle: 'ropa cómoda', icono: 'vestido' },
      { nombre: 'Ellos', detalle: 'ropa cómoda', icono: 'traje' },
    ],
    colores: [
      { variable: '--t-celeste', nombre: 'Celeste' },
      { variable: '--t-beige', nombre: 'Beige' },
      { variable: '--t-crema', nombre: 'Crema' },
    ],
  },
  fraseRegalos: 'Tu presencia es mi mejor regalo. Si querés tener un detalle conmigo, podés colaborar con el alias, mirar mis talles o mi lista de deseos.',
  alias: 'benja.cumple1',
  titularAlias: 'Lucía Fernández',
  // Talles de Benja, para regalar ropa y calzado
  talles: { ropa: '12 meses', calzado: '20' },
  // Lista de deseos (botón dentro de Regalos en Premium y Pro): url de ejemplo
  listaDeseos: 'https://www.ejemplo.com/lista-de-deseos/benja',
  // Texto destacado de "Detalles de la fiesta" (Premium): editable
  programaTexto: 'Habrá animación para los chicos, así los grandes también pueden disfrutar y relajarse',
  programa: [
    { hora: '16:00', texto: 'Recepción' },
    { hora: '16:30', texto: 'Animación y juegos' },
    { hora: '17:15', texto: 'Show de burbujas' },
    { hora: '17:45', texto: 'Merienda' },
    { hora: '18:15', texto: 'Torta y velitas' },
    { hora: '18:40', texto: 'Sorpresitas' },
  ],
  // "Mis logros del año" (Historia en Premium): editable, uno por nube
  logros: ['8 dientes', 'Carnet de gateo aprobado', '10 kg de felicidad', 'Revisé todos los cajones de la casa'],
  fechaLimiteConfirmacion: '2027-06-26',
  // "Para los papás" (Hospedaje en Pro)
  hospedaje: [
    { nombre: 'Estacionamiento', detalle: 'Cochera en el café', distancia: 'En el lugar', texto: 'Cochera gratuita para invitados, a metros de la entrada.', mapsUrl: LUGAR.mapsUrl },
    { nombre: 'Cambiador', detalle: 'Baño con cambiador', distancia: 'Planta baja', texto: 'Con pañales y toallitas, por si hacen falta.', mapsUrl: LUGAR.mapsUrl },
    { nombre: 'Rincón de descanso', detalle: 'Sillones y silla de lactancia', distancia: 'Entrada', texto: 'Un lugar tranquilo para que los más chiquitos descansen.', mapsUrl: LUGAR.mapsUrl },
  ],
}

const tema = {
  id: 'osito-aviador',
  nombre: 'Osito aviador',
  categoria: 'infantil',
  coloresMuestra: ['--t-fondo-lavanda', '--t-boton', '--t-celeste', '--t-beige'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Caveat+Brush&family=Caveat:wght@500;600&family=Cormorant+Garamond:wght@400;500;600&display=swap',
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
      { id: 'mensajeCumple', tipo: 'textarea', etiqueta: 'Mensaje para Benja' },
    ],
  },
  Portada: lazy(() => import('./Portada.jsx')),
  Extras,
  // Panel de los anfitriones (src/panel/README.md): adorno chico en el encabezado
  panel: { adorno: buscar('osito-globo'), adornoPos: 'encabezado' },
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
    miniatura: buscar('osito-avion'),
    musica,
  },
  paletaDressCode: [
    { variable: '--t-celeste', nombre: 'Celeste' },
    { variable: '--t-beige', nombre: 'Beige' },
    { variable: '--t-crema', nombre: 'Crema' },
  ],
  textos: {
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    tocar: 'Tocá para abrir',
    teInvito: '¡Te invito a mi cumple!', // portada simple "La postal del cielo"
    viaAerea: 'Vía aérea',
    tocarCartel: '¡Tocá para abrir!',
    // portada y tapa
    anito: 'añito',
    anitos: 'añitos',
    cumple: 'cumple',
    nosVemos: '¡Nos vemos!',
    inicioFiesta: 'Inicio de la fiesta',
    // bienvenida
    queridos: '¡Queridos amigos!',
    aLas: 'a las {hora} h',
    bienvenida: '¡{nombre} cumple {edad}!',
    bienvenidaTexto: 'Hace un año llegué para llenar de alegría a mi familia. ¡Quiero festejar mi cumple con vos!',
    deParteDe: 'Con mucho cariño, {anfitriones}',
    // lugar
    lugar: '¿Dónde es la fiesta?',
    horario: 'de {desde} a {hasta} h',
    retiro: 'Hora de retiro: {hora} h',
    verUbicacion: 'Ver en el mapa',
    comoLlegar: 'Cómo llegar ›',
    // dress code
    vestimenta: '¿Cómo venir?',
    paleta: 'Paleta de la fiesta',
    dressCodeTexto: '¡Vení cómodo para jugar! Si querés, sumate a la paleta de la fiesta.',
    // regalos
    regalos: 'Si querés hacerme un regalo',
    regaloPresencia: '¡El mejor regalo es tu presencia!',
    copiar: 'Copiar',
    copiado: '¡Copiado!',
    talles: 'Mis talles',
    tallesRopa: 'Ropa',
    tallesCalzado: 'Calzado',
    listaDeseos: 'Mi lista de deseos',
    verListaDeseos: 'Ver mi lista de deseos',
    // confirmación
    confirmacion: '¿Venís a jugar?',
    confirmaAntes: 'Confirmá antes del {fecha}',
    antesDel: 'antes del {fecha}',
    confirmar: '¡Voy!',
    noPodemos: 'No podemos ir',
    pie: 'Invitación hecha por OESTACK',
    // Premium
    cuentaFrase: 'Para la fiesta faltan',
    cuentaDias: 'Días',
    cuentaHoras: 'Hs',
    cuentaMinutos: 'Min',
    cuentaSegundos: 'Seg',
    cuentaTitulo: 'para el cumple',
    cuentaLlego: '¡Llegó el día!',
    programa: 'Detalles de la fiesta',
    programaTexto: 'Habrá animación para los chicos, así los grandes también pueden disfrutar y relajarse',
    historia: 'Mis logros del año',
    agendar: 'Agregar al calendario',
    agendarCorto: 'Agendar',
    // Pro
    para: 'Para',
    paraVos: 'vos',
    paraVosCompleto: '¡Para vos!',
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
    rsvpGracias: '¡Gracias! Tu respuesta les llegó a los papás de Benja.',
    rsvpLegend: 'Tu respuesta',
    nombreInvitado: 'Invitado o familia',
    confirmarEnviar: '¡Confirmar!',
    cambiarRespuesta: 'Cambiar mi respuesta',
    teEsperamos: '¡Te esperamos!',
    rsvpNoGracias: 'Lamentamos que no puedan venir. ¡Gracias por avisar!',
    // regalo en dinero como alcancía
    alcancia: 'Mi alcancía',
    regaloDinero: 'Si querés colaborar con la alcancía de Benja, elegí un monto o escribí el tuyo.',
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
