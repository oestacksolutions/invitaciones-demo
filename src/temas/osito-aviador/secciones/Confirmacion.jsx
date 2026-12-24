import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import Adorno, { Recorte } from './Adorno.jsx'
import FormularioRsvp from './FormularioRsvp.jsx'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// "¿Venís a jugar?": "Confirmá antes del [fecha]" y los dos botones de WhatsApp ("¡Voy!" lavanda azulado y "No podemos ir" con borde);
// la nube alargada asoma de un costado. Pro (funciones.formulario): en lugar de los botones, el formulario de confirmación. Después, el cierre: la segunda foto (foto-2) en el mismo marco, con una nube arriba a la
// izquierda, el osito aviador arriba a la derecha y una nube abajo a la derecha, "¡Nos vemos!" y el nombre; y el pie: el osito sobre
// el arcoíris chico y "Invitación hecha por OESTACK".
export default function Confirmacion({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const nombre = evento.nombres[0]
  const confirmar = linkWhatsapp(`¡Hola! Confirmo que vamos al cumple de ${nombre} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder ir al cumple de ${nombre}.`)

  return (
    <>
      <Seccion funciones={funciones} clase="oa-confirmacion" id="oa-confirmacion">
        <Adorno recorte="nube3" assets={assets} clase="oa-adorno--der" ancho={44} />
        <h2 className="oa-titulo">{textos.confirmacion}</h2>
        {!funciones?.formulario && <p className="oa-texto">{textos.confirmaAntes.replace('{fecha}', fechaDiaMes(evento.fechaLimiteConfirmacion))}</p>}
        {funciones?.formulario ? (
          <FormularioRsvp evento={evento} tema={tema} />
        ) : (
          <div className="oa-botones">
            <a className="oa-boton" href={confirmar} {...externo}>
              {textos.confirmar}
            </a>
            <a className="oa-boton oa-boton--borde" href={rechazar} {...externo}>
              {textos.noPodemos}
            </a>
          </div>
        )}
      </Seccion>
      <Seccion funciones={funciones} clase="oa-cierre" id="oa-cierre" divisor={false}>
        <div className="oa-cierre__escena" aria-hidden="true">
          {assets.foto2 && (
            <span className="oa-foto oa-cierre__foto" data-aparece>
              <img src={assets.foto2} alt="" width="800" height="1001" loading="lazy" decoding="async" />
            </span>
          )}
          {[
            ['nube1', 'a'],
            ['ositoAvion', 'b'],
            ['nube2', 'c'],
          ].map(([r, pos]) => (
            <span key={r} className={`oa-obj oa-cierre__obj oa-cierre__obj--${pos}`}>
              <Recorte recorte={r} assets={assets} diferida />
            </span>
          ))}
        </div>
        <p className="oa-nosvemos">{textos.nosVemos}</p>
        <p className="oa-cierre__nombre">{nombre}</p>
      </Seccion>
      <Seccion funciones={funciones} como="footer" clase="oa-pie">
        <span className="oa-pie__osito" aria-hidden="true">
          <Recorte recorte="ositoArcoiris" assets={assets} diferida />
        </span>
        <p>{textos.pie}</p>
      </Seccion>
    </>
  )
}
