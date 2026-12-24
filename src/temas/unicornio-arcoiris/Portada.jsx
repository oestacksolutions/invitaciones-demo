import { useEffect, useRef, useState } from 'react'
import { APERTURA_PREMIUM, APERTURA_PRO, APERTURA_SIMPLE, TEATRITO_BANDERINES, TEATRITO_SUELTOS } from './composicion.js'
import { Recorte } from './secciones/Adorno.jsx'
import Cabecera from './secciones/Cabecera.jsx'
import Escena from './secciones/Escena.jsx'
import Marco from './secciones/Marco.jsx'
import NumeroPapel from './NumeroPapel.jsx'
import './Portada.css'

// Portada.
// - Estándar (portadaAnimada false) "El teatrito de papel": un escenario de cartulina en capas, como un libro pop-up. Sobre el papel
//   crema con el marco dorado: el arcoíris al fondo, una guarda de banderines arriba, dos cortinas de papel (con CSS) recogidas con una
//   cinta a los costados, un cartel crema colgado de dos hilos dorados con la invitación y el nombre, la edad (NumeroPapel) apoyada
//   debajo, el unicornio sentado sobre las nubes, globos asomando detrás de la cortina, flores, estrellas y corazones, y "Tocá para
//   abrir". Sin animación: se funde (600 ms) al tocar, con Enter, Espacio o deslizando. Estilos en Portada.css (.ua-tt*).
// - Premium/Pro con prefers-reduced-motion muestran la portada de antes (cabecera + escena de la tapa).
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

  const teatrito = !animada // Estándar: portada propia, distinta de la tapa
  return (
    <button
      type="button"
      className={['ua-portada', teatrito && 'ua-portada--teatrito', pro && 'ua-portada--pro', conMovimiento && 'ua-portada--animada', abriendo && (conMovimiento ? 'ua-portada--abriendo' : 'ua-portada--fundido')].filter(Boolean).join(' ')}
      style={{ '--ua-fundido': `${APERTURA_SIMPLE.fundido}ms`, '--ua-total': `${apertura.total}ms`, '--ua-previa': `${pro ? APERTURA_PRO.previa : 0}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0]) + (pro && invitado ? `. ${textos.para} ${invitado.nombre}` : '')}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <Marco />
      {teatrito ? (
        <Teatrito evento={evento} tema={tema} />
      ) : (
        <span className="ua-portada__contenido">
          <Cabecera evento={evento} tema={tema} />
          <Escena evento={evento} tema={tema}>
            {pro && <GloboPara textos={textos} assets={assets} invitado={invitado} />}
          </Escena>
          <span className="ua-portada__tocar">{textos.tocar}</span>
        </span>
      )}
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

// ---- "El teatrito de papel" ----
// Cortina de papel: el borde de adentro es una onda vertical que se pinza a media altura (donde la recoge la cinta). Se dibuja con
// clip-path: polygon() en % de su propia caja, así escala con la pantalla. lado: 'i' (izquierda) o 'd' (derecha).
const bordeCortina = (lado, fase) => {
  const puntos = []
  for (let i = 0; i <= 28; i++) {
    const y = i / 28
    const pinza = 1 - 0.46 * Math.exp(-(((y - 0.56) / 0.1) ** 2))
    const x = 100 * pinza * (1 + 0.08 * Math.sin(y * Math.PI * 6 + fase))
    puntos.push(`${(lado === 'i' ? x : 100 - x).toFixed(1)}% ${(y * 100).toFixed(1)}%`)
  }
  const [esq] = lado === 'i' ? ['0%'] : ['100%']
  return `polygon(${esq} 0%, ${puntos.join(', ')}, ${esq} 100%)`
}
const CAPAS_CORTINA = [
  { ancho: 17, fase: 0.6, color: '--t-lila' },
  { ancho: 13, fase: 2.1, color: '--t-rosa' },
  { ancho: 9, fase: 3.7, color: '--t-rosa-numero' },
]
// Guarda de banderines: un hilo dorado que cae un poco en el medio y los triángulos colgados (x en % del ancho, y en % del alto de la guarda)
const N_BANDERINES = 11
const caida = (t) => 16 * t * (1 - t) // y del hilo (0 a 4) para t de 0 a 1, la misma curva del path del SVG
const posicionHilo = (t) => ({ x: t * 100, y: (caida(t) / 12) * 100 })

function Teatrito({ evento, tema }) {
  const { assets, textos } = tema
  const nombre = evento.nombres[0]
  const objeto = (recorte, clase) => (
    <span className={`ua-obj ua-tt__${clase}`} aria-hidden="true">
      <Recorte recorte={recorte} assets={assets} />
    </span>
  )
  return (
    <span className="ua-tt">
      <span className="ua-tt__fondo" aria-hidden="true">
        {objeto('arcoiris', 'arcoiris')}
        {objeto('globos', 'globos')}
      </span>
      <span className="ua-tt__piso" aria-hidden="true">
        {objeto('nubeChica', 'nube-fondo')}
        {objeto('nubeGrande', 'nube-izq')}
        {objeto('nubeChica', 'nube-der')}
        {objeto('unicornio', 'unicornio')}
        {objeto('floresIzq', 'flores-izq')}
        {objeto('floresDer', 'flores-der')}
        {TEATRITO_SUELTOS.map(({ tipo, n, x, y, ancho, giro }) => {
          const recorte = `${tipo}${n}`
          return assets[recorte] ? (
            <span key={recorte} className="ua-obj ua-tt__suelto" style={{ left: `${x}%`, top: `${y}%`, width: `${ancho}cqw`, rotate: `${giro}deg` }}>
              <Recorte recorte={recorte} assets={assets} />
            </span>
          ) : null
        })}
      </span>
      {['i', 'd'].map((lado) => (
        <span key={lado} className={`ua-tt__cortina ua-tt__cortina--${lado}`} aria-hidden="true">
          {CAPAS_CORTINA.map(({ ancho, fase, color }, i) => (
            <span key={color} className="ua-tt__capa" style={{ width: `${ancho}cqw`, zIndex: i + 1 }}>
              <span className="ua-tt__tela" style={{ clipPath: bordeCortina(lado, fase), '--ua-tela': `var(${color})` }} />
            </span>
          ))}
          {assets.cinta && <img className="ua-tt__lazo" src={assets.cinta} alt="" decoding="async" />}
        </span>
      ))}
      <span className="ua-tt__banderines" aria-hidden="true">
        <svg className="ua-tt__hilo" viewBox="0 0 100 12" preserveAspectRatio="none" focusable="false">
          <path d="M0 0Q50 8 100 0" vectorEffect="non-scaling-stroke" />
        </svg>
        {Array.from({ length: N_BANDERINES }, (_, i) => {
          const t = (i + 0.5) / N_BANDERINES
          const { x, y } = posicionHilo(t)
          const pendiente = (Math.atan(((16 * (1 - 2 * t)) / 12) * 0.12) * 180) / Math.PI
          return (
            <span key={i} className="ua-tt__banderin" style={{ left: `${x}%`, top: `${y}%`, rotate: `${pendiente.toFixed(1)}deg`, '--ua-papel': `var(${TEATRITO_BANDERINES[i % TEATRITO_BANDERINES.length]})` }}>
              <span />
            </span>
          )
        })}
      </span>
      <span className="ua-tt__pila">
        <span className="ua-tt__cartel">
          <span className="ua-tt__cartel-atras" aria-hidden="true" />
          <span className="ua-tt__colgante ua-tt__colgante--i" aria-hidden="true" />
          <span className="ua-tt__colgante ua-tt__colgante--d" aria-hidden="true" />
          <span className="ua-tt__cartel-borde">
            <span className="ua-tt__cartel-papel">
              <span className="ua-tt__invito">{textos.teInvito}</span>
              <span className="ua-tt__nombre">{nombre}</span>
            </span>
          </span>
        </span>
        <span className="ua-tt__edad">
          <NumeroPapel edad={evento.edad} tema={tema} ancho="37cqw" />
        </span>
        <span className="ua-tt__tocar">
          <Estrellita />
          {textos.tocar}
          <Estrellita />
        </span>
      </span>
    </span>
  )
}

const Estrellita = () => (
  <svg className="ua-tt__estrellita" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M12 1.5C12.9 7.6 16.4 11.1 22.5 12C16.4 12.9 12.9 16.4 12 22.5C11.1 16.4 7.6 12.9 1.5 12C7.6 11.1 11.1 7.6 12 1.5Z" />
  </svg>
)
