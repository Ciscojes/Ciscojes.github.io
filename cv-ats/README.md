# Currículums de Jesús Granados

Edita el contenido común en `cv.html`. La plantilla también se puede abrir en el navegador con los estilos de impresión de `cv.css`. Mantén el encabezado con nombre, perfil, contacto y enlaces. Dentro de `main`, usa `h2` para secciones, `h3` para títulos con un enlace opcional y `p` para párrafos de texto plano.

Ejecuta estos comandos en esta carpeta para regenerar y comprobar ambas versiones.

```sh
npm ci
npm run generate
npm run verify
```

Los dos scripts usan el generador compartido `generar-cv.js` con PDFKit e Inter. Generan documentos de una columna y una página A4. Las copias locales mantienen los nombres anteriores para conservar la compatibilidad.

| Versión | Copia local | Archivo en public/documentos |
| --- | --- | --- |
| Visual | Jesus_Granados_CV_ATS.pdf | Jesus_Granados_CV.pdf |
| ATS | Jesus_Granados_CV_ATS_una_columna.pdf | Jesus_Granados_CV_ATS.pdf |

La verificación comprueba los datos comunes a la web y la plantilla, la presencia de texto extraíble y enlaces, el número de páginas y la igualdad de las copias públicas con las locales. Revisa también la composición visual antes de publicar.
