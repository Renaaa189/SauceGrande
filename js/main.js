/* Sauce Grande — interacción */
(() => {
  'use strict';

  const doc = document.documentElement;
  doc.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- WhatsApp: mensaje prellenado ---------- */
  const WA_TEXT = 'Hola! Quería consultar disponibilidad en Sauce Grande.';
  document.querySelectorAll('.js-wa').forEach((a) => {
    a.href = a.href.split('?')[0] + '?text=' + encodeURIComponent(WA_TEXT);
  });

  /* ---------- Navbar al hacer scroll ---------- */
  const nav = document.getElementById('nav');
  const hero = document.getElementById('inicio');
  const waFloat = document.getElementById('waFloat');

  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    const heroEnd = hero ? hero.offsetHeight * 0.7 : 400;
    const nearContact = document.getElementById('contacto').getBoundingClientRect().top < window.innerHeight * 0.6;
    waFloat.classList.toggle('is-visible', y > heroEnd && !nearContact);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menú móvil ---------- */
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('mobileMenu');

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.body.classList.toggle('menu-open', open);
    if (open) {
      menu.hidden = false;
      void menu.offsetWidth; // reflow para que la transición arranque
      menu.classList.add('is-open');
    } else {
      menu.classList.remove('is-open');
      setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 450);
    }
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- Animaciones de entrada ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    // Escalonado suave entre hermanos
    const groups = new Map();
    reveals.forEach((el) => {
      const p = el.parentElement;
      const i = groups.get(p) || 0;
      el.style.setProperty('--d', `${Math.min(i, 6) * 0.08}s`);
      groups.set(p, i + 1);
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Link activo en la navegación ---------- */
  const links = [...document.querySelectorAll('.nav__links a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = '#' + entry.target.id;
        links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Mapa (carga bajo demanda) ---------- */
  const mapBtn = document.getElementById('mapLoad');
  const loadMap = () => {
    const frame = document.getElementById('mapFrame');
    if (frame.querySelector('iframe')) return;
    const iframe = document.createElement('iframe');
    iframe.src = 'https://maps.google.com/maps?q=-34.328034,-58.6236841&z=14&output=embed';
    iframe.title = 'Mapa: ubicación de Sauce Grande en el arroyo Espera, Delta de Tigre';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    frame.appendChild(iframe);
    mapBtn.remove();
  };
  mapBtn.addEventListener('click', loadMap);

  /* ---------- Lightbox ---------- */
  const items = [...document.querySelectorAll('.gal-item')];
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCaption');
  const lbCount = document.getElementById('lbCount');
  const btnPrev = document.getElementById('lbPrev');
  const btnNext = document.getElementById('lbNext');
  const btnClose = document.getElementById('lbClose');
  let current = 0;
  let lastFocus = null;

  const sizeImage = () => {
    // Las fotos originales son chicas: se amplían como máximo ~1.8x para no perder nitidez.
    const nw = lbImg.naturalWidth || 800;
    lbImg.style.width = Math.min(nw * 1.8, window.innerWidth * 0.86, 1100, (window.innerHeight * 0.8) * (nw / (lbImg.naturalHeight || nw))) + 'px';
  };

  const show = (i) => {
    current = (i + items.length) % items.length;
    const item = items[current];
    const img = item.querySelector('img');
    const full = item.dataset.full || img.src;
    lbImg.classList.add('is-loading');
    const next = new Image();
    next.onload = () => {
      lbImg.src = full;
      lbImg.alt = img.alt;
      sizeImage();
      void lbImg.offsetWidth;
      lbImg.classList.remove('is-loading');
    };
    next.src = full;
    lbCap.textContent = img.dataset.caption || '';
    lbCount.textContent = `${String(current + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  };

  const open = (i) => {
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    show(i);
    void lb.offsetWidth;
    lb.classList.add('is-open');
    btnClose.focus();
  };

  const close = () => {
    lb.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => { lb.hidden = true; }, 300);
    if (lastFocus) lastFocus.focus();
  };

  items.forEach((btn, i) => {
    const img = btn.querySelector('img');
    btn.setAttribute('aria-label', `Ampliar foto: ${img.dataset.caption || img.alt}`);
    btn.addEventListener('click', () => open(i));
  });
  btnPrev.addEventListener('click', () => show(current - 1));
  btnNext.addEventListener('click', () => show(current + 1));
  btnClose.addEventListener('click', close);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  window.addEventListener('resize', () => { if (!lb.hidden) sizeImage(); });

  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
    else if (e.key === 'Tab') { // mantener el foco dentro del lightbox
      const f = [btnClose, btnPrev, btnNext];
      const idx = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(idx + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });

  // Deslizar en pantallas táctiles
  let touchX = null;
  lb.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) show(current + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---------- Nuestras visitas: carrusel de reseñas ----------
     Pegá acá las reseñas de Google que quieras mostrar, ordenadas como
     quieras que aparezcan. Solo se muestran las de 4 estrellas o más.
     Ejemplo:
     { nombre: 'Nombre', estrellas: 5, fecha: 'Hace 4 meses', texto: 'Texto de la reseña' },
  */
  const RESENAS = [
    { nombre: "Ana Soffiantini", estrellas: 5, fecha: "Hace un año", texto: "Un lugar mágico, amaneceres increíbles entre bruma, rió y árboles. Ensoñación permanente y descanso asegurado en una bellisima y confortable cabaña. Imperdible!!" },
    { nombre: "Mariela Tranquillo", estrellas: 5, fecha: "Hace un año", texto: "Excelente la cabaña, muy bien equipada con todo lo necesario para pasar hermosos días. Atención muy buena y atenta a nuestras necesidades. Volveremos" },
    { nombre: "Keila Rubano", estrellas: 5, fecha: "Hace un año", texto: "La cabaña es hermosa, el entorno, la vista y la atención lo más!! Ideal para unos días de desconexión" },
    { nombre: "Carsspots25", estrellas: 5, fecha: "Hace 4 meses", texto: "Hermosa ubicación, cabaña impecable, lo mejor por si querés tomarte unos días cerca del río" },
    { nombre: "Gonzalo Sierra", estrellas: 5, fecha: "Hace un año", texto: "Hermoso lugar, para descansar, reflexionar y compartir lindos momentos. Los dueños unos divinos." },
    { nombre: "Matias Laborde", estrellas: 5, fecha: "Hace un año", texto: "De los mejores lugares que visité! Muy buena atención, hermoso lugar para descansar. Volveremos pronto" },
    { nombre: "Andrea Carlina Simon Gerritsen", estrellas: 5, fecha: "Hace 10 meses", texto: "Hermosa cabaña con todas las comodidades para disfrutar unos lindos dias en la isla. Pasamos con 3 amigas, sin dudas vamos a volver 🙃" },
    { nombre: "Sofia Power", estrellas: 5, fecha: "Hace 10 meses", texto: "Me encanto la estancia, es un lugar muy cómodo y relajante para pasar el dia. Tuve una muy linda experiencia y me gustaria mucho regresar" },
    { nombre: "Santino Nicolás Martínez", estrellas: 5, fecha: "Hace 10 meses", texto: "Tuve una muy linda experiencia en esta cabaña, es muy cómoda, y esta en un lugar tranquilo y hermoso. La verdad que la pase muy bien, lo recomiendo mucho." },
    { nombre: "gera", estrellas: 5, fecha: "Hace un año", texto: "Increíble lugar! Los dueños son muy amables y serviciales! Sin duda volveré!!! Gracias chicos por todo ❤️❤️" },
  ];

  const carousel = document.getElementById('reviewsCarousel');
  const resenas = RESENAS.filter((r) => r.estrellas >= 4 && r.texto);

  if (carousel && resenas.length) {
    const track = carousel.querySelector('.rc__track');
    const dots = carousel.querySelector('.rc__dots');
    const starSvg = '<svg aria-hidden="true"><use href="#i-star"/></svg>';

    resenas.forEach((r, i) => {
      const slide = document.createElement('figure');
      slide.className = 'rc__slide';
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', 'reseña');
      slide.setAttribute('aria-label', `${i + 1} de ${resenas.length}`);

      const stars = document.createElement('span');
      stars.className = 'rc__stars';
      stars.setAttribute('role', 'img');
      stars.setAttribute('aria-label', `${r.estrellas} de 5 estrellas`);
      stars.innerHTML = starSvg.repeat(Math.round(r.estrellas));

      const quote = document.createElement('blockquote');
      quote.textContent = r.texto;

      const cap = document.createElement('figcaption');
      const name = document.createElement('strong');
      name.textContent = r.nombre;
      const meta = document.createElement('span');
      meta.textContent = [r.fecha, 'Google'].filter(Boolean).join(' · ');
      cap.append(name, meta);

      slide.append(stars, quote, cap);
      track.appendChild(slide);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'rc__dot';
      dot.setAttribute('aria-label', `Ver reseña ${i + 1}`);
      dot.addEventListener('click', () => { go(i); restart(); });
      dots.appendChild(dot);
    });

    let index = 0;
    let timer = null;
    const slides = [...track.children];
    const dotEls = [...dots.children];

    const go = (i) => {
      index = (i + slides.length) % slides.length;
      track.scrollTo({ left: slides[index].offsetLeft - track.offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
      dotEls.forEach((d, k) => d.setAttribute('aria-current', String(k === index)));
    };

    // Mantener el punto activo sincronizado al deslizar con el dedo
    let scrollT;
    track.addEventListener('scroll', () => {
      clearTimeout(scrollT);
      scrollT = setTimeout(() => {
        const i = Math.round(track.scrollLeft / track.clientWidth);
        if (i !== index) { index = i; dotEls.forEach((d, k) => d.setAttribute('aria-current', String(k === index))); }
      }, 120);
    }, { passive: true });

    const stop = () => { clearInterval(timer); timer = null; };
    const start = () => { if (!reduceMotion && slides.length > 1 && !timer) timer = setInterval(() => go(index + 1), 7000); };
    const restart = () => { stop(); start(); };

    carousel.querySelector('.rc__prev').addEventListener('click', () => { go(index - 1); restart(); });
    carousel.querySelector('.rc__next').addEventListener('click', () => { go(index + 1); restart(); });
    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);
    carousel.addEventListener('focusin', stop);
    carousel.addEventListener('focusout', start);
    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { go(index - 1); restart(); }
      if (e.key === 'ArrowRight') { go(index + 1); restart(); }
    });

    if (slides.length < 2) carousel.classList.add('rc--single');
    go(0);
    start();
  } else if (carousel) {
    carousel.closest('.reviews').classList.add('reviews--solo');
    carousel.remove();
  }

  /* ---------- Año ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
