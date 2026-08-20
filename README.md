# Demo: página personal con GitHub Pages

Plantilla lista para usar con las secciones: **Sobre mí, CV, Blog (que integra proyectos,
congresos, prensa, publicaciones y reconocimientos) y Contacto**. Paleta gris + celeste,
pensada para un perfil de matemática/exactas (incluye renderizado de fórmulas en TeX) y
selector de idioma ES/EN.

## 1. Estructura de carpetas

GitHub Pages sirve **archivos estáticos tal cual están en el repo**, así que no hace falta
ningún framework ni build step. Esta es la estructura mínima y la que usa esta demo:

```
my-page/                  ← este es el repositorio
├── index.html             ← página principal (obligatorio: debe llamarse index.html)
├── css/
│   └── style.css          ← estilos (paleta gris + celeste como variables CSS)
├── js/
│   ├── i18n.js             ← diccionario de traducciones ES/EN
│   └── script.js           ← menú, filtro del blog, cross-links CV↔Blog, TeX
├── images/
│   ├── profile.jpg         ← tu foto de perfil
│   └── congreso-1.jpg      ← foto usada en la entrada de congreso del blog
└── README.md               ← este archivo (opcional, no se publica como página)
```

## 2. Cómo está pensada la página: CV y Blog van de la mano

En vez de tener "CV", "Trayectoria" y "Proyectos" como secciones separadas, la demo quedó
en **dos** bloques que se citan mutuamente:

- **CV** — el resumen formal y compacto: Experiencia, Formación, Idiomas & herramientas,
  Perfiles. Cada renglón es una línea, como en cualquier CV.
- **Blog** — un feed único, filtrable por tipo (`Blog`, `Proyectos`, `Congresos`, `Prensa`,
  `Publicaciones`, `Reconocimientos`), donde esas mismas líneas del CV se **amplían**: fotos
  de congresos, recortes de diario, el resumen en TeX de una publicación, la historia
  completa detrás de una beca.

El vínculo entre ambos es el ícono `⤢` ("cross-reference"): un renglón del CV como
"Participación en congreso" lleva ese ícono, que apunta a la entrada correspondiente del
Blog (con la foto y la crónica completa); y esa entrada del Blog, a su vez, tiene el ícono
inverso que vuelve al renglón del CV. Al hacer click, la página hace scroll al destino y lo
resalta un instante para que el vínculo quede claro.

Cómo agregar un nuevo vínculo CV ↔ Blog:

1. Elegí un `id` único para el renglón del CV, ej. `id="cv-beca"`, y otro para la entrada del
   Blog, ej. `id="blog-reconocimiento-1"`.
2. En el título del renglón del CV, agregá:
   ```html
   <a href="#blog-reconocimiento-1" class="xref" data-xref-target="blog-reconocimiento-1" title="Ver en Blog">⤢</a>
   ```
3. Y en el título de la entrada del Blog, el enlace inverso:
   ```html
   <a href="#cv-beca" class="xref" data-xref-target="cv-beca" title="Ver en CV">⤢</a>
   ```

Si una entrada del Blog no tiene nada que ampliar del CV (por ejemplo, un posteo personal),
simplemente no le pongas el ícono `⤢` — no todas las entradas necesitan estar conectadas.

## 3. Cómo agregar una entrada nueva al Blog

Cada entrada es un `<article class="entry" data-type="...">` dentro de `<div class="entries__list">`,
en `index.html`. El atributo `data-type` determina en qué filtro aparece: `blog`, `proyecto`,
`congreso`, `prensa`, `publicacion` o `reconocimiento`.

Plantilla mínima (sin foto, sin TeX):

```html
<article class="entry" data-type="blog" id="blog-post-3">
  <div class="entry__content">
    <div class="entry__meta">
      <span class="entry__badge">Blog</span>
      <span class="entry__date">Abril 2026</span>
    </div>
    <h3 class="entry__title">Título de la entrada</h3>
    <p>Texto de la entrada.</p>
  </div>
</article>
```

Para sumarle una foto (como en la entrada de congreso), agregá `<img class="entry__image" src="images/tu-foto.jpg" alt="...">`
como primer hijo del `<article>`, antes de `.entry__content`.

## 4. Fórmulas en TeX

La demo carga [KaTeX](https://katex.org/) desde un CDN (ya incluido en el `<head>` de
`index.html`, no requiere instalación). Para escribir una fórmula en cualquier parte del
HTML, envolvela en un `<span class="tex">` o `<p class="tex">` con delimitadores TeX:

- En línea: `<span class="tex">\(\int_0^1 f(x)\,dx\)</span>`
- En bloque (centrada, su propia línea): `<p class="tex">\[ E = mc^2 \]</p>`

También podés usar `$$ ... $$` para bloque. El script se encarga de renderizarlas solas al
cargar la página — no hace falta tocar el JS. Es lo que usa la entrada de tipo `publicacion`
del Blog como ejemplo.

## 5. Selector de idioma (ES / EN)

