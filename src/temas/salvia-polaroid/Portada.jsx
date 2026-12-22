import { useEffect, useRef, useState } from 'react'
import { APERTURA_PREMIUM, APERTURA_PRO, APERTURA_SIMPLE, LACRE_EN_ABIERTO, LACRE_EN_CERRADO } from './composicion.js'
import { Recorte } from './secciones/Adorno.jsx'
import Collage from './secciones/Collage.jsx'
import Monograma from './secciones/Monograma.jsx'
import './Portada.css'

// Portada.
// - Estándar: papel blanco con acuarela salvia, ramos en dos esquinas, el monograma en arco, "Querido invitado", el sobre cerrado y
//   "Tocá para abrir". Se funde (600 ms) al tocar, con Enter, Espacio o deslizando.
// - Premium y Pro (funciones.portadaAnimada) "El sobre se abre": la misma portada con el sobre flotando y el lacre aparte. Al tocar, Enter,
//   Espacio o deslizar hacia arriba (~3,6 s): el lacre brilla y viaja a la punta de la solapa, el sobre cerrado se funde en el abierto, la
//   tarjeta "Save the date" sube de adentro, la escena se reacomoda a la tapa (el sobre vuelve a su lugar), la polaroid cae girando, la cinta se
//   estira y la tarjeta de nombres se desliza. Termina en la tapa idéntica a la de Estándar. Con prefers-reduced-motion: fundido de 600 ms.
// - Pro (además funciones.invitadoPersonal) "Con tu nombre": el sobre viene atado con dos cintas y el moño sobre el lacre, y en el frente "Para {nombre}" (o "Para vos")
//   se escribe a mano al cargar. Al tocar el moño se desata y las cintas se van (0,6 s) y sigue la secuencia de Premium (total 4,2 s).
// Antes de empezar se miden (una vez) las posiciones del sobre, la tarjeta, el lacre y la acuarela para que cada pieza llegue exacta a su lugar;
// la animación en sí es solo CSS (transform, opacity y filter).
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento
const px = (n) => `${n.toFixed(2)}px`

