import { useState } from 'react'
import { createPortal } from 'react-dom'
import { useDialogoModal } from '../../../comun/useDialogoModal.js'

// Ventana de la demo (pago simulado, fotos del álbum): <dialog> nativo con foco atrapado y Escape. Se monta en la raíz del tema
// (no dentro de la sección, que tiene contención de layout y movería el scroll de la página al abrir).
export default function Dialogo({ titulo, onCerrar, children }) {
  const ref = useDialogoModal()
  const [destino] = useState(() => document.querySelector('[data-tema="fotos-letras"]'))
  const dialogo = (
    <dialog ref={ref} role="dialog" className="fl-dialogo" aria-labelledby="fl-dialogo-titulo" onClose={onCerrar}>
      <h2 id="fl-dialogo-titulo" className="fl-dialogo__titulo">
        {titulo}
      </h2>
      {children}
    </dialog>
  )
  return destino ? createPortal(dialogo, destino) : dialogo
}
