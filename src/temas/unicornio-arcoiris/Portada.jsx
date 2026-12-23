import { useEffect, useRef, useState } from 'react'
import { APERTURA_PREMIUM, APERTURA_PRO, APERTURA_SIMPLE } from './composicion.js'
import { Recorte } from './secciones/Adorno.jsx'
import Cabecera from './secciones/Cabecera.jsx'
import Escena from './secciones/Escena.jsx'
import Marco from './secciones/Marco.jsx'
import './Portada.css'

// Portada.
// - Estándar: papel crema con un marco fino dorado, la frase de la invitación, la escena de papel recortado (arcoíris, unicornio
//   abrazando el número de la edad, nubes, globos, flores, estrellas y corazones) y "Tocá para abrir". Se funde (600 ms) al tocar,
//   con Enter, Espacio o deslizando.
// - Premium y Pro (funciones.portadaAnimada) "Se arma el arcoíris": al principio
//   solo están las nubes de abajo, las estrellas titilan y "Tocá para abrir" respira. Al tocar, Enter, Espacio o deslizar hacia arriba
//   (~3,4 s) la escena se arma pieza por pieza, con rebote suave de papel: el arcoíris se abre en abanico, las nubes se acomodan, el
//   unicornio asoma desde atrás de la nube, el número crece, la corona cae y se apoya, la cinta se desenrolla, los globos suben, las
//   flores crecen y aparecen los textos de arriba; y la portada se funde en la tapa. Todo es CSS (transform, opacity, filter, clip-path):
//   ver secciones/premium.css. Con prefers-reduced-motion: fundido de 600 ms y nada animándose.
// - Pro (además funciones.invitadoPersonal) "Un globo para vos": el mismo comienzo (nubes y estrellas) y, en el centro, el globo solo
//   flotando con una etiqueta de papel que cuelga del hilo: "Para" y el nombre del invitado, que se escribe de izquierda a derecha
//   ("¡Para vos!" sin código o con un código que no existe). Al tocar la etiqueta se suelta y cae girando, el globo sube en diagonal
//   hasta el lugar del racimo (se achica y el racimo aparece justo cuando llega) y sigue la apertura de Premium (APERTURA_PRO, ~4,2 s).
//   Con prefers-reduced-motion: fundido de 600 ms y la etiqueta quieta con el nombre fijo. Estilos en secciones/pro.css.
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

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

  return (
    <button
      type="button"
      className={['ua-portada', pro && 'ua-portada--pro', conMovimiento && 'ua-portada--animada', abriendo && (conMovimiento ? 'ua-portada--abriendo' : 'ua-portada--fundido')].filter(Boolean).join(' ')}
      style={{ '--ua-fundido': `${APERTURA_SIMPLE.fundido}ms`, '--ua-total': `${apertura.total}ms`, '--ua-previa': `${pro ? APERTURA_PRO.previa : 0}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0]) + (pro && invitado ? `. ${textos.para} ${invitado.nombre}` : '')}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <Marco />
      <span className="ua-portada__contenido">
        <Cabecera evento={evento} tema={tema} />
        <Escena evento={evento} tema={tema}>
          {pro && <GloboPara textos={textos} assets={assets} invitado={invitado} />}
        </Escena>
        <span className="ua-portada__tocar">{textos.tocar}</span>
      </span>
    </button>
  )
}

// El globo solo con la etiqueta de papel que cuelga de su hilo. El nombre va en una sola línea: la letra baja con el largo
// (--ua-largo, en letras) y el texto se "escribe" con un clip-path de izquierda a derecha (ver pro.css).
function GloboPara({ textos, assets, invitado }) {
  const nombre = invitado?.nombre
  const texto = nombre ?? textos.paraVosCompleto
  return (
    <span className="ua-globo-pro" aria-hidden="true">
      <span className="ua-globo-pro__flota">
        <span className="ua-globo-pro__globo">
          <Recorte recorte="globoSolo" assets={assets} />
        </span>
        <span className="ua-etiqueta-pro">
          <span className="ua-etiqueta-pro__papel">
            {nombre && <span className="ua-etiqueta-pro__para">{textos.para}</span>}
            <span className="ua-etiqueta-pro__nombre" style={{ '--ua-largo': texto.length }}>
              <span className="ua-etiqueta-pro__tinta">{texto}</span>
            </span>
          </span>
        </span>
      </span>
    </span>
  )
}
