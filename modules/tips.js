/* শেখার টিপস · Learning tips — tips for kids (with a daily checklist) and tips for parents. */
(function (K) {
  const { t } = K;

  const KID_TIPS = [
    ['🤲', 'দোয়া দিয়ে শুরু', 'Start with a dua',
      'পড়তে বসার আগে বলো: <span class="arabic">رَّبِّ زِدْنِي عِلْمًا</span> "রাব্বি যিদনি ইলমা" — হে আমার রব, আমার জ্ঞান বাড়িয়ে দাও। (সূরা ত্বা-হা ২০:১১৪)',
      'Before studying, say: <span class="arabic">رَّبِّ زِدْنِي عِلْمًا</span> "Rabbi zidni ilma" — My Lord, increase me in knowledge. (Surah Ta-Ha 20:114)', '#7c3aed'],
    ['⏲️', 'অল্প অল্প করে পড়ো', 'Study in small bites',
      '২০ মিনিট পড়ো, তারপর ৫ মিনিট বিরতি। ছোট ছোট ভাগে মাথায় বেশি থাকে।',
      'Study for 20 minutes, then take a 5-minute break. Small chunks stick better.', '#2563eb'],
    ['🗣️', 'জোরে বলো, অন্যকে শেখাও', 'Say it aloud, teach someone',
      'যা শিখলে তা ছোট ভাই-বোন বা পুতুলকে বুঝিয়ে বলো। শেখালে নিজের শেখা পাকা হয়।',
      'Explain what you learned to a sibling or even a toy. Teaching makes learning stick.', '#db2777'],
    ['🔁', 'পরদিন আবার দেখো', 'Look again the next day',
      'আজ যা শিখলে কাল ২ মিনিট আবার দেখো, এক সপ্তাহ পরে আরেকবার। তাহলে আর ভুলবে না।',
      'Peek at today\'s lesson again tomorrow for 2 minutes, and again a week later. Then you won\'t forget.', '#059669'],
    ['🎨', 'ছবি এঁকে মনে রাখো', 'Draw to remember',
      'কঠিন শব্দ বা অংকের পাশে ছোট্ট ছবি আঁকো। ছবি মস্তিষ্ক সহজে মনে রাখে।',
      'Draw a tiny picture next to a hard word or sum. Your brain remembers pictures easily.', '#d97706'],
    ['❓', 'প্রশ্ন করতে লজ্জা নেই', 'Questions are great',
      '"কেন?" আর "কীভাবে?" জিজ্ঞেস করো। যারা বেশি প্রশ্ন করে তারা বেশি শেখে।',
      'Ask "why?" and "how?". People who ask more questions learn more.', '#0891b2'],
    ['🌱', 'ভুল মানে শেখা', 'Mistakes mean learning',
      'ভুল হলে মন খারাপ কোরো না। "এখনো পারি না" বলো, "পারি না" না। চেষ্টা করলে মস্তিষ্ক শক্ত হয়।',
      'Don\'t feel bad about mistakes. Say "I can\'t do it YET". Trying makes your brain stronger.', '#16a34a'],
    ['😴', 'ভালো ঘুম, ভালো মাথা', 'Good sleep, good brain',
      'রাতে ঠিক সময়ে ঘুমাও (৯–১১ ঘণ্টা)। ঘুমের মধ্যে মস্তিষ্ক দিনের পড়া গুছিয়ে রাখে।',
      'Sleep on time (9–11 hours). While you sleep, your brain files away what you learned.', '#4f46e5'],
    ['🥛', 'নাশতা আর পানি', 'Breakfast and water',
      'সকালের নাশতা আর পর্যাপ্ত পানি মাথাকে সতেজ রাখে। চিপস-কোলার বদলে ফল খাও।',
      'Breakfast and enough water keep your brain fresh. Choose fruit over chips and cola.', '#ea580c'],
    ['🏃', 'খেলাধুলা করো', 'Play outside',
      'প্রতিদিন বাইরে দৌড়াও, লাফাও, সাইকেল চালাও। শরীর নড়লে মাথাও চটপটে হয়।',
      'Run, jump and cycle outside every day. A moving body makes a sharp brain.', '#dc2626'],
    ['📵', 'পড়ার সময় স্ক্রিন দূরে', 'No screens while studying',
      'পড়ার সময় মোবাইল-টিভি বন্ধ রাখো। এক সময়ে একটাই কাজ।',
      'Keep phones and TV off while studying. One thing at a time.', '#64748b'],
    ['📚', 'রোজ একটু পড়ো', 'Read a little every day',
      'প্রতিদিন ১০ মিনিট গল্পের বই পড়ো। পড়ার অভ্যাস সব বিষয়ে সাহায্য করে।',
      'Read a storybook for 10 minutes daily. Reading helps with every subject.', '#9333ea']
  ];

  const PARENT_TIPS = [
    ['👏', 'চেষ্টার প্রশংসা করুন', 'Praise the effort',
      '"তুমি কত বুদ্ধিমান" নয়, বলুন "তুমি অনেক চেষ্টা করেছ"। এতে বাচ্চা কঠিন কাজে ভয় পায় না।',
      'Instead of "you\'re so smart", say "you worked really hard". Children then stop fearing hard tasks.'],
    ['🍽️', 'রোজকার জীবনে অংক', 'Everyday math',
      'বাজারে টাকা গুনতে দিন, রান্নায় কাপ-চামচ মাপতে দিন, সিঁড়ি গুনে উঠুন।',
      'Let them count money at the market, measure cups in the kitchen, count stairs as you climb.'],
    ['⏰', 'নির্দিষ্ট রুটিন', 'A fixed routine',
      'প্রতিদিন একই সময়ে, একই শান্ত জায়গায় পড়া। ছোট লক্ষ্য দিন, শেষ হলে টিক দিতে দিন।',
      'Same time, same quiet place each day. Give small goals and let them tick each one off.'],
    ['🧩', 'খেলাই শেখা', 'Play is learning',
      'লুডু, দাবা, পাজল, ধাঁধা, ব্লক — সবই গণনা, পরিকল্পনা আর ধৈর্য শেখায়।',
      'Ludo, chess, puzzles, riddles and blocks all teach counting, planning and patience.'],
    ['📖', 'একসাথে পড়ুন', 'Read together',
      'ঘুমানোর আগে একসাথে গল্প পড়ুন, তারপর জিজ্ঞেস করুন "এরপর কী হতে পারে?"',
      'Read a story together at bedtime, then ask "what might happen next?"'],
    ['📱', 'স্ক্রিনে সীমা', 'Limit screen time',
      '২–৫ বছর বয়সে দিনে ১ ঘণ্টার কম স্ক্রিন, তাও বড়দের সাথে বসে। বড়দের জন্যও পরিষ্কার নিয়ম রাখুন।',
      'Under 1 hour a day for ages 2–5, ideally watched together. Keep clear rules for older kids too.'],
    ['🙋', 'প্রশ্নকে স্বাগত', 'Welcome questions',
      'উত্তর না জানলে বলুন "চলো একসাথে খুঁজি"। এতে খোঁজার অভ্যাস তৈরি হয়।',
      'If you don\'t know the answer, say "let\'s find out together". It builds a habit of looking things up.'],
    ['🧘', 'তুলনা নয়', "Don't compare",
      'অন্য বাচ্চার সাথে তুলনা না করে, গত সপ্তাহের নিজের সাথে তুলনা করুন।',
      "Compare your child with their own last week, not with other children."]
  ];

  const ROUTINE = [
    ['🤲', 'দোয়া পড়ে দিন শুরু', 'Start the day with a dua'],
    ['🪥', 'দাঁত ব্রাশ ও নাশতা', 'Brush teeth & eat breakfast'],
    ['📖', '১০ মিনিট বই পড়া', 'Read for 10 minutes'],
    ['🧮', 'একটা অংকের খেলা', 'Play one math game'],
    ['🧩', 'একটা ধাঁধা', 'Solve one riddle'],
    ['🏃', 'বাইরে খেলা', 'Play outside'],
    ['🤝', 'কাউকে সাহায্য করা', 'Help someone'],
    ['😴', 'ঠিক সময়ে ঘুম', 'Sleep on time']
  ];

  const tipCard = (x, color) => '<div class="tip" style="--c:' + (x[5] || color) + '"><div class="emo">' + x[0] + '</div><h4>' + t(x[1], x[2]) + '</h4><p>' + t(x[3], x[4]) + '</p></div>';

  K.register({
    id: 'tips', group: 'tips', icon: '💡', bn: 'শেখার সহজ উপায়', en: 'Smart ways to learn',
    descBn: 'ছোটদের জন্য টিপস ও রোজকার চেকলিস্ট', descEn: 'Tips for kids + a daily checklist',
    render(el) {
      const day = new Date().toDateString();
      let done = K.getJSON('routine', {});
      if (done.day !== day) done = { day };
      const today = KID_TIPS[Math.floor(Date.now() / 864e5) % KID_TIPS.length];

      el.innerHTML = K.head('💡', 'শেখার সহজ উপায়', 'Smart ways to learn',
        'মাথা খাটানো একটা ব্যায়াম। এই অভ্যাসগুলো তোমার মস্তিষ্ককে সুপার পাওয়ার দেবে!', 'Thinking is exercise for your brain. These habits give it super powers!') +
        '<div class="tip tip-of-day"><div class="emo">🌟 ' + today[0] + '</div><h4>' + t('আজকের টিপ: ' + today[1], "Today's tip: " + today[2]) + '</h4><p>' + t(today[3], today[4]) + '</p></div>' +
        '<h3>✅ ' + t('আমার আজকের কাজ', 'My jobs for today') + ' <span class="chip" data-c></span></h3>' +
        '<ul class="routine">' + ROUTINE.map((r, i) =>
          '<li><label><input type="checkbox" data-i="' + i + '"' + (done[i] ? ' checked' : '') + '><span>' + r[0] + ' ' + t(r[1], r[2]) + '</span></label></li>').join('') + '</ul>' +
        '<h3>🧠 ' + t('শেখার টিপস', 'Learning tips') + '</h3><div class="tip-grid">' + KID_TIPS.map(x => tipCard(x)).join('') + '</div>';

      const count = () => {
        const c = ROUTINE.filter((_, i) => done[i]).length;
        el.querySelector('[data-c]').innerHTML = K.n(c) + '/' + K.n(ROUTINE.length);
        return c;
      };
      el.querySelector('.routine').addEventListener('change', e => {
        const i = e.target.dataset.i;
        if (e.target.checked) done[i] = 1; else delete done[i];
        K.setJSON('routine', done);
        if (count() === ROUTINE.length && !done.rewarded) {
          done.rewarded = 1; K.setJSON('routine', done);
          K.addStars(3); K.celebrate();
        }
      });
      count();
    }
  });

  K.register({
    id: 'parents', group: 'tips', icon: '👨‍👩‍👧', bn: 'অভিভাবকদের জন্য', en: 'For parents',
    descBn: 'ঘরে বাচ্চাকে শেখাতে সাহায্য', descEn: 'Helping your child learn at home',
    render(el) {
      el.innerHTML = K.head('👨‍👩‍👧', 'অভিভাবকদের জন্য', 'For parents',
        'শিশু সবচেয়ে বেশি শেখে খেলতে খেলতে আর বড়দের দেখে। কয়েকটা সহজ অভ্যাস অনেক বদল আনে।',
        'Children learn most through play and by watching adults. A few simple habits make a big difference.') +
        '<div class="tip-grid">' + PARENT_TIPS.map(x => tipCard(x, '#7c3aed')).join('') + '</div>';
    }
  });
})(window.Kids);
