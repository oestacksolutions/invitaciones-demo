import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { APERTURA_PREMIUM, APERTURA_PRO, APERTURA_SIMPLE, PORTADA_BRILLOS, PORTADA_RAMOS, TARJETA_BRILLOS } from './composicion.js'
import { Recorte } from './secciones/Adorno.jsx'
import Encabezado from './secciones/Encabezado.jsx'
import { Corazon, Estrellita } from './secciones/Iconos.jsx'
import './Portada.css'

// Portada.
// - Estándar (portadaAnimada false) "La tarjetita": papel crema con un ramo en dos esquinas, corazoncitos y estrellitas quietos, una tarjeta
//   cuadrada con mancha rosa detrás, corona de ramas y el moño arriba, con "Te invito a mi cumple", el nombre, la edad y la fecha corta, y
//   "Tocá para abrir" debajo. Sin animación: se funde (600 ms) al tocar, con Enter, Espacio o deslizando.
// - Premium/Pro con prefers-reduced-motion muestran la portada simple de antes: el bloque del Encabezado sobre el papel crema.
// - Premium (funciones.portadaAnimada) "Se pegan las fotos": al principio solo hay papel crema con un ramo arriba a la izquierda y otro
//   abajo a la derecha, corazoncitos y estrellitas que titilan, "¡Festejemos!" escrito en el medio y "Tocá para abrir" que respira. Al
//   tocar, Enter, Espacio o deslizar hacia arriba (~3,6 s): los ramos se corren hacia afuera y se desvanecen, "¡Festejemos!" sube a su
//   lugar, la polaroid grande cae girando y rebota, después la chica, las cintas washi se pegan (scaleX), el sello cae y rebota, el moño
//   se balancea, el nombre aparece, "el primer cumple de Martina" se escribe (clip-path), la línea se dibuja y suben la fecha y los datos;
//   al final la portada se funde en la tapa y se quita. Es el mismo Encabezado de Estándar: las animaciones son CSS (transform, opacity,
//   clip-path; ver secciones/premium.css) sobre sus piezas. Con prefers-reduced-motion se comporta como la de Estándar.
// - Pro hereda la de Premium hasta que se haga la propia ("Un sobre con tu nombre").
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function Portada({ evento, tema, funciones, onAbierta, onGesto, invitado }) {
  const [abriendo, setAbriendo] = useState(false)
  const [subida, setSubida] = useState(0) // px que sube "¡Festejemos!" desde el medio de la portada hasta su lugar
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const raiz = useRef(null)
  const { textos, assets } = tema
  const animada = Boolean(funciones?.portadaAnimada)
  const pro = animada && Boolean(funciones?.invitadoPersonal)
  const apertura = pro ? APERTURA_PRO : APERTURA_PREMIUM
  const nombreInvitado = invitado?.nombre ?? textos.paraVos // sin código o con un código que no existe: "Para vos"
  const saludo = pro && invitado ? textos.hola.replace('{nombre}', invitado.nombre) : undefined
  // con movimiento reducido la portada animada se comporta como la simple
  const [conMovimiento] = useState(() => animada && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => () => clearTimeout(timer.current), [])

  // "¡Festejemos!" arranca en el medio de la portada: se mide cuánto le falta para llegar a su lugar
  useLayoutEffect(() => {
    if (!conMovimiento || !raiz.current) return
    const r = raiz.current.getBoundingClientRect()
    const f = raiz.current.querySelector('.ra-enc__festejemos')?.getBoundingClientRect()
    if (f) setSubida(Math.round(r.top + r.height * 0.42 - (f.top + f.height / 2)))
  }, [conMovimiento])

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

  const tarjeta = !animada // Estándar: portada propia, distinta del encabezado
  const clases = ['ra-portada', tarjeta && 'ra-portada--tarjeta', pro && 'ra-portada--pro', conMovimiento && 'ra-portada--animada', abriendo && (conMovimiento ? 'ra-portada--abriendo' : 'ra-portada--fundido')]
  return (
    <button
      ref={raiz}
      type="button"
      className={clases.filter(Boolean).join(' ')}
      style={{ '--ra-fundido': `${APERTURA_SIMPLE.fundido}ms`, '--ra-total': `${apertura.total}ms`, '--ra-salida': `${apertura.salida}ms`, '--ra-previa': `${pro ? APERTURA_PRO.previa : 0}ms`, '--ra-hola-extra': saludo && saludo.length > 14 ? '48px' : '0px', '--ra-subida': `${subida}px` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0]) + (pro ? `. ${textos.para} ${nombreInvitado}` : '')}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      {tarjeta ? (
        <Tarjetita evento={evento} textos={textos} assets={assets} />
      ) : (
        <span className="ra-portada__contenido">
          <Encabezado evento={evento} tema={tema} saludo={saludo} />
          <span className="ra-portada__tocar">{textos.tocar}</span>
        </span>
      )}
      {pro && <Sobre textos={textos} assets={assets} nombre={nombreInvitado} />}
      {conMovimiento && (
        <span className="ra-portada__extra" aria-hidden="true">
          {PORTADA_RAMOS.map(({ recorte, lado, ancho }) => (
            <span key={recorte} className={`ra-pramo ra-pramo--${lado}`} style={{ width: `${ancho}%` }}>
              <span className="ra-pramo__giro">
                <Recorte recorte={recorte} assets={assets} />
              </span>
            </span>
          ))}
          {PORTADA_BRILLOS.map(({ tipo, x, y, tam, retraso }, i) => {
            const Dibujo = tipo === 'corazon' ? Corazon : Estrellita
            return (
              <span key={i} className={`ra-brillo ra-brillo--${tipo}`} style={{ left: `${x}%`, top: `${y}%`, width: tam, '--ra-retraso': `${retraso}ms` }}>
                <Dibujo />
              </span>
            )
          })}
        </span>
      )}
    </button>
  )
}

