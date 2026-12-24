import { useEffect, useRef, useState } from 'react'
import { APERTURA_PREMIUM, APERTURA_PRO, APERTURA_SIMPLE, COFRE_PERLAS } from './composicion.js'
import Cabecera from './secciones/Cabecera.jsx'
import { Recorte } from './secciones/Adorno.jsx'
import Escena from './secciones/Escena.jsx'
import Filete from './secciones/Filete.jsx'
import './Portada.css'

// Portada.
// - Estándar (portadaAnimada false) "El cofre bordado": escena en capas sobre el papel rosado (nube lejana, perlas, globo y estrella
//   fugaz), una tarjeta bordada hecha con CSS (doble borde de mostacillas, perlas en las esquinas, corazón arriba) con la invitación,
//   el nombre, "cumplo", la edad y la fecha corta, y adelante la calesita, una nube rosa y una chica que tapan sus esquinas. Sin
//   animación: se funde (600 ms) al tocar, con Enter, Espacio o deslizando. Estilos en Portada.css (.nc-cf*).
// - Premium/Pro con prefers-reduced-motion muestran la portada de antes (Escena + Cabecera, la misma de la tapa).
// - Premium y Pro (funciones.portadaAnimada) "Llega el globo": la misma portada, pero el globo baja despacio y flota, las nubes se
//   mecen, las perlas titilan y "Tocá para abrir" respira. Al tocar, Enter, Espacio o deslizar hacia arriba (~3,2 s): el globo sale
//   por arriba, las nubes se abren como un telón y vuelven, las estrellas fugaces cruzan la pantalla, la edad hace "pop" con una
//   lluvia corta de perlitas y la portada se funde en la tapa. Todo es CSS (transform, opacity): ver Portada.css.
//   Con prefers-reduced-motion: fundido de 600 ms y nada flotando.
// - Pro (además funciones.invitadoPersonal) "Tu calesita": la calesita y el caballito pasan al centro de abajo (el caballito sube y
//   baja sobre su poste) y del globo cuelga, de dos hilos dorados, un cartelito de tela con "Para" y el nombre del invitado, que se
//   escribe de izquierda a derecha ("¡Para vos!" sin código o con un código que no existe). Al tocar, el cartelito se suelta y cae
//   girando, la calesita gira un poquito, el caballito da un saltito y sigue la apertura de Premium (APERTURA_PRO, ~4 s).
//   Con prefers-reduced-motion el cartelito queda quieto con el nombre fijo.
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento
const PERLAS_LLUVIA = [1, 2, 3, 4, 5, 6, 7, 8]

