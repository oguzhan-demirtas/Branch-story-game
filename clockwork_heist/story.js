const STORY_THEME = {
  title: 'CLOCKWORK HEIST',
  sub: 'SKY CASINO · STEAMPUNK CAPER',
  emoji: '🎩',
  accent: '90, 220, 210',
  accentHex: '#5adcd2',
  accent2: '#ffd166',
  bgFrom: '#071515',
  bgMid: '#102626',
  bgTo: '#061010',
  dialogBg: 'rgba(6, 18, 18, 0.94)',
  dialogBorder: 'rgba(90, 220, 210, 0.26)',
  choiceBg: 'rgba(90, 220, 210, 0.08)',
  choiceBorder: 'rgba(90, 220, 210, 0.24)',
  choiceHover: 'rgba(90, 220, 210, 0.2)',
  choiceText: '#dcfff8',
  statColor: '#b7fff4',
  textPrimary: '#ebfffb',
  textSecondary: '#acd8d2'
};

const STORY_STATS = [
  { key: 'nerve', icon: '🎲', label: 'Nerve' },
  { key: 'style', icon: '✨', label: 'Style' },
  { key: 'wit', icon: '🛠️', label: 'Wit' },
  { key: 'trust', icon: '🤝', label: 'Trust' }
];

const allScenes = {
  en: {
    S1: {
      text: `Midnight over Brasshaven.\n\nThe floating casino train Aurora Regal cuts through the clouds like a golden rumor. Inside its vault ticks the Clockwork Heart, a device worth enough to erase half the city's debts.\n\nYour crew waits for your call. One perfect entry point. Three beautiful mistakes to choose from.`,
      choices: [
        { text: 'Board as the headline lounge singer', next: 'S2_STAGE', effect: { style: 1 } },
        { text: 'Crawl in through the maintenance spine', next: 'S2_ENGINE', effect: { wit: 1 } },
        { text: 'Glide onto the roof with magnetic boots', next: 'S2_ROOF', effect: { nerve: 1 } }
      ]
    },
    S2_STAGE: {
      text: `The ballroom applauds as you step beneath a rain of electric confetti. Every noble on the train wants a spectacle. Every guard wants a reason to stop watching the doors.\n\nAcross the roulette floor, rival thief Liora raises her glass at you. That smile means she is either impressed or already stealing your plan.`,
      choices: [
        { text: 'Turn the song into a distraction for the crew', next: 'S3_CREW', effect: { style: 1, trust: 1 } },
        { text: 'Flirt your way to Liora\'s table', next: 'S3_SKYLOUNGE', effect: { style: 1 } },
        { text: 'Slip backstage to find the vault map', next: 'S3_MAP', effect: { wit: 1 } }
      ]
    },
    S2_ENGINE: {
      text: `You drop into the brass maintenance spine where pipes hiss like angry snakes. The whole train hums around you.\n\nA junior mechanic catches sight of you, freezes, and then whispers, \"If you're here for the Heart, take the ledger too. My family is in it.\"`,
      choices: [
        { text: 'Promise to steal the debt ledger as well', next: 'S3_CREW', effect: { trust: 1 } },
        { text: 'Ask for a schematic of the vault', next: 'S3_MAP', effect: { wit: 1 } },
        { text: 'Climb straight toward the core chamber', next: 'S3_VAULT', effect: { nerve: 1 } }
      ]
    },
    S2_ROOF: {
      text: `Wind hammers your coat as you land on the glass roof. Through it you see chandeliers, card sharks, and one woman in silver laughing at a joke she definitely told herself.\n\nLiora again. Apparently the sky has decided tonight should be competitive.`,
      choices: [
        { text: 'Crash through and make an unforgettable entrance', next: 'LOOP_1', effect: { nerve: 1 } },
        { text: 'Shadow Liora to see where she is going', next: 'S3_SKYLOUNGE', effect: { trust: 1 } },
        { text: 'Cut into the observation hatch above the vault', next: 'S3_VAULT', effect: { wit: 1 } }
      ]
    },
    S3_MAP: {
      text: `Behind the stage curtains you find a conductor's planning wall: patrol routes, guest lists, and a tiny brass key pinned beside a sketch of the vault.\n\nThe Heart is not just locked. It is listening. The wrong rhythm triggers an alarm across the whole train.`,
      choices: [
        { text: 'Memorize the rhythm puzzle and head for the core', next: 'S4_FINAL', effect: { wit: 1 } },
        { text: 'Take the key and bring the crew in', next: 'S3_CREW', effect: { trust: 1 } },
        { text: 'Take the map to Liora and make a deal', next: 'S3_SKYLOUNGE', effect: { style: 1 } }
      ]
    },
    S3_CREW: {
      text: `Your crew converges in the dining car: a pickpocket nun, a retired boxer, two twin card cheats, and one terrified mechanic with hope in his eyes.\n\nFor a moment the train feels less like a target and more like a promise.`,
      choices: [
        { text: 'Split the team and hit the ledger and Heart together', next: 'S4_FINAL', effect: { trust: 1, wit: 1 } },
        { text: 'Send everyone for the ledger while you chase the Heart alone', next: 'S3_VAULT', effect: { nerve: 1 } },
        { text: 'Invite Liora in and make it one impossible crew', next: 'S3_SKYLOUNGE', effect: { style: 1, trust: 1 } }
      ]
    },
    S3_SKYLOUNGE: {
      text: `The sky lounge glows sapphire and gold. Liora waits by the panoramic glass, one hand on a champagne flute, the other on a pistol she is not pointing at you. Yet.\n\n\"We can ruin each other,\" she says, \"or we can become a story people tell badly for fifty years.\"`,
      choices: [
        { text: 'Trust Liora and merge the plans', next: 'S4_FINAL', effect: { trust: 1, style: 1 } },
        { text: 'Kiss her, then steal her vault token', next: 'S3_VAULT', effect: { style: 1, nerve: 1 } },
        { text: 'Refuse. This job needs fewer wildcards.', next: 'S4_FINAL', effect: { wit: 1 } }
      ]
    },
    S3_VAULT: {
      text: `You reach the vault carriage. The Clockwork Heart spins in a cradle of blue light, each turn powering the train and every debt contract sold aboard it.\n\nSteal it, and the casino stalls in the sky. Leave it, and the city keeps choking on numbers.`,
      choices: [
        { text: 'Take only the Heart and run', next: 'ENDING_GOLDEN_BLAST', effect: { nerve: 1 } },
        { text: 'Rewire it so the debts collapse with it', next: 'S4_FINAL', effect: { wit: 1, trust: 1 } },
        { text: 'Wait for the others and do this right', next: 'S4_FINAL', effect: { trust: 1 } }
      ]
    },
    S4_FINAL: {
      text: `Alarm bells begin to chirp as the train enters a storm bank. Lightning frames the vault windows in white.\n\nThe Heart hums faster. Liora and your crew arrive from opposite doors. The conductor levels a cane-sword at all of you and smiles like a man who has practiced losing stylishly.\n\nYou have seconds to decide what this heist really steals.`,
      choices: [
        { text: 'Broadcast the debt ledger and free the city', next: 'ENDING_LEGEND', effect: { trust: 1, wit: 1 } },
        { text: 'Escape with Liora and the Heart into the storm', next: 'ENDING_SKY_COUPLE', effect: { style: 1, nerve: 1 } },
        { text: 'Grab the gold, the Heart, and whatever survives the fall', next: 'ENDING_GOLDEN_BLAST', effect: { nerve: 1 } }
      ]
    },
    ENDING_LEGEND: {
      ending: true,
      title: 'ENDING: CITY OF OPEN LEDGERS',
      text: `You turn the heist into a confession. The debt ledger spills across every screen in Brasshaven, exposing the nobles who built fortunes by keeping the sky itself expensive.\n\nWhen the Aurora Regal docks, riots have already become celebrations. People burn contracts in the street and dance in the sparks.\n\nThe Clockwork Heart goes missing in the chaos, which is exactly how legends prefer to travel.`,
      sub: 'Best ending. You steal hope and leave the city lighter than you found it.'
    },
    ENDING_SKY_COUPLE: {
      ending: true,
      title: 'ENDING: TWO THIEVES AND A HORIZON',
      text: `You and Liora leap from the vault car as the storm opens below. Magnetic gliders bloom. The Heart burns blue between you like a second moon.\n\nThe city wakes to rumors: two silhouettes over the harbor, laughing while the richest train in the sky screams behind them.\n\nYou never stop stealing after that. You just get pickier about what deserves to be taken.`,
      sub: 'Romantic ending. The score is real, but the partner is the real prize.'
    },
    ENDING_GOLDEN_BLAST: {
      ending: true,
      title: 'ENDING: GOLDEN BLAST',
      text: `You choose speed over mercy. The Heart tears free, the train lurches, and every chandelier on board becomes a falling star.\n\nYou escape rich. Very rich.\n\nBut Brasshaven remembers the fire in the clouds longer than it remembers your style. Every coin in your pocket ticks like a tiny guilty clock.`,
      sub: 'Dark ending. You win the loot and lose the shape of the dream.'
    },
    LOOP_1: {
      text: `You kick through the glass roof, stick the landing for half a second, then skid across a roulette table and directly into three extremely offended guards.\n\nSomeone in the crowd applauds. Honestly, fair.\n\nYour crew drags you out through the kitchen lift and suggests trying again with slightly less theater.`,
      choices: [
        { text: 'Reset the heist', next: 'S1', effect: {}, loop: true }
      ]
    }
  },
  tr: {
    S1: {
      text: `Brasshaven üzerinde gece yarısı.\n\nUçan kumarhane treni Aurora Regal, bulutları altın bir söylenti gibi yararak ilerliyor. Mahzeninde, şehrin borçlarının yarısını silecek kadar değerli bir aygıt dönüyor: Saatyürek.\n\nEkip senden işaret bekliyor. Tek kusursuz giriş. Seçebileceğin üç güzel hata.`,
      choices: [
        { text: 'Başrol şarkıcısı kılığında bin', next: 'S2_STAGE', effect: { style: 1 } },
        { text: 'Bakım omurgasından sürünerek gir', next: 'S2_ENGINE', effect: { wit: 1 } },
        { text: 'Manyetik çizmelerle çatıya süzül', next: 'S2_ROOF', effect: { nerve: 1 } }
      ]
    },
    S2_STAGE: {
      text: `Elektrikli konfeti yağmurunun altında sahneye çıkarken balo salonu alkışa boğuluyor. Trendeki her soylu gösteri istiyor. Her muhafız ise kapılardan gözünü ayırmak için bir sebep.\n\nRulet masasının ötesinde rakip hırsız Liora kadehini sana kaldırıyor. O gülümseme ya senden etkilendiği ya da planını çoktan çaldığı anlamına geliyor.`,
      choices: [
        { text: 'Şarkıyı ekip için bir dikkat dağıtmaya çevir', next: 'S3_CREW', effect: { style: 1, trust: 1 } },
        { text: 'Liora\'nın masasına kadar flört ederek ilerle', next: 'S3_SKYLOUNGE', effect: { style: 1 } },
        { text: 'Sahne arkasına süzülüp mahzen planını bul', next: 'S3_MAP', effect: { wit: 1 } }
      ]
    },
    S2_ENGINE: {
      text: `Pirincin ve buharın içinden geçen bakım omurgasına düşüyorsun; borular kızgın yılanlar gibi tıslıyor. Tüm tren etrafında uğulduyor.\n\nGenç bir makinist seni görüyor, donuyor ve sonra fısıldıyor: \"Saatyürek için geldiysen defteri de al. Ailem onun içinde.\"`,
      choices: [
        { text: 'Borç defterini de çalacağına söz ver', next: 'S3_CREW', effect: { trust: 1 } },
        { text: 'Mahzen şemasını iste', next: 'S3_MAP', effect: { wit: 1 } },
        { text: 'Doğrudan çekirdek bölmeye tırman', next: 'S3_VAULT', effect: { nerve: 1 } }
      ]
    },
    S2_ROOF: {
      text: `Cam çatıya iner inmez rüzgâr ceketine çarpıyor. Aşağıda avizeleri, kart köpekbalıklarını ve kesinlikle kendi anlattığı şakaya gülen gümüş giysili bir kadını görüyorsun.\n\nLiora yine. Görünüşe göre gökyüzü bu geceyi rekabetçi geçirmek istiyor.`,
      choices: [
        { text: 'Camı kırıp unutulmaz bir giriş yap', next: 'LOOP_1', effect: { nerve: 1 } },
        { text: 'Nereye gittiğini görmek için Liora\'yı izle', next: 'S3_SKYLOUNGE', effect: { trust: 1 } },
        { text: 'Mahzenin üstündeki gözlem kapağını kes', next: 'S3_VAULT', effect: { wit: 1 } }
      ]
    },
    S3_MAP: {
      text: `Sahne perdesinin arkasında kondüktörün planlama duvarını buluyorsun: devriye rotaları, konuk listeleri ve mahzen çiziminin yanına iğnelenmiş küçük pirinç bir anahtar.\n\nSaatyürek sadece kilitli değil. Dinliyor. Yanlış ritim tüm trende alarmı tetikliyor.`,
      choices: [
        { text: 'Ritim bulmacasını ezberleyip çekirdeğe git', next: 'S4_FINAL', effect: { wit: 1 } },
        { text: 'Anahtarı alıp ekibi içeri çağır', next: 'S3_CREW', effect: { trust: 1 } },
        { text: 'Planı Liora\'ya götürüp anlaşma yap', next: 'S3_SKYLOUNGE', effect: { style: 1 } }
      ]
    },
    S3_CREW: {
      text: `Ekip yemek vagonunda birleşiyor: yankesici bir rahibe, emekli bir boksör, ikiz kartbazlar ve gözlerinde umut taşıyan korkmuş bir makinist.\n\nBir anlığına tren bir hedeften çok bir vaade benziyor.`,
      choices: [
        { text: 'Ekibi böl ve defter ile Kalp\'e aynı anda vur', next: 'S4_FINAL', effect: { trust: 1, wit: 1 } },
        { text: 'Herkesi deftere yolla, Kalp\'in peşine yalnız git', next: 'S3_VAULT', effect: { nerve: 1 } },
        { text: 'Liora\'yı da çağır ve ekibi imkânsız hale getir', next: 'S3_SKYLOUNGE', effect: { style: 1, trust: 1 } }
      ]
    },
    S3_SKYLOUNGE: {
      text: `Gökyüzü salonu safir ve altın ışıkla parlıyor. Liora panoramik camın önünde bekliyor; bir eli şampanya kadehinde, diğer eli sana henüz doğrultmadığı tabancada.\n\n\"Birbirimizi batırabiliriz,\" diyor, \"ya da elli yıl boyunca insanların yanlış anlattığı bir hikâyeye dönüşebiliriz.\"`,
      choices: [
        { text: 'Liora\'ya güven ve planları birleştir', next: 'S4_FINAL', effect: { trust: 1, style: 1 } },
        { text: 'Onu öp, sonra mahzen jetonunu çal', next: 'S3_VAULT', effect: { style: 1, nerve: 1 } },
        { text: 'Reddet. Bu iş daha az bilinmez ister.', next: 'S4_FINAL', effect: { wit: 1 } }
      ]
    },
    S3_VAULT: {
      text: `Mahzen vagonuna ulaşıyorsun. Saatyürek mavi bir ışık beşiğinde dönüyor; her hareketi hem treni hem de gemide satılan her borç sözleşmesini besliyor.\n\nOnu çalarsan kumarhane gökte duraksar. Bırakırsan şehir rakamların içinde boğulmaya devam eder.`,
      choices: [
        { text: 'Sadece Kalp\'i al ve kaç', next: 'ENDING_GOLDEN_BLAST', effect: { nerve: 1 } },
        { text: 'Yeniden bağla ve borçları onunla birlikte çökert', next: 'S4_FINAL', effect: { wit: 1, trust: 1 } },
        { text: 'Diğerlerini bekle ve bunu doğru yap', next: 'S4_FINAL', effect: { trust: 1 } }
      ]
    },
    S4_FINAL: {
      text: `Tren fırtına bulutlarına girerken alarm çanları ötüşmeye başlıyor. Şimşek, mahzen camlarını beyaza boyuyor.\n\nKalp daha hızlı uğulduyor. Liora ve ekibin zıt kapılardan geliyor. Kondüktör baston-kılıcını size doğrultup kaybetmeyi bile şık göstermeyi bilen bir adam gibi gülümsüyor.\n\nBu soygunun gerçekte ne çaldığına karar vermek için saniyelerin var.`,
      choices: [
        { text: 'Borç defterini yayınla ve şehri özgür bırak', next: 'ENDING_LEGEND', effect: { trust: 1, wit: 1 } },
        { text: 'Liora ile birlikte Kalp\'le fırtınaya kaç', next: 'ENDING_SKY_COUPLE', effect: { style: 1, nerve: 1 } },
        { text: 'Altını, Kalp\'i ve düşüşten kurtulacak her şeyi kap', next: 'ENDING_GOLDEN_BLAST', effect: { nerve: 1 } }
      ]
    },
    ENDING_LEGEND: {
      ending: true,
      title: 'SON: AÇIK DEFTERLER ŞEHRİ',
      text: `Soygunu bir itirafa çeviriyorsun. Borç defteri Brasshaven\'deki tüm ekranlara yayılıyor ve gökyüzünü bile pahalı tutarak servet yapan soyluları ifşa ediyor.\n\nAurora Regal limana yanaştığında isyanlar çoktan kutlamaya dönüşmüş oluyor. İnsanlar sokaklarda kontrat yakıp kıvılcımlar arasında dans ediyor.\n\nSaatyürek ise kargaşada kayboluyor; efsaneler zaten en çok böyle seyahat etmeyi sever.`,
      sub: 'En iyi son. Umudu çalıyor ve şehri bulduğundan daha hafif bırakıyorsun.'
    },
    ENDING_SKY_COUPLE: {
      ending: true,
      title: 'SON: İKİ HIRSIZ VE UFUK',
      text: `Sen ve Liora mahzen vagonundan birlikte atlıyorsunuz; aşağıda fırtına açılıyor. Manyetik planörler çiçek gibi açılıyor. Aranızda yanan Saatyürek ikinci bir ay gibi parlıyor.\n\nŞehir sabah söylentilerle uyanıyor: limanın üzerinde iki siluet, arkalarında göğün en zengin trenini çığlık atarken kahkahalar atıyor.\n\nBir daha hırsızlığı bırakmıyorsunuz. Sadece neyin alınmaya değer olduğu konusunda çok daha seçici oluyorsunuz.`,
      sub: 'Romantik son. Büyük vurgun gerçek, ama asıl ödül yanındaki kişi.'
    },
    ENDING_GOLDEN_BLAST: {
      ending: true,
      title: 'SON: ALTIN PATLAMA',
      text: `Merhametten hızlı olmayı seçiyorsun. Kalp yuvasından kopuyor, tren yalpalıyor ve her avize düşen bir yıldıza dönüşüyor.\n\nKaçıyorsun. Hem de çok zengin olarak.\n\nAma Brasshaven bulutlardaki yangını, senin tarzını hatırladığından daha uzun süre hatırlıyor. Cebindeki her madeni para küçük suçlu saatler gibi tıklıyor.`,
      sub: 'Karanlık son. Ganimeti kazanıyor, ama rüyanın şeklini kaybediyorsun.'
    },
    LOOP_1: {
      text: `Cam çatıyı tekmeyle kırıyor, yarım saniyeliğine kusursuz iniş yapıyor, sonra rulet masasının üstünde kayıp üç son derece alınmış muhafızın kucağına düşüyorsun.\n\nKalabalıktan biri alkışlıyor. Dürüst olmak gerekirse haklı.\n\nEkip seni mutfak asansöründen dışarı çekip bu kez biraz daha az tiyatroyla denemeni öneriyor.`,
      choices: [
        { text: 'Soygunu sıfırla', next: 'S1', effect: {}, loop: true }
      ]
    }
  }
};

