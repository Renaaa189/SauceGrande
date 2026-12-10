<div align="center">

<img src="assets/favicon.svg" width="72" alt="Logo de Sauce Grande">

# Sauce Grande

**Tu lugar junto al río · Delta de Tigre**

Sitio web de una cabaña con vista al arroyo Espera, rodeada de verde, en el Delta de Tigre (Buenos Aires, Argentina).

[![Ver sitio](https://img.shields.io/badge/Ver_sitio-renaaa189.github.io%2FSauceGrande-2f3e2a?style=for-the-badge)](https://renaaa189.github.io/SauceGrande/)

![HTML5](https://img.shields.io/badge/HTML5-e7dcc6?style=flat-square&logo=html5&logoColor=8a6a4c)
![CSS3](https://img.shields.io/badge/CSS3-e7dcc6?style=flat-square&logo=css3&logoColor=8a6a4c)
![JavaScript](https://img.shields.io/badge/JavaScript-e7dcc6?style=flat-square&logo=javascript&logoColor=8a6a4c)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-e7dcc6?style=flat-square&logo=github&logoColor=8a6a4c)

<br>

<img src="assets/img/hero-1200.jpg" alt="El arroyo Espera al atardecer" width="100%">

</div>

<br>

## 🌿 Sobre el proyecto

Sauce Grande es un alojamiento en el **arroyo Espera, altura 800**, en el Delta de Tigre. Este sitio reemplaza su antigua página en Carrd por una web propia que transmite la experiencia de hospedarse ahí: naturaleza, tranquilidad y vista al río.

El objetivo es que quien entre conozca la cabaña y pueda **consultar disponibilidad directamente por WhatsApp**, sin sistemas de reserva de por medio.

<table>
  <tr>
    <td><img src="assets/img/living-cocina-700.jpg" alt="Living y cocina"></td>
    <td><img src="assets/img/dormitorio-2-700.jpg" alt="Dormitorio"></td>
    <td><img src="assets/img/muelle-fogon-700.jpg" alt="Muelle y fogón"></td>
    <td><img src="assets/img/hamaca-arroyo-700.jpg" alt="Hamaca frente al arroyo"></td>
  </tr>
</table>

## ✨ Qué incluye

| Sección | Contenido |
|---|---|
| **Inicio** | Foto del arroyo a pantalla completa y accesos directos a WhatsApp y a la cabaña |
| **Sobre Sauce Grande** | Presentación del lugar y datos principales |
| **La cabaña** | Grilla de los espacios: cocina, comedor, living, dormitorio, baño y deck |
| **Comodidades** | Equipamiento con íconos propios y fotos del exterior |
| **Galería** | 14 fotos con visor ampliado, navegable con flechas, teclado y deslizando |
| **Ubicación** | Cómo llegar en lancha y mapa interactivo |
| **Contacto** | WhatsApp, Instagram y correo |

**Además:**

- 📱 Diseño responsive para celular, tablet y escritorio
- 💬 Botón flotante de WhatsApp con mensaje ya escrito
- 🎞️ Animaciones suaves al bajar, respetando la preferencia de "reducir movimiento"
- ⚡ Fotos optimizadas, carga diferida y mapa que se carga solo al tocarlo
- ♿ Navegación por teclado, textos alternativos y buen contraste
- 🔎 Metadatos para buscadores y redes sociales

## 🎨 Identidad visual

<table>
  <tr>
    <td align="center"><img src="https://img.shields.io/badge/%20-%20-24301f?style=for-the-badge" alt=""><br><sub>Verde bosque<br><code>#24301F</code></sub></td>
    <td align="center"><img src="https://img.shields.io/badge/%20-%20-7d8460?style=for-the-badge" alt=""><br><sub>Oliva<br><code>#7D8460</code></sub></td>
    <td align="center"><img src="https://img.shields.io/badge/%20-%20-d8c9ab?style=for-the-badge" alt=""><br><sub>Arena<br><code>#D8C9AB</code></sub></td>
    <td align="center"><img src="https://img.shields.io/badge/%20-%20-f8f4ec?style=for-the-badge" alt=""><br><sub>Crema<br><code>#F8F4EC</code></sub></td>
    <td align="center"><img src="https://img.shields.io/badge/%20-%20-8a6a4c?style=for-the-badge" alt=""><br><sub>Madera<br><code>#8A6A4C</code></sub></td>
  </tr>
</table>

- **Títulos:** [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond), una serif elegante
- **Textos y navegación:** [Manrope](https://fonts.google.com/specimen/Manrope), una sans-serif moderna
- **Logo:** un sauce dibujado en línea, que también se usa como favicon

## 📁 Estructura

```
SauceGrande/
├── index.html          → página única con todas las secciones
├── css/styles.css      → estilos (paleta y tipografías en :root)
├── js/main.js          → navbar, menú móvil, animaciones, galería y mapa
└── assets/
    ├── favicon.svg
    └── img/            → fotos en dos tamaños (-700 y -1200)
```

Es un sitio estático: no tiene dependencias ni paso de compilación.

## 🚀 Verlo en local

```bash
npx http-server . -p 5173
```

Y abrir <http://localhost:5173>.

## ✏️ Cómo editarlo

- **Textos:** están todos en `index.html`, ordenados por sección.
- **Contacto:** el número de WhatsApp, Instagram y correo están en `index.html`. El mensaje que se escribe solo en WhatsApp está en `js/main.js`, en `WA_TEXT`.
- **Fotos:** reemplazá el archivo en `assets/img/` con el mismo nombre, o cambiá la ruta en `index.html`.
- **Galería:** cada foto es un `<button class="gal-item">`. La clase `g-wide` la hace ocupar dos columnas. Para que la grilla quede pareja, *(fotos verticales + 2 × fotos anchas)* tiene que ser múltiplo de 4.
- **Colores y tipografías:** se cambian en las variables de `:root`, al principio de `css/styles.css`.

## 🌐 Publicación

El sitio se publica con **GitHub Pages** desde la rama `main`, carpeta raíz. Cada cambio que se sube a `main` se actualiza solo en uno o dos minutos.

## 📬 Contacto de Sauce Grande

- **WhatsApp:** [+54 9 11 5614-0053](https://wa.me/5491156140053)
- **Instagram:** [@saucegrande.tigre](https://www.instagram.com/saucegrande.tigre/)
- **Correo:** [delta.saucegrande@gmail.com](mailto:delta.saucegrande@gmail.com)

---

<div align="center">

Diseño y desarrollo por **[Renaaa189](https://github.com/Renaaa189)**

¿Querés una web así para tu proyecto? [Escribime por GitHub](https://github.com/Renaaa189)

</div>