export default function Portada({ evento, tema, funciones, onAbierta, onGesto, invitado }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { textos, assets } = tema
  const animada = Boolean(funciones?.portadaAnimada)
  const reducido = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  // con movimiento reducido la portada animada se comporta como la simple
  const [conMovimiento] = useState(() => animada && !reducido())
  const pro = animada && Boolean(funciones?.invitadoPersonal)
  const apertura = pro ? APERTURA_PRO : APERTURA_PREMIUM

  useEffect(() => () => clearTimeout(timer.current), [])

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.() // dentro del gesto: acá arranca la música
    setAbriendo(true)
    timer.current = setTimeout(onAbierta, conMovimiento ? apertura.total : APERTURA_SIMPLE.fundido)
  }

  const alEmpezarToque = (e) => {
    inicio.current = e.touches[0]
  }
  const alTerminarToque = (e) => {
    const desde = inicio.current
    inicio.current = null
    if (!desde) return
    const hasta = e.changedTouches[0]
    const dx = hasta.clientX - desde.clientX
    const dy = hasta.clientY - desde.clientY
    if (conMovimiento) {
      // la portada animada pide deslizar hacia arriba
      if (-dy > SALTO_DESLIZAR && -dy > Math.abs(dx)) abrir()
    } else if (Math.hypot(dx, dy) > SALTO_DESLIZAR) abrir()
  }

  const cofre = !animada // Estándar: portada propia, distinta de la tapa
  const clases = ['nc-portada', cofre && 'nc-portada--cofre', pro && 'nc-portada--pro', conMovimiento && 'nc-portada--animada', abriendo && (conMovimiento ? 'nc-portada--abriendo' : 'nc-portada--fundido')].filter(Boolean).join(' ')

  return (
    <button
      type="button"
      className={clases}
      style={{ '--nc-fundido': `${APERTURA_SIMPLE.fundido}ms`, '--nc-total': `${apertura.total}ms`, '--nc-previa': `${pro ? APERTURA_PRO.previa : 0}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0]) + (pro && invitado ? `. ${textos.para} ${invitado.nombre}` : '')}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      {cofre ? <Cofre evento={evento} textos={textos} assets={assets} /> : <Escena assets={assets} />}
      {conMovimiento && abriendo && (
        <span className="nc-lluvia" aria-hidden="true">
          {PERLAS_LLUVIA.map((n, i) =>
            assets[`perla${n}`] ? <img key={n} className="nc-lluvia__perla" src={assets[`perla${n}`]} alt="" style={{ '--nc-i': i }} /> : null,
          )}
        </span>
      )}
      {pro && <Cartel textos={textos} invitado={invitado} />}
      {!cofre && (
        <Cabecera evento={evento} tema={tema}>
          <span className="nc-portada__tocar">{textos.tocar}</span>
        </Cabecera>
      )}
    </button>
  )
}

// Cartelito de tela que cuelga del globo con dos hilos finos dorados. El nombre entra en una sola línea: el tamaño de la letra baja
// con el largo (--nc-largo, en letras) y el texto se "escribe" con un clip-path de izquierda a derecha (ver pro.css).
function Cartel({ textos, invitado }) {
  const nombre = invitado?.nombre
  const texto = nombre ?? textos.paraVosCompleto
  return (
    <span className="nc-colgante" aria-hidden="true">
      <svg className="nc-colgante__hilos" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
        <line x1="84" y1="0" x2="12" y2="100" />
        <line x1="84" y1="0" x2="88" y2="100" />
      </svg>
      <span className="nc-cartel">
        {nombre && <span className="nc-cartel__para">{textos.para}</span>}
        <span className="nc-cartel__nombre" style={{ '--nc-largo': texto.length }}>
          <span className="nc-cartel__tinta">{texto}</span>
        </span>
      </span>
    </span>
  )
}

const fechaCorta = (fecha) => {
  const [a, m, d] = fecha.split('-')
  return `${d}.${m}.${a.slice(-2)}`
}

// "El cofre bordado". Capas, de atrás hacia adelante: fondo (nube lejana y perlas), medio (globo y estrella fugaz), la tarjeta con su
// texto y, adelante, la calesita, la nube rosa y la nube chica, que van pegadas a la tarjeta y le tapan un poco las esquinas.
function Cofre({ evento, textos, assets }) {
  const nombre = evento.nombres[0]
  const objeto = (recorte, clase) => (
    <span className={`nc-obj nc-cf__${clase}`}>
      <Recorte recorte={recorte} assets={assets} />
    </span>
  )
  return (
    <span className="nc-cf">
      <span className="nc-cf__fondo" aria-hidden="true">
        {objeto('nubeCrema', 'nube-lejana')}
        {COFRE_PERLAS.map(({ recorte, x, y, ancho, lejos }) => (
          <span key={recorte} className={`nc-obj nc-cf__perla${lejos ? ' nc-cf__perla--lejos' : ''}`} style={{ left: `${x}%`, top: `${y}%`, width: `${ancho}cqw` }}>
            <Recorte recorte={recorte} assets={assets} />
          </span>
        ))}
        {objeto('globo', 'globo')}
        {objeto('estrellaFugaz', 'estrella')}
      </span>
      <span className="nc-cf__columna">
        <span className="nc-cf__tarjeta">
          <span className="nc-cf__papel">
            <span className="nc-cf__texto">
              <span className="nc-cf__invito">{textos.teInvito}</span>
              <span className="nc-cf__nombre">{nombre}</span>
              <Filete clase="nc-cf__filete" />
              <span className="nc-cf__cumplo">{textos.cumploVerbo}</span>
              <span className="nc-edad nc-cf__edad">{evento.edad}</span>
              <span className="nc-cf__fecha">{fechaCorta(evento.fecha)}</span>
            </span>
          </span>
          <span className="nc-cf__adornos" aria-hidden="true">
            {['a', 'b', 'c', 'd'].map((l) => (
              <span key={l} className={`nc-obj nc-cf__esquina nc-cf__esquina--${l}`}>
                <Recorte recorte="perla1" assets={assets} />
              </span>
            ))}
            {objeto('corazon', 'corazon')}
            {objeto('nubeChica', 'nube-chica')}
            <span className="nc-obj nc-cf__calesita">
              <Recorte recorte="calesita" assets={assets} />
              <span className="nc-obj nc-obj--caballito">
                <Recorte recorte="caballito" assets={assets} />
              </span>
            </span>
            {objeto('nubeRosa', 'nube-rosa')}
          </span>
        </span>
        <span className="nc-cf__tocar">
          <span className="nc-cf__perlita">
            <Recorte recorte="perla2" assets={assets} />
          </span>
          {textos.tocar}
          <span className="nc-cf__perlita">
            <Recorte recorte="perla3" assets={assets} />
          </span>
        </span>
      </span>
    </span>
  )
}