const state = {
  stats:        {},          // dinamik, STORY_STATS'tan doldurulur
  loopCount:    0,
  currentScene: "S1",
  language:     "en",
  sceneHistory: [],          // geri alma iÃ§in
  totalScenes:  0,
  ambience:     null,
  volume:       0.7,
  isMuted:      false
};
 
// â”€â”€ TEMA UYGULA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function applyTheme() {
  if (typeof STORY_THEME === 'undefined') return;
  const r = document.documentElement;
  if (STORY_THEME.accent)        r.style.setProperty('--accent',        STORY_THEME.accent);
  if (STORY_THEME.accentHex)     r.style.setProperty('--accent-hex',    STORY_THEME.accentHex);
  if (STORY_THEME.accent2)       r.style.setProperty('--accent-2',      STORY_THEME.accent2);
  if (STORY_THEME.bgFrom)        r.style.setProperty('--bg-from',       STORY_THEME.bgFrom);
  if (STORY_THEME.bgMid)         r.style.setProperty('--bg-mid',        STORY_THEME.bgMid);
  if (STORY_THEME.bgTo)          r.style.setProperty('--bg-to',         STORY_THEME.bgTo);
  if (STORY_THEME.dialogBg)      r.style.setProperty('--dialog-bg',     STORY_THEME.dialogBg);
  if (STORY_THEME.dialogBorder)  r.style.setProperty('--dialog-border', STORY_THEME.dialogBorder);
  if (STORY_THEME.choiceBg)      r.style.setProperty('--choice-bg',     STORY_THEME.choiceBg);
  if (STORY_THEME.choiceBorder)  r.style.setProperty('--choice-border', STORY_THEME.choiceBorder);
  if (STORY_THEME.choiceHover)   r.style.setProperty('--choice-hover',  STORY_THEME.choiceHover);
  if (STORY_THEME.choiceText)    r.style.setProperty('--choice-text',   STORY_THEME.choiceText);
  if (STORY_THEME.statColor)     r.style.setProperty('--stat-color',    STORY_THEME.statColor);
  if (STORY_THEME.textPrimary)   r.style.setProperty('--text-primary',  STORY_THEME.textPrimary);
  if (STORY_THEME.textSecondary) r.style.setProperty('--text-secondary',STORY_THEME.textSecondary);
 
  // BaÅŸlÄ±k barÄ±nÄ± doldur
  const titleBar = document.getElementById('story-title-bar');
  if (titleBar && STORY_THEME.title) titleBar.textContent = STORY_THEME.title;
 
  // Sayfa baÅŸlÄ±ÄŸÄ±
  if (STORY_THEME.title) document.title = STORY_THEME.title + ' | Oak Stories';
}
 
