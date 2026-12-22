import { lazy } from 'react'
import Extras from './Extras.jsx'
import './tema.css'
import './secciones/base.css'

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

// Todas las secciones apuntan a "Pendiente" (no muestran nada) hasta que se diseñen
const pendiente = () => lazy(() => import('./secciones/Pendiente.jsx'))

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
  secciones: {
    bienvenida: pendiente(),
    lugar: pendiente(),
    dresscode: pendiente(),
    regalos: pendiente(),
    confirmacion: pendiente(),
    cuentaRegresiva: pendiente(),
    programa: pendiente(),
    historia: pendiente(),
    hospedaje: pendiente(),
    mesa: pendiente(),
    album: pendiente(),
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
  },
}

export default tema
