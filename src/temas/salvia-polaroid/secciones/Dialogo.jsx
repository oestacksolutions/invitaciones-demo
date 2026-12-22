import { useDialogoModal } from '../../../comun/useDialogoModal.js'

// Ventana de la demo (pago simulado, fotos del álbum): <dialog> nativo con foco atrapado y Escape
export default function Dialogo({ titulo, onCerrar, children }) {
  const ref = useDialogoModal()

  return (
    <dialog ref={ref} role="dialog" className="sp-dialogo" aria-labelledby="sp-dialogo-titulo" onClose={onCerrar}>
      <h2 id="sp-dialogo-titulo" className="sp-titulo">
        {titulo}
      </h2>
      {children}
    </dialog>
  )
}
