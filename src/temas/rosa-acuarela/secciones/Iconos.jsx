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

// ---- Íconos de Premium (línea fina). Los del itinerario llevan pathLength="1" y la clase ra-traza: con animaciones se dibujan al entrar ----
const T = (props) => <path pathLength="1" className="ra-traza" {...props} />
export const IconoTorta = (p) => (
  <Icono {...p}>
    <T d="M4.5 20H19.5" />
    <T d="M5.5 20V14.5H18.5V20" />
    <T d="M5.5 14.5C7.5 16.6 9.5 16.6 12 14.5C14.5 16.6 16.5 16.6 18.5 14.5" />
    <T d="M7.5 14.5V11H16.5V14.5" />
    <T d="M12 11V8M12 6.2C11.2 5.4 11.2 4.6 12 3.6C12.8 4.6 12.8 5.4 12 6.2Z" />
  </Icono>
)
export const IconoVela = (p) => (
  <Icono {...p}>
    <T d="M9.5 20.5V10.5H14.5V20.5Z" />
    <T d="M9.5 14.2L14.5 12.6M9.5 17.6L14.5 16" />
    <T d="M12 7.6C10.8 6.4 10.8 5 12 3.4C13.2 5 13.2 6.4 12 7.6Z" />
    <T d="M7.5 20.5H16.5" />
  </Icono>
)
export const IconoCampana = (p) => (
  <Icono {...p}>
    <T d="M3.5 17.5H20.5" />
    <T d="M5 17.5C5 12.8 8 9.4 12 9.4C16 9.4 19 12.8 19 17.5" />
    <T d="M12 9.4V7.6M10.8 7.6H13.2" />
    <T d="M3 20H21" />
  </Icono>
)
export const IconoRegalito = (p) => (
  <Icono {...p}>
    <T d="M4.5 11H19.5V20H4.5Z" />
    <T d="M3.5 7.5H20.5V11H3.5Z" />
    <T d="M12 7.5V20" />
    <T d="M12 7.5C10.2 7.5 8 6.7 8 5.2C8 3.6 10.4 3.8 12 7.5C13.6 3.8 16 3.6 16 5.2C16 6.7 13.8 7.5 12 7.5Z" />
  </Icono>
)
export const IconoCamara = (p) => (
  <Icono {...p}>
    <rect x="3" y="7" width="18" height="12.5" rx="2.4" />
    <path d="M8.2 7L9.6 4.6H14.4L15.8 7" />
    <circle cx="12" cy="13.2" r="3.6" />
    <path d="M17.4 10H17.5" />
  </Icono>
)
export const IconoVestido = (p) => (
  <Icono {...p}>
    <path d="M9.6 3.5L12 6.2L14.4 3.5" />
    <path d="M9.6 3.5L9 9.4L6.2 20.5H17.8L15 9.4L14.4 3.5" />
    <path d="M9 9.4H15" />
  </Icono>
)
export const IconoZapatitos = (p) => (
  <Icono {...p}>
    <path d="M4 14.5V9.6C4 8.8 4.6 8.2 5.4 8.2H8.6V10.6C8.6 12.2 10 13.2 11.4 13.6L14.8 14.5V17H4Z" />
    <path d="M4 17V18.4H15V17" />
    <path d="M17.4 11.4C17.4 10.4 18 9.8 18.9 9.8H20.5V16.4H15.8" />
    <path d="M6 11.2H6.1" />
  </Icono>
)
export const IconoNotas = (p) => (
  <Icono {...p}>
    <path d="M9 17.5V5.5L19 3.5V15.5" />
    <circle cx="6.8" cy="17.6" r="2.4" />
    <circle cx="16.8" cy="15.6" r="2.4" />
    <path d="M9 8.6L19 6.6" />
  </Icono>
)
export const IconoFlecha = ({ lado = 'der', ...p }) => (
  <Icono {...p}>
    <path d={lado === 'der' ? 'M9 4.5L16.5 12L9 19.5' : 'M15 4.5L7.5 12L15 19.5'} />
  </Icono>
)
export const IconoCerrar = (p) => (
  <Icono {...p}>
    <path d="M6 6L18 18M18 6L6 18" />
  </Icono>
)
export const IconoCotillon = (p) => (
  <Icono {...p}>
    <T d="M12 5L5.5 20.5H18.5Z" />
    <T d="M8.6 13.6C10.4 15 13.6 15 15.4 13.6" />
    <T d="M7.2 17.4C9.6 18.8 14.4 18.8 16.8 17.4" />
    <T d="M12 5V3.4M10.6 3H13.4" />
    <T d="M3.6 9L5.2 10M20.4 9L18.8 10M12 1.6V2.2" />
  </Icono>
)

