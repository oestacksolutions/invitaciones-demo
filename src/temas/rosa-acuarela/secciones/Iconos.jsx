// Íconos de línea fina (24×24, trazo currentColor) y dibujitos chicos (corazón, estrella, corona). Decorativos: aria-hidden.
export const Icono = ({ className = '', children, relleno = false }) => (
  <svg className={`ra-icono ${className}`} viewBox="0 0 24 24" fill={relleno ? 'currentColor' : 'none'} stroke={relleno ? 'none' : 'currentColor'} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {children}
  </svg>
)
export const IconoReloj = (p) => (
  <Icono {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 6.5V12L15.6 14" />
  </Icono>
)
export const IconoPin = (p) => (
  <Icono {...p}>
    <path d="M12 21C7.2 15.6 5.2 12.4 5.2 9.6A6.8 6.8 0 0 1 18.8 9.6C18.8 12.4 16.8 15.6 12 21Z" />
    <circle cx="12" cy="9.5" r="2.4" />
  </Icono>
)
export const IconoCasa = (p) => (
  <Icono {...p}>
    <path d="M3.5 11.2L12 4L20.5 11.2" />
    <path d="M5.8 9.6V19.5H18.2V9.6" />
    <path d="M10 19.5V14H14V19.5" />
  </Icono>
)
export const IconoCalendario = (p) => (
  <Icono {...p}>
    <rect x="4" y="5.5" width="16" height="14.5" rx="2.2" />
    <path d="M4 10H20M8.5 3.5V7.2M15.5 3.5V7.2" />
    <path d="M8.4 14H8.5M12 14H12.1M15.6 14H15.7M8.4 17H8.5M12 17H12.1" />
  </Icono>
)
export const IconoFoto = (p) => (
  <Icono {...p}>
    <rect x="3.8" y="4.8" width="16.4" height="14.4" rx="2" />
    <circle cx="9" cy="10" r="1.6" />
    <path d="M4 17L9.2 12.6L13 16L15.6 13.6L20 17.6" />
  </Icono>
)
export const IconoSobre = (p) => (
  <Icono {...p}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="M4 7L12 13L20 7" />
  </Icono>
)
export const IconoTelefono = (p) => (
  <Icono {...p}>
    <path d="M6.6 3.8L9.2 3.4L10.8 7.4L8.8 9C9.8 11.2 12.8 14.2 15 15.2L16.6 13.2L20.6 14.8L20.2 17.4C20 18.8 18.8 19.8 17.4 19.7C10.6 19.2 4.9 13.4 4.4 6.6C4.3 5.2 5.2 4 6.6 3.8Z" />
  </Icono>
)
export const IconoInstagram = (p) => (
  <Icono {...p}>
    <rect x="4" y="4" width="16" height="16" rx="4.6" />
    <circle cx="12" cy="12" r="3.6" />
    <path d="M16.9 7.2H17" />
  </Icono>
)
export const IconoWhatsapp = (p) => (
  <Icono {...p}>
    <path d="M4.2 19.8L5.5 15.6A8 8 0 1 1 8.5 18.6L4.2 19.8Z" />
    <path d="M9.2 8.8C9 10.6 10.6 13.4 13.4 14.6C14.2 14.9 15.4 14.5 15.6 13.6L13.8 12.6L12.9 13.3C11.9 12.8 11.2 12 10.7 11L11.4 10L10.4 8.2C9.8 8.2 9.3 8.4 9.2 8.8Z" />
  </Icono>
)
export const Corazon = ({ className = '' }) => (
  <svg className={`ra-corazon ${className}`} viewBox="0 0 24 22" aria-hidden="true" focusable="false">
    <path d="M12 21C3 14.6 1.6 8.6 5.6 5.4C8.4 3.2 11 5 12 7C13 5 15.6 3.2 18.4 5.4C22.4 8.6 21 14.6 12 21Z" />
  </svg>
)
export const Estrellita = ({ className = '' }) => (
  <svg className={`ra-estrellita ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M12 1.5C12.9 7.6 16.4 11.1 22.5 12C16.4 12.9 12.9 16.4 12 22.5C11.1 16.4 7.6 12.9 1.5 12C7.6 11.1 11.1 7.6 12 1.5Z" />
  </svg>
)
// coronita de línea fina dorada
export const Corona = ({ className = '' }) => (
  <svg className={`ra-corona ${className}`} viewBox="0 0 32 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M4 19L2.8 7.5L10 13L16 4L22 13L29.2 7.5L28 19Z" />
    <path d="M4.4 22H27.6" />
    <circle cx="16" cy="3" r="0.6" />
    <circle cx="2.6" cy="6" r="0.6" />
    <circle cx="29.4" cy="6" r="0.6" />
  </svg>
)
