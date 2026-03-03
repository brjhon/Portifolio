// anima as barras de skills quando a secao entra na tela
(function () {
  const bars = [...document.querySelectorAll('.meter > span[data-width]')];
  if (!bars.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        if (!el.dataset.animated) {
          el.style.width = el.dataset.width;
          el.dataset.animated = '1';
        }
        obs.unobserve(el);
      }
    });
  }, { threshold: .4 });
  bars.forEach(b => obs.observe(b));
})();

// Preloader de entrada (chip)
(function () {
  const preloader = document.getElementById('chipLoader');
  if (!preloader) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hideDelay = prefersReducedMotion ? 250 : 1100;
  let hidden = false;

  function hidePreloader() {
    if (hidden) return;
    hidden = true;
    preloader.classList.add('is-hidden');
    setTimeout(() => preloader.remove(), 520);
  }

  window.addEventListener('load', () => {
    setTimeout(hidePreloader, hideDelay);
  }, { once: true });

  // fallback para evitar travar overlay se algum recurso atrasar
  setTimeout(hidePreloader, 4000);
})();


// Theme switch opcional (se tiver um botao com id="themeSwitch")
(function () {
  const key = 'jw-theme'; const saved = localStorage.getItem(key);
  if (saved === 'dark') { document.body.classList.add('dark'); }
  const sw = document.getElementById('themeSwitch');
  if (sw) {
    sw.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      localStorage.setItem(key, document.body.classList.contains('dark') ? 'dark' : 'light');
    });
  }
})();

// Revela os cartoes da timeline ao entrar na tela
(function () {
  const cards = [...document.querySelectorAll('.tl-card')];
  if (!cards.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: .35 });
  cards.forEach(c => io.observe(c));
})();

/* =================== Sessao do Modal do Contato ============ */
(function(){
  const modal = document.getElementById('contactModal');
  const dialog = modal?.querySelector('.contact-dialog');
  const closeBtn = modal?.querySelector('.contact-close');
  const form = modal?.querySelector('#contactForm');

  function openModal(e){
    if(e) e.preventDefault();
    modal.classList.add('show');
    modal.setAttribute('aria-hidden','false');
    dialog?.focus();
  }
  function closeModal(){
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden','true');
  }

  // abre via qualquer elemento com data-contact-open OU links para #contact
  document.querySelectorAll('[data-contact-open], a[href="#contact"]')
    .forEach(el => el.addEventListener('click', openModal));

  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e)=>{ if(e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape' && modal.classList.contains('show')) closeModal(); });

  // Validacao simples
  form?.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const msg = form.querySelector('#message');
    [name,email,msg].forEach(i => i.classList.remove('input-error','input-success'));

    let ok = true;
    if(!name.value.trim()){ name.classList.add('input-error'); ok = false; }
    if(!/^\S+@\S+\.\S+$/.test(email.value)){ email.classList.add('input-error'); ok = false; }
    if(msg.value.trim().length < 8){ msg.classList.add('input-error'); ok = false; }

    if(ok){
      [name,email,msg].forEach(i => i.classList.add('input-success'));
      alert('Mensagem enviada! (demo)');
      form.reset();
      closeModal();
    }
  });
})();

/* ===============Sessao do rodape =============== */
(function(){
  // ano automatico
  const y=document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();

  // botao voltar ao topo
  const topBtn=document.querySelector('.to-top');
  const onScroll=()=>{ if(window.scrollY>400){ topBtn?.classList.add('show'); } else { topBtn?.classList.remove('show'); } };
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  topBtn?.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
})();


// Spotlight segue o mouse nos cards
(function(){
  function attachSpotlight(scope){
    scope.addEventListener('mousemove', (e)=>{
      const el = e.target.closest('.project-card, .skill-item');
      if(!el) return;
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      el.style.setProperty('--mx', x + '%');
      el.style.setProperty('--my', y + '%');
    });
  }
  attachSpotlight(document);
})();

