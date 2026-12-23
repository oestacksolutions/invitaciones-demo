# Imágenes de "Unicornio y arcoíris"

Van en esta carpeta, con estos nombres exactos. Referencia del diseño: `docs/referencia/unicornio-arcoiris-referencia.jpg`.
Si falta alguna, el tema funciona igual y esa imagen simplemente no se muestra.

## Recortes con transparencia (`.webp` con alpha)

Cada objeto recortado, sin fondo, con aspecto de papel recortado en capas. Cada uno tiene su sombra aparte, `<nombre>-sombra.webp`: un
webp con alpha de la sombra suave, para apoyarlo sobre el fondo. El archivo de sombra mide el recorte más un margen igual por cada lado
(`MARGEN_SOMBRA` en `composicion.js`). Sin ella se usa `--t-sombra-recorte` (CSS). Los tamaños reales van en `DIMENSIONES` (`composicion.js`).

| Archivo | Qué es |
|---|---|
| `unicornio.webp` | Unicornio a la izquierda de la tapa, abrazando el número de la edad. Es la miniatura del catálogo. |
| `arcoiris.webp` | Arcoíris pastel, detrás de todo. |
| `nube-grande.webp` | Nube grande (abajo de la tapa). |
| `nube-chica.webp` | Nube chica (abajo y adorno de secciones). |
| `globos.webp` | Manojo de globos (arriba a la derecha). |
| `globo-solo.webp` | Un globo suelto (adorno del panel y de secciones; el de la portada Pro). |
| `corona.webp` | Corona, apoyada sobre el número de la edad. |
| `cinta.webp` | Banderín crema con colas en V que cruza el número por abajo; lleva "añito" o "añitos" encima (lo escribe el componente). |
| `flores-izq.webp`, `flores-der.webp` | Flores de los costados. |
| `torta.webp` | Torta con velitas (Programa y Confirmación). |
| `regalo.webp` | Paquete de regalo (sección Regalos). |
| `chanchito.webp` | Chanchito alcancía (regalo en dinero, Pro). |

Sombras: `unicornio-sombra.webp`, `arcoiris-sombra.webp`, `nube-grande-sombra.webp`, `nube-chica-sombra.webp`, `globos-sombra.webp`,
`globo-solo-sombra.webp`, `corona-sombra.webp`, `cinta-sombra.webp`, `flores-izq-sombra.webp`, `flores-der-sombra.webp`,
`torta-sombra.webp`, `regalo-sombra.webp`, `chanchito-sombra.webp`.

## Estrellas y corazones sueltos

Uno por archivo, cada uno con su sombra. Cuántos son: `CANTIDAD` en `composicion.js` (12 estrellas, de la más grande a la más chica, y 6 corazones).

| Archivo | Qué es |
|---|---|
| `estrella-1.webp` … `estrella-12.webp` | Estrellas de papel (con `estrella-1-sombra.webp` … ). |
| `corazon-1.webp` … `corazon-6.webp` | Corazones de papel (con `corazon-1-sombra.webp` … ). |

## Fotos

| Archivo | Qué es |
|---|---|
| `foto-cumpleanera.webp` | Foto de la cumpleañera; va en "Todo sobre mí" (Premium). |

## Fondos

| Archivo | Qué es |
|---|---|
| `papel-crema.webp` | Textura de papel crema rosado, repetible (mosaico). Va debajo de todo. |

## Música (opcional)

`musica.mp3` (o `.m4a`, `.ogg`, `.wav`): música de fondo de Premium y Pro. Sin el archivo no aparece el botón.
