/* খেলি আর শিখি · Play & Learn — core
   Module registry, sidebar, hash router, language, stars, shared helpers.
   Modules (modules/*.js) call Kids.register({...}) and never touch each other. */
(function () {
  'use strict';

  // Sidebar groups, in order. A module may add its own with Kids.group({...}).
  const groups = [
    { id: 'start',  icon: '🏠', bn: 'শুরু', en: 'Start', color: '#6366f1', soft: '#eef2ff' },
    { id: 'brain',  icon: '🧠', bn: 'ব্রেইন গেম', en: 'Brain games', color: '#db2777', soft: '#fce7f3' },
    { id: 'dhadha', icon: '🧩', bn: 'ধাঁধা', en: 'Riddles', color: '#d97706', soft: '#fef3c7' },
    { id: 'math',   icon: '➕', bn: 'সহজ অংক', en: 'Easy math', color: '#059669', soft: '#d1fae5' },
    { id: 'quiz',   icon: '📝', bn: 'অংকের কুইজ', en: 'Math quiz', color: '#2563eb', soft: '#dbeafe' },
    { id: 'tips',   icon: '💡', bn: 'শেখার টিপস', en: 'Learning tips', color: '#7c3aed', soft: '#ede9fe' }
  ];
  const pages = [];
  const timers = new Set();
  let cleanup = null;

  // ---------- storage ----------
  function store(key, val) {
    try {
      if (val === undefined) return localStorage.getItem('kids-' + key);
      localStorage.setItem('kids-' + key, val);
    } catch (e) { return null; }
  }
  function getJSON(key, def) {
    try { const v = JSON.parse(store(key)); return v == null ? def : v; } catch (e) { return def; }
  }
  function setJSON(key, v) { store(key, JSON.stringify(v)); }

  // ---------- text + numbers ----------
  const BN = '০১২৩৪৫৬৭৮৯';
  const toBn = x => String(x).replace(/[0-9]/g, d => BN[d]);
  const normDigits = s => String(s).replace(/[০-৯]/g, d => BN.indexOf(d));
  const t = (bn, en) => '<span class="bn">' + bn + '</span><span class="en">' + en + '</span>';
  const n = x => '<span class="num"><span class="bd">' + toBn(x) + '</span><span class="ed">' + x + '</span></span>';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- random ----------
  const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const sample = (arr, k) => shuffle(arr).slice(0, k);

  // Numeric answer + 3 nearby wrong answers (never below min, all different)
  function numOptions(ans, spread, min) {
    spread = spread || 3;
    min = min || 0;
    const set = new Set([ans]);
    let guard = 0;
    while (set.size < 4 && guard++ < 100) {
      const d = rand(-spread, spread);
      if (d && ans + d >= min) set.add(ans + d);
    }
    for (let k = 1; set.size < 4; k++) set.add(ans + spread + k);
    return shuffle([...set]).map(v => ({ html: n(v), value: v }));
  }

  // ---------- timers (auto-cleared when the page changes) ----------
  function after(ms, fn) { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); return id; }
  function every(ms, fn) { const id = setInterval(fn, ms); timers.add(id); return id; }
  function stop(id) { clearTimeout(id); clearInterval(id); timers.delete(id); }

  // ---------- stars, toast, confetti ----------
  function paintStars() {
    const s = getJSON('stars', 0);
    document.getElementById('starCount').textContent = s;
    document.getElementById('starCountTop').textContent = s;
  }
  function addStars(k) {
    if (!k) return;
    setJSON('stars', getJSON('stars', 0) + k);
    paintStars();
    const box = document.getElementById('starBox');
    box.classList.remove('bump'); void box.offsetWidth; box.classList.add('bump');
    toast('+' + k + ' ⭐');
  }
  let toastTimer;
  function toast(html) {
    const el = document.getElementById('toast');
    el.innerHTML = html;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1600);
  }
  function celebrate() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bits = ['🎉', '⭐', '🎈', '✨', '🌟', '🍬'];
    for (let i = 0; i < 28; i++) {
      const s = document.createElement('span');
      s.className = 'confetti';
      s.textContent = pick(bits);
      s.style.left = Math.random() * 100 + 'vw';
      s.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
      s.style.animationDelay = Math.random() * 0.4 + 's';
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 4000);
    }
  }
  const PRAISE = [['দারুণ!', 'Great!'], ['সাবাশ!', 'Well done!'], ['একদম ঠিক!', 'Exactly right!'], ['চমৎকার!', 'Excellent!'], ['তুমি পারো!', 'You can do it!']];
  const praise = () => { const p = pick(PRAISE); return '🎉 ' + t(p[0], p[1]); };

  // ---------- page header ----------
  function head(icon, bn, en, leadBn, leadEn) {
    return '<div class="page-head"><span class="page-icon">' + icon + '</span><div><h2>' + t(bn, en) + '</h2>' +
      (leadBn ? '<p class="lead">' + t(leadBn, leadEn) + '</p>' : '') + '</div></div>';
  }
  function seg(name, items, on) {
    return '<div class="seg" data-name="' + name + '">' + items.map(it =>
      '<button data-v="' + it.v + '"' + (String(it.v) === String(on) ? ' class="on"' : '') + '>' + it.html + '</button>').join('') + '</div>';
  }
  // Wire every .seg inside el; returns {name: value} that updates live.
  function bindSeg(el, state, onChange) {
    el.querySelectorAll('.seg').forEach(s => s.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      s.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      state[s.dataset.name] = b.dataset.v;
      if (onChange) onChange(s.dataset.name, b.dataset.v);
    }));
    return state;
  }

  /* ---------- round game engine ----------
     roundGame(el, {
       key:    'odd-one',            // best score saved as kids-best-<key>
       rounds: 10,
       cols:   2|3|4,
       make(i) -> { q: html, options: [{html, value}], answer: value, explain?: html }
     })
     Right answer → auto next. Wrong answer → shows the right one, waits for "Next". Keys 1–4 pick. */
  function roundGame(el, cfg) {
    const total = cfg.rounds || 10;
    let i, score, streak, best, cur, locked;

    function start() {
      i = 0; score = 0; streak = 0; best = 0;
      el.innerHTML =
        '<div class="chips"><span class="chip" data-r></span><span class="chip" data-s></span><span class="chip" data-k></span></div>' +
        '<div class="bar"><span></span></div><div class="q"></div>' +
        '<div class="opt-grid c' + (cfg.cols || 2) + '"></div><div class="fb" aria-live="polite"></div><div class="btn-row" data-next></div>';
      next();
    }
    function chips() {
      el.querySelector('[data-r]').innerHTML = t('প্রশ্ন', 'Question') + ' ' + n(Math.min(i + 1, total)) + '/' + n(total);
      el.querySelector('[data-s]').innerHTML = '✅ ' + n(score);
      el.querySelector('[data-k]').innerHTML = '🔥 ' + n(streak);
      el.querySelector('.bar span').style.width = (i / total * 100) + '%';
    }
    function next() {
      if (i >= total) return end();
      cur = cfg.make(i);
      locked = false;
      chips();
      el.querySelector('.q').innerHTML = cur.q;
      el.querySelector('.fb').innerHTML = '';
      el.querySelector('.fb').className = 'fb';
      el.querySelector('[data-next]').innerHTML = '';
      const g = el.querySelector('.opt-grid');
      g.innerHTML = cur.options.map((o, k) =>
        '<button class="opt" data-k="' + k + '">' + o.html + (cur.options.length <= 4 ? '<span class="k">' + n(k + 1) + '</span>' : '') + '</button>').join('');
      g.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => choose(+b.dataset.k)));
    }
    function choose(k) {
      if (locked) return;
      locked = true;
      const btns = el.querySelectorAll('.opt');
      btns.forEach(b => { b.disabled = true; });
      const ok = String(cur.options[k].value) === String(cur.answer);
      const fb = el.querySelector('.fb');
      if (ok) {
        score++; streak++; best = Math.max(best, streak);
        btns[k].classList.add('right');
        fb.className = 'fb good';
        fb.innerHTML = praise() + (cur.explain ? '<br><small>' + cur.explain + '</small>' : '');
        i++; chips();
        after(cur.explain ? 1600 : 900, next);
      } else {
        streak = 0;
        btns[k].classList.add('wrong');
        cur.options.forEach((o, j) => { if (String(o.value) === String(cur.answer)) btns[j].classList.add('right'); });
        fb.className = 'fb bad';
        fb.innerHTML = '🙂 ' + t('প্রায় হয়েছে! সঠিক উত্তর সবুজে।', 'Almost! The right answer is in green.') +
          (cur.explain ? '<br><small>' + cur.explain + '</small>' : '');
        i++; chips();
        const nb = el.querySelector('[data-next]');
        nb.innerHTML = '<button class="btn">' + t('পরের প্রশ্ন', 'Next') + ' ➡️</button>';
        nb.querySelector('button').addEventListener('click', next);
        nb.querySelector('button').focus();
      }
    }
    function end() {
      const bestKey = 'best-' + cfg.key;
      const prev = getJSON(bestKey, 0);
      if (score > prev) setJSON(bestKey, score);
      const starsN = score === total ? 3 : score >= total * 0.7 ? 2 : score >= total * 0.4 ? 1 : 0;
      addStars(score);
      if (starsN >= 2) celebrate();
      el.innerHTML = '<div class="result"><div class="stars">' + '⭐'.repeat(starsN) + '☆'.repeat(3 - starsN) + '</div>' +
        '<h3>' + n(score) + ' / ' + n(total) + '</h3>' +
        '<p>' + (starsN === 3 ? t('অসাধারণ! সব ঠিক!', 'Amazing! All correct!') : starsN >= 2 ? t('খুব ভালো!', 'Very good!') : t('আরেকবার চেষ্টা করো, তুমি পারবে!', 'Try again, you can do it!')) + '</p>' +
        '<p>🔥 ' + t('সবচেয়ে লম্বা ধারা', 'Best streak') + ': ' + n(best) + ' · 🏆 ' + t('সেরা স্কোর', 'High score') + ': ' + n(Math.max(prev, score)) + '</p>' +
        '<div class="btn-row" style="justify-content:center"><button class="btn big">🔁 ' + t('আবার খেলো', 'Play again') + '</button></div></div>';
      el.querySelector('button').addEventListener('click', start);
    }
    function onKey(e) {
      if (e.target.matches('input, textarea')) return;
      const k = parseInt(normDigits(e.key), 10);
      if (k >= 1 && k <= 4 && el.querySelector('.opt[data-k="' + (k - 1) + '"]')) choose(k - 1);
    }
    document.addEventListener('keydown', onKey);
    start();
    return { restart: start, destroy: () => document.removeEventListener('keydown', onKey) };
  }

  // ---------- registry ----------
  function register(p) { pages.push(p); }
  function group(g) { if (!groups.find(x => x.id === g.id)) groups.push(g); }
  function ordered() {
    const out = [];
    groups.forEach(g => pages.filter(p => p.group === g.id).forEach(p => out.push(p)));
    return out;
  }
  const groupOf = id => groups.find(g => g.id === id) || groups[0];
  const pageOf = id => pages.find(p => p.id === id);

  // ---------- sidebar ----------
  function buildNav() {
    const nav = document.getElementById('nav');
    nav.innerHTML = groups.filter(g => pages.some(p => p.group === g.id)).map(g =>
      '<div class="nav-group" style="--g:' + g.color + ';--g-soft:' + g.soft + '">' +
      '<div class="nav-title">' + g.icon + ' ' + t(g.bn, g.en) + '</div><ul>' +
      pages.filter(p => p.group === g.id).map(p =>
        '<li><a href="#' + p.id + '" class="nav-link" data-id="' + p.id + '"><span class="ico">' + p.icon + '</span><span>' + t(p.bn, p.en) + '</span></a></li>').join('') +
      '</ul></div>').join('');
  }

  // ---------- router ----------
  function go(id) {
    const list = ordered();
    const page = pageOf(id) || list[0];
    if (cleanup) { try { cleanup(); } catch (e) { /* ignore */ } cleanup = null; }
    timers.forEach(x => { clearTimeout(x); clearInterval(x); });
    timers.clear();

    const g = groupOf(page.group);
    document.body.style.setProperty('--g', g.color);
    document.body.style.setProperty('--g-soft', g.soft);

    const content = document.getElementById('content');
    content.innerHTML = '';
    const sec = document.createElement('section');
    sec.className = 'page';
    sec.id = 'page-' + page.id;
    content.appendChild(sec);
    const res = page.render(sec, Kids);
    cleanup = typeof res === 'function' ? res : (res && res.destroy) || null;

    // prev / next
    const idx = list.indexOf(page);
    const link = (p, cls, lbl) => '<a class="' + cls + '" href="#' + p.id + '"><small>' + lbl + '</small>' + p.icon + ' ' + t(p.bn, p.en) + '</a>';
    content.insertAdjacentHTML('beforeend', '<div class="pager">' +
      (idx > 0 ? link(list[idx - 1], 'prev', '← ' + t('আগের', 'Previous')) : '<span></span>') +
      (idx < list.length - 1 ? link(list[idx + 1], 'next', t('পরের', 'Next') + ' →') : '') + '</div>');

    document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('active', a.dataset.id === page.id));
    document.getElementById('pageTitle').innerHTML = page.icon + ' ' + t(page.bn, page.en);
    document.title = page.bn + ' · ' + page.en + ' — খেলি আর শিখি';
    document.body.classList.remove('nav-open');
    window.scrollTo(0, 0);
    store('last', page.id);
  }

  // ---------- language ----------
  function setLang(lang) {
    document.body.dataset.lang = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'bn';
    document.querySelectorAll('.lang-switch button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
    store('lang', lang);
  }
  const lang = () => document.body.dataset.lang;

  function boot() {
    buildNav();
    paintStars();
    document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
    setLang(store('lang') || 'both');
    document.getElementById('menuBtn').addEventListener('click', () => document.body.classList.toggle('nav-open'));
    document.addEventListener('click', e => {
      if (document.body.classList.contains('nav-open') && !e.target.closest('#sidebar, #menuBtn')) document.body.classList.remove('nav-open');
    });
    window.addEventListener('hashchange', () => go(location.hash.slice(1)));
    go(location.hash.slice(1) || store('last') || 'home');
  }

  const Kids = window.Kids = {
    register, group, pages: ordered, groups: () => groups.slice(), go,
    store, getJSON, setJSON,
    t, n, toBn, normDigits, esc,
    rand, pick, shuffle, sample, numOptions,
    after, every, stop,
    addStars, toast, celebrate, praise,
    head, seg, bindSeg, roundGame, lang
  };

  document.addEventListener('DOMContentLoaded', boot);
})();
