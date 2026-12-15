/* =========================================================
   HOTEL EL DORADO + QUEENS — lógica de la página
   - Secciones separadas con cortina dorada (como la web del gym)
   - Pantalla de carga: el emblema se llena de oro fundido
   - Reserva que arma el mensaje y abre WhatsApp
   - "Llave Dorada": cliente frecuente guardado solo en el celular
   - Bandeja de Queens: pedido al cuarto, mesa o para llevar
   - Clima real de La Oroya (Open-Meteo)
   GSAP + ScrollTrigger + Lenis si cargan; si no, todo funciona igual.
   ========================================================= */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const WA = '51976000529';                 // número real del hotel (Google y Facebook)
  const STORE = 'eldorado.cliente.v1';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const G = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined' && !reduce;
  if (G) gsap.registerPlugin(ScrollTrigger);
  const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=65`;

  /* ---------- Datos (de ejemplo hasta que el hotel confirme) ---------- */
  const ROOMS = [
    { id: 'simple', n: '201', name: 'Simple', price: 90, max: 1, bed: '1 cama de 1½ plaza', size: 'Ideal para el turno', img: U('1631049307264-da0ec9d70304'), more: [U('1576354302919-96748cb8299e'), U('1718894070114-6de0e98449a2')], desc: 'Para una persona que viene a trabajar: escritorio, cama temperada y silencio.' },
    { id: 'matrimonial', n: '202', name: 'Matrimonial', price: 120, max: 2, bed: '1 cama de 2 plazas', size: 'Para dos', img: U('1765423587693-afd93c579a2d'), more: [U('1699979306075-1b4c943a3b16'), U('1584622650111-993a426fbf0a')], desc: 'Cama grande y temperada, para parejas o para quien quiere más espacio.' },
    { id: 'doble', n: '203', name: 'Doble', price: 140, max: 2, bed: '2 camas de 1½ plaza', size: 'Para compañeros', img: U('1743410973740-153f463a74e0'), more: [U('1790774868320-64fd572a7aa7'), U('1587527901949-ab0341697c1e')], desc: 'Dos camas separadas: perfecta para dos compañeros de la misma guardia.' },
    { id: 'triple', n: '204', name: 'Triple', price: 180, max: 3, bed: '3 camas', size: 'Cuadrillas y familias', img: U('1790774877815-5358d88f4c52'), more: [U('1781004672179-9790a9623a77')], desc: 'Tres camas en un solo cuarto, para cuadrillas pequeñas o familias de viaje.' },
    { id: 'ejecutiva', n: '301', name: 'Ejecutiva', price: 160, max: 2, bed: '1 cama de 2 plazas', size: 'Para supervisores', img: U('1668260592478-a6513b0a690e'), more: [U('1771775528790-28d21016be3f'), U('1564540583246-934409427776')], desc: 'Más amplia, con mesa de trabajo y televisor grande. Pensada para visitas de empresa.' }
  ];
  const PLANS = {
    desayuno: { name: 'Con desayuno', add: 0 },
    media: { name: 'Media pensión', add: 25 },      // por persona y noche
    completa: { name: 'Pensión completa', add: 45 }
  };
  const REGIMES = [
    { id: 'libre', name: 'Unas noches', hint: 'tú eliges', nights: null, cycle: 0 },
    { id: '14x7', name: 'Guardia 14×7', hint: '14 noches', nights: 14, cycle: 21 },
    { id: '20x10', name: 'Guardia 20×10', hint: '20 noches', nights: 20, cycle: 30 },
    { id: '7x7', name: 'Guardia 7×7', hint: '7 noches', nights: 7, cycle: 14 },
    { id: '10x4', name: 'Guardia 10×4', hint: '10 noches', nights: 10, cycle: 14 },
    { id: 'mes', name: 'Por mes', hint: '30 noches', nights: 30, cycle: 30 }
  ];
  const SHIFTS = [
    { id: '7x7', code: '7×7', name: '7 días de trabajo, 7 de descanso', nights: 7, cycle: 14 },
    { id: '10x4', code: '10×4', name: '10 días de trabajo, 4 de descanso', nights: 10, cycle: 14 },
    { id: '14x7', code: '14×7', name: '14 días de trabajo, 7 de descanso', nights: 14, cycle: 21 },
    { id: '20x10', code: '20×10', name: '20 días de trabajo, 10 de descanso', nights: 20, cycle: 30 },
    { id: 'mes', code: 'Mes', name: 'Estadía larga de 30 noches', nights: 30, cycle: 30 },
    { id: 'libre', code: 'Semana', name: '7 noches, sin guardia fija', nights: 7, cycle: 0 }
  ];
  const discount = n => n >= 30 ? .15 : n >= 20 ? .12 : n >= 14 ? .10 : n >= 7 ? .05 : 0;

  const DISH = '<svg viewBox="0 0 48 48"><path d="M6 32h36M9 32a15 15 0 0 1 30 0M24 13v-3M21 10h6M4 36h40"/></svg>';
  const MENU = [
    { tab: 'Platos de fondo', items: [
      { n: 'Lomo saltado', p: 30, d: 'Lomo al wok con cebolla, tomate y papas fritas. Con arroz.', img: U('1741243412570-9638a8a8daee', 300) },
      { n: 'Tallarines a la huancaína con lomo', p: 32, d: 'Pasta en crema de ají amarillo con lomo a la plancha.', img: U('1627207644206-a2040d60ecad', 300) },
      { n: 'Carne a la plancha', p: 30, d: 'Corte de res con papas y ensalada.', img: U('1579366948929-444eb79881eb', 300) }
    ]},
    { tab: 'Piqueos y hamburguesas', items: [
      { n: 'Alitas BBQ', p: 26, d: 'Alitas en salsa barbacoa con papas. Para el partido.', img: U('1567620832903-9fc6debc209f', 300) },
      { n: 'Hamburguesa Queens', p: 22, d: 'Carne de res, queso, lechuga y tomate, con papas fritas.', img: U('1551782450-a2132b4ba21d', 300) }
    ]},
    { tab: 'Sopas', items: [
      { n: 'Sopa del día', p: 17, d: 'Sopa caliente para el frío. Pregunta cuál hay hoy.', img: U('1605909388460-74ec8b204127', 300) }
    ]},
    { tab: 'Desayuno', items: [
      { n: 'Desayuno del huésped', p: 0, d: 'Incluido con tu cuarto. En Queens o en tu puerta.', img: U('1533987316049-f862f4a9af19', 300) }
    ]},
    { tab: 'Bebidas', items: [
      { n: 'Caliente (jarra)', p: 25, d: 'La bebida de la casa para el frío.', img: U('1542990253-0d0f5be5f0ed', 300) },
      { n: 'Jugo de mango', p: 9, d: 'Natural, de los más pedidos.', img: U('1623065422902-30a2d299bbe4', 300) }
    ]}
  ];
  // Horario de Queens (Google): [abre, cierra] en horas; domingo cerrado. Índice 0 = domingo.
  const QHOURS = [null, [18, 23], [18, 22], [18, 23], [18, 22], [18, 22], [18, 22]];

  /* ---------- Utilidades de fecha y dinero ---------- */
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const [y, m, d] = (s || '').split('-').map(Number); return y ? new Date(y, m - 1, d) : null; };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const fmtDate = d => d ? d.toLocaleDateString('es-PE', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).replace(/\./g, '') : '';
  const fmtShort = d => d.toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' });
  const soles = n => 'S/ ' + Math.round(n).toLocaleString('en-US');
  const roomById = id => ROOMS.find(r => r.id === id) || ROOMS[1];
  const regById = id => REGIMES.find(r => r.id === id) || REGIMES[0];
  const nightly = (room, plan, people) => room.price + PLANS[plan].add * people;
  const totalFor = (room, plan, people, nights) => nightly(room, plan, people) * nights * (1 - discount(nights));
  const hour12 = h => h === 12 ? '12 m.' : (h % 12) + (h < 12 ? ' a. m.' : ' p. m.');

  /* ---------- Guardado local ---------- */
  const load = () => { try { return JSON.parse(localStorage.getItem(STORE)) || null; } catch { return null; } };
  const save = d => { try { localStorage.setItem(STORE, JSON.stringify(d)); } catch {} };
  const forget = () => { try { localStorage.removeItem(STORE); } catch {} };
  const newCode = () => { const a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < 4; i++) s += a[Math.floor(Math.random() * a.length)]; return 'ED-' + s; };
  const nextArrival = c => {
    const reg = regById(c.regimen); const last = parse(c.ultima?.llegada);
    if (!reg.cycle || !last) return today();
    let d = addDays(last, reg.cycle);
    while (d < today()) d = addDays(d, reg.cycle);
    return d;
  };

  /* =========================================================
     POLVO DE ORO (canvas): partículas que suben y brillan
     ========================================================= */
  const dust = (canvas, count = 70) => {
    if (!canvas || reduce) return { start() {}, stop() {} };
    const ctx = canvas.getContext('2d'); let W, H, parts = [], raf = 0, on = false;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const size = () => { W = canvas.offsetWidth; H = canvas.offsetHeight; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const mk = (y) => ({ x: Math.random() * W, y: y ?? Math.random() * H, r: Math.random() * 1.8 + .4, s: Math.random() * .35 + .1, dx: (Math.random() - .5) * .25, t: Math.random() * 6.28, ts: Math.random() * .04 + .01 });
    const frame = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        p.y -= p.s; p.x += p.dx + Math.sin(p.t) * .15; p.t += p.ts;
        if (p.y < -10) Object.assign(p, mk(H + 10));
        const a = .35 + Math.sin(p.t * 2) * .35 + .3;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `rgba(255,236,170,${a})`); g.addColorStop(.4, `rgba(226,181,78,${a * .5})`); g.addColorStop(1, 'rgba(226,181,78,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.28); ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    const n = innerWidth < 700 ? Math.round(count * .5) : count;
    return {
      start() { if (on) return; on = true; size(); if (!parts.length) parts = Array.from({ length: n }, () => mk()); frame(); },
      stop() { on = false; cancelAnimationFrame(raf); },
      resize() { if (on) size(); }
    };
  };
  const heroDust = dust($('#heroDust'), 80);
  addEventListener('resize', () => heroDust.resize && heroDust.resize());
  document.addEventListener('visibilitychange', () => { if (document.hidden) heroDust.stop(); else if (current === 'inicio') heroDust.start(); });

  /* =========================================================
     SMOOTH SCROLL (Lenis)
     ========================================================= */
  let lenis = null;
  if (typeof window.Lenis !== 'undefined' && !reduce && fine) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    if (G) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const r = t => { lenis.raf(t); requestAnimationFrame(r); }; requestAnimationFrame(r); }
  }
  const toTop = () => lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0);

  /* =========================================================
     NAVEGACIÓN: una sección a la vez, con cortina dorada
     ========================================================= */
  const views = $$('.view');
  const names = views.map(v => v.dataset.view);
  const nav = $('#nav'), cta = $('#navCta'), menu = $('#menu'), burger = $('#burger'), curtain = $('#curtain');
  const ownBooking = ['inicio', 'habitaciones', 'empresas', 'reservar']; // ya tienen su propio botón de reserva
  let current = null, busy = false;
  const fromHash = () => { const h = location.hash.slice(1); return names.includes(h) ? h : 'inicio'; };
  const viewOf = n => $(`.view[data-view="${n}"]`);

  const chrome = name => {
    const v = viewOf(name);
    $$('[data-link]').forEach(a => a.classList.toggle('is-current', a.dataset.link === name));
    cta.classList.toggle('is-hidden', ownBooking.includes(name));
    cta.tabIndex = ownBooking.includes(name) ? -1 : 0;
    $('#pagerNow').textContent = v.dataset.floor;
    $('#pagerName').textContent = v.dataset.title;
    document.title = (name === 'inicio' ? 'Hotel El Dorado y Queens Restaurante' : v.dataset.title + ' · Hotel El Dorado') + ' · La Oroya';
    nav.classList.remove('is-hidden');
  };
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    nav.classList.toggle('is-hidden', y > lastY && y > 500 && !menu.classList.contains('is-open'));
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });

  const mount = name => {
    views.forEach(v => v.classList.toggle('is-active', v.dataset.view === name));
    current = name; chrome(name); toTop(); lastY = 0; onScroll();
    videos(name);
    if (name === 'inicio') heroDust.start(); else heroDust.stop();
    if (name === 'reservar') refreshBooking();
    if (name === 'queens') paintTray();
    scenes(name);
  };
  const go = name => {
    if (busy) return;
    if (name === current) { lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); return; }
    if (reduce || !current || !curtain.animate) { mount(name); return; }
    busy = true; lenis && lenis.stop();
    const v = viewOf(name);
    $('#curtainFloor').textContent = { inicio: 'Planta baja · Recepción', habitaciones: 'Piso 2 · Habitaciones', queens: 'Piso 1 · Restobar', empresas: 'Para empresas', reservar: 'Recepción', contacto: 'Av. Grau 971' }[name] || '';
    $('#curtainTitle').textContent = v.dataset.title;
    const ease = 'cubic-bezier(.77,0,.18,1)';
    const txt = [$('#curtainFloor'), $('#curtainTitle'), $('.curtain__laurel')];
    curtain.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 750, easing: ease, fill: 'forwards' }).onfinish = () => {
      txt.forEach((t, i) => t.animate([{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: i * 60, easing: 'cubic-bezier(.19,1,.22,1)', fill: 'both' }));
      setTimeout(() => {
        mount(name);
        setTimeout(() => {
          txt.forEach(t => t.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(-30px)' }], { duration: 350, easing: 'ease-in', fill: 'forwards' }));
          curtain.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 750, delay: 180, easing: ease, fill: 'forwards' }).onfinish = () => {
            busy = false; lenis && lenis.start(); if (G) ScrollTrigger.refresh();
          };
        }, 380);
      }, 120);
    };
  };
  const toggleMenu = open => {
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.body.style.overflow = open ? 'hidden' : '';
    if (lenis) open ? lenis.stop() : lenis.start();
  };
  burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('is-open')));
  addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href').slice(1);
    if (!names.includes(id)) return;
    e.preventDefault(); toggleMenu(false);
    if (id !== current) history.pushState(null, '', '#' + id);
    go(id);
  });
  addEventListener('popstate', () => go(fromHash()));

  /* ---------- Videos: se cargan solo en la sección visible ---------- */
  const videos = name => {
    const small = innerWidth < 760 || (navigator.connection && navigator.connection.saveData);
    $$('video[data-src-sm]').forEach(vd => {
      const inView = vd.closest('.view').dataset.view === name;
      if (inView) {
        if (!vd.src) { vd.src = small ? vd.dataset.srcSm : vd.dataset.srcLg; vd.load(); }
        if (!reduce) vd.play().catch(() => {});
      } else if (vd.src) vd.pause();
    });
  };

  /* =========================================================
     ANIMACIONES POR SECCIÓN (GSAP)
     ========================================================= */
  const splitWords = el => {
    if (el.dataset.done) return; el.dataset.done = '1';
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
          const w = document.createElement('span'); w.className = 'w';
          const i = document.createElement('span'); i.className = 'wi'; i.textContent = t;
          w.appendChild(i); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR' && n.tagName !== 'EM') walk(n);
    });
    walk(el);
  };
  if (G) $$('[data-split]').forEach(splitWords);
  let ctx = null, heroDone = false;
  const scenes = name => {
    if (!G) { $$('.cell').forEach(c => c.classList.add('is-in')); counters(viewOf(name), false); return; }
    ctx && ctx.revert();
    const v = viewOf(name);
    ctx = gsap.context(() => {
      $$('[data-split]', v).forEach(el => gsap.from($$('.wi, em', el), { yPercent: 110, opacity: 0, duration: 1.1, stagger: .04, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
      $$('.eyebrow', v).forEach(el => gsap.from(el, { opacity: 0, x: -20, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 94%' } }));
      ScrollTrigger.batch($$('.cell, .review, .room, .shift, .rule, .process__item, .step, .frame, .card-deco, .faq details', v), {
        start: 'top 92%', once: true,
        onEnter: els => { gsap.from(els, { y: 50, opacity: 0, duration: 1, stagger: .07, ease: 'expo.out' }); els.forEach(e => e.classList.add('is-in')); }
      });
      counters(v, true);
      if (name === 'inicio') {
        if (!heroDone) { heroDone = true; heroIntro(); }
        gsap.to('.hero__video', { yPercent: 14, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
        const mq = $('.marquee__track');
        ScrollTrigger.create({ trigger: '.marquee', start: 'top bottom', end: 'bottom top', onUpdate: s => gsap.to(mq, { skewX: -gsap.utils.clamp(-8, 8, s.getVelocity() / 260), duration: .4, overwrite: true }) });
        gsap.timeline({ scrollTrigger: { trigger: '#reveal', start: 'top top', end: 'bottom bottom', scrub: 1 } })
          .fromTo('.reveal__frame', { clipPath: 'inset(26% 30% 26% 30% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' }, 0)
          .fromTo('.reveal__video', { scale: 1.3 }, { scale: 1, ease: 'none' }, 0)
          .fromTo('.reveal__l--1', { x: '-30vw' }, { x: 0, ease: 'none' }, 0)
          .fromTo('.reveal__l--2', { x: '30vw' }, { x: 0, ease: 'none' }, 0)
          .fromTo('.reveal__l--3', { x: '-20vw', scale: .9 }, { x: 0, scale: 1, ease: 'none' }, 0);
        gsap.from('.bars i', { scaleX: 0, transformOrigin: 'left', duration: 1.4, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: '.bars', start: 'top 90%' } });
        gsap.from('.thermo__ico', { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.thermo', start: 'top 85%' } });
      }
      if (name === 'queens') {
        gsap.from('.qhero__logo', { scale: .6, rotate: -20, opacity: 0, duration: 1.4, delay: .3, ease: 'expo.out' });
      }
      if (name === 'empresas') gsap.from('.helmet', { y: -30, opacity: 0, duration: 1.2, delay: .3, ease: 'bounce.out' });
      gsap.from('.foot__word span', { yPercent: 100, opacity: 0, duration: 1.2, stagger: .06, ease: 'expo.out', scrollTrigger: { trigger: '.foot__word', start: 'top 98%' } });
    });
    ScrollTrigger.refresh();
  };
  function counters(v, animate) {
    $$('[data-count]', v).forEach(el => {
      const to = +el.dataset.count, dec = +(el.dataset.dec || 0);
      const out = x => x.toFixed(dec).replace('.', ',');
      if (!animate) { el.textContent = out(to); return; }
      const o = { x: 0 }; el.textContent = out(0);
      gsap.to(o, { x: to, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' }, onUpdate: () => el.textContent = out(o.x) });
    });
  }
  function heroIntro() {
    gsap.set('.hero__title .line__in', { yPercent: 115 });
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .from('.hero__media', { clipPath: 'inset(44% 0% 44% 0%)', duration: 1.6, ease: 'expo.inOut' })
      .from('.hero__video', { scale: 1.3, duration: 2.2 }, '<.1')
      .to('.hero__title .line__in', { yPercent: 0, duration: 1.3, stagger: .12 }, '-=1.4')
      .from(['.hero__kicker', '.hero__rot', '.hero__lead', '.hero__badge'], { opacity: 0, y: 30, duration: 1, stagger: .08 }, '-=1')
      .from('.quick', { opacity: 0, y: 40, duration: 1.1 }, '-=.8');
  }

  /* ---------- Palabra que rota ---------- */
  const rots = $$('.rot'); let ri = 0;
  if (!reduce && rots.length) setInterval(() => {
    if (current !== 'inicio' || document.hidden) return;
    const a = rots[ri]; ri = (ri + 1) % rots.length; const b = rots[ri];
    a.classList.remove('is-active'); a.classList.add('is-out');
    b.classList.remove('is-out'); b.classList.add('is-active');
    setTimeout(() => a.classList.remove('is-out'), 700);
  }, 2400);

  /* =========================================================
     PANTALLA DE CARGA: oro fundido (2,2 s; 0,7 s si ya entró)
     ========================================================= */
  const loader = $('#loader');
  const seen = sessionStorage.getItem('eldorado.visto');
  const loaderDust = dust($('#loaderDust'), 60);
  const wave = $('#meltWave'), bar = $('#loaderBar'), count = $('#loaderCount');
  const dur = reduce ? 200 : seen ? 700 : 2200;
  let t0 = 0, closed = false;
  const melt = t => {
    if (closed) return;
    if (!t0) t0 = t;
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    const y = 122 - e * 130, ph = t / 220;
    const a = 4 * (1 - e) + 1;
    let d = `M0 ${y.toFixed(1)}`;
    for (let x = 10; x <= 120; x += 10) d += ` L${x} ${(y + a * Math.sin(ph + x / 14)).toFixed(1)}`;
    wave.setAttribute('d', d + ' V140 H0Z');
    bar.style.transform = `scaleX(${e})`;
    count.textContent = Math.round(e * 100);
    if (p < 1) requestAnimationFrame(melt); else setTimeout(openLoader, 220);
  };
  function openLoader() {
    if (closed) return; closed = true;
    sessionStorage.setItem('eldorado.visto', '1');
    mount(fromHash());
    loader.classList.add('is-out');
    document.body.classList.remove('is-loading');
    setTimeout(() => { loaderDust.stop(); loader.remove(); }, 1000);
  }
  loader.addEventListener('click', openLoader);
  loaderDust.start();
  requestAnimationFrame(melt);

  /* =========================================================
     EFECTOS: cursor, botones magnéticos, luz del bento, tarjeta
     ========================================================= */
  if (fine) {
    const cur = $('#cursor'), lab = $('#cursorLabel');
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; }, { passive: true });
    const loop = () => { cx += (x - cx) * .2; cy += (y - cy) * .2; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); };
    loop();
    document.addEventListener('mouseover', e => {
      const t = e.target.closest('[data-hover], button, a, .room, .shift, .chip, .plan');
      if (!t) { cur.classList.remove('is-hover', 'is-label'); return; }
      if (t.dataset.cursor) { lab.textContent = t.dataset.cursor; cur.classList.add('is-label'); cur.classList.remove('is-hover'); }
      else { cur.classList.add('is-hover'); cur.classList.remove('is-label'); }
    });
    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
      b.addEventListener('mouseleave', () => { b.style.transform = ''; });
    });
  }
  $$('.cell').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));
  $$('[data-tilt]').forEach(c => {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      c.style.transform = `perspective(900px) rotateY(${(px - .5) * 16}deg) rotateX(${(.5 - py) * 14}deg)`;
      c.style.setProperty('--sx', `${px * 100}%`); c.style.setProperty('--sy', `${py * 100}%`);
    });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  });

  /* ---------- Mina: la luz del casco sigue al mouse (o se mueve sola) ---------- */
  const mine = $('#mine');
  if (fine) mine.addEventListener('pointermove', e => {
    const r = mine.getBoundingClientRect();
    mine.style.setProperty('--lx', `${e.clientX - r.left}px`); mine.style.setProperty('--ly', `${e.clientY - r.top}px`);
  });
  else if (!reduce) {
    const sway = t => { if (current === 'empresas') { mine.style.setProperty('--lx', `${50 + Math.sin(t / 1800) * 28}%`); mine.style.setProperty('--ly', `${40 + Math.cos(t / 2300) * 14}%`); } requestAnimationFrame(sway); };
    requestAnimationFrame(sway);
  }

  /* =========================================================
     EN VIVO: clima de La Oroya y Queens abierto o cerrado
     ========================================================= */
  const paintTemp = (now, min, max) => {
    $('#tempNow').textContent = Math.round(now);
    $('#tempRange').textContent = `Hoy entre ${Math.round(min)} °C y ${Math.round(max)} °C. `;
    const lt = $('#liveTemp'); lt.hidden = false; lt.textContent = `La Oroya ${Math.round(now)} °C`;
    const h = Math.max(6, Math.min(80, ((now + 10) / 35) * 80));
    const m = $('#mercury'); m.setAttribute('y', String(92 - h)); m.setAttribute('height', String(h + 4));
  };
  fetch('https://api.open-meteo.com/v1/forecast?latitude=-11.547&longitude=-75.934&current=temperature_2m&daily=temperature_2m_min,temperature_2m_max&timezone=America%2FLima&forecast_days=1')
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(d => paintTemp(d.current.temperature_2m, d.daily.temperature_2m_min[0], d.daily.temperature_2m_max[0]))
    .catch(() => { $('#mercury').setAttribute('y', '60'); $('#mercury').setAttribute('height', '36'); });

  const queensNow = () => {
    const n = new Date(), d = n.getDay(), h = n.getHours() + n.getMinutes() / 60, t = QHOURS[d];
    if (t && h >= t[0] && h < t[1]) return `Abierto ahora · cierra a las ${hour12(t[1])}`;
    if (t && h < t[0]) return `Hoy abre a las ${hour12(t[0])}`;
    let k = 1; while (!QHOURS[(d + k) % 7]) k++;
    const nd = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'][(d + k) % 7];
    return `Cerrado ahora · abre ${k === 1 ? 'mañana' : 'el ' + nd} a las ${hour12(QHOURS[(d + k) % 7][0])}`;
  };
  $('#queensStatus').textContent = queensNow() + ' · Sport & Music';
  const dayRow = $$('.hours tr')[(new Date().getDay() + 6) % 7];
  if (dayRow) dayRow.classList.add('is-today');
  // Marcador: el cartel gira de vez en cuando
  if (!reduce) setInterval(() => { if (current === 'queens') $$('.flip').forEach((f, i) => setTimeout(() => { f.classList.remove('is-flip'); void f.offsetWidth; f.classList.add('is-flip'); }, i * 160)); }, 4200);

  /* =========================================================
     HABITACIONES: llaves de bronce y precio en lingote
     ========================================================= */
  const state = { hab: 'matrimonial', plan: 'desayuno', shift: '14x7', shiftN: 14 };
  const roomsEl = $('#rooms');
  const tick = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';
  roomsEl.innerHTML = ROOMS.map(r => `
    <article class="room" role="radio" tabindex="0" data-room="${r.id}" aria-checked="false" aria-label="Habitación ${r.name}" data-cursor="Elegir">
      <span class="fob" aria-hidden="true"><span class="fob__ring"></span><span class="fob__tag"><small>El</small><b>D</b></span></span>
      <div class="room__img"><img class="room__main" src="${r.img}" alt="Habitación ${r.name} (foto referencial)" loading="lazy" width="900" height="675"/>
        <span class="room__badge">${r.size}</span><span class="room__tick">${tick}</span>
        <span class="room__thumbs">${[r.img, ...(r.more || [])].map((src, i) => `<button type="button" class="thumb${i ? '' : ' is-on'}" data-src="${src}" aria-label="Ver foto ${i + 1} de ${r.name}"><img src="${src.replace('w=900', 'w=160')}" alt="" loading="lazy" width="160" height="120"/></button>`).join('')}</span></div>
      <div class="room__body">
        <h3>${r.name}</h3>
        <div class="room__meta"><span>${r.bed}</span><span>Hasta ${r.max} ${r.max > 1 ? 'personas' : 'persona'}</span></div>
        <p class="room__desc">${r.desc}</p>
        <div class="room__price"><span class="ingot"><b data-price="${r.id}"></b></span><small>por noche</small><span class="room__ref">referencial</span></div>
      </div>
    </article>`).join('');
  const paintRooms = () => {
    $$('.room').forEach(b => b.setAttribute('aria-checked', String(b.dataset.room === state.hab)));
    $$('.plan').forEach(b => b.setAttribute('aria-checked', String(b.dataset.plan === state.plan)));
    ROOMS.forEach(r => { $(`[data-price="${r.id}"]`).textContent = soles(nightly(r, state.plan, 1)); });
    const r = roomById(state.hab);
    $('#pickedName').textContent = `${r.name} · ${PLANS[state.plan].name}`;
    $('#pickedPrice').innerHTML = `${soles(nightly(r, state.plan, 1))} por noche, 1 persona`;
  };
  roomsEl.addEventListener('click', e => {
    const t = e.target.closest('.thumb');
    if (t) { // cambiar la foto grande sin perder la selección
      const card = t.closest('.room'), main = $('.room__main', card);
      $$('.thumb', card).forEach(x => x.classList.toggle('is-on', x === t));
      main.style.opacity = 0; setTimeout(() => { main.src = t.dataset.src; main.onload = () => { main.style.opacity = 1; }; }, 180);
    }
    const b = e.target.closest('.room'); if (b) { state.hab = b.dataset.room; paintRooms(); }
  });
  roomsEl.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('room')) { e.preventDefault(); state.hab = e.target.dataset.room; paintRooms(); }
  });
  $('#plans').addEventListener('click', e => { const b = e.target.closest('.plan'); if (b) { state.plan = b.dataset.plan; paintRooms(); } });
  $('#pickedGo').addEventListener('click', () => { preset = { hab: state.hab, plan: state.plan }; });
  paintRooms();

  /* =========================================================
     EMPRESAS: guardias, moneda de descuento y calendario
     ========================================================= */
  const simple = ROOMS[0];
  $('#shifts').innerHTML = SHIFTS.map(s => {
    const off = discount(s.nights), per = simple.price * (1 - off);
    return `<button type="button" class="shift" role="radio" data-shift="${s.id}" data-n="${s.nights}" aria-checked="false">
      ${off ? `<span class="coin" aria-label="${Math.round(off * 100)} por ciento de descuento">−${Math.round(off * 100)}%</span>` : ''}
      <span class="shift__code">${s.code}</span><span class="shift__name">${s.nights} noches</span>
      <span class="shift__desc">${s.name}</span>
      <span class="shift__row"><b>${soles(per)}</b><small>por noche</small></span></button>`;
  }).join('');
  const DOW = ['do', 'lu', 'ma', 'mi', 'ju', 'vi', 'sá'];
  const paintCalendar = s => {
    const start = today(), cyc = s.cycle || 14, days = Math.min(42, s.cycle ? cyc * (cyc <= 14 ? 3 : cyc <= 21 ? 2 : 1) : 14);
    $('#calGrid').innerHTML = Array.from({ length: days }, (_, i) => {
      const d = addDays(start, i), work = s.cycle ? (i % cyc) < s.nights : i < s.nights;
      return `<span class="day${work ? ' is-work' : ''}${i % cyc === 0 && (s.cycle || i === 0) ? ' is-start' : ''}" style="--i:${i}"><small>${DOW[d.getDay()]}</small>${d.getDate()}</span>`;
    }).join('');
    const out = addDays(start, s.nights);
    $('#calTxt').innerHTML = s.cycle && s.cycle > s.nights
      ? `Si subes hoy, duermes <b>${s.nights} noches</b> en El Dorado, bajas el <b>${fmtShort(out)}</b> y vuelves el <b>${fmtShort(addDays(start, s.cycle))}</b>. Con tu Llave Dorada la web te propone esa fecha sola.`
      : `Si llegas hoy, te quedas <b>${s.nights} noches</b> hasta el <b>${fmtShort(out)}</b>.`;
  };
  const paintShift = () => {
    $$('.shift').forEach(b => b.setAttribute('aria-checked', String(b.dataset.shift === state.shift && +b.dataset.n === state.shiftN)));
    const s = SHIFTS.find(x => x.id === state.shift && x.nights === state.shiftN) || SHIFTS[2];
    $('#shiftName').textContent = `${s.code} · ${s.nights} noches en habitación simple`;
    $('#shiftPrice').innerHTML = `${soles(totalFor(simple, 'desayuno', 1, s.nights))} en total con desayuno`;
    paintCalendar(s);
  };
  $('#shifts').addEventListener('click', e => { const b = e.target.closest('.shift'); if (b) { state.shift = b.dataset.shift; state.shiftN = +b.dataset.n; paintShift(); } });
  $('#shiftGo').addEventListener('click', () => { preset = { hab: 'simple', plan: 'desayuno', regimen: state.shift, noches: state.shiftN }; });
  paintShift();

  /* =========================================================
     QUEENS: carta y bandeja de pedido
     ========================================================= */
  const tabsEl = $('#menuTabs'), cartaEl = $('#carta');
  const tray = new Map(); // nombre → { p, q }
  tabsEl.innerHTML = MENU.map((m, i) => `<button type="button" class="tab" role="tab" aria-selected="${i === 0}" data-tab="${i}">${m.tab}</button>`).join('');
  let tabNow = 0;
  const paintMenu = i => {
    tabNow = i;
    $$('.tab', tabsEl).forEach(t => t.setAttribute('aria-selected', String(+t.dataset.tab === i)));
    cartaEl.innerHTML = MENU[i].items.map((d, k) => {
      const q = tray.get(d.n)?.q || 0;
      return `<article class="dish" style="--i:${k}">
        <div class="dish__img">${d.img ? `<img src="${d.img}" alt="${d.n} (foto de referencia)" loading="lazy" width="300" height="250"/>` : DISH}</div>
        <div><h4>${d.n}<span>${d.p ? soles(d.p) : 'Incluido'}</span></h4><p>${d.d}</p>${d.src ? `<p><small>${d.src}</small></p>` : ''}</div>
        ${q ? `<div class="qty"><button type="button" data-sub="${k}" aria-label="Quitar un ${d.n}">−</button><b aria-live="polite">${q}</b><button type="button" data-add="${k}" aria-label="Agregar otro ${d.n}">+</button></div>`
            : `<button type="button" class="add" data-add="${k}" aria-label="Agregar ${d.n} a la bandeja">+</button>`}
      </article>`;
    }).join('');
  };
  tabsEl.addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) paintMenu(+t.dataset.tab); });
  // Cambia la cantidad de un plato (delta +1 / −1). Si llega a 0, sale de la bandeja.
  const setQty = (name, price, delta) => {
    const it = tray.get(name) || { p: price, q: 0 };
    it.q = Math.max(0, it.q + delta);
    if (it.q) tray.set(name, it); else tray.delete(name);
    paintMenu(tabNow); paintTray();
  };
  const openTray = () => { $('#tray').dataset.open = 'true'; $('#trayHead').setAttribute('aria-expanded', 'true'); };
  cartaEl.addEventListener('click', e => {
    const b = e.target.closest('[data-add], [data-sub]'); if (!b) return;
    const k = +(b.dataset.add ?? b.dataset.sub), d = MENU[tabNow].items[k];
    setQty(d.n, d.p, b.dataset.add !== undefined ? 1 : -1);
    if (b.dataset.add !== undefined) openTray();
    const nb = $(`.dish:nth-child(${k + 1}) .qty b, .dish:nth-child(${k + 1}) .add`, cartaEl);
    if (nb) { nb.classList.add('is-pop'); setTimeout(() => nb.classList.remove('is-pop'), 250); }
  });
  paintMenu(0);
  const tMode = $('#trayMode'), tRoom = $('#trayRoom'), tPeople = $('#trayPeople'), tTime = $('#trayTime');
  function paintTray() {
    $('#tray').classList.add('is-on');
    const items = [...tray.values()], q = items.reduce((a, b) => a + b.q, 0), tot = items.reduce((a, b) => a + b.q * b.p, 0);
    $('#trayCount').textContent = q ? `${q} ${q > 1 ? 'platos' : 'plato'}` : 'Vacía: toca + en la carta';
    $('#trayTotal').innerHTML = q ? `Total aprox. ${soles(tot)}` : 'o elige "Reservar mesa"';
    const list = $('#trayList');
    list.hidden = !q; $('#trayClear').hidden = !q;
    list.innerHTML = [...tray.entries()].map(([n, it]) => `<li>
      <span class="tray__name">${n}</span>
      <span class="qty qty--sm"><button type="button" data-tsub="${n}" aria-label="Quitar un ${n}">−</button><b>${it.q}</b><button type="button" data-tadd="${n}" aria-label="Agregar otro ${n}">+</button></span>
      <span class="tray__sub">${it.p ? soles(it.p * it.q) : 'Incluido'}</span>
      <button type="button" class="tray__del" data-tdel="${n}" aria-label="Quitar ${n} de la bandeja">×</button></li>`).join('');
    const m = tMode.value;
    tRoom.hidden = m !== 'cuarto'; tPeople.hidden = m !== 'reserva' && m !== 'mesa'; tTime.hidden = m !== 'reserva';
  }
  tMode.addEventListener('change', paintTray);
  $('#trayList').addEventListener('click', e => {
    const b = e.target.closest('[data-tadd], [data-tsub], [data-tdel]'); if (!b) return;
    const n = b.dataset.tadd || b.dataset.tsub || b.dataset.tdel, it = tray.get(n); if (!it) return;
    setQty(n, it.p, b.dataset.tadd ? 1 : b.dataset.tsub ? -1 : -it.q);
  });
  $('#trayClear').addEventListener('click', () => { tray.clear(); paintMenu(tabNow); paintTray(); });
  // En celular la bandeja se abre y se cierra tocando su cabecera
  $('#trayHead').addEventListener('click', () => {
    const t = $('#tray'), open = t.dataset.open !== 'true';
    t.dataset.open = String(open); $('#trayHead').setAttribute('aria-expanded', String(open));
  });
  $('#traySend').addEventListener('click', () => {
    const m = tMode.value, items = [...tray.entries()];
    [tRoom, tPeople, tTime].forEach(x => x.classList.remove('is-bad'));
    if (!items.length && m !== 'reserva') { $('#trayCount').textContent = 'Agrega al menos un plato con +'; return; }
    if (m === 'cuarto' && !tRoom.value.trim()) { tRoom.classList.add('is-bad'); tRoom.focus(); return; }
    if (m === 'reserva' && (!tPeople.value || !tTime.value)) { (!tPeople.value ? tPeople : tTime).classList.add('is-bad'); (!tPeople.value ? tPeople : tTime).focus(); return; }
    const L = [m === 'reserva' ? 'Hola Queens, quiero reservar una mesa:' : 'Hola Queens, quiero pedir:', ''];
    items.forEach(([n, it]) => L.push(`• ${it.q} × ${n}${it.p ? ` (${soles(it.p * it.q)})` : ''}`));
    if (items.length) L.push(`Total aprox.: ${soles(items.reduce((a, [, it]) => a + it.p * it.q, 0))}`, '');
    if (m === 'cuarto') L.push(`Para: mi habitación ${tRoom.value.trim()} del Hotel El Dorado`);
    if (m === 'mesa') L.push(`Para comer en Queens${tPeople.value ? `, somos ${tPeople.value}` : ''}`);
    if (m === 'llevar') L.push('Para llevar');
    if (m === 'reserva') { const [hh, mm] = tTime.value.split(':').map(Number); L.push(`Mesa para ${tPeople.value} ${+tPeople.value === 1 ? 'persona' : 'personas'} a las ${(hh % 12) || 12}:${pad(mm)} ${hh < 12 ? 'a. m.' : 'p. m.'}`); }
    L.push('', 'Enviado desde la web del hotel.');
    openWA(L.join('\n'));
    tray.clear(); paintMenu(tabNow); paintTray(); $('#trayCount').textContent = 'Pedido enviado a WhatsApp'; $('#trayTotal').textContent = 'Puedes armar otro cuando quieras';
  });

  /* =========================================================
     RESERVA RÁPIDA (Recepción)
     ========================================================= */
  let preset = null;
  const qHab = $('#qHab'), qLl = $('#qLlegada'), qN = $('#qNoches');
  qHab.innerHTML = ROOMS.map(r => `<option value="${r.id}">${r.name}</option>`).join('');
  qHab.value = 'matrimonial';
  qLl.min = iso(today()); qLl.value = iso(today());
  const paintQuick = () => {
    const c = load();
    $('#quickReturning').hidden = !c;
    if (!c) return;
    $('#quickName').textContent = c.nombre.split(' ')[0];
    const nx = nextArrival(c);
    $('#quickLast').textContent = `Tu Llave Dorada ${c.codigo} te propone llegar el ${fmtDate(nx)}.`;
    qLl.value = iso(nx); qHab.value = c.hab;
    if ([...qN.options].some(o => +o.value === c.noches)) qN.value = c.noches;
  };
  $('#quickForm').addEventListener('submit', e => {
    e.preventDefault();
    const c = load();
    preset = { llegada: qLl.value, noches: +qN.value, hab: qHab.value, regimen: { 10: '10x4', 14: '14x7', 20: '20x10', 30: 'mes' }[qN.value] || 'libre' };
    if (c && c.hab === qHab.value) preset = { again: true, llegada: qLl.value, noches: +qN.value }; // mismo cuarto: "como siempre"
    history.pushState(null, '', '#reservar'); go('reservar');
  });

  /* =========================================================
     FORMULARIO DE RESERVA
     ========================================================= */
  const f = {
    form: $('#bookForm'), ll: $('#fLlegada'), n: $('#fNoches'), hora: $('#fHora'), per: $('#fPersonas'), plan: $('#fPlan'),
    nom: $('#fNombre'), cel: $('#fCel'), emp: $('#fEmpresa'), fac: $('#fFactura'), ruc: $('#fRuc'), raz: $('#fRazon'),
    nota: $('#fNota'), rec: $('#fRecordar'), err: $('#formErr')
  };
  const bs = { hab: 'matrimonial', regimen: 'libre' };
  $('#regimes').innerHTML = REGIMES.map(r => `<button type="button" class="chip" role="radio" data-reg="${r.id}" aria-checked="false">${r.name}<small>${r.hint}</small></button>`).join('');
  $('#fHab').innerHTML = ROOMS.map(r => `<button type="button" class="chip" role="radio" data-hab="${r.id}" aria-checked="false">${r.name}<small>${soles(r.price)} / noche · ej.</small></button>`).join('');
  f.ll.min = iso(today());

  const paintPeople = () => {
    const max = roomById(bs.hab).max, cur = Math.min(+f.per.value || 1, max);
    f.per.innerHTML = Array.from({ length: max }, (_, i) => `<option value="${i + 1}">${i + 1} ${i ? 'personas' : 'persona'}</option>`).join('');
    f.per.value = cur;
  };
  const paintChips = () => {
    $$('[data-reg]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.reg === bs.regimen)));
    $$('[data-hab]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.hab === bs.hab)));
  };
  $('#regimes').addEventListener('click', e => {
    const b = e.target.closest('[data-reg]'); if (!b) return;
    bs.regimen = b.dataset.reg; const r = regById(bs.regimen);
    if (r.nights) f.n.value = r.nights;
    paintChips(); update();
  });
  $('#fHab').addEventListener('click', e => { const b = e.target.closest('[data-hab]'); if (!b) return; bs.hab = b.dataset.hab; paintChips(); paintPeople(); update(); });
  $$('.stepper button').forEach(b => b.addEventListener('click', () => {
    f.n.value = Math.max(1, Math.min(60, (+f.n.value || 1) + +b.dataset.step));
    bs.regimen = REGIMES.find(r => r.nights === +f.n.value && r.id !== 'mes')?.id || (+f.n.value === 30 ? 'mes' : 'libre');
    paintChips(); update();
  }));
  f.n.addEventListener('input', () => { const r = regById(bs.regimen); if (r.nights && r.nights !== +f.n.value) { bs.regimen = 'libre'; paintChips(); } });
  f.fac.addEventListener('change', () => { $('#facturaRow').hidden = !f.fac.checked; update(); });
  f.form.addEventListener('input', update);
  f.form.addEventListener('change', update);

  function data() {
    const room = roomById(bs.hab), n = Math.max(1, +f.n.value || 1), ll = parse(f.ll.value);
    return {
      room, n, ll, sal: ll ? addDays(ll, n) : null, people: +f.per.value || 1, plan: f.plan.value,
      reg: regById(bs.regimen), hora: f.hora.value, nombre: f.nom.value.trim(), cel: f.cel.value.replace(/\D/g, ''),
      empresa: f.emp.value.trim(), factura: f.fac.checked, ruc: f.ruc.value.replace(/\D/g, ''), razon: f.raz.value.trim(), nota: f.nota.value.trim()
    };
  }
  function message(d, code) {
    const L = ['Hola Hotel El Dorado, quiero reservar:', ''];
    L.push(`• Nombre: ${d.nombre || '—'}`);
    if (d.cel) L.push(`• Celular: ${d.cel}`);
    L.push(`• Llegada: ${d.ll ? fmtDate(d.ll) : '—'} · hora aprox.: ${d.hora.toLowerCase()}`);
    L.push(`• Salida: ${d.sal ? fmtDate(d.sal) : '—'} · ${d.n} ${d.n > 1 ? 'noches' : 'noche'}${d.reg.nights ? ' · ' + d.reg.name.toLowerCase() : ''}`);
    L.push(`• Habitación: ${d.room.name} · ${d.people} ${d.people > 1 ? 'personas' : 'persona'}`);
    L.push(`• Comidas: ${PLANS[d.plan].name}`);
    if (d.empresa) L.push(`• Empresa: ${d.empresa}`);
    if (d.factura) L.push(`• Factura: RUC ${d.ruc || '—'}${d.razon ? ' · ' + d.razon : ''}`);
    if (code) L.push(`• Llave Dorada (cliente frecuente): ${code}`);
    if (d.nota) L.push('', `Nota: ${d.nota}`);
    L.push('', 'Enviado desde la web del hotel.');
    return L.join('\n');
  }
  function update() {
    const d = data(), c = load();
    $('#fSalida').textContent = d.sal ? `Sales el ${fmtDate(d.sal)} · ${d.n} ${d.n > 1 ? 'noches' : 'noche'}` : '';
    $('#sumMsg').textContent = message(d, c?.codigo);
    $('#sum1').textContent = d.ll ? `${fmtDate(d.ll)} → ${fmtDate(d.sal)} · ${d.n} ${d.n > 1 ? 'noches' : 'noche'}${d.reg.nights ? ' · ' + d.reg.name.toLowerCase() : ''}` : '';
    $('#sum2').textContent = `${d.room.name} · ${d.people} ${d.people > 1 ? 'personas' : 'persona'} · ${PLANS[d.plan].name}`;
    const off = discount(d.n);
    $('#sumTotal').textContent = `Total aprox.: ${soles(totalFor(d.room, d.plan, d.people, d.n))}${off ? ` (−${Math.round(off * 100)} % por ${d.n} noches)` : ''}`;
  }
  function validate(d) {
    $$('.is-bad', f.form).forEach(x => x.classList.remove('is-bad'));
    const bad = [];
    if (!d.ll || d.ll < today()) bad.push([f.ll, 'Elige una fecha de llegada desde hoy.']);
    if (d.nombre.length < 3) bad.push([f.nom, 'Escribe tu nombre.']);
    if (!/^9\d{8}$/.test(d.cel)) bad.push([f.cel, 'El celular debe tener 9 dígitos y empezar con 9.']);
    if (d.factura && !/^\d{11}$/.test(d.ruc)) bad.push([f.ruc, 'El RUC tiene 11 dígitos.']);
    bad.forEach(([el]) => el.classList.add('is-bad'));
    f.err.textContent = bad.map(b => b[1]).join(' ');
    if (bad.length) bad[0][0].focus();
    return !bad.length;
  }
  function openWA(text) {
    const url = `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
    const w = window.open(url, '_blank', 'noopener');
    if (!w) location.href = url;
  }
  const remember = (d, prev) => {
    const c = {
      nombre: d.nombre, cel: d.cel, empresa: d.empresa, factura: d.factura, ruc: d.ruc, razon: d.razon,
      hab: d.room.id, personas: d.people, plan: d.plan, regimen: d.reg.id, noches: d.n, hora: d.hora,
      codigo: prev?.codigo || newCode(),
      ultima: { llegada: iso(d.ll), noches: d.n, enviada: iso(new Date()) },
      reservas: (prev?.reservas || 0) + 1,
      nochesTotal: (prev?.nochesTotal || 0) + d.n
    };
    save(c); return c;
  };
  const paintCard = (c, ids) => {
    $(ids.code).textContent = c.codigo;
    $(ids.name).textContent = c.nombre.split(' ').slice(0, 2).join(' ');
    $(ids.nights).textContent = c.nochesTotal || c.noches;
  };
  const finish = (d, c) => {
    f.form.hidden = true; $('#again').hidden = true; $('#done').hidden = false;
    const card = $('.goldcard--done');
    card.hidden = !c;
    if (c) paintCard(c, { code: '#doneCodeCard', name: '#doneName', nights: '#doneNights' });
    $('#doneCode').innerHTML = c ? `Tu Llave Dorada: <b>${c.codigo}</b>. Muéstrala o dila en recepción.` : 'No guardamos tus datos en este celular.';
    const nx = c && regById(c.regimen).cycle ? addDays(d.ll, regById(c.regimen).cycle) : null;
    $('#doneNext').textContent = nx ? `La próxima vez la web te propondrá llegar el ${fmtDate(nx)}.` : c ? 'La próxima vez la web te saludará y tendrá tus datos listos.' : '';
    toTop(); paintQuick();
  };
  f.form.addEventListener('submit', e => {
    e.preventDefault();
    const d = data(); if (!validate(d)) return;
    const prev = load(), c = f.rec.checked ? remember(d, prev) : (forget(), null);
    openWA(message(d, c?.codigo));
    finish(d, c);
  });
  $('#doneBack').addEventListener('click', () => { $('#done').hidden = true; refreshBooking(true); });

  /* ---------- Reservar como siempre (Llave Dorada) ---------- */
  const again = $('#again');
  const fillFrom = c => {
    f.nom.value = c.nombre; f.cel.value = c.cel; f.emp.value = c.empresa || ''; f.fac.checked = !!c.factura;
    f.ruc.value = c.ruc || ''; f.raz.value = c.razon || ''; $('#facturaRow').hidden = !c.factura;
    bs.hab = c.hab; bs.regimen = c.regimen; f.plan.value = c.plan; f.n.value = c.noches; f.hora.value = c.hora;
    paintPeople(); f.per.value = Math.min(c.personas, roomById(c.hab).max);
  };
  const paintAgain = c => {
    $('#againName').textContent = c.nombre.split(' ')[0] + '.';
    paintCard(c, { code: '#againCode', name: '#gcName', nights: '#gcNights' });
    const r = roomById(c.hab);
    $('#againLast').textContent = `La última vez: ${r.name}, ${PLANS[c.plan].name.toLowerCase()}, ${c.noches} noches desde el ${fmtDate(parse(c.ultima.llegada))}${c.empresa ? ' · ' + c.empresa : ''}.`;
    $('#aLlegada').min = iso(today());
    $('#aLlegada').value = iso(nextArrival(c));
    $('#aNoches').value = c.noches;
    sumAgain();
  };
  const sumAgain = () => {
    const c = load(); if (!c) return;
    const ll = parse($('#aLlegada').value), n = Math.max(1, +$('#aNoches').value || c.noches);
    const reg = regById(c.regimen);
    $('#againSum').textContent = ll ? `Sales el ${fmtDate(addDays(ll, n))}${reg.cycle ? ' · fecha propuesta según tu ' + reg.name.toLowerCase() : ''}` : '';
  };
  $('#aLlegada').addEventListener('input', sumAgain);
  $('#aNoches').addEventListener('input', sumAgain);
  $('#againEdit').addEventListener('click', () => {
    const c = load(); if (c) { fillFrom(c); f.ll.value = $('#aLlegada').value; f.n.value = $('#aNoches').value || c.noches; }
    again.hidden = true; f.form.hidden = false; paintChips(); update(); f.ll.focus();
  });
  $('#againForget').addEventListener('click', () => {
    forget(); f.form.reset(); f.rec.checked = true; $('#facturaRow').hidden = true;
    bs.hab = 'matrimonial'; bs.regimen = 'libre'; f.ll.value = iso(today());
    refreshBooking(true); paintQuick();
  });
  $('#againSend').addEventListener('click', () => {
    const c = load(); if (!c) return;
    fillFrom(c); f.ll.value = $('#aLlegada').value; f.n.value = Math.max(1, +$('#aNoches').value || c.noches);
    const d = data();
    if (!d.ll || d.ll < today()) { $('#aLlegada').classList.add('is-bad'); $('#aLlegada').focus(); return; }
    const nc = remember(d, c);
    openWA(message(d, nc.codigo));
    finish(d, nc);
  });

  // Pasos ya elegidos en otra sección: se muestran cerrados con un resumen y "Cambiar"
  const doneSteps = (s1, s2) => { $('#step1').classList.toggle('is-done', !!s1); $('#step2').classList.toggle('is-done', !!s2); };
  $$('[data-edit]').forEach(b => b.addEventListener('click', () => { b.closest('.step').classList.remove('is-done'); }));
  $('#sumPeek').open = innerWidth > 1000;
  function refreshBooking(reset) {
    const c = load();
    if (reset) preset = null;
    doneSteps(preset?.llegada, preset?.hab);
    $('#done').hidden = true;
    if (reset) preset = null;
    if (c && preset?.again) {
      again.hidden = false; f.form.hidden = true; paintAgain(c); fillFrom(c);
      $('#aLlegada').value = preset.llegada; $('#aNoches').value = preset.noches; sumAgain();
      preset = null; paintPeople(); paintChips(); update(); return;
    }
    if (preset) {
      if (preset.hab) bs.hab = preset.hab;
      if (preset.plan) f.plan.value = preset.plan;
      if (preset.regimen) bs.regimen = preset.regimen;
      if (preset.noches) f.n.value = preset.noches;
      if (preset.llegada) f.ll.value = preset.llegada;
    }
    if (!f.ll.value) f.ll.value = iso(today());
    if (c && !preset) { again.hidden = false; f.form.hidden = true; paintAgain(c); fillFrom(c); }
    else {
      again.hidden = true; f.form.hidden = false;
      if (c) { const p = preset; fillFrom(c); if (p) { if (p.hab) bs.hab = p.hab; if (p.plan) f.plan.value = p.plan; if (p.regimen) bs.regimen = p.regimen; if (p.noches) f.n.value = p.noches; } }
    }
    preset = null;
    paintPeople(); paintChips(); update();
    if ($('#step1').classList.contains('is-done') && $('#step2').classList.contains('is-done') && !f.form.hidden && !f.nom.value) setTimeout(() => f.nom.focus({ preventScroll: true }), 900);
  }

  /* ---------- Arranque ---------- */
  paintQuick();
  paintPeople();
  addEventListener('load', () => G && ScrollTrigger.refresh());
})();