// ---- Íconos de Pro (línea fina; se dibujan al entrar con stroke-dashoffset, ver pro.css) ----
const R = (props) => <rect pathLength="1" className="ra-traza" {...props} />
const C = (props) => <circle pathLength="1" className="ra-traza" {...props} />
export const IconoAlcancia = (p) => (
  <Icono {...p}>
    <T d="M5.5 11.5C5.5 8.4 8.4 6.4 12 6.4C15.6 6.4 18.5 8.4 18.5 11.5C18.5 13.2 17.7 14.6 16.4 15.6V18.4H13.6V17.2H10.4V18.4H7.6V15.6C6.3 14.6 5.5 13.2 5.5 11.5Z" />
    <T d="M18.5 10.4L20.6 9.6V13.2L18.2 12.6" />
    <T d="M10.2 4.2H13.8" />
    <T d="M5.4 10C4.2 9.8 3.6 8.8 4 7.8" />
    <C cx="15.4" cy="10.6" r="0.4" />
  </Icono>
)
export const IconoAuto = (p) => (
  <Icono {...p}>
    <T d="M4 16.5V12.8L6.2 8.2C6.5 7.6 7 7.2 7.7 7.2H16.3C17 7.2 17.5 7.6 17.8 8.2L20 12.8V16.5Z" />
    <T d="M4 12.8H20" />
    <C cx="7.6" cy="16.5" r="1.9" />
    <C cx="16.4" cy="16.5" r="1.9" />
    <T d="M7 12.8H7.1M17 12.8H17.1" />
  </Icono>
)
export const IconoCambiador = (p) => (
  <Icono {...p}>
    <T d="M5 10.5H19V13.5H5Z" />
    <T d="M7 13.5V19M17 13.5V19" />
    <T d="M5 10.5V8M19 10.5V8" />
    <T d="M5 8C7 6.8 9 6.8 10.5 8M13.5 8C15 6.8 17 6.8 19 8" />
    <T d="M9 16.5H15" />
  </Icono>
)
export const IconoSillon = (p) => (
  <Icono {...p}>
    <T d="M6 11V9C6 7.6 7 6.6 8.4 6.6H15.6C17 6.6 18 7.6 18 9V11" />
    <T d="M4 12.4C4 11.6 4.6 11 5.4 11C6.2 11 6.8 11.6 6.8 12.4V13.8H17.2V12.4C17.2 11.6 17.8 11 18.6 11C19.4 11 20 11.6 20 12.4V16.6H4Z" />
    <T d="M6 16.6V18.6M18 16.6V18.6" />
  </Icono>
)
export const IconoMesa = (p) => (
  <Icono {...p}>
    <R x="4" y="9" width="16" height="2.4" rx="1" />
    <T d="M6.4 11.4V19M17.6 11.4V19" />
    <T d="M8 9V6.4H16V9" />
    <T d="M10.6 6.4V5H13.4V6.4" />
  </Icono>
)
export const IconoCamaraDibujada = (p) => (
  <Icono {...p}>
    <R x="3" y="7" width="18" height="12.5" rx="2.4" />
    <T d="M8.2 7L9.6 4.6H14.4L15.8 7" />
    <C cx="12" cy="13.2" r="3.6" />
  </Icono>
)
