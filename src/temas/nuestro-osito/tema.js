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

// Recortes con alpha (cada uno con su "-sombra"): el osito con el brazo en alto, el osito que se asoma, el sentado, la caja abierta, la
// tapa con moño y la etiqueta. Los fondos de hojas (vertical y ancho) y el papel blanco (mosaico repetible) no llevan sombra.
const RECORTES = ['osito', 'ositoAsoma', 'ositoSentado', 'cajaBase', 'cajaTapa', 'etiqueta']
const IMAGENES = [
  ...RECORTES,
  ...RECORTES.map((n) => `${n}Sombra`),
  'foto1',
  'foto2',
  'foto3',
  'foto4',
  'foto5',
  'fondoHojas',
  'fondoHojasAncho',
  'papelBlanco',
]
// ositoAsoma -> osito-asoma, foto1 -> foto-1, ositoAsomaSombra -> osito-asoma-sombra, fondoHojasAncho -> fondo-hojas-ancho
const ARCHIVO = (n) => n.replace(/[A-Z]|\d+/g, (m) => `-${m.toLowerCase()}`)

// Datos del evento demo que este tema ajusta (merge sobre el de la categoría infantil; ver src/eventos/README.md).
// Todo es editable: es el primer cumpleaños de Benja, que cumple 1 año.
const LUGAR = {
  hora: '14:00',
  lugar: 'Restaurante Familiar',
  direccion: 'Av. Cabildo 2450',
  localidad: 'Belgrano, CABA',
  mapsUrl: 'https://maps.google.com/?q=Restaurante+Familiar+Av.+Cabildo+2450+Belgrano',
}

const eventoDemo = {
  nombres: ['Benja'],
  iniciales: ['B'],
  edad: 1, // "UNO": u y n son ventanas con foto y la o es el globo (edad.js, armarPalabraConGlobo)
  fecha: '2027-08-28', // sábado (el 25 de agosto de 2027 cae miércoles)
  huso: '-03:00',
  finFiesta: '17:00', // hora de fin (se muestra con la de inicio: "de 14 a 17 h")
  horaRetiro: '17:00', // se muestra como "Hora de retiro"; sacarlo para ocultarlo
  // Un solo lugar: la ceremonia repite a la recepción
  ceremonia: { ...LUGAR },
  recepcion: { ...LUGAR },
  // Textos editables de la invitación
  nota: {
    titulo: 'Una nota',
    texto: 'Tu presencia va a hacer este día todavía más especial. ¡No vemos la hora de festejar con vos!',
  },
  fraseBienvenida: 'Un año lleno de risas, mimos y primeras veces. ¡Nos encantaría que nos acompañes a festejarlo!',
  fraseBienvenidaGrupal: 'Un año lleno de risas, mimos y primeras veces. ¡Nos encantaría que nos acompañen a festejarlo!',
  anfitriones: ['Sara'], // quien recibe las confirmaciones: "Confirmale a Sara" (textos.confirmaleA)
  dressCode: {
    texto: 'Vení con tu color favorito',
    descripcion: 'Vení con tu color favorito. Si querés, sumate a la paleta de la fiesta: beige, camel y crema.',
    nota: '',
    vestimenta: [
      { nombre: 'Ellas', detalle: 'tu color favorito', icono: 'vestido' },
      { nombre: 'Ellos', detalle: 'tu color favorito', icono: 'traje' },
    ],
    colores: [
      { variable: '--t-beige', nombre: 'Beige' },
      { variable: '--t-camel', nombre: 'Camel' },
      { variable: '--t-crema', nombre: 'Crema' },
    ],
  },
  fraseRegalos: 'Tu presencia es nuestro mejor regalo. Si querés tener un detalle con Benja, podés colaborar con el alias o mirar sus talles.',
  alias: 'benja.cumple1',
  titularAlias: 'Sara Benítez',
  // Talles de Benja, para regalar ropa y calzado
  talles: { ropa: '12 meses', calzado: '20' },
  // Itinerario (Premium y Pro): hora, título y descripción corta; de 4 a 6 ítems
  programa: [
    { hora: '14:00', texto: 'Llegada de invitados', descripcion: 'Bienvenida y merienda' },
    { hora: '15:00', texto: 'Juegos', descripcion: 'Diversión para todos' },
    { hora: '16:00', texto: 'Torta', descripcion: '¡A cantar y soplar la velita!' },
    { hora: '16:30', texto: 'Sorpresitas', descripcion: 'Un recuerdo para cada invitado' },
  ],
  // "Mi año en globos" (Premium y Pro): la clave es la imagen de assets/ (foto-3 -> foto3). foto1 (cuadrada) es la del globo de la
  // tarjeta y foto2 en adelante, las de las letras (edad.js, fotosParaLetras).
  fotosDeEjemplo: true,
  galeria: [
    { src: 'foto1', alt: 'Benja sonriendo entre globos', texto: '' },
    { src: 'foto2', alt: 'Benja sentado con su osito', texto: 'Mis primeros mimos' },
    { src: 'foto3', alt: 'Benja frente al espejo', texto: 'Mi primera risa' },
    { src: 'foto4', alt: 'Benja jugando', texto: 'Jugando con mi osito' },
    { src: 'foto5', alt: 'Benja en brazos de mamá', texto: 'Con mamá, siempre' },
  ],
  fechaLimiteConfirmacion: '2027-08-18',
  // "Para los papás" (Hospedaje en Pro)
  hospedaje: [
    { nombre: 'Estacionamiento', detalle: 'Cochera en el salón', distancia: 'En el lugar', texto: 'Cochera gratuita para invitados, a metros de la entrada.', mapsUrl: LUGAR.mapsUrl },
    { nombre: 'Cambiador', detalle: 'Baño con cambiador', distancia: 'Planta baja', texto: 'Con pañales y toallitas, por si hacen falta.', mapsUrl: LUGAR.mapsUrl },
    { nombre: 'Rincón de descanso', detalle: 'Sillones y silla de lactancia', distancia: 'Entrada', texto: 'Un lugar tranquilo para que los más chiquitos descansen.', mapsUrl: LUGAR.mapsUrl },
  ],
}

