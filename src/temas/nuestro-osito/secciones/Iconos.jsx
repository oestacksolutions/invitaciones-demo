// Íconos de línea fina (24×24, trazo currentColor, marrón). Decorativos: aria-hidden. Sin animar.
export const Icono = ({ className = '', children }) => (
  <svg className={`os-icono ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {children}
  </svg>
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