// â”€â”€ STAT SÄ°STEMÄ° â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function initStats() {
  if (typeof STORY_STATS === 'undefined') return;
  STORY_STATS.forEach(s => { state.stats[s.key] = 0; });
  renderStats();
}
 
function renderStats() {
  const row = document.getElementById('stats-row');
  if (!row || typeof STORY_STATS === 'undefined') return;
  row.innerHTML = STORY_STATS.map(s => `
    <div class="stat-chip">
      <span>${s.icon}</span>
      <span>${s.label}</span>
      <span class="stat-val" id="stat-${s.key}">0</span>
    </div>
  `).join('');
}
 
function updateStats() {
  if (typeof STORY_STATS === 'undefined') return;
  STORY_STATS.forEach(s => {
    const el = document.getElementById(`stat-${s.key}`);
    if (el) el.textContent = state.stats[s.key] || 0;
  });
  // Loop badge
  const loopBadge = document.getElementById('loop-badge');
  if (loopBadge) loopBadge.textContent = `LOOP Ã— ${state.loopCount}`;
}
 
function applyEffect(effect = {}) {
  Object.keys(effect).forEach(key => {
    if (state.stats[key] !== undefined) {
      state.stats[key] += effect[key];
    }
  });
}
 
// â”€â”€ TYPEWRITER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
let typewriterTimeout = null;
let isTyping = false;
let currentFullText = '';
let typeCallback = null;
const AUDIO_STORAGE_KEY = 'oak_story_volume';
const AUDIO_MUTE_KEY = 'oak_story_muted';
 
