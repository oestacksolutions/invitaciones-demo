// Íconos de línea fina (34×34, trazo currentColor). Cada forma lleva pathLength="1" para poder dibujarse con
// stroke-dashoffset (clase oa-traza, ver premium.css). Decorativos: aria-hidden.
export const Icono = ({ className = '', children }) => (
  <svg className={`oa-icono ${className}`} viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {children}
  </svg>
)
export const L = { pathLength: 1, className: 'oa-traza' }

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
export const IconoBurbuja = (p) => (
  <Icono {...p}>
    <path d="M4 7 H30 V22 H17 L10 29 V22 H4 Z" {...L} />
    <path d="M10 12.5 H24 M10 17 H19" {...L} />
  </Icono>
)
export const IconoNotas = (p) => (
  <Icono {...p}>
    <path d="M13 24 V8 L26 5 V21" {...L} />
    <circle cx="10" cy="24" r="3" {...L} />
    <circle cx="23" cy="21" r="3" {...L} />
  </Icono>
)

// Gorrita de aviador (con orejeras y antiparras) y regalito
export const IconoGorrita = (p) => (
  <Icono {...p}>
    <path d="M6 20 Q6 7 17 7 Q28 7 28 20 V24 Q28 27 25 27 H9 Q6 27 6 24 Z" {...L} />
    <path d="M6 18 H28" {...L} />
    <circle cx="12.5" cy="18" r="3.4" {...L} />
    <circle cx="21.5" cy="18" r="3.4" {...L} />
    <path d="M6 22 Q3 24 4 29 M28 22 Q31 24 30 29" {...L} />
  </Icono>
)
export const IconoRegalo = (p) => (
  <Icono {...p}>
    <rect x="5" y="14" width="24" height="15" rx="1.5" {...L} />
    <path d="M4 10 H30 V14 H4 Z M17 10 V29" {...L} />
    <path d="M17 10 Q11 2.5 9 6 Q8 9.5 17 10 Q26 9.5 25 6 Q23 2.5 17 10" {...L} />
  </Icono>
)

// Ícono del programa según la actividad (el primero que coincide); si ninguno, los globos
const PROGRAMA = [
  [/recepci|llegada|bienvenida/i, IconoGlobos],
  [/burbuja/i, IconoBurbuja],
  [/juego|animaci|t[ií]tere|show|magia/i, IconoVarita],
  [/meriend|t[eé]\b|comida|almuerzo/i, IconoTaza],
  [/torta|velita|canci[oó]n/i, IconoTorta],
  [/pi[ñn]ata|sorpres|bolsita/i, IconoRegalo],
]
export const iconoDe = (texto) => PROGRAMA.find(([re]) => re.test(texto))?.[1] ?? IconoGlobos