La página tiene dos botones "ES" / "EN" arriba a la derecha del menú. Funciona así:

- `js/i18n.js` tiene un diccionario `translations` con una entrada por cada texto traducible,
  con su versión `es` y `en`.
- En el HTML, cada elemento traducible tiene un atributo `data-i18n="clave"` (o
  `data-i18n-alt="clave"` para el `alt` de una imagen, o `data-i18n-content="clave"` para el
  `content` de una meta tag).
- Al hacer click en ES o EN, el script reemplaza el contenido de todos esos elementos por la
  versión correspondiente del diccionario, guarda la preferencia en el navegador
  (`localStorage`), y vuelve a renderizar las fórmulas en TeX.

Cómo agregar un texto nuevo al selector:

1. En `index.html`, agregale `data-i18n="seccion.miTexto"` al elemento.
2. En `js/i18n.js`, agregá la entrada:
   ```js
   "seccion.miTexto": { es: "Tu texto en español", en: "Your text in English" },
   ```

Si un elemento tiene HTML anidado (como los íconos `⤢`, o un link), el valor del diccionario
puede incluir esas etiquetas tal cual — se insertan con `innerHTML`, así que se preservan en
los dos idiomas (fijate el ejemplo `cv.exp2.title` en `js/i18n.js`).

## 6. Subir el proyecto a GitHub por primera vez

Desde la carpeta `my-page`:

```bash
git init
git add .
git commit -m "Primera versión de mi página personal"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/my-page.git
git push -u origin main
```

(Creá antes el repositorio vacío en GitHub, con el nombre que quieras, por ejemplo `my-page`.)

## 7. Activar GitHub Pages

1. En GitHub, entrá al repositorio → **Settings**.
2. En el menú de la izquierda, click en **Pages**.
3. En **Build and deployment → Source**, elegí **Deploy from a branch**.
4. En **Branch**, elegí `main` y la carpeta `/ (root)` → **Save**.
5. Esperá 1-2 minutos: GitHub va a mostrar un aviso verde con la URL publicada.

## 8. Cómo ver la página publicada

- Si el repositorio se llama **`TU-USUARIO.github.io`** (el repo especial de perfil),
  la página queda en:
  ```
  https://TU-USUARIO.github.io/
  ```
- Si el repositorio tiene **cualquier otro nombre** (ej. `my-page`), la página queda en:
  ```
  https://TU-USUARIO.github.io/my-page/
  ```
- También podés confirmar la URL exacta en **Settings → Pages**, arriba de todo va a decir
  "Your site is live at ...".

## 9. Cómo actualizar la página una vez publicada

Cada vez que quieras cambiar algo (agregar una entrada al blog, corregir el CV, subir una
foto nueva), el flujo es siempre el mismo, desde la carpeta del proyecto:

```bash
# 1. Traé los últimos cambios del repositorio remoto (por si editaste algo desde otra compu)
git pull

# 2. Editá los archivos que necesites (index.html, css/style.css, js/i18n.js, fotos, etc.)

# 3. Revisá qué cambió
git status

# 4. Agregá y confirmá los cambios
git add .
git commit -m "Agrego entrada sobre el congreso de octubre"

# 5. Subilo a GitHub
git push
```

GitHub Pages vuelve a desplegar la página sola, 1-2 minutos después del `push` — no hace
falta repetir la configuración de Settings → Pages, esa parte solo se hace una vez. Podés
seguir el progreso del despliegue en la pestaña **Actions** del repositorio (o directamente
refrescando la página publicada pasado ese tiempo).

Tip: si vas a hacer varios cambios grandes (por ejemplo, cargar todas las publicaciones y
fotos de una vez), es buena práctica probarlos localmente primero (ver punto 11) antes de
hacer `push`, así no publicás una versión rota mientras la estás armando.

## 10. Personalizar la demo

- Cambiá los textos entre `[corchetes]` y los placeholders ("Tu Nombre", "Tu ciudad", etc.)
  en `index.html`.
- Reemplazá `images/profile.jpg` y `images/congreso-1.jpg` por tus fotos reales (mismo
  nombre de archivo, o actualizá la ruta en el HTML).
- Los colores y tipografías están centralizados como variables al principio de
  `css/style.css` (bloque `:root`). La paleta actual es gris + celeste:
  `--bg`, `--surface`, `--text`, `--text-muted` (grises) y `--accent` / `--accent-2`
  (los dos celestes). Cambiá solo esas líneas para ajustar el tono.
- El filtro del Blog funciona con el atributo `data-filter` de los botones contra
  `data-type` de cada `<article class="entry">`.

## 11. Probarlo en tu computadora antes de publicar

No hace falta servidor: simplemente abrí `index.html` con doble click en el navegador.
Si preferís simular un servidor local (recomendado si usás rutas relativas complejas):

```bash
# Python ya viene instalado en la mayoría de los sistemas
python3 -m http.server 8000
```

y abrí `http://localhost:8000` en el navegador.
