# Portafolio de Jesús Granados

[Ver el sitio en GitHub Pages](https://ciscojes.github.io/)

Portafolio en español e inglés de desarrollo backend con Python, agentes de IA y AWS. La portada presenta ORQENTIVA, CloudPulse HA, JobRadar y Atajo. Los proyectos adicionales se pueden desplegar desde la misma sección.

## Desarrollo

Usa Node.js 22.12 o posterior y npm. Para instalar las dependencias y trabajar con Vite, ejecuta en la raíz del repositorio lo siguiente.

```sh
npm ci
npm run dev
```

- `index.html` contiene el perfil, la navegación, los datos estructurados y las traducciones de las secciones.
- `src/main.js` controla el menú móvil, el idioma y las fichas de proyecto. Cada proyecto tiene textos en español e inglés.
- `src/scss/main.scss` define la tipografía, el color y el diseño adaptable.
- `public/imagenes` conserva las capturas y una copia de la foto del perfil de GitHub. Las fuentes Inter y DM Mono y sus licencias se incluyen en `public/fonts`.
- Los dos currículums en español conservan sus [enlaces públicos](https://ciscojes.github.io/#contacto). Consulta la [guía de actualización](cv-ats/README.md).

## Verificación y publicación

```sh
npm ci --prefix cv-ats
npm run verify --prefix cv-ats
npm run build
npm run preview
```

Revisa el menú en pantalla estrecha, el cambio de idioma, las fichas de proyecto, el cierre con Escape, ambas descargas y los enlaces de contacto. El flujo de GitHub Actions compila y publica `dist/` en GitHub Pages al integrar cambios en `main`.
