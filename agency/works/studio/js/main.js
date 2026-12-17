/* WEDOAX Studio — scroll scenes controller */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
  const lerp = (a, b, t) => a + (b - a) * t;
  const html = document.documentElement;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let VW = innerWidth, VH = innerHeight;

  // ── language ─────────────────────────────────────
  function setLang(l) {
    html.setAttribute('data-lang', l); html.lang = l;
    try { localStorage.setItem('wdx-lang', l); } catch (e) {}
    $$('[data-set-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setLang === l)));
    document.title = l === 'ko' ? 'WEDOAX Studio | 기획부터 운영까지, 한 팀이 만드는 웹사이트' : 'WEDOAX Studio | Websites built by one team, from planning to maintenance';
    const md = $('meta[name="description"]');
    if (md) md.content = l === 'ko' ? 'WEDOAX Studio는 질문 지도, 원고, 디자인, 모션, 개발, 검수를 13개 역할이 나눠 맡는 WEDOAX의 웹 제작 방식입니다. WEDOAX가 자체 제작한 포트폴리오 페이지입니다.' : 'WEDOAX Studio is how WEDOAX builds websites, with 13 roles covering question mapping, copy, design, motion, development and review. A portfolio page built in-house by WEDOAX.';
    requestAnimationFrame(() => { splitFill(); measure(); });
  }
  $$('[data-set-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.setLang)));
  setLang(html.getAttribute('data-lang') === 'en' ? 'en' : 'ko');

  // ── art ──────────────────────────────────────────
  const Art = window.WDXArt;
  function paintStatic() { if (Art) $$('.art[data-art]').filter((el) => !el.closest('.blk')).forEach((el, i) => Art.paint(el, i + 3)); }

  // ── 1 hero: checker grid + floating site blocks ───
  const field = $('#fvField'), grid = $('#fvGrid'), world = $('#fvWorld');
  const SIDES = ['#c9cfe8', '#d8d1c2', '#bfe3d4', '#e9cdbd', '#cfc8f0'];
  const TINTS = ['#dfe5f7', '#e8e5dc', '#d4efe4', '#ece6ff'];
  let blocks = [], cells = [];
  function buildHero() {
    const mob = VW <= 600;
    const cols = mob ? 6 : 12, cs = VW / cols;
    grid.style.setProperty('--gc', cols); grid.style.setProperty('--cs', cs + 'px');
    const rows = Math.ceil(field.offsetHeight / cs) + 1;
    grid.innerHTML = '';
    cells = [];
    for (let i = 0; i < cols * rows; i++) { const c = document.createElement('i'); if (Math.random() < 0.3) c.style.setProperty('--c', TINTS[(Math.random() * TINTS.length) | 0]); grid.appendChild(c); cells.push(c); }
    world.innerHTML = '';
    blocks = [];
    const n = mob ? 8 : 13;
    const fh = field.offsetHeight;
    for (let i = 0; i < n; i++) {
      const center = i === 0;
      const w = center ? (mob ? VW * 0.78 : VW * 0.34) : (mob ? VW * (0.32 + Math.random() * 0.22) : VW * (0.1 + Math.random() * 0.12));
      const h = w * 0.62, d = Math.max(10, w * 0.1);
      const el = document.createElement('div');
      el.className = 'blk';
      el.style.width = w + 'px'; el.style.height = h + 'px';
      el.style.setProperty('--d', d + 'px'); el.style.setProperty('--side', SIDES[i % SIDES.length]);
      el.innerHTML = `<div class="bb"></div><div class="bl"></div><div class="bf"><div class="art" data-art="site${i % 9}"></div></div>`;
      world.appendChild(el);
      const x = center ? (VW - w) / 2 : (mob ? Math.random() * (VW - w * 0.6) - w * 0.2 : ((i - 1) % 6) / 6 * VW + Math.random() * VW * 0.08 - VW * 0.02);
      const y0 = center ? fh * 0.32 : (i < 7 ? 0.02 : 0.55) * fh + Math.random() * fh * 0.3;
      blocks.push({ el, w, h, x, y0, z: center ? 120 : -260 + Math.random() * 340, sp: center ? 0 : 8 + Math.random() * 14, ph: Math.random() * 6.28 });
    }
    requestAnimationFrame(() => blocks.forEach((b, i) => Art && Art.paint($('.art', b.el), 50 + i, 1.5)));
  }
  let lastFlick = 0;
  function updateHero(t, sy) {
    if (sy > VH * 1.4) return;
    const fh = field.offsetHeight, range = fh * 1.5;
    for (const b of blocks) {
      let y;
      if (!b.sp) y = b.y0 - sy * 0.28;
      else { y = ((b.y0 - (RM ? 0 : t * 0.001 * b.sp) - sy * 0.55) % range + range) % range - fh * 0.35; }
      const bob = RM ? 0 : Math.sin(t * 0.0006 + b.ph) * 6;
      b.el.style.transform = `translate3d(${b.x.toFixed(1)}px,${(y + bob).toFixed(1)}px,${b.z.toFixed(0)}px)`;
    }
    if (!RM && t - lastFlick > 1400) {
      lastFlick = t;
      for (let k = 0; k < 6; k++) { const c = cells[(Math.random() * cells.length) | 0]; if (c) c.style.setProperty('--c', Math.random() < 0.5 ? 'transparent' : TINTS[(Math.random() * TINTS.length) | 0]); }
    }
  }

  // ── 2 intro: word fill ───────────────────────────
  const intro = $('.intro');
  let fillWords = [];
  function splitFill() {
    $$('.fill').forEach((p) => {
      if (p.dataset.split) return;
      p.dataset.split = '1';
      const walk = (node) => {
        Array.from(node.childNodes).forEach((ch) => {
          if (ch.nodeType === 3) {
            const frag = document.createDocumentFragment();
            ch.textContent.split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
              else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); }
            });
            ch.replaceWith(frag);
          } else if (ch.nodeType === 1) walk(ch);
        });
      };
      walk(p);
    });
    fillWords = $$('.fill .w').filter((w) => w.offsetParent !== null);
  }
  let fillOn = -1;
  function updateIntro(sy) {
    const p = prog(intro, sy);
    const n = fillWords.length, on = RM ? n : Math.round(smooth(0.05, 0.8, p) * n);
    if (on === fillOn) return; fillOn = on;
    fillWords.forEach((w, i) => w.classList.toggle('on', i < on));
  }

  // ── 3 numbers: teeth, marquee, cube, panel ───────
  const numbers = $('.numbers'), teeth = $('.teeth'), mq = $('.num-mq'), cube = $('#cube'), panel = $('#numPanel');
  const faces = $$('.cf', cube).slice(0, 4), stats = $$('#numList li'), dots = $$('.num-dots i');
  let panelFull = false;
  const TEETH = 18;
  teeth.innerHTML = Array.from({ length: TEETH }, () => '<i></i>').join('');
  const teethEls = Array.from(teeth.children);
  const toothDelay = teethEls.map(() => Math.random() * 0.5);
  mq.innerHTML = '<span>' + 'How <b>We</b> Work&nbsp;·&nbsp;'.repeat(4) + '</span>';
  const faceStat = [-1, -1, -1, -1];
  function setFace(j, k) {
    if (faceStat[j] === k) return; faceStat[j] = k;
    const li = stats[k];
    faces[j].innerHTML = `<b>${li.dataset.v}</b><span>${li.querySelector('[data-l="ko"]').outerHTML}${li.querySelector('[data-l="en"]').outerHTML}</span>`;
  }
  let mqW = 0;
  function updateNumbers(sy) {
    const top = numbers.offsetTop;
    // teeth rise as the section approaches
    const e = clamp((sy + VH - top + VH * 0.15) / (VH * 0.9), 0, 1);
    teethEls.forEach((t, i) => t.style.setProperty('--h', (smooth(toothDelay[i], toothDelay[i] + 0.5, e) * 100).toFixed(1) + '%'));
    panelFull = false;
    if (sy + VH < top || sy > top + numbers.offsetHeight) return;
    const p = prog(numbers, sy);
    mq.style.setProperty('--mx', (VW * 0.15 - p * (mqW - VW * 0.4)).toFixed(1) + 'px');
    const sp = clamp((p - 0.04) / 0.74, 0, 1) * (stats.length - 1);
    const k = Math.floor(sp), f = sp - k, s = RM ? 0 : k + smooth(0.3, 0.7, f);
    for (let j = 0; j < 4; j++) setFace(j, clamp(j + 4 * Math.round((s - j) / 4), 0, stats.length - 1));
    cube.style.transform = `rotateX(-12deg) rotateY(${(-s * 90).toFixed(2)}deg)`;
    const act = Math.round(s);
    stats.forEach((li, i) => li.classList.toggle('on', i === act));
    dots.forEach((d, i) => d.classList.toggle('on', i === act));
    // white panel grows out of the cube and hands over to Works
    const q = RM ? 0 : smooth(0.84, 0.99, p);
    panelFull = q > 0.85;
    const cs = cube.parentElement.offsetWidth;
    panel.style.setProperty('--pw', q ? lerp(cs * 0.9, VW + 4, q).toFixed(1) + 'px' : '0px');
    panel.style.setProperty('--ph', q ? lerp(cs * 0.9, VH * 1.2, q).toFixed(1) + 'px' : '0px');
    panel.style.setProperty('--pr', lerp(22, 0, q).toFixed(1) + 'px');
    cube.parentElement.style.opacity = (1 - smooth(0.86, 0.92, p)).toFixed(3);
  }

  // ── 4 works carousel: auto drift + drag ──────────
  const wkView = $('#wkViewport'), wkTrack = $('#wkTrack');
  const orig = $$('.wk', wkTrack);
  const mkClone = (li) => { const cl = li.cloneNode(true); cl.setAttribute('aria-hidden', 'true'); cl.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1')); return cl; };
  const first = orig[0];
  orig.forEach((li) => wkTrack.insertBefore(mkClone(li), first));
  orig.forEach((li) => wkTrack.appendChild(mkClone(li)));
  const wkCards = $$('.wk', wkTrack);
  let wkOff = 0, wkSet = 1, drag = null, wkVel = 0;
  function measureWorks() { wkSet = (orig[0].offsetLeft - wkCards[0].offsetLeft) || wkTrack.scrollWidth / 3; }
  wkView.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, o: wkOff, moved: 0, id: e.pointerId, cap: false }; });
  wkView.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx)); if (drag.moved > 6 && !drag.cap) { drag.cap = true; wkView.classList.add('is-drag'); try { wkView.setPointerCapture(drag.id); } catch (er) {} } if (drag.cap) wkOff = drag.o - dx; });
  const endDrag = () => { wkView.dataset.dragged = drag && drag.moved > 6 ? '1' : '0'; drag = null; wkView.classList.remove('is-drag'); };
  wkView.addEventListener('pointerup', endDrag); wkView.addEventListener('pointercancel', endDrag);
  wkView.addEventListener('click', (e) => { if (drag === null && wkView.dataset.dragged === '1' && e.detail !== 0) e.preventDefault(); wkView.dataset.dragged = '0'; }, true);
  let wkFocus = false, wkFocusX = 0;
  wkTrack.addEventListener('focusin', (e) => { const c = e.target.closest('.wk'); if (!c) return; wkFocus = true; wkView.scrollLeft = 0; wkFocusX = -c.offsetLeft + (VW - c.offsetWidth) / 2; });
  wkTrack.addEventListener('focusout', () => { wkFocus = false; wkOff = -wkFocusX - wkSet; });
  let lastSy = 0;
  function updateWorks(dt, sy) {
    const r = wkView.getBoundingClientRect();
    if (r.bottom < -100 || r.top > VH + 100) return;
    if (!drag && !RM && !wkFocus) { wkVel = lerp(wkVel, (sy - lastSy) * 0.6, 0.1); wkOff += dt * 0.04 + wkVel; }
    if (wkView.scrollLeft) wkView.scrollLeft = 0;
    const x = wkFocus ? wkFocusX : -(((wkOff % wkSet) + wkSet) % wkSet) - wkSet;
    wkTrack.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
    const cx = VW / 2;
    for (const c of wkCards) {
      const b = c.getBoundingClientRect();
      if (b.right < -200 || b.left > VW + 200) continue;
      const dist = Math.abs(b.left + b.width / 2 - cx) / (VW * 0.5);
      c.style.setProperty('--s', (0.9 + 0.16 * (1 - smooth(0, 0.7, dist))).toFixed(3));
    }
  }

  // ── big words drift ──────────────────────────────
  const bigs = $$('.big-word span');
  function updateBigs() {
    if (RM) return;
    for (const s of bigs) {
      const r = s.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > VH) continue;
      const k = (VH - r.top) / (VH + r.height);
      s.style.setProperty('--bx', ((0.5 - k) * (s.closest('.big-word--slide') ? 50 : 22)).toFixed(2) + 'vw');
    }
  }

  // ── 5 strength: switch visual with the panel in view
  const stPanels = $$('.st-panel'), stArts = $$('.st-art');
  let stAct = 0;
  function updateStrength() {
    let a = 0;
    stPanels.forEach((p, i) => { if (p.getBoundingClientRect().top < VH * 0.55) a = i; });
    if (a !== stAct) { stAct = a; stArts.forEach((el, i) => el.classList.toggle('is-on', i === a)); }
  }

  // ── 6 creative prism ─────────────────────────────
  const crPin = $('.cr-pin'), prism = $('#prism'), crSteps = $$('#crSteps li');
  function updateCreative(sy) {
    const top = crPin.offsetTop + crPin.offsetParent.offsetTop;
    if (sy + VH < top || sy > top + crPin.offsetHeight) return;
    const p = clamp((sy - top) / Math.max(1, crPin.offsetHeight - VH), 0, 1);
    const sp = clamp((p - 0.05) / 0.85, 0, 1) * 3, k = Math.floor(sp), f = sp - k;
    const s = RM ? 0 : k + smooth(0.3, 0.7, f);
    const intro = RM ? 1 : smooth(0, 0.12, clamp((sy - top + VH) / VH, 0, 1.2) - 0.0);
    prism.style.transform = `translateY(${((1 - intro) * 30).toFixed(1)}vh) rotateY(-24deg) rotateX(${(-14 + s * 90).toFixed(2)}deg) scale(${(0.85 + 0.15 * intro).toFixed(3)})`;
    const act = Math.round(s);
    crSteps.forEach((li, i) => li.classList.toggle('on', i === act));
  }

  // ── final parallax ───────────────────────────────
  const fin = $('.final'), ffs = $$('.ff');
  function updateFinal() {
    const r = fin.getBoundingClientRect();
    if (r.bottom < 0 || r.top > VH || RM) return;
    const k = (VH - r.top) / (VH + r.height);
    ffs.forEach((f, i) => f.style.setProperty('--fy', ((0.5 - k) * (120 + i * 60)).toFixed(1) + 'px'));
  }

  // ── header theme + float cta ─────────────────────
  const hdr = $('#hdr'), darks = $$('.numbers, .creative, .final, .ftr'), ctas = $$('.float-cta');
  function updateChrome(sy) {
    const hh = hdr.offsetHeight;
    let dark = false;
    for (const s of darks) { const r = s.getBoundingClientRect(); if (r.top <= hh && r.bottom > hh) { dark = true; break; } }
    // the white panel at the end of Numbers is light
    if (dark && panelFull) dark = false;
    hdr.classList.toggle('is-dark', dark);
    const fr = fin.getBoundingClientRect();
    const on = sy > VH * 0.7 && fr.top > VH * 0.5;
    ctas.forEach((c) => { c.classList.toggle('is-on', on); if (on) c.removeAttribute('tabindex'); else c.setAttribute('tabindex', '-1'); });
  }

  // ── reveal ───────────────────────────────────────
  $$('.works h2, .st-intro, .cmp-head, .sp-head, .proposal h2, .pr-row, .fin-inner').forEach((el) => el.classList.add('rv'));
  $$('.cmp-col').forEach((col, ci) => $$('.cmp-cell', col).forEach((c, ri) => c.style.setProperty('--i', ci + ri * 2)));
  const io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
  $$('.rv, .cmp-table, .sp-cards').forEach((el) => io.observe(el));

  // ── helpers + loop ───────────────────────────────
  function prog(el, sy) { return clamp((sy - el.offsetTop) / Math.max(1, el.offsetHeight - VH), 0, 1); }
  function measure() { VW = innerWidth; VH = innerHeight; measureWorks(); mqW = mq.firstElementChild ? mq.firstElementChild.offsetWidth : VW * 3; fillOn = -1; fillWords = $$('.fill .w').filter((w) => w.offsetParent !== null); }
  let sy = scrollY, lt = 0;
  function frame(t) {
    const dt = lt ? Math.min(50, t - lt) : 16; lt = t;
    sy = RM ? scrollY : lerp(sy, scrollY, 1 - Math.pow(0.001, dt / 1000));
    if (Math.abs(sy - scrollY) < 0.3) sy = scrollY;
    updateHero(t, sy); updateIntro(sy); updateNumbers(sy); updateWorks(dt, scrollY); updateBigs(); updateStrength(); updateCreative(sy); updateFinal(); updateChrome(scrollY);
    lastSy = scrollY;
    requestAnimationFrame(frame);
  }

  let rw = VW, rt;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { const wide = Math.abs(innerWidth - rw) > 40; measure(); if (wide) { rw = innerWidth; buildHero(); paintStatic(); measureWorks(); } }, 160);
  });

  // boot
  splitFill();
  buildHero();
  paintStatic();
  measure();
  requestAnimationFrame(frame);
  if (document.fonts) document.fonts.ready.then(() => { paintStatic(); blocks.forEach((b, i) => Art && Art.paint($('.art', b.el), 50 + i, 1.5)); measure(); });
})();
