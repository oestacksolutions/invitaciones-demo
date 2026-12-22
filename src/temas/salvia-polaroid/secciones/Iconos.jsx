// Íconos de línea fina (34×34, trazo currentColor). Decorativos: aria-hidden.
const Icono = ({ className = '', children }) => (
  <svg className={`sp-icono ${className}`} viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {children}
  </svg>
)

export const IconoPin = (p) => (
  <Icono {...p}>
    <path d="M17 30 C17 30 7 20.5 7 13.5 C7 8 11.5 4 17 4 C22.5 4 27 8 27 13.5 C27 20.5 17 30 17 30 Z" />
    <circle cx="17" cy="13.5" r="3.6" />
  </Icono>
)
export const IconoRegalo = (p) => (
  <Icono {...p}>
    <rect x="5" y="14" width="24" height="15" rx="1" />
    <rect x="3.5" y="10" width="27" height="4" rx="1" />
    <path d="M17 10 V29" />
    <path d="M17 10 C13 10 9.5 8.5 11 6 C13 4 16 7 17 10 C18 7 21 4 23 6 C24.5 8.5 21 10 17 10 Z" />
  </Icono>
)
// Flechita dibujada a mano que señala el círculo del mapa
export const Flecha = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 100 56" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M96 50 C70 52 62 18 40 14 C30 12 20 18 14 28" />
    <path d="M26 28 L14 28 L17 15" />
  </svg>
)