// Barra de progresso no topo
(function(){
  const bar = document.getElementById('readProgress');
  if(!bar) return;
  const onScroll = ()=>{
    const h = document.documentElement;
    const scrolled = h.scrollTop;
    const height = h.scrollHeight - h.clientHeight;
    const pct = Math.max(0, Math.min(1, scrolled / (height || 1)));
    bar.style.width = (pct * 100) + '%';
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
})();

// Carrossel de destaque de projetos (centro + laterais)
(function(){
  const root = document.getElementById('projectSpotlight');
  if (!root) return;

  const prevBtn = document.getElementById('spotPrev');
  const nextBtn = document.getElementById('spotNext');
  const cardPrev = document.getElementById('spotCardPrev');
  const cardActive = document.getElementById('spotCardActive');
  const cardNext = document.getElementById('spotCardNext');
  const titleEl = document.getElementById('spotTitle');
  const descEl = document.getElementById('spotDesc');
  const liveEl = document.getElementById('spotLive');
  const codeEl = document.getElementById('spotCode');
  const kindPill = document.getElementById('spotKindPill');
  const typePill = document.getElementById('spotTypePill');
  const statusPill = document.getElementById('spotStatusPill');
  const swTitle = document.getElementById('spotWidgetTitle');
  const swLive = document.getElementById('spotWidgetLive');
  const swViews = document.getElementById('spotViews');
  const swViewsDelta = document.getElementById('spotViewsDelta');
  const swConv = document.getElementById('spotConv');
  const swConvDelta = document.getElementById('spotConvDelta');
  const swPeriod = document.getElementById('spotPeriod');
  const swBars = root.querySelectorAll('.sw-bar');
  const dotsWrap = document.getElementById('spotDots');
  const projCountEl = document.getElementById('projCount');

  const showcase = [
    {
      name: 'App COR Rio',
      kind: 'Mobile operacional',
      type: 'Mobile',
      status: 'Android publicado',
      metrics: { views: '58.4K', viewsDelta: '+21.7%', conv: '4.1K', convDelta: '+13.4%', period: 'Ultimos 30 dias', bars: [42,55,63,60,74,79,92] },
      desc: 'Aplicativo mobile para monitoramento operacional com estagio da cidade, clima, cameras e recursos em tempo real. Android publicado e iOS em desenvolvimento.',
      image: 'imagens/COR.jpeg',
      live: '#',
      code: '#'
    },
    {
      name: 'Daily Focus',
      kind: 'Web App de produtividade',
      type: 'App',
      status: 'Code',
      metrics: { views: '13.9K', viewsDelta: '+10.4%', conv: '980', convDelta: '+7.8%', period: 'Ultimos 7 dias', bars: [30,44,58,50,63,74,82] },
      desc: 'Aplicacao focada em rotina diaria com fluxo limpo, organizacao por prioridade e experiencia mobile-first.',
      image: 'imagens/Cubo.jpg',
      live: '#',
      code: 'https://github.com/brjhon/Daily-Focus'
    },
    {
      name: 'Apple Store',
      kind: 'Landing de ecommerce',
      type: 'Landing',
      status: 'Code',
      metrics: { views: '21.1K', viewsDelta: '+15.2%', conv: '1.4K', convDelta: '+9.6%', period: 'Ultimos 30 dias', bars: [26,39,53,61,69,78,89] },
      desc: 'Pagina inspirada em vitrine de produto com foco em apresentacao visual, secoes comerciais e navegacao objetiva.',
      image: 'imagens/sistemaINT.png',
      live: '#',
      code: 'https://github.com/brjhon/Apple-Store'
    },
    {
      name: 'ColdGend',
      kind: 'App Web',
      type: 'App',
      status: 'Live',
      metrics: { views: '41.2K', viewsDelta: '+18.6%', conv: '2.8K', convDelta: '+11.2%', period: 'Ultimos 30 dias', bars: [35,46,58,64,73,82,91] },
      desc: 'Sistema para monitorar status online/offline, login automatico e capturas com foco operacional.',
      image: 'imagens/COWEB.png',
      live: '#',
      code: '#'
    },
    {
      name: 'Performance Analytics Card',
      kind: 'Dashboard interativo',
      type: 'Dashboard',
      status: 'Code',
      metrics: { views: '24.5K', viewsDelta: '+12.3%', conv: '1.2K', convDelta: '+8.1%', period: 'Ultimos 7 dias', bars: [40,62,76,48,85,68,94] },
      desc: 'Componente visual com metricas e grafico para apresentar dados de produto de forma premium.',
      image: 'imagens/Dashboard.png',
      live: '#',
      code: 'https://github.com/servicoscor/DASHBOARD'
    }
  ];

  if (!showcase.length) return;
  if (projCountEl) projCountEl.textContent = String(showcase.length);
  let current = 0;
  let timer = null;
  root.dataset.dir = 'next';

  const mod = (n) => (n + showcase.length) % showcase.length;

  function fillCard(el, item, active){
    if (!el || !item) return;
    el.classList.toggle('is-active', !!active);
    el.innerHTML = `
      <img class="spot-image" src="${item.image}" alt="${item.name}">
      <span class="spot-layer"></span>
      <span class="spot-label">
        <span class="spot-name">${item.name}</span>
        <span class="spot-kind">${item.kind}</span>
      </span>
    `;
  }

  function setAction(el, href){
    if (!el) return;
    const enabled = href && href !== '#';
    el.href = enabled ? href : '#';
    el.classList.toggle('btn-disabled', !enabled);
    el.setAttribute('aria-disabled', String(!enabled));
    if (!enabled) {
      el.addEventListener('click', preventDisabled, { once: true });
    }
  }

  function preventDisabled(e){
    e.preventDefault();
  }

  function setMetricColor(el, value){
    if (!el) return;
    const positive = String(value || '').trim().startsWith('+');
    el.style.color = positive ? '#22c55e' : '#ef4444';
  }

  function setWidget(c){
    const m = c.metrics || {};
    if (swTitle) swTitle.textContent = c.name || 'Projeto';
    if (swLive) swLive.textContent = c.status || 'Code';
    if (swViews) swViews.textContent = m.views || '--';
    if (swViewsDelta) {
      swViewsDelta.textContent = m.viewsDelta || '--';
      setMetricColor(swViewsDelta, m.viewsDelta);
    }
    if (swConv) swConv.textContent = m.conv || '--';
    if (swConvDelta) {
      swConvDelta.textContent = m.convDelta || '--';
      setMetricColor(swConvDelta, m.convDelta);
    }
    if (swPeriod) swPeriod.textContent = m.period || 'Periodo';
    const bars = m.bars || [];
    swBars.forEach((bar, i) => bar.style.setProperty('--h', `${bars[i] ?? 45}%`));
  }

  function renderDots(){
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    showcase.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `spot-dot${i === current ? ' is-active' : ''}`;
      dot.setAttribute('aria-label', `Ir para projeto ${i + 1}`);
      dot.addEventListener('click', () => {
        current = i;
        render();
      });
      dotsWrap.appendChild(dot);
    });
  }

  function render(){
    root.classList.add('is-switching');
    const p = showcase[mod(current - 1)];
    const c = showcase[current];
    const n = showcase[mod(current + 1)];

    fillCard(cardPrev, p, false);
    fillCard(cardActive, c, true);
    fillCard(cardNext, n, false);

    if (titleEl) titleEl.textContent = c.name;
    if (descEl) descEl.textContent = c.desc;
    if (kindPill) kindPill.textContent = c.kind || 'Projeto';
    if (typePill) typePill.textContent = c.type || 'Tipo';
    if (statusPill) {
      statusPill.textContent = c.status || 'Code';
      statusPill.classList.remove('status-live', 'status-code');
      const statusText = (c.status || '').toLowerCase();
      const isLive = statusText.includes('live') || statusText.includes('publicado');
      statusPill.classList.add(isLive ? 'status-live' : 'status-code');
    }
    setWidget(c);
    setAction(liveEl, c.live);
    setAction(codeEl, c.code);
    renderDots();

    setTimeout(() => root.classList.remove('is-switching'), 460);
  }

  function goNext(){
    root.dataset.dir = 'next';
    current = mod(current + 1);
    render();
  }

  function goPrev(){
    root.dataset.dir = 'prev';
    current = mod(current - 1);
    render();
  }

  function startAuto(){
    stopAuto();
    timer = setInterval(goNext, 5000);
  }

  function stopAuto(){
    if (timer) clearInterval(timer);
  }

  prevBtn?.addEventListener('click', goPrev);
  nextBtn?.addEventListener('click', goNext);
  cardPrev?.addEventListener('click', goPrev);
  cardNext?.addEventListener('click', goNext);

  root.addEventListener('mouseenter', stopAuto);
  root.addEventListener('mouseleave', startAuto);
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
  });

  render();
  startAuto();
})();

