# Nuestro osito

Tema de cumpleaños infantil (`categoria: 'infantil'`). Referencia: `docs/referencia/nuestro-osito-referencia.jpg` ("Our Little Bear is
Turning ONE"). Estado: **plan Estándar** hecho (tapa, portada "Sobre las hojas" y cinco secciones, sin animaciones) y tema registrado en `src/temas/index.js`.
El plan **Premium** también está hecho (portada "El osito infla el globo", "¡Falta poquito!" en globitos, "Así va a ser la fiesta", "Mi año en globos", íconos del dress code, agendar, playlist, música y animaciones de entrada). Pro está pendiente.

## Concepto

Una tarjeta blanca con un osito de acuarela. Arriba, "Nuestro osito cumple" en cursiva marrón. Debajo, la edad en palabras escrita con
fotos: letras enormes (Montserrat 900), cada una una ventana con una foto, y la "o" es un **globo** redondo con borde fino beige y una foto
adentro. Del globo baja un hilo fino hasta la patita en alto del osito. Al lado, los datos: "TE ESPERAMOS PARA FESTEJAR", "El primer cumple
de Benja", la fecha, el lugar, la dirección y "Confirmale a Sara".

**Espejo de la referencia:** en inglés "ONE" empieza con "o" (globo a la izquierda, osito abajo a la izquierda, datos a la derecha). En
español "UNO" termina en "o": el globo queda a la derecha, el osito abajo a la derecha y los datos a la izquierda.

## La palabra y el globo (`edad.js`)

- `edadEnPalabras(edad)`: 1 → "uno" … 10 → "diez" (pasado el 10, la cifra).
- `armarPalabraConGlobo(edad)`: parte la palabra en piezas. Si tiene una "o", la **última "o"** es el globo (uno → u, n, **o**; dos → d, **o**, s;
  cinco → c, i, n, c, **o**). Si no tiene ninguna (tres, seis, siete, nueve), todas son letras y se agrega un **globo extra** al final.
- `disponerPalabra` (composicion.js) reparte el ancho entre las piezas: una fila hasta 5 piezas, dos filas con más.
- `fotosParaLetras(piezas, galeria)`: el globo usa `foto1` (cuadrada); las letras usan `foto2`, `foto3`, `foto4`… en orden y se repiten si hacen falta.

## Estructura

| Archivo | Qué es |
|---|---|
| `tema.js` | Contrato del tema: evento demo (Benja, 1 año, sábado 28 de agosto de 2027, 14 h), textos, formulario infantil, panel, paleta de dress code. |
| `tema.css` | Variables `--t-*` y `--panel-*`, fondo de la invitación. Único archivo con colores hexadecimales. |
| `composicion.js` | Plano de la tarjeta (en cqw), `disponerPalabra` (letras, globo y hilo), escena de la portada, secciones por plan y tiempos. |
| `edad.js` | Edad en palabras, globo y fotos de las letras. |
| `Tarjeta.jsx` | La tarjeta: título, palabra con fotos (un SVG), globo, hilo, osito espejado y datos. También `GlobitoChico`, el adorno de las secciones. |
| `Portada.jsx` | Elige la portada: `PortadaSimple` (Estándar y movimiento reducido) o `PortadaPremium`. |
| `PortadaSimple.jsx`, `Portada.css` | Estándar "Sobre las hojas": hojas, tarjeta apenas girada, "Tocá para abrir", fundido de 600 ms. |
| `PortadaPremium.jsx`, `PortadaPremium.css` | Premium "El osito infla el globo" (~4 s; el hilo lo redibuja un rAF). |
| `Musica.jsx`, `Extras.jsx` | Botón de música (solo si existe `assets/musica.*`). |
| `secciones/` | `Bienvenida` (tapa + texto), `Lugar`, `Dresscode`, `Regalos`, `Confirmacion` (con el pie), `Seccion`, `Recorte`, `Iconos`, `base.css`. Premium: `CuentaRegresiva`, `Programa`, `Historia`, `premium.css`. Pro: `FormularioRsvp`, `RegaloDinero` (alcancía), `Hospedaje` (para los papás), `Mesa`, `Album`, `Dialogo`, `IconoAnimado`, `pro.css`. Prefijo CSS: `os-`. |
| `assets/` | Imágenes (ver `assets/README.md`). |

## Colores y contraste

| Color | Valor | Uso |
|---|---|---|
| `--t-marron` | `#8a5a33` | Títulos y textos. 5,9:1 sobre blanco, 5,6:1 sobre papel, 5,0:1 sobre crema y sobre la página; 3,4:1 sobre beige (solo grande) |
| `--t-marron-oscuro` | `#74482a` | Texto chico sobre beige (4,6:1) y botones con texto blanco (7,8:1) |
| `--t-camel` | `#b38a62` | Adornos y paleta. 3,1:1 sobre blanco: solo tamaños ≥ 24 px, nunca relleno de botón con texto blanco |
| `--t-beige` | `#d9c3a8` | Borde del globo, hilo, recuadros, paleta. Nunca texto |
| `--t-crema` | `#f4ece2` | Recuadros y paleta |
| `--t-rosa-mejilla` | `#e9bdb5` | Rubor del osito y detalles. Nunca texto |
| `--t-fondo-letra` | `#e3cfb4` | Fondo cálido detrás de las fotos-letras |

Paleta de dress code: beige, camel y crema.

## Portadas

- **Estándar "Sobre las hojas"** (hecha): la escena de la referencia, quieta (hojas blancas, tarjeta apoyada y apenas girada). Pantallas más anchas que 1,15 : 1 usan `fondo-hojas-ancho`.
- **Premium "El osito infla el globo"** (hecha): el osito asoma por abajo, infla el globo, que sube a su lugar; las letras se llenan con sus fotos.
- **Pro "La caja del osito"** (~5,5 s): la caja cerrada (`caja-base` + `caja-tapa`, con sombras) con la etiqueta "Para {invitado}" colgada del moño. Al tocar la caja tiembla, cae la etiqueta, la tapa salta y se va, del interior sube el globo con la foto y se asoma el osito; después sigue la secuencia de Premium (globo a su lugar, letras, título, osito) y la caja se desvanece. Reusa `PortadaPremium.jsx` con `PortadaCaja.css` (`funciones.invitadoPersonal`); con movimiento reducido, la portada simple.

"Mi año en globos" (historia, Premium y Pro): las fotos en globos redondos, con hilos que salen de la mano del osito (`osito`, brazo en alto).
