(() => {
  // Orden de carga: el logo se arma, carga la foto del banner y recién
  // entonces se muestra la página (y después el aviso de promoción).
  // Si la red está muy lenta, a los 6 s se muestra igual.
  const splash = document.getElementById('splash');
  const heroImg = document.querySelector('.slide.is-active img, .vc-hero__frame img');
  const imgReady = (img) => new Promise((res) => {
    if (!img || (img.complete && img.naturalWidth)) return res();
    img.addEventListener('load', res, { once: true });
    img.addEventListener('error', res, { once: true });
  });
  const pageReady = Promise.race([
    Promise.all([imgReady(heroImg), document.fonts ? document.fonts.ready : null]),
    new Promise((res) => setTimeout(res, 6000)),
  ]);
  const announce = () => { window.cwReady = true; document.dispatchEvent(new Event('cw:ready')); };
  if (splash) {
    const MIN = 1300; // lo que tarda el logo en armarse
    pageReady.then(() => {
      setTimeout(() => {
        splash.classList.add('is-done');
        setTimeout(() => { splash.remove(); announce(); }, 500);
      }, Math.max(0, MIN - performance.now()));
    });
  } else {
    pageReady.then(announce);
  }

  const header = document.getElementById('header');
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  // Header shadow on scroll
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const closeMenu = () => { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  // Service tabs
  const tabs = document.querySelectorAll('.tab');
  const showTab = (name) => {
    tabs.forEach(t => {
      const on = t.dataset.tab === name;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    document.querySelectorAll('.panel').forEach(p => {
      const on = p.id === 'panel-' + name;
      p.hidden = !on;
      p.classList.toggle('is-active', on);
    });
  };
  tabs.forEach(t => t.addEventListener('click', () => showTab(t.dataset.tab)));
  // Highlight cards jump to the matching tab
  document.querySelectorAll('.strip__item[data-tab]').forEach(a =>
    a.addEventListener('click', () => showTab(a.dataset.tab)));

  // Active nav link
  // Only links that point to a section of *this* page take part.
  const links = [...nav.querySelectorAll('a[href*="#"]:not(.btn)')]
    .filter(l => new URL(l.href).pathname === location.pathname);
  const sections = links.map(l => document.getElementById(new URL(l.href).hash.slice(1))).filter(Boolean);
  const markCurrent = () => {
    const y = window.innerHeight * 0.4;
    let current = null;
    sections.forEach(s => { if (s.getBoundingClientRect().top <= y) current = s.id; });
    links.forEach(l => l.classList.toggle('is-current', new URL(l.href).hash === '#' + current));
  };
  markCurrent();
  window.addEventListener('scroll', markCurrent, { passive: true });

  // Nido page: highlight the section in the sticky sub-menu
  const sub = document.querySelector('.vc-subnav');
  if (sub) {
    const subLinks = [...sub.querySelectorAll('a[href^="#"]')];
    const subSecs = subLinks.map(l => document.querySelector(l.getAttribute('href')));
    const markSub = () => {
      const y = window.innerHeight * 0.35;
      let cur = -1;
      subSecs.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= y) cur = i; });
      subLinks.forEach((l, i) => l.classList.toggle('is-current', i === cur));
      if (cur >= 0) {
        const l = subLinks[cur];
        const box = l.parentElement;
        if (l.offsetLeft < box.scrollLeft || l.offsetLeft + l.offsetWidth > box.scrollLeft + box.clientWidth) {
          box.scrollTo({ left: l.offsetLeft - 16, behavior: 'smooth' });
        }
      }
    };
    markSub();
    window.addEventListener('scroll', markSub, { passive: true });
  }

  // Hero carousel
  const slider = document.querySelector('.slider');
  const slides = slider ? [...slider.querySelectorAll('.slide')] : [];
  if (slides.length > 1) {
    const dots = [...slider.querySelectorAll('.slider__dot')];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const DELAY = 6000;
    let index = 0;
    let timer = null;

    const go = (n) => {
      index = (n + slides.length) % slides.length;
      slides.forEach((s, i) => {
        const on = i === index;
        s.classList.toggle('is-active', on);
        s.toggleAttribute('inert', !on);
        if (on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
      });
      dots.forEach((d, i) => {
        d.classList.toggle('is-active', i === index);
        if (i === index) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
    };
    const stop = () => { clearInterval(timer); timer = null; };
    const start = () => {
      if (reduceMotion || timer) return;
      timer = setInterval(() => go(index + 1), DELAY);
    };
    const restart = () => { stop(); start(); };

    slider.querySelector('.slider__arrow--prev').addEventListener('click', () => { go(index - 1); restart(); });
    slider.querySelector('.slider__arrow--next').addEventListener('click', () => { go(index + 1); restart(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { go(i); restart(); }));

    // Pause while the user is looking at / interacting with it
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    slider.addEventListener('focusin', stop);
    slider.addEventListener('focusout', start);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

    // Swipe on touch screens
    let x0 = null, y0 = null;
    slider.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    slider.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { go(index + (dx < 0 ? 1 : -1)); restart(); }
      x0 = y0 = null;
    }, { passive: true });

    start();
  }

  // Floating WhatsApp button: hidden while the page hero (which has its own
  // WhatsApp button) is on screen, shown once the visitor scrolls past it.
  const waFloat = document.querySelector('.wa-float');
  const heroEl = document.querySelector('.slider, .vc-hero');
  if (waFloat && heroEl && 'IntersectionObserver' in window) {
    waFloat.classList.add('is-hidden');
    new IntersectionObserver(([e]) => waFloat.classList.toggle('is-hidden', e.isIntersecting), {
      rootMargin: '0px 0px -35% 0px',
    }).observe(heroEl);
  }

  if ('IntersectionObserver' in window) {

    // Reveal on scroll
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-in'));
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