// Ses: Web Audio API ile, harici dosya gerektirmez
let audioCtx = null;
let masterGain = null;
function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function getMasterGain() {
  const ctx = getAudioCtx();
  if (!masterGain) {
    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(state.isMuted ? 0.0001 : Math.max(state.volume, 0.0001), ctx.currentTime);
    masterGain.connect(ctx.destination);
  }
  return masterGain;
}

function loadAudioPreferences() {
  const savedVolume = parseFloat(localStorage.getItem(AUDIO_STORAGE_KEY) || '0.7');
  const savedMuted = localStorage.getItem(AUDIO_MUTE_KEY) === 'true';
  if (!Number.isNaN(savedVolume)) state.volume = Math.min(1, Math.max(0, savedVolume));
  state.isMuted = savedMuted;
}

function syncAudioUI() {
  const slider = document.getElementById('audio-slider');
  const toggle = document.getElementById('audio-toggle');
  if (slider) slider.value = String(Math.round(state.volume * 100));
  if (toggle) toggle.textContent = state.isMuted || state.volume === 0 ? 'Sound Off' : `Sound ${Math.round(state.volume * 100)}%`;
}

function applyVolume() {
  const ctx = getAudioCtx();
  const output = getMasterGain();
  const target = state.isMuted || state.volume === 0 ? 0.0001 : state.volume;
  output.gain.cancelScheduledValues(ctx.currentTime);
  output.gain.setTargetAtTime(target, ctx.currentTime, 0.02);
  localStorage.setItem(AUDIO_STORAGE_KEY, String(state.volume));
  localStorage.setItem(AUDIO_MUTE_KEY, String(state.isMuted));
  syncAudioUI();
}

