/* ধাঁধা · Riddles — classic Bangla riddles and number/logic riddles.
   Add a riddle: push {e, bn, en, hBn, hEn, aBn, aEn} to a list below. */
(function (K) {
  const { t } = K;

  const CLASSIC = [
    { e: '🍍', bn: 'বন থেকে বেরোল টিয়ে, সোনার টোপর মাথায় দিয়ে।', en: 'Out of the forest came a parrot, wearing a golden crown.',
      hBn: 'এটা একটা ফল, মাথায় সবুজ পাতার মুকুট।', hEn: 'A fruit with a crown of green leaves.', aBn: 'আনারস', aEn: 'Pineapple' },
    { e: '⭐', bn: 'এক থালা সুপারি, গুনতে পারে না ব্যাপারী।', en: 'A plate full of betel nuts that no trader can count.',
      hBn: 'রাতের আকাশের দিকে তাকাও।', hEn: 'Look up at the night sky.', aBn: 'আকাশের তারা', aEn: 'The stars in the sky' },
    { e: '👕', bn: 'হাত আছে পা নেই, বুকে তার ফাটা, আস্ত মানুষ গিলে খায়, তবু নেই মাথা।', en: 'It has arms but no legs, a split down its chest; it swallows a whole person but has no head.',
      hBn: 'রোজ সকালে তুমি এটা পরো।', hEn: 'You put it on every morning.', aBn: 'জামা', aEn: 'A shirt' },
    { e: '🥥', bn: 'মাথায় জটা, গায়ে ছোবড়া, পেটের ভিতর মিষ্টি পানি।', en: 'Tangled hair on top, a hairy coat, and sweet water in its tummy.',
      hBn: 'উঁচু গাছে ঝুলে থাকে।', hEn: 'It hangs from a tall tree.', aBn: 'ডাব / নারকেল', aEn: 'Coconut' },
    { e: '🍉', bn: 'সবুজ বাক্স, ভিতরে লাল ঘর, সেই ঘরে থাকে কালো কালো ছানা।', en: 'A green box with a red room inside, full of little black babies.',
      hBn: 'গরমকালের রসালো ফল।', hEn: 'A juicy summer fruit.', aBn: 'তরমুজ', aEn: 'Watermelon' },
    { e: '🪮', bn: 'দাঁত আছে, কিন্তু কখনো কামড়ায় না।', en: 'It has teeth, but it never bites.',
      hBn: 'চুল আঁচড়াতে লাগে।', hEn: 'You use it on your hair.', aBn: 'চিরুনি', aEn: 'A comb' },
    { e: '🪡', bn: 'একটা চোখ আছে, কিন্তু কিছুই দেখতে পায় না।', en: 'It has one eye but cannot see anything.',
      hBn: 'সেলাই করতে লাগে।', hEn: 'Used for sewing.', aBn: 'সুঁই', aEn: 'A needle' },
    { e: '⏰', bn: 'পা নেই তবু চলে, মুখ নেই তবু সময় বলে।', en: 'It has no legs but it runs, no mouth but it tells you the time.',
      hBn: 'দেয়ালে বা হাতে থাকে।', hEn: 'On a wall or a wrist.', aBn: 'ঘড়ি', aEn: 'A clock / watch' },
    { e: '🕳️', bn: 'এমন কী জিনিস, যত কাটো তত বড় হয়?', en: 'What gets bigger the more you dig out of it?',
      hBn: 'মাটিতে কোদাল দিয়ে বানানো হয়।', hEn: 'Made in the ground with a shovel.', aBn: 'গর্ত', aEn: 'A hole' },
    { e: '🧺', bn: 'যত শুকায়, তত বেশি ভেজে।', en: 'The more it dries, the wetter it gets.',
      hBn: 'গোসলের পর লাগে।', hEn: 'You need it after a bath.', aBn: 'গামছা / তোয়ালে', aEn: 'A towel' },
    { e: '🥚', bn: 'ভাঙলে তবেই কাজে লাগে।', en: 'You have to break it before you can use it.',
      hBn: 'মুরগি দেয়।', hEn: 'A hen gives it.', aBn: 'ডিম', aEn: 'An egg' },
    { e: '🎂', bn: 'সবসময় উপরে ওঠে, কিন্তু কখনো নিচে নামে না।', en: 'It always goes up but never comes down.',
      hBn: 'প্রতি জন্মদিনে বাড়ে।', hEn: 'It grows every birthday.', aBn: 'বয়স', aEn: 'Your age' },
    { e: '👣', bn: 'যত বেশি নেবে, পিছনে তত বেশি ফেলে যাবে।', en: 'The more you take, the more you leave behind.',
      hBn: 'বালির উপর হাঁটলে দেখা যায়।', hEn: 'You see them when you walk on sand.', aBn: 'পায়ের ছাপ (পদক্ষেপ)', aEn: 'Footsteps' },
    { e: '🗺️', bn: 'শহর আছে বাড়ি নেই, নদী আছে পানি নেই, বন আছে গাছ নেই।', en: 'It has cities but no houses, rivers but no water, forests but no trees.',
      hBn: 'ভূগোল বইয়ে থাকে।', hEn: 'Found in a geography book.', aBn: 'মানচিত্র', aEn: 'A map' },
    { e: '🤫', bn: 'আমার নাম মুখে আনলেই আমি ভেঙে যাই।', en: 'Say my name and I break.',
      hBn: 'চুপ থাকলে আমি থাকি।', hEn: 'I am there when everyone is quiet.', aBn: 'নীরবতা', aEn: 'Silence' },
    { e: '👤', bn: 'আলোতে আমি তোমার সাথে সাথে হাঁটি, অন্ধকারে হারিয়ে যাই।', en: 'In the light I walk with you; in the dark I disappear.',
      hBn: 'রোদে মাটিতে দেখা যায়।', hEn: 'You see it on the ground in sunshine.', aBn: 'ছায়া', aEn: 'Your shadow' },
    { e: '🎹', bn: 'আমার অনেক চাবি, কিন্তু একটা তালাও খুলতে পারি না।', en: 'I have lots of keys but cannot open a single lock.',
      hBn: 'বাজালে গান হয়।', hEn: 'Play me to make music.', aBn: 'পিয়ানো / কিবোর্ড', aEn: 'A piano / keyboard' },
    { e: '🧒', bn: 'সকালে চার পায়ে, দুপুরে দুই পায়ে, আর সন্ধ্যায় তিন পায়ে হাঁটে।', en: 'It walks on four legs in the morning, two at noon and three in the evening.',
      hBn: 'সকাল-দুপুর-সন্ধ্যা মানে জীবনের তিন সময়।', hEn: 'Morning, noon and evening are three parts of a life.', aBn: 'মানুষ (শিশু হামাগুড়ি দেয়, বড় হয়ে দুই পা, বুড়ো হলে লাঠি)', aEn: 'A person (crawls as a baby, walks as an adult, uses a stick when old)' },
    { e: '🪨', bn: 'দেখতে কালো, জ্বালালে লাল, ফেলে দিলে সাদা।', en: 'It is black to look at, red when burning and white when thrown away.',
      hBn: 'আগে এটা দিয়ে চুলায় রান্না হতো।', hEn: 'People used to cook on a stove with it.', aBn: 'কয়লা (পুড়ে সাদা ছাই হয়)', aEn: 'Coal (it burns to white ash)' },
    { e: '🔥', bn: 'ছোট্ট একটা ঘরে অনেক সেপাই, সবার মাথায় লাল টুপি।', en: 'A tiny house full of soldiers, each wearing a red cap.',
      hBn: 'ঘষলেই আগুন জ্বলে — বড়দের ছাড়া ধরবে না!', hEn: 'Strike one and it lights — only grown-ups should use it!', aBn: 'দেশলাই / ম্যাচবাক্স', aEn: 'A matchbox' },
    { e: '🧂', bn: 'পানিতে জন্ম, পানিতে বাস, পানি দিলেই সর্বনাশ।', en: 'Born in water, lives in water, yet water is the end of it.',
      hBn: 'তরকারিতে একটু না দিলে স্বাদ লাগে না।', hEn: 'Curry tastes flat without a pinch of it.', aBn: 'লবণ (সমুদ্রের পানি থেকে হয়, পানিতে গলে যায়)', aEn: 'Salt (made from sea water, melts away in water)' },
    { e: '🍈', bn: 'সারা গায়ে কাঁটা, ভিতরে মধুর মতো মিষ্টি কোয়া।', en: 'Covered in spikes outside, with honey-sweet pods inside.',
      hBn: 'এটা বাংলাদেশের জাতীয় ফল।', hEn: "It is Bangladesh's national fruit.", aBn: 'কাঁঠাল', aEn: 'Jackfruit' },
    { e: '🥭', bn: 'কাঁচায় সবুজ, পাকলে হলুদ, গরমকালে সবাই খোঁজে — আমি ফলের রাজা।', en: 'Green when raw, yellow when ripe, everyone wants me in summer — I am the king of fruits.',
      hBn: 'রাজশাহীর এই ফল খুব বিখ্যাত।', hEn: 'Rajshahi is famous for this fruit.', aBn: 'আম', aEn: 'Mango' },
    { e: '🍌', bn: 'হলুদ জামা খুলে খাও, ভেতরে নরম সাদা।', en: 'Take off its yellow coat and eat the soft white inside.',
      hBn: 'বানর এটা খুব ভালোবাসে।', hEn: 'Monkeys love it.', aBn: 'কলা', aEn: 'Banana' },
    { e: '🐓', bn: 'মাথায় লাল ঝুঁটি, ভোর হলে সবার আগে জেগে সবাইকে ডাকে।', en: 'A red crest on its head; at dawn it wakes first and calls everyone up.',
      hBn: '"কুক-কুরু-কু!"', hEn: '"Cock-a-doodle-doo!"', aBn: 'মোরগ', aEn: 'A rooster' },
    { e: '🦉', bn: 'দিনে ঘুমায়, রাতে জাগে, ঘাড় ঘুরিয়ে পিছনেও দেখে।', en: 'It sleeps by day, wakes at night, and can turn its head to look behind.',
      hBn: 'বড় বড় গোল চোখের পাখি।', hEn: 'A bird with big round eyes.', aBn: 'পেঁচা', aEn: 'An owl' },
    { e: '🐌', bn: 'নিজের বাড়ি পিঠে নিয়ে ধীরে ধীরে ঘুরে বেড়ায়।', en: 'It carries its house on its back and wanders very slowly.',
      hBn: 'বৃষ্টির পর ঘাসে দেখা যায়।', hEn: 'You see it on the grass after rain.', aBn: 'শামুক (কচ্ছপও হতে পারে!)', aEn: 'A snail (a tortoise works too!)' },
    { e: '🐘', bn: 'কান কুলার মতো, পা থামের মতো, লম্বা নাক দিয়ে পানি খায়।', en: 'Ears like winnowing fans, legs like pillars, and it drinks with its long nose.',
      hBn: 'ডাঙার সবচেয়ে বড় প্রাণী।', hEn: 'The biggest animal on land.', aBn: 'হাতি', aEn: 'An elephant' },
    { e: '🌙', bn: 'রাতে আসে, দিনে যায়; কখনো থালার মতো গোল, কখনো কাস্তের মতো বাঁকা।', en: 'It comes at night and goes by day; sometimes round as a plate, sometimes curved like a sickle.',
      hBn: 'ঈদের আগে সবাই এটা খোঁজে।', hEn: 'Everyone looks for it before Eid.', aBn: 'চাঁদ', aEn: 'The moon' },
    { e: '📖', bn: 'পাতা আছে কিন্তু গাছ নয়, মুখ নেই তবু অনেক গল্প বলে।', en: 'It has leaves but is not a tree; no mouth, yet it tells many stories.',
      hBn: 'স্কুলের ব্যাগে থাকে।', hEn: 'You carry it in your school bag.', aBn: 'বই', aEn: 'A book' },
    { e: '📝', bn: 'সাদা মাঠে কালো বীজ, হাত দিয়ে বোনে, মুখ দিয়ে তোলে।', en: 'Black seeds on a white field — sown by hand, harvested by mouth.',
      hBn: 'হাত দিয়ে লেখো, মুখ দিয়ে পড়ো।', hEn: 'You write with your hand, read aloud with your mouth.', aBn: 'কাগজে লেখা', aEn: 'Writing on paper' },
    { e: '👀', bn: 'দুই ভাই পাশাপাশি থাকে, কিন্তু কেউ কাউকে কোনোদিন দেখে না।', en: 'Two brothers live side by side but never see each other.',
      hBn: 'আয়নায় তাকালে দুজনকেই দেখবে।', hEn: 'Look in a mirror to see them both.', aBn: 'দুই চোখ', aEn: 'Your two eyes' },
    { e: '☂️', bn: 'এক পায়ে দাঁড়িয়ে, বৃষ্টি এলে নিজের মাথা পেতে তোমাকে বাঁচায়।', en: 'It stands on one leg and holds its head out to keep you dry in the rain.',
      hBn: 'বর্ষাকালে বাইরে গেলে নিয়ে যাও।', hEn: 'Take it out in the rainy season.', aBn: 'ছাতা', aEn: 'An umbrella' },
    { e: '🍾', bn: 'গলা আছে কিন্তু মাথা নেই, পেটে পানি রাখে।', en: 'It has a neck but no head, and keeps water in its belly.',
      hBn: 'স্কুলে পানি নিয়ে যাও এটায়।', hEn: 'You take water to school in it.', aBn: 'বোতল', aEn: 'A bottle' },
    { e: '🏞️', bn: 'মুখ আছে কথা বলে না, বিছানা আছে ঘুমায় না, সারাদিন শুধু বয়ে চলে।', en: 'It has a mouth but never talks, a bed but never sleeps, and runs all day.',
      hBn: 'পদ্মা, মেঘনা, যমুনা…', hEn: 'Padma, Meghna, Jamuna…', aBn: 'নদী', aEn: 'A river' },
    { e: '🌑', bn: 'যত বেশি থাকে, তত কম দেখা যায়।', en: 'The more of it there is, the less you can see.',
      hBn: 'বাতি নিভিয়ে দিলে আসে।', hEn: 'It comes when you switch off the light.', aBn: 'অন্ধকার', aEn: 'Darkness' },
    { e: '🏷️', bn: 'এটা তোমার নিজের, কিন্তু অন্যরা তোমার চেয়ে অনেক বেশি ব্যবহার করে।', en: 'It belongs to you, but other people use it far more than you do.',
      hBn: 'তোমাকে ডাকতে লাগে।', hEn: 'People need it to call you.', aBn: 'তোমার নাম', aEn: 'Your name' },
    { e: '🤝', bn: 'না ছুঁয়েই ভাঙা যায়, ভাঙলে মন খারাপ হয়।', en: 'You can break it without touching it, and it makes people sad.',
      hBn: '"কথা দিলাম!"', hEn: '"I promise!"', aBn: 'কথা / প্রতিশ্রুতি', aEn: 'A promise' }
  ];

  const LOGIC = [
    { e: '🔢', bn: 'আমি একটা সংখ্যা। আমাকে দ্বিগুণ করে ৪ যোগ করলে ১০ হয়। আমি কে?', en: 'I am a number. Double me and add 4 and you get 10. Who am I?',
      hBn: '১০ থেকে ৪ বাদ দাও, তারপর অর্ধেক করো।', hEn: 'Take 4 from 10, then halve it.', aBn: '৩', aEn: '3' },
    { e: '🐦', bn: 'গাছে ১০টা পাখি বসে ছিল। হঠাৎ জোরে ঢোল বাজল। গাছে এখন কয়টা পাখি?', en: '10 birds sat in a tree. Suddenly a loud drum banged. How many birds are left in the tree?',
      hBn: 'জোরে শব্দ হলে পাখিরা কী করে?', hEn: 'What do birds do at a loud noise?', aBn: 'একটাও না — সবাই উড়ে গেছে!', aEn: 'None — they all flew away!' },
    { e: '👩‍👦', bn: 'রাহিমের মায়ের তিন ছেলে: সোম, মঙ্গল আর…?', en: "Rahim's mother has three sons: Som, Mongol and…?",
      hBn: 'প্রশ্নটা আবার প্রথম থেকে পড়ো।', hEn: 'Read the question again from the start.', aBn: 'রাহিম', aEn: 'Rahim' },
    { e: '⚖️', bn: 'কোনটা বেশি ভারী — ১ কেজি তুলা না ১ কেজি লোহা?', en: 'Which is heavier — 1 kg of cotton or 1 kg of iron?',
      hBn: 'দুটোর ওজনই কত লেখা আছে?', hEn: 'What weight is written for each?', aBn: 'দুটোই সমান, ১ কেজি করে', aEn: 'Both the same — 1 kg each' },
    { e: '🍎', bn: '৩টা আপেল থেকে তুমি ২টা নিয়ে নিলে। তোমার কাছে কয়টা আপেল?', en: 'There are 3 apples and you take away 2. How many apples do you have?',
      hBn: 'কয়টা থাকল না, তুমি কয়টা নিলে?', hEn: 'Not how many are left — how many did YOU take?', aBn: '২টা', aEn: '2' },
    { e: '🐔', bn: '১টা মুরগি ১ দিনে ১টা ডিম পাড়ে। ৩টা মুরগি ৩ দিনে কয়টা ডিম পাড়বে?', en: '1 hen lays 1 egg a day. How many eggs do 3 hens lay in 3 days?',
      hBn: 'প্রতিদিন ৩টা করে ডিম।', hEn: '3 eggs every day.', aBn: '৯টা', aEn: '9' },
    { e: '🐱', bn: 'একটা ঘরের ৪ কোণে ৪টা বিড়াল। প্রত্যেক বিড়ালের সামনে ৩টা বিড়াল। ঘরে মোট কয়টা বিড়াল?', en: 'A room has a cat in each of its 4 corners. Each cat sees 3 cats. How many cats in all?',
      hBn: 'প্রত্যেকে বাকি ৩টাকে দেখছে।', hEn: 'Each one sees the other three.', aBn: '৪টা', aEn: '4' },
    { e: '📅', bn: 'আজ সোমবার। ৩ দিন পরে কী বার?', en: 'Today is Monday. What day is it 3 days from now?',
      hBn: 'মঙ্গল, বুধ, …', hEn: 'Tuesday, Wednesday, …', aBn: 'বৃহস্পতিবার', aEn: 'Thursday' },
    { e: '🖐️', bn: '১ থেকে ১০ পর্যন্ত লিখলে "১" অঙ্কটা কতবার লিখবে?', en: 'Writing the numbers 1 to 10, how many times do you write the digit "1"?',
      hBn: 'শেষ সংখ্যাটা ভালো করে দেখো।', hEn: 'Look closely at the last number.', aBn: '২ বার (১ আর ১০-এ)', aEn: 'Twice (in 1 and in 10)' },
    { e: '🧮', bn: 'আমি দুই অঙ্কের সংখ্যা। আমার অঙ্ক দুটো যোগ করলে ৫। দশকের অঙ্ক এককের চেয়ে ১ বেশি।', en: 'I am a two-digit number. My digits add up to 5. My tens digit is 1 more than my ones digit.',
      hBn: '৩ + ২ = ৫', hEn: '3 + 2 = 5', aBn: '৩২', aEn: '32' },
    { e: '🧱', bn: 'একটা ইটের ওজন ১ কেজি আর আধা ইট। পুরো ইটের ওজন কত?', en: 'A brick weighs 1 kg plus half a brick. How much does the whole brick weigh?',
      hBn: 'আধা ইটের ওজন যদি ১ কেজি হয়…', hEn: 'If half a brick weighs 1 kg…', aBn: '২ কেজি', aEn: '2 kg' },
    { e: '🗓️', bn: 'সপ্তাহের কয়টা দিনের নাম "শ" দিয়ে শুরু?', en: 'How many days of the week start with the letter "T"?',
      hBn: 'সাত দিনের নাম জোরে জোরে বলো।', hEn: 'Say all seven days out loud.', aBn: '২টা (শনিবার, শুক্রবার)', aEn: '2 (Tuesday, Thursday)' },
    { e: '👨‍👦', bn: 'বাবা আর ছেলের বয়স মিলে ৩৬ বছর। বাবার বয়স ছেলের ৫ গুণ। ছেলের বয়স কত?', en: 'A father and son are 36 years old together. The father is 5 times as old as the son. How old is the son?',
      hBn: 'ছেলে ১ ভাগ, বাবা ৫ ভাগ — মোট ৬ ভাগ।', hEn: 'Son = 1 part, father = 5 parts — 6 parts in all.', aBn: '৬ বছর (বাবা ৩০)', aEn: '6 years (father is 30)' },
    { e: '🕯️', bn: 'ঘরে ৫টা মোমবাতি জ্বলছিল। ২টা নিভে গেল। সকালে কয়টা মোমবাতি থাকবে?', en: '5 candles were burning. 2 blew out. How many candles are left in the morning?',
      hBn: 'যেগুলো সারারাত জ্বলেছে সেগুলোর কী হবে?', hEn: 'What happens to the ones that burned all night?', aBn: '২টা — বাকিগুলো পুড়ে শেষ!', aEn: '2 — the others burned away!' },
    { e: '🧺', bn: 'ঝুড়িতে ৫টা আম। ৫ জনকে ১টা করে দিলে, তবু ঝুড়িতে ১টা আম থেকে গেল। কীভাবে?', en: '5 mangoes in a basket. You give 1 each to 5 people, yet 1 mango is still in the basket. How?',
      hBn: 'শেষজনের হাতে কী দিলে?', hEn: 'What did you hand to the last person?', aBn: 'শেষজনকে আমসহ পুরো ঝুড়িটাই দিয়েছ!', aEn: 'The last person got the whole basket with the mango in it!' },
    { e: '🚌', bn: 'তুমি একটা বাস চালাচ্ছ। প্রথম স্টপে ৪ জন উঠল, পরের স্টপে ২ জন নামল। বাসচালকের নাম কী?', en: 'You are driving a bus. 4 people get on at the first stop, 2 get off at the next. What is the driver\'s name?',
      hBn: 'প্রশ্নের প্রথম শব্দগুলো আবার পড়ো।', hEn: 'Read the first words again.', aBn: 'তোমার নিজের নাম — তুমিই তো চালক!', aEn: 'Your own name — you are the driver!' },
    { e: '🎣', bn: '২ জন বাবা আর ২ জন ছেলে মিলে ৩টা মাছ ধরল। প্রত্যেকে ঠিক ১টা করে পেল। কীভাবে?', en: '2 fathers and 2 sons caught 3 fish, and each got exactly 1. How?',
      hBn: 'একজন একই সাথে বাবা আর ছেলে হতে পারে।', hEn: 'One person can be a father and a son at once.', aBn: 'ওরা ৩ জন: দাদা, বাবা আর ছেলে', aEn: 'There were 3 people: grandfather, father and son' },
    { e: '🪞', bn: '১০ থেকে ২০-এর মধ্যে আমি এমন সংখ্যা, উল্টো করে লিখলেও একই থাকি।', en: 'I am a number between 10 and 20 that stays the same written backwards.',
      hBn: 'দুটো অঙ্কই একই।', hEn: 'Both digits are the same.', aBn: '১১', aEn: '11' },
    { e: '✌️', bn: 'এমন দুটো একই সংখ্যা বলো, যাদের যোগ করলে আর গুণ করলে একই উত্তর আসে।', en: 'Name two equal numbers that give the same answer whether you add or multiply them.',
      hBn: 'উত্তর ৪।', hEn: 'The answer is 4.', aBn: '২ আর ২ (২+২ = ২×২ = ৪)', aEn: '2 and 2 (2+2 = 2×2 = 4)' },
    { e: '🥚', bn: '১টা ডিম সিদ্ধ করতে ৫ মিনিট লাগে। ৩টা ডিম একসাথে এক হাঁড়িতে সিদ্ধ করতে কত মিনিট লাগবে?', en: 'Boiling 1 egg takes 5 minutes. How long to boil 3 eggs together in one pot?',
      hBn: 'সব ডিম একসাথে হাঁড়িতে।', hEn: 'All the eggs are in the pot at the same time.', aBn: '৫ মিনিটই', aEn: 'Still 5 minutes' },
    { e: '🧍', bn: 'লাইনে তুমি সামনে থেকে ৩য়, আবার পিছন থেকেও ৩য়। লাইনে মোট কয়জন?', en: 'In a line you are 3rd from the front and 3rd from the back. How many people are in the line?',
      hBn: 'তোমার সামনে ২ জন, পিছনে ২ জন।', hEn: '2 in front of you, 2 behind.', aBn: '৫ জন', aEn: '5' },
    { e: '0️⃣', bn: 'কোন সংখ্যাকে যেকোনো সংখ্যা দিয়ে গুণ করলে উত্তর সবসময় সেটাই থাকে?', en: 'Which number stays the same when you multiply it by any number?',
      hBn: 'কিছুই না × যেকোনো কিছু = …', hEn: 'Nothing × anything = …', aBn: '০ (শূন্য)', aEn: '0 (zero)' },
    { e: '🕷️', bn: 'একটা মাকড়সার ৮টা পা। ৩টা মাকড়সার মোট কয়টা পা?', en: 'A spider has 8 legs. How many legs do 3 spiders have?',
      hBn: '৮ + ৮ + ৮', hEn: '8 + 8 + 8', aBn: '২৪টা', aEn: '24' },
    { e: '🧦', bn: 'ড্রয়ারে ৩টা লাল আর ৩টা নীল মোজা। চোখ বন্ধ করে কমপক্ষে কয়টা তুললে নিশ্চিত একই রঙের এক জোড়া পাবে?', en: 'A drawer has 3 red and 3 blue socks. Eyes closed, how few must you take to be sure of a matching pair?',
      hBn: 'প্রথম দুটো আলাদা রঙের হলে তৃতীয়টা…?', hEn: 'If the first two are different, the third…?', aBn: '৩টা', aEn: '3' },
    { e: '✂️', bn: 'একটা লম্বা দড়ি ২ জায়গায় কাটলে কয় টুকরো হবে?', en: 'If you cut a long rope in 2 places, how many pieces do you get?',
      hBn: 'কাগজে একটা দাগ টেনে ২টা কাটা দাগ দাও।', hEn: 'Draw a line on paper and mark 2 cuts.', aBn: '৩ টুকরো', aEn: '3 pieces' },
    { e: '🪜', bn: 'সিঁড়ির ঠিক মাঝের ধাপে দাঁড়িয়ে ৩ ধাপ উঠলে, ৫ ধাপ নামলে, তারপর ৭ ধাপ উঠে একদম উপরে পৌঁছালে। সিঁড়িতে কয়টা ধাপ?', en: 'From the middle step of a staircase you go up 3, down 5, then up 7 and reach the top. How many steps in all?',
      hBn: 'মাঝখান থেকে মোট কত ধাপ উপরে উঠলে? (৩ − ৫ + ৭)', hEn: 'How far above the middle did you end up? (3 − 5 + 7)', aBn: '১১টা (মাঝের ধাপ ৬ নম্বর, তার উপরে আরও ৫টা)', aEn: '11 (the middle is step 6, with 5 more above it)' },
    { e: '📆', bn: 'আজ বুধবার। গতকালের আগের দিন কী বার ছিল?', en: 'Today is Wednesday. What day was the day before yesterday?',
      hBn: 'গতকাল মঙ্গলবার ছিল।', hEn: 'Yesterday was Tuesday.', aBn: 'সোমবার', aEn: 'Monday' },
    { e: '👫', bn: 'রবিন আর রানুর বয়স মিলে ১২ বছর। রবিন রানুর চেয়ে ২ বছরের বড়। কার বয়স কত?', en: 'Robin and Ranu are 12 years old together. Robin is 2 years older than Ranu. How old is each?',
      hBn: '১২ থেকে ২ বাদ দিয়ে অর্ধেক করো।', hEn: 'Take 2 from 12, then halve it.', aBn: 'রবিন ৭, রানু ৫', aEn: 'Robin is 7, Ranu is 5' }
  ];

  function riddlePage(el, list, key) {
    let solved = K.getJSON('solved-' + key, {});
    let order = K.shuffle(list.map((_, i) => i));
    let pos = 0;
    el.insertAdjacentHTML('beforeend',
      '<div class="card riddle"><div class="chips" style="justify-content:center"><span class="chip" data-c></span></div>' +
      '<div class="emo" data-e></div><div class="text" data-t></div><div data-out></div>' +
      '<div class="btn-row" style="justify-content:center">' +
      '<button class="btn ghost" data-hint>💡 ' + t('ইঙ্গিত', 'Hint') + '</button>' +
      '<button class="btn ghost" data-ans>👀 ' + t('উত্তর দেখো', 'Show answer') + '</button>' +
      '<button class="btn" data-got>✅ ' + t('আমি পেরেছি!', 'I got it!') + '</button>' +
      '<button class="btn" data-next>➡️ ' + t('পরের ধাঁধা', 'Next riddle') + '</button></div>' +
      '<div class="dots"></div>' +
      '<p class="block-en" style="margin-top:16px;color:var(--muted);font-size:.9rem">' +
      t('আগে নিজে ভাবো, তারপর ইঙ্গিত দেখো। নিজে পারলে "আমি পেরেছি!" চাপো — তারা পাবে।', 'Think first, then peek at the hint. If you solve it yourself, tap "I got it!" for a star.') + '</p></div>');

    const card = el.querySelector('.riddle');
    const out = card.querySelector('[data-out]');

    function paint() {
      const i = order[pos], r = list[i];
      card.querySelector('[data-e]').textContent = '❓';
      card.querySelector('[data-t]').innerHTML = t(r.bn, r.en);
      out.innerHTML = '';
      card.querySelector('[data-got]').disabled = !!solved[i];
      const done = Object.keys(solved).length;
      card.querySelector('[data-c]').innerHTML = '🧩 ' + K.n(pos + 1) + '/' + K.n(list.length) + ' · ✅ ' + t('সমাধান', 'Solved') + ' ' + K.n(done);
      card.querySelector('.dots').innerHTML = order.map((ri, p) =>
        '<button data-p="' + p + '" class="' + (solved[ri] ? 'solved ' : '') + (p === pos ? 'cur' : '') + '" aria-label="' + (p + 1) + '">' + (solved[ri] ? '✓' : '') + '</button>').join('');
    }
    function show(kind) {
      const r = list[order[pos]];
      if (kind === 'ans') card.querySelector('[data-e]').textContent = r.e;
      out.innerHTML = kind === 'hint'
        ? '<div class="reveal hint">💡 ' + t(r.hBn, r.hEn) + '</div>'
        : '<div class="reveal ans">' + r.e + ' ' + t(r.aBn, r.aEn) + '</div>';
    }
    card.querySelector('[data-hint]').addEventListener('click', () => show('hint'));
    card.querySelector('[data-ans]').addEventListener('click', () => show('ans'));
    card.querySelector('[data-got]').addEventListener('click', () => {
      const i = order[pos];
      if (solved[i]) return;
      solved[i] = 1;
      K.setJSON('solved-' + key, solved);
      K.addStars(1);
      if (Object.keys(solved).length === list.length) K.celebrate();
      paint(); show('ans');
    });
    card.querySelector('[data-next]').addEventListener('click', () => { pos = (pos + 1) % list.length; paint(); });
    card.querySelector('.dots').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      pos = +b.dataset.p; paint();
    });
    paint();
  }

  K.register({
    id: 'dhadha', group: 'dhadha', icon: '🧩', bn: 'মজার ধাঁধা', en: 'Fun riddles',
    descBn: 'বাংলার মজার ছড়া-ধাঁধা', descEn: 'Classic Bangla riddles',
    render(el) {
      el.innerHTML = K.head('🧩', 'মজার ধাঁধা', 'Fun riddles',
        'দাদু-দাদির মুখে শোনা পুরোনো ধাঁধা আর কিছু নতুন। বলো তো দেখি, কী?', "Old riddles grandparents love, plus a few new ones. Can you guess what it is?");
      riddlePage(el, CLASSIC, 'dhadha');
    }
  });

  K.register({
    id: 'logic', group: 'dhadha', icon: '🤔', bn: 'অংক ও বুদ্ধির ধাঁধা', en: 'Number & logic riddles',
    descBn: 'একটু ভাবলেই মিলবে!', descEn: 'A little thinking cracks them!',
    render(el) {
      el.innerHTML = K.head('🤔', 'অংক ও বুদ্ধির ধাঁধা', 'Number & logic riddles',
        'কিছু ধাঁধায় অংক লাগে, কিছুতে শুধু মনোযোগ। প্রশ্নটা ধীরে ধীরে দুবার পড়ো!', 'Some need math, some just need attention. Read each one slowly, twice!');
      riddlePage(el, LOGIC, 'logic');
    }
  });
})(window.Kids);
