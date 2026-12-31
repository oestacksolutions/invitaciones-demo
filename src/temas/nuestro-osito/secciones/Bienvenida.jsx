import { Fragment } from 'react'
import Tarjeta, { GlobitoChico } from '../Tarjeta.jsx'
import Seccion from './Seccion.jsx'

// Tapa (la tarjeta derecha, sin rotar, sobre blanco y con su mismo margen) y, debajo, el texto de bienvenida (evento.bienvenida, editable;
// sin él, tema.textos) firmado por los anfitriones, con un globito con foto como adorno.
export default function Bienvenida({ evento, tema, funciones }) {
  const { textos } = tema
  const bienvenida = evento.bienvenida ?? {}
  const nombre = evento.nombres[0]
  const titulo = bienvenida.titulo ?? (Number(evento.edad) === 1 ? textos.primerAnito : textos.cumploEdad.replace('{n}', evento.edad)).replace('{nombre}', nombre)
  return (
    <Fragment>
      <section className="os-tapa" id="os-inicio">
        <Tarjeta evento={evento} tema={tema} como="h1" clase="os-tarjeta--tapa" />
      </section>
      <Seccion funciones={funciones} clase="os-bienvenida" id="os-bienvenida">
        <GlobitoChico tema={tema} foto="foto1" />
        <h2 className="os-titulo-seccion" data-aparece>{titulo}</h2>
        <p className="os-texto" data-aparece>{bienvenida.texto ?? textos.bienvenidaTexto}</p>
        {evento.anfitriones?.length > 0 && <p className="os-firma">{textos.deParteDe.replace('{anfitriones}', evento.anfitriones.join(' y '))}</p>}
      </Seccion>
    </Fragment>
  )
}
