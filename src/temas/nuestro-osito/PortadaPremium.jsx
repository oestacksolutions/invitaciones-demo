import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { APERTURA_OSITO, GLOBO, OSITO, OSITO_PORTADA, disponerPalabra, hiloDelGlobo, pasoLetras } from './composicion.js'
import { armarPalabraConGlobo, fotosParaLetras } from './edad.js'
import { Recorte } from './secciones/Recorte.jsx'
import Tarjeta from './Tarjeta.jsx'
import './PortadaPremium.css'

// Portada Premium, "El osito infla el globo". Escena: las hojas desenfocadas y, en el centro, el osito (el mismo, espejado, de la tapa) que
// sostiene con la patita el hilo de un globo chiquito y arrugado. Al tocar (~4 s, línea de tiempo en composicion.js, APERTURA_OSITO):
//   el globo se infla con rebote y la foto se funde adentro · sube a su lugar en la palabra y el hilo se estira · las hojas se funden a
//   blanco y la tarjeta de papel se arma · las letras aparecen como contorno beige y se llenan de foto de abajo hacia arriba, una tras otra ·
//   "Nuestro osito cumple" se escribe de izquierda a derecha · el osito se desliza a su lugar · entran los datos.
// El estado final es IDÉNTICO a la tapa (Bienvenida.jsx): al terminar, la portada se quita sin saltos. Un segundo toque (pasado el doble toque,
// 400 ms) saltea la animación y va directo al estado final. Todo es CSS salvo el hilo, que un rAF redibuja entre el nudo del globo y la patita
// del osito, estén donde estén. Fases: sin clase = escena inicial, os-p--anima = animando, os-p--final = estado final.
export default function PortadaPremium({ evento, tema, onAbierta, onGesto }) {
  const { textos, assets } = tema
  const [fase, setFase] = useState('inicio') // 'inicio' | 'anima' | 'final'
  const raiz = useRef(null)
  const caja = useRef(null)
  const nudo = useRef(null)
  const pata = useRef(null)
  const trazo = useRef(null)
  const t0 = useRef(0)
  const timer = useRef(0)
  const fin = useRef(false)

  // la misma geometría que la tarjeta (Tarjeta.jsx): dónde cae el globo y cuántas letras hay
  const { piezas } = armarPalabraConGlobo(evento.edad)
  const { globo } = disponerPalabra(fotosParaLetras(piezas, evento.galeria))
  const letras = piezas.filter((p) => !p.globo).length
  const foto = fotosParaLetras(piezas, evento.galeria).find((p) => p.globo)?.foto
  const ALTO = 140
  const gx = globo.cx - globo.rx // % del ancho de la tarjeta
  const gw = globo.rx * 2
  const gy = globo.cy - globo.ry
  const gh = globo.ry * 2 + GLOBO.nudo // el globo + el nudo
  const o = OSITO_PORTADA
  const estilo = {
    '--os-escala': o.escala,
    '--os-cx': `${o.centroX}cqw`,
    '--os-cy': `${o.centroY}cqh`,
    '--os-hilo': `${o.hilo}cqw`,
    '--os-hilox': `${o.hiloX}cqw`,
    '--os-arriba': `${o.arriba}cqw`,
    '--os-gx': globo.cx,
    '--os-gy': globo.nudo.y,
    '--os-paso': `${pasoLetras(letras).toFixed(0)}ms`,
  }

  // el hilo: del nudo del globo a la patita, con la misma curva de la tarjeta, medido sobre los elementos reales (que se mueven por CSS)
  const trazar = () => {
    const r = raiz.current?.getBoundingClientRect()
    const a = nudo.current?.getBoundingClientRect()
    const b = pata.current?.getBoundingClientRect()
    const w = caja.current?.getBoundingClientRect().width
    if (!r || !a || !b || !w || !trazo.current) return
    const k = w / 100
    const p = (rc) => ({ x: rc.left + rc.width / 2 - r.left, y: rc.top + rc.height / 2 - r.top })
    trazo.current.setAttribute('d', hiloDelGlobo(p(a), p(b), k))
    trazo.current.style.strokeWidth = `${(0.55 * k).toFixed(2)}px`
  }
  useLayoutEffect(() => {
    trazar()
    const obs = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(trazar)
    obs?.observe(raiz.current)
    return () => obs?.disconnect()
  }, [fase])
  useEffect(() => {
    if (fase !== 'anima') return undefined
    let id = requestAnimationFrame(function paso() {
      trazar()
      id = requestAnimationFrame(paso)
    })
    return () => cancelAnimationFrame(id)
  }, [fase])
  useEffect(() => () => clearTimeout(timer.current), [])

  const terminar = (ms) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      if (fin.current) return
      fin.current = true
      onAbierta?.()
    }, ms)
  }
  const tocar = () => {
    if (fase === 'inicio') {
      onGesto?.() // dentro del gesto: acá arranca la música
      t0.current = performance.now()
      setFase('anima')
      terminar(APERTURA_OSITO.total)
    } else if (fase === 'anima' && performance.now() - t0.current > APERTURA_OSITO.ignorarToque) {
      // el segundo toque saltea: estado final (idéntico a la tapa) y se quita la portada
      setFase('final')
      terminar(APERTURA_OSITO.salto)
    }
  }
  const inicio = useRef(null)
  const alEmpezarToque = (e) => {
    inicio.current = e.touches[0]
  }
  const alTerminarToque = (e) => {
    const desde = inicio.current
    inicio.current = null
    if (!desde || fase !== 'inicio') return
    const hasta = e.changedTouches[0]
    if (Math.hypot(hasta.clientX - desde.clientX, hasta.clientY - desde.clientY) > 40) tocar()
  }

  return (
    <button
      ref={raiz}
      type="button"
      className={['os-portada', 'os-portada--premium', fase === 'anima' && 'os-p--anima', fase === 'final' && 'os-p--final'].filter(Boolean).join(' ')}
      style={estilo}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0])}
      onClick={tocar}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <span className="os-p-fondo" aria-hidden="true" />
      <span className="os-p-caja" ref={caja}>
        <Tarjeta evento={evento} tema={tema} modo="portada" />
        <svg className="os-p-hilo" aria-hidden="true" focusable="false">
          <path ref={trazo} />
        </svg>
        {/* el globo: afuera sube (outer), adentro se infla (cuerpo). Su nudo (marcador) es donde nace el hilo. */}
        <span className="os-p-globo" aria-hidden="true" style={{ left: `${gx}%`, width: `${gw}%`, top: `${(gy / ALTO) * 100}%`, height: `${(gh / ALTO) * 100}%`, '--os-nudo': `${((globo.nudo.x - globo.cx) / gw) * 100 + 50}%` }}>
          <span className="os-p-globo__cuerpo" style={{ height: `${((globo.ry * 2) / gh) * 100}%` }}>
            <svg className="os-p-globo__arrugado" viewBox="0 0 100 113" focusable="false">
              <path d="M50 4C70 4 91 18 93 44C95 66 80 88 63 104C58 109 54 111 50 111C46 111 42 109 37 104C20 88 5 66 7 44C9 18 30 4 50 4Z" />
              <path d="M30 30C38 36 40 44 36 54M66 26C60 36 62 46 70 52M40 74C48 70 56 72 62 80M50 16C54 24 52 30 46 34" />
            </svg>
            <span className="os-p-globo__lleno">
              {assets[foto] && <img className="os-p-globo__foto" src={assets[foto]} alt="" decoding="async" />}
            </span>
          </span>
          <span className="os-p-globo__nudo" />
          <span className="os-p-globo__marca" ref={nudo} />
        </span>
        <span className="os-p-osito" aria-hidden="true" style={{ left: `${OSITO.x}%`, top: `${(OSITO.y / ALTO) * 100}%`, width: `${OSITO.ancho}%`, '--os-pata-x': `${OSITO.pata.x * 100}%`, '--os-pata-y': `${OSITO.pata.y * 100}%` }}>
          <span className="os-p-osito__espejo">
            <Recorte recorte="osito" assets={assets} />
          </span>
          <span className="os-p-osito__pata" ref={pata} />
        </span>
      </span>
      <span className="os-p-tocar">{textos.tocarInflar}</span>
    </button>
  )
}
