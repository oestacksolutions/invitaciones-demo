# Rosa acuarela

Tarjeta de cumpleaños infantil (categoría `infantil`, catálogo "Cumpleaños infantiles"), la cuarta, para una nena. Referencia: `docs/referencia/rosa-acuarela-referencia.jpg`.

**Concepto:** una invitación con estilo de página web, en rosas suaves sobre crema rosado. Fotos en polaroids con cinta washi, flores en
acuarela, recuadros con manchas de acuarela, un itinerario con círculos de rosa viejo unidos por una línea punteada y una barra de
navegación fija abajo. Títulos a mano en Allura, el nombre en mayúsculas ("MARTINA CUMPLE UNO") y las cifras en Cormorant Garamond,
los textos y botones en Montserrat en mayúsculas espaciadas.

**Estado:** los tres planes (**Estándar**, **Premium** y **Pro**) están hechos y registrados en `src/temas/index.js` (cuarta tarjeta de «Cumpleaños infantiles», miniatura `foto-2`).
- Estándar: portada simple «La tarjetita» (`Portada.jsx` + `Portada.css`: tarjeta con corona de ramas, moño, edad y fecha corta; fundido de 600 ms; Premium y Pro con reduced-motion siguen mostrando el encabezado), encabezado/tapa, Bienvenida, Lugar, Dress code, Regalos, Confirmación, pie y barra de navegación fija.
- Premium: portada «Se pegan las fotos» (`Portada.jsx` + `secciones/premium.css`; Pro la hereda hasta tener la suya), cuenta regresiva, itinerario, galería con visor
  (`Visor.jsx`), «Agendar» en Lugar, íconos del dress code, playlist en Regalos, «Fotos» en la barra, música (`Musica.jsx`, solo si existe `assets/musica.*`) y
  animaciones de entrada (`Seccion.jsx` + `useAparecer`; los bloques llevan `data-aparece`).
- Pro: portada «Un sobre con tu nombre» (`Portada.jsx`, componente `Sobre`, estilos en `secciones/pro.css`; sin código, «Para vos»), «¡Hola, {nombre}!» en el encabezado y «Pases» en la Bienvenida, confirmación con formulario (`FormularioRsvp.jsx`, campos de `formulario.campos`), «Mi alcancía» dentro de Regalos (`RegaloDinero.jsx`), «Para los papás» (`Hospedaje.jsx`), «Tu mesa», álbum compartido con QR en una polaroid (`Album.jsx`) e íconos finos que se dibujan y laten (`IconoAnimado.jsx`). Las ventanas de la demo (`Dialogo.jsx`) y el visor se montan en la raíz del tema.

## Estructura

- `tema.js`: contrato del tema (id, fuentes, portada, secciones, assets, paleta de dress code, textos), `eventoDemo` y `formulario.campos`.
- `tema.css`: variables `--t-*` y `--panel-*` bajo `[data-tema="rosa-acuarela"]`. Es el único lugar con colores en hexadecimal.
- `edad.js`: `edadEnPalabras(edad)` ("1" → "UNO", hasta "DIEZ") y `textoSello(edad, textos, propio)` ("Mi primer añito" / "¡Cumplo {n}!").
- `secciones/base.css` (y `premium.css`, `pro.css`): estilos del Estándar: portada, encabezado, secciones, botones y barra de navegación (todo con variables de `tema.css`).
- `composicion.js`: encabezado (polaroids, sello, ramo, sueltos), fila de datos, barra de navegación fija, estructura por plan y tiempos de las portadas.
- `assets/`: recortes, polaroid, fotos y fondos (ver `assets/README.md`).

## Colores

| Variable | Valor | Uso |
|---|---|---|
| `--t-fondo-crema` | `#f8efe9` | fondo de la invitación (crema rosado) |
| `--t-papel` | `#fbf6f2` | tarjetas, recuadros y polaroids |
| `--t-texto-marron` | `#5b4a4f` | texto: 7,3:1 sobre el fondo, 7,7:1 sobre el papel, 4,7:1 sobre el rosa pastel |
| `--t-texto-suave` | `#6f5c62` | texto secundario: 5,5:1 sobre el fondo, 5,8:1 sobre el papel |
| `--t-rosa-viejo` | `#a9566a` | botones, círculos del itinerario y barra de navegación con texto o ícono blanco: 5,0:1 |
| `--t-rosa-texto` | `#a05064` | rosa viejo más oscuro para texto chico o líneas finas: 4,8:1 sobre el fondo, 5,1:1 sobre el papel |
| `--t-rosa-pastel` | `#e8b7bd` | recuadros, manchas y paleta (el texto marrón sobre él: 4,7:1) |
| `--t-borde-rosa` | `#ebcfd2` | líneas finas, divisores y línea punteada (decorativo, nunca texto) |
| `--t-rosa` `--t-durazno` `--t-salvia` `--t-lila` | `#e8b7bd` `#ecc9ad` `#c7d3bd` `#d6c6e3` | paleta del dress code (el texto marrón sobre ellos: 4,7:1 a 5,3:1) |

El rosa viejo como relleno de botones y círculos (con texto o ícono blanco) o en tamaños grandes; para texto chico sobre el fondo se usa `--t-rosa-texto`.
`--t-sombra-polaroid`, `--t-sombra-suave` y `--t-sombra-recorte` son las sombras.

## Tipografías

Allura (títulos a mano), Cormorant Garamond 500/600 con números lining (nombre en mayúsculas, fecha y cifras) y Montserrat 400/500/600 (textos
y botones). Variables `--t-fuente-titulo`, `--t-fuente-nombres`, `--t-fuente-serif`, `--t-fuente-numero` y `--t-fuente-texto`.

## Evento demo

`eventoDemo` en `tema.js` ajusta el evento de la categoría infantil (ver `src/eventos/README.md`): Martina cumple 1 (`edad: 1`), **sábado 19 de
junio de 2027** (el 20 de junio de 2027 cae domingo), de 17 a 20 h en el Salón Jardín de Rosas (un solo lugar), hora de retiro, textos
editables (`evento.princesa`, `evento.nota`, `evento.sello` opcional, `evento.dressCode`), itinerario (`evento.programa`: hora, texto y
descripción), galería (`evento.galeria`, con la clave de la imagen de `assets/`), talles y "Para los papás".
El sello sale de la edad (`textoSello`): "Mi primer añito" con 1 año y "¡Cumplo {n}!" con otra.

## Formulario

`tema.formulario.campos` declara los mismos campos infantiles que Osito aviador (adulto responsable, chicos y adultos con cupo repartido,
edades de los chicos, alergias o restricciones y mensaje para la cumpleañera). Ver `src/comun/README-formulario.md`.

## Portadas

- **Estándar:** el encabezado (polaroids, sello, ramo) y "Tocá para abrir"; se funde (600 ms).
- **Premium "Se pegan las fotos":** las polaroids caen con rebote, la cinta washi se pega, el sello hace pop y el nombre se escribe.
- **Pro "Un sobre con tu nombre":** un sobre con la etiqueta "Para {nombre}" ("¡Para vos!" sin código); al tocar, se abre la solapa y salen las polaroids.

## Secciones y barra de navegación

Las mismas claves y el mismo contenido por plan que Osito aviador (detalle en `composicion.js`), con "Itinerario" (programa) y "Galería de
fotos" (historia). La barra fija de abajo (Inicio, Fiesta, Fotos, Confirmar, Contacto) oculta los ítems cuyas secciones no existen en el plan
(`itemsBarra(plan)`).
