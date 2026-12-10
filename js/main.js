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
    iframe.src = 'https://maps.google.com/maps?q=-34.328034,-58.6236841&z=13&output=embed';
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

  /* ---------- Año ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
