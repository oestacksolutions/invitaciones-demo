import { useEffect, useRef, useState } from 'react'
import { APERTURA_PREMIUM, APERTURA_PRO, APERTURA_SIMPLE, POSTAL_ESTRELLAS } from './composicion.js'
import { Recorte } from './secciones/Adorno.jsx'
import Cabecera from './secciones/Cabecera.jsx'
import Escena from './secciones/Escena.jsx'
import { horaCorta } from './secciones/hora.js'
import './Portada.css'

// Portada.
// - Estándar (portadaAnimada false) "La postal del cielo": una postal de correo aéreo (borde de rayas, estampilla con la foto, matasellos,
//   la invitación, el nombre y la fecha, la hora y el lugar) sobre un cielo de acuarela con nubes en tres profundidades, estrellas, una
//   estela punteada con rulo que termina en el osito aviador, y "Tocá para abrir". Sin animación: se funde (600 ms) al tocar, con Enter,
//   Espacio o deslizando. Estilos en Portada.css (.oa-pp*).
// - Premium/Pro con prefers-reduced-motion muestran la portada de antes (escena + cabecera de la tapa).
// - Premium (funciones.portadaAnimada) "Despega el avión": al principio
//   solo hay papel lavanda con una acuarela de cielo, tres nubes que se desplazan muy lento y estrellas que titilan; el osito aviador
//   cruza la pantalla de izquierda a derecha arrastrando con una cuerdita un cartel de tela que dice "¡Tocá para abrir!" (loop de
//   ~6 s con un leve sube y baja). Al tocar, Enter, Espacio o deslizar hacia arriba (~3,4 s): el avión acelera y sale por arriba a la
//   derecha dejando una estela punteada, el cartel se suelta y cae girando, las nubes se corren hacia los costados como un telón,
//   la foto aparece (scale 0,9 → 1 y de borrosa a nítida), el osito entra volando hasta su lugar de la tapa con un rebote, el nombre
//   se escribe, "1 añito" hace pop y aparece la flechita; y la portada se funde en la tapa. Todo es CSS (transform, opacity, filter,
//   clip-path): ver secciones/premium.css. Con prefers-reduced-motion: fundido de 600 ms y nada animándose.
// - Pro (además funciones.invitadoPersonal) "Un globo con tu nombre": el mismo cielo (acuarela, nubes a la deriva, estrellas), sin el avión
//   del loop. El osito del globo baja despacio desde arriba hasta el centro (~1,5 s) y queda flotando; de la canasta cuelga, con dos
//   hilos, un cartel de tela con "Para" y el nombre del invitado, que se escribe de izquierda a derecha ("¡Para vos!" sin código o con
//   un código que no existe). Al tocar el cartel se suelta y cae girando, el globo sube y sale por arriba, y entra el avión para seguir la
//   apertura de Premium (APERTURA_PRO, ~4,2 s). Con prefers-reduced-motion: fundido de 600 ms y el cartel quieto con el nombre fijo.
//   Estilos en secciones/pro.css.
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function Portada({ evento, tema, funciones, onAbierta, onGesto, invitado }) {
  const [abriendo, setAbriendo] = useState(false)
  const [salida, setSalida] = useState({ px: 0, x: 40, y: 30 }) // dónde estaba el avión al tocar (px y % de la portada): de ahí sale
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const raiz = useRef(null)
  const vuelo = useRef(null)
  const { textos, assets } = tema
  const animada = Boolean(funciones?.portadaAnimada)
  const reducido = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  // con movimiento reducido la portada animada se comporta como la simple
  const [conMovimiento] = useState(() => animada && !reducido())
  const pro = animada && Boolean(funciones?.invitadoPersonal)
  const postal = !animada // Estándar: portada propia, distinta de la tapa
  const apertura = pro ? APERTURA_PRO : APERTURA_PREMIUM

  useEffect(() => () => clearTimeout(timer.current), [])

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.() // dentro del gesto: acá arranca la música
    if (conMovimiento && vuelo.current && raiz.current) {
      // el avión sale desde donde esté ahora (el loop ya no cuenta)
      const v = vuelo.current.getBoundingClientRect()
      const r = raiz.current.getBoundingClientRect()
      setSalida({ px: Math.round(v.left - r.left), x: pro ? 34 : ((v.left - r.left + v.width * 0.8) / r.width) * 100, y: ((v.top - r.top + v.height / 2) / r.height) * 100 })
    }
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
      ref={raiz}
      type="button"
      className={['oa-portada', postal && 'oa-portada--postal', pro && 'oa-portada--pro', conMovimiento && 'oa-portada--animada', abriendo && (conMovimiento ? 'oa-portada--abriendo' : 'oa-portada--fundido')].filter(Boolean).join(' ')}
      style={{ '--oa-fundido': `${APERTURA_SIMPLE.fundido}ms`, '--oa-total': `${apertura.total}ms`, '--oa-previa': `${pro ? APERTURA_PRO.previa : 0}ms`, '--oa-salida': `${salida.px}px` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0]) + (pro && invitado ? `. ${textos.para} ${invitado.nombre}` : '')}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      {(conMovimiento || pro) && <span className="oa-portada__cielo" aria-hidden="true" />}
      {postal ? (
        <Postal evento={evento} tema={tema} />
      ) : (
        <span className="oa-portada__contenido">
          <Escena tema={tema} conNube3={conMovimiento} />
          <Cabecera evento={evento} tema={tema} />
          {!conMovimiento && !pro && <span className="oa-portada__tocar">{textos.tocar}</span>}
        </span>
      )}
      {pro && <GloboPara textos={textos} assets={assets} invitado={invitado} />}
      {pro && <span className="oa-portada__tocar oa-portada__tocar--pro">{textos.tocar}</span>}
      {conMovimiento && (
        <>
          {abriendo && (
            <svg className="oa-estela" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path className="oa-estela__linea" d={`M${salida.x} ${salida.y} C ${salida.x + 25} ${salida.y - 2}, ${salida.x + 55} ${salida.y - 12}, 110 -12`} />
            </svg>
          )}
          <span className="oa-vuelo" ref={vuelo} aria-hidden="true">
            <span className="oa-vuelo__bob">
              {!pro && (
                <>
                  <span className="oa-cartel">
                    <span className="oa-cartel__tela">
                      <span className="oa-cartel__texto">{textos.tocarCartel}</span>
                    </span>
                  </span>
                  <svg className="oa-cuerda" viewBox="0 0 40 10" preserveAspectRatio="none" focusable="false">
                    <path d="M0 5 Q 20 9 40 4" />
                  </svg>
                </>
              )}
              <span className="oa-vuelo__avion">
                <Recorte recorte="ositoAvion" assets={assets} />
              </span>
            </span>
          </span>
        </>
      )}
    </button>
  )
}