function ensureAudioRunning() {
  try {
    const ctx = getAudioCtx();
    if (ctx.state === 'suspended') ctx.resume();
  } catch(e) {}
}

function createNoiseSource(ctx, gainValue) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.35;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(240, ctx.currentTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(gainValue, ctx.currentTime);

  source.connect(filter);
  filter.connect(gain);

  return { source, gain };
}

function stopSceneAmbience(fade = 0.25) {
  if (!state.ambience) return;

  const ctx = getAudioCtx();
  const endAt = ctx.currentTime + fade;
  const currentGain = Math.max(state.ambience.gain.gain.value, 0.001);

  try {
    state.ambience.gain.gain.cancelScheduledValues(ctx.currentTime);
    state.ambience.gain.gain.setValueAtTime(currentGain, ctx.currentTime);
    state.ambience.gain.gain.exponentialRampToValueAtTime(0.001, endAt);
  } catch(e) {}

  const ambience = state.ambience;
  state.ambience = null;

  setTimeout(() => {
    try { ambience.oscA.stop(); } catch(e) {}
    try { ambience.oscB.stop(); } catch(e) {}
    try { ambience.noise?.source.stop(); } catch(e) {}
  }, (fade * 1000) + 100);
}

function startSceneAmbience(presetName) {
  if (!presetName) {
    stopSceneAmbience();
    return;
  }

  ensureAudioRunning();
  const ctx = getAudioCtx();
  const presets = {
    roomTone:   { typeA: 'sine',     typeB: 'triangle', freqA: 63,  freqB: 126, gain: 0.016, noise: 0.006 },
    digitalHum: { typeA: 'square',   typeB: 'triangle', freqA: 92,  freqB: 184, gain: 0.010, noise: 0.003 },
    corridor:   { typeA: 'triangle', typeB: 'sine',     freqA: 74,  freqB: 148, gain: 0.015, noise: 0.005 },
    rainDrone:  { typeA: 'sine',     typeB: 'sine',     freqA: 58,  freqB: 116, gain: 0.014, noise: 0.010 },
    memory:     { typeA: 'sawtooth', typeB: 'triangle', freqA: 84,  freqB: 168, gain: 0.009, noise: 0.004 },
    release:    { typeA: 'sine',     typeB: 'triangle', freqA: 220, freqB: 330, gain: 0.008, noise: 0.002 }
  };

  const preset = presets[presetName];
  if (!preset) return;

  stopSceneAmbience(0.12);

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.001, ctx.currentTime);
  master.gain.exponentialRampToValueAtTime(preset.gain, ctx.currentTime + 0.45);
  master.connect(getMasterGain());

  const oscA = ctx.createOscillator();
  const oscB = ctx.createOscillator();
  oscA.type = preset.typeA;
  oscB.type = preset.typeB;
  oscA.frequency.setValueAtTime(preset.freqA, ctx.currentTime);
  oscB.frequency.setValueAtTime(preset.freqB, ctx.currentTime);

  const gainA = ctx.createGain();
  const gainB = ctx.createGain();
  gainA.gain.value = 0.8;
  gainB.gain.value = 0.35;

  oscA.connect(gainA);
  oscB.connect(gainB);
  gainA.connect(master);
  gainB.connect(master);

  oscA.start();
  oscB.start();

  let noise = null;
  if (preset.noise) {
    noise = createNoiseSource(ctx, preset.noise);
    noise.gain.connect(master);
    noise.source.start();
  }

  state.ambience = { oscA, oscB, noise, gain: master };
}

