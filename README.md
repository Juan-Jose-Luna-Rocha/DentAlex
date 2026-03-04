Mi Landing Page - Plantilla base

Descripción
- Plantilla simple de landing page (HTML/CSS/JS) lista para personalizar.

Archivos creados
- `index.html` - Estructura principal.
- `css/styles.css` - Estilos responsivos.
 `js/script.js` - Interacciones básicas (toggle nav, smooth scroll, formulario simulado) y selector de tema claro/oscuro (persistente).

Vista previa local
1) Abrir `index.html` directamente en el navegador (doble clic) — funciona pero algunas funciones pueden requerir servidor.

2) (Recomendado) Ejecutar un servidor local con Python desde la carpeta del proyecto:

 Para alternar entre tema claro y oscuro, usa el botón de la cabecera (el icono de luna/sol). La preferencia se guarda en `localStorage`.
# Abrir PowerShell en la carpeta "c:\Users\juanj\OneDrive\Documentos\PaginaBase"
python -m http.server 8000; # luego abrir http://localhost:8000
Mi Landing Page - Plantilla base

Descripción
- Plantilla simple de landing page (HTML/CSS/JS) lista para personalizar para una fábrica de bolsas.

Archivos principales
- `index.html` - Estructura principal y secciones (hero, características, productos, servicios, precios, testimonios, FAQ, blog, contacto).
- `css/styles.css` - Estilos responsivos y variables para soporte de tema claro/oscuro.
- `js/script.js` - Interacciones: toggle nav, smooth scroll, formulario simulado, selector de tema (persistente) y pasarela de productos (carousel simple).

Vista previa local
1) Abrir `index.html` directamente en el navegador (doble clic) — funciona pero algunas funciones (p. ej. rutas relativas) pueden preferir un servidor.

2) (Recomendado) Ejecutar un servidor local con Python desde la carpeta del proyecto:

```powershell
Set-Location 'c:\Users\juanj\OneDrive\Documentos\PaginaBase'
python -m http.server 8000
# Abrir http://localhost:8000 en el navegador
```

Notas rápidas
- Tema claro/oscuro: usa el botón en la cabecera (icono). La preferencia se guarda en `localStorage`.
- Productos: se añadió una pasarela (carousel) con prev/next y miniaturas; las imágenes son placeholders (reemplaza por fotos reales de tus bolsas).

Personalización
- Cambia textos, imágenes y colores en `index.html` y `css/styles.css`.
- Para integrar el formulario de contacto con correo real, conecta `js/script.js` a tu backend o a un servicio (Formspree, Netlify Forms, etc.).

¿Siguiente paso?
- Puedo mejorar la pasarela con animaciones, añadir una galería con lightbox, o integrar un carrito básico. ¿Qué prefieres?
