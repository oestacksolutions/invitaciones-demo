// Textos visibles del código compartido (la barra de la demo y el panel) que dependen de la categoría del evento.
// Los temas ponen sus propios textos en tema.textos: acá solo están los que no son de ningún tema.
// Casamiento es la referencia y el valor por defecto: sus textos son los de siempre.
//
// panel.usuarios       quiénes usan el panel (con artículo): "los novios", "los papás"…
// panel.titulo         título del panel (nombre accesible de la región del panel)
// panel.botonDemo      texto del botón de la barra de la demo que lleva al panel
// panel.invitacionWa   mensaje de WhatsApp para enviar la invitación a un invitado ({nombre} y {link})
const textosCategoria = {
  casamiento: {
    panel: {
      usuarios: 'los novios',
      titulo: 'Panel de los novios',
      botonDemo: 'Ver panel de los novios',
      invitacionWa: '¡Hola {nombre}! Los esperamos en nuestra boda. Acá está su invitación: {link}',
    },
  },
  quince: {
    panel: {
      usuarios: 'la quinceañera',
      titulo: 'Panel de la quinceañera',
      botonDemo: 'Ver panel de la quinceañera',
      invitacionWa: '¡Hola {nombre}! Los esperamos en mis quince. Acá está su invitación: {link}',
    },
  },
  infantil: {
    panel: {
      usuarios: 'los papás',
      titulo: 'Panel de los papás',
      botonDemo: 'Ver panel de los papás',
      invitacionWa: '¡Hola {nombre}! Los esperamos en el cumple. Acá está su invitación: {link}',
    },
  },
  cumpleanos: {
    panel: {
      usuarios: 'el cumpleañero',
      titulo: 'Panel del cumpleaños',
      botonDemo: 'Ver panel del cumpleaños',
      invitacionWa: '¡Hola {nombre}! Los esperamos en mi cumpleaños. Acá está su invitación: {link}',
    },
  },
}

// Los textos de la categoría; si no existe, los de casamiento (igual que eventoDeCategoria)
export const textosDeCategoria = (categoria) => (Object.hasOwn(textosCategoria, categoria) ? textosCategoria[categoria] : textosCategoria.casamiento)

export default textosCategoria
