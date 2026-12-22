/* ==========================================================================
   WEDOAX · AIDX Modeling Studio — site interactions (no dependencies)
   1. AIDX 9-Cell matrix   [data-matrix]
   2. Filter groups        [data-filter-group] → [data-filter-target]
   3. FAQ single-open      details[name="faq"] fallback
   4. Contact form         #contact-form
   5. Video sound toggle   video[data-sound]
   ========================================================================== */
(function () {
  'use strict';

  /* 5. Video sound toggle ------------------------------------------------- */
  // 영상은 브라우저 정책상 소리 없이 자동 재생된다. 버튼으로 소리를 켜고 끈다.
  // 한 영상의 소리를 켜면 다른 영상은 소리가 꺼진다.
  var soundVideos = document.querySelectorAll('video[data-sound]');
  var isEn = (document.documentElement.lang || '').indexOf('en') === 0;
  var soundText = isEn ? { on: 'Sound on', off: 'Sound off' } : { on: '소리 켜기', off: '소리 끄기' };
  var soundButtons = [];

  function syncSoundButton(btn, video) {
    var playing = !video.muted;
    btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    btn.querySelector('.sound-toggle__text').textContent = playing ? soundText.off : soundText.on;
  }

  soundVideos.forEach(function (video) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sound-toggle';
    btn.innerHTML = '<span class="sound-toggle__icon" aria-hidden="true"></span><span class="sound-toggle__text"></span>';
    video.parentNode.appendChild(btn);
    soundButtons.push({ btn: btn, video: video });
    syncSoundButton(btn, video);

    btn.addEventListener('click', function () {
      var turnOn = video.muted;
      soundButtons.forEach(function (item) {
        if (item.video !== video && turnOn) item.video.muted = true;
      });
      video.muted = !turnOn;
      if (turnOn && video.paused) video.play();
      soundButtons.forEach(function (item) { syncSoundButton(item.btn, item.video); });
    });
  });

  /* 1. AIDX 9-Cell matrix ------------------------------------------------- */
  document.querySelectorAll('[data-matrix]').forEach(function (matrix) {
    var cells = matrix.querySelectorAll('button.cell');
    var caption = matrix.querySelector('.matrix__caption');
    var secondary = matrix.getAttribute('data-secondary');

    function select(cell) {
      var row = cell.getAttribute('data-row');
      var col = cell.getAttribute('data-col');
      cells.forEach(function (c) {
        var isPrimary = c === cell;
        c.classList.toggle('is-primary', isPrimary);
        c.classList.toggle('is-secondary', !isPrimary && c.getAttribute('data-code') === secondary);
        c.setAttribute('aria-pressed', isPrimary ? 'true' : 'false');
      });
      matrix.querySelectorAll('[data-col-label]').forEach(function (el) {
        el.classList.toggle('is-hl', el.getAttribute('data-col-label') === col);
      });
      matrix.querySelectorAll('[data-row-label]').forEach(function (el) {
        el.classList.toggle('is-hl', el.getAttribute('data-row-label') === row);
      });
      if (caption) caption.textContent = row + ' × ' + col;
    }

    cells.forEach(function (cell) {
      cell.addEventListener('click', function () { select(cell); });
    });
    var initial = matrix.querySelector('button.cell.is-primary') || cells[0];
    if (initial) select(initial);
  });

  /* 2a. Newest first: sort children of [data-sort="date"] by data-date (YYYY-MM-DD).
         Items without a date keep their order after the dated ones. --------- */
  document.querySelectorAll('[data-sort="date"]').forEach(function (list) {
    var items = Array.prototype.slice.call(list.children);
    items.map(function (el, i) { return { el: el, d: el.getAttribute('data-date') || '', i: i }; })
      .sort(function (a, b) {
        if (a.d !== b.d) return a.d < b.d ? 1 : -1;
        return a.i - b.i;
      })
      .forEach(function (x) { list.appendChild(x.el); });
  });

  /* 2. Filter groups (Work chips, Insight tabs) --------------------------- */
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var target = document.getElementById(group.getAttribute('data-filter-group'));
    if (!target) return;
    var buttons = group.querySelectorAll('[data-filter]');
    var items = target.querySelectorAll('[data-cat]');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-filter');
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        items.forEach(function (item) {
          var cats = item.getAttribute('data-cat').split(' ');
          item.hidden = !(value === 'all' || cats.indexOf(value) !== -1);
        });
      });
    });
  });

  /* 3. FAQ: keep one answer open (for browsers without <details name>) ---- */
  var faqItems = document.querySelectorAll('details[name="faq"]');
  faqItems.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      faqItems.forEach(function (other) { if (other !== d) other.open = false; });
    });
  });

  /* 4. Contact form ------------------------------------------------------- */
  var form = document.getElementById('contact-form');
  if (form) {
    var sent = document.getElementById('contact-sent');
    var error = document.getElementById('contact-error');
    var submitBtn = form.querySelector('[type="submit"]');
    var endpoint = form.getAttribute('data-endpoint');
    var ts = form.querySelector('input[name="ts"]');
    if (ts) ts.value = String(Date.now()); // contact.php가 너무 빨리 제출된 폼(봇)을 걸러내는 데 쓴다

    function showSent() {
      form.hidden = true;
      sent.hidden = false;
      sent.focus();
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      error.hidden = true;

      // data-endpoint가 비어 있으면 데모 모드 (CLAUDE.md → 문의 폼 연동).
      if (!endpoint) {
        console.warn('[contact-form] data-endpoint가 비어 있어 전송하지 않았습니다. (데모 모드)');
        showSent();
        return;
      }

      submitBtn.disabled = true;
      fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          form.reset();
          showSent();
        })
        .catch(function () {
          error.hidden = false;
        })
        .finally(function () {
          submitBtn.disabled = false;
        });
    });

    var again = document.getElementById('contact-again');
    if (again) {
      again.addEventListener('click', function () {
        sent.hidden = true;
        form.hidden = false;
        form.querySelector('.input').focus();
      });
    }
  }
})();
