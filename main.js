// Animações leves, sem bibliotecas. Tudo respeita prefers-reduced-motion.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  document.getElementById('ano').textContent = new Date().getFullYear();

  // 1. Revelar elementos ao rolar (uma vez só)
  const reveals = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    reveals.forEach((el) => io.observe(el));
  }

  // 2. Contadores do case: animam do 0 ao valor quando aparecem
  const fmt = new Intl.NumberFormat('pt-BR');
  const counters = document.querySelectorAll('.count');
  const runCounter = (el) => {
    const to = Number(el.dataset.to);
    const duration = 1200;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt.format(Math.round(to * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!reduce && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        cio.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => { el.textContent = '0'; cio.observe(el); });
  }

  // 3. Terminal digitando quando entra na tela
  const term = document.querySelector('[data-type]');
  if (term && !reduce && 'IntersectionObserver' in window) {
    const full = term.textContent;
    term.textContent = '';
    const tio = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      tio.disconnect();
      term.classList.add('is-typing');
      let i = 0;
      const step = () => {
        // Digita mais rápido nos espaços de alinhamento para não ficar arrastado
        const chunk = full[i] === ' ' ? 4 : 1;
        i = Math.min(i + chunk, full.length);
        term.textContent = full.slice(0, i);
        if (i < full.length) setTimeout(step, full[i - 1] === '\n' ? 260 : 18);
        else setTimeout(() => term.classList.remove('is-typing'), 1600);
      };
      step();
    }, { threshold: 0.5 });
    tio.observe(term);
  }

  // 4. Brilho do hero segue o cursor (só mouse, só desktop, só sem reduced-motion)
  const hero = document.querySelector('.hero');
  const glow = document.querySelector('.hero__glow');
  if (hero && glow && finePointer && !reduce) {
    let raf = 0;
    hero.addEventListener('pointermove', (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        glow.style.setProperty('--mx', `${e.clientX - r.left}px`);
        glow.style.setProperty('--my', `${e.clientY - r.top}px`);
        raf = 0;
      });
    }, { passive: true });
  }

  // 5. Nav: borda ao rolar + link da seção atual destacado
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const links = [...document.querySelectorAll('.nav__links a')];
  if ('IntersectionObserver' in window) {
    const sio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('is-active', a.hash === `#${entry.target.id}`));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach((s) => sio.observe(s));
  }
})();
