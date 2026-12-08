/* ==========================================================================
   Logika halaman. Anda TIDAK perlu mengedit file ini —
   semua teks dan foto diatur di config.js.
   ========================================================================== */
(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const C = window.GIFT_CONFIG;
  if (!C) {
    document.body.classList.remove('is-locked');
    document.body.textContent = 'config.js tidak ditemukan atau ada kesalahan penulisan di dalamnya.';
    return;
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  };
  const setText = (sel, val) => { const n = $(sel); if (n) n.textContent = val || ''; };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /* ---------- Tanggal ---------- */
  function parseDate(v) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v || '').trim());
    if (!m) return null;
    const d = new Date(+m[1], +m[2] - 1, +m[3]);
    return isNaN(d.getTime()) ? null : d;
  }
  function prettyDate(v) {
    const d = parseDate(v);
    if (!d) return v || '';
    return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  }

  /* ---------- Foto + placeholder ---------- */
  function placeholder(n) {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde8ee"/><stop offset="1" stop-color="#e4eed9"/></linearGradient></defs>' +
      '<rect width="400" height="500" fill="url(#g)"/>' +
      '<path d="M160 190q20-30 40-6 20-24 40 6 0 28-40 56-40-28-40-56z" fill="#c23a63" opacity=".85"/>' +
      '<text x="200" y="320" text-anchor="middle" font-family="Georgia,serif" font-size="26" fill="#58774a">Foto ' + n + '</text>' +
      '<text x="200" y="352" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#58774a">ganti lewat config.js</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  function photoImg(p, i, eager) {
    const img = new Image();
    const ph = placeholder(i + 1);
    let fellBack = false;
    img.alt = p.alt || p.caption || 'Foto ' + (i + 1);
    img.decoding = 'async';
    if (!eager) img.loading = 'lazy';
    img.addEventListener('error', () => {
      if (fellBack) return;
      fellBack = true;
      img.src = ph;
    });
    img.src = p.src ? p.src : ph;
    return img;
  }

  /* ---------- Bagian teks ---------- */
  document.title = C.pageTitle || document.title;
  const cover = C.cover || {};
  setText('#cover-kicker', cover.kicker);
  setText('#cover-title', cover.title);
  setText('#open-btn', cover.button || 'Buka kejutan');

  const hero = C.hero || {};
  setText('#hero-chip', hero.chip);
  setText('#hero-headline', hero.headline);
  setText('#hero-name', C.recipientName);
  setText('#hero-sub', hero.subtitle);
  if (!hero.chip) $('#hero-chip').hidden = true;

  const letter = C.letter || {};
  const paras = Array.isArray(letter.paragraphs) ? letter.paragraphs : [];
  if (!paras.length) {
    $('#letter').hidden = true;
  } else {
    setText('#letter-title', letter.title);
    const body = $('#letter-body');
    paras.forEach((t) => body.appendChild(el('p', '', t)));
    setText('#letter-sign', letter.signature);
    setText('#letter-from', C.senderName);
    initTicker(paras, letter);
  }

  setText('#footer-text', C.footer);

  /* ---------- Mini game mesin capit ---------- */
  const clawCfg = C.clawMachine || {};
  const clawGame = $('#claw-game');
  const clawMachine = $('#claw-machine');
  const clawHead = $('#claw-head');
  const clawBear = clawGame ? $('.claw-bear', clawGame) : null;
  const clawGrip = clawHead ? $('.claw-grabber', clawHead) : null;
  const clawDrop = $('#claw-drop');
  const clawLeft = $('#claw-left');
  const clawRight = $('#claw-right');
  const clawStatus = $('#claw-status');
  const clawReward = $('#claw-reward');
  if (!clawGame || !clawMachine || !clawHead || !clawBear || !clawGrip || !clawDrop || !clawLeft || !clawRight || !clawStatus || !clawReward) {
    if (clawGame) clawGame.hidden = true;
  } else {
    setText('#claw-title', clawCfg.title || 'Ambil hadiah kecil untukmu');
    setText('#claw-sub', clawCfg.subtitle || 'Geser capit, lalu coba ambil hadiahnya.');
    setText('#claw-win-title', clawCfg.winTitle || 'Yeay, berhasil!');
    setText('#claw-win-message', clawCfg.winMessage || 'Hadiah kecil untuk orang tersayang. 💚');
    setText('#claw-drop', clawCfg.dropButton || 'Jatuhkan capit');
    setText('#claw-status', clawCfg.hint || 'Arahkan capit ke hadiah, lalu tekan tombol ambil.');

    const laneCount = 5;
    const prizeLane = 2;
    let lane = 0;
    let dropping = false;
    let won = false;

    function updateClaw() {
      clawHead.style.setProperty('--claw-x', (10 + lane * (80 / (laneCount - 1))) + '%');
      clawLeft.disabled = dropping || won || lane === 0;
      clawRight.disabled = dropping || won || lane === laneCount - 1;
      clawDrop.disabled = dropping;
    }

    clawLeft.addEventListener('click', () => {
      if (dropping || won) return;
      lane = Math.max(0, lane - 1);
      updateClaw();
    });
    clawRight.addEventListener('click', () => {
      if (dropping || won) return;
      lane = Math.min(laneCount - 1, lane + 1);
      updateClaw();
    });
    clawDrop.addEventListener('click', () => {
      if (won) {
        won = false;
        lane = 0;
        clawMachine.classList.remove('is-catching', 'is-won');
        clawHead.classList.remove('is-dropping', 'is-grabbing', 'is-lifting');
        clawHead.style.removeProperty('--drop-height');
        clawBear.style.removeProperty('--lift-y');
        clawReward.hidden = true;
        clawDrop.textContent = clawCfg.dropButton || 'Jatuhkan capit';
        clawStatus.textContent = clawCfg.hint || 'Arahkan capit ke hadiah, lalu tekan tombol ambil.';
        updateClaw();
        return;
      }
      if (dropping) return;
      dropping = true;
      const bearRect = clawBear.getBoundingClientRect();
      const headRect = clawHead.getBoundingClientRect();
      const bearCenterY = bearRect.top + bearRect.height / 2;
      const gripHalfHeight = clawGrip.getBoundingClientRect().height / 2;
      const restGripCenterY = headRect.top + 64 + gripHalfHeight;
      clawHead.style.setProperty('--drop-height', Math.max(0, bearCenterY - headRect.top - gripHalfHeight) + 'px');
      clawBear.style.setProperty('--lift-y', Math.min(0, restGripCenterY - bearCenterY) + 'px');
      clawHead.classList.add('is-dropping');
      updateClaw();
      window.setTimeout(() => {
        if (lane === prizeLane) {
          clawHead.classList.add('is-grabbing');
          clawMachine.classList.add('is-catching');
          window.setTimeout(() => {
            clawHead.classList.remove('is-dropping');
            clawHead.classList.add('is-lifting');
            clawMachine.classList.add('is-won');
            window.setTimeout(() => {
              clawMachine.classList.remove('is-catching');
              clawHead.classList.remove('is-grabbing', 'is-lifting');
              dropping = false;
              won = true;
              clawReward.hidden = false;
              clawStatus.textContent = clawCfg.winTitle || 'Yeay, berhasil!';
              clawDrop.textContent = clawCfg.playAgainButton || 'Main lagi';
              updateClaw();
            }, 950);
          }, 380);
        } else {
          clawHead.classList.remove('is-dropping');
          dropping = false;
          clawStatus.textContent = clawCfg.missMessage || 'Belum kena! Geser lagi dan coba sekali lagi.';
          updateClaw();
        }
      }, 650);
    });
    updateClaw();
  }

  /* ---------- Pita berjalan (isi surat) ---------- */
  function initTicker(list, cfg) {
    const box = $('#letter-ticker');
    const track = $('#ticker-track');
    if (!box || !track) return;
    const parts = (list.join(' ').match(/[^.!?]+[.!?]*/g) || []).map((s) => s.trim()).filter(Boolean);
    if (cfg.marquee === false || !parts.length) { box.hidden = true; return; }
    const sep = cfg.marqueeSeparator || '🍓';
    const makeGroup = () => {
      const g = el('div', 'ticker-group');
      parts.forEach((s) => g.append(el('span', 'ticker-item', s), el('span', 'ticker-sep', sep)));
      return g;
    };
    // Ukur satu kelompok, lalu ulangi sampai lebih lebar dari layar supaya putarannya mulus.
    const probe = makeGroup();
    track.appendChild(probe);
    const need = Math.max(window.screen.width || 0, window.innerWidth, 900) * 1.2;
    const reps = Math.min(8, Math.max(1, Math.ceil(need / Math.max(probe.scrollWidth, 1))));
    const unit = el('div', 'ticker-unit');
    for (let i = 0; i < reps; i++) unit.appendChild(makeGroup());
    track.replaceChildren(unit, unit.cloneNode(true));
    const speed = Number(cfg.marqueeSpeed) > 0 ? Number(cfg.marqueeSpeed) : 1;
    const chars = parts.join('').length * reps;
    track.style.setProperty('--tick-dur', Math.max(20, (chars * 0.13) / speed) + 's');
    // Tahan (sentuh/arahkan kursor) untuk menjeda.
    box.addEventListener('pointerdown', () => box.classList.add('is-paused'));
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) =>
      box.addEventListener(ev, () => box.classList.remove('is-paused')));
  }

  /* ---------- Galeri + lightbox ---------- */
  const photos = Array.isArray(C.photos) ? C.photos : [];
  const lb = $('#lightbox');
  let cur = 0;
  let lastFocus = null;

  if (!photos.length) {
    $('#gallery').hidden = true;
  } else {
    const g = C.gallery || {};
    setText('#gallery-title', g.title);
    setText('#gallery-sub', g.subtitle);
    const grid = $('#gallery-grid');
    photos.forEach((p, i) => {
      const b = el('button', 'polaroid reveal');
      b.type = 'button';
      b.setAttribute('aria-label', 'Perbesar foto: ' + (p.caption || 'Foto ' + (i + 1)));
      const frame = el('span', 'polaroid-photo');
      frame.appendChild(photoImg(p, i, false));
      b.append(frame, el('span', 'polaroid-cap', p.caption || ''));
      b.addEventListener('click', () => openLightbox(i, b));
      grid.appendChild(b);
    });
  }

  function showPhoto(i) {
    cur = (i + photos.length) % photos.length;
    const p = photos[cur];
    $('#lb-photo').replaceChildren(photoImg(p, cur, true));
    setText('#lb-caption', p.caption);
    setText('#lb-meta', [p.place ? '📍 ' + p.place : '', p.date ? prettyDate(p.date) : ''].filter(Boolean).join(' · '));
    setText('#lb-count', cur + 1 + ' / ' + photos.length);
  }
  function openLightbox(i, trigger) {
    lastFocus = trigger;
    const single = photos.length < 2;
    $('#lb-prev').hidden = single;
    $('#lb-next').hidden = single;
    showPhoto(i);
    lb.hidden = false;
    document.body.classList.add('is-locked');
    $('#lb-close').focus();
  }
  function closeLightbox() {
    lb.hidden = true;
    document.body.classList.remove('is-locked');
    if (lastFocus) lastFocus.focus();
  }
  $('#lb-close').addEventListener('click', closeLightbox);
  $('#lb-prev').addEventListener('click', () => showPhoto(cur - 1));
  $('#lb-next').addEventListener('click', () => showPhoto(cur + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft' && photos.length > 1) showPhoto(cur - 1);
    else if (e.key === 'ArrowRight' && photos.length > 1) showPhoto(cur + 1);
    else if (e.key === 'Tab') {
      const f = [$('#lb-close'), $('#lb-prev'), $('#lb-next')].filter((n) => !n.hidden);
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let touchX = null;
  lb.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (touchX === null || photos.length < 2) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 50) showPhoto(dx < 0 ? cur + 1 : cur - 1);
  }, { passive: true });

  /* ---------- Linimasa ---------- */
  const moments = C.moments || {};
  const mItems = Array.isArray(moments.items) ? moments.items : [];
  if (!mItems.length) {
    $('#moments').hidden = true;
  } else {
    setText('#moments-title', moments.title);
    setText('#moments-sub', moments.subtitle);
    const list = $('#moments-list');
    mItems.forEach((m) => {
      const li = el('li', 'moment reveal');
      const dot = el('span', 'moment-dot');
      dot.setAttribute('aria-hidden', 'true');
      const card = el('div', 'moment-card');
      card.append(el('time', 'moment-date', prettyDate(m.date)), el('h3', 'moment-title', m.title), el('p', 'moment-text', m.text));
      li.append(dot, card);
      list.appendChild(li);
    });
  }

  /* ---------- Alasan ---------- */
  const reasons = C.reasons || {};
  const rItems = Array.isArray(reasons.items) ? reasons.items : [];
  if (!rItems.length) {
    $('#reasons').hidden = true;
  } else {
    setText('#reasons-title', reasons.title);
    setText('#reasons-sub', reasons.subtitle);
    const grid = $('#reasons-grid');
    rItems.forEach((text, i) => {
      const b = el('button', 'reason reveal');
      b.type = 'button';
      b.setAttribute('aria-expanded', 'false');
      const front = el('span', 'reason-front');
      front.append(el('span', 'reason-heart', '♥'), el('span', 'reason-num', 'Alasan #' + (i + 1)), el('span', 'reason-hint', 'ketuk untuk buka'));
      b.append(front, el('span', 'reason-back', text));
      b.addEventListener('click', (event) => {
        const rect = b.getBoundingClientRect();
        const ripple = el('span', 'reason-ripple');
        ripple.setAttribute('aria-hidden', 'true');
        ripple.style.left = (event.detail === 0 ? rect.width / 2 : event.clientX - rect.left) + 'px';
        ripple.style.top = (event.detail === 0 ? rect.height / 2 : event.clientY - rect.top) + 'px';
        ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
        b.appendChild(ripple);
        const open = b.getAttribute('aria-expanded') === 'true';
        b.setAttribute('aria-expanded', open ? 'false' : 'true');
      });
      grid.appendChild(b);
    });
  }

  /* ---------- Penutup ---------- */
  const fin = C.finale || {};
  if (!fin.title && !fin.secretMessage) {
    $('#finale').hidden = true;
  } else {
    setText('#finale-title', fin.title);
    setText('#finale-text', fin.text);
    setText('#finale-btn', fin.button || 'Buka pesan terakhir');
    $('#finale-btn').addEventListener('click', () => {
      const s = $('#finale-secret');
      if (fin.secretMessage) { s.textContent = fin.secretMessage; s.hidden = false; }
      burst(40);
    });
  }

  /* ---------- Konfeti ---------- */
  function burst(n) {
    const set = Array.isArray(fin.confetti) && fin.confetti.length ? fin.confetti : ['💚', '🍓', '🌸', '✨'];
    for (let i = 0; i < n; i++) {
      const s = el('span', 'confetti', pick(set));
      s.setAttribute('aria-hidden', 'true');
      s.style.left = Math.random() * 100 + 'vw';
      s.style.fontSize = 16 + Math.random() * 16 + 'px';
      s.style.setProperty('--dx', Math.random() * 160 - 80 + 'px');
      s.style.setProperty('--dur', 2.4 + Math.random() * 2 + 's');
      s.style.animationDelay = Math.random() * 0.6 + 's';
      s.addEventListener('animationend', () => s.remove());
      document.body.appendChild(s);
    }
  }

  /* ---------- Kelopak ---------- */
  (function petals() {
    if (reduceMotion) return;
    const wrap = $('#petals');
    const colors = ['#f7bfd0', '#9bb98a', '#fde8ee', '#c9dcbb'];
    for (let i = 0; i < 14; i++) {
      const p = el('span', 'petal');
      p.style.setProperty('--l', Math.random() * 100 + '%');
      p.style.setProperty('--s', 8 + Math.random() * 10 + 'px');
      p.style.setProperty('--d', 12 + Math.random() * 12 + 's');
      p.style.setProperty('--delay', -Math.random() * 20 + 's');
      p.style.setProperty('--x', Math.random() * 120 - 60 + 'px');
      p.style.setProperty('--c', pick(colors));
      wrap.appendChild(p);
    }
  })();

  /* ---------- Penghitung hari ---------- */
  const counterCfg = C.counter || {};
  const startDate = parseDate(counterCfg.since);
  function runCounter() {
    const box = $('#counter');
    if (!startDate) { box.hidden = true; return; }
    box.hidden = false;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diff = Math.round((today - startDate) / 86400000);
    const target = Math.abs(diff);
    setText('#counter-label', diff >= 0 ? counterCfg.label || 'hari' : counterCfg.labelBefore || 'hari lagi');
    const num = $('#counter-num');
    const fmt = (v) => v.toLocaleString('id-ID');
    if (reduceMotion || target === 0) { num.textContent = fmt(target); return; }
    const t0 = performance.now();
    const dur = 1400;
    (function step(t) {
      const k = Math.min(1, (t - t0) / dur);
      num.textContent = fmt(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- Musik ---------- */
  const musicBtn = $('#music-btn');
  let audio = null;
  if (C.musicSrc) {
    audio = new Audio(C.musicSrc);
    audio.loop = true;
    audio.addEventListener('error', () => { musicBtn.hidden = true; audio = null; });
    musicBtn.hidden = false;
    musicBtn.addEventListener('click', () => {
      if (!audio) return;
      if (audio.paused) audio.play().then(syncMusic).catch(() => {});
      else { audio.pause(); syncMusic(); }
    });
  }
  function syncMusic() {
    if (!audio) return;
    const on = !audio.paused;
    musicBtn.setAttribute('aria-pressed', String(on));
    musicBtn.setAttribute('aria-label', on ? 'Jeda musik' : 'Putar musik');
  }

  /* ---------- Animasi muncul saat scroll ---------- */
  function observeReveals() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach((n) => n.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.15 });
    items.forEach((n) => io.observe(n));
  }

  /* ---------- Buka kejutan ---------- */
  const coverEl = $('#cover');
  const main = $('#main');
  const openBtn = $('#open-btn');
  function openGift() {
    if (coverEl.classList.contains('is-open')) return;
    coverEl.classList.add('is-open');
    main.inert = false;
    document.body.classList.remove('is-locked');
    window.scrollTo(0, 0);
    if (audio) audio.play().then(syncMusic).catch(() => {});
    runCounter();
    burst(18);
    const done = () => { coverEl.hidden = true; $('#hero-title').focus({ preventScroll: true }); };
    if (reduceMotion) done(); else setTimeout(done, 900);
  }
  openBtn.addEventListener('click', openGift);

  observeReveals();
  openBtn.focus({ preventScroll: true });
})();