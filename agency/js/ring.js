/* WEDOAX — statement scene: 3D card cylinder driven by scroll (CSS 3D, no external images) */
(function () {
  'use strict';
  const sec = document.querySelector('.statement');
  if (!sec) return;
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
  const lerp = (a, b, t) => a + (b - a) * t;
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = document.getElementById('ringStage');
  const cam = document.getElementById('ringCam');
  const world = document.getElementById('ringWorld');
  const copy = document.getElementById('ringCopy');
  const curtain = document.getElementById('ringCurtain');
  const glows = Array.from(stage.querySelectorAll('.ring-glows i'));

  // sample "site" faces — all invented for this portfolio page
  const ARTS = ['poster', 'answers', 'contours', 'mesh', 'burst', 'grid', 'type', 'radar', 'bars', 'waves'];
  const HEAD = ['Answer First', 'Built to Be Read', 'Hello, Search', 'Launch Week', 'Ask Anything', 'Small Shop, Clear Answers', 'Book in 3 Taps', 'Field Notes', 'Rebrand 2027', 'Make It Clear', 'Open Studio', 'Questions Welcome', 'Made to Last', 'Plan · Build · Review'];
  const URLS = ['answer-first', 'tax-office', 'd2c-shop', 'studio-booking', 'fnb-landing', 'aeo-report', 'careers', 'seminar', 'dashboard', 'field-notes', 'rebrand', 'clinic', 'archive', 'lab'];

  function rng(seed) { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }

  let rows = [], cards = [], G = {}, N = 0;
  const BANDS = 10;
  curtain.innerHTML = Array.from({ length: BANDS }, () => '<i></i>').join('');
  const bands = Array.from(curtain.children);

  function makeFace(k, w, h) {
    const art = ARTS[k % ARTS.length];
    const f = document.createElement('div');
    f.className = 'rc-face rc-f';
    f.innerHTML = `<div class="rc-bar"><i></i><i></i><i></i><span>wedoax.com/${URLS[k % URLS.length]}</span></div><div class="art" data-art="${art}"></div><div class="rc-hl rc-hl-${k % 4}">${HEAD[k % HEAD.length]}</div>`;
    return f;
  }

  function build() {
    cards.forEach((c) => c.el.remove());
    rows = []; cards = []; N = 0;
    const W = innerWidth, H = innerHeight;
    const mob = W <= 600, tab = W <= 900;
    const base = mob ? W * 0.64 : tab ? W * 0.44 : Math.min(W * 0.31, 600);
    const P = mob ? 900 : Math.max(1100, W * 0.95);
    const nMid = mob ? 9 : 11;
    const R = (nMid * base * 1.07) / (Math.PI * 2);
    const hm = base * 0.62;
    const specs = [
      { w: base * 0.44, spin: -0.75, off: 9, rf: 0.6 },
      { w: base, spin: 1, off: 0, rf: 1 },
      { w: base * 0.66, spin: 1.2, off: 17, rf: 0.97 }
    ];
    const hs = specs.map((s) => s.w * 0.62);
    specs[0].y = -(hm / 2 + hs[0] / 2 + hm * 0.07);
    specs[1].y = 0;
    specs[2].y = hm / 2 + hs[2] / 2 + hm * 0.07;
    G = { W, H, P, R, base, mob };
    cam.style.perspective = P + 'px';
    let k = 0;
    const r = rng(7);
    specs.forEach((s, ri) => {
      const n = ri === 1 ? nMid : Math.max(6, Math.floor((Math.PI * 2 * R * s.rf) / (s.w * 1.16)));
      const row = { ...s, n, h: s.w * 0.62 };
      rows.push(row);
      for (let i = 0; i < n; i++) {
        const el = document.createElement('div');
        el.className = 'rc';
        el.style.width = row.w + 'px'; el.style.height = row.h + 'px';
        el.style.left = -row.w / 2 + 'px'; el.style.top = -row.h / 2 + 'px';
        el.style.setProperty('--w', row.w + 'px');
        const front = makeFace(k + ri * 5, row.w, row.h);
        el.appendChild(front);
        world.appendChild(el);
        cards.push({ el, row, i, k, front, d: r(), jy: r() - 0.5, ja: r() - 0.5 });
        k++;
      }
    });
    N = cards.length;
    // paint the fronts, then copy a light-weight version onto the back faces
    requestAnimationFrame(() => {
      cards.forEach((c, i) => {
        const a = c.front.querySelector('.art');
        window.WDXVisuals && WDXVisuals.paint(a, 40 + i, 1.5);
        const back = c.front.cloneNode(true);
        back.className = 'rc-face rc-b';
        const ba = back.querySelector('.art');
        ba.removeAttribute('data-art');
        const src = a.querySelector('canvas'), dst = ba.querySelector('canvas');
        if (src && dst && src.width) {
          dst.width = Math.max(2, src.width >> 1); dst.height = Math.max(2, src.height >> 1);
          dst.getContext('2d').drawImage(src, 0, 0, dst.width, dst.height);
        }
        c.el.appendChild(back);
      });
    });
    layoutCopy();
  }

  function layoutCopy() {
    copy.style.width = Math.min(G.W * 0.9, 1500) + 'px';
    copy.style.left = -Math.min(G.W * 0.9, 1500) / 2 + 'px';
    copy.style.top = (-copy.offsetHeight / 2 - G.H * 0.14) + 'px';
  }

  // scroll progress: 0 when the section top meets the viewport bottom, 1 when the pin releases
  function rawProgress() {
    const top = sec.offsetTop, h = sec.offsetHeight;
    return clamp((scrollY - top + innerHeight) / Math.max(1, h), 0, 1);
  }

  let pS = 0, running = false, raf = 0, mx = 0, mxS = 0, drift = 0, lastT = 0;

  function frame(t) {
    const dt = lastT ? Math.min(64, t - lastT) : 16; lastT = t;
    const target = RM.matches ? 0.42 : rawProgress();
    pS += (target - pS) * (RM.matches ? 1 : 1 - Math.pow(0.0009, dt / 1000));
    mxS += (mx - mxS) * 0.06;
    if (!RM.matches) drift += dt * 0.0025;
    render(pS);
    if (running) raf = requestAnimationFrame(frame);
  }

  function render(p) {
    const { R, P, H, base, W } = G;
    // camera: far → close → a little back
    const sFar = (W * 0.2) / base, sClose = (W * (G.mob ? 0.74 : 0.4)) / base, sBack = sClose * 0.8;
    const s = p < 0.5 ? lerp(sFar, sClose, smooth(0.08, 0.42, p)) : lerp(sClose, sBack, smooth(0.52, 0.74, p));
    const cz = P - R - P / s;
    const rx = lerp(-18, -9, smooth(0.05, 0.45, p));
    const ry = mxS * 5;
    world.style.transform = `translateZ(${cz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    copy.style.transform = `rotateY(${(-ry).toFixed(2)}deg) rotateX(${(-rx).toFixed(2)}deg) translateZ(${(-cz).toFixed(1)}px)`;

    const spinBase = (p * 250 - 70) + drift;
    for (const c of cards) {
      const { row, i, d } = c;
      const slot = row.off + (i * 360) / row.n + spinBase * row.spin;
      // assemble
      const a0 = smooth(0.06 + d * 0.16, 0.2 + d * 0.16, p);
      // disperse
      const e = smooth(0.6 + d * 0.12, 0.72 + d * 0.12, p);
      const ang = slot + (1 - a0) * c.ja * 150 + e * 50;
      const rad = R * row.rf * (1 + (1 - a0) * (1.6 + d) + e * (1.4 + d));
      const y = row.y + (1 - a0) * c.jy * H * 1.3 - e * H * (0.7 + d * 0.6);
      const op = a0 * (1 - e);
      if (op < 0.01) { if (c.vis !== false) { c.el.style.visibility = 'hidden'; c.vis = false; } continue; }
      if (c.vis === false) { c.el.style.visibility = ''; c.vis = true; }
      c.el.style.opacity = op.toFixed(3);
      c.el.style.transform = `translate3d(0,${y.toFixed(1)}px,0) rotateY(${ang.toFixed(2)}deg) translateZ(${rad.toFixed(1)}px)`;
    }

    // glows drift in behind the copy as the cards leave
    const gl = smooth(0.3, 0.6, p) * (1 - smooth(0.9, 1, p));
    glows.forEach((g, j) => {
      const ox = Math.sin(p * 6 + j * 2.1) * 12, oy = Math.cos(p * 5 + j) * 8;
      g.style.opacity = (gl * (j === 0 ? 0.95 : 0.75)).toFixed(3);
      g.style.transform = `translate3d(${ox}vw,${oy}vh,0) scale(${(0.8 + gl * 0.4).toFixed(3)})`;
    });

    // copy fades slightly while the ring is closest so the cards read through
    copy.style.opacity = (1 - smooth(0.93, 1, p)).toFixed(3);

    // curtain: dark bands close in, handing over to the dark section below
    if (!RM.matches) {
      bands.forEach((b, j) => {
        const v = smooth(0.86 + j * 0.008, 0.94 + j * 0.008, p);
        b.style.transform = `scaleY(${v.toFixed(3)})`;
      });
    }
  }

  function setTheme() {
    const dark = !RM.matches && rawProgress() > 0.93;
    const want = dark ? 'dark' : 'light';
    if (sec.dataset.theme !== want) sec.dataset.theme = want;
  }

  function start() { if (running) return; running = true; lastT = 0; raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  new IntersectionObserver((ents) => ents.forEach((en) => (en.isIntersecting ? start() : stop())), { rootMargin: '200px 0px' }).observe(sec);
  addEventListener('scroll', setTheme, { passive: true });
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mx = (e.clientX / innerWidth - 0.5) * 2; }, { passive: true });
  let lw = innerWidth, rt;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { if (Math.abs(innerWidth - lw) > 40) { lw = innerWidth; build(); } else layoutCopy(); render(pS); }, 180);
  });
  RM.addEventListener && RM.addEventListener('change', () => render(pS));

  function boot() { build(); pS = RM.matches ? 0.42 : rawProgress(); render(pS); setTheme(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  if (document.fonts) document.fonts.ready.then(() => { layoutCopy(); render(pS); });
  window.WDXRing = { rebuild: build };
})();