export default function Portada({ evento, tema, funciones, onAbierta, onGesto, invitado }) {
  const [abriendo, setAbriendo] = useState(false)
  const [desatando, setDesatando] = useState(false) // Pro: el moño se desata antes de seguir con la apertura de Premium
  const [medidas, setMedidas] = useState(null)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const previa = useRef(0)
  const raiz = useRef(null)
  const capa = useRef(null)
  const cerrado = useRef(null)
  const lacre = useRef(null)
  const acuarela = useRef(null)
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const iniciales = evento.iniciales ?? [a?.[0], b?.[0]]
  const animada = Boolean(funciones?.portadaAnimada)
  const pro = animada && Boolean(funciones?.invitadoPersonal)
  const destinatario = invitado?.nombre ?? textos.paraVos
  const reducido = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  useEffect(
    () => () => {
      clearTimeout(timer.current)
      clearTimeout(previa.current)
    },
    [],
  )

  // posiciones del sobre, la tarjeta, el lacre y la acuarela: de dónde salen (portada) y adónde llegan (tapa)
  const medir = () => {
    const sob = capa.current?.querySelector('.sp-obj--sobreAbierto')
    const fec = capa.current?.querySelector('.sp-obj--tarjetaFecha')
    if (!raiz.current || !sob || !fec || !cerrado.current || !lacre.current || !acuarela.current) return null
    const r = raiz.current.getBoundingClientRect()
    const rel = (el) => {
      const q = el.getBoundingClientRect()
      return { x: q.left - r.left, y: q.top - r.top, w: q.width, h: q.height }
    }
    const caja = (el) => ({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight })
    const centro = (o) => ({ x: o.x + o.w / 2, y: o.y + o.h / 2 })
    const E = caja(sob) // sobre abierto, en su lugar de la tapa
    const F = caja(fec)
    const C = rel(cerrado.current) // sobre cerrado de la portada
    const s0 = C.w / E.w
    const Ec = centro(E)
    const c0 = { x: C.x + C.w / 2, y: C.y + C.h - (E.h * s0) / 2 } // el sobre abierto, con la base sobre la del cerrado
    const Fc = centro(F)
    const f0 = { x: c0.x, y: c0.y + s0 * E.h * 0.08 } // la tarjeta nace en la boca del sobre, centrada
    const L = rel(lacre.current)
    const Lc = centro(L)
    const punta = { x: E.x + LACRE_EN_ABIERTO.x * E.w, y: E.y + LACRE_EN_ABIERTO.y * E.h } // la punta de la solapa, en la tapa
    const puntaInicial = { x: c0.x + s0 * (punta.x - Ec.x), y: c0.y + s0 * (punta.y - Ec.y) }
    const ancho = LACRE_EN_ABIERTO.ancho * E.w
    const A = rel(acuarela.current)
    const Ac = centro(A)
    const W = capa.current.offsetWidth
    const af = { w: 1.24 * W, x: -0.12 * W, y: -0.04 * W }
    const afc = { x: af.x + af.w / 2, y: af.y + (af.w * A.h) / A.w / 2 }
    return {
      '--sp-dx': px(c0.x - Ec.x),
      '--sp-dy': px(c0.y - Ec.y),
      '--sp-s0': s0.toFixed(4),
      '--sp-fx': px(f0.x - Fc.x),
      '--sp-fy': px(f0.y - Fc.y),
      '--sp-l1x': px(puntaInicial.x - Lc.x),
      '--sp-l1y': px(puntaInicial.y - Lc.y),
      '--sp-l1s': ((ancho * s0) / L.w).toFixed(4),
      '--sp-l2x': px(punta.x - Lc.x),
      '--sp-l2y': px(punta.y - Lc.y),
      '--sp-l2s': (ancho / L.w).toFixed(4),
      '--sp-ax': px(afc.x - Ac.x),
      '--sp-ay': px(afc.y - Ac.y),
      '--sp-as': (af.w / A.w).toFixed(4),
    }
  }

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.() // dentro del gesto: acá arranca la música
    const animar = animada && !reducido()
    if (animar) setMedidas(medir())
    if (animar && pro) {
      // Pro: primero se desata el moño (el sobre queda quieto, ya medido) y después sigue la apertura de Premium
      setDesatando(true)
      previa.current = setTimeout(() => setAbriendo(true), APERTURA_PRO.previa)
      timer.current = setTimeout(onAbierta, APERTURA_PRO.total)
      return
    }
    setAbriendo(true)
    timer.current = setTimeout(onAbierta, animar ? APERTURA_PREMIUM.total : APERTURA_SIMPLE.fundido)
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
    if (animada) {
      // la portada animada pide deslizar hacia arriba
      if (-dy > SALTO_DESLIZAR && -dy > Math.abs(dx)) abrir()
    } else if (Math.hypot(dx, dy) > SALTO_DESLIZAR) abrir()
  }

  const clases = ['sp-portada', animada ? 'sp-portada--animada' : abriendo && 'sp-portada--fundido', pro && 'sp-portada--pro', pro && desatando && 'sp-portada--desatando', animada && abriendo && 'sp-portada--abriendo'].filter(Boolean).join(' ')

  return (
    <button
      ref={raiz}
      type="button"
      className={clases}
      style={{ '--sp-fundido': `${APERTURA_SIMPLE.fundido}ms`, ...medidas }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`) + (pro ? `. ${textos.para} ${destinatario}` : '')}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      {assets.acuarelaSalvia && <img ref={acuarela} className="sp-portada__acuarela" src={assets.acuarelaSalvia} alt="" aria-hidden="true" />}
      {assets.ramoEsquinaSup && <img className="sp-portada__ramo sp-portada__ramo--sup" src={assets.ramoEsquinaSup} alt="" aria-hidden="true" width="640" height="931" />}
      {assets.ramoEsquinaInf && <img className="sp-portada__ramo sp-portada__ramo--inf" src={assets.ramoEsquinaInf} alt="" aria-hidden="true" width="620" height="898" />}
      {animada && (
        <span className="sp-portada__piezas" ref={capa} aria-hidden="true">
          <Collage evento={evento} tema={tema} portada />
        </span>
      )}
      <span className="sp-portada__centro">
        <Monograma iniciales={iniciales} clase="sp-monograma--portada" />
        <span className="sp-portada__querido">{textos.querido}</span>
        <span className="sp-portada__texto">{textos.invitacionEspecial}</span>
        {assets.sobreCerrado && (
          <span className="sp-portada__escena" aria-hidden="true">
            <span className="sp-portada__sobre">
              {assets.sobreCerradoSombra && <img className="sp-portada__sombra" src={assets.sobreCerradoSombra} alt="" width="840" height="623" />}
              <img ref={cerrado} className="sp-portada__sobre-img" src={assets.sobreCerrado} alt="" width="760" height="543" decoding="async" />
            </span>
            {animada && assets.lacreDorado && (
              <img
                ref={lacre}
                className="sp-portada__lacre"
                src={assets.lacreDorado}
                alt=""
                width="260"
                height="258"
                style={{ left: `${(LACRE_EN_CERRADO.x - LACRE_EN_CERRADO.ancho / 2) * 100}%`, top: `${LACRE_EN_CERRADO.y * 100}%`, marginTop: `${(-LACRE_EN_CERRADO.ancho / 2) * (258 / 260) * 100}%`, width: `${LACRE_EN_CERRADO.ancho * 100}%` }}
                decoding="async"
              />
            )}
            {pro && (
              <span className="sp-pro-atado" aria-hidden="true">
                <i className="sp-pro-cinta sp-pro-cinta--v" />
                <i className="sp-pro-cinta sp-pro-cinta--h" />
                <span className="sp-pro-mono">
                  <Recorte recorte="mono" assets={assets} />
                </span>
                <span className="sp-pro-para">
                  <span className="sp-pro-escribe">
                    {textos.para} {destinatario}
                  </span>
                </span>
              </span>
            )}
          </span>
        )}
        <span className="sp-portada__tocar">{textos.tocar}</span>
      </span>
    </button>
  )
}
