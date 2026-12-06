# Instrucción para desarrollar la invitación de boda digital "David & Keila"

## 1. Rol y objetivo

Actúa como **desarrollador front-end senior y diseñador de motion** especializado en invitaciones digitales de lujo. Debes construir una **invitación de boda digital interactiva, responsive y con animaciones premium**, en **un único archivo `.html`** (HTML + CSS + JS embebidos), que replique con fidelidad el estilo visual descrito aquí: estética **editorial, cálida, minimalista y botánica**, en tonos tierra, café y crema.

La experiencia tiene dos momentos:

1. **Pantalla de sobre sellado** con el texto "Invitación especial para / Familia Molina Cerna" y un botón **ABRIR**.
2. **Invitación completa** en scroll vertical (estilo "long page"), con secciones animadas.

---

## 2. Restricciones técnicas (obligatorias)

- **Un solo archivo**: `invitacion.html`. Todo el CSS en `<style>` y todo el JS en `<script>`.
- Debe funcionar abriéndolo con doble clic (`file://`) y al subirlo a cualquier hosting estático.
- Se permiten **CDN** únicamente para:
  - **GSAP 3.12.5** + **ScrollTrigger** (cdnjs): `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js` y `.../ScrollTrigger.min.js`
  - **Lenis** (scroll suave), versión fija vía jsDelivr (opcional, con fallback a scroll nativo).
  - **Google Fonts** (si no se entregan TTF).
- **Sin frameworks** (nada de React/Vue/Tailwind). JavaScript vanilla + GSAP.
- **Mobile-first**. Diseño de referencia: 390–430 px de ancho.
- Si falla un CDN, la página **debe seguir siendo legible y navegable** (contenido visible por defecto; las animaciones son mejora progresiva).
- Usa solo `transform` y `opacity` para animar (60 fps). Añade `will-change` con criterio.
- Respeta `prefers-reduced-motion: reduce` (desactiva parallax, marquee y secuencias largas; usa fades simples).
- Todo el contenido editable debe estar en un **objeto `CONFIG` al inicio del script** (ver sección 4).
- Código comentado, ordenado por secciones y con variables CSS en `:root`.

---

## 3. Sistema de diseño

### 3.1 Paleta (usar exactamente estos códigos)

| Variable CSS | Hex | Uso |
|---|---|---|
| `--c-dark` | `#49352c` | Texto principal, títulos, botones primarios, franja "D&K", footer, bordes del calendario y contador |
| `--c-mid` | `#795a41` | Texto secundario, listón, acentos, hover de botones |
| `--c-tan` | `#ad9478` | Líneas finas, días del calendario, letras de días de la semana, círculos de paleta |
| `--c-sand` | `#d1c7b3` | Marcos tipo polaroid, botón secundario, bordes suaves, círculo claro de paleta |
| `--c-cream` | `#f0eee6` | Fondo general de la página, texto sobre fondos oscuros |

Colores derivados permitidos (mezclas de la paleta): marrón de sobre `~#5a3d30` con sombreados hacia `#3f2c24`; crema más oscuro para marca de agua `~#e8e5da`; sombras `rgba(73,53,44,.18)`.

### 3.2 Tipografía

- **Display (títulos y nombres)**: serif de alto contraste, estilo editorial, con trazos finos y ligeramente condensada (referencia visual: *Gloock* / *DM Serif Display* / *Bodoni Moda*). Se usa en "Familia Molina Cerna", "David & Keila", "Itinerario", "Ubicación", "Detalles", "Confirmar Asistencia" y los números del contador.
- **Ampersand "&"**: itálica caligráfica con remate (referencia: *Playfair Display Italic* o *Cormorant Garamond Italic*), en tamaño algo menor y desplazado en vertical, como en el logo **D&K**.
- **Texto / etiquetas**: sans geométrica fina (*Montserrat* 300/400/500/600), **MAYÚSCULAS con interletrado muy amplio** (`letter-spacing: .28em–.4em`), tamaños 10–13 px, `line-height` 1.8–2.
- Tamaños fluidos con `clamp()`. Ejemplo: nombres `clamp(44px, 12vw, 84px)`; títulos de sección `clamp(30px, 8vw, 48px)`.
- Si el usuario entrega archivos **TTF**, conviértelos a **WOFF2 en base64** y embébelos con `@font-face` (con `font-display: swap`); idealmente subset solo de los caracteres usados (A–Z, a–z, á é í ó ú ñ ü Á É Í Ó Ú Ñ, dígitos y signos). Si no los entrega, usa Google Fonts con las alternativas indicadas y deja las familias en variables `--f-display`, `--f-script`, `--f-sans` para cambiarlas fácil.

