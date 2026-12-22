// Íconos de línea fina (34×34, trazo currentColor). Cada forma lleva pathLength="1" para poder dibujarse con
// stroke-dashoffset (clase sp-traza, ver premium.css). Decorativos: aria-hidden.
const Icono = ({ className = '', children }) => (
  <svg className={`sp-icono ${className}`} viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {children}
  </svg>
)
const L = { pathLength: 1, className: 'sp-traza' }

export const IconoAnillos = (p) => (
  <Icono {...p}>
    <circle cx="12" cy="21" r="7" {...L} />
    <circle cx="22" cy="21" r="7" {...L} />
    <path d="M9 11 L12 7 L15 11 L12 14 Z" {...L} />
  </Icono>
)
export const IconoCoctel = (p) => (
  <Icono {...p}>
    <path d="M6 7 H28 L17 19 Z" {...L} />
    <path d="M17 19 V28 M11 28 H23" {...L} />
    <circle cx="23" cy="9" r="1.6" {...L} />
  </Icono>
)
export const IconoCamara = (p) => (
  <Icono {...p}>
    <rect x="4" y="10" width="26" height="18" rx="3" {...L} />
    <circle cx="17" cy="19" r="5" {...L} />
    <path d="M12 10 L14 6 H20 L22 10" {...L} />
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
export const IconoChampagne = (p) => (
  <Icono {...p}>
    <path d="M8 5 L9.5 17 Q11.5 20 13.5 17 L15 5 Z" {...L} />
    <path d="M11.5 20 V28 M8 28 H15" {...L} />
    <path d="M19 5 L20.5 17 Q22.5 20 24.5 17 L26 5 Z" {...L} />
    <path d="M22.5 20 V28 M19 28 H26" {...L} />
  </Icono>
)
export const IconoPlato = (p) => (
  <Icono {...p}>
    <circle cx="17" cy="17" r="8" {...L} />
    <circle cx="17" cy="17" r="4.5" {...L} />
    <path d="M4 6 V13 M7 6 V13 M4 13 Q5.5 16 7 13 M5.5 16 V28" {...L} />
    <path d="M30 6 Q27 10 28 16 H30 V28" {...L} />
  </Icono>
)
export const IconoMusica = (p) => (
  <Icono {...p}>
    <path d="M13 24 V8 L26 5 V21" {...L} />
    <circle cx="10" cy="24" r="3" {...L} />
    <circle cx="23" cy="21" r="3" {...L} />
  </Icono>
)
export const IconoAuto = (p) => (
  <Icono {...p}>
    <path d="M3 21 V16 Q3 14 5 14 H9 L12 9 H22 L26 14 H29 Q31 14 31 16 V21 Z" {...L} />
    <circle cx="10" cy="22" r="3" {...L} />
    <circle cx="24" cy="22" r="3" {...L} />
  </Icono>
)
export const IconoTraje = (p) => (
  <Icono {...p}>
    <circle cx="17" cy="7" r="3.5" {...L} />
    <path d="M9 31 V15 Q9 11.5 13 11 L17 14 L21 11 Q25 11.5 25 15 V31" {...L} />
    <path d="M17 14 L15.5 17 L17 28 L18.5 17 Z" {...L} />
  </Icono>
)
export const IconoVestido = (p) => (
  <Icono {...p}>
    <circle cx="17" cy="6" r="3" {...L} />
    <path d="M14 10 H20 L19 17 L26 31 H8 L15 17 Z" {...L} />
  </Icono>
)
export const IconoNotas = (p) => (
  <Icono {...p}>
    <path d="M13 24 V8 L26 5 V21" />
    <circle cx="10" cy="24" r="3" />
    <circle cx="23" cy="21" r="3" />
  </Icono>
)

// Ícono del programa según la actividad (el primero que coincide); si ninguno, la copa
const POR_ACTIVIDAD = [
  [/ceremonia|misa|civil|anillo/i, IconoAnillos],
  [/baile|fiesta|carioca|vals|m[úu]sica|dj/i, IconoMusica],
  [/torta|dulce|postre/i, IconoTorta],
  [/cena|almuerzo|plato|banquete/i, IconoPlato],
  [/brindis|champ/i, IconoChampagne],
  [/foto/i, IconoCamara],
  [/cierre|salida|despedida|traslado|auto/i, IconoAuto],
]
export const iconoDe = (texto) => POR_ACTIVIDAD.find(([re]) => re.test(texto))?.[1] ?? IconoCoctel


// Íconos del manual del invitado
export const IconoReloj = (p) => (
  <Icono {...p}>
    <circle cx="17" cy="17" r="12" {...L} />
    <path d="M17 9 V17 L22 20" {...L} />
  </Icono>
)
export const IconoCelularNo = (p) => (
  <Icono {...p}>
    <rect x="10" y="4" width="14" height="26" rx="2.5" {...L} />
    <path d="M15 26.5 H19" {...L} />
    <path d="M5 29 L29 5" {...L} />
  </Icono>
)

// Íconos de Pro (pases, hospedaje, mesa y las versiones con trazo del regalo y del mapa del lugar)
export const IconoPase = (p) => (
  <Icono {...p}>
    <path d="M4 9 H30 V14 C27.5 14 27.5 20 30 20 V25 H4 V20 C6.5 20 6.5 14 4 14 Z" {...L} />
    <path d="M22 9 V25" strokeDasharray="1.5 2.2" />
    <path d="M10 17 H17" {...L} />
  </Icono>
)
export const IconoValija = (p) => (
  <Icono {...p}>
    <rect x="5" y="11" width="24" height="17" rx="2" {...L} />
    <path d="M12 11 V7 H22 V11" {...L} />
    <path d="M5 18 H29" {...L} />
    <path d="M17 16 V20" {...L} />
  </Icono>
)
export const IconoMesa = (p) => (
  <Icono {...p}>
    <ellipse cx="17" cy="14" rx="12" ry="5" {...L} />
    <path d="M17 19 V29 M11 29 H23" {...L} />
    <circle cx="11" cy="14" r="1.6" {...L} />
    <circle cx="23" cy="14" r="1.6" {...L} />
  </Icono>
)
export const IconoRegaloTraza = (p) => (
  <Icono {...p}>
    <rect x="5" y="14" width="24" height="15" rx="1" {...L} />
    <rect x="3.5" y="10" width="27" height="4" rx="1" {...L} />
    <path d="M17 10 V29" {...L} />
    <path d="M17 10 C13 10 9.5 8.5 11 6 C13 4 16 7 17 10 C18 7 21 4 23 6 C24.5 8.5 21 10 17 10 Z" {...L} />
  </Icono>
)
export const IconoMapaTraza = (p) => (
  <Icono {...p}>
    <path d="M3 8 L12 5 L22 8 L31 5 V26 L22 29 L12 26 L3 29 Z" {...L} />
    <path d="M12 5 V26 M22 8 V29" {...L} />
    <path d="M17 11 C14 11 12.4 13 12.4 15 C12.4 18 17 22 17 22 C17 22 21.6 18 21.6 15 C21.6 13 20 11 17 11 Z" {...L} />
    <circle cx="17" cy="15" r="1.4" {...L} />
  </Icono>
)
