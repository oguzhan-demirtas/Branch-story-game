const STORY_THEME = {
  title: 'EMBER CROWN',
  sub: 'FANTASY · ECLIPSE REBELLION',
  emoji: '👑',
  accent: '255, 140, 90',
  accentHex: '#ff8c5a',
  accent2: '#ffd166',
  bgFrom: '#1b0d0a',
  bgMid: '#2d120e',
  bgTo: '#120807',
  dialogBg: 'rgba(24, 9, 8, 0.94)',
  dialogBorder: 'rgba(255, 140, 90, 0.28)',
  choiceBg: 'rgba(255, 140, 90, 0.08)',
  choiceBorder: 'rgba(255, 140, 90, 0.24)',
  choiceHover: 'rgba(255, 140, 90, 0.2)',
  choiceText: '#ffe7d6',
  statColor: '#ffd9b8',
  textPrimary: '#fff1e8',
  textSecondary: '#d9b6a4'
};

const STORY_STATS = [
  { key: 'courage', icon: '⚔️', label: 'Courage' },
  { key: 'charm', icon: '🎭', label: 'Charm' },
  { key: 'cunning', icon: '🗝️', label: 'Cunning' },
  { key: 'hope', icon: '🔥', label: 'Hope' }
];

const allScenes = {
  en: {
    S1: {
      text: `The Eclipse Ball begins under a red moon.\n\nBelow the crystal chandeliers, nobles laugh while the city starves outside the palace walls.\n\nIn your glove rests a letter sealed with ash:\n\nTONIGHT THE CROWN BURNS OR THE CITY DOES.\n\nThree paths open before the music reaches its first crescendo.`,
      choices: [
        { text: 'Slip into the royal ballroom', next: 'S2_HALL', effect: { cunning: 1 } },
        { text: 'Follow the masked thief on the balcony', next: 'S2_THIEF', effect: { charm: 1 } },
        { text: 'Visit the imprisoned seer below the palace', next: 'S2_SEER', effect: { hope: 1 } }
      ]
    },
    S2_HALL: {
      text: `You blend with the silk and gold. At the center of the hall, a violinist misses one note on purpose.\n\nPrincess Sera. In disguise. Watching everyone.\n\nHer eyes flick to you, then to the king's chamberlain, who carries the vault key at his belt like a threat.`,
      choices: [
        { text: 'Ask Sera to trust you tonight', next: 'S3_ALLY', effect: { charm: 1, hope: 1 } },
        { text: 'Steal the chamberlain\'s key', next: 'S3_VAULT', effect: { cunning: 1 } },
        { text: 'Start a scandalous dance to distract the room', next: 'S3_BALLROOM', effect: { courage: 1 } }
      ]
    },
    S2_THIEF: {
      text: `The masked thief waits on a moonlit balcony beside a sleeping bronze drake statue.\n\n\"Name's Talin,\" he says. \"I was hired to steal the Ember Crown. You look like someone who prefers impossible plans.\"\n\nHe grins like trouble and offers you half the night.`,
      choices: [
        { text: 'Partner with Talin', next: 'S3_ALLY', effect: { charm: 1, courage: 1 } },
        { text: 'Race him across the roof to prove yourself', next: 'LOOP_1', effect: { courage: 1 } },
        { text: 'Use him to reach the vault and disappear', next: 'S3_VAULT', effect: { cunning: 1 } }
      ]
    },
    S2_SEER: {
      text: `In the undercroft, the seer sits behind silver bars, smiling as if she expected your footsteps.\n\n\"The Ember Crown does not rule the city,\" she whispers. \"It chains the dragons sleeping beneath it. Break the lie and dawn returns.\"\n\nShe offers prophecy, truth, or a prison key hidden in her sleeve.`,
      choices: [
        { text: 'Take the hidden key and free her', next: 'S3_CATACOMB', effect: { hope: 1, courage: 1 } },
        { text: 'Ask for the truest future she sees', next: 'S3_ALLY', effect: { hope: 1 } },
        { text: 'Leave with only the warning', next: 'S3_BALLROOM', effect: { cunning: 1 } }
      ]
    },
    S3_ALLY: {
      text: `Behind a velvet curtain, Princess Sera drops the disguise. Talin appears a heartbeat later, already stealing fruit from a royal plate.\n\nSera speaks first. \"The king uses the crown to keep the city frightened. Ring the bell tower, show the people the truth, and the palace falls before dawn.\"\n\nFor the first time tonight, this feels less like a heist and more like a revolution.`,
      choices: [
        { text: 'Lead the plan to the bell tower', next: 'S4_FINAL', effect: { courage: 1, hope: 1 } },
        { text: 'Take the hidden route to the vault first', next: 'S3_VAULT', effect: { cunning: 1 } },
        { text: 'Wake the dragons beneath the palace', next: 'S3_CATACOMB', effect: { hope: 1 } }
      ]
    },
    S3_BALLROOM: {
      text: `You take the floor and turn gossip into wildfire. Nobles stop laughing. Servants stop bowing. Even the musicians lean closer.\n\nOne perfect speech could split the room in half. One wrong move could hand you to the king in chains.`,
      choices: [
        { text: 'Call the king a coward in front of everyone', next: 'S4_FINAL', effect: { courage: 1 } },
        { text: 'Whisper poison into the duke\'s ear and turn court against court', next: 'ENDING_GILDED_CAGE', effect: { cunning: 1 } },
        { text: 'Use the chaos to vanish toward the vault', next: 'S3_VAULT', effect: { charm: 1 } }
      ]
    },
    S3_VAULT: {
      text: `The vault door opens with a sigh of ancient heat. Inside, the Ember Crown floats above black iron chains, glowing like a captured sunrise.\n\nTouching it would make you visible to every dragon dream still trapped beneath the palace.`,
      choices: [
        { text: 'Claim the crown for yourself', next: 'ENDING_SHADOW_RULE', effect: { courage: 1, cunning: 1 } },
        { text: 'Carry it to Sera and finish the uprising', next: 'S4_FINAL', effect: { hope: 1 } },
        { text: 'Break the chains instead of taking it', next: 'S3_CATACOMB', effect: { hope: 1, courage: 1 } }
      ]
    },
    S3_CATACOMB: {
      text: `The catacombs breathe warm air. Below the palace, dragon bones arch like cathedral windows, and in the dark waits one living ember-eyed beast.\n\nIt does not bow. It listens.\n\n\"Who speaks for the city?\" it asks.`,
      choices: [
        { text: 'Say the city speaks for itself', next: 'ENDING_REBEL_DAWN', effect: { hope: 1, courage: 1 } },
        { text: 'Offer yourself as the next ruler', next: 'ENDING_SHADOW_RULE', effect: { cunning: 1 } },
        { text: 'Ask the dragon to witness the bell tower revolt', next: 'S4_FINAL', effect: { hope: 1 } }
      ]
    },
    S4_FINAL: {
      text: `You reach the bell tower as the eclipse nears its darkest point. Below, the city waits in torchlit silence. Behind you, the king arrives with gilded guards and a smile sharpened by panic.\n\n\"One choice,\" he says. \"Rule with me, die against me, or save the city by ending this nonsense now.\"\n\nThe bells tremble overhead.`,
      choices: [
        { text: 'Ring the bells and hand the crown to Sera', next: 'ENDING_REBEL_DAWN', effect: { hope: 1, courage: 1 } },
        { text: 'Wear the crown and command fear yourself', next: 'ENDING_SHADOW_RULE', effect: { courage: 1, cunning: 1 } },
        { text: 'Force a peace deal to spare lives tonight', next: 'ENDING_GILDED_CAGE', effect: { charm: 1 } }
      ]
    },
    ENDING_REBEL_DAWN: {
      ending: true,
      title: 'ENDING: REBEL DAWN',
      text: `The bells ring. The city answers.\n\nServants throw open the gates. Soldiers lower their spears. The dragon beneath the palace rises only once, just long enough to remind the king that fear no longer belongs to him.\n\nBy sunrise, Sera stands before the people without a crown, and somehow that makes her look more royal than anyone who wore one before.\n\nYou disappear into the cheering crowd, the secret spark behind a new age.`,
      sub: 'The hopeful ending. You choose revolution over glory.'
    },
    ENDING_SHADOW_RULE: {
      ending: true,
      title: 'ENDING: SHADOW RULE',
      text: `You place the Ember Crown on your head and the palace goes still.\n\nDragons wake. Guards kneel. Even the king steps back.\n\nYou win the city in a single terrible moment. People will sing your name for generations, though never the same way twice.\n\nHero, tyrant, savior, thief. The crown keeps all titles warm.`,
      sub: 'The dark power ending. You save the city your way and become the next legend to fear.'
    },
    ENDING_GILDED_CAGE: {
      ending: true,
      title: 'ENDING: GILDED CAGE',
      text: `You stop the bloodshed before it starts. The king signs reforms at swordpoint, Sera lives, and the city survives the night.\n\nBut peace bought in a tower is still peace inside a cage.\n\nYears later the streets are safer, fuller, kinder even, yet every celebration carries the memory of a revolution that almost dared to be complete.\n\nSometimes survival is noble. Sometimes it is just quieter than victory.`,
      sub: 'The bittersweet ending. You save lives, but not all the chains are broken.'
    },
    LOOP_1: {
      text: `You and Talin sprint over glass rooftops, misjudge one leap, and crash through a silk awning into the king's moonlit fountain.\n\nTalin laughs even while the guards shout. \"Next try, less dramatic landing.\"\n\nThe night seems to fold, reset, and offer you one more impossible beginning.`,
      choices: [
        { text: 'Try the night again', next: 'S1', effect: {}, loop: true }
      ]
    }
  },
  tr: {
    S1: {
      text: `Tutulma Balosu kızıl bir ayın altında başlıyor.\n\nKristal avizelerin altında soylular gülerken, saray duvarlarının dışında şehir aç.\n\nEldiveninin içinde küle bulanmış bir mektup duruyor:\n\nBU GECE YA TAÇ YANACAK YA DA ŞEHİR.\n\nMüzik ilk kez yükselirken önünde üç yol açılıyor.`,
      choices: [
        { text: 'Kraliyet balo salonuna süzül', next: 'S2_HALL', effect: { cunning: 1 } },
        { text: 'Balkondaki maskeli hırsızı takip et', next: 'S2_THIEF', effect: { charm: 1 } },
        { text: 'Sarayın altındaki kâhini ziyaret et', next: 'S2_SEER', effect: { hope: 1 } }
      ]
    },
    S2_HALL: {
      text: `İpek ve altının arasına karışıyorsun. Salonun ortasında bir kemancı bilerek tek bir notayı kaçırıyor.\n\nPrenses Sera. Kılık değiştirmiş halde. Herkesi izliyor.\n\nGözleri sana, sonra da kemerinde mahzen anahtarını tehdit gibi taşıyan baş mabeyinciye kayıyor.`,
      choices: [
        { text: 'Sera\'dan bu gece sana güvenmesini iste', next: 'S3_ALLY', effect: { charm: 1, hope: 1 } },
        { text: 'Mabeyincinin anahtarını çal', next: 'S3_VAULT', effect: { cunning: 1 } },
        { text: 'Herkesi oyalayacak skandallı bir dans başlat', next: 'S3_BALLROOM', effect: { courage: 1 } }
      ]
    },
    S2_THIEF: {
      text: `Maskeli hırsız, ay ışığı alan balkonda uyuyan bronz ejderha heykelinin yanında seni bekliyor.\n\n\"Ben Talin,\" diyor. \"Ateş Tacı'nı çalmak için tutulduğum söylendi. Sen de imkânsız planları seven birine benziyorsun.\"\n\nBelanın kendisi gibi gülümsüyor ve gecenin yarısını sana uzatıyor.`,
      choices: [
        { text: 'Talin ile ortak ol', next: 'S3_ALLY', effect: { charm: 1, courage: 1 } },
        { text: 'Kendini kanıtlamak için çatıda onunla yarış', next: 'LOOP_1', effect: { courage: 1 } },
        { text: 'Onu kullanıp mahzene ulaşıp kaybol', next: 'S3_VAULT', effect: { cunning: 1 } }
      ]
    },
    S2_SEER: {
      text: `Yer altı odasında kâhin gümüş parmaklıkların arkasında oturuyor; sanki adımlarını önceden duymuş gibi gülümsüyor.\n\n\"Ateş Tacı şehri yönetmiyor,\" diye fısıldıyor. \"Onun altında uyuyan ejderhaları zincirde tutuyor. Yalanı kır, şafak geri gelsin.\"\n\nSana kehanet, gerçek ya da kolunda sakladığı bir anahtar teklif ediyor.`,
      choices: [
        { text: 'Gizli anahtarı al ve onu serbest bırak', next: 'S3_CATACOMB', effect: { hope: 1, courage: 1 } },
        { text: 'Gördüğü en gerçek geleceği sor', next: 'S3_ALLY', effect: { hope: 1 } },
        { text: 'Sadece uyarıyla ayrıl', next: 'S3_BALLROOM', effect: { cunning: 1 } }
      ]
    },
    S3_ALLY: {
      text: `Kadife perdenin arkasında Prenses Sera kılığını bırakıyor. Talin ise bir kalp atışı sonra belirip tabaktan meyve çalmaya başlıyor.\n\nİlk konuşan Sera oluyor. \"Kral taçla şehri korku içinde tutuyor. Çan kulesini çal, halka gerçeği göster, saray şafak olmadan çöker.\"\n\nİlk kez bu gece, bu iş bir soygundan çok bir isyan gibi hissettiriyor.`,
      choices: [
        { text: 'Planı çan kulesine taşı', next: 'S4_FINAL', effect: { courage: 1, hope: 1 } },
        { text: 'Önce gizli yoldan mahzene git', next: 'S3_VAULT', effect: { cunning: 1 } },
        { text: 'Sarayın altındaki ejderhaları uyandır', next: 'S3_CATACOMB', effect: { hope: 1 } }
      ]
    },
    S3_BALLROOM: {
      text: `Dans pistini alıp dedikoduyu yangına çeviriyorsun. Soyluların kahkahası kesiliyor. Hizmetkârlar eğilmeyi bırakıyor. Hatta müzisyenler bile sana yaklaşıyor.\n\nDoğru bir konuşma salonu ikiye bölebilir. Tek bir hata ise seni zincirlerle krala teslim eder.`,
      choices: [
        { text: 'Kralı herkesin önünde korkak ilan et', next: 'S4_FINAL', effect: { courage: 1 } },
        { text: 'Dükün kulağına zehir fısıldayıp sarayı kendi içinde böl', next: 'ENDING_GILDED_CAGE', effect: { cunning: 1 } },
        { text: 'Kargaşayı kullanıp mahzene kaybol', next: 'S3_VAULT', effect: { charm: 1 } }
      ]
    },
    S3_VAULT: {
      text: `Mahzen kapısı kadim bir sıcaklıkla açılıyor. İçeride Ateş Tacı, siyah demir zincirlerin üzerinde tutsak bir gün doğumu gibi parlıyor.\n\nOna dokunmak, sarayın altındaki tüm ejderha düşlerine seni görünür kılar.`,
      choices: [
        { text: 'Tacı kendin için al', next: 'ENDING_SHADOW_RULE', effect: { courage: 1, cunning: 1 } },
        { text: 'Tacı Sera\'ya götür ve ayaklanmayı bitir', next: 'S4_FINAL', effect: { hope: 1 } },
        { text: 'Tacın kendisini değil zincirleri kır', next: 'S3_CATACOMB', effect: { hope: 1, courage: 1 } }
      ]
    },
    S3_CATACOMB: {
      text: `Katakomblar sıcak nefes alıyor. Sarayın altında ejderha kemikleri katedral pencereleri gibi yükseliyor ve karanlıkta kehribar gözlü yaşayan bir yaratık bekliyor.\n\nEğilmiyor. Dinliyor.\n\n\"Şehir adına kim konuşuyor?\" diye soruyor.`,
      choices: [
        { text: 'Şehir kendi adına konuşur de', next: 'ENDING_REBEL_DAWN', effect: { hope: 1, courage: 1 } },
        { text: 'Kendini yeni hükümdar olarak teklif et', next: 'ENDING_SHADOW_RULE', effect: { cunning: 1 } },
        { text: 'Ejderhadan çan kulesindeki isyana tanıklık etmesini iste', next: 'S4_FINAL', effect: { hope: 1 } }
      ]
    },
    S4_FINAL: {
      text: `Tutulma en karanlık anına yaklaşırken çan kulesine ulaşıyorsun. Aşağıda şehir meşaleler içinde sessizce bekliyor. Arkanda kral altın zırhlı muhafızları ve paniği keskinleştiren gülümsemesiyle beliriyor.\n\n\"Tek seçim,\" diyor. \"Benimle yönet, bana karşı öl ya da bu saçmalığı bitirip şehri bu gece kurtar.\"\n\nÜstteki çanlar titriyor.`,
      choices: [
        { text: 'Çanları çal ve tacı Sera\'ya ver', next: 'ENDING_REBEL_DAWN', effect: { hope: 1, courage: 1 } },
        { text: 'Tacı tak ve korkuyu kendin yönet', next: 'ENDING_SHADOW_RULE', effect: { courage: 1, cunning: 1 } },
        { text: 'Bu gece can kaybını durduracak bir barış zorla', next: 'ENDING_GILDED_CAGE', effect: { charm: 1 } }
      ]
    },
    ENDING_REBEL_DAWN: {
      ending: true,
      title: 'SON: İSYAN ŞAFAĞI',
      text: `Çanlar çalıyor. Şehir cevap veriyor.\n\nHizmetkârlar kapıları açıyor. Askerler mızraklarını indiriyor. Sarayın altındaki ejderha sadece bir kez yükseliyor; o da korkunun artık krala ait olmadığını hatırlatmaya yetecek kadar.\n\nŞafakta Sera halkın önünde taçsız duruyor ve bu onu daha da asil gösteriyor.\n\nSen ise alkışlayan kalabalıkta kayboluyor, yeni çağın gizli kıvılcımı oluyorsun.`,
      sub: 'Umutlu son. Şanı değil, isyanı seçiyorsun.'
    },
    ENDING_SHADOW_RULE: {
      ending: true,
      title: 'SON: GÖLGE HÜKÜM',
      text: `Ateş Tacı'nı başına koyduğun an saray susuyor.\n\nEjderhalar uyanıyor. Muhafızlar diz çöküyor. Kral bile geri adım atıyor.\n\nŞehri tek ve korkunç bir anda kazanıyorsun. İnsanlar adını nesiller boyu söyleyecek, ama asla aynı anlamla değil.\n\nKahraman, zalim, kurtarıcı, hırsız. Taç hepsini sıcak tutuyor.`,
      sub: 'Karanlık güç sonu. Şehri kurtarıyorsun ama efsaneleşirken korkunun sahibi oluyorsun.'
    },
    ENDING_GILDED_CAGE: {
      ending: true,
      title: 'SON: ALTIN KAFES',
      text: `Kan dökülmeden önce her şeyi durduruyorsun. Kral kılıç zoruyla reformları imzalıyor, Sera yaşıyor ve şehir geceden sağ çıkıyor.\n\nAma kulede satın alınan barış hâlâ bir kafesin içindeki barıştır.\n\nYıllar sonra sokaklar daha güvenli, daha dolu, hatta daha nazik; yine de her kutlama, tamamlanmaya cesaret edememiş bir devrimin hatırasını taşıyor.\n\nBazen hayatta kalmak asildir. Bazen sadece zaferden daha sessizdir.`,
      sub: 'Buruk son. Canları kurtarıyorsun ama bütün zincirler kırılmıyor.'
    },
    LOOP_1: {
      text: `Sen ve Talin cam çatılarda koşarken tek bir sıçrayışı yanlış hesaplayıp kendinizi kralın ay ışıklı havuzuna gömüyorsunuz.\n\nMuhafızlar bağırırken bile Talin gülüyor. \"Bir dahaki denemede iniş biraz daha zarif olsun.\"\n\nGece bükülüyor, sıfırlanıyor ve sana bir imkânsız başlangıç daha sunuyor.`,
      choices: [
        { text: 'Geceyi yeniden dene', next: 'S1', effect: {}, loop: true }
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