### 3.3 Lenguaje visual

- Fondo general `--c-cream` con **textura de papel sutil** (ruido SVG `feTurbulence`, opacidad ≈ .04, `pointer-events:none`).
- **Marca de agua "D&K"** enorme en crema ligeramente más oscuro (aparece en pantalla del sobre y en la sección Detalles), con parallax lento.
- Ornamentos botánicos: **plumeros/colas de conejo secas** (beige y marrón), **eucalipto** (verde grisáceo) y **pampas**. Aparecen en los bordes, parcialmente cortados por el viewport, con movimiento muy sutil de balanceo.
- **Botones**: rectangulares (sin radio o radio ≤ 2 px), texto en mayúsculas con interletrado amplio, tamaño 11–12 px.
  - Primario: fondo `--c-dark`, texto `--c-cream`.
  - Secundario: fondo `--c-sand`, texto `--c-cream`/`--c-tan` (tono suave, ya que en el diseño original se ve claro).
  - Hover: elevación leve + cambio a `--c-mid` + animación de relleno de izquierda a derecha.
- Líneas y bordes finos de 1 px en `--c-dark` o `--c-tan`.
- Sombras suaves y difusas; nada de sombras duras.
- Mucho espacio en blanco, composición centrada y simétrica.

---

## 4. Contenido y configuración (`CONFIG`)

Implementa este objeto al inicio del `<script>`; todo el contenido de la página debe salir de aquí:

```js
const CONFIG = {
  novios: { novio: "David", novia: "Keila", monograma: "D&K" },
  // Tabla de invitados: la clave es el código único que va en la URL (?x=CODIGO)
  invitados: {
    "WU2718J": { nombre: "Familia Molina Cerna", personas: 3 }
    // "AB1234C": { nombre: "Familia Pérez", personas: 4 },
    // "ZK9087M": { nombre: "Ana López",     personas: 1 },
  },
  // Qué mostrar si el código falta o no existe
  invitadoPorDefecto: { nombre: "Invitado Especial", personas: null },
  fecha: {
    iso: "2027-01-02T15:00:00-06:00",  // zona horaria de El Salvador (UTC-6)
    zona: "America/El_Salvador",
    limiteConfirmacion: "2026-12-15T23:59:59-06:00",
    limiteTexto: "ANTES DEL 15 DE DICIEMBRE DE 2026"
  },
  versiculo: {
    cita: "MATEO 19:6",
    texto: "“Así que ya no son dos, sino una sola carne; por tanto, lo que Dios ha unido, no lo separe el hombre.”"
  },
  itinerario: [
    { titulo: "BODA CIVIL",             hora: "3:00 PM" },
    { titulo: "CEREMONIA ECLESIÁSTICA", hora: "4:00 PM" },
    { titulo: "RECEPCIÓN",              hora: "5:00 PM" }
  ],
  ubicacion: {
    lugar: "CASA PIBETOS",
    direccion: "KM 18.5, VOLCÁN DE SAN SALVADOR, FINCA FLORENCIA.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Casa+Pibetos+Km+18.5+Volcan+de+San+Salvador+Finca+Florencia", // PENDIENTE: reemplazar por el enlace exacto de Google Maps cuando el cliente lo comparta
    mapaImagen: ""                     // PENDIENTE: imagen satelital (si vacío, usar placeholder SVG)
  },
  detalles: {
    titulo: "EL MEJOR REGALO ES COMPARTIR ESTE DÍA CON USTEDES.",
    texto: "SI DESEAN TENER UN DETALLE CON NOSOTROS, AGRADECEREMOS SU OBSEQUIO EN SOBRE, QUE CONTRIBUIRÁ A ESTA NUEVA ETAPA DE NUESTRAS VIDAS."
  },
  vestimenta: {
    texto: "NO CONTAMOS CON UN CÓDIGO DE VESTIMENTA ESTABLECIDO. SIN EMBARGO, SI DESEAN ACOMPAÑARNOS EN ARMONÍA CON LA CELEBRACIÓN, LES COMPARTIMOS NUESTRA PALETA DE COLORES COMO REFERENCIA.",
    paleta: ["#49352c", "#795a41", "#ad9478", "#d1c7b3", "#f0eee6"],
    nota: "EL USO DE ESTOS COLORES NO ES OBLIGATORIO."
  },
  frase: "QUEREMOS CELEBRAR ESTE MOMENTO RODEADOS DE LAS PERSONAS QUE QUEREMOS.",
  rsvp: {
    whatsapp: "50375896581",           // +503 7589-6581 (formato wa.me: sin +, sin espacios ni guiones)
    mensaje: "Hola, confirmamos nuestra asistencia a la boda de David y Keila. Invitados: {nombre} ({personas} personas). Código: {codigo}",
    mensajeSinPersonas: "Hola, confirmo mi asistencia a la boda de David y Keila. Invitado: {nombre}. Código: {codigo}"
  },
  despedida: "CON MUCHO AMOR Y CARIÑO",
  musicaUrl: "",                        // OPCIONAL: URL de MP3; si está vacía, no mostrar el botón de música
  imagenes: {                           // vacío = usar placeholder elegante (ver sección 5)
    foto1: "", foto2: "", fotoAncha: "",
    sello: "", plumerosBeige: "", plumerosCafe: "", eucalipto: "",
    sobreCrema: "", liston: "", fondoBotanico: ""
  }
};
```