// Reveal por scroll com stagger
(function(){
  const items = [
    ...document.querySelectorAll('.highlights-head, .h-card, .about-text, .about-aside, .skills .skills-col, .projects-head, .footer-top > *')
  ];
  if (!items.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    items.forEach(el => el.classList.add('in'));
    return;
  }

  items.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--reveal-delay', `${Math.min(i * 70, 280)}ms`);
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    });
  }, { threshold: .16, rootMargin: '0px 0px -6% 0px' });

  items.forEach((el) => io.observe(el));
})();

// Efeito magnetico em botoes/links de acao
(function(){
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (reduceMotion || !finePointer) return;

  const targets = document.querySelectorAll('.btn, .btn-primary, .btn-ghost, .filter-chip, .social');
  targets.forEach((el) => {
    el.classList.add('magnetic-target');

    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / r.width;
      const y = (e.clientY - r.top - r.height / 2) / r.height;
      el.style.transform = `translate(${x * 8}px, ${y * 8}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
})();

// Ripple no click de botoes principais
(function(){
  const targets = document.querySelectorAll('.btn, .btn-primary, .btn-ghost');
  targets.forEach((el) => {
    el.classList.add('has-ripple');
    el.addEventListener('click', (e) => {
      const r = el.getBoundingClientRect();
      const dot = document.createElement('span');
      dot.className = 'ripple-dot';
      dot.style.left = `${e.clientX - r.left}px`;
      dot.style.top = `${e.clientY - r.top}px`;
      el.appendChild(dot);
      setTimeout(() => dot.remove(), 620);
    });
  });
})();

// Animacao dos numeros dos KPIs
(function(){
  const nums = document.querySelectorAll('.kpi .num');
  if (!nums.length) return;

  const animate = (el) => {
    if (el.dataset.done) return;
    const text = el.textContent.trim();
    const match = text.match(/^(\D*)(\d+)(\D*)$/);
    if (!match) return;

    const prefix = match[1] || '';
    const target = Number(match[2] || 0);
    const suffix = match[3] || '';
    const duration = 1200;
    const start = performance.now();
    el.dataset.done = '1';

    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const value = Math.round(target * eased);
      el.textContent = `${prefix}${value}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animate(entry.target);
      io.unobserve(entry.target);
    });
  }, { threshold: .7 });

  nums.forEach((el) => io.observe(el));
})();

