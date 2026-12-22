// Dress code: la cajita de la paleta con los 3 círculos y, al lado, una tarjetita más chica con el código ("Traje: formal"). Sin íconos.
export default function Dresscode({ evento, tema }) {
  const { textos, paletaDressCode } = tema
  const codigo = evento.dressCode?.codigo ?? textos.dressCodeCodigo
  return (
    <section className="sp-s sp-dresscode" id="sp-dresscode">
      <h2 className="sp-solo-lector">{textos.vestimenta}</h2>
      <div className="sp-paleta">
        <div className="sp-caja sp-caja--paleta">
          <h3 className="sp-titulo-claro">{textos.paleta}</h3>
          <ul className="sp-circulos">
            {paletaDressCode.map(({ variable, nombre }) => (
              <li key={variable}>
                <span className="sp-circulo" style={{ background: `var(${variable})` }} aria-hidden="true" />
                <span className="sp-solo-lector">{nombre}</span>
              </li>
            ))}
          </ul>
          <p className="sp-texto-claro">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
          {evento.dressCode?.nota && <p className="sp-nota">{evento.dressCode.nota}</p>}
        </div>
        <div className="sp-caja sp-caja--traje">
          <h3 className="sp-titulo-claro">{textos.traje}</h3>
          <p className="sp-traje__codigo">{codigo}</p>
        </div>
      </div>
    </section>
  )
}