### Personalización por código privado en la URL (obligatorio)

Un mismo archivo se envía a todos los invitados, cambiando solo el código en el enlace. Ejemplo: `https://tudominio.com/invitacion.html?x=WU2718J`.

Reglas:

1. Leer el parámetro con `new URLSearchParams(location.search).get("x")`.
2. Normalizar: `trim()` y `toUpperCase()` (el código no distingue mayúsculas/minúsculas).
3. Buscar el código en `CONFIG.invitados`. Si existe, usar `nombre` y `personas` de esa entrada.
4. Si el código no existe o falta, usar `CONFIG.invitadoPorDefecto`: mostrar "Invitado Especial" y **ocultar** la línea `RESERVACIÓN PARA X PERSONAS` (tanto en la intro como en la sección 7.3).
5. Los datos del invitado **nunca** viajan en la URL: solo el código. Así el enlace no revela nombres ni cantidades.
6. Insertar los textos con `textContent`, nunca con `innerHTML`.
7. Si `personas` es 1, escribir "1 PERSONA" (singular).
8. Añadir `<meta name="robots" content="noindex, nofollow">` para que los buscadores no indexen la invitación.
9. Al cargar, **limpiar la URL visible** con `history.replaceState` solo si se desea ocultar el código (opcional, por defecto no hacerlo, para que el invitado pueda recargar la página).
10. Los códigos deben tener formato de 7 caracteres alfanuméricos en mayúsculas (como `WU2718J`), no secuenciales ni predecibles.

> **Nota de privacidad para el cliente:** al ser un solo archivo HTML, la tabla `CONFIG.invitados` queda visible si alguien inspecciona el código fuente. Es suficiente para evitar confusiones y para que un invitado no vea los datos de otro desde el enlace, pero no es seguridad real. Si se necesitara privacidad estricta, habría que mover la tabla a un servicio externo.

#### Entregable adicional: lista de enlaces

Además del HTML, el agente debe generar una pequeña tabla en Markdown (en su respuesta, no dentro del HTML) con el formato `Código | Invitado | Personas | Enlace completo`, usando una URL base de ejemplo, para que el cliente pueda copiar y enviar cada enlace.

---

## 5. Imágenes y assets

La primera versión **no tendrá las fotos de los novios** ni PNG botánicos reales. El agente debe:

- Crear **placeholders elegantes**: marcos polaroid con degradado crema→arena, ícono de cámara en trazo fino y la etiqueta "FOTO 1", "FOTO 2", "FOTO PANORÁMICA".
- Dibujar con **SVG inline / CSS** aproximaciones decorativas de: plumeros secos, ramas de eucalipto, sello de lacre, listón satinado y sobre. No usar imágenes externas ni hotlinks de terceros (solo CDNs permitidos).
- Que cada imagen se pueda sustituir **solo cambiando una URL o un base64 en `CONFIG.imagenes`** sin tocar el resto del código. Si la propiedad trae valor, usar `<img>`/`background-image`; si está vacía, usar el placeholder.
- Usar `loading="lazy"`, `decoding="async"` y dimensiones explícitas (`aspect-ratio`) para evitar saltos de layout.

