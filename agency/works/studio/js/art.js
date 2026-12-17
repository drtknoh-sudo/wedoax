/* WEDOAX Studio — procedural "site" artwork. Every screen is a fictional sample drawn in code. */
(function () {
  'use strict';
  function rng(seed) { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
  const F = 'Space Grotesk, Pretendard, sans-serif';
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, size, color, weight, align) { c.fillStyle = color; c.font = `${weight || 600} ${Math.round(size)}px ${F}`; c.textAlign = align || 'left'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
  function nav(c, w, h, fg, logo) {
    const u = h * 0.06;
    txt(c, logo, w * 0.05, u * 1.25, u * 0.8, fg, 700);
    c.fillStyle = fg; c.globalAlpha = 0.55;
    for (let i = 0; i < 4; i++) rr(c, w * (0.62 + i * 0.075), u * 0.72, w * 0.05, u * 0.22, u * 0.1), c.fill();
    c.globalAlpha = 1;
  }
  function blob(c, x, y, r, col) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }

  const A = {
    // generic site with big headline — used by hero blocks
    site(c, w, h, r, o) {
      const P = o.pal;
      c.fillStyle = P[0]; c.fillRect(0, 0, w, h);
      nav(c, w, h, P[1], o.logo);
      if (o.img) { const g = c.createLinearGradient(0, h * 0.3, w, h); g.addColorStop(0, P[2]); g.addColorStop(1, P[3]); c.fillStyle = g; rr(c, w * (o.right ? 0.5 : 0.05), h * 0.18, w * 0.45, h * 0.72, h * 0.03); c.fill(); blob(c, w * (o.right ? 0.72 : 0.28), h * 0.5, h * 0.3, 'rgba(255,255,255,.55)'); }
      const tx = o.img && !o.right ? w * 0.55 : w * 0.05;
      const lines = o.head.split('|');
      lines.forEach((l, i) => txt(c, l, tx, h * (0.42 + i * 0.17), h * (o.img ? 0.13 : 0.19), P[1], 700));
      c.fillStyle = P[1]; c.globalAlpha = 0.35;
      for (let i = 0; i < 3; i++) rr(c, tx, h * (0.48 + lines.length * 0.17 + i * 0.05), w * (0.3 - i * 0.06), h * 0.018, 2), c.fill();
      c.globalAlpha = 1;
      rr(c, tx, h * 0.84, w * 0.16, h * 0.07, h * 0.035); c.fillStyle = P[2]; c.fill();
    },
    sphere(c, w, h, r) {
      c.fillStyle = '#0b0d12'; c.fillRect(0, 0, w, h);
      const cx = w * 0.62, cy = h * 0.52, R = h * 0.36;
      for (let i = 0; i < 520; i++) {
        const y = 1 - (i / 519) * 2, rad = Math.sqrt(1 - y * y), th = i * 2.399963;
        const x = Math.cos(th) * rad, z = Math.sin(th) * rad;
        c.fillStyle = `rgba(${z > 0 ? '91,227,255' : '200,210,230'},${0.25 + 0.6 * (z + 1) / 2})`;
        c.fillRect(cx + x * R, cy + y * R, 1.6 + z, 1.6 + z);
      }
      txt(c, 'Make the Web', w * 0.06, h * 0.42, h * 0.1, '#f1f3f6', 600);
      txt(c, 'Answer.', w * 0.06, h * 0.55, h * 0.1, '#f1f3f6', 600);
    },
    contours(c, w, h, r) {
      c.fillStyle = '#eef0f2'; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(17,26,58,.45)'; c.lineWidth = Math.max(1, w / 500);
      for (let k = 1; k < 16; k++) { c.beginPath(); for (let a = 0; a <= 6.3; a += 0.06) { const q = k * w * 0.03 * (1 + 0.18 * Math.sin(a * 3 + k * 0.4)); const x = w * 0.6 + Math.cos(a) * q * 1.3, y = h * 0.5 + Math.sin(a) * q * 0.7; a ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
      txt(c, 'Field Notes', w * 0.05, h * 0.2, h * 0.09, '#121821', 700);
    },
    blocks(c, w, h, r) {
      c.fillStyle = '#f4f3ef'; c.fillRect(0, 0, w, h);
      const cs = h / 7;
      for (let y = 0; y < 7; y++) for (let x = 0; x < Math.ceil(w / cs); x++) if ((x + y) % 3 === 0) { c.fillStyle = 'rgba(43,89,230,.12)'; c.fillRect(x * cs, y * cs, cs, cs); }
      txt(c, 'WEDOAX STUDIO', w * 0.05, h * 0.3, h * 0.13, '#101114', 700);
      const cols = ['#ff5b2e', '#2b59e6', '#8ff0c8'];
      cols.forEach((col, i) => { c.fillStyle = col; rr(c, w * (0.12 + i * 0.27), h * 0.46, w * 0.22, h * 0.36, 8); c.fill(); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(w * (0.12 + i * 0.27), h * 0.82, w * 0.22, h * 0.04); });
    },
    poster(c, w, h, r) { A.site(c, w, h, r, { pal: ['#ff5b2e', '#fff4ec', '#101114', '#3a1407'], logo: 'TAXLAB', head: 'Answers|before|you ask' }); },
    booking(c, w, h, r) {
      c.fillStyle = '#f6f1ea'; c.fillRect(0, 0, w, h); nav(c, w, h, '#2b2620', 'STILL ROOM');
      const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#d9c7ae'); g.addColorStop(1, '#8a7259'); c.fillStyle = g; rr(c, w * 0.05, h * 0.16, w * 0.9, h * 0.5, h * 0.02); c.fill();
      blob(c, w * 0.7, h * 0.3, h * 0.35, 'rgba(255,248,232,.7)');
      txt(c, 'BREATHE. MOVE.', w * 0.08, h * 0.5, h * 0.1, '#fffaf2', 700);
      for (let i = 0; i < 7; i++) { c.fillStyle = i === 3 ? '#2b2620' : 'rgba(43,38,32,.12)'; rr(c, w * (0.05 + i * 0.13), h * 0.73, w * 0.11, h * 0.17, h * 0.02); c.fill(); txt(c, String(14 + i), w * (0.105 + i * 0.13), h * 0.84, h * 0.06, i === 3 ? '#fff' : '#2b2620', 600, 'center'); }
    },
    shop(c, w, h, r) {
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); nav(c, w, h, '#1b1b1b', 'OAK & CO.');
      txt(c, 'Best Sellers', w * 0.05, h * 0.24, h * 0.07, '#1b1b1b', 600);
      const tones = ['#e8dccb', '#d5c2a5', '#efe7dc', '#c9b291'];
      tones.forEach((t, i) => { c.fillStyle = t; rr(c, w * (0.05 + i * 0.23), h * 0.31, w * 0.2, h * 0.45, h * 0.015); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(w * (0.15 + i * 0.23), h * 0.53, h * 0.08, 0, 7); c.fill(); c.fillStyle = 'rgba(27,27,27,.5)'; rr(c, w * (0.05 + i * 0.23), h * 0.8, w * 0.13, h * 0.025, 2); c.fill(); rr(c, w * (0.05 + i * 0.23), h * 0.85, w * 0.07, h * 0.025, 2); c.fill(); });
    },
    event(c, w, h, r) {
      c.fillStyle = '#15161c'; c.fillRect(0, 0, w, h); nav(c, w, h, '#f1f3f6', 'ANSWER WEEK');
      blob(c, w * 0.75, h * 0.45, h * 0.5, 'rgba(255,91,46,.75)');
      txt(c, 'SEMINAR', w * 0.06, h * 0.42, h * 0.15, '#f1f3f6', 700);
      txt(c, '2027.03.12 · SEOUL', w * 0.06, h * 0.55, h * 0.06, '#ffb59c', 600);
      c.fillStyle = '#f1f3f6'; rr(c, w * 0.06, h * 0.68, w * 0.86, h * 0.2, h * 0.02); c.fill();
      ['DATE', 'PLACE', 'FOR', 'APPLY'].forEach((s, i) => txt(c, s, w * (0.1 + i * 0.21), h * 0.8, h * 0.045, '#15161c', 700));
    },
    qmap(c, w, h, r) {
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
      txt(c, 'Question map', w * 0.05, h * 0.12, h * 0.055, '#101114', 700);
      const nodes = [[0.5, 0.5, 'Brand'], [0.22, 0.3, 'Price?'], [0.78, 0.28, 'Where?'], [0.2, 0.74, 'How long?'], [0.8, 0.74, 'Book?'], [0.5, 0.86, 'Refund?'], [0.5, 0.2, 'Who for?']];
      c.strokeStyle = 'rgba(16,17,20,.35)'; c.lineWidth = Math.max(1, w / 400);
      nodes.slice(1).forEach((n) => { c.beginPath(); c.moveTo(w * 0.5, h * 0.5); c.lineTo(w * n[0], h * n[1]); c.stroke(); });
      nodes.forEach((n, i) => { c.fillStyle = i ? '#eef2ff' : '#2b59e6'; rr(c, w * n[0] - w * 0.09, h * n[1] - h * 0.05, w * 0.18, h * 0.1, h * 0.05); c.fill(); txt(c, n[2], w * n[0], h * n[1] + h * 0.018, h * 0.045, i ? '#2b59e6' : '#fff', 600, 'center'); });
    },
    copy(c, w, h, r) {
      c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
      txt(c, 'Draft v2 → v3', w * 0.05, h * 0.12, h * 0.055, '#101114', 700);
      for (let i = 0; i < 9; i++) { const y = h * (0.22 + i * 0.075), lw = w * (0.5 + r() * 0.38); c.fillStyle = 'rgba(16,17,20,.16)'; rr(c, w * 0.05, y, lw, h * 0.03, 3); c.fill(); if (i % 3 === 1) { c.fillStyle = 'rgba(255,91,46,.35)'; rr(c, w * 0.05 + lw * 0.3, y - h * 0.008, lw * 0.35, h * 0.046, 3); c.fill(); } }
      c.fillStyle = '#ff5b2e'; rr(c, w * 0.66, h * 0.8, w * 0.28, h * 0.1, h * 0.05); c.fill(); txt(c, 'Voice ✓', w * 0.8, h * 0.865, h * 0.045, '#fff', 700, 'center');
    },
    motion(c, w, h, r) {
      c.fillStyle = '#101114'; c.fillRect(0, 0, w, h);
      txt(c, 'Timeline', w * 0.05, h * 0.12, h * 0.055, '#f1f3f6', 700);
      for (let i = 0; i < 5; i++) { const y = h * (0.24 + i * 0.13); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(w * 0.05, y, w * 0.9, h * 0.08); const s = 0.05 + r() * 0.4, e = s + 0.15 + r() * 0.3; const g = c.createLinearGradient(w * s, 0, w * e, 0); g.addColorStop(0, '#2b59e6'); g.addColorStop(1, '#8ff0c8'); c.fillStyle = g; rr(c, w * s, y + h * 0.015, w * (e - s), h * 0.05, h * 0.025); c.fill(); }
      c.strokeStyle = '#ff5b2e'; c.lineWidth = 2; c.beginPath(); c.moveTo(w * 0.42, h * 0.2); c.lineTo(w * 0.42, h * 0.9); c.stroke();
    },
    schema(c, w, h, r) {
      c.fillStyle = '#0f1530'; c.fillRect(0, 0, w, h);
      const L = ['{', '  "@type": "FAQPage",', '  "mainEntity": [{', '    "@type": "Question",', '    "name": "How long?",', '    "acceptedAnswer": {', '      "text": "About 4 weeks"', '    }', '  }]', '}'];
      L.forEach((l, i) => txt(c, l, w * 0.06, h * (0.14 + i * 0.08), h * 0.05, i === 1 || i === 3 ? '#8ff0c8' : '#c9d3ff', 500));
    },
    chat(c, w, h, r) {
      c.fillStyle = '#eef1f5'; c.fillRect(0, 0, w, h);
      const msgs = [[0, 0.55], [1, 0.4], [0, 0.62], [1, 0.3]];
      msgs.forEach((m, i) => { const bw = w * m[1], x = m[0] ? w * 0.94 - bw : w * 0.06, y = h * (0.12 + i * 0.2); c.fillStyle = m[0] ? '#2b59e6' : '#ffffff'; rr(c, x, y, bw, h * 0.14, h * 0.05); c.fill(); c.fillStyle = m[0] ? 'rgba(255,255,255,.7)' : 'rgba(16,17,20,.25)'; rr(c, x + w * 0.03, y + h * 0.055, bw * 0.7, h * 0.03, 3); c.fill(); });
    },
    calendar(c, w, h, r) {
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
      txt(c, 'Monthly care', w * 0.05, h * 0.13, h * 0.06, '#101114', 700);
      for (let y = 0; y < 4; y++) for (let x = 0; x < 7; x++) { const on = (x * 3 + y * 5) % 7 === 0; c.fillStyle = on ? '#8ff0c8' : '#f1f2f4'; rr(c, w * (0.05 + x * 0.129), h * (0.22 + y * 0.18), w * 0.11, h * 0.15, 6); c.fill(); if (on) txt(c, '✓', w * (0.105 + x * 0.129), h * (0.32 + y * 0.18), h * 0.06, '#0f5a40', 700, 'center'); }
    },
    radar(c, w, h, r) {
      c.fillStyle = '#15161c'; c.fillRect(0, 0, w, h);
      txt(c, 'Mention rate', w * 0.05, h * 0.13, h * 0.06, '#f1f3f6', 700);
      const n = 10; for (let i = 0; i < n; i++) { const v = 0.2 + 0.5 * (i / n) + r() * 0.15; c.fillStyle = i === n - 1 ? '#ff5b2e' : 'rgba(143,240,200,.75)'; rr(c, w * (0.07 + i * 0.087), h * 0.88 - v * h * 0.6, w * 0.055, v * h * 0.6, 4); c.fill(); }
    }
  };
  const SITES = [
    { pal: ['#2b59e6', '#ffffff', '#8ff0c8', '#16307c'], logo: 'NORTHLINE', head: 'Clear|answers', img: true, right: true },
    { pal: ['#f4efe6', '#1d1a16', '#c9a77c', '#5a4632'], logo: 'MORI CAFÉ', head: 'Slow|coffee', img: true },
    { pal: ['#101114', '#f1f3f6', '#ff5b2e', '#3b1306'], logo: 'KOVA NOTE', head: 'Built to|be read' },
    { pal: ['#e9f7f1', '#0f3d2e', '#46c89a', '#0f3d2e'], logo: 'GREEN DESK', head: 'Ask|anything', img: true, right: true },
    { pal: ['#fff3c4', '#1b1b1b', '#ff5b2e', '#c48d00'], logo: 'HELLO DAY', head: 'Launch|week' },
    { pal: ['#efeaff', '#26185c', '#7b61ff', '#26185c'], logo: 'LUMIRO', head: 'Open|studio', img: true },
    { pal: ['#ffffff', '#101114', '#2b59e6', '#c9d3ff'], logo: 'ARCHIVE', head: 'Made to|last', img: true, right: true },
    { pal: ['#ff5b2e', '#ffffff', '#101114', '#7a1f00'], logo: 'RUNNER', head: 'Book in|3 taps' },
    { pal: ['#15161c', '#f1f3f6', '#8ff0c8', '#1f4d3f'], logo: 'NIGHT LAB', head: 'Field|notes', img: true }
  ];

  function paint(el, seed, cap) {
    const type = el.dataset.art;
    let cv = el.querySelector('canvas');
    if (!cv) { cv = document.createElement('canvas'); el.prepend(cv); }
    const w = el.offsetWidth, h = el.offsetHeight; if (w < 2 || h < 2) return;
    const d = Math.min(window.devicePixelRatio || 1, typeof cap === 'number' ? cap : 2);
    cv.width = Math.round(w * d); cv.height = Math.round(h * d);
    const c = cv.getContext('2d'), r = rng((seed || 1) * 131 + 7);
    if (type && type.indexOf('site') === 0) A.site(c, cv.width, cv.height, r, SITES[(parseInt(type.slice(4), 10) || 0) % SITES.length]);
    else if (A[type]) A[type](c, cv.width, cv.height, r);
  }
  function paintAll(root) { Array.from((root || document).querySelectorAll('.art[data-art]')).forEach((el, i) => paint(el, i + 1)); }
  window.WDXArt = { paint, paintAll, SITES: SITES.length };
})();
