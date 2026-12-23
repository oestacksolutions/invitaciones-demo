// Íconos de línea fina (34×34, trazo currentColor). Cada forma lleva pathLength="1" para poder dibujarse con
// stroke-dashoffset (clase ua-traza, ver premium.css). Decorativos: aria-hidden.
export const Icono = ({ className = '', children }) => (
  <svg className={`ua-icono ${className}`} viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {children}
  </svg>
)
export const L = { pathLength: 1, className: 'ua-traza' }

// ---- Programa ----
export const IconoGlobos = (p) => (
  <Icono {...p}>
    <ellipse cx="12.5" cy="12" rx="6" ry="7.5" {...L} />
    <path d="M12.5 19.5 L11.3 22 H13.7 Z M12.5 22 Q14.5 26.5 11.5 31" {...L} />
    <ellipse cx="23" cy="13" rx="5.5" ry="7" {...L} />
    <path d="M23 20 L21.8 22.5 H24.2 Z M23 22.5 Q21 27 24 31" {...L} />
  </Icono>
)
export const IconoJuguete = (p) => (
  <Icono {...p}>
    <rect x="4" y="18" width="12" height="12" rx="1.5" {...L} />
    <rect x="17" y="18" width="12" height="12" rx="1.5" {...L} />
    <rect x="10.5" y="5" width="12" height="12" rx="1.5" {...L} />
  </Icono>
)
export const IconoVarita = (p) => (
  <Icono {...p}>
    <path d="M6 29 L19 16" {...L} />
    <path d="M23 4 L24.8 8.2 L29.2 8.7 L25.9 11.7 L26.8 16 L23 13.8 L19.2 16 L20.1 11.7 L16.8 8.7 L21.2 8.2 Z" {...L} />
    <path d="M7 8 V12 M5 10 H9" {...L} />
  </Icono>
)
export const IconoTaza = (p) => (
  <Icono {...p}>
    <path d="M6 14 H23 V21 A8.5 8.5 0 0 1 14.5 29.5 A8.5 8.5 0 0 1 6 21 Z" {...L} />
    <path d="M23 16 H26 A3.5 3.5 0 0 1 26 23 H22.5" {...L} />
    <path d="M11 6 Q9 8.5 11 10.5 M17 6 Q15 8.5 17 10.5" {...L} />
  </Icono>
)
export const IconoTorta = (p) => (
  <Icono {...p}>
    <path d="M7 28 V19 H27 V28 Z" {...L} />
    <path d="M10 19 V13 H24 V19" {...L} />
    <path d="M17 13 V8 M4 28 H30" {...L} />
    <path d="M17 8 Q15 6 17 3.5 Q19 6 17 8 Z" {...L} />
  </Icono>
)
export const IconoCaramelo = (p) => (
  <Icono {...p}>
    <ellipse cx="17" cy="17" rx="7.5" ry="6" {...L} />
    <path d="M9.5 17 L3 12 V22 Z M24.5 17 L31 12 V22 Z" {...L} />
    <path d="M14 13 Q17 17 14 21" {...L} />
  </Icono>
)

// ---- ¿Cómo venir? ----
export const IconoZapatilla = (p) => (
  <Icono {...p}>
    <path d="M4 22 V15 L11 13 L15 18 L24 19 Q30 20 30 24 V26 H4 Z" {...L} />
    <path d="M12 18 L15 15 M16 19 L19 16" {...L} />
  </Icono>
)
export const IconoVincha = (p) => (
  <Icono {...p}>
    <path d="M4 22 Q4 7 17 7 Q30 7 30 22" {...L} />
    <path d="M17 7 L14.5 17 H19.5 Z" {...L} />
    <path d="M17 3 V4.5 M13 4.5 L14 5.6 M21 4.5 L20 5.6" {...L} />
    <path d="M7.5 15.5 Q9.5 17 8 19.5 M26.5 15.5 Q24.5 17 26 19.5" {...L} />
  </Icono>
)
export const IconoRemera = (p) => (
  <Icono {...p}>
    <path d="M12 5 L5 10 L8 15 L11 13 V29 H23 V13 L26 15 L29 10 L22 5 Q17 9 12 5 Z" {...L} />
  </Icono>
)