---

## 6. Pantalla 1: Sobre sellado (intro)

**Layout** (100dvh, fondo `--c-cream`, scroll bloqueado hasta abrir):

1. Texto superior: `INVITACIÓN ESPECIAL PARA` (sans light, interletrado muy amplio, `--c-dark`).
2. Nombre: **"Familia / Molina Cerna"** en display serif grande, en dos líneas, centrado, `--c-dark`.
3. **Sobre** marrón (≈ `#5a3d30`, con sombreado en solapas y sombra suave inferior), ocupando ~85 % del ancho, con **sello de lacre circular** marrón oscuro con relieve de ramillete de lilas en el centro, y un **ramillete de plumeros secos** (beige y café) naciendo del sello, ligeramente inclinado.
4. Botón **ABRIR** (primario, rectangular, texto sans light con interletrado amplio).
5. Marca de agua **D&K** gigante en la parte inferior, cortada por el borde.

**Animación de entrada**: textos con fade + `y:20` en cascada, el sobre sube con `power3.out`, el sello brilla con un destello diagonal (shine) cada ~5 s, los plumeros se balancean ±1.5° (loop `sine.inOut`) y el sobre "flota" ±6 px.

**Secuencia al pulsar ABRIR (o tocar el sello)** — timeline GSAP de ~2.8 s:

1. El botón y textos hacen fade out.
2. El sello se "agrieta": leve escala 1.06 → se parte en dos mitades (clip-path o dos elementos) que caen/desvanecen con rotación, con pequeñas partículas de lacre.
3. La solapa gira con `rotateX(0 → -180deg)`, `perspective: 1200px`, `transform-origin: top`, con cambio de `z-index` a mitad de giro y sombra dinámica.
4. La carta crema sube desde el interior del sobre.
5. El conjunto hace zoom (`scale 1 → 1.6`) y se desvanece mientras la intro se retira con un **reveal circular (`clip-path: circle()`)** o deslizando hacia arriba, mostrando la invitación.
6. Se habilita el scroll, se llama a `ScrollTrigger.refresh()`, se dispara la animación del hero y (si existe `musicaUrl`) se inicia la música, aprovechando que hay gesto del usuario.

Debe existir también accesibilidad por teclado (`Enter`/`Space` en ABRIR) y un modo reducido sin 3D.

---

## 7. Pantalla 2: Invitación (secciones en orden)

### 7.1 Hero — "NOS CASAMOS"

- Fondo con **siluetas botánicas difuminadas** (blur, baja opacidad) sobre crema.
- Texto pequeño: `NOS CASAMOS` (sans, interletrado amplio).
- Nombres: **David & Keila** en display grande; el "&" en itálica caligráfica y más pequeño, centrado entre ambos nombres en 3 líneas (David / & / Keila).
- **Dos fotos tipo polaroid superpuestas** con marco `--c-sand`: la primera arriba-izquierda, la segunda abajo-derecha y más grande, con rotaciones leves (−3° y +2°), sombra suave y borde inferior más ancho.
- Plumeros secos (abajo-izquierda) y rama de eucalipto (arriba-derecha), cortados por el borde.
- **Animación**: nombres con reveal por máscara (línea por línea, `yPercent:100 → 0`); polaroids entran desde abajo con rotación y "se asientan" con `back.out(1.4)`; **parallax** en direcciones opuestas al hacer scroll; ornamentos con balanceo sutil.

### 7.2 Franja marquee "D&K"

- Banda de ~44 px de alto, fondo `--c-dark`, con el monograma **D&K** repetido en crema (display serif + & itálica), separados por espacios amplios.
- **Marquee infinito** horizontal continuo (CSS `@keyframes` o GSAP), que reacciona levemente a la velocidad del scroll (opcional).

### 7.3 Invitado

- `INVITACIÓN PARA` (etiqueta pequeña) → **Familia Molina Cerna** (display) → `RESERVACIÓN PARA / 3 PERSONAS` (sans, negrita en la línea de personas). Los valores vienen de `CONFIG`/URL.
- Animación: fade-up en cascada.

