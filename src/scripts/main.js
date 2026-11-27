(() => {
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
  const links = [...nav.querySelectorAll('a[href^="#"]:not(.btn)')];
  const sections = links.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
  const markCurrent = () => {
    const y = window.innerHeight * 0.4;
    let current = null;
    sections.forEach(s => { if (s.getBoundingClientRect().top <= y) current = s.id; });
    links.forEach(l => l.classList.toggle('is-current', l.getAttribute('href') === '#' + current));
  };
  markCurrent();
  window.addEventListener('scroll', markCurrent, { passive: true });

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
