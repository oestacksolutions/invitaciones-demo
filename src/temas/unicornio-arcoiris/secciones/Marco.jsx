// Marco fino dorado de la portada y la tapa: línea de 1 px, cuatro esquinas y un corazoncito arriba al centro (decoración, aria-hidden)
export default function Marco() {
  return (
    <span className="ua-marco" aria-hidden="true">
      <span className="ua-marco__esquina ua-marco__esquina--ai" />
      <span className="ua-marco__esquina ua-marco__esquina--ad" />
      <span className="ua-marco__esquina ua-marco__esquina--bi" />
      <span className="ua-marco__esquina ua-marco__esquina--bd" />
      <svg className="ua-marco__corazon" viewBox="0 0 24 22" focusable="false">
        <path d="M12 21C3 14.6 1.6 8.6 5.6 5.4C8.4 3.2 11 5 12 7C13 5 15.6 3.2 18.4 5.4C22.4 8.6 21 14.6 12 21Z" />
      </svg>
    </span>
  )
}
