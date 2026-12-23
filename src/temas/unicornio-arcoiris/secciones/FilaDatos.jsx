// Íconos de línea fina dorada (28×28, trazo currentColor): calendario, reloj y pin
const Icono = ({ children }) => (
  <svg className="ua-dato__icono" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {children}
  </svg>
)
const IconoCalendario = () => (
  <Icono>
    <rect x="4" y="6" width="20" height="18" rx="3" />
    <path d="M4 11.5H24M9.5 3.5V8M18.5 3.5V8" />
    <path d="M9 15.5H9.1M14 15.5H14.1M19 15.5H19.1M9 19.5H9.1M14 19.5H14.1" />
  </Icono>
)
const IconoReloj = () => (
  <Icono>
    <circle cx="14" cy="14" r="10.5" />
    <path d="M14 7.5V14L18.2 16.5" />
  </Icono>
)
const IconoPin = () => (
  <Icono>
    <path d="M14 25C8.5 18.8 6.2 15 6.2 11.6A7.8 7.8 0 0 1 21.8 11.6C21.8 15 19.5 18.8 14 25Z" />
    <circle cx="14" cy="11.5" r="2.8" />
  </Icono>
)

// Fila de datos de la tapa: tres columnas separadas por líneas verticales finas doradas.
// Fecha (el día grande en Fredoka y el mes en Prata), hora (grande, con "Inicio de la fiesta") y lugar (salón en Prata y dirección chica).
export default function FilaDatos({ evento, tema }) {
  const { recepcion } = evento
  const [a, m, d] = evento.fecha.split('-').map(Number)
  const mes = new Intl.DateTimeFormat('es-AR', { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(a, m - 1, d)))
  const direccion = [recepcion.direccion, recepcion.localidad].filter(Boolean)
  return (
    <div className="ua-datos">
      <div className="ua-dato">
        <IconoCalendario />
        <span className="ua-dato__grande">{d}</span>
        <span className="ua-dato__prata">{mes}</span>
      </div>
      <div className="ua-dato">
        <IconoReloj />
        <span className="ua-dato__grande ua-dato__grande--hora">{recepcion.hora.length === 4 ? `0${recepcion.hora}` : recepcion.hora}</span>
        <span className="ua-dato__chico ua-dato__chico--caps">{tema.textos.inicioFiesta}</span>
      </div>
      <div className="ua-dato">
        <IconoPin />
        <span className="ua-dato__prata ua-dato__prata--lugar">{recepcion.lugar}</span>
        {direccion.map((linea) => (
          <span key={linea} className="ua-dato__chico">
            {linea}
          </span>
        ))}
      </div>
    </div>
  )
}
