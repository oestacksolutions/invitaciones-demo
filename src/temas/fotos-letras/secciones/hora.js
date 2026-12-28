// "15:00" -> "15", "15:30" -> "15:30" (para "de 15 a 18 h")
export const horaCorta = (hhmm) => (hhmm ?? '').replace(/:00$/, '')
