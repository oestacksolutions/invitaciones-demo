// Íconos de línea fina (34×34, trazo currentColor). Decorativos: aria-hidden.
const Icono = ({ className = '', children }) => (
  <svg className={`sp-icono ${className}`} viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {children}
  </svg>
)

export const IconoMapa = (p) => (
  <Icono {...p}>
    <path d="M3 8 L12 5 L22 8 L31 5 V26 L22 29 L12 26 L3 29 Z" />
    <path d="M12 5 V26 M22 8 V29" />
    <path d="M17 11 C14 11 12.4 13 12.4 15 C12.4 18 17 22 17 22 C17 22 21.6 18 21.6 15 C21.6 13 20 11 17 11 Z" />
    <circle cx="17" cy="15" r="1.4" />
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
