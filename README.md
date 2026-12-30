
# Mauricho — Portfolio técnico

Sitio web personal orientado a presentar proyectos de electrónica,
computación y desarrollo tecnológico.

## Objetivo

Centralizar mis proyectos técnicos y facilitar el acceso a mis
repositorios, canales de comunicación y portfolios descargables.

El sitio está diseñado para ser actualizado progresivamente a medida
que desarrollo nuevos proyectos.

## Características

- Diseño oscuro con estética tecnológica.
- Identidad visual propia y favicon.
- Metadatos Open Graph para compartir enlaces.
- Interfaz responsive para computadoras, tablets y teléfonos.
- Animación de circuito electrónico mediante Canvas.
- Navegación interna y detección de la sección activa.
- Menú adaptable a dispositivos móviles.
- Portfolio de proyectos técnicos.
- Tarjetas interactivas con descripciones y tecnologías utilizadas.
- Enlaces a repositorios de GitHub.
- Soporte para español, italiano e inglés.
- Descarga del portfolio PDF en el idioma seleccionado.
- Formulario de contacto y enlaces a plataformas externas.

## Estructura del sitio

| Sección | Identificador | Descripción |
|---|---|---|
| Inicio | `#home` | Presentación y navegación principal |
| Portfolio | `#portafolio` | Proyectos técnicos |
| Contacto | `#contacto` | Formulario, redes y descarga del portfolio |

## Estructura de archivos

```text
page/
├── css/
│   └── style.css
├── img/
│   ├── favicon.png
│   ├── logo.png
│   └── preview.png
├── js/
│   └── main.js
├── pdf/
│   ├── Portfolio_EN.pdf
│   ├── Portfolio_ES.pdf
│   └── Portfolio_IT.pdf
├── index.html
└── README.md
```

- `index.html`: estructura y contenido base en español.
- `css/style.css`: estilos, animaciones y diseño responsive.
- `js/main.js`: navegación, interactividad, traducciones,
  animaciones y lógica del formulario de contacto.
- `img/`: recursos gráficos.
- `pdf/`: portfolios públicos descargables.

## Tecnologías utilizadas

- HTML5.
- CSS3.
- JavaScript.
- Canvas API.
- Web Storage API (localStorage).
- Google Fonts: Orbitron, Inter y JetBrains Mono.
- Font Awesome.
- EmailJS para el formulario de contacto.

El sitio no requiere frameworks frontend ni procesos de compilación.

Algunos recursos externos y el envío de mensajes requieren conexión
a Internet.

## Ejecución local

Desde la raíz del repositorio:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Abrir en el navegador:

```text
http://localhost:8000
```

Para detener el servidor, presionar `Ctrl+C` en la terminal.

Los cambios realizados sobre HTML, CSS y JavaScript pueden visualizarse
actualizando la página en el navegador.

## Internacionalización (i18n)

El sistema de idiomas está implementado en JavaScript mediante
el objeto `TRANSLATIONS`, definido en `js/main.js`.

Idiomas disponibles:

- `es`: español.
- `it`: italiano.
- `en`: inglés.

La función `applyLanguage(lang)` actualiza dinámicamente:

- Textos identificados mediante `data-i18n`.
- Placeholders mediante `data-i18n-placeholder`.
- Etiquetas de tecnologías mediante `data-i18n-stack`.
- Estado del selector de idiomas.
- Atributos de idioma del documento HTML.
- Enlace de descarga del portfolio PDF.

La preferencia de idioma se conserva mediante localStorage.

Al incorporar nuevos textos, se deben añadir sus traducciones
en los tres diccionarios y utilizar los atributos correspondientes
en el HTML.

## Actualización de proyectos

Para agregar o modificar un proyecto:

1. Editar el bloque correspondiente en `index.html`.
2. Incorporar o actualizar sus traducciones en `js/main.js`.
3. Revisar las tecnologías, descripciones y enlaces.
4. Verificar el funcionamiento en los tres idiomas.
5. Comprobar la visualización en diferentes tamaños de pantalla.

Los repositorios privados se mantienen identificados como tales.
Los enlaces públicos permiten consultar los proyectos disponibles.

## Portfolios PDF

Los documentos PDF se generan mediante un sistema LaTeX independiente,
ubicado en el repositorio privado del CV profesional.

| Idioma | Archivo |
|---|---|
| Español | `pdf/Portfolio_ES.pdf` |
| Italiano | `pdf/Portfolio_IT.pdf` |
| Inglés | `pdf/Portfolio_EN.pdf` |

El botón de descarga se encuentra en la sección Contacto.

Su enlace se actualiza automáticamente mediante `applyLanguage(lang)`
según el idioma activo.

### Actualizar los archivos PDF

En el equipo de desarrollo, generar nuevamente los portfolios públicos:

```bash
make -C ~/Privado/CV_Tramites/CV_Profesional public
```

Desde la raíz del repositorio de la página web:

```bash
cp -- ~/Privado/CV_Tramites/CV_Profesional/pdf/public/Portfolio_{EN,ES,IT}.pdf pdf/
```

El directorio privado debe estar montado antes de ejecutar estos
comandos.

Únicamente deben copiarse los portfolios públicos, no los currículums
privados ni la documentación administrativa.

## Responsividad

El diseño se adapta mediante Flexbox, Grid y media queries.

Se recomienda realizar pruebas con los siguientes anchos:

| Ancho | Dispositivo representativo |
|---:|---|
| 320 px | Móvil pequeño |
| 375 px | Móvil |
| 768 px | Tablet |
| 1024 px | Portátil |
| 1440 px | Escritorio |

Las tarjetas de proyectos adaptan su interacción a las características
del dispositivo.

## Verificación antes de publicar

- Comprobar la navegación entre secciones.
- Verificar el menú móvil.
- Probar los tres idiomas.
- Comprobar las tarjetas de proyectos.
- Verificar los enlaces externos.
- Descargar los tres portfolios PDF.
- Revisar el formulario de contacto.
- Comprobar que no existan errores en la consola del navegador.
- Verificar la ausencia de desplazamiento horizontal no deseado.

Comprobaciones adicionales:

```bash
git diff --check
node --check js/main.js
git status --short
```

La comprobación mediante Node.js requiere que esté instalado.

## Publicación

El sitio puede desplegarse mediante un servidor web estático,
sin compilación previa.

Los recursos necesarios para su publicación son:

- `index.html`
- `css/`
- `js/`
- `img/`
- `pdf/`

No se deben publicar el directorio `.git` ni otros archivos privados.

## Mantenimiento

Actualizar el contenido cuando se desarrollen nuevos proyectos,
se modifiquen los enlaces o se generen nuevas versiones de los
portfolios.

Mantener coherencia entre las versiones española, italiana e inglesa.

---

Desarrollado por Mauricho.