// El globo con el osito y, colgando de dos hilos, el cartel de tela. El nombre va en una sola línea: la letra baja con el largo
// (--oa-largo, en letras) y el texto se "escribe" con un clip-path de izquierda a derecha (ver pro.css).
function GloboPara({ textos, assets, invitado }) {
  const nombre = invitado?.nombre
  const texto = nombre ?? textos.paraVosCompleto
  return (
    <span className="oa-globo-pro" aria-hidden="true">
      <span className="oa-globo-pro__baja">
        <span className="oa-globo-pro__flota">
          <span className="oa-globo-pro__globo">
            <Recorte recorte="ositoGlobo" assets={assets} />
          </span>
          <svg className="oa-hilos" viewBox="0 0 62 8" preserveAspectRatio="none" focusable="false">
            <path d="M25 0 L8 8 M37 0 L54 8" />
          </svg>
          <span className="oa-cartel-pro">
            <span className="oa-cartel-pro__papel">
              {nombre && <span className="oa-cartel-pro__para">{textos.para}</span>}
              <span className="oa-cartel-pro__nombre" style={{ '--oa-largo': texto.length }}>
                <span className="oa-cartel-pro__tinta">{texto}</span>
              </span>
            </span>
          </span>
        </span>
      </span>
    </span>
  )
}

