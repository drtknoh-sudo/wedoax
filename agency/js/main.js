/* WEDOAX service site — controller */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
  const html = document.documentElement, body = document.body;
  const RM = matchMedia('(prefers-reduced-motion: reduce)');

  // ── language ─────────────────────────────────────────
  function setLang(l, silent) {
    html.setAttribute('data-lang', l); html.lang = l;
    try { localStorage.setItem('wdx-lang', l); } catch (e) {}
    $$('[data-set-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setLang === l)));
    document.title = l === 'ko' ? 'WEDOAX 웹 에이전시 팀 | AI 검색이 인용하기 좋은 웹사이트' : 'WEDOAX Web Agency Team | Websites made for AI search to quote';
    if (!silent) { requestAnimationFrame(() => { layoutWork(); onScroll(); window.WDXVisuals && WDXVisuals.paintAll(); }); }
  }
  $$('[data-set-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.setLang)));
  setLang(html.getAttribute('data-lang') || 'ko', true);

  // ── loader ───────────────────────────────────────────
  const loader = $('#loader'), stripes = $('#loaderStripes'), lineup = $('#lineup');
  const ROLES = (window.WDXSphere && WDXSphere.ROLES) || [];
  const showRoles = innerWidth < 700 ? ROLES.slice(0, 6) : ROLES;
  showRoles.forEach((r, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${String(i + 1).padStart(2, '0')}</span><span class="tag" style="--c:${r[1]}${r[2] ? ';color:' + r[2] : ''}">${r[0]}</span>`;
    lineup.appendChild(li);
  });
  let stripesRaf = 0;
  function runStripes() {
    const c = stripes.getContext('2d');
    const d = Math.min(devicePixelRatio || 1, 2);
    const resize = () => { stripes.width = innerWidth * d; stripes.height = innerHeight * d; };
    resize(); addEventListener('resize', resize);
    const cols = Array.from({ length: Math.round(innerWidth / 14) }, () => ({ x: Math.random(), w: Math.random() < 0.85 ? 1 : 2 + Math.random() * 3, a: Math.random(), sp: 0.002 + Math.random() * 0.02, hue: Math.random() < 0.12 }));
    const draw = (t) => {
      c.clearRect(0, 0, stripes.width, stripes.height);
      for (const col of cols) {
        col.a += (Math.random() - 0.5) * col.sp * 10; col.a = clamp(col.a, 0.05, 1);
        const x = col.x * stripes.width;
        const segs = 3 + ((t / 90 + col.x * 50) | 0) % 4;
        for (let s = 0; s < segs; s++) {
          const y0 = Math.random() * stripes.height, h = stripes.height * (0.1 + Math.random() * 0.5);
          c.fillStyle = col.hue ? `rgba(91,227,255,${col.a * 0.8})` : `rgba(235,240,248,${col.a * 0.55})`;
          c.fillRect(x, y0, col.w * d, h);
        }
      }
      stripesRaf = requestAnimationFrame(draw);
    };
    stripesRaf = requestAnimationFrame(draw);
  }
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=?';
  function scrambleTo(el, target, dur) {
    const t0 = performance.now();
    const tick = (t) => {
      const p = clamp((t - t0) / dur, 0, 1);
      el.textContent = target.split('').map((ch, i) => (ch === ' ' ? ' ' : (p * target.length > i + 0.5 ? ch : CHARS[(Math.random() * CHARS.length) | 0]))).join('');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  let skipped = false;
  const skip = () => { skipped = true; };
  $('#loaderSkip').addEventListener('click', skip);
  loader.addEventListener('click', skip);
  addEventListener('keydown', function k(e) { if (!loader.classList.contains('is-done')) skip(); else removeEventListener('keydown', k); });
  function runLoader() {
    const dur = RM.matches ? 300 : 2600;
    const count = $('#count'), word = $('#scramble');
    const items = $$('li', lineup);
    const t0 = performance.now();
    let wordStep = -1;
    const words = ['QUESTION', 'STRUCTURE', 'CRAFT', 'REVIEW', 'WEDOAX'];
    if (!RM.matches) runStripes();
    return new Promise((done) => {
      const tick = (t) => {
        const p = clamp((t - t0) / dur, 0, 1);
        const e = 1 - Math.pow(1 - p, 2.2);
        count.textContent = String(Math.round(e * 100)).padStart(3, '0');
        items.forEach((li, i) => li.classList.toggle('on', p > (i + 0.5) / (items.length + 1)));
        const ws = Math.min(words.length - 1, Math.floor(p * words.length));
        if (ws !== wordStep) { wordStep = ws; scrambleTo(word, words[ws], RM.matches ? 1 : 380); }
        if (skipped) { done(); return; }
        if (p < 1) requestAnimationFrame(tick); else setTimeout(done, RM.matches ? 0 : 380);
      };
      requestAnimationFrame(tick);
    });
  }
  function finishLoader() {
    loader.classList.add('is-done');
    body.classList.remove('is-loading');
    body.classList.add('is-ready');
    window.WDXSphere && WDXSphere.assembleNow();
    setTimeout(() => { cancelAnimationFrame(stripesRaf); loader.hidden = true; }, 1100);
  }

  // ── header + theme ───────────────────────────────────
  const header = $('#header');
  const themed = $$('[data-theme]');
  let lastY = scrollY;
  function updateChrome() {
    const y = scrollY, dy = y - lastY; lastY = y;
    if (y > innerHeight * 0.9 && dy > 6 && $('#menu').hidden) header.classList.add('is-hidden');
    else if (dy < -6 || y < innerHeight * 0.9) header.classList.remove('is-hidden');
    const mid = innerHeight * 0.5;
    let theme = 'dark';
    for (const s of themed) { const r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) { theme = s.dataset.theme; break; } }
    html.classList.toggle('theme-light', theme === 'light');
  }

  // ── KV → moment scene ───────────────────────────────
  const kv = $('.kv'), moment = $('.moment'), momentCopy = $('.moment-copy'), sphereLayer = $('#sphereLayer');
  let sphereOn = true;
  function updateScene() {
    const end = moment.offsetTop + moment.offsetHeight - innerHeight;
    const k = clamp(scrollY / Math.max(1, end), 0, 1.2);
    window.WDXSphere && WDXSphere.setScroll(k);
    momentCopy.style.setProperty('--mo', (smooth(0.22, 0.42, k) * (1 - smooth(0.9, 1.02, k))).toFixed(3));
    const on = scrollY < end + innerHeight * 0.7;
    if (on !== sphereOn) {
      sphereOn = on; sphereLayer.classList.toggle('is-off', !on);
      if (window.WDXSphere) on ? WDXSphere.start() : WDXSphere.stop();
    }
  }

  // ── rotating word ───────────────────────────────────
  function startRotators() {
    $$('.rot').forEach((el) => {
      const words = el.dataset.words.split('|'); let i = 0;
      el.innerHTML = `<span class="rw">${words[0]}</span>`;
      if (RM.matches) return;
      setInterval(() => { i = (i + 1) % words.length; el.innerHTML = `<span class="rw">${words[i]}</span>`; }, 2200);
    });
  }

  // ── marquee duplicate ───────────────────────────────
  $$('.mq-track').forEach((t) => { t.innerHTML += t.innerHTML; t.querySelectorAll('span').forEach((s, i) => { if (i >= t.children.length / 2) s.setAttribute('aria-hidden', 'true'); }); });

  // ── featured work horizontal scroll ─────────────────
  const fw = $('.fw'), rail = $('#fwRail'), fwBar = $('#fwBar');
  let fwDist = 0;
  const desktop = () => innerWidth > 900;
  function layoutWork() {
    if (!desktop()) { fw.style.height = ''; rail.style.setProperty('--x', '0px'); fwDist = 0; return; }
    const visible = innerWidth - rail.getBoundingClientRect().left + (parseFloat(getComputedStyle(rail).getPropertyValue('--x')) || 0);
    fwDist = Math.max(0, rail.scrollWidth - (innerWidth - rail.offsetLeft));
    fw.style.height = (innerHeight + fwDist) + 'px';
  }
  const fwCards = $$('.card', rail), fwGlow = $('#fwGlow');
  const GLOW = { contours: '#5be3ff', answers: '#2b59e6', grid: '#3ccf9a', bars: '#7b61ff', burst: '#ff7a59' };
  function updateWork() {
    if (!fwDist) return;
    const r0 = fw.getBoundingClientRect();
    if (r0.bottom < 0 || r0.top > innerHeight) return;
    const p = clamp((scrollY - fw.offsetTop) / fwDist, 0, 1);
    rail.style.setProperty('--x', (-p * fwDist).toFixed(1) + 'px');
    fwBar.style.setProperty('--fp', p.toFixed(3));
    // the card nearest the focus line grows and lights the glow behind it
    const fx = innerWidth * 0.64;
    let best = -1, bestF = -1;
    fwCards.forEach((card, i) => {
      const r = card.getBoundingClientRect();
      const f = 1 - smooth(0, 1, Math.abs(r.left + r.width / 2 - fx) / (innerWidth * 0.55));
      card.style.setProperty('--fs', (0.88 + 0.12 * f).toFixed(3));
      card.style.setProperty('--fo', (0.4 + 0.6 * f).toFixed(3));
      if (f > bestF) { bestF = f; best = i; }
    });
    const art = fwCards[best] && $('.art', fwCards[best]).dataset.art;
    fwGlow.style.color = GLOW[art] || '#2b59e6';
    fwGlow.style.setProperty('--gx', (Math.sin(p * 5) * 6).toFixed(2) + 'vw');
  }
  const stDiagram = $('.st-diagram');
  function updateStrengths() {
    const r = stDiagram.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight || RM.matches) return;
    const k = clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1);
    stDiagram.style.setProperty('--ds', (0.86 + 0.14 * smooth(0, 0.45, k)).toFixed(3));
    stDiagram.style.setProperty('--dr', ((k - 0.5) * 70).toFixed(1) + 'deg');
  }

  // ── statement: kinetic scramble (3D ring lives in ring.js) ──
  function splitKin(el) {
    const txt = el.textContent; el.dataset.text = txt;
    // words stay unbreakable; spaces remain normal break points
    el.innerHTML = txt.split(' ').map((w) => `<span class="wd" aria-hidden="true">${w.split('').map((ch) => `<span class="ch">${ch}</span>`).join('')}</span>`).join('<span class="ch sp" aria-hidden="true"> </span>');
  }
  function scrambleKin(el) {
    if (RM.matches) return;
    const spans = $$('.ch', el), txt = el.dataset.text, t0 = performance.now();
    const tick = (t) => {
      let busy = false;
      spans.forEach((s, i) => {
        if (txt[i] === ' ') return;
        const start = i * 28, end = start + 420;
        const e = t - t0;
        if (e < end) { busy = true; s.textContent = e < start ? s.textContent : CHARS[(Math.random() * CHARS.length) | 0]; }
        else s.textContent = txt[i];
      });
      if (busy) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  $$('[data-scramble]').forEach((el) => { splitKin(el); el.addEventListener('pointerenter', () => scrambleKin(el)); });

  // ── reveal on view ──────────────────────────────────
  $$('.st-lead, .st-diagram, .st-list li, .st-services, .aw-grid li, .ar-list li, .card').forEach((el) => el.classList.add('reveal'));
  const io = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (!e.isIntersecting) return;
    if (e.target.matches('[data-scramble]')) scrambleKin(e.target); else e.target.classList.add('in');
    io.unobserve(e.target);
  }), { threshold: 0.2 });
  $$('.reveal, [data-scramble]').forEach((el) => io.observe(el));

  // ── filters & tabs ──────────────────────────────────
  function filterList(list, attr, value) {
    $$('li', list).forEach((li) => {
      const show = value === 'all' || li.dataset[attr].split(' ').includes(value);
      if (show) { li.hidden = false; li.classList.add('in'); requestAnimationFrame(() => li.classList.remove('is-out')); }
      else { li.classList.add('is-out'); setTimeout(() => { if (li.classList.contains('is-out')) li.hidden = true; }, 320); }
    });
    setTimeout(() => window.WDXVisuals && WDXVisuals.paintAll(), 30);
  }
  function wireGroup(btnSel, list, attr, key) {
    const btns = $$(btnSel);
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', String(x === b)); });
      filterList(list, attr, b.dataset[key]);
    }));
  }
  wireGroup('.chip', $('#awGrid'), 'cat', 'filter');
  wireGroup('.tab', $('#arList'), 'tab', 'tab');
  filterList($('#arList'), 'tab', 'pickup');

  // ── menu ─────────────────────────────────────────────
  const menu = $('#menu'), menuBtn = $('#menuBtn');
  function openMenu() { menu.hidden = false; menuBtn.setAttribute('aria-expanded', 'true'); body.style.overflow = 'hidden'; header.classList.remove('is-hidden'); header.style.color = '#f1f3f6'; header.style.background = '#0b0d12'; setTimeout(() => $('a', menu).focus(), 60); }
  function closeMenu(focus) { if (menu.hidden) return; menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); body.style.overflow = ''; header.style.color = ''; header.style.background = ''; if (focus !== false) menuBtn.focus(); }
  menuBtn.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu()));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => closeMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
    if (e.key === 'Tab' && !menu.hidden) {
      const f = [menuBtn, ...$$('.site-header [data-set-lang]'), ...$$('a, button', menu)].filter((el) => el.offsetParent !== null), first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    }
  });

  // ── contact glyphs ───────────────────────────────────
  const cg = $('#contactGlyphs');
  let cgRun = false, cgRaf = 0, glyphs = [];
  function cgFrame(t) {
    const c = cg.getContext('2d'), d = Math.min(devicePixelRatio || 1, 2);
    const w = cg.clientWidth, h = cg.clientHeight;
    if (cg.width !== Math.round(w * d)) { cg.width = Math.round(w * d); cg.height = Math.round(h * d); }
    if (!glyphs.length) {
      const names = ['ring', 'dot', 'tri', 'plus', 'cross', 'square', 'diamond', 'pent'];
      glyphs = Array.from({ length: innerWidth < 700 ? 60 : 130 }, () => ({ x: Math.random(), y: Math.random(), s: 6 + Math.random() * 12, v: 0.00004 + Math.random() * 0.00012, g: names[(Math.random() * 8) | 0], a: 0.15 + Math.random() * 0.5 }));
    }
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
    const S = WDXSphere.sprites().white;
    for (const g of glyphs) {
      g.y -= g.v * 16; if (g.y < -0.05) { g.y = 1.05; g.x = Math.random(); }
      const fade = smooth(0, 0.35, g.y) * (1 - smooth(0.85, 1.05, g.y));
      c.globalAlpha = g.a * (0.3 + 0.7 * (1 - g.y)) * fade;
      c.drawImage(S[g.g], g.x * w - g.s / 2, g.y * h - g.s / 2, g.s, g.s);
    }
    if (cgRun) cgRaf = requestAnimationFrame(cgFrame);
  }
  if (window.WDXSphere) new IntersectionObserver((ents) => ents.forEach((e) => {
    if (e.isIntersecting && !RM.matches) { if (!cgRun) { cgRun = true; cgRaf = requestAnimationFrame(cgFrame); } }
    else { cgRun = false; cancelAnimationFrame(cgRaf); if (RM.matches) cgFrame(0); }
  })).observe($('#contact'));

  // ── scroll loop ──────────────────────────────────────
  let ticking = false;
  function onScroll() { updateChrome(); updateScene(); updateWork(); updateStrengths(); }
  addEventListener('scroll', () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); }, { passive: true });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { layoutWork(); onScroll(); }, 150); });

  // ── boot ─────────────────────────────────────────────
  window.WDXVisuals && WDXVisuals.init();
  if (window.WDXSphere) { WDXSphere.init($('#sphere'), $('#labels')); WDXSphere.start(); }
  startRotators();
  layoutWork(); onScroll();
  if (document.fonts) document.fonts.ready.then(() => { layoutWork(); onScroll(); });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  runLoader().then(finishLoader);
})();
