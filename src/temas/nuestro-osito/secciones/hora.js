// "14:00" -> "14", "14:30" -> "14:30" (para "de 14 a 17 h")
export const horaCorta = (hhmm) => (hhmm ?? '').replace(/:00$/, '')