// El sobre de la portada Pro, hecho con CSS y SVG: el cuerpo con borde fino rosa y sombra suave, la solapa triangular (dos copias: la cerrada,
// que se levanta, y la abierta, que queda detrás de la polaroid), el ramito apoyado sobre la solapa, el moño debajo y la dirección escrita
// a mano en el frente ("Para" y el nombre en Allura, que se escribe de izquierda a derecha al cargar). La polaroid con foto-1 asoma por arriba al abrir.
function Sobre({ textos, assets, nombre }) {
  const solapa = (
    <svg className="ra-sobre__solapa-dibujo" viewBox="0 0 100 52" preserveAspectRatio="none" focusable="false">
      <path d="M0.6 0.6H99.4L50 51.4Z" />
    </svg>
  )
  return (
    <span className="ra-sobre" aria-hidden="true">
      <span className="ra-sobre__fondo" />
      <span className="ra-sobre__solapa ra-sobre__solapa--abierta">{solapa}</span>
      <span className="ra-sobre__polaroid">
        {assets.polaroidMarco && <img className="ra-sobre__marco" src={assets.polaroidMarco} alt="" width="600" height="720" />}
        {assets.foto1 && <img className="ra-sobre__foto" src={assets.foto1} alt="" />}
      </span>
      <span className="ra-sobre__frente">
        <span className="ra-sobre__direccion">
          <span className="ra-sobre__para">{textos.para}</span>
          <span className="ra-sobre__nombre" style={{ '--ra-largo': Math.max(nombre.length, 6) }}>
            <span className="ra-sobre__tinta">{nombre}</span>
          </span>
        </span>
      </span>
      <span className="ra-sobre__solapa ra-sobre__solapa--cerrada">{solapa}</span>
      {assets.ramito && (
        <span className="ra-sobre__ramito">
          <Recorte recorte="ramito" assets={assets} />
        </span>
      )}
      {assets.mono && (
        <span className="ra-sobre__mono">
          <Recorte recorte="mono" assets={assets} />
        </span>
      )}
    </span>
  )
}

// "La tarjetita": todo es decorativo salvo los textos; los ramos y los brillos quedan detrás de la tarjeta y no se mueven.
const fechaCorta = (fecha) => {
  const [a, m, d] = fecha.split('-')
  return `${d}.${m}.${a.slice(-2)}`
}

function Tarjetita({ evento, textos, assets }) {
  const nombre = evento.nombres.join(' y ')
  return (
    <span className="ra-tj">
      <span className="ra-tj__fondo" aria-hidden="true">
        {[['ramoEsquina', 'a'], ['ramoEsquina2', 'b']].map(([recorte, lado]) => (
          <span key={recorte} className={`ra-tj__ramo ra-tj__ramo--${lado}`}>
            <span className="ra-tj__giro">
              <Recorte recorte={recorte} assets={assets} />
            </span>
          </span>
        ))}
        {TARJETA_BRILLOS.map(({ tipo, x, y, tam }, i) => {
          const Dibujo = tipo === 'corazon' ? Corazon : Estrellita
          return (
            <span key={i} className={`ra-tj__brillo ra-tj__brillo--${tipo}`} style={{ left: `${x}%`, top: `${y}%`, width: tam }}>
              <Dibujo />
            </span>
          )
        })}
      </span>
      <span className="ra-tj__centro">
        <span className="ra-tj__tarjeta">
          {assets.manchaRosa && <span className="ra-tj__mancha" style={{ backgroundImage: `url(${assets.manchaRosa})` }} aria-hidden="true" />}
          <span className="ra-tj__papel">
            {assets.ramasPar && (
              <span className="ra-tj__corona" aria-hidden="true">
                <Recorte recorte="ramasPar" assets={assets} sombra={false} />
              </span>
            )}
            <span className="ra-tj__texto">
              <span className="ra-tj__invito">{textos.teInvito}</span>
              <span className="ra-tj__nombre">{nombre}</span>
              <span className="ra-tj__edad">
                <span className="ra-tj__cifra">{evento.edad}</span>
                <span className="ra-tj__anito">{Number(evento.edad) === 1 ? textos.anito : textos.anitos}</span>
              </span>
              <span className="ra-tj__fecha">{fechaCorta(evento.fecha)}</span>
            </span>
          </span>
          {assets.mono && (
            <span className="ra-tj__mono" aria-hidden="true">
              <Recorte recorte="mono" assets={assets} />
            </span>
          )}
        </span>
        <span className="ra-tj__tocar">
          {textos.tocar}
          <Corazon />
        </span>
      </span>
    </span>
  )
}
