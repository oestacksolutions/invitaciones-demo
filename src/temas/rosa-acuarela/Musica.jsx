import { useEffect, useImperativeHandle, useRef } from 'react'
import { useMusica } from '../../logica/useMusica.js'
import { IconoNotas } from './secciones/Iconos.jsx'

// Botón redondo flotante de la música de fondo (solo si existe assets/musica.*), arriba de la barra de navegación. La portada llama a
// control.current.preparar() dentro del gesto (play() en silencio) y, al abrirse la invitación, el volumen sube de a poco.
export default function Musica({ src, textos, abierta, control }) {
  const audio = useRef(null)
  const { sonando, preparar, aparecer, alternar } = useMusica(audio)

  useImperativeHandle(control, () => ({ preparar }), [preparar])

  useEffect(() => {
    if (abierta) aparecer()
  }, [abierta, aparecer])

  return (
    <>
      <audio ref={audio} src={src} loop preload="none" />
      {abierta && (
        <button type="button" className={`ra-musica${sonando ? '' : ' ra-musica--pausada'}`} onClick={alternar} aria-pressed={sonando} aria-label={sonando ? textos.musicaPausar : textos.musicaPlay}>
          <IconoNotas />
        </button>
      )}
    </>
  )
}