// ---- Todo sobre mí y música ----
export const IconoBalanza = (p) => (
  <Icono {...p}>
    <path d="M5 29 H29 V15 Q29 5 17 5 Q5 5 5 15 Z" {...L} />
    <circle cx="17" cy="15" r="5.5" {...L} />
    <path d="M17 15 L19.8 11.2" {...L} />
  </Icono>
)
export const IconoBurbuja = (p) => (
  <Icono {...p}>
    <path d="M4 7 H30 V22 H17 L10 29 V22 H4 Z" {...L} />
    <path d="M10 12.5 H24 M10 17 H19" {...L} />
  </Icono>
)
export const IconoCuchara = (p) => (
  <Icono {...p}>
    <ellipse cx="17" cy="10" rx="5.5" ry="7" {...L} />
    <path d="M17 17 V30" {...L} />
  </Icono>
)
export const IconoUnicornio = (p) => (
  <Icono {...p}>
    <path d="M9 30 V21 Q9 15 14 14 H20 Q25 14 25 19 V22 Q25 26 21 27 L18 27 V30" {...L} />
    <path d="M14 14 L11 6 L18 12" {...L} />
    <path d="M17 12 L21 2.5 L22 13" {...L} />
    <path d="M21 18.5 V18.9" {...L} />
  </Icono>
)
export const IconoOsito = (p) => (
  <Icono {...p}>
    <circle cx="17" cy="20" r="9" {...L} />
    <circle cx="10" cy="9.5" r="3.6" {...L} />
    <circle cx="24" cy="9.5" r="3.6" {...L} />
    <path d="M14 19 V19.4 M20 19 V19.4 M15.5 23 Q17 24.5 18.5 23" {...L} />
  </Icono>
)
export const IconoNotas = (p) => (
  <Icono {...p}>
    <path d="M13 24 V8 L26 5 V21" {...L} />
    <circle cx="10" cy="24" r="3" {...L} />
    <circle cx="23" cy="21" r="3" {...L} />
  </Icono>
)

// Ícono del programa según la actividad (el primero que coincide); si ninguno, los globos
const PROGRAMA = [
  [/recepci|llegada|bienvenida/i, IconoGlobos],
  [/juego|animaci/i, IconoJuguete],
  [/t[ií]tere|show|magia/i, IconoVarita],
  [/meriend|t[eé]\b|comida|almuerzo/i, IconoTaza],
  [/torta|velita|canci[oó]n/i, IconoTorta],
  [/pi[ñn]ata|sorpres|bolsita/i, IconoCaramelo],
]
export const iconoDe = (texto) => PROGRAMA.find(([re]) => re.test(texto))?.[1] ?? IconoGlobos

// ---- Pro: para los papás, mesa, álbum, alcancía y confirmado ----
export const IconoAuto = (p) => (
  <Icono {...p}>
    <path d="M4 22 V17 Q4 15.5 6 15.5 H8 L11 9.5 H22 L26 15.5 H28 Q30 15.5 30 17 V22 Z" {...L} />
    <path d="M11 15.5 L13 11.5 H17 V15.5 Z M19 15.5 V11.5 H21 L23.5 15.5 Z" {...L} />
    <circle cx="10.5" cy="22.5" r="3.2" {...L} />
    <circle cx="23.5" cy="22.5" r="3.2" {...L} />
  </Icono>
)
export const IconoCambiador = (p) => (
  <Icono {...p}>
    <path d="M5 8 H29 V15 Q29 25 17 29 Q5 25 5 15 Z" {...L} />
    <path d="M5 14 Q11 17 14 13.5 M29 14 Q23 17 20 13.5" {...L} />
    <path d="M17 20 V20.4" {...L} />
  </Icono>
)
export const IconoSillon = (p) => (
  <Icono {...p}>
    <path d="M8 15 V11 Q8 7 12 7 H22 Q26 7 26 11 V15" {...L} />
    <path d="M4 20 Q4 15.5 7 15.5 Q10 15.5 10 19 V20.5 H24 V19 Q24 15.5 27 15.5 Q30 15.5 30 20 V25 H4 Z" {...L} />
    <path d="M8 25 V28.5 M26 25 V28.5" {...L} />
  </Icono>
)
export const IconoMesa = (p) => (
  <Icono {...p}>
    <ellipse cx="17" cy="13" rx="12" ry="5" {...L} />
    <path d="M17 18 V28 M11 28.5 H23" {...L} />
    <path d="M5 13 V16 M29 13 V16" {...L} />
  </Icono>
)
export const IconoCamara = (p) => (
  <Icono {...p}>
    <path d="M4 11 H10 L12 8 H22 L24 11 H30 V27 H4 Z" {...L} />
    <circle cx="17" cy="18.5" r="5" {...L} />
  </Icono>
)
export const IconoMoneda = (p) => (
  <Icono {...p}>
    <circle cx="17" cy="17" r="12" {...L} />
    <path d="M17 8.5 V25.5" {...L} />
    <path d="M21.5 12.8 Q21.5 11 17 11 Q12.5 11 12.5 14 Q12.5 17 17 17 Q21.5 17 21.5 20 Q21.5 23 17 23 Q12.5 23 12.5 21.2" {...L} />
  </Icono>
)
export const IconoCheck = (p) => (
  <Icono {...p}>
    <path d="M8 18 L14.5 24 L26 10.5" {...L} />
  </Icono>
)