const tema = {
  id: 'nuestro-osito',
  nombre: 'Nuestro osito',
  categoria: 'infantil',
  coloresMuestra: ['--t-blanco', '--t-marron', '--t-camel', '--t-beige'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Alex+Brush&family=Cormorant+Garamond:wght@500;600&family=Montserrat:wght@400;500;600;900&display=swap',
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
  // Panel de los anfitriones (src/panel/README.md): el osito que se asoma, chico, en el encabezado
  panel: { adorno: buscar('osito-asoma'), adornoPos: 'encabezado' },
  // Estándar: sus cinco secciones; Premium suma cuenta regresiva, programa e historia; Pro suma para los papás (hospedaje), mesa y álbum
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
    miniatura: buscar('foto-1'),
    musica,
  },
  paletaDressCode: [
    { variable: '--t-beige', nombre: 'Beige' },
    { variable: '--t-camel', nombre: 'Camel' },
    { variable: '--t-crema', nombre: 'Crema' },
  ],
  textos: {
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    tocar: 'Tocá para abrir',
    tocarInflar: 'Tocá para inflar el globo', // portada Premium
    tocarAbrirRegalo: 'Tocá para abrir tu regalo', // portada Pro
    // la tarjeta (portada y tapa)
    tituloTarjeta: 'Nuestro osito cumple', // arriba de la tarjeta, en cursiva marrón (editable)
    esperamos: 'Te esperamos para festejar', // "TE ESPERAMOS PARA FESTEJAR", arriba del bloque de la fecha (mayúsculas por CSS)
    primerCumple: 'El primer cumple de {nombre}', // en cursiva, debajo; con otra edad: cumpleDe
    cumpleDe: 'El cumple de {nombre}',
    cumpleLector: 'cumple', // texto para lectores de pantalla de la tarjeta: "Benja cumple uno"
    confirmaleA: 'Confirmale a {anfitrion}', // al pie de la tarjeta: el anfitrión sale de evento.anfitriones[0]
    aLas: 'a las {hora} h', // "SÁBADO / 28 de agosto / a las 14 h"
    inicioFiesta: 'Inicio de la fiesta',
    // bienvenida
    primerAnito: '¡{nombre} cumple su primer añito!', // con otra edad: cumploEdad
    cumploEdad: '¡{nombre} cumple {n} años!',
    bienvenidaTexto: 'Queremos festejarlo con las personas que más queremos.',
    deParteDe: 'Con mucho cariño, {anfitriones}',
    // lugar
    fecha: 'Fecha',
    horarioEtiqueta: 'Horario',
    retiroEtiqueta: 'Retiro',
    direccion: 'Dónde',
    lugar: '¿Dónde y cuándo?',
    horario: 'de {desde} a {hasta} h',
    retiro: 'Hora de retiro: {hora} h',
    verUbicacion: 'Ver en el mapa',
    comoLlegar: 'Cómo llegar ›',
    // dress code
    vestimenta: '¿Cómo venir?',
    dressCodeTexto: 'Vení con tu color favorito',
    paleta: 'Paleta de colores',
    // regalos
    regalos: 'Si querés hacerle un regalo',
    copiar: 'Copiar',
    copiado: '¡Copiado!',
    talles: 'Sus talles',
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
    cuentaHoras: 'Hs',
    cuentaMinutos: 'Min',
    cuentaSegundos: 'Seg',
    cuentaLlego: '¡Llegó el día!',
    programa: 'Así va a ser la fiesta',
    historia: 'Mi año en globos',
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
    rsvpGracias: '¡Gracias! Tu respuesta les llegó a los papás de Benja.',
    rsvpLegend: 'Tu respuesta',
    nombreInvitado: 'Invitado o familia',
    confirmarEnviar: 'Confirmar mi asistencia',
    teLoHicimosFacil: '¡Te lo hicimos fácil! Confirmá desde acá.',
    cambiarRespuesta: 'Cambiar mi respuesta',
    teEsperamos: '¡Te esperamos!',
    rsvpNoGracias: 'Lamentamos que no puedan venir. ¡Gracias por avisar!',
    // regalo en dinero como alcancía
    alcancia: 'Su alcancía',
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
    invitacionPara: 'Invitación para {nombre}',
    mesaRotulo: 'mesa',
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