function playSceneCue(cueName) {
  if (!cueName) return;

  ensureAudioRunning();

  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(getMasterGain());

    const cueMap = {
      phoneBuzz:   { type: 'square',   from: 170, to: 120, peak: 0.045, dur: 0.18 },
      doorCreak:   { type: 'sawtooth', from: 240, to: 90,  peak: 0.030, dur: 0.40 },
      whisperHit:  { type: 'triangle', from: 310, to: 180, peak: 0.028, dur: 0.26 },
      glassTap:    { type: 'sine',     from: 980, to: 780, peak: 0.020, dur: 0.08 },
      mirrorRipple:{ type: 'triangle', from: 420, to: 130, peak: 0.045, dur: 0.34 },
      memoryHit:   { type: 'sawtooth', from: 520, to: 70,  peak: 0.050, dur: 0.50 },
      rainDrop:    { type: 'sine',     from: 480, to: 220, peak: 0.022, dur: 0.14 },
      clockShift:  { type: 'triangle', from: 660, to: 520, peak: 0.024, dur: 0.28 }
    };

    const cue = cueMap[cueName];
    if (!cue) return;

    osc.type = cue.type;
    osc.frequency.setValueAtTime(cue.from, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(cue.to, ctx.currentTime + cue.dur);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(cue.peak, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + cue.dur);
    osc.start();
    osc.stop(ctx.currentTime + cue.dur + 0.02);
  } catch(e) {}
}

function playTypeClick() {
  try {
    const ctx  = getAudioCtx();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(getMasterGain());
    osc.type = 'square';
    osc.frequency.setValueAtTime(180 + Math.random() * 80, ctx.currentTime);
    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
    osc.start(); osc.stop(ctx.currentTime + 0.04);
  } catch(e) {}
}
 
function typeWriter(text, index, callback) {
  const el = document.getElementById('storyText');
  if (!el) return;
 
  isTyping = true;
  currentFullText = text;
  typeCallback = callback;
 
  if (index < text.length) {
    el.textContent += text.charAt(index);
    // Her 3 karakterde bir ses
    if (index % 3 === 0) playTypeClick();
    typewriterTimeout = setTimeout(() => typeWriter(text, index + 1, callback), 28);
  } else {
    isTyping = false;
    if (callback) callback();
  }
}
 
// TÄ±klama ile hÄ±zlÄ± tamamla
function skipTypewriter() {
  if (!isTyping) return;
  clearTimeout(typewriterTimeout);
  isTyping = false;
  const el = document.getElementById('storyText');
  if (el) el.textContent = currentFullText;
  if (typeCallback) typeCallback();
  typeCallback = null;
}
 
// â”€â”€ SAHNE EFEKTI â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function triggerEffect(effectName) {
  if (!effectName) return;
  const el = document.getElementById('scene-effect');
  if (!el) return;
  el.className = 'scene-effect ' + effectName;
  setTimeout(() => { el.className = 'scene-effect'; }, 700);
}

