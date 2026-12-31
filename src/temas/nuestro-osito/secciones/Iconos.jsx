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

// Íconos de Pro (línea fina marrón): con funciones.iconosAnimados los trazos se dibujan al entrar (pro.css, IconoAnimado.jsx).
const T = (props) => <path pathLength="1" className="os-traza" {...props} />
export const IconoAuto = (p) => (
  <Icono {...p}>
    <T d="M3.5 16V12L5.6 8.2C5.9 7.6 6.5 7.2 7.2 7.2H16.8C17.5 7.2 18.1 7.6 18.4 8.2L20.5 12V16Z" />
    <T d="M3.5 12H20.5" />
    <T d="M5.6 17.2a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0" />
    <T d="M14.6 17.2a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0" />
  </Icono>
)
export const IconoCambiador = (p) => (
  <Icono {...p}>
    <T d="M3.5 14H20.5" />
    <T d="M6 14V20M18 14V20" />
    <T d="M9 8.6a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0" />
    <T d="M7.6 12.4C7.6 11.2 8.8 10.8 10.4 10.8C12.6 10.8 15 11.6 16.4 12.4" />
  </Icono>
)
export const IconoSillon = (p) => (
  <Icono {...p}>
    <T d="M5.5 11.5V8.5C5.5 7.4 6.4 6.5 7.5 6.5H16.5C17.6 6.5 18.5 7.4 18.5 8.5V11.5" />
    <T d="M3.5 13.5C3.5 12.2 4.4 11.5 5.5 11.5H18.5C19.6 11.5 20.5 12.2 20.5 13.5V16.5H3.5Z" />
    <T d="M6 16.5V19.2M18 16.5V19.2" />
  </Icono>
)
export const IconoAlcancia = (p) => (
  <Icono {...p}>
    <T d="M4.8 12.8C4.8 9.8 7.6 7.6 11.4 7.6C14.4 7.6 16.8 8.9 17.7 10.9L20 11.4V14.3L18.2 14.6C17.6 15.7 16.6 16.6 15.4 17.1V19H13V17.8C12.5 17.9 12 17.9 11.4 17.9C10.8 17.9 10.3 17.9 9.8 17.8V19H7.4V17C5.9 16.2 4.8 14.7 4.8 12.8Z" />
    <T d="M10 5.4C10.8 6.1 12.4 6.1 13.2 5.4" />
    <T d="M11.6 3.4V5.6" />
    <T d="M15.4 11.4H15.5" />
  </Icono>
)
export const IconoMesa = (p) => (
  <Icono {...p}>
    <T d="M4.5 10.5C4.5 8.9 7.9 7.6 12 7.6C16.1 7.6 19.5 8.9 19.5 10.5C19.5 12.1 16.1 13.4 12 13.4C7.9 13.4 4.5 12.1 4.5 10.5Z" />
    <T d="M12 13.4V19M8.5 19.6H15.5" />
    <T d="M9.6 10.5H14.4" />
  </Icono>
)
export const IconoCamara = (p) => (
  <Icono {...p}>
    <T d="M3.4 7.6H20.6V19.4H3.4Z" />
    <T d="M8.2 7.6L9.6 4.8H14.4L15.8 7.6" />
    <T d="M8.6 13.5a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0" />
    <T d="M17.6 10.2H17.7" />
  </Icono>
)
