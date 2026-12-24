import { useState } from 'react'
import { createPortal } from 'react-dom'
import { useDialogoModal } from '../../../comun/useDialogoModal.js'

// Ventana de la demo (pago simulado, fotos del álbum): <dialog> nativo con foco atrapado y Escape. Se monta en la raíz del tema
// (no dentro de la sección, que tiene contención de layout y movería el scroll de la página al abrir).
export default function Dialogo({ titulo, onCerrar, children }) {
  const ref = useDialogoModal()
  const [destino] = useState(() => document.querySelector('[data-tema="rosa-acuarela"]'))
  const dialogo = (
    <dialog ref={ref} role="dialog" className="ra-dialogo" aria-labelledby="ra-dialogo-titulo" onClose={onCerrar}>
      <h2 id="ra-dialogo-titulo" className="ra-dialogo__titulo">
        {titulo}
      </h2>
      {children}
    </dialog>
  )
  return destino ? createPortal(dialogo, destino) : dialogo
}
