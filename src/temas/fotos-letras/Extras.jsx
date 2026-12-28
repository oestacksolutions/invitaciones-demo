import Musica from './Musica.jsx'

// Elementos fijos del tema fuera de las secciones: la música de fondo (Premium y Pro, solo con assets/musica.*). La barra de navegación
// fija (composicion.js, BARRA_NAV) todavía no se construyó.
export default function Extras({ tema, funciones, abierta, musica }) {
  const conMusica = Boolean(funciones?.musica && tema.assets.musica)
  return conMusica ? <Musica src={tema.assets.musica} textos={tema.textos} abierta={abierta} control={musica} /> : null
}
