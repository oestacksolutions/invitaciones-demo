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

// Recortes con transparencia (mono = moño de cinta de raso, no un monograma) (cada uno puede tener su "-sombra"), fotos, piezas y fondos
const RECORTES = ['ramoEsquinaSup', 'ramoEsquinaInf', 'ramillete', 'ramoPie', 'sobreCerrado', 'sobreAbierto', 'lacreDorado', 'mono', 'polaroidMarco', 'cintaWashi']
const IMAGENES = [...RECORTES, ...RECORTES.map((n) => `${n}Sombra`), 'fotoAbrazo', 'fotoBeso', 'acuarelaSalvia', 'papelBlanco']
const ARCHIVO = (n) => n.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

const tema = {
  id: 'salvia-polaroid',
  nombre: 'Salvia y polaroid',
  categoria: 'casamiento',
  coloresMuestra: ['--t-salvia-oscuro', '--t-salvia', '--t-dorado', '--t-blanco'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Parisienne&family=Cormorant+Garamond:wght@400;500;600&family=Caveat:wght@500&display=swap',
  ],
  Portada: lazy(() => import('./Portada.jsx')),
  Extras,
  // Panel de los anfitriones (src/panel/README.md): adorno chico en el encabezado
  panel: { adorno: buscar('lacre-dorado'), adornoPos: 'encabezado' },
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
    miniatura: buscar('sobre-abierto'),
    musica,
  },
  paletaDressCode: [
    { variable: '--t-oliva-claro', nombre: 'Oliva claro' },
    { variable: '--t-oliva', nombre: 'Oliva' },
    { variable: '--t-oliva-oscuro', nombre: 'Oliva oscuro' },
  ],
  textos: {
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    tocar: 'Tocá para abrir',
    // portada
    querido: 'Querido invitado',
    invitacionEspecial: 'Tenemos una invitación especial para vos',
    // tapa
    saveTheDate: 'Save the date',
    teAmo: 'te amo',
    fotoAbrazoAlt: 'La pareja abrazada',
    nosInvitan: 'Nos invitan a celebrar su casamiento',
    alas: 'A las {hora} hs',
    // bienvenida: texto y cita editables (evento.versiculo y evento.versiculoCita)
    versiculo: 'Así, ya no son dos, sino uno solo. Por lo tanto, lo que Dios ha unido, que no lo separe el hombre.',
    versiculoCita: 'Mateo 19:6',
    // lugar
    lugar: 'Lugar',
    ceremonia: 'Ceremonia',
    recepcion: 'Fiesta',
    verEnGoogleMaps: 'Ver en Google Maps',
    comoLlegar: 'Cómo llegar ›',
    // dress code
    vestimenta: 'Dress code',
    paleta: 'Paleta del casamiento',
    dressCodeTexto: 'Les pedimos con cariño que acompañen la paleta del día.',
    traje: 'Traje',
    dressCodeCodigo: 'Formal',
    // regalos
    regalos: 'Regalos',
    copiar: 'Copiar',
    // confirmación
    confirmacion: 'Confirmá tu asistencia',
    antesDel: 'antes del {fecha}',
    confirmar: 'Confirmar',
    noPodemos: 'No podemos ir',
    pie: 'Invitación hecha por OESTACK',
    // Premium: cuenta regresiva, programa, historia, playlist, calendario y manual del invitado
    cuentaFrase: 'Cada segundo, más cerca de nuestro sí',
    cuentaLlego: '¡Llegó el día!',
    programa: 'Nuestro día',
    historia: 'Nuestra historia',
    historiaTexto: 'Nos conocimos sin buscarnos y, desde entonces, cada día juntos fue una razón más para decir que sí.',
    playlist: 'Nuestra playlist',
    playlistTexto: 'Sumá las canciones que no pueden faltar en la pista.',
    sumarCancion: 'Sumar canción',
    agendar: 'Agregar al calendario',
    // Pro
    para: 'Para',
    paraVos: 'vos', // portada Pro sin ?i=CODIGO válido: "Para vos"
    pasesReservados: 'Tenemos reservados',
    pasesLugar: 'lugar para vos',
    pasesLugares: 'lugares para vos',
    pasesPorDefecto: 2, // sin ?i=CODIGO
    reserva: 'Reservamos {lugares} para vos.',
    reservaGrupal: 'Reservamos {lugares} para ustedes.',
    formularioTexto: 'Completen el formulario de a uno, así conocemos las preferencias de cada persona.',
    rsvpSi: '¡Sí, voy a estar!',
    rsvpNo: 'No voy a poder ir',
    rsvpGracias: '¡Gracias! Tu respuesta les llegó a los novios.',
    regaloDinero: 'Si querés ayudarnos con la luna de miel, elegí un monto o escribí el tuyo.',
    hospedaje: 'Hospedaje',
    hospedajeTexto: 'Si venís de lejos, estas son las opciones que nos recomiendan cerca de la fiesta.',
    verMapa: 'Ver mapa',
    mesa: 'Tu mesa',
    mesaTexto: 'Escribí tu nombre y te contamos dónde te sentás.',
    album: 'Compartí tus fotos',
    albumTexto: 'Escaneá el código y subí tus fotos de la fiesta.',
    verFotos: 'Ver fotos',
    subirFotos: 'Subir fotos',
    manual: {
      titulo: 'Manual del invitado',
      consejos: [
        { icono: 'reloj', texto: 'Llegá unos minutitos antes.' },
        { icono: 'vestido', texto: '¿Blanco? ¡Dejalo para la novia!' },
        { icono: 'celular', texto: 'Disfrutá con tus propios ojos.' },
        { icono: 'camara', texto: 'No te cruces delante del fotógrafo.' },
      ],
    },
  },
}

export default tema
