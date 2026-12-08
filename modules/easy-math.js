/* সহজ অংক · Easy math — counting, picture add/subtract, bigger/smaller, times tables. */
(function (K) {
  const { t, n } = K;
  const BN_WORDS = ['শূন্য', 'এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়', 'দশ', 'এগারো', 'বারো', 'তেরো', 'চৌদ্দ', 'পনেরো', 'ষোলো', 'সতেরো', 'আঠারো', 'উনিশ', 'বিশ'];
  const EN_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const THINGS = ['🍎', '🍌', '⭐', '🎈', '🐟', '🐤', '🌸', '🍬', '⚽', '🚗', '🐞', '🍓', '🧁', '🦋'];

  // Settings bar + round game that restarts whenever a setting changes.
  function withSettings(el, segsHtml, state, startGame) {
    el.insertAdjacentHTML('beforeend', '<div class="card"><div class="setting">' + segsHtml + '</div><div data-game></div></div>');
    let game;
    const run = () => { if (game) game.destroy(); game = startGame(el.querySelector('[data-game]')); };
    K.bindSeg(el, state, run);
    run();
    return () => game && game.destroy();
  }

  // ---------------- Counting ----------------
  K.register({
    id: 'count', group: 'math', icon: '🍎', bn: 'গুনে দেখি', en: "Let's count",
    descBn: 'ছবি গুনে সংখ্যা বলো', descEn: 'Count the pictures',
    render(el) {
      el.innerHTML = K.head('🍎', 'গুনে দেখি', "Let's count",
        'আঙুল দিয়ে একটা একটা করে ছুঁয়ে গোনো। কয়টা আছে?', 'Touch each one with your finger as you count. How many are there?');
      const st = { max: 10 };
      return withSettings(el, '<label>' + t('কত পর্যন্ত', 'Up to') + '</label>' +
        K.seg('max', [{ v: 5, html: n(5) }, { v: 10, html: n(10) }, { v: 20, html: n(20) }], 10), st, box =>
        K.roundGame(box, {
          key: 'count-' + st.max, rounds: 10, cols: 4,
          make() {
            const c = K.rand(1, +st.max), e = K.pick(THINGS);
            return {
              q: '<span class="small">' + t('কয়টা ' + e + ' আছে?', 'How many ' + e + '?') + '</span><div class="emo">' + e.repeat(c) + '</div>',
              options: K.numOptions(c, 2, 1), answer: c,
              explain: n(c) + ' = ' + t(BN_WORDS[c], EN_WORDS[c])
            };
          }
        }));
    }
  });

  // ---------------- Picture add / subtract ----------------
  K.register({
    id: 'picture-math', group: 'math', icon: '🧮', bn: 'ছবিতে যোগ-বিয়োগ', en: 'Picture add & take away',
    descBn: 'ছবি দেখে যোগ ও বিয়োগ', descEn: 'Add and subtract with pictures',
    render(el) {
      el.innerHTML = K.head('🧮', 'ছবিতে যোগ-বিয়োগ', 'Picture add & take away',
        'যোগ মানে একসাথে করা, বিয়োগ মানে সরিয়ে নেওয়া (✕ দেওয়াগুলো চলে গেছে)। বাকি কয়টা?',
        'Add means put together; take away means remove (the crossed ones are gone). How many now?');
      const st = { op: 'mix', max: 10 };
      return withSettings(el,
        '<label>' + t('অংক', 'Sum') + '</label>' + K.seg('op', [{ v: 'add', html: '➕ ' + t('যোগ', 'Add') }, { v: 'sub', html: '➖ ' + t('বিয়োগ', 'Take away') }, { v: 'mix', html: '🔀 ' + t('মিশ্র', 'Mix') }], 'mix') +
        '</div><div class="setting"><label>' + t('কত পর্যন্ত', 'Up to') + '</label>' + K.seg('max', [{ v: 5, html: n(5) }, { v: 10, html: n(10) }], 10),
        st, box => K.roundGame(box, {
          key: 'picmath-' + st.op + st.max, rounds: 10, cols: 4,
          make() {
            const e = K.pick(THINGS);
            const op = st.op === 'mix' ? K.pick(['add', 'sub']) : st.op;
            const max = +st.max;
            let a, b, ans, pics;
            if (op === 'add') {
              a = K.rand(1, max - 1); b = K.rand(1, max - a); ans = a + b;
              pics = '<span class="grp">' + e.repeat(a) + '</span><span class="op">+</span><span class="grp">' + e.repeat(b) + '</span>';
            } else {
              a = K.rand(2, max); b = K.rand(1, a - 1); ans = a - b;
              pics = '<span class="grp">' + e.repeat(a - b) + ('<span class="gone">' + e + '</span>').repeat(b) + '</span>';
            }
            return {
              q: '<div class="pics">' + pics + '</div><div style="margin-top:8px">' + n(a) + (op === 'add' ? ' + ' : ' − ') + n(b) + ' = ❓</div>',
              options: K.numOptions(ans, 2), answer: ans
            };
          }
        }));
    }
  });

  // ---------------- Bigger / smaller ----------------
  K.register({
    id: 'compare', group: 'math', icon: '🐊', bn: 'বড় না ছোট?', en: 'Bigger or smaller?',
    descBn: '>, <, = চিনি', descEn: 'Learn >, < and =',
    render(el) {
      el.innerHTML = K.head('🐊', 'বড় না ছোট?', 'Bigger or smaller?',
        'কুমিরের মুখ সবসময় বড় সংখ্যার দিকে হাঁ করে থাকে! ৭ > ৩ মানে ৭ বড়, ৩ < ৭ মানে ৩ ছোট।',
        'The crocodile mouth always opens towards the bigger number! 7 > 3 means 7 is bigger, 3 < 7 means 3 is smaller.');
      const st = { max: 10 };
      return withSettings(el, '<label>' + t('কত পর্যন্ত', 'Up to') + '</label>' +
        K.seg('max', [{ v: 10, html: n(10) }, { v: 20, html: n(20) }, { v: 100, html: n(100) }], 10), st, box =>
        K.roundGame(box, {
          key: 'compare-' + st.max, rounds: 10, cols: 3,
          make() {
            const max = +st.max;
            const a = K.rand(0, max);
            const b = Math.random() < 0.15 ? a : K.rand(0, max);
            const ans = a > b ? '>' : a < b ? '<' : '=';
            const dots = max <= 10 ? '<div class="small" style="letter-spacing:2px">' + ('🔵'.repeat(a) || '∅') + ' &nbsp;|&nbsp; ' + ('🔵'.repeat(b) || '∅') + '</div>' : '';
            return {
              q: '<div style="font-size:2.4rem">' + n(a) + ' ❓ ' + n(b) + '</div>' + dots,
              options: ['>', '<', '='].map(s => ({ html: '<span style="font-size:2rem">' + s + '</span>', value: s })),
              answer: ans,
              explain: n(a) + ' ' + ans + ' ' + n(b) + ' — ' + (ans === '=' ? t('দুটো সমান', 'they are equal') :
                ans === '>' ? n(a) + ' ' + t('বড়', 'is bigger') : n(a) + ' ' + t('ছোট', 'is smaller'))
            };
          }
        }));
    }
  });

  // ---------------- Times tables ----------------
  K.register({
    id: 'tables', group: 'math', icon: '✖️', bn: 'নামতা', en: 'Times tables',
    descBn: '১ থেকে ১২-এর নামতা, লুকিয়ে অনুশীলন', descEn: 'Tables 1–12 with hide & practise',
    render(el) {
      el.innerHTML = K.head('✖️', 'নামতা', 'Times tables',
        'একটা সংখ্যা বেছে নাও। "উত্তর লুকাও" চাপলে নিজে বলে তারপর চেপে মিলিয়ে দেখো।',
        'Pick a number. Tap "Hide answers", say each answer aloud, then tap to check.') +
        '<div class="card"><div class="tbl-pick">' + Array.from({ length: 12 }, (_, i) => '<button data-v="' + (i + 1) + '">' + n(i + 1) + '</button>').join('') + '</div>' +
        '<div class="btn-row"><button class="btn ghost" data-hide>🙈 ' + t('উত্তর লুকাও', 'Hide answers') + '</button></div>' +
        '<div class="tbl"></div><p class="fb" data-tip></p></div>';

      const TIPS = {
        2: ['২-এর নামতা মানে দ্বিগুণ: একই সংখ্যা দুবার যোগ।', 'The 2 table is doubling: add the number to itself.'],
        5: ['৫-এর নামতার শেষে সবসময় ৫ বা ০।', 'The 5 table always ends in 5 or 0.'],
        9: ['৯-এর নামতায় উত্তরের অঙ্ক দুটো যোগ করলে ৯ হয় (১৮ → ১+৮=৯)।', 'In the 9 table the digits add to 9 (18 → 1+8=9).'],
        10: ['১০ দিয়ে গুণ করলে সংখ্যার পরে একটা ০ বসাও।', 'Times 10: just add a 0 to the end.'],
        11: ['১১ × ১ থেকে ৯: অঙ্কটা দুবার লেখো (১১×৪ = ৪৪)।', '11 × 1 to 9: write the digit twice (11×4 = 44).']
      };
      let num = K.getJSON('table', 2), hidden = false;
      const tbl = el.querySelector('.tbl');
      function paint() {
        el.querySelectorAll('.tbl-pick button').forEach(b => b.classList.toggle('on', +b.dataset.v === num));
        tbl.innerHTML = Array.from({ length: 10 }, (_, i) =>
          '<div class="tbl-row"><span>' + n(num) + ' × ' + n(i + 1) + ' =</span><button class="ans' + (hidden ? ' hidden' : '') + '">' + n(num * (i + 1)) + '</button></div>').join('');
        const tip = TIPS[num];
        el.querySelector('[data-tip]').innerHTML = tip ? '💡 ' + t(tip[0], tip[1]) : '';
        el.querySelector('[data-hide]').innerHTML = hidden ? '👀 ' + t('সব দেখাও', 'Show all') : '🙈 ' + t('উত্তর লুকাও', 'Hide answers');
      }
      el.querySelector('.tbl-pick').addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        num = +b.dataset.v; K.setJSON('table', num); paint();
      });
      el.querySelector('[data-hide]').addEventListener('click', () => { hidden = !hidden; paint(); });
      tbl.addEventListener('click', e => {
        const b = e.target.closest('.ans.hidden'); if (!b) return;
        b.classList.remove('hidden');
        if (!tbl.querySelector('.ans.hidden')) K.addStars(1);
      });
      paint();
    }
  });
})(window.Kids);
