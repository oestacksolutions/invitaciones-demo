import { useEffect, useMemo, useRef, useState } from 'react'
import { itemsBarra } from './composicion.js'
import Musica from './Musica.jsx'
import { IconoCalendario, IconoCasa, IconoFoto, IconoSobre, IconoTelefono } from './secciones/Iconos.jsx'

// Elementos fijos del tema fuera de las secciones: la barra de navegación de abajo (cinco ítems con ícono; los que no existen en el plan
// se ocultan, por ejemplo "Fotos" en Estándar) y la música de fondo (Premium y Pro, solo con assets/musica.*).
// La barra aparece recién cuando se abre la portada. Scroll suave a cada sección (instantáneo con prefers-reduced-motion) y el ítem
// activo resaltado en rosa viejo. Estilos en secciones/base.css.
const ICONOS = { casa: IconoCasa, calendario: IconoCalendario, foto: IconoFoto, sobre: IconoSobre, telefono: IconoTelefono }
const planDe = (funciones) => (funciones?.album ? 'pro' : funciones?.animaciones ? 'premium' : 'estandar')

function Barra({ tema, funciones, abierta }) {
  const plan = planDe(funciones)
  const items = useMemo(() => itemsBarra(plan), [plan])
  const [activo, setActivo] = useState(items[0]?.id)
  const fijoHasta = useRef(0) // tras tocar un ítem, ese queda activo mientras dura el desplazamiento (el pie corto no deja a "Confirmar" llegar arriba)

  // El ítem activo: el último cuya sección ya pasó el 40 % de la pantalla (al llegar al final de la página, el último)
  useEffect(() => {
    if (!abierta) return undefined
    let cuadro = 0
    const calcular = () => {
      cuadro = 0
      if (performance.now() < fijoHasta.current) return
      const alFinal = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      let id = items[0]?.id
      for (const item of items) {
        const el = document.getElementById(item.ancla)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) id = item.id
      }
      setActivo(alFinal ? items.at(-1)?.id : id)
    }
    const pedir = () => {
      if (!cuadro) cuadro = requestAnimationFrame(calcular)
    }
    calcular()
    window.addEventListener('scroll', pedir, { passive: true })
    window.addEventListener('resize', pedir)
    return () => {
      cancelAnimationFrame(cuadro)
      window.removeEventListener('scroll', pedir)
      window.removeEventListener('resize', pedir)
    }
  }, [abierta, items])

  if (!abierta) return null

  const ir = (e, ancla, id) => {
    const el = document.getElementById(ancla)
    if (!el) return
    e.preventDefault()
    fijoHasta.current = performance.now() + 1200
    setActivo(id)
    const reducido = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <nav className="ra-nav" aria-label={tema.textos.navEtiqueta}>
      {items.map(({ id, texto, icono, ancla }) => {
        const Icono = ICONOS[icono]
        return (
          <a key={id} className="ra-nav__item" href={`#${ancla}`} aria-current={activo === id ? 'true' : undefined} onClick={(e) => ir(e, ancla, id)}>
            <Icono className="ra-nav__icono" />
            <span>{tema.textos[texto]}</span>
          </a>
        )
      })}
    </nav>
  )
}

export default function Extras({ tema, funciones, abierta, musica }) {
  const conMusica = Boolean(funciones?.musica && tema.assets.musica)
  return (
    <>
      <Barra tema={tema} funciones={funciones} abierta={abierta} />
      {conMusica && <Musica src={tema.assets.musica} textos={tema.textos} abierta={abierta} control={musica} />}
    </>
  )
}