// Interacao do card Performance Analytics
(function(){
  const card = document.querySelector('.project-card-analytics');
  if (!card) return;

  const periods = card.querySelectorAll('.aw-period');
  const bars = card.querySelectorAll('.aw-bar');
  const viewsEl = card.querySelector('[data-metric="views"]');
  const viewsDeltaEl = card.querySelector('[data-metric="viewsDelta"]');
  const convEl = card.querySelector('[data-metric="conv"]');
  const convDeltaEl = card.querySelector('[data-metric="convDelta"]');
  const periodLabel = card.querySelector('[data-metric="periodLabel"]');
  const simulateBtn = card.querySelector('.aw-simulate');

  const data = {
    '7d': { views: '24.5K', viewsDelta: '+12.3%', conv: '1.2K', convDelta: '+8.1%', label: 'Ultimos 7 dias', bars: [40, 62, 76, 48, 85, 68, 94] },
    '30d': { views: '83.9K', viewsDelta: '+26.7%', conv: '4.7K', convDelta: '+14.9%', label: 'Ultimos 30 dias', bars: [35, 49, 58, 64, 71, 78, 86] },
    '90d': { views: '231K', viewsDelta: '+41.2%', conv: '13.6K', convDelta: '+22.4%', label: 'Ultimos 90 dias', bars: [28, 36, 44, 56, 66, 79, 92] }
  };

  function setBars(values){
    bars.forEach((bar, i) => {
      const value = values[i] ?? 40;
      bar.style.setProperty('--h', `${value}%`);
    });
  }

  function setDeltaColor(el, value){
    const isPositive = String(value).trim().startsWith('+');
    el.style.color = isPositive ? '#22c55e' : '#ef4444';
  }

  function applyPeriod(key){
    const d = data[key];
    if (!d) return;

    periods.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.period === key));

    if (viewsEl) viewsEl.textContent = d.views;
    if (viewsDeltaEl) {
      viewsDeltaEl.textContent = d.viewsDelta;
      setDeltaColor(viewsDeltaEl, d.viewsDelta);
    }
    if (convEl) convEl.textContent = d.conv;
    if (convDeltaEl) {
      convDeltaEl.textContent = d.convDelta;
      setDeltaColor(convDeltaEl, d.convDelta);
    }
    if (periodLabel) periodLabel.textContent = d.label;
    setBars(d.bars);
  }

  periods.forEach((btn) => {
    btn.addEventListener('click', () => applyPeriod(btn.dataset.period));
  });

  simulateBtn?.addEventListener('click', () => {
    const active = card.querySelector('.aw-period.is-active')?.dataset.period || '7d';
    const base = data[active]?.bars || [40, 62, 76, 48, 85, 68, 94];
    const simulated = base.map((v) => Math.max(18, Math.min(98, v + (Math.random() * 24 - 12))));
    setBars(simulated);
    setTimeout(() => applyPeriod(active), 1200);
  });
})();

