import { Fragment } from 'react'
import Tarjeta, { FranjaChica } from '../Tarjeta.jsx'
import Seccion from './Seccion.jsx'

// Tapa (la tarjeta derecha, sin rotar, sobre fondo blanco y con su mismo margen) y, debajo, el texto de bienvenida (evento.bienvenida,
// editable; sin él, tema.textos) firmado por los anfitriones, con una franja de foto con su letra como adorno.
export default function Bienvenida({ evento, tema, funciones }) {
  const { textos } = tema
  const bienvenida = evento.bienvenida ?? {}
  const titulo = bienvenida.titulo ?? (Number(evento.edad) === 1 ? textos.primerAnito : textos.cumploEdad.replace('{n}', evento.edad))
  return (
    <Fragment>
      <section className="fl-tapa" id="fl-inicio">
        <Tarjeta evento={evento} tema={tema} como="h1" clase="fl-tarjeta--tapa" />
      </section>
      <Seccion funciones={funciones} clase="fl-bienvenida" id="fl-bienvenida">
        <FranjaChica evento={evento} tema={tema} i={0} />
        <h2 className="fl-titulo">{titulo}</h2>
        <p className="fl-texto">{bienvenida.texto ?? textos.bienvenidaTexto}</p>
        {evento.anfitriones?.length > 0 && <p className="fl-firma">{textos.deParteDe.replace('{anfitriones}', evento.anfitriones.join(' y '))}</p>}
      </Seccion>
    </Fragment>
  )
}