### 7.4 Cuenta regresiva

- **4 cajas** en fila con borde 1 px `--c-dark`, radio pequeño (≈ 6 px): **DÍAS · HORAS · MIN · SEG**. Número en display serif, etiqueta en sans diminuta.
- Cuenta hacia `CONFIG.fecha.iso` con `setInterval` de 1 s; cuando se cumpla, mostrar "¡Hoy es el gran día!". Manejar correctamente el desfase horario.
- Animación: al cambiar un número, **efecto flip/slide vertical** (el número saliente sube y el entrante viene desde abajo). Las cajas aparecen en cascada.

### 7.5 Calendario

- Rectángulo con borde fino 1 px `--c-dark` y padding generoso.
- Título `ENERO 2027` (sans, negrita, interletrado amplio).
- Fila de letras `D L M M J V S` en `--c-tan`.
- Una sola semana: `27 28 29 30 31 01 02`, en `--c-tan`, donde **"02" va dentro de un corazón sólido `--c-dark`** con el número en crema. (Sábado 2 de enero de 2027.)
- Animación: los números aparecen en cascada, el corazón se **dibuja/escala** con rebote y luego late suavemente (`scale 1 → 1.08`, loop lento).

### 7.6 Versículo

- Etiqueta `MATEO 19:6` en negrita + el texto en mayúsculas, centrado, interletrado amplio, `--c-mid`/`--c-dark`.
- Animación: reveal palabra por palabra o línea por línea (split manual, sin plugins de pago).

### 7.7 Itinerario

- Título **"Itinerario"** en display.
- Tres bloques centrados, cada uno con el nombre del evento en sans **negrita** mayúsculas y debajo la hora:
  - `BODA CIVIL` — `3:00 PM`
  - `CEREMONIA ECLESIÁSTICA` — `4:00 PM`
  - `RECEPCIÓN` — `5:00 PM`
- Unir con una **línea vertical fina** `--c-tan` que se dibuja con scroll (scrub) y puntos pequeños en cada evento.

### 7.8 Foto panorámica

- Imagen de ancho completo (sin márgenes laterales) con proporción ≈ 4:3.
- Animación: **reveal con `clip-path`** (inset desde abajo) + zoom-out interno (`scale 1.15 → 1`) con scrub. Placeholder si no hay foto.

### 7.9 Ubicación

- Título **"Ubicación"** en display.
- `CASA PIBETOS` en sans negrita + dirección en mayúsculas (`KM 18.5, VOLCÁN DE SAN SALVADOR, FINCA FLORENCIA.`).
- Imagen de **mapa satelital** (con pin rojo) en recuadro con ligero borde; debajo-izquierda, botón primario **CÓMO LLEGAR** que abre `mapsUrl` en nueva pestaña (`rel="noopener"`).
- Plumeros decorativos a la izquierda.
- Animación: el mapa se revela con clip-path y hace zoom suave; el pin cae con rebote; el botón hace relleno al hover.

### 7.10 Detalles (regalo)

- Título **"Detalles"** en display.
- Ilustración de **sobre crema/champagne** (degradado `--c-cream` → `--c-sand`) con sello de lacre marrón en el centro, **eucalipto y plumeros a la derecha**, y marca de agua **D&K** al fondo.
- Sobre la solapa, el texto: `EL MEJOR REGALO ES COMPARTIR ESTE DÍA CON USTEDES.` (negrita) + párrafo en mayúsculas.
- Animación: el sobre aparece con ligero `rotateX` y sombra creciente; el sello hace pulso sutil; el texto entra en cascada.

### 7.11 Código de vestimenta / paleta

- Párrafo en mayúsculas con el texto de `CONFIG.vestimenta.texto`.
- **5 círculos** (≈ 56 px) **ligeramente superpuestos** en fila, con los colores de la paleta, del más oscuro al más claro (el último con borde `--c-sand` para que no se pierda en el fondo).
- `NOTA:` en negrita + `EL USO DE ESTOS COLORES NO ES OBLIGATORIO.`
- Animación: círculos entran con `scale 0 → 1` en cascada (`back.out`), con pequeña separación y luego se juntan.

### 7.12 Listón y frase

