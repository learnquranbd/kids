/* Brain games — memory match, odd one out, what comes next, colour memory (Simon), brainstorm. */
(function (K) {
  const { t, n } = K;

  // ---------------- Memory match ----------------
  const MEM_POOL = ['🐶', '🐱', '🦁', '🐸', '🐵', '🐼', '🐰', '🦊', '🐯', '🐮', '🍎', '🍌', '🍇', '🍓', '🚗', '🚀', '⚽', '🌈', '🌙', '🎈'];

  K.register({
    id: 'memory', group: 'brain', icon: '🃏', bn: 'জোড়া মেলাও', en: 'Memory match',
    descBn: 'কার্ড উল্টে একই ছবির জোড়া খোঁজো', descEn: 'Flip cards and find the matching pairs',
    render(el) {
      el.innerHTML = K.head('🃏', 'জোড়া মেলাও', 'Memory match',
        'দুটো করে কার্ড উল্টাও। একই ছবি হলে জোড়া মিলে যাবে। কম চালে শেষ করতে পারো?',
        'Flip two cards at a time. Same picture = a pair! Can you finish in few moves?') +
        '<div class="card"><div class="setting"><label>' + t('লেভেল', 'Level') + '</label>' +
        K.seg('pairs', [{ v: 6, html: '🙂 ' + t('সহজ', 'Easy') }, { v: 8, html: '😃 ' + t('মাঝারি', 'Medium') }, { v: 10, html: '🤩 ' + t('কঠিন', 'Hard') }], 6) +
        '</div><div class="chips"><span class="chip" data-m></span><span class="chip" data-p></span><span class="chip" data-t></span><span class="chip" data-b></span></div>' +
        '<div class="mem-grid"></div><div class="fb"></div></div>';

      const st = K.bindSeg(el, { pairs: 6 }, deal);
      const grid = el.querySelector('.mem-grid');
      let open, found, moves, secs, clock, lock;

      function chips() {
        el.querySelector('[data-m]').innerHTML = '👆 ' + t('চাল', 'Moves') + ': ' + n(moves);
        el.querySelector('[data-p]').innerHTML = '✅ ' + n(found) + '/' + n(+st.pairs);
        el.querySelector('[data-t]').innerHTML = '⏱️ ' + n(secs) + t('সে', 's');
        const best = K.getJSON('best-memory-' + st.pairs, 0);
        el.querySelector('[data-b]').innerHTML = '🏆 ' + t('সেরা', 'Best') + ': ' + (best ? n(best) + ' ' + t('চাল', 'moves') : '—');
      }
      function deal() {
        const p = +st.pairs;
        const cards = K.shuffle(K.sample(MEM_POOL, p).flatMap(e => [e, e]));
        open = []; found = 0; moves = 0; secs = 0; lock = false;
        if (clock) K.stop(clock); clock = null;
        grid.style.setProperty('--cols', p === 6 ? 4 : 5);
        grid.innerHTML = cards.map((e, i) =>
          '<button class="mem-card" data-e="' + e + '" data-i="' + i + '" aria-label="card"><div class="in"><div class="f">❓</div><div class="b">' + e + '</div></div></button>').join('');
        el.querySelector('.fb').innerHTML = '';
        chips();
      }
      grid.addEventListener('click', e => {
        const c = e.target.closest('.mem-card');
        if (!c || lock || c.classList.contains('open') || c.classList.contains('done')) return;
        if (!clock) clock = K.every(1000, () => { secs++; chips(); });
        c.classList.add('open');
        open.push(c);
        if (open.length < 2) return;
        moves++;
        const [a, b] = open;
        if (a.dataset.e === b.dataset.e) {
          a.classList.add('done'); b.classList.add('done');
          open = []; found++;
          if (found === +st.pairs) win();
        } else {
          lock = true;
          K.after(800, () => { a.classList.remove('open'); b.classList.remove('open'); open = []; lock = false; });
        }
        chips();
      });
      function win() {
        K.stop(clock);
        const p = +st.pairs;
        const stars = moves <= p * 1.5 ? 3 : moves <= p * 2.2 ? 2 : 1;
        const key = 'best-memory-' + p;
        const best = K.getJSON(key, 0);
        if (!best || moves < best) K.setJSON(key, moves);
        chips();
        K.addStars(stars);
        K.celebrate();
        el.querySelector('.fb').innerHTML = '<div class="result"><div class="stars">' + '⭐'.repeat(stars) + '☆'.repeat(3 - stars) + '</div>' +
          '<p>' + t('সব জোড়া মিলেছে!', 'All pairs found!') + ' ' + n(moves) + ' ' + t('চালে', 'moves') + ', ' + n(secs) + ' ' + t('সেকেন্ডে', 'seconds') + '</p>' +
          '<button class="btn big">🔁 ' + t('আবার খেলো', 'Play again') + '</button></div>';
        el.querySelector('.fb button').addEventListener('click', deal);
      }
      deal();
    }
  });

  // ---------------- Odd one out ----------------
  const CATS = [
    { bn: 'ফল', en: 'fruits', items: ['🍎', '🍌', '🍇', '🍊', '🍉', '🍍', '🥭', '🍓', '🍐', '🍒'] },
    { bn: 'প্রাণী', en: 'animals', items: ['🐶', '🐱', '🐮', '🐯', '🦁', '🐘', '🐒', '🐰', '🐐', '🐴'] },
    { bn: 'যানবাহন', en: 'vehicles', items: ['🚗', '🚌', '🚲', '✈️', '🚂', '🚢', '🛺', '🚜', '🚑', '🚕'] },
    { bn: 'পাখি', en: 'birds', items: ['🐦', '🦆', '🦉', '🦜', '🐔', '🦚', '🕊️', '🦅'] },
    { bn: 'সবজি', en: 'vegetables', items: ['🥕', '🍆', '🥔', '🌽', '🥦', '🧅', '🥒', '🌶️', '🍅'] },
    { bn: 'খেলার জিনিস', en: 'sports things', items: ['⚽', '🏀', '🏏', '🏸', '🎾', '🏐', '🥊', '🏓'] },
    { bn: 'আকাশের জিনিস', en: 'things in the sky', items: ['☀️', '🌙', '⭐', '☁️', '🌈', '⚡'] },
    { bn: 'পোশাক', en: 'clothes', items: ['👕', '👖', '👗', '🧢', '🧦', '👟', '🧣', '🧤'] }
  ];

  K.register({
    id: 'odd-one', group: 'brain', icon: '🔍', bn: 'কোনটা আলাদা?', en: 'Odd one out',
    descBn: '৪টার মধ্যে কোনটা দলের বাইরে?', descEn: 'Which of the 4 does not belong?',
    render(el) {
      el.innerHTML = K.head('🔍', 'কোনটা আলাদা?', 'Odd one out',
        'চারটা ছবির তিনটা একই দলের। যেটা আলাদা সেটায় চাপ দাও।', 'Three pictures belong together. Tap the one that is different.') +
        '<div class="card" data-game></div>';
      return K.roundGame(el.querySelector('[data-game]'), {
        key: 'odd-one', rounds: 10, cols: 4,
        make() {
          const [A, B] = K.sample(CATS, 2);
          const same = K.sample(A.items, 3);
          const odd = K.pick(B.items);
          return {
            q: '<span class="small">' + t('কোনটা আলাদা?', 'Which one is different?') + '</span>',
            options: K.shuffle([...same, odd]).map(e => ({ html: '<span style="font-size:2.4rem">' + e + '</span>', value: e })),
            answer: odd,
            explain: same.join('') + ' = ' + t(A.bn, A.en) + ', ' + odd + ' = ' + t(B.bn, B.en)
          };
        }
      });
    }
  });

  // ---------------- What comes next (patterns) ----------------
  const SHAPES = ['🔴', '🔵', '🟢', '🟡', '🟣', '🟠', '⭐', '❤️', '🔺', '🟦'];
  function patternRound(level) {
    const kinds = level < 3 ? ['ab', 'abc', 'aab', 'add'] : ['ab', 'abc', 'aab', 'abb', 'add', 'sub', 'double'];
    const kind = K.pick(kinds);
    if (['ab', 'abc', 'aab', 'abb'].includes(kind)) {
      const unit = { ab: [0, 1], abc: [0, 1, 2], aab: [0, 0, 1], abb: [0, 1, 1] }[kind];
      const sym = K.sample(SHAPES, 4);
      const len = unit.length * 2 + 1 + K.rand(0, unit.length - 1);
      const seq = Array.from({ length: len }, (_, i) => sym[unit[i % unit.length]]);
      const ans = sym[unit[len % unit.length]];
      const opts = K.shuffle([...new Set([ans, ...sym])].slice(0, 4));
      return { q: seq.join(' ') + ' ❓', options: opts.map(s => ({ html: '<span style="font-size:2.2rem">' + s + '</span>', value: s })), answer: ans };
    }
    let seq, ans, step;
    if (kind === 'double') {
      const s = K.rand(1, 3);
      seq = [s, s * 2, s * 4, s * 8]; ans = s * 16;
      return { q: seq.map(n).join(', ') + ', ❓', options: K.numOptions(ans, 6), answer: ans, explain: t('প্রতিবার দ্বিগুণ', 'Doubles each time') + ' (×' + n(2) + ')' };
    }
    step = K.pick([1, 2, 3, 5, 10]);
    if (kind === 'add') {
      const s = K.rand(0, 10);
      seq = [0, 1, 2, 3].map(i => s + i * step); ans = s + 4 * step;
    } else {
      const s = K.rand(4 * step + 1, 4 * step + 20);
      seq = [0, 1, 2, 3].map(i => s - i * step); ans = s - 4 * step;
    }
    return {
      q: seq.map(n).join(', ') + ', ❓', options: K.numOptions(ans, Math.max(3, step)), answer: ans,
      explain: (kind === 'add' ? t('প্রতিবার যোগ', 'Add each time') + ' +' : t('প্রতিবার বিয়োগ', 'Subtract each time') + ' −') + n(step)
    };
  }

  K.register({
    id: 'pattern', group: 'brain', icon: '🔢', bn: 'এরপর কী আসবে?', en: 'What comes next?',
    descBn: 'প্যাটার্ন খুঁজে পরেরটা বলো', descEn: 'Find the pattern, pick what comes next',
    render(el) {
      el.innerHTML = K.head('🔢', 'এরপর কী আসবে?', 'What comes next?',
        'ছবি বা সংখ্যার সারিতে একটা নিয়ম লুকিয়ে আছে। নিয়মটা খুঁজে ❓ এর জায়গায় কী বসবে বলো।',
        'A rule hides in each row of pictures or numbers. Find it and choose what replaces ❓.') +
        '<div class="card" data-game></div>';
      return K.roundGame(el.querySelector('[data-game]'), {
        key: 'pattern', rounds: 10, cols: 4,
        make(i) { const r = patternRound(i); r.q = '<div class="emo">' + r.q + '</div>'; return r; }
      });
    }
  });

  // ---------------- Colour memory (Simon) ----------------
  const PADS = [
    { c: '#ef4444', e: '🍎', f: 330 }, { c: '#3b82f6', e: '💧', f: 392 },
    { c: '#22c55e', e: '🍀', f: 440 }, { c: '#eab308', e: '⭐', f: 523 }
  ];
  let audio;
  function beep(f) {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = f; o.type = 'sine';
      g.gain.setValueAtTime(0.15, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.35);
      o.connect(g); g.connect(audio.destination); o.start(); o.stop(audio.currentTime + 0.35);
    } catch (e) { /* no sound, that's fine */ }
  }

  K.register({
    id: 'simon', group: 'brain', icon: '🚦', bn: 'রঙের সারি মনে রাখো', en: 'Colour memory',
    descBn: 'জ্বলে ওঠা রঙগুলো একই ক্রমে চাপো', descEn: 'Repeat the colours in the same order',
    render(el) {
      el.innerHTML = K.head('🚦', 'রঙের সারি মনে রাখো', 'Colour memory',
        'রঙগুলো একটার পর একটা জ্বলবে। দেখে মনে রাখো, তারপর একই ক্রমে চাপো। প্রতি ধাপে একটা করে রঙ বাড়বে!',
        'Colours light up one by one. Watch, remember, then tap them in the same order. One more colour each level!') +
        '<div class="card"><div class="chips"><span class="chip" data-l></span><span class="chip" data-b></span></div>' +
        '<div class="simon">' + PADS.map((p, i) => '<button class="pad" data-i="' + i + '" style="background:' + p.c + ';color:' + p.c + '" disabled><span style="filter:none">' + p.e + '</span></button>').join('') + '</div>' +
        '<div class="fb"></div><div class="btn-row" style="justify-content:center"><button class="btn big" data-start>▶️ ' + t('শুরু করো', 'Start') + '</button></div></div>';

      const pads = [...el.querySelectorAll('.pad')];
      const fb = el.querySelector('.fb');
      const startBtn = el.querySelector('[data-start]');
      let seq = [], pos = 0, accepting = false;

      function chips() {
        el.querySelector('[data-l]').innerHTML = '🎯 ' + t('লেভেল', 'Level') + ': ' + n(seq.length);
        el.querySelector('[data-b]').innerHTML = '🏆 ' + t('সেরা', 'Best') + ': ' + n(K.getJSON('best-simon', 0));
      }
      function flash(i, ms) {
        pads[i].classList.add('lit'); beep(PADS[i].f);
        K.after(ms, () => pads[i].classList.remove('lit'));
      }
      function play() {
        accepting = false;
        pads.forEach(p => { p.disabled = true; });
        fb.className = 'fb'; fb.innerHTML = '👀 ' + t('মনোযোগ দিয়ে দেখো…', 'Watch carefully…');
        const speed = Math.max(300, 650 - seq.length * 25);
        seq.forEach((v, k) => K.after(600 + k * (speed + 200), () => flash(v, speed)));
        K.after(600 + seq.length * (speed + 200), () => {
          accepting = true; pos = 0;
          pads.forEach(p => { p.disabled = false; });
          fb.innerHTML = '👆 ' + t('এবার তোমার পালা!', 'Your turn!');
        });
      }
      function nextLevel() { seq.push(K.rand(0, 3)); chips(); play(); }
      startBtn.addEventListener('click', () => { seq = []; startBtn.style.display = 'none'; nextLevel(); });
      pads.forEach(p => p.addEventListener('click', () => {
        if (!accepting) return;
        const i = +p.dataset.i;
        flash(i, 250);
        if (i !== seq[pos]) return over();
        pos++;
        if (pos === seq.length) {
          accepting = false;
          fb.className = 'fb good'; fb.innerHTML = K.praise();
          if (seq.length % 5 === 0) K.addStars(1);
          K.after(900, nextLevel);
        }
      }));
      function over() {
        accepting = false;
        pads.forEach(p => { p.disabled = true; });
        const reached = seq.length - 1;
        if (reached > K.getJSON('best-simon', 0)) { K.setJSON('best-simon', reached); if (reached >= 5) K.celebrate(); }
        chips();
        fb.className = 'fb bad';
        fb.innerHTML = '🙈 ' + t('ওহো! তুমি ' + K.toBn(reached) + 'টা ধাপ পার করেছ।', 'Oops! You cleared ' + reached + ' levels.');
        startBtn.style.display = '';
        startBtn.innerHTML = '🔁 ' + t('আবার খেলো', 'Play again');
      }
      chips();
    }
  });

  // ---------------- Brainstorm ----------------
  const PROMPTS = [
    ['🥄', 'একটা চামচ দিয়ে কী কী করা যায়?', 'What can you do with a spoon?'],
    ['🔴', 'লাল রঙের যত জিনিস মনে পড়ে বলো', 'Name as many red things as you can'],
    ['🪽', 'যা যা উড়তে পারে', 'Things that can fly'],
    ['💧', 'পানি আমরা কী কী কাজে লাগাই?', 'All the ways we use water'],
    ['🏫', 'স্কুলের ব্যাগে কী কী থাকে?', 'Things inside a school bag'],
    ['⚪', 'যা যা গোল', 'Things that are round'],
    ['🍳', 'রান্নাঘরে কী কী পাওয়া যায়?', 'Things you find in a kitchen'],
    ['🐾', 'চার পায়ের প্রাণী', 'Animals with four legs'],
    ['📦', 'একটা খালি বাক্স দিয়ে কী কী বানানো যায়?', 'What can you make from an empty box?'],
    ['😊', 'কাউকে খুশি করার উপায়', 'Ways to make someone happy'],
    ['🌧️', 'বৃষ্টির দিনে ঘরে বসে কী খেলা যায়?', 'Games to play indoors on a rainy day'],
    ['🔊', 'যা যা শব্দ করে', 'Things that make a sound'],
    ['🌳', 'গাছ আমাদের কী কী দেয়?', 'What do trees give us?'],
    ['🧊', 'যা যা ঠান্ডা', 'Things that are cold'],
    ['🦸', 'তুমি সুপারহিরো হলে কী কী ভালো কাজ করতে?', 'Good deeds you would do as a superhero'],
    ['🔤', '"ম" দিয়ে শুরু শব্দ', 'Words that start with "M"']
  ];
  const STORY = ['🐘', '🚀', '🍌', '🏰', '🐉', '🌂', '🎁', '🐢', '🌋', '🧸', '🚲', '🦁', '🍦', '🗝️', '🌙', '🐟', '🎩', '📚', '🌻', '⚽'];

  K.register({
    id: 'brainstorm', group: 'brain', icon: '🌪️', bn: 'ভাবনার ঝড়', en: 'Brainstorm',
    descBn: 'সময়ের মধ্যে যত বেশি আইডিয়া', descEn: 'As many ideas as you can, against the clock',
    render(el) {
      el.innerHTML = K.head('🌪️', 'ভাবনার ঝড়', 'Brainstorm',
        'এখানে কোনো উত্তর ভুল না! সময় শেষ হওয়ার আগে যত বেশি আইডিয়া লিখতে পারো লেখো (বা মুখে বলো, বড়রা লিখে দেবে)।',
        'There are no wrong answers here! Type as many ideas as you can before time runs out (or say them aloud and a grown-up types).') +
        '<div class="card"><div class="setting"><label>' + t('সময়', 'Time') + '</label>' +
        K.seg('secs', [{ v: 60, html: n(1) + ' ' + t('মিনিট', 'min') }, { v: 120, html: n(2) + ' ' + t('মিনিট', 'min') }], 60) + '</div>' +
        '<div class="prompt-card"><div class="emo" data-pe></div><div class="p" data-pt></div></div>' +
        '<div class="timer" data-time></div>' +
        '<form class="idea-form"><input maxlength="60" disabled placeholder="✍️ …"><button class="btn" disabled>➕</button></form>' +
        '<ul class="ideas"></ul><div class="fb"></div>' +
        '<div class="btn-row"><button class="btn big" data-go>▶️ ' + t('শুরু', 'Start') + '</button><button class="btn ghost" data-new>🔀 ' + t('অন্য প্রশ্ন', 'New prompt') + '</button></div></div>' +

        '<h3>📖 ' + t('গল্প বানাও', 'Make up a story') + '</h3>' +
        '<div class="card"><p>' + t('নিচের ৩টা জিনিস দিয়ে একটা ছোট্ট গল্প বানিয়ে কাউকে শোনাও। যত মজার, তত ভালো!',
          'Make a short story using these 3 things and tell it to someone. The sillier, the better!') + '</p>' +
        '<div class="prompt-card"><div class="emo" data-story style="letter-spacing:14px"></div></div>' +
        '<div class="btn-row"><button class="btn" data-told>✅ ' + t('গল্প বলেছি!', 'I told my story!') + '</button><button class="btn ghost" data-shuffle>🎲 ' + t('নতুন ৩টা', 'New 3') + '</button></div></div>';

      const st = K.bindSeg(el, { secs: 60 }, () => { if (!running) paintTime(+st.secs); });
      const input = el.querySelector('.idea-form input');
      const addBtn = el.querySelector('.idea-form button');
      const list = el.querySelector('.ideas');
      const fb = el.querySelector('.fb');
      const goBtn = el.querySelector('[data-go]');
      let left, clock, running = false, count = 0;

      function newPrompt() {
        const p = K.pick(PROMPTS);
        el.querySelector('[data-pe]').textContent = p[0];
        el.querySelector('[data-pt]').innerHTML = t(p[1], p[2]);
      }
      function paintTime(s) {
        const tm = el.querySelector('[data-time]');
        tm.innerHTML = '⏱️ ' + n(Math.floor(s / 60)) + ':' + n(String(s % 60).padStart(2, '0'));
        tm.classList.toggle('low', running && s <= 10);
      }
      function begin() {
        running = true; count = 0; left = +st.secs;
        list.innerHTML = ''; fb.innerHTML = '';
        input.disabled = addBtn.disabled = false; input.value = ''; input.focus();
        goBtn.disabled = true;
        paintTime(left);
        clock = K.every(1000, () => { left--; paintTime(left); if (left <= 0) finish(); });
      }
      function finish() {
        K.stop(clock); running = false;
        input.disabled = addBtn.disabled = true; goBtn.disabled = false;
        goBtn.innerHTML = '🔁 ' + t('আবার', 'Again');
        const stars = Math.min(5, Math.ceil(count / 2));
        K.addStars(stars);
        if (count >= 6) K.celebrate();
        fb.className = 'fb good';
        fb.innerHTML = '🎉 ' + t('তুমি ' + K.toBn(count) + 'টা আইডিয়া দিয়েছ!', 'You came up with ' + count + ' ideas!') +
          (count >= 8 ? ' ' + t('তুমি আইডিয়া-মেশিন! 🤖', "You're an idea machine! 🤖") : '');
      }
      el.querySelector('.idea-form').addEventListener('submit', e => {
        e.preventDefault();
        const v = input.value.trim();
        if (!running || !v) return;
        count++;
        list.insertAdjacentHTML('beforeend', '<li>' + K.esc(v) + '</li>');
        input.value = ''; input.focus();
      });
      goBtn.addEventListener('click', begin);
      el.querySelector('[data-new]').addEventListener('click', () => { if (!running) newPrompt(); });

      function newStory() { el.querySelector('[data-story]').textContent = K.sample(STORY, 3).join(''); }
      el.querySelector('[data-shuffle]').addEventListener('click', newStory);
      el.querySelector('[data-told]').addEventListener('click', () => { K.addStars(1); newStory(); });

      newPrompt(); newStory(); paintTime(+st.secs);
    }
  });
})(window.Kids);