function applyScenePresentation(scene) {
  const bubbleEl = document.getElementById('dialog-bubble');
  const speakerEl = document.getElementById('speaker-name');
  const textEl = document.getElementById('storyText');
  const portraitCard = document.getElementById('portrait-card');
  const portraitInitial = document.getElementById('portrait-initial');
  const portraitRole = document.getElementById('portrait-role');
  const portraitMood = document.getElementById('portrait-mood');
  const visualTitle = document.getElementById('visual-title');
  const visualSub = document.getElementById('visual-sub');
  const style = scene.bubbleStyle || 'neutral';

  if (bubbleEl) bubbleEl.className = `dialog-bubble ${style}`;
  if (speakerEl) speakerEl.className = `speaker-name ${style}`;
  if (textEl) textEl.className = `story-text ${style}`;

  if (speakerEl) {
    if (scene.speaker) {
      speakerEl.style.display = 'block';
      speakerEl.textContent = scene.speaker;
    } else {
      speakerEl.style.display = 'none';
      speakerEl.textContent = '';
    }
  }

  if (portraitCard) {
    if (scene.portrait) {
      portraitCard.style.display = 'block';
      if (portraitInitial) portraitInitial.textContent = scene.portrait.initial || '?';
      if (portraitRole) portraitRole.textContent = scene.portrait.role || 'Presence';
      if (portraitMood) portraitMood.textContent = scene.portrait.mood || 'Watching';
    } else {
      portraitCard.style.display = 'none';
    }
  }

  if (visualTitle) {
    visualTitle.textContent = scene.speaker || (scene.ending ? 'Final Choice' : '23:59');
  }

  if (visualSub) {
    if (scene.portrait?.mood) {
      visualSub.textContent = scene.portrait.mood;
    } else if (scene.ending) {
      visualSub.textContent = scene.sub || 'The night reaches its answer.';
    } else {
      visualSub.textContent = 'The empty side of the screen is reserved for atmosphere, characters, and tension.';
    }
  }

  const backdrop = document.getElementById('scene-backdrop');
  if (backdrop) {
    if (scene.backdrop) {
      backdrop.style.backgroundImage = scene.backdrop;
      backdrop.classList.add('visible');
    } else if (scene.bg) {
      backdrop.style.backgroundImage = `url(${scene.bg})`;
      backdrop.classList.add('visible');
    } else {
      backdrop.style.backgroundImage = 'none';
      backdrop.classList.remove('visible');
    }
  }

  startSceneAmbience(scene.ambience || null);
  playSceneCue(scene.cue || null);
}
 
// â”€â”€ Ä°LERLEME Ã‡UBUÄU â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function updateProgress() {
  const fill = document.getElementById('progress-fill');
  if (!fill || !state.totalScenes) return;
  const pct = Math.min(100, (state.sceneHistory.length / state.totalScenes) * 100);
  fill.style.width = pct + '%';
}
 
// â”€â”€ SAHNE RENDER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function renderScene(sceneKey) {
  clearTimeout(typewriterTimeout);
  isTyping = false;
 
  state.currentScene = sceneKey;
  const lang  = state.language;
  const scene = allScenes[lang] && allScenes[lang][sceneKey];
  if (!scene) { console.error('Sahne bulunamadÄ±:', sceneKey, lang); return; }
 
  // GeÃ§miÅŸe ekle
  if (!state.sceneHistory.includes(sceneKey)) {
    state.sceneHistory.push(sceneKey);
  }
  updateProgress();
 
  // Sahne etiketi
  const sceneIdEl = document.getElementById('scene-id-text');
  if (sceneIdEl) sceneIdEl.textContent = sceneKey.replace(/_/g, ' ');

  applyScenePresentation(scene);
 
  // Ekran efekti
  if (scene.effect) triggerEffect(scene.effect);
 
  // SeÃ§enekleri temizle, metni sÄ±fÄ±rla
  const choicesEl  = document.getElementById('choices');
  const storyTextEl= document.getElementById('storyText');
  const continueHint = document.getElementById('continue-hint');
  if (choicesEl)   choicesEl.innerHTML   = '';
  if (storyTextEl) storyTextEl.textContent = '';
  if (continueHint) continueHint.style.display = 'none';
 
  // Ending mi?
  if (scene.ending) {
    typeWriter(scene.text, 0, () => {
      if (storyTextEl) {
        storyTextEl.innerHTML =
          `<div class="ending-title">${scene.title}</div>` +
          scene.text.replace(/\n/g,'<br>') +
          `<div class="ending-sub">${scene.sub || ''}</div>`;
      }
      if (continueHint) continueHint.style.display = 'none';
      // Restart butonu belirginleÅŸsin
      const rb = document.getElementById('restartBtn');
      if (rb) rb.style.opacity = '1';
    });
    return;
  }
 
  // Normal sahne â€” typewriter biter bitmez seÃ§enekler gelir
  typeWriter(scene.text, 0, () => {
    if (continueHint) continueHint.style.display = 'block';
    renderChoices(scene.choices || []);
  });
 
  updateStats();
}
 
// â”€â”€ SEÃ‡ENEKLERÄ° RENDER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function renderChoices(choices) {
  const el = document.getElementById('choices');
  if (!el) return;
  el.innerHTML = '';
 
  choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerHTML = `<span class="choice-num">${String.fromCharCode(65+i)}.</span>${choice.text}`;
 
    btn.onclick = () => {
      applyEffect(choice.effect || {});
      if (choice.loop) {
        state.loopCount++;
        updateLoopBadge();
      }
      updateStats();
 
      // SeÃ§im ses efekti
      try {
        const ctx  = getAudioCtx();
        const osc  = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(getMasterGain());
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + .12);
        gain.gain.setValueAtTime(.07, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .15);
        osc.start(); osc.stop(ctx.currentTime + .15);
      } catch(e) {}
 
      renderScene(choice.next);
    };
 
    el.appendChild(btn);
  });
 
  // Klavye kÄ±sayollarÄ±: A, B, C, D
  document.onkeydown = (e) => {
    const idx = e.key.toUpperCase().charCodeAt(0) - 65;
    const btns = document.querySelectorAll('.choice-btn');
    if (idx >= 0 && idx < btns.length) btns[idx].click();
    if (e.key === 'Enter' || e.key === ' ') skipTypewriter();
  };
}
 
// â”€â”€ LOOP BADGE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function updateLoopBadge() {
  let badge = document.getElementById('loop-badge');
  if (!badge && state.loopCount > 0) {
    badge = document.createElement('div');
    badge.id = 'loop-badge';
    badge.className = 'loop-badge';
    document.body.appendChild(badge);
  }
  if (badge) badge.textContent = `LOOP Ã— ${state.loopCount}`;
}
 