// Controle do fundo de circuito: intensidade + parallax por scroll
(function(){
  const zone = document.querySelector('.circuit-zone');
  const bg = document.querySelector('.circuit-bg');
  const toggle = document.getElementById('fxToggle');
  if (!zone || !bg || !toggle) return;

  const storageKey = 'jw_fx_level';
  const cpuCores = navigator.hardwareConcurrency || 8;
  const deviceMemory = navigator.deviceMemory || 8;
  const optimizedDevice = cpuCores <= 4 || deviceMemory <= 4;
  const levels = optimizedDevice ? ['low', 'med'] : ['low', 'med', 'high'];
  const labels = { low: 'Leve', med: 'Medio', high: 'Forte' };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clamp(n, min, max){
    return Math.min(max, Math.max(min, n));
  }

  function factorFor(level){
    if (reduceMotion) return 0;
    if (level === 'low') return 10;
    if (level === 'high') return 30;
    return 18;
  }

  let level = localStorage.getItem(storageKey) || 'med';
  if (!levels.includes(level)) level = 'med';
  if (reduceMotion) level = 'low';
  if (optimizedDevice && level === 'high') level = 'med';

  function applyLevel(next){
    level = next;
    document.body.setAttribute('data-fx-level', level);
    toggle.textContent = `FX: ${labels[level]}`;
    localStorage.setItem(storageKey, level);
    updateParallax();
  }

  function nextLevel(){
    const idx = levels.indexOf(level);
    return levels[(idx + 1) % levels.length];
  }

  function updateParallax(){
    const vh = window.innerHeight || 1;
    const rect = zone.getBoundingClientRect();
    const centerOffset = ((rect.top + rect.height / 2) - (vh / 2)) / vh;
    const factor = factorFor(level);
    const shift = clamp(-centerOffset * factor, -factor, factor);
    bg.style.setProperty('--circuit-shift', `${shift.toFixed(2)}px`);
  }

  let ticking = false;
  function onFrame(){
    updateParallax();
    ticking = false;
  }
  function onScroll(){
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(onFrame);
  }

  toggle.addEventListener('click', () => {
    applyLevel(nextLevel());
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  document.addEventListener('visibilitychange', () => {
    document.body.setAttribute('data-fx-paused', document.hidden ? '1' : '0');
  });

  applyLevel(level);
  document.body.setAttribute('data-fx-paused', document.hidden ? '1' : '0');
  if (optimizedDevice) {
    toggle.title = 'Modo otimizado ativo neste dispositivo';
  }
})();



