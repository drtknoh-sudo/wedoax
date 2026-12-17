/* WEDOAX — procedural artwork for work/article tiles (no external images) */
(function () {
  'use strict';
  function rng(seed) { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
  const PAL = { ink: '#0b0d12', navy: '#111a3a', cobalt: '#2b59e6', cyan: '#5be3ff', mint: '#7af0c4', coral: '#ff7a59', paper: '#f2f3f0', violet: '#7b61ff' };

  const ART = {
    contours(c, w, h, r) {
      const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#eef1f4'); g.addColorStop(1, '#cfd6df');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(17,26,58,.45)'; c.lineWidth = Math.max(1, w / 600);
      const cx = w * (0.55 + r() * 0.2), cy = h * (0.45 + r() * 0.2);
      for (let k = 1; k < 18; k++) {
        c.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.05) {
          const rr = k * w * 0.028 * (1 + 0.18 * Math.sin(a * 3 + k * 0.4) + 0.08 * Math.sin(a * 7 - k));
          const x = cx + Math.cos(a) * rr * 1.3, y = cy + Math.sin(a) * rr * 0.75;
          a ? c.lineTo(x, y) : c.moveTo(x, y);
        }
        c.stroke();
      }
      c.setLineDash([w / 160, w / 110]); c.strokeStyle = PAL.cobalt; c.lineWidth = Math.max(1.2, w / 380);
      for (let i = 0; i < 7; i++) {
        const a = r() * Math.PI * 2, d = w * (0.12 + r() * 0.22);
        c.beginPath(); c.moveTo(w * 0.28, h * 0.78);
        c.quadraticCurveTo(w * 0.28 + Math.cos(a) * d * 0.4, h * 0.6, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.5); c.stroke();
        c.fillStyle = PAL.cobalt; c.beginPath(); c.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.5, w / 120, 0, 7); c.fill();
      }
      c.setLineDash([]);
    },
    answers(c, w, h, r) {
      c.fillStyle = PAL.navy; c.fillRect(0, 0, w, h);
      const rows = 6, pad = w * 0.08;
      for (let i = 0; i < rows; i++) {
        const y = pad + i * (h - pad * 2) / rows, bw = w * (0.35 + r() * 0.45);
        c.fillStyle = i % 2 ? 'rgba(255,255,255,.1)' : 'rgba(91,227,255,.18)';
        roundRect(c, i % 2 ? w - pad - bw : pad, y, bw, (h - pad * 2) / rows * 0.7, h * 0.03); c.fill();
        c.fillStyle = i % 2 ? 'rgba(255,255,255,.6)' : PAL.cyan;
        c.font = `600 ${Math.round(h * 0.045)}px Space Grotesk, sans-serif`;
        c.fillText(i % 2 ? 'A.' : 'Q.', (i % 2 ? w - pad - bw : pad) + w * 0.02, y + (h - pad * 2) / rows * 0.46);
        c.fillStyle = 'rgba(255,255,255,.35)';
        roundRect(c, (i % 2 ? w - pad - bw : pad) + w * 0.07, y + (h - pad * 2) / rows * 0.28, bw * 0.6, h * 0.018, 3); c.fill();
      }
    },
    grid(c, w, h, r) {
      c.fillStyle = '#f4efe6'; c.fillRect(0, 0, w, h);
      const n = 6, m = 4, gw = w / n, gh = h / m;
      const cols = [PAL.coral, PAL.cobalt, PAL.ink, PAL.mint, '#ffd166'];
      for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
        const x = i * gw, y = j * gh, t = r();
        c.fillStyle = cols[(i * 3 + j * 2 + (t * 3 | 0)) % cols.length];
        if (t < 0.3) { c.beginPath(); c.arc(x + gw / 2, y + gh / 2, Math.min(gw, gh) * 0.38, 0, 7); c.fill(); }
        else if (t < 0.55) { c.beginPath(); c.moveTo(x + gw * 0.15, y + gh * 0.85); c.lineTo(x + gw / 2, y + gh * 0.15); c.lineTo(x + gw * 0.85, y + gh * 0.85); c.fill(); }
        else if (t < 0.75) { c.fillRect(x + gw * 0.18, y + gh * 0.18, gw * 0.64, gh * 0.64); }
        else { c.beginPath(); c.arc(x, y + gh, Math.min(gw, gh), -Math.PI / 2, 0); c.lineTo(x, y + gh); c.fill(); }
      }
    },
    bars(c, w, h, r) {
      c.fillStyle = '#0f1420'; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(255,255,255,.06)'; roundRect(c, w * 0.06, h * 0.1, w * 0.22, h * 0.8, 10); c.fill();
      for (let i = 0; i < 5; i++) { c.fillStyle = i === 1 ? PAL.cyan : 'rgba(255,255,255,.25)'; roundRect(c, w * 0.09, h * (0.18 + i * 0.1), w * 0.15, h * 0.03, 4); c.fill(); }
      const n = 12, bx = w * 0.34, bw = w * 0.6;
      for (let i = 0; i < n; i++) {
        const v = 0.25 + r() * 0.7, x = bx + i * bw / n;
        const g = c.createLinearGradient(0, h * 0.85, 0, h * 0.85 - v * h * 0.6); g.addColorStop(0, PAL.cobalt); g.addColorStop(1, PAL.cyan);
        c.fillStyle = g; roundRect(c, x, h * 0.85 - v * h * 0.6, bw / n * 0.6, v * h * 0.6, 4); c.fill();
      }
      c.strokeStyle = 'rgba(255,255,255,.15)'; c.beginPath(); c.moveTo(bx, h * 0.85); c.lineTo(bx + bw, h * 0.85); c.stroke();
    },
    burst(c, w, h, r) {
      const g = c.createRadialGradient(w * 0.5, h * 0.55, 0, w * 0.5, h * 0.55, w * 0.7);
      g.addColorStop(0, '#ffb37a'); g.addColorStop(0.45, PAL.coral); g.addColorStop(1, '#3a0f2e');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(255,255,255,.55)';
      for (let i = 0; i < 90; i++) {
        const a = r() * Math.PI * 2, d0 = w * (0.05 + r() * 0.1), d1 = d0 + w * (0.1 + r() * 0.4);
        c.lineWidth = r() * 2 + 0.5;
        c.beginPath(); c.moveTo(w / 2 + Math.cos(a) * d0, h * 0.55 + Math.sin(a) * d0); c.lineTo(w / 2 + Math.cos(a) * d1, h * 0.55 + Math.sin(a) * d1); c.stroke();
      }
      c.fillStyle = '#fff'; c.font = `700 ${Math.round(h * 0.16)}px Space Grotesk, sans-serif`; c.textAlign = 'center';
      c.fillText('HELLO', w / 2, h * 0.6);
    },
    radar(c, w, h, r) {
      c.fillStyle = '#0d1326'; c.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.52, R = h * 0.38;
      c.strokeStyle = 'rgba(255,255,255,.18)';
      for (let k = 1; k <= 4; k++) { c.beginPath(); for (let i = 0; i <= 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3; const x = cx + Math.cos(a) * R * k / 4, y = cy + Math.sin(a) * R * k / 4; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
      c.beginPath();
      for (let i = 0; i <= 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3, v = 0.4 + r() * 0.6; const x = cx + Math.cos(a) * R * v, y = cy + Math.sin(a) * R * v; i ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.fillStyle = 'rgba(122,240,196,.3)'; c.strokeStyle = PAL.mint; c.lineWidth = 2; c.fill(); c.stroke();
    },
    waves(c, w, h, r) {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#dfe8ff'); g.addColorStop(1, '#9fb4ff');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (let k = 0; k < 7; k++) {
        c.beginPath(); c.moveTo(0, h);
        for (let x = 0; x <= w; x += w / 60) c.lineTo(x, h * (0.35 + k * 0.08) + Math.sin(x / w * 6 + k + r()) * h * 0.04);
        c.lineTo(w, h); c.closePath();
        c.fillStyle = `rgba(43,89,230,${0.1 + k * 0.08})`; c.fill();
      }
    },
    studio(c, w, h, r) {
      c.fillStyle = '#f4f3ef'; c.fillRect(0, 0, w, h);
      const cs = h / 6;
      for (let y = 0; y < 6; y++) for (let x = 0; x < Math.ceil(w / cs); x++) if ((x * 7 + y * 3) % 5 === 0) { c.fillStyle = ['#dfe5f7', '#d4efe4', '#ece6ff'][(x + y) % 3]; c.fillRect(x * cs, y * cs, cs, cs); }
      c.fillStyle = '#101114'; c.font = `600 ${Math.round(h * 0.17)}px Space Grotesk, sans-serif`; c.textBaseline = 'alphabetic'; c.fillText('WEDOAX STUDIO', w * 0.04, h * 0.22);
      const blocks = [[0.08, 0.42, 0.24, '#ff5b2e', '#c9cfe8'], [0.36, 0.34, 0.34, '#2b59e6', '#cfc8f0'], [0.74, 0.46, 0.2, '#8ff0c8', '#bfe3d4']];
      blocks.forEach(([x, y, bw, col, side]) => { const bx = x * w, by = y * h, ww = bw * w, hh = ww * 0.62, d = ww * 0.1; c.fillStyle = side; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx - d, by + d * 0.6); c.lineTo(bx - d, by + hh + d * 0.6); c.lineTo(bx + ww - d, by + hh + d * 0.6); c.lineTo(bx + ww, by + hh); c.lineTo(bx, by + hh); c.closePath(); c.fill(); c.fillStyle = col; c.fillRect(bx, by, ww, hh); c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(bx + ww * 0.08, by + hh * 0.3, ww * 0.5, hh * 0.12); c.fillRect(bx + ww * 0.08, by + hh * 0.5, ww * 0.35, hh * 0.12); });
    },
    poster(c, w, h, r) {
      const cols = [['#ff5a36', '#fff1e8'], ['#1d3bff', '#e9f0ff'], ['#0f1a14', '#c8ff5a'], ['#f4e04d', '#141414'], ['#e8e2d6', '#1b1b1b']];
      const [bg, fg] = cols[(r() * cols.length) | 0];
      c.fillStyle = bg; c.fillRect(0, 0, w, h);
      c.fillStyle = fg; c.globalAlpha = 0.12;
      for (let y = h * 0.55; y < h; y += h * 0.06) c.fillRect(0, y, w, h * 0.012);
      c.globalAlpha = 1;
      const words = ['ANSWER', 'CLEAR', 'LAUNCH', 'ASK', 'BUILD', 'READ'];
      c.font = `800 ${Math.round(h * 0.3)}px Space Grotesk, sans-serif`; c.textBaseline = 'alphabetic';
      c.fillText(words[(r() * words.length) | 0], w * 0.05, h * 0.46);
      c.font = `500 ${Math.round(h * 0.05)}px Space Grotesk, sans-serif`;
      c.fillText('— a WEDOAX concept', w * 0.06, h * 0.58);
      c.beginPath(); c.arc(w * 0.82, h * 0.78, h * 0.13, 0, 7); c.fill();
    },
    mesh(c, w, h, r) {
      c.fillStyle = '#f4f1ec'; c.fillRect(0, 0, w, h);
      const hues = ['#ff7a59', '#7af0c4', '#5be3ff', '#7b61ff', '#ffd25a'];
      for (let i = 0; i < 5; i++) {
        const x = r() * w, y = r() * h, rr = w * (0.25 + r() * 0.35);
        const g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, hues[i] + 'cc'); g.addColorStop(1, hues[i] + '00');
        c.fillStyle = g; c.fillRect(0, 0, w, h);
      }
      c.fillStyle = '#0e1117'; c.font = `600 ${Math.round(h * 0.075)}px Space Grotesk, sans-serif`;
      c.fillText('Questions in, answers out.', w * 0.07, h * 0.86);
    },
    type(c, w, h, r) {
      c.fillStyle = PAL.paper; c.fillRect(0, 0, w, h);
      c.fillStyle = PAL.ink; c.font = `700 ${Math.round(h * 0.42)}px Space Grotesk, sans-serif`; c.textBaseline = 'middle';
      c.fillText('Aa', w * 0.08, h * 0.5);
      c.fillStyle = PAL.cobalt; c.beginPath(); c.arc(w * 0.78, h * 0.5, h * 0.22, 0, 7); c.fill();
      c.fillStyle = PAL.ink; for (let i = 0; i < 4; i++) { roundRect(c, w * 0.55, h * (0.2 + i * 0.17), w * 0.08, h * 0.05, 3); c.fill(); }
    }
  };
  function roundRect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

  function paint(el, i, cap) {
    const type = el.dataset.art; if (!ART[type]) return;
    let cv = el.querySelector('canvas');
    if (!cv) { cv = document.createElement('canvas'); el.prepend(cv); }
    // layout size (not transformed bounds) so 3D-placed tiles paint at their real size
    const rw = el.offsetWidth, rh = el.offsetHeight; if (rw < 2) return;
    const d = Math.min(window.devicePixelRatio || 1, typeof cap === "number" ? cap : 2);
    cv.width = Math.round(rw * d); cv.height = Math.round(rh * d);
    const c = cv.getContext('2d');
    ART[type](c, cv.width, cv.height, rng(i * 97 + type.length * 13));
  }
  function paintAll() { Array.from(document.querySelectorAll('.art[data-art]')).filter((el) => !el.closest(".rc")).forEach((el, i) => paint(el, i)); }
  window.WDXVisuals = {
    init() {
      paintAll();
      let lw = innerWidth, t;
      addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { if (Math.abs(innerWidth - lw) > 30) { lw = innerWidth; paintAll(); } }, 200); });
      if (document.fonts) document.fonts.ready.then(paintAll);
    },
    paintAll,
    paint
  };
})();
