// Animações leves, sem bibliotecas. Tudo respeita prefers-reduced-motion.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  document.getElementById('ano').textContent = new Date().getFullYear();

  // 0. Projetos (mesmos do site da BunnyTech). Para adicionar um, copie um bloco.
  //    cat: site | shop | app · phone: print em moldura de celular · isNew: selo "novo"
  const IMG = 'img/';
  const FEATURED = {
    name: 'Righttime Home Solution', where: 'Geórgia, EUA · site em inglês',
    desc: 'Reformas residenciais e comerciais na Geórgia. Cozinha, banheiro, piso, deck, pintura. Uma página para cada serviço, galeria de obras entregues e um formulário de orçamento que cai direto no e-mail do dono.',
    url: 'https://righttime-home-solution.vercel.app/', img: IMG + 'righttime.jpg' };
  const PROJECTS = [
    { name: 'Taberna do Chef Procópio', isNew: true, cat: 'site', where: 'Restaurante · Manaus',
      desc: 'Peixe amazônico dentro do Mercado Adolpho Lisboa. O cliente monta o pedido no site e manda pelo WhatsApp. Um selinho avisa se a cozinha está aberta agora.',
      url: 'https://taberna-chef-procopio-previa.vercel.app/', img: IMG + 'taberna.jpg' },
    { name: 'Pátio', isNew: true, cat: 'app', where: 'Revenda de carros · demonstração com dados de exemplo',
      desc: 'Cada carro do pátio, há quanto tempo está parado, quanto custou com os reparos e o lucro quando vende. E as garantias que estão para vencer.',
      url: 'https://patio-demo-kohl.vercel.app/', img: IMG + 'patio.jpg' },
    { name: 'Bunny Diet', isNew: true, cat: 'app', phone: true, where: 'Aplicativo · instala pelo navegador',
      desc: 'Projeto meu. Calcula a meta de calorias, monta o cardápio da semana com o que já tem na geladeira e faz a lista de compras. Funciona sem internet.',
      url: 'https://bunny-diet.vercel.app/', img: IMG + 'bunny-diet.jpg' },
    { name: 'Elo Suprimentos', isNew: true, cat: 'shop', where: 'Limpeza e escritório · Manaus',
      desc: '169 produtos, do saco de lixo ao papel A4, para escritórios, escolas e condomínios. O comprador escolhe o que precisa e pede orçamento num toque.',
      url: 'https://elo-suprimentos.vercel.app/', img: IMG + 'elo-suprimentos.jpg' },
    { name: 'RW Detailer', isNew: true, cat: 'site', where: 'Estética automotiva · Manaus',
      desc: 'Polimento, vitrificação e higienização interna, só com hora marcada. Por isso o site inteiro leva para um botão: agendar.',
      url: 'https://rw-detailer-opal.vercel.app/', img: IMG + 'rw-detailer.jpg' },
    { name: 'Studio Driven Dreams', isNew: true, cat: 'site', where: 'Estética automotiva · Manaus',
      desc: 'Mesmo ramo da RW, cara totalmente diferente. Escuro e caro, mais perto de site de montadora que de lava-jato.',
      url: 'https://studio-driven-dreams.vercel.app/', img: IMG + 'studio-driven-dreams.jpg' },
    { name: 'Pelo Faro Petshop', isNew: true, cat: 'site', where: 'Banho e tosa · Boa Vista',
      desc: 'Banho, tosa, táxi pet e uma lojinha. O dono do bicho agenda pelo celular sem precisar ligar.',
      url: 'https://pelo-faro-previa.vercel.app/', img: IMG + 'pelo-faro.jpg' },
    { name: 'Bunnytech Store', cat: 'shop', where: 'Loja de eletrônicos · React, TypeScript e Supabase',
      desc: 'Busca, carrinho, checkout e um painel para cadastrar produtos e acompanhar estoque e pedidos. 15 rotas, 72 componentes e 29 testes automatizados.',
      url: 'https://bunnytech.vercel.app/', img: IMG + 'bunnytech.jpg' },
    { name: 'Açaí Legal', cat: 'site', where: 'Rede de açaí · 6 lojas em Manaus',
      desc: 'Seis lojas, seis páginas, cada uma com horário, mapa e link de pedido. O cardápio é um só.',
      url: 'https://acai-legal.vercel.app/', img: IMG + 'acai-legal.jpg' },
    { name: 'Unipett', cat: 'site', where: 'Hospital veterinário 24h · Manaus',
      desc: 'Tem gente que chega às 2 da manhã com o cachorro passando mal, então a emergência fica no topo. Cada serviço tem uma mensagem de agendamento pronta.',
      url: 'https://unipett-previa.vercel.app/', img: IMG + 'unipett.jpg' },
    { name: 'GF Odontologia', cat: 'site', where: 'Consultório odontológico · Manaus',
      desc: 'Um antes e depois arrastável com casos reais, as doutoras, avaliações do Google e agendamento.',
      url: 'https://gf-odontologia-previa.vercel.app/', img: IMG + 'gf-odontologia.jpg' },
    { name: 'Amazon Animal Food', cat: 'site', where: 'Distribuidora pet · Manaus',
      desc: 'Não é para o dono do pet, é para o pet shop que revende. Linhas de produto, marcas exclusivas e tabela de preço sob pedido.',
      url: 'https://amazon-animal-previa.vercel.app/', img: IMG + 'amazon-animal.jpg' },
  ];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const domain = (u) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const shot = (p) => p.phone
    ? `<a class="frame frame--phone" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="Abrir ${esc(p.name)}"><div class="phone"><img src="${esc(p.img)}" alt="" loading="lazy" decoding="async"></div></a>`
    : `<a class="frame" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="Abrir ${esc(p.name)}">
         <div class="frame__chrome" aria-hidden="true"><i></i><i></i><i></i><u>${esc(domain(p.url))}</u></div>
         <div class="frame__img"><img src="${esc(p.img)}" alt="" loading="lazy" decoding="async"></div></a>`;

  const featEl = document.getElementById('featured');
  const gridEl = document.getElementById('grid');
  if (featEl && gridEl) {
    const F = FEATURED;
    featEl.innerHTML = `<div class="reveal">${shot(F)}</div>
      <div class="reveal" style="--i:1"><p class="eyebrow">Destaque · ${esc(F.where)}</p><h3>${esc(F.name)}</h3>
      <p>${esc(F.desc)}</p><a class="link" href="${esc(F.url)}" target="_blank" rel="noopener">${esc(domain(F.url))} ↗</a></div>`;
    gridEl.innerHTML = PROJECTS.map((p, i) => `
      <article class="card reveal" data-cat="${p.cat}" style="--i:${i % 2}">
        ${shot(p)}
        <h3>${esc(p.name)}${p.isNew ? '<span class="tag">novo</span>' : ''}</h3>
        <p>${esc(p.desc)}</p>
        <div class="meta">${esc(p.where)} · <a href="${esc(p.url)}" target="_blank" rel="noopener">abrir site ↗</a></div>
      </article>`).join('');

    const buttons = [...document.querySelectorAll('.filters button')];
    buttons.forEach((b) => b.addEventListener('click', () => {
      const f = b.dataset.f;
      buttons.forEach((x) => { const on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
      featEl.style.display = f === 'all' || f === 'site' ? '' : 'none';
      let n = 0;
      gridEl.querySelectorAll('.card').forEach((c) => {
        const show = f === 'all' || c.dataset.cat === f;
        c.classList.toggle('is-hidden', !show);
        c.classList.remove('is-filtering');
        if (show && !reduce) { c.style.setProperty('--i', n++); void c.offsetWidth; c.classList.add('is-filtering', 'is-visible'); }
      });
    }));
  }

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

  // 6. Ao clicar num projeto: animação curta da logo BunnyTech e depois abre o site em nova aba.
  //    Ctrl/Cmd/clique do meio abrem direto. Com reduced-motion, não anima.
  const LOGO = '<svg viewBox="10 0 81 120" aria-hidden="true"><path class="lp" pathLength="1" fill-rule="evenodd" d="M20 0a10 10 0 0 1 10 10V49.8A34 34 0 1 1 56 110H20A10 10 0 0 1 10 100V10A10 10 0 0 1 20 0Z M56 66a10 10 0 1 0 0 20a10 10 0 1 0 0-20Z"/><rect class="lp lp--ear" pathLength="1" x="38" y="6" width="20" height="48" rx="10" transform="rotate(16 48 54)"/></svg>';
  const overlay = document.createElement('div');
  overlay.className = 'launch';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML = `<div class="launch__logo">${LOGO}</div><p class="launch__name"></p>`;
  document.body.appendChild(overlay);
  const DURATION = 700;
  let busy = false;

  document.addEventListener('click', (e) => {
    const a = e.target.closest('#projetos a[target="_blank"], a[data-name]');
    if (!a || reduce || busy) return;
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    busy = true;
    const card = a.closest('.card, .featured');
    const name = a.dataset.name ?? card?.querySelector('h3')?.textContent.replace(/novo$/i, '').trim() ?? '';
    overlay.querySelector('.launch__name').textContent = name ? `abrindo ${name}` : 'abrindo';
    overlay.classList.remove('is-on'); void overlay.offsetWidth; overlay.classList.add('is-on');
    setTimeout(() => {
      // Sem o recurso 'noopener' aqui: com ele o window.open sempre devolve null,
      // e o fallback abria o site também na aba atual (aba duplicada).
      const w = window.open(a.href, '_blank');
      if (w) w.opener = null; // mesma proteção do noopener
      else location.href = a.href; // só se o navegador bloqueou a nova aba
      overlay.classList.remove('is-on');
      busy = false;
    }, DURATION);
  });
})();
