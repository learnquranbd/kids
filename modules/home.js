/* Home — welcome + a tile for every registered page (built from the registry). */
(function (K) {
  const t = K.t;
  K.register({
    id: 'home', group: 'start', icon: '🏠', bn: 'হোম', en: 'Home',
    render(el) {
      const groups = K.groups();
      const tiles = K.pages().filter(p => p.id !== 'home').map(p => {
        const g = groups.find(x => x.id === p.group) || groups[0];
        return '<a class="tile" href="#' + p.id + '" style="--c:' + g.color + '"><div class="big">' + p.icon + '</div>' +
          '<h4>' + t(p.bn, p.en) + '</h4>' + (p.descBn ? '<p>' + t(p.descBn, p.descEn) + '</p>' : '') + '</a>';
      }).join('');
      el.innerHTML =
        '<div class="hero"><div class="emojis">🧠🧩➕🎲💡</div>' +
        '<h2>' + t('খেলি আর শিখি!', "Let's play & learn!") + '</h2>' +
        '<p class="block-en">' + t('মজার খেলা, ধাঁধা আর অংক দিয়ে মাথা ঝালাই করো। প্রতিটি ঠিক উত্তরে পাবে ⭐ তারা!',
          'Sharpen your brain with fun games, riddles and math. Every right answer earns you ⭐ stars!') + '</p>' +
        '<div class="btn-row" style="justify-content:center"><a class="btn big" href="#memory" style="text-decoration:none">▶️ ' + t('খেলা শুরু করো', 'Start playing') + '</a></div></div>' +
        '<div class="card-grid">' + tiles + '</div>' +
        '<div class="card" style="margin-top:24px"><h3 style="margin-top:0">👨‍👩‍👧 ' + t('অভিভাবকদের জন্য', 'For parents') + '</h3>' +
        '<p>' + t('প্রতিদিন ১৫–২০ মিনিট যথেষ্ট। বাচ্চার পাশে বসুন, ভুল হলে হাসিমুখে আবার চেষ্টা করতে বলুন। ভাষা বদলাতে উপরের বাংলা / English বোতাম ব্যবহার করুন।',
          '15–20 minutes a day is enough. Sit with your child and cheer them on to try again when they make a mistake. Switch language with the বাংলা / English buttons at the top.') + '</p>' +
        '<p>' + t('সব অগ্রগতি এই ব্রাউজারেই সেভ থাকে — কোনো অ্যাকাউন্ট লাগে না।', 'All progress is saved in this browser — no account needed.') + '</p></div>';
    }
  });
})(window.Kids);