// â”€â”€ DÄ°L SEÃ‡Ä°CÄ° â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function setLanguage(lang) {
  state.language = lang;
  const el = document.getElementById('language-select');
  if (el) el.style.display = 'none';
  restartStory();
}
 
function showLanguageSelector() {
  let el = document.getElementById('language-select');
  if (!el) {
    el = document.createElement('div');
    el.id = 'language-select';
    el.style.cssText = [
      'position:fixed','top:0','left:0','width:100%','height:100%',
      'display:flex','flex-direction:column',
      'align-items:center','justify-content:center',
      'z-index:9999','gap:24px',
      `background: linear-gradient(160deg, ${
        (typeof STORY_THEME !== 'undefined' && STORY_THEME.bgFrom) || '#0a0612'
      } 0%, ${
        (typeof STORY_THEME !== 'undefined' && STORY_THEME.bgTo) || '#08051a'
      } 100%)`
    ].join(';');
 
    const accentHex = (typeof STORY_THEME !== 'undefined' && STORY_THEME.accentHex) || '#b464ff';
    const accent2   = (typeof STORY_THEME !== 'undefined' && STORY_THEME.accent2)   || '#ff9060';
    const emoji     = (typeof STORY_THEME !== 'undefined' && STORY_THEME.emoji)     || 'ğŸ“–';
    const title     = (typeof STORY_THEME !== 'undefined' && STORY_THEME.title)     || 'Oak Stories';
    const sub       = (typeof STORY_THEME !== 'undefined' && STORY_THEME.sub)       || '';
 
    el.innerHTML = `
      <div style="text-align:center;">
        <div style="font-size:56px;margin-bottom:16px;">${emoji}</div>
        <h2 style="font-family:'Cinzel',serif;font-size:30px;letter-spacing:5px;
                   color:${accentHex};margin-bottom:8px;">${title}</h2>
        <p style="font-family:'Share Tech Mono',monospace;font-size:13px;
                  letter-spacing:3px;color:rgba(255,255,255,0.3);">${sub}</p>
      </div>
      <p style="font-size:14px;color:rgba(255,255,255,0.35);
                letter-spacing:2px;font-family:'Share Tech Mono',monospace;">
        SELECT LANGUAGE / DİL SEÇİN
      </p>
      <div style="display:flex;gap:16px;">
        <button onclick="setLanguage('en')" style="
          padding:14px 40px;border-radius:999px;cursor:none;
          background:linear-gradient(135deg,${accentHex},${accent2});
          color:#fff;font-weight:700;font-size:16px;border:none;
          letter-spacing:2px;font-family:'Cinzel',serif;
          transition:transform .15s,box-shadow .15s;
        " onmouseover="this.style.transform='scale(1.05)'"
           onmouseout="this.style.transform='scale(1)'">ENGLISH</button>
        <button onclick="setLanguage('tr')" style="
          padding:14px 40px;border-radius:999px;cursor:none;
          background:linear-gradient(135deg,${accentHex},${accent2});
          color:#fff;font-weight:700;font-size:16px;border:none;
          letter-spacing:2px;font-family:'Cinzel',serif;
          transition:transform .15s,box-shadow .15s;
        " onmouseover="this.style.transform='scale(1.05)'"
           onmouseout="this.style.transform='scale(1)'">TÜRKÇE</button>
      </div>
    `;
    document.body.appendChild(el);
  } else {
    el.style.display = 'flex';
  }
}
 
// â”€â”€ RESTART â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function restartStory() {
  clearTimeout(typewriterTimeout);
  isTyping = false;
  stopSceneAmbience(0.12);
 
  // StatlarÄ± sÄ±fÄ±rla
  if (typeof STORY_STATS !== 'undefined') {
    STORY_STATS.forEach(s => { state.stats[s.key] = 0; });
  }
  state.loopCount    = 0;
  state.currentScene = 'S1';
  state.sceneHistory = [];
 
  // Loop badge temizle
  const badge = document.getElementById('loop-badge');
  if (badge) badge.remove();
 
  // Progress sÄ±fÄ±rla
  const fill = document.getElementById('progress-fill');
  if (fill) fill.style.width = '0%';
 
  updateStats();
  renderScene('S1');
}
 
// â”€â”€ DIALOG KUTUSUNA TIKLAYINCA SKIP â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
document.addEventListener('DOMContentLoaded', () => {
  loadAudioPreferences();
  applyTheme();
  initStats();
  syncAudioUI();
 
  // Toplam sahne sayÄ±sÄ±nÄ± hesapla (ilerleme Ã§ubuÄŸu iÃ§in)
  if (typeof allScenes !== 'undefined') {
    const scenes = allScenes['en'] || allScenes['tr'] || {};
    state.totalScenes = Object.keys(scenes).filter(k =>
      !k.startsWith('ENDING') && !k.startsWith('LOOP')
    ).length;
  }
 
  const dialogBox = document.getElementById('dialog-box');
  if (dialogBox) {
    dialogBox.addEventListener('click', skipTypewriter);
  }

  const audioSlider = document.getElementById('audio-slider');
  if (audioSlider) {
    audioSlider.addEventListener('input', (e) => {
      state.volume = Number(e.target.value) / 100;
      state.isMuted = state.volume === 0;
      applyVolume();
    });
  }

  const audioToggle = document.getElementById('audio-toggle');
  if (audioToggle) {
    audioToggle.addEventListener('click', () => {
      state.isMuted = !state.isMuted;
      applyVolume();
    });
  }
 
  const rb = document.getElementById('restartBtn');
  if (rb) rb.addEventListener('click', () => {
    showLanguageSelector();
  });
 
  showLanguageSelector();
});

