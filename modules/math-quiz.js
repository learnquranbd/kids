/* অংকের কুইজ · Math quiz — 10-question quiz (pick operation + level) and a 60-second speed round with a number pad. */
(function (K) {
  const { t, n } = K;

  const OPS = [
    { v: '+', html: '➕ ' + t('যোগ', 'Add') }, { v: '-', html: '➖ ' + t('বিয়োগ', 'Subtract') },
    { v: 'x', html: '✖️ ' + t('গুণ', 'Multiply') }, { v: '/', html: '➗ ' + t('ভাগ', 'Divide') },
    { v: 'mix', html: '🔀 ' + t('মিশ্র', 'Mix') }
  ];
  const LEVELS = [
    { v: 1, html: '🙂 ' + t('সহজ', 'Easy') }, { v: 2, html: '😃 ' + t('মাঝারি', 'Medium') }, { v: 3, html: '🤩 ' + t('কঠিন', 'Hard') }
  ];
  const SIGN = { '+': '+', '-': '−', 'x': '×', '/': '÷' };

  // One sum for the given operation and level (1–3). No negatives, division always exact.
  function makeSum(op, level) {
    if (op === 'mix') op = K.pick(['+', '-', 'x', '/']);
    const addMax = [10, 20, 100][level - 1];
    const tblMax = [5, 10, 12][level - 1];
    let a, b, ans;
    if (op === '+') { a = K.rand(0, addMax); b = K.rand(0, addMax - a); ans = a + b; }
    else if (op === '-') { a = K.rand(1, addMax); b = K.rand(0, a); ans = a - b; }
    else if (op === 'x') { a = K.rand(1, tblMax); b = K.rand(1, tblMax); ans = a * b; }
    else { b = K.rand(1, tblMax); ans = K.rand(1, tblMax); a = b * ans; }
    return { a, b, op, ans, text: n(a) + ' ' + SIGN[op] + ' ' + n(b) };
  }

  // ---------------- Quiz ----------------
  K.register({
    id: 'quiz', group: 'quiz', icon: '📝', bn: 'অংকের কুইজ', en: 'Math quiz',
    descBn: '১০টা প্রশ্ন — যোগ, বিয়োগ, গুণ, ভাগ', descEn: '10 questions — add, subtract, multiply, divide',
    render(el) {
      el.innerHTML = K.head('📝', 'অংকের কুইজ', 'Math quiz',
        'অংক আর লেভেল বেছে নাও। ১০টা প্রশ্ন, প্রতিটা ঠিক উত্তরে ১টা তারা। কিবোর্ডে ১–৪ চেপেও উত্তর দিতে পারো।',
        'Pick a sum type and level. 10 questions, one star for each right answer. You can also press 1–4 on the keyboard.') +
        '<div class="card"><div class="setting"><label>' + t('অংক', 'Sum') + '</label>' + K.seg('op', OPS, '+') + '</div>' +
        '<div class="setting"><label>' + t('লেভেল', 'Level') + '</label>' + K.seg('level', LEVELS, 1) + '</div>' +
        '<p class="block-en" style="color:var(--muted);font-size:.9rem;margin:0">' +
        t('সহজ: ১০ পর্যন্ত যোগ-বিয়োগ, ৫-এর নামতা · মাঝারি: ২০ ও ১০-এর নামতা · কঠিন: ১০০ ও ১২-এর নামতা',
          'Easy: +/− up to 10, tables to 5 · Medium: up to 20, tables to 10 · Hard: up to 100, tables to 12') + '</p></div>' +
        '<div class="card" data-game></div>';
      const st = { op: '+', level: 1 };
      let game;
      const run = () => {
        if (game) game.destroy();
        game = K.roundGame(el.querySelector('[data-game]'), {
          key: 'quiz-' + st.op + st.level, rounds: 10, cols: 4,
          make() {
            const s = makeSum(st.op, +st.level);
            return { q: '<div style="font-size:2.6rem">' + s.text + ' = ❓</div>', options: K.numOptions(s.ans, s.op === 'x' || s.op === '/' ? 5 : 3), answer: s.ans };
          }
        });
      };
      K.bindSeg(el, st, run);
      run();
      return () => game && game.destroy();
    }
  });

  // ---------------- 60-second speed round ----------------
  K.register({
    id: 'speed', group: 'quiz', icon: '⚡', bn: '৬০ সেকেন্ডের দৌড়', en: '60-second speed math',
    descBn: 'এক মিনিটে কয়টা পারো?', descEn: 'How many can you do in one minute?',
    render(el) {
      el.innerHTML = K.head('⚡', '৬০ সেকেন্ডের দৌড়', '60-second speed math',
        'এক মিনিটে যতগুলো পারো উত্তর লেখো। নিচের বোতাম বা কিবোর্ড দুটোই চলবে (বাংলা অঙ্কও চলবে)।',
        'Answer as many as you can in one minute. Use the buttons or your keyboard (Bangla digits work too).') +
        '<div class="card"><div class="setting"><label>' + t('অংক', 'Sum') + '</label>' + K.seg('op', OPS, 'mix') + '</div>' +
        '<div class="setting"><label>' + t('লেভেল', 'Level') + '</label>' + K.seg('level', LEVELS, 1) + '</div></div>' +
        '<div class="card"><div class="chips" style="justify-content:center"><span class="chip" data-s></span><span class="chip" data-b></span></div>' +
        '<div class="timer" data-time></div><div class="q" data-q></div>' +
        '<div class="numpad-out" data-out></div>' +
        '<div class="numpad">' + [7, 8, 9, 4, 5, 6, 1, 2, 3].map(d => '<button data-d="' + d + '">' + n(d) + '</button>').join('') +
        '<button class="del" data-del>⌫</button><button data-d="0">' + n(0) + '</button><button class="ok" data-ok>✓</button></div>' +
        '<div class="fb"></div><div class="btn-row" style="justify-content:center"><button class="btn big" data-go>▶️ ' + t('শুরু', 'Start') + '</button></div></div>';

      const st = K.bindSeg(el, { op: 'mix', level: 1 }, () => { if (!running) idle(); });
      const out = el.querySelector('[data-out]');
      const qEl = el.querySelector('[data-q]');
      const fb = el.querySelector('.fb');
      const goBtn = el.querySelector('[data-go]');
      let running = false, cur, typed = '', score = 0, tries = 0, left = 60, clock;

      const bestKey = () => 'best-speed-' + st.op + st.level;
      function chips() {
        el.querySelector('[data-s]').innerHTML = '✅ ' + n(score) + (tries ? ' / ' + n(tries) : '');
        el.querySelector('[data-b]').innerHTML = '🏆 ' + t('সেরা', 'Best') + ': ' + n(K.getJSON(bestKey(), 0));
      }
      function paintTime() {
        const tm = el.querySelector('[data-time]');
        tm.innerHTML = '⏱️ ' + n(left);
        tm.classList.toggle('low', running && left <= 10);
      }
      function paintOut() { out.innerHTML = typed ? n(typed) : '&nbsp;'; }
      function idle() { left = 60; paintTime(); chips(); qEl.innerHTML = '🏁'; typed = ''; paintOut(); }
      function ask() { cur = makeSum(st.op, +st.level); typed = ''; paintOut(); qEl.innerHTML = '<div style="font-size:2.4rem">' + cur.text + ' = ?</div>'; }
      function start() {
        running = true; score = 0; tries = 0; left = 60;
        fb.innerHTML = ''; goBtn.style.display = 'none';
        chips(); paintTime(); ask();
        clock = K.every(1000, () => { left--; paintTime(); if (left <= 0) finish(); });
      }
      function finish() {
        K.stop(clock); running = false;
        const prev = K.getJSON(bestKey(), 0);
        if (score > prev) K.setJSON(bestKey(), score);
        K.addStars(Math.ceil(score / 2));
        if (score > prev && score >= 5) K.celebrate();
        chips();
        qEl.innerHTML = '🏁';
        fb.className = 'fb good';
        fb.innerHTML = '🎉 ' + t('সময় শেষ! তুমি ' + K.toBn(score) + 'টা ঠিক করেছ।', "Time's up! You got " + score + ' right.') +
          (score > prev ? ' 🏆 ' + t('নতুন রেকর্ড!', 'New record!') : '');
        goBtn.style.display = ''; goBtn.innerHTML = '🔁 ' + t('আবার', 'Again');
      }
      function press(k) {
        if (!running) return;
        if (k === 'del') typed = typed.slice(0, -1);
        else if (k === 'ok') return submit();
        else if (typed.length < 4) typed += k;
        paintOut();
      }
      function submit() {
        if (!typed) return;
        tries++;
        const ok = +typed === cur.ans;
        if (ok) score++;
        out.classList.add(ok ? 'right' : 'wrong');
        if (!ok) out.innerHTML = n(cur.ans);
        chips();
        running = false;
        K.after(ok ? 250 : 700, () => { out.classList.remove('right', 'wrong'); if (left > 0) { running = true; ask(); } });
      }
      el.querySelector('.numpad').addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        press(b.dataset.d != null ? b.dataset.d : b.hasAttribute('data-del') ? 'del' : 'ok');
      });
      function onKey(e) {
        if (!running) return;
        const k = K.normDigits(e.key);
        if (/^[0-9]$/.test(k)) press(k);
        else if (e.key === 'Backspace') { e.preventDefault(); press('del'); }
        else if (e.key === 'Enter') { e.preventDefault(); press('ok'); }
      }
      document.addEventListener('keydown', onKey);
      goBtn.addEventListener('click', start);
      idle();
      return () => document.removeEventListener('keydown', onKey);
    }
  });
})(window.Kids);
