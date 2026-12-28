import { IconoCampana, IconoCotillon, IconoRegalito, IconoTorta, IconoVela } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

// "Así va a ser la fiesta": cada ítem de evento.programa como "dato | detalle": la hora grande en Lora a la izquierda, la línea vertical
// fina y, a la derecha, el título en mayúsculas chicas con un ícono de línea fina rosa y la descripción. El ícono sale de
// evento.programa[i].icono o se deduce del título. Adorno: la torta chica. Con funciones.animaciones cada ítem aparece en orden, con su línea
// que se dibuja y su ícono que se traza.
const ICONOS = { torta: IconoTorta, vela: IconoVela, campana: IconoCampana, regalito: IconoRegalito, cotillon: IconoCotillon }
const deducir = (texto = '') => {
  const t = texto.toLowerCase()
  if (/torta|pastel|soplar/.test(t)) return 'torta'
  if (/vela/.test(t)) return 'vela'
  if (/lleg|bienvenid|recib|merienda|comida|almuerzo|cena|plato/.test(t)) return 'campana'
  if (/sorpresa|regalo|recuerdo|souvenir/.test(t)) return 'regalito'
  return 'cotillon'
}

export default function Programa({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const items = (evento.programa ?? []).slice(0, 6)
  return (
    <Seccion funciones={funciones} clase="fl-programa" id="fl-programa">
      {assets.torta && <img className="fl-torta-mini" src={assets.torta} alt="" width="480" height="621" loading="lazy" decoding="async" aria-hidden="true" />}
      <h2 className="fl-titulo">{textos.programa}</h2>
      <ol className="fl-filas fl-prog">
        {items.map((item) => {
          const Icono = ICONOS[item.icono] ?? ICONOS[deducir(item.texto)]
          return (
            <li key={`${item.hora}-${item.texto}`} className="fl-fila" data-aparece>
              <p className="fl-fila__dato fl-prog__hora">{item.hora}</p>
              <div className="fl-fila__detalle">
                <p className="fl-prog__titulo">
                  <Icono className="fl-prog__icono" />
                  <span>{item.texto}</span>
                </p>
                {item.descripcion && <p className="fl-prog__desc">{item.descripcion}</p>}
              </div>
            </li>
          )
        })}
      </ol>
    </Seccion>
  )
}
