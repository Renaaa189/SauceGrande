# Sauce Grande

Sitio web de Sauce Grande, cabaña con vista al río en el arroyo Espera (altura 800), Delta de Tigre.

Sitio estático (HTML + CSS + JS, sin dependencias ni build).

## Estructura

```
index.html        Página única con todas las secciones
css/styles.css    Estilos (paleta y tipografías en :root)
js/main.js        Navbar, menú móvil, animaciones, galería (lightbox) y mapa
assets/img/       Fotos optimizadas (versiones -700 y -1200)
assets/favicon.svg
```

## Ver en local

```
npx http-server . -p 5173
```

## Editar contenido

- **Contacto**: WhatsApp `5491156140053`, Instagram `saucegrande.tigre`, correo en `index.html`. El mensaje prellenado de WhatsApp está en `js/main.js` (`WA_TEXT`).
- **Fotos**: reemplazar en `assets/img/` manteniendo el nombre, o cambiar las rutas en `index.html`.
- **Galería**: cada foto es un `<button class="gal-item">`; `g-wide` la hace ocupar dos columnas. Con 4 columnas, la grilla queda pareja si (fotos verticales + 2 × fotos anchas) es múltiplo de 4.

Diseño y desarrollo: [Renaaa189](https://github.com/Renaaa189)
