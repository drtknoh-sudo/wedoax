/* WEDOAX AD Agency Team — page interactions (no dependencies) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const html = document.documentElement, body = document.body;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── language (shared key with the Web Agency Team page) ──
  function setLang(l) {
    html.setAttribute('data-lang', l); html.lang = l;
    try { localStorage.setItem('wdx-lang', l); } catch (e) {}
    $$('[data-set-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setLang === l)));
  }
  $$('[data-set-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.setLang)));
  setLang(html.getAttribute('data-lang') || 'ko');

  // ── header: hide on scroll down, solid after hero ──
  const header = $('#header'), hero = $('.hero'), menu = $('#menu');
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY, dy = y - lastY; lastY = y;
    const past = y > hero.offsetHeight * 0.85;
    header.classList.toggle('is-solid', past);
    if (past && dy > 6 && menu.hidden) header.classList.add('is-hidden');
    else if (dy < -6 || !past) header.classList.remove('is-hidden');
  }, { passive: true });

  // ── menu ──
  const menuBtn = $('#menuBtn');
  const openMenu = () => { menu.hidden = false; menuBtn.setAttribute('aria-expanded', 'true'); body.style.overflow = 'hidden'; header.classList.remove('is-hidden'); setTimeout(() => $('a', menu).focus(), 60); };
  const closeMenu = (focus) => { if (menu.hidden) return; menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); body.style.overflow = ''; if (focus !== false) menuBtn.focus(); };
  menuBtn.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu()));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => closeMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  // ── hero reel: "now playing" follows the scene ──
  const reel = $('#reel'), np = $('#npTitle'), ticks = $$('#reelTicks li');
  const scenes = [
    [0, 'Brand Anthem — Paper Whale'],
    [3.15, 'Brand Film — Morning Roast'],
    [6.15, 'Virtual OOH — Red Orb, Seoul'],
    [9.15, 'Short-form — Three Cuts'],
    [12.15, 'AI VFX — Neon to Forest'],
  ];
  let cur = -1;
  function syncNP() {
    const t = reel.currentTime;
    let i = 0; scenes.forEach((s, k) => { if (t >= s[0]) i = k; });
    if (i === cur) return; cur = i;
    np.style.opacity = 0;
    setTimeout(() => { np.textContent = scenes[i][1]; np.style.opacity = 1; }, 180);
    ticks.forEach((li, k) => li.classList.toggle('on', k === i));
  }
  if (reel) {
    reel.addEventListener('timeupdate', syncNP);
    if (reduce) { reel.removeAttribute('autoplay'); reel.pause(); }
    syncNP();
  }

  // ── reveal on scroll ──
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  // ── lazy videos: load when near, play only while visible ──
  const vids = $$('.lazy-video');
  const vio = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) {
      if (!v.dataset.loaded) { $$('source', v).forEach((s) => { s.src = s.dataset.src; }); v.load(); v.dataset.loaded = '1'; }
      if (!reduce) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
    } else if (!v.paused) v.pause();
  }), { rootMargin: '200px 0px' });
  vids.forEach((v) => vio.observe(v));

  // ── FAQ: one open at a time (fallback for browsers without details[name]) ──
  const dets = $$('details[name="adfaq"]');
  dets.forEach((d) => d.addEventListener('toggle', () => { if (d.open) dets.forEach((o) => { if (o !== d) o.open = false; }); }));
})();
