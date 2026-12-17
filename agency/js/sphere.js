/* WEDOAX — glyph particle sphere with role cursors (Canvas 2D) */
(function () {
  'use strict';
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
  const lerp = (a, b, t) => a + (b - a) * t;
  function rng(seed) { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }

  const ROLES = [
    ['Researcher', '#d02563'], ['AEO Strategist', '#3a55e0'], ['Copywriter', '#c23a22'], ['Voice Editor', '#7a3ff0'],
    ['Design Recreator', '#b45309'], ['Image Creator', '#9ccf1a', '#0b0d12'], ['Motion Designer', '#b03aa0'], ['Frontend Dev', '#0f7a48'],
    ['App Dev', '#2f5fd6'], ['Platform Builder', '#07748a'], ['Maintenance Ops', '#f5b400', '#0b0d12'], ['Tri-Model Reviewer', '#7d3fd6'], ['QA Auditor', '#bf3a1c']
  ];

  // ── glyph sprites ─────────────────────────────────────
  const GLYPHS = ['ring', 'dot', 'tri', 'plus', 'cross', 'square', 'diamond', 'pent'];
  function makeSprites(color) {
    const S = 32, out = {};
    for (const g of GLYPHS) {
      const cv = document.createElement('canvas'); cv.width = cv.height = S;
      const c = cv.getContext('2d');
      c.strokeStyle = color; c.fillStyle = color; c.lineWidth = 3.2; c.lineJoin = 'round'; c.lineCap = 'round';
      c.translate(S / 2, S / 2);
      c.beginPath();
      switch (g) {
        case 'ring': c.arc(0, 0, 9, 0, 7); c.stroke(); break;
        case 'dot': c.arc(0, 0, 6, 0, 7); c.fill(); break;
        case 'tri': c.moveTo(0, -10); c.lineTo(9, 7); c.lineTo(-9, 7); c.closePath(); c.stroke(); break;
        case 'plus': c.moveTo(-10, 0); c.lineTo(10, 0); c.moveTo(0, -10); c.lineTo(0, 10); c.stroke(); break;
        case 'cross': c.moveTo(-8, -8); c.lineTo(8, 8); c.moveTo(8, -8); c.lineTo(-8, 8); c.stroke(); break;
        case 'square': c.rect(-8, -8, 16, 16); c.stroke(); break;
        case 'diamond': c.moveTo(0, -10); c.lineTo(9, 0); c.lineTo(0, 10); c.lineTo(-9, 0); c.closePath(); c.stroke(); break;
        case 'pent': for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 0.4; i ? c.lineTo(Math.cos(a) * 10, Math.sin(a) * 10) : c.moveTo(Math.cos(a) * 10, Math.sin(a) * 10); } c.closePath(); c.stroke(); break;
      }
      out[g] = cv;
    }
    return out;
  }
  let SPR = null;
  function sprites() { if (!SPR) SPR = { white: makeSprites('#ffffff'), cyan: makeSprites('#8ff0ff'), blue: makeSprites('#7d9bff') }; return SPR; }

  // ── state ─────────────────────────────────────────────
  let cv, ctx, labelsEl, W = 0, H = 0, D = 1, running = false, raf = 0, last = 0;
  let P = [], F = [], labelEls = [], labelIdx = [];
  let rotY = 0, rotX = -0.25, tiltX = 0, tiltY = 0, ptr = { x: -9999, y: -9999, tx: 0, ty: 0 };
  let assemble = 0, assembleStart = -1, k = 0, reduced = false;

  function build() {
    const mobile = innerWidth < 700;
    const n = mobile ? 1100 : 2100, nf = mobile ? 140 : 280;
    const R = rng(11);
    P = []; F = [];
    const ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      let x, y, z, rad;
      if (i < n * 0.82) { const yy = 1 - (i / (n * 0.82 - 1)) * 2, r = Math.sqrt(1 - yy * yy), th = ga * i; x = Math.cos(th) * r; y = yy; z = Math.sin(th) * r; rad = 0.93 + R() * 0.12; }
      else { const u = R() * 2 - 1, th = R() * Math.PI * 2, r = Math.sqrt(1 - u * u); x = Math.cos(th) * r; y = u; z = Math.sin(th) * r; rad = 0.2 + R() * 0.7; }
      const sa = R() * Math.PI * 2, sd = 1.8 + R() * 2.5;
      P.push({ x: x * rad, y: y * rad, z: z * rad, sx: Math.cos(sa) * sd, sy: (R() - 0.5) * 3, sz: Math.sin(sa) * sd, g: GLYPHS[(R() * GLYPHS.length) | 0], s: 0.55 + R() * 0.9, tint: R() < 0.22 ? (R() < 0.5 ? 'cyan' : 'blue') : 'white', delay: R() * 0.35, px: 0, py: 0, pz: 0 });
    }
    for (let i = 0; i < nf; i++) {
      const a = R() * Math.PI * 2, d = 1.5 + R() * 2.8;
      F.push({ x: Math.cos(a) * d, y: (R() - 0.5) * 3.2, z: Math.sin(a) * d, g: GLYPHS[(R() * GLYPHS.length) | 0], s: 0.6 + R() * 1.2, sp: 0.2 + R() * 0.6, ph: R() * 6.28 });
    }
    // labels on front-ish points spread over the sphere
    const count = mobile ? 7 : ROLES.length;
    labelsEl.innerHTML = ''; labelEls = []; labelIdx = [];
    for (let i = 0; i < count; i++) {
      const idx = Math.floor((i + 0.5) / count * n * 0.82 * 0.96 + n * 0.82 * 0.02);
      labelIdx.push(idx);
      const el = document.createElement('span');
      el.className = 'tag'; el.textContent = ROLES[i][0];
      el.style.setProperty('--c', ROLES[i][1]); if (ROLES[i][2]) el.style.color = ROLES[i][2];
      labelsEl.appendChild(el); labelEls.push(el);
    }
  }

  function resize() {
    const r = cv.getBoundingClientRect();
    W = r.width; H = r.height; D = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(W * D); cv.height = Math.round(H * D);
  }

  function frame(t) {
    const dt = Math.min(50, t - (last || t)); last = t;
    if (assembleStart >= 0) assemble = reduced ? 1 : clamp((t - assembleStart) / 1900, 0, 1);
    if (!reduced) rotY += dt * 0.00018;
    ptr.tx = lerp(ptr.tx, tiltX, 0.05); ptr.ty = lerp(ptr.ty, tiltY, 0.05);
    const ry = rotY + ptr.tx * 0.5, rx = rotX + ptr.ty * 0.3;
    const cy0 = Math.cos(ry), sy0 = Math.sin(ry), cx0 = Math.cos(rx), sx0 = Math.sin(rx);

    // scene mapping from scroll k (0 = KV, 1 = end of "moment")
    const shrink = smooth(0.08, 0.6, k);
    const baseR = Math.min(W, H) * (W < 700 ? 0.42 : 0.36);
    const mob = W <= 900; // single-column layout: park the small sphere above the copy
    const Rr = baseR * lerp(1, mob ? 0.16 : 0.2, shrink);
    const ccx = W / 2, ccy = H * lerp(mob ? 0.4 : 0.43, mob ? 0.14 : 0.46, shrink) - H * (mob ? 0.06 : 0.22) * smooth(0.6, 1, k);
    const hz = smooth(0.5, 1, k);
    const fov = 3.2;

    ctx.setTransform(D, 0, 0, D, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // horizon glow (planet edge rising)
    if (hz > 0.001) {
      const top = H * lerp(1.15, 0.62, hz);
      const rx2 = W * 1.1, ry2 = H * 0.9;
      ctx.save();
      ctx.globalAlpha = hz;
      const g = ctx.createRadialGradient(W / 2, top + ry2, ry2 * 0.96, W / 2, top + ry2, ry2 * 1.08);
      g.addColorStop(0, 'rgba(10,14,24,1)'); g.addColorStop(0.42, 'rgba(160,200,255,.9)'); g.addColorStop(0.55, 'rgba(91,140,255,.35)'); g.addColorStop(1, 'rgba(43,89,230,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(W / 2, top + ry2, rx2, ry2 * 1.08, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0a0e18';
      ctx.beginPath(); ctx.ellipse(W / 2, top + ry2, rx2 * 0.985, ry2 * 0.98, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // core glow
    const glow = ctx.createRadialGradient(ccx, ccy, 0, ccx, ccy, Rr * (1.2 + shrink * 1.4));
    const ga = 0.18 + shrink * 0.55;
    glow.addColorStop(0, `rgba(220,250,255,${ga})`); glow.addColorStop(0.4, `rgba(91,227,255,${ga * 0.45})`); glow.addColorStop(1, 'rgba(43,89,230,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(ccx, ccy, Rr * (1.2 + shrink * 1.4), 0, 7); ctx.fill();

    ctx.globalCompositeOperation = 'lighter';
    const S = sprites();
    // ambient floaters (fade as we shrink)
    const fa = (1 - shrink * 0.85) * assemble;
    if (fa > 0.01) {
      for (const f of F) {
        const yy = f.y + Math.sin(t * 0.0004 * f.sp + f.ph) * 0.08;
        let x = f.x * cy0 - f.z * sy0, z = f.x * sy0 + f.z * cy0;
        let y = yy * cx0 - z * sx0; z = yy * sx0 + z * cx0;
        const sc = fov / (fov + z * 0.6); if (sc <= 0) continue;
        const px = ccx + x * baseR * sc, py = ccy + y * baseR * sc;
        if (px < -20 || px > W + 20 || py < -20 || py > H + 20) continue;
        const sz = 7 * f.s * sc;
        ctx.globalAlpha = clamp(0.35 * sc, 0, 0.6) * fa;
        ctx.drawImage(S.white[f.g], px - sz / 2, py - sz / 2, sz, sz);
      }
    }
    // sphere particles
    const mx = ptr.x, my = ptr.y;
    for (let i = 0; i < P.length; i++) {
      const p = P[i];
      const a = reduced ? 1 : smooth(p.delay, p.delay + 0.65, assemble);
      const bx = lerp(p.sx, p.x, a), by = lerp(p.sy, p.y, a), bz = lerp(p.sz, p.z, a);
      let x = bx * cy0 - bz * sy0, z = bx * sy0 + bz * cy0;
      let y = by * cx0 - z * sx0; z = by * sx0 + z * cx0;
      const sc = fov / (fov + z);
      let px = ccx + x * Rr * sc, py = ccy + y * Rr * sc;
      // pointer repel
      const dx = px - mx, dy = py - my, d2 = dx * dx + dy * dy;
      if (!reduced && d2 < 9000 && shrink < 0.3) { const f = (1 - d2 / 9000) * 26; const d = Math.sqrt(d2) || 1; px += dx / d * f; py += dy / d * f; }
      p.px = px; p.py = py; p.pz = z;
      const depth = (1 - z) * 0.5; // 0 back → 1 front
      const sz = (4 + 6 * p.s) * sc * lerp(1, 0.55, shrink);
      ctx.globalAlpha = (0.18 + 0.75 * depth) * (0.25 + 0.75 * a);
      ctx.drawImage(S[p.tint][p.g], px - sz / 2, py - sz / 2, sz, sz);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;

    // role labels follow points
    const la = assemble * (1 - smooth(0.04, 0.22, k));
    for (let i = 0; i < labelEls.length; i++) {
      const p = P[labelIdx[i]], el = labelEls[i];
      const front = p.pz < 0.15;
      const o = la * (front ? 1 : 0.18);
      el.style.opacity = o.toFixed(3);
      const lw = el._w || (el._w = el.offsetWidth || 110);
      const lx = clamp(p.px + 10, 12, W - lw - 12), ly = clamp(p.py + 8, 70, H - 40);
      el.style.transform = `translate3d(${lx.toFixed(1)}px,${ly.toFixed(1)}px,0)`;
      el.style.zIndex = front ? 2 : 1;
    }
    if (running) raf = requestAnimationFrame(frame);
  }

  window.WDXSphere = {
    ROLES,
    sprites,
    init(canvas, labels) {
      cv = canvas; labelsEl = labels; ctx = cv.getContext('2d');
      reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      build(); resize();
      let rt, lw = innerWidth;
      addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { resize(); if ((lw < 700) !== (innerWidth < 700)) build(); lw = innerWidth; }, 120); });
      addEventListener('pointermove', (e) => { ptr.x = e.clientX; ptr.y = e.clientY; tiltX = (e.clientX / innerWidth - 0.5); tiltY = (e.clientY / innerHeight - 0.5); }, { passive: true });
      addEventListener('pointerleave', () => { ptr.x = ptr.y = -9999; });
    },
    assembleNow() { assembleStart = performance.now(); },
    setScroll(v) { k = clamp(v, 0, 1.2); },
    start() { if (!running) { running = true; last = 0; raf = requestAnimationFrame(frame); } },
    stop() { running = false; cancelAnimationFrame(raf); }
  };
})();