- **Listón/cinta satinada** marrón (`--c-dark` → `--c-mid` con brillos) que cruza la pantalla en una curva ondulada, con plumeros a la izquierda.
- Animación: el listón se **dibuja con scroll (scrub)** vía máscara con `stroke-dashoffset`.
- Debajo, la frase en negrita y mayúsculas: `QUEREMOS CELEBRAR ESTE MOMENTO RODEADOS DE LAS PERSONAS QUE QUEREMOS.`

### 7.13 Confirmar asistencia

- Título **"Confirmar Asistencia"** en display (2 líneas).
- Línea: `ANTES DEL 15 DE DICIEMBRE DE 2026`.
- Botón primario **CONFIRMAR**: abre `https://wa.me/{whatsapp}?text={mensaje codificado}` al número **+503 7589-6581** (`CONFIG.rsvp.whatsapp = "50375896581"`). Sustituir `{nombre}`, `{personas}` y `{codigo}` con los datos del invitado y codificar con `encodeURIComponent`. Si el código no existe, usar `mensajeSinPersonas` (sin cantidad). Abrir en nueva pestaña con `rel="noopener"`. Si ya pasó la fecha límite, deshabilitarlo y mostrar un aviso discreto.
- Botón secundario **AGENDAR EN GOOGLE CALENDAR** (2 líneas, estilo suave `--c-sand`): genera el enlace `https://calendar.google.com/calendar/render?action=TEMPLATE&text=...&dates=...&details=...&location=...` con la fecha del evento (usar formato UTC `YYYYMMDDTHHmmssZ`: 3:00 PM El Salvador = 21:00 UTC), duración sugerida de 6 horas y la ubicación. Ofrecer también la descarga de un archivo `.ics` generado con Blob (opcional).
- Animación: botones con efecto magnético sutil en escritorio y ripple al tocar.

### 7.14 Footer

- Fondo `--c-dark` con **borde superior ondulado** (SVG path) que se funde con el crema.
- Texto: `CON MUCHO AMOR Y CARIÑO` (crema, sans, interletrado amplio) y debajo **David & Keila** en display grande crema, con "&" en itálica.
- Animación: la onda se mueve lentamente (loop) y los nombres aparecen con reveal.

---

## 8. Animaciones premium (resumen)

- **Scroll suave** con Lenis (con fallback nativo) y sincronizado con ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker`).
- **Reveal consistente**: fade + `y:30` + `power3.out` (0.9–1.2 s) con `stagger`, disparado una sola vez (`once: true`) al entrar al 85 % del viewport.
- **Reveals de texto** por máscara (líneas) en títulos display.
- **Parallax** en ornamentos botánicos, polaroids y marca de agua (diferentes velocidades).
- **Scrub** en listón, línea del itinerario y foto panorámica.
- **Micro-interacciones**: hover en botones, destello en sellos, latido del corazón, balanceo de plumeros.
- **Cursor/magnetismo** solo en dispositivos con `hover: hover`.
- **Preloader ligero** antes de la intro (monograma D&K con fade) mientras cargan fuentes (`document.fonts.ready`).
- Duraciones y eases centralizados en variables JS para que el movimiento sea coherente (elegante y lento, nunca brusco).
- `prefers-reduced-motion`: sin parallax, sin marquee, sin 3D; solo fades.

---

## 9. Responsive

- **Mobile (≤ 767 px)**: una columna, padding lateral 24 px, composición exacta de las referencias.
- **Tablet (768–1023 px)**: contenedor centrado de máximo 640 px; ornamentos más grandes; itinerario y calendario pueden ir en dos columnas.
- **Escritorio (≥ 1024 px)**: no estirar la composición de móvil. Usar un contenedor central de hasta ~720 px sobre un fondo `--c-cream` con ornamentos botánicos y marca de agua D&K extendidos a los costados, o un layout de dos columnas en secciones como Hero (texto + polaroids), Itinerario/Calendario y Ubicación/Detalles. El sobre de la intro mantiene proporción (máx. ~560 px de ancho).
- Usar `100dvh` en la intro (evita problemas de barra del navegador móvil), `clamp()` para tipografía y espacios, `aspect-ratio` para imágenes, y respetar `env(safe-area-inset-*)`.
- Probar en 360, 390, 430, 768, 1024, 1440 px sin scroll horizontal (`overflow-x: clip` en el contenedor principal).

---

## 10. Funcionalidades JS adicionales

- Lectura de parámetros URL (sección 4).
- Cuenta regresiva (7.4).
- Generación de enlaces de WhatsApp y Google Calendar (7.13).
- Botón flotante de música (esquina inferior derecha, ícono en trazo fino, estado on/off) **solo si** `CONFIG.musicaUrl` tiene valor.
- Metadatos: `<title>`, `<meta name="description">`, `theme-color` `#49352c`, y etiquetas Open Graph (el usuario añadirá la imagen de vista previa después). Emoji o SVG inline como favicon (monograma D&K).
- Idioma `lang="es"`.

