/* ==========================================================
   VILLA MARE · «La Hora Dorada»
   Motor de scroll, hero vivo, pestañas, galería y WhatsApp.
   Todo es una mejora: sin JS (o sin la CDN) la página se ve completa.
   ========================================================== */

// Número de WhatsApp (formato internacional sin "+"). Si queda vacío, se ocultan los botones de envío.
const WHATSAPP_NUMBER = "529981954780";

(function () {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = document.documentElement;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) root.classList.add('rm');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Idioma (el selector vive en idioma.js) ---------- */
  const L = window.VMLang || null;
  const T = s => (L ? L.t(s) : s);
  const isEN = () => !!L && L.lang === 'en';

  /* ---------- WhatsApp ---------- */
  const hasWA = /^\d{10,15}$/.test(WHATSAPP_NUMBER);
  if (!hasWA) root.classList.add('no-wa');
  const waUrl = msg => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  function bindWA(a) {
    if (!hasWA) return;
    a.href = waUrl(a.dataset.msg || T('Hola Villa Mare, quiero información para reservar.'));
    a.target = '_blank';
    a.rel = 'noopener';
  }
  $$('[data-wa]').forEach(bindWA);

  /* ---------- Cargador ---------- */
  const loader = $('#loader');
  const ldNum = $('#ldNum');
  (function initLoader() {
    if (!loader) return;
    const DUR = reduce ? 500 : 1350;
    const t0 = performance.now();
    (function step(now) {
      const t = clamp((now - t0) / DUR, 0, 1);
      if (ldNum) ldNum.textContent = String(Math.round(t * 100)).padStart(3, '0');
      if (t < 1) requestAnimationFrame(step);
    })(t0);
    setTimeout(() => { if (ldNum) ldNum.textContent = '100'; loader.classList.add('done'); }, DUR);
    setTimeout(() => loader.classList.add('gone'), DUR + (reduce ? 80 : 820));
  })();

  /* ---------- H1: letras escalonadas (la animación vive en CSS) ---------- */
  function splitH1() {
    const h1 = $('#h1');
    if (!h1) return;
    h1.setAttribute('aria-label', h1.textContent.trim());
    let i = 0;
    $$('.tx', h1).forEach(tx => {
      const words = tx.textContent.trim().split(/\s+/);
      tx.textContent = '';
      tx.parentElement.setAttribute('aria-hidden', 'true');
      words.forEach((word, wi) => {
        const w = document.createElement('span');
        w.className = 'wd';
        Array.from(word).forEach(c => {
          const s = document.createElement('span');
          s.className = 'ch';
          s.style.setProperty('--i', i++);
          s.textContent = c;
          w.appendChild(s);
        });
        tx.appendChild(w);
        if (wi < words.length - 1) { tx.appendChild(document.createTextNode(' ')); i++; }
      });
    });
  }
  splitH1();

  /* ---------- Estrellas ---------- */
  function makeStars(el, n) {
    if (!el) return;
    const f = document.createDocumentFragment();
    for (let k = 0; k < n; k++) {
      const s = document.createElement('span');
      s.className = 'star';
      const size = 1 + Math.random() * 1.8;
      s.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;width:${size.toFixed(1)}px;height:${size.toFixed(1)}px;animation-delay:${(Math.random() * 3).toFixed(2)}s;animation-duration:${(2 + Math.random() * 3).toFixed(1)}s`;
      f.appendChild(s);
    }
    el.appendChild(f);
  }
  makeStars($('#heroStars'), 70);
  makeStars($('#hoodStars'), 60);

  /* ---------- Hero: parallax 3D + polvo de oro ---------- */
  const heroStage = $('#heroStage');
  const heroScene = $('#heroScene');
  const heroPin = $('#inicio');
  let heroVis = true;
  if (heroStage && !reduce) {
    const layers = $$('.layer[data-depth]', heroScene).map(l => ({ el: l, d: parseFloat(l.dataset.depth) }));
    let tx = 0, ty = 0, cx = 0, cy = 0, running = false;
    if (finePointer) {
      heroStage.addEventListener('pointermove', e => {
        tx = (e.clientX / window.innerWidth - .5) * 2;
        ty = (e.clientY / window.innerHeight - .5) * 2;
      });
      heroStage.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
    }
    function loop(t) {
      if (!heroVis) { running = false; return; }
      running = true;
      if (!finePointer) { tx = Math.sin(t / 4200) * .7; ty = Math.cos(t / 5300) * .45; }
      cx += (tx - cx) * .06;
      cy += (ty - cy) * .06;
      layers.forEach(l => { l.el.style.transform = `translate3d(${(cx * l.d).toFixed(2)}px,${(cy * l.d * .6).toFixed(2)}px,0)`; });
      heroScene.style.setProperty('--ry', (cx * 2).toFixed(3) + 'deg');
      heroScene.style.setProperty('--rx', (-cy * 2).toFixed(3) + 'deg');
      requestAnimationFrame(loop);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => { heroVis = es[0].isIntersecting; if (heroVis && !running) requestAnimationFrame(loop); }).observe(heroStage);
    }
    requestAnimationFrame(loop);

    // Polvo de oro
    const cv = $('#dust');
    if (cv && cv.getContext) {
      const ctx = cv.getContext('2d');
      let W = 0, H = 0, dpr = 1;
      const N = 70;
      const parts = [];
      const mouse = { x: -999, y: -999 };
      function size() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = cv.clientWidth; H = cv.clientHeight;
        cv.width = W * dpr; cv.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      size();
      for (let i = 0; i < N; i++) parts.push({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2, v: .05 + Math.random() * .12, ph: Math.random() * 6.28, a: .25 + Math.random() * .6 });
      window.addEventListener('resize', size);
      if (finePointer) {
        heroStage.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
        heroStage.addEventListener('pointerleave', () => { mouse.x = -999; mouse.y = -999; });
      }
      let dustVis = true;
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(es => { dustVis = es[0].isIntersecting; if (dustVis) requestAnimationFrame(draw); }).observe(cv);
      }
      function draw(t) {
        if (!dustVis) return;
        ctx.clearRect(0, 0, W, H);
        for (const p of parts) {
          p.y -= p.v / 60 * .6;
          if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); }
          let x = p.x * W + Math.sin(t / 1400 + p.ph) * 14;
          let y = p.y * H;
          const dx = x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 90) { const f = (90 - d) / 90; x += (dx / (d || 1)) * f * 40; y += (dy / (d || 1)) * f * 40; }
          ctx.beginPath();
          ctx.fillStyle = `rgba(247,210,122,${p.a * (.6 + .4 * Math.sin(t / 700 + p.ph))})`;
          ctx.shadowColor = 'rgba(247,210,122,.9)';
          ctx.shadowBlur = 8;
          ctx.arc(x, y, p.r, 0, 6.283);
          ctx.fill();
        }
        requestAnimationFrame(draw);
      }
      requestAnimationFrame(draw);
    }
  }

  /* ---------- Manifiesto: palabra por palabra ---------- */
  const mText = $('[data-words]');
  let words = [];
  function splitManifesto() {
    words = [];
    if (!mText) return;
    (function split(node) {
      Array.from(node.childNodes).forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const s = document.createElement('span');
            s.className = 'w';
            s.textContent = part;
            words.push(s);
            frag.appendChild(s);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) split(n);
      });
    })(mText);
  }
  splitManifesto();

  /* ---------- Contadores (anime.js si existe) ---------- */
  function countUp(el) {
    $$('[data-count]', el).forEach(s => {
      const to = +s.dataset.count, pad = +s.dataset.pad || 0;
      const fmt = v => (pad ? String(v).padStart(pad, '0') : String(v));
      if (window.anime && !reduce) {
        const o = { v: 0 };
        window.anime({ targets: o, v: to, round: 1, duration: 1800, easing: 'easeOutExpo', update: () => { s.textContent = fmt(o.v); }, complete: () => { s.textContent = fmt(to); } });
        setTimeout(() => { s.textContent = fmt(to); }, 3600);
      } else s.textContent = fmt(to);
    });
  }

  /* ---------- Revelados con respaldo por geometría ---------- */
  const rvs = $$('.rv');
  function reveal(el) {
    if (el.classList.contains('in')) return;
    el.classList.add('in');
    if (el.classList.contains('fact')) countUp(el);
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } });
    }, { threshold: .08, rootMargin: '0px 0px -5% 0px' });
    rvs.forEach(el => io.observe(el));
  } else rvs.forEach(reveal);
  function sweep() {
    const vh = window.innerHeight;
    rvs.forEach(el => {
      if (el.classList.contains('in')) return;
      const r = el.getBoundingClientRect();
      if (r.top < vh * .96 && r.bottom > 0) reveal(el);
    });
  }

  /* ---------- Referencias del motor de scroll ---------- */
  const header = $('#siteHeader');
  const scrubs = $$('[data-scrub]');
  const sections = $$('main [data-label]');
  const tide = $('.tide');
  const tideLabel = $('#tideLabel');
  const toTop = $('#toTop');
  const ttFg = $('#ttFg');
  const pars = $$('.par');
  const mqPin = window.matchMedia('(min-width: 900px)');

  // Día
  const day = $('#dia'), dayStage = $('#dayStage'), dayTrack = $('#dayTrack');
  let maxX = 0;
  function measureDay() {
    if (!day) return;
    const on = mqPin.matches && !reduce;
    day.classList.toggle('pin-on', on);
    if (!on) { dayTrack.style.removeProperty('--tx'); dayStage.classList.remove('night'); maxX = 0; return; }
    maxX = Math.max(0, dayTrack.scrollWidth - window.innerWidth);
  }

  // Expansión
  const expand = $('#caribe'), eMedia = $('#expandMedia'), eImg = $('#expandImg'), eShade = $('#expandShade'), eText = $('#expandText');

  // Ruta
  const route = $('#route'), nodes = $$('[data-node]');

  // Pasos
  const stepsRight = $('#stepsRight'), stepEls = $$('.step'), bigNums = $$('#bigNum span');
  if (stepsRight) stepsRight.classList.add('steps-js');
  let curStep = -1;

  // Cinta: velocidad según scroll
  const ribbonTrack = $('#ribbonTrack');
  let ribAnim = null, ribTarget = 1, ribCur = 1, ribRun = false, lastY = window.scrollY;
  function ribTick() {
    ribTarget += (1 - ribTarget) * .05;
    ribCur += (ribTarget - ribCur) * .1;
    if (ribAnim) ribAnim.playbackRate = ribCur;
    if (Math.abs(ribCur - 1) > .01 || Math.abs(ribTarget - 1) > .01) requestAnimationFrame(ribTick); else { ribRun = false; if (ribAnim) ribAnim.playbackRate = 1; }
  }

  let curLabel = '';
  let labelTimer = 0;

  /* ---------- Un solo frame de scroll ---------- */
  let ticking = false;
  function frame() {
    ticking = false;
    const vh = window.innerHeight;
    const y = window.scrollY;
    const docH = document.documentElement.scrollHeight - vh;
    const sp = docH > 0 ? clamp(y / docH, 0, 1) : 0;

    if (header) header.classList.toggle('scrolled', y > 80);

    // Progreso de cada sección con data-scrub
    scrubs.forEach(el => {
      const r = el.getBoundingClientRect();
      let p;
      if (el.dataset.scrub === 'pin') { const range = r.height - vh; p = range > 0 ? clamp(-r.top / range, 0, 1) : 0; }
      else p = clamp((vh - r.top) / (vh + r.height), 0, 1);
      el.style.setProperty('--p', p.toFixed(4));
      el._p = p;
    });
    if (heroPin) heroPin.classList.toggle('gone', (heroPin._p || 0) > .5);

    // Medidor de marea y etiqueta
    if (tide) tide.style.setProperty('--tp', sp.toFixed(4));
    let label = '';
    for (const s of sections) {
      const r = s.getBoundingClientRect();
      if (r.top <= vh * .5 && r.bottom > vh * .5) { label = s.dataset.label; break; }
    }
    if (label && label !== curLabel) {
      curLabel = label;
      if (tideLabel) tideLabel.textContent = T(label);
      if (tide) { tide.classList.add('show'); clearTimeout(labelTimer); labelTimer = setTimeout(() => tide.classList.remove('show'), 1600); }
    }

    // Volver arriba
    if (toTop) { toTop.classList.toggle('show', y > 700); if (ttFg) toTop.style.setProperty('--tt', sp.toFixed(3)); }

    // Manifiesto
    if (mText && words.length) {
      const r = mText.getBoundingClientRect();
      const t = clamp((vh * .85 - r.top) / (vh * .4 + r.height), 0, 1);
      const n = Math.round(t * words.length * 1.05);
      words.forEach((w, i) => w.classList.toggle('on', i < n));
      mText.classList.toggle('done', t > .96);
    }

    // Parallax de imágenes
    if (!reduce) {
      pars.forEach(img => {
        const box = img.parentElement.getBoundingClientRect();
        if (box.bottom < -100 || box.top > vh + 100) return;
        const t = clamp((vh - box.top) / (vh + box.height), 0, 1);
        const k = parseFloat(img.dataset.par) || 1;
        img.style.setProperty('--py', ((.5 - t) * 10 * k).toFixed(2));
        img.style.setProperty('--sc', (1.28 - .14 * t).toFixed(3));
      });
    }

    // Día: recorrido horizontal con sol viajero
    if (day && day.classList.contains('pin-on')) {
      const p = day._p || 0;
      dayTrack.style.setProperty('--tx', (-p * maxX).toFixed(1) + 'px');
      dayStage.classList.toggle('night', p > .55);
    }

    // Imagen que se abre
    if (expand && eMedia && !reduce) {
      const p = expand._p || 0;
      const e = ease(clamp(p / .75, 0, 1));
      const mobile = window.innerWidth < 700;
      const endH = mobile ? vh * .8 : vh;
      const rt = lerp(999, 0, Math.pow(e, .55));
      const rb = lerp(32, 0, e);
      eMedia.style.width = lerp(62, 100, e).toFixed(2) + 'vw';
      eMedia.style.height = lerp(vh * .52, endH, e).toFixed(1) + 'px';
      eMedia.style.borderRadius = `${rt.toFixed(0)}px ${rt.toFixed(0)}px ${rb.toFixed(0)}px ${rb.toFixed(0)}px`;
      eMedia.style.setProperty('--sc', lerp(1.3, 1, e).toFixed(3));
      eMedia.style.setProperty('--sh', lerp(.25, .45, e).toFixed(3));
      if (eShade) eShade.style.background = `rgba(74,11,7,${lerp(.25, .45, e).toFixed(3)})`;
      if (eImg) eImg.style.transform = `scale(${lerp(1.3, 1, e).toFixed(3)})`;
      if (eText) eText.classList.toggle('show', p > .7);
    }

    // Ruta del vecindario
    if (route) {
      const r = route.getBoundingClientRect();
      route.style.setProperty('--rp', clamp((vh * .75 - r.top) / r.height, 0, 1).toFixed(4));
      nodes.forEach((n, i) => {
        const nr = n.getBoundingClientRect();
        n.classList.toggle('lit', i === 0 || nr.top < vh * .68);
      });
    }

    // Pasos
    if (stepsRight && stepEls.length) {
      let best = 0, bd = Infinity;
      stepEls.forEach((s, i) => {
        const r = s.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - vh / 2);
        if (d < bd) { bd = d; best = i; }
      });
      if (best !== curStep) {
        curStep = best;
        stepEls.forEach((s, i) => s.classList.toggle('on', i === best));
        bigNums.forEach((s, i) => s.classList.toggle('on', i === best));
      }
      const r = stepsRight.getBoundingClientRect();
      stepsRight.style.setProperty('--sp', clamp((vh * .55 - r.top) / r.height, 0, 1).toFixed(4));
    }

    // Cinta: velocidad
    const dy = Math.abs(y - lastY);
    lastY = y;
    if (ribbonTrack && !reduce && dy > 0) {
      if (!ribAnim && ribbonTrack.getAnimations) ribAnim = ribbonTrack.getAnimations()[0] || null;
      if (ribAnim) {
        ribTarget = 1 + Math.min(dy / 25, 3);
        if (!ribRun) { ribRun = true; requestAnimationFrame(ribTick); }
      }
    }

    sweep();
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', () => { measureDay(); req(); });
  window.addEventListener('load', () => { measureDay(); req(); });
  measureDay();
  frame();
  setTimeout(() => { measureDay(); frame(); sweep(); }, 2000);
  setTimeout(sweep, 4200);

  /* ---------- Habitaciones: pestañas ---------- */
  (function tabs() {
    const seg = $('#seg');
    if (!seg) return;
    const tabEls = [$('#tab-ap'), $('#tab-es')];
    const panels = [$('#panel-ap'), $('#panel-es')];
    const cta = $('#roomCta'), ctaTxt = $('#roomCtaTxt');
    const data = [
      { t: 'Estoy listo para reservar mi apartamento', m: 'Hola Villa Mare, quiero información para reservar un apartamento.' },
      { t: 'Estoy listo para reservar mi estudio', m: 'Hola Villa Mare, quiero información para reservar un estudio.' }
    ];
    let cur = 0;
    let timer = 0;
    function select(i, focus) {
      if (i === cur) return;
      const old = panels[cur];
      const nw = panels[i];
      cur = i;
      tabEls.forEach((t, k) => { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; });
      seg.classList.toggle('is-es', i === 1);
      ctaTxt.textContent = T(data[i].t);
      cta.dataset.msg = T(data[i].m);
      bindWA(cta);
      if (focus) tabEls[i].focus();
      clearTimeout(timer);
      panels.forEach((p, k) => { if (k !== i) { p.classList.remove('enter'); } });
      old.classList.add('leaving');
      timer = setTimeout(() => {
        panels.forEach((p, k) => { if (k !== i) { p.hidden = true; p.classList.remove('leaving', 'enter'); } });
        nw.hidden = false;
        nw.classList.remove('leaving', 'enter');
        void nw.offsetWidth;
        nw.classList.add('enter');
      }, reduce ? 0 : 340);
    }
    tabEls.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); select(i === 0 ? 1 : 0, true); }
      });
    });
  })();

  /* ---------- Tilt 3D con el puntero ---------- */
  if (finePointer && !reduce) {
    $$('[data-tilt]').forEach(el => {
      const m = el.classList.contains('tile-in') ? 7 : 6;
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--ry', ((x - .5) * 2 * m).toFixed(2) + 'deg');
        el.style.setProperty('--rx', ((.5 - y) * 2 * m).toFixed(2) + 'deg');
        el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--ry', '0deg');
        el.style.setProperty('--rx', '0deg');
      });
    });
  }

  /* ---------- Galería: marquee infinito + lightbox ---------- */
  const rows = $$('.gal-row');
  rows.forEach(row => {
    const tr = $('.gal-track', row);
    if (!tr) return;
    if (reduce) { row.style.overflowX = 'auto'; return; }
    Array.from(tr.children).forEach(it => {
      const c = it.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      c.tabIndex = -1;
      tr.appendChild(c);
    });
    tr.classList.add('cloned');
  });

  const lb = $('#lb');
  if (lb) {
    const galItems = $$('.g-item').filter(b => !b.hasAttribute('aria-hidden')).sort((a, b) => a.dataset.i - b.dataset.i);
    let items = galItems;
    const lbImg = $('#lbImg'), lbCap = $('#lbCap');
    let li = 0;
    function show(i) {
      li = (i + items.length) % items.length;
      const im = $('img', items[li]);
      lb.classList.remove('ready');
      lbImg.onload = () => lb.classList.add('ready');
      lbImg.src = im.currentSrc || im.src;
      lbImg.alt = im.alt;
      lbCap.textContent = im.alt;
      setTimeout(() => lb.classList.add('ready'), 500);
    }
    function openLb(i, set) {
      items = set || galItems;
      show(i);
      if (typeof lb.showModal === 'function') { if (!lb.open) lb.showModal(); } else lb.setAttribute('open', '');
    }
    function closeLb() {
      lb.classList.remove('ready');
      if (typeof lb.close === 'function') lb.close(); else lb.removeAttribute('open');
    }
    const gal = $('#galeria');
    gal.addEventListener('click', e => {
      const b = e.target.closest('.g-item');
      if (b) openLb(+b.dataset.i);
    });
    // Habitaciones: todas las fotos de cada tipo en el mismo visor
    const roomsSec = $('#habitaciones');
    if (roomsSec) roomsSec.addEventListener('click', e => {
      const b = e.target.closest('.rt');
      if (!b) return;
      const set = $$('.rt[data-room="' + b.dataset.room + '"]', roomsSec);
      openLb(set.indexOf(b), set);
    });
    $('#lbClose').addEventListener('click', closeLb);
    $('#lbPrev').addEventListener('click', () => show(li - 1));
    $('#lbNext').addEventListener('click', () => show(li + 1));
    lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
    lb.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') show(li - 1);
      if (e.key === 'ArrowRight') show(li + 1);
    });
    let sx = 0;
    lb.addEventListener('touchstart', e => { sx = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(dx < 0 ? li + 1 : li - 1);
    }, { passive: true });
  }

  /* ---------- Menú móvil ---------- */
  (function menu() {
    const burger = $('#burger'), menuEl = $('#menu');
    if (!burger || !menuEl) return;
    const links = $$('a', menuEl);
    function setOpen(o) {
      menuEl.classList.toggle('open', o);
      menuEl.setAttribute('aria-hidden', o ? 'false' : 'true');
      burger.setAttribute('aria-expanded', o ? 'true' : 'false');
      burger.setAttribute('aria-label', T(o ? 'Cerrar menú' : 'Abrir menú'));
      document.body.style.overflow = o ? 'hidden' : '';
      if (o) setTimeout(() => links[0] && links[0].focus(), 120);
    }
    burger.addEventListener('click', () => setOpen(!menuEl.classList.contains('open')));
    links.forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => {
      if (!menuEl.classList.contains('open')) return;
      if (e.key === 'Escape') { setOpen(false); burger.focus(); }
      if (e.key === 'Tab') {
        const f = [burger, ...links];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.matchMedia('(min-width: 1000px)').addEventListener('change', ev => { if (ev.matches) setOpen(false); });
  })();

  /* ---------- Cambio de idioma: rehace lo que el motor había dividido en letras/palabras ---------- */
  if (L) L.onChange(() => {
    const h1 = $('#h1');
    if (h1) h1.classList.add('swap');
    splitH1();
    splitManifesto();
    $$('[data-wa]').forEach(bindWA);
    req();
  });

  /* ---------- Cursor ---------- */
  (function cursor() {
    const c = $('#cursor');
    if (!c || !finePointer || reduce) return;
    let x = -100, y = -100, cx = -100, cy = -100, started = false;
    window.addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY;
      if (!started) { started = true; cx = x; cy = y; c.classList.add('on'); requestAnimationFrame(tick); }
    });
    document.addEventListener('mouseleave', () => c.classList.remove('on'));
    document.addEventListener('mouseenter', () => { if (started) c.classList.add('on'); });
    document.addEventListener('mouseover', e => { c.classList.toggle('big', !!e.target.closest('a,button,summary,[data-tilt],input,select,textarea')); });
    function tick() {
      cx += (x - cx) * .18; cy += (y - cy) * .18;
      c.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
      requestAnimationFrame(tick);
    }
  })();

  /* ---------- Volver arriba ---------- */
  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* ---------- Botón flotante: mensaje tras 4 s (una vez) ---------- */
  (function tip() {
    const t = $('#waTip');
    if (!t || !hasWA) return;
    setTimeout(() => { t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 5200); }, 4000);
  })();

  /* ---------- Formulario → WhatsApp ---------- */
  (function form() {
    const f = $('#bookForm');
    if (!f) return;
    const nombre = $('#fNombre'), llegada = $('#fLlegada'), salida = $('#fSalida'), huesp = $('#fHuespedes'), hab = $('#fHab'), msg = $('#fMsg');
    const today = new Date();
    const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    llegada.min = iso(today);
    llegada.addEventListener('change', () => { if (llegada.value) salida.min = llegada.value; });
    function setErr(input, id, text) {
      const e = $('#' + id);
      if (e) e.textContent = text || '';
      input.parentElement.classList.toggle('bad', !!text);
      input.setAttribute('aria-invalid', text ? 'true' : 'false');
    }
    [nombre, llegada, salida, huesp].forEach(i => i.addEventListener('input', () => setErr(i, 'e' + i.id.slice(1), '')));
    const fmt = v => {
      const [y, m, d] = v.split('-').map(Number);
      return new Date(y, m - 1, d).toLocaleDateString(isEN() ? 'en-US' : 'es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
    };
    f.addEventListener('submit', ev => {
      ev.preventDefault();
      let ok = true;
      const en = isEN();
      const n = nombre.value.trim();
      if (n.length < 2) { setErr(nombre, 'eNombre', T('Escribe tu nombre para saber cómo llamarte.')); ok = false; } else setErr(nombre, 'eNombre', '');
      if (llegada.value && llegada.value < iso(today)) { setErr(llegada, 'eLlegada', T('Esa fecha ya pasó.')); ok = false; } else setErr(llegada, 'eLlegada', '');
      if (salida.value && llegada.value && salida.value <= llegada.value) { setErr(salida, 'eSalida', T('La salida debe ser después de la llegada.')); ok = false; } else setErr(salida, 'eSalida', '');
      if (huesp.value !== '' && (!/^\d+$/.test(huesp.value) || +huesp.value < 1 || +huesp.value > 20)) { setErr(huesp, 'eHuespedes', T('Indica de 1 a 20 huéspedes.')); ok = false; } else setErr(huesp, 'eHuespedes', '');
      if (!ok) { const bad = $('.field.bad input', f); if (bad) bad.focus(); return; }
      if (!hasWA) return;
      let text = en ? `Hi Villa Mare, I'm ${n}. I'd like to book: ${hab.value}.` : `Hola Villa Mare, soy ${n}. Quiero reservar: ${hab.value}.`;
      if (llegada.value) text += en ? ` Check-in: ${fmt(llegada.value)}.` : ` Llegada: ${fmt(llegada.value)}.`;
      if (salida.value) text += en ? ` Check-out: ${fmt(salida.value)}.` : ` Salida: ${fmt(salida.value)}.`;
      if (huesp.value) text += en ? ` Guests: ${huesp.value}.` : ` Huéspedes: ${huesp.value}.`;
      if (msg.value.trim()) text += ` ${msg.value.trim()}`;
      const w = window.open(waUrl(text), '_blank');
      if (w) w.opener = null; else window.location.href = waUrl(text);
    });
  })();

})();