// ---- "La postal del cielo" ----
const fechaCorta = (fecha) => {
  const [a, m, d] = fecha.split('-')
  return `${d}.${m}.${a.slice(-2)}`
}
const fechaDireccion = (fecha) => {
  const [a, m, d] = fecha.split('-').map(Number)
  const t = new Date(a, m - 1, d).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', '')
  return t.charAt(0).toUpperCase() + t.slice(1)
}

// Matasellos: dos círculos de línea fina y, por abajo, el texto en arco ("1 AÑITO · 03.07.27", textPath). El id del arco es único
// por portada (solo hay una a la vez).
function Matasellos({ texto }) {
  return (
    <svg className="oa-pp__matasellos" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <path id="oa-pp-arco" d="M11 50 A39 39 0 0 0 89 50" />
      </defs>
      <circle cx="50" cy="50" r="47" />
      <circle cx="50" cy="50" r="29" />
      <text>
        <textPath href="#oa-pp-arco" startOffset="50%" textAnchor="middle">
          {texto}
        </textPath>
      </text>
    </svg>
  )
}

function Postal({ evento, tema }) {
  const { assets, textos } = tema
  const nombre = evento.nombres[0]
  const etiqueta = evento.edad === 1 ? textos.anito : textos.anitos
  const objeto = (recorte, clase) => (
    <span className={`oa-obj oa-pp__${clase}`}>
      <Recorte recorte={recorte} assets={assets} />
    </span>
  )
  return (
    <span className="oa-pp">
      <span className="oa-pp__cielo" aria-hidden="true" />
      <span className="oa-pp__fondo" aria-hidden="true">
        {objeto('nube3', 'nube3')}
        {objeto('nube2', 'nube2')}
        {POSTAL_ESTRELLAS.map(({ n, x, y, ancho }) =>
          assets[`estrella${n}`] ? (
            <span key={n} className="oa-obj oa-pp__estrella" style={{ left: `${x}%`, top: `${y}%`, width: `${ancho}cqw` }}>
              <Recorte recorte={`estrella${n}`} assets={assets} />
            </span>
          ) : null,
        )}
        <svg className="oa-pp__estela" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
          <path d="M-3 96 C 6 92, 4 60, 8 38 C 11 24, 15 20, 22 17 C 30 13, 40 17, 36 24 C 32 31, 21 26, 28 17 C 34 9, 54 9, 71 13" vectorEffect="non-scaling-stroke" />
        </svg>
        {objeto('ositoAvion', 'avion')}
        {objeto('ositoGlobo', 'globo')}
      </span>
      <span className="oa-pp__centro">
        <span className="oa-pp__postal">
          <span className="oa-pp__papel">
            <span className="oa-pp__izq">
              <span className="oa-pp__invito">{textos.teInvito}</span>
              <span className="oa-pp__nombre">{nombre}</span>
              <span className="oa-pp__direccion">
                <span>{fechaDireccion(evento.fecha)}</span>
                <span>{textos.aLas.replace('{hora}', horaCorta(evento.recepcion.hora))}</span>
                <span>{evento.recepcion.lugar}</span>
              </span>
            </span>
            <span className="oa-pp__der">
              <span className="oa-pp__estampilla">
                <span className="oa-pp__foto">{assets.foto1 && <img src={assets.foto1} alt="" width="800" height="1001" decoding="async" />}</span>
              </span>
              <Matasellos texto={`${evento.edad} ${etiqueta.toUpperCase()} · ${fechaCorta(evento.fecha)}`} />
              <span className="oa-pp__via">{textos.viaAerea}</span>
            </span>
          </span>
        </span>
        <span className="oa-pp__tocar">
          {textos.tocar}
          <svg className="oa-pp__flecha" viewBox="0 0 28 16" aria-hidden="true" focusable="false">
            <path d="M3 2 L11 8 L3 14" />
            <path d="M13 2 L21 8 L13 14" />
          </svg>
        </span>
      </span>
      <span className="oa-pp__frente" aria-hidden="true">
        {objeto('nube1', 'nube1')}
      </span>
    </span>
  )
}