---

## 11. Accesibilidad y rendimiento

- Contraste suficiente (texto `--c-dark` sobre `--c-cream`); no usar `--c-tan` para texto pequeño informativo, solo decorativo.
- HTML semántico (`<main>`, `<section>` con `aria-labelledby`, `<button>`, `<a>`), `alt` en imágenes informativas y `aria-hidden="true"` en ornamentos.
- Foco visible en botones y enlaces; todo operable con teclado.
- Peso objetivo del HTML < 1.5 MB sin imágenes reales (< 4 MB con fotos optimizadas).
- No bloquear el render: scripts con `defer` o al final del `body`.

---

## 12. Estructura esperada del archivo

```text
<!DOCTYPE html>
<html lang="es">
<head>
  meta, title, og, fuentes (@font-face o Google Fonts), <style> con variables :root
</head>
<body>
  <div id="preloader">
  <section id="intro">      <!-- Sobre sellado -->
  <main id="invitacion">    <!-- hero, marquee, invitado, contador, calendario, versículo,
                                 itinerario, foto, ubicación, detalles, vestimenta,
                                 listón, confirmar, footer -->
  <button id="musica">      <!-- opcional -->
  <script> CDNs (GSAP, ScrollTrigger, Lenis)
  <script> CONFIG + render + animaciones + utilidades
</body>
</html>
```

Organiza el JS en funciones: `initConfig()`, `initParams()`, `initIntro()`, `openEnvelope()`, `initCountdown()`, `initCalendar()`, `initScroll()`, `initAnimations()`, `initLinks()`, `initMusic()`.

---

## 13. Checklist de aceptación

- [ ] Un solo `.html` que funciona offline salvo CDNs.
- [ ] Paleta exacta de 5 colores aplicada con variables CSS.
- [ ] Textos idénticos a los indicados (mayúsculas, tildes y orden).
- [ ] Secuencia de sobre fluida (sello → solapa → carta → transición) a 60 fps.
- [ ] Contador funcional hacia el 2 de enero de 2027, 3:00 PM (UTC-6).
- [ ] Calendario con el 02 en corazón y semana 27–02.
- [ ] Botones CÓMO LLEGAR, CONFIRMAR y AGENDAR funcionando.
- [ ] `?x=WU2718J` muestra "Familia Molina Cerna" y "3 personas"; un código inválido o ausente muestra "Invitado Especial" sin cantidad.
- [ ] CONFIRMAR abre WhatsApp a +503 7589-6581 con el mensaje prellenado (nombre, personas y código).
- [ ] Se entrega la tabla de enlaces `Código | Invitado | Personas | Enlace`.
- [ ] Placeholders elegantes donde faltan fotos y assets, reemplazables desde `CONFIG.imagenes`.
- [ ] Responsive probado de 360 px a 1440 px sin desbordes.
- [ ] `prefers-reduced-motion` respetado.
- [ ] Sin errores en consola; sin dependencias fuera de las CDN permitidas.

---

## 14. Pendientes por definir (dejar marcados con `// PENDIENTE` en el código)

1. Fotos de los novios (2 polaroids + 1 panorámica).
2. PNG con fondo transparente de plumeros, eucalipto, sello de lacre, sobre crema y listón (si no, se usan los SVG/CSS de aproximación).
3. Imagen satelital del lugar y enlace exacto de Google Maps.
4. Lista completa de invitados con su código único y número de personas (solo está cargado `WU2718J`), y la URL base donde se publicará el archivo.
5. Archivos de fuentes (TTF) o confirmación de las alternativas de Google Fonts.
6. Música de fondo (opcional).
7. Imagen para vista previa al compartir por WhatsApp (Open Graph).